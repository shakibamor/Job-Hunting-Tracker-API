import gql from "graphql-tag";

export const typeDefs = gql`
  type AuthTokens {
    idToken: String!
    accessToken: String!
    refreshToken: String!
  }

  type User {
    email: String!
  }

  type Query {
    me: User
  }

  type Mutation {
    signUp(email: String!, password: String!): Boolean!
    confirmSignUp(email: String!, code: String!): Boolean!
    signIn(email: String!, password: String!): AuthTokens!
    resendConfirmationCode(email: String!): Boolean!
  }
`;
