import jwksClient from "jwks-rsa";
import jwt from "jsonwebtoken";

const { COGNITO_REGION, COGNITO_USER_POOL_ID } = process.env;

const client = jwksClient({
  jwksUri: `https://cognito-idp.${COGNITO_REGION}.amazonaws.com/${COGNITO_USER_POOL_ID}/.well-known/jwks.json`,
});

function getKey(header: any, callback: any) {
  client.getSigningKey(header.kid, (err, key: any) => {
    if (err) {
      return callback(err);
    }
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

export const authenticate = (token?: string) => {
  return new Promise((resolve) => {
    if (!token) return resolve(null);

    jwt.verify(
      token.replace("Bearer ", ""),
      getKey,
      {
        algorithms: ["RS256"],
      },
      (err, decoded) => {
        if (err) return resolve(null);
        resolve(decoded);
      }
    );
  });
};
