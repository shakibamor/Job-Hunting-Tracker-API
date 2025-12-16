import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";

import { typeDefs } from "./schema";
import { resolvers } from "./resolver";
import { authenticate } from "./authenticator"; // your Cognito/JWT logic

async function start() {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(
    "/graphql",
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => {
        const token = req.headers.authorization || "";
        const user = await authenticate(token); // sets user or null
        return { user };
      },
    })
  );

  app.listen(4000, () => {
    console.log("🚀 GraphQL server running at http://localhost:4000/graphql");
  });
}

start();
