import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";

import { typeDefs } from "./schema";
import { resolvers } from "./resolver";
import { authenticate } from "./authenticator";

async function start() {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.get("/health", (_req, res) => {
    res.status(200).send("OK");
  });

  app.use(
    "/graphql",
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => {
        const token = req.headers.authorization || "";
        const user = await authenticate(token);
        return { user };
      },
    })
  );

  app.listen(4000, "0.0.0.0", () => {
    console.log("🚀 GraphQL server running at http://0.0.0.0:4000/graphql");
  });
}

start().catch((err) => {
  console.error("Server failed to start:", err);
});
