import {
  signUp,
  confirmSignUp,
  signIn,
  resendConfirmationCode,
} from "./cognitoClient";

export const resolvers = {
  Query: {
    me: (_: any, __: any, context: any) => {
      if (!context.user) return null;
      return { email: context.user.email };
    },
  },

  Mutation: {
    signUp: async (_: any, { email, password }: any) => {
      await signUp(email, password);
      return true;
    },
    confirmSignUp: async (_: any, { email, code }: any) => {
      await confirmSignUp(email, code);
      return true;
    },
    signIn: async (_: any, { email, password }: any) => {
      return await signIn(email, password);
    },
    resendConfirmationCode: async (_: any, { email }: { email: string }) => {
      try {
        await resendConfirmationCode(email);
        return true;
      } catch (error) {
        console.error(error);
        throw new Error("Failed to resend confirmation code");
      }
    },
  },
};
