import AWS from "aws-sdk";
import "dotenv/config";

const cognito = new AWS.CognitoIdentityServiceProvider();

export const signUp = async (email: string, password: string) => {
  console.log("ENV ClientId:", process.env.COGNITO_CLIENT_ID);

  const params = {
    ClientId: process.env.COGNITO_CLIENT_ID!,
    Username: email,
    Password: password,
    UserAttributes: [{ Name: "email", Value: email }],
  };
  return cognito.signUp(params).promise();
};

export const confirmSignUp = async (email: string, code: string) => {
  const params = {
    ClientId: process.env.COGNITO_CLIENT_ID!,
    Username: email,
    ConfirmationCode: code,
  };
  return cognito.confirmSignUp(params).promise();
};

export const resendConfirmationCode = async (email: string) => {
  return cognito
    .resendConfirmationCode({
      ClientId: process.env.COGNITO_CLIENT_ID!,
      Username: email,
    })
    .promise();
};

export const signIn = async (email: string, password: string) => {
  const params = {
    AuthFlow: "USER_PASSWORD_AUTH",
    ClientId: process.env.COGNITO_CLIENT_ID!,
    AuthParameters: {
      USERNAME: email,
      PASSWORD: password,
    },
  };

  const response = await cognito.initiateAuth(params).promise();

  if (!response.AuthenticationResult) {
    throw new Error(
      "Authentication failed. Make sure the user is confirmed and password is correct."
    );
  }

  return {
    idToken: response.AuthenticationResult.IdToken!,
    accessToken: response.AuthenticationResult.AccessToken!,
    refreshToken: response.AuthenticationResult.RefreshToken!,
  };
};
