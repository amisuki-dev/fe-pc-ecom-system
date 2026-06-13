import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { CustomAuthError } from "./utils/errors";
import { sendRequest } from "./utils/api";
import { loginApi } from "./utils/constants";
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        identifier: {},
        password: {},
      },
      authorize: async (credentials) => {
        let user = null;
        console.log("check credentials", credentials);
        const loginRequest = await sendRequest<IBackendRes<ILogin>>({
          method: "POST",
          url: loginApi,
          body: {
            ...credentials,
          },
        });
        let responseMessage = loginRequest?.message || "Lỗi không xác định";
        console.log("type of responseMessage: ", typeof responseMessage);
        if (loginRequest?.data) {
          user = loginRequest.data;
        }
        if (Array.isArray(responseMessage)) {
          responseMessage = responseMessage.join(", ");
        }
        if (!user) {
          throw new CustomAuthError(responseMessage);
        }

        return user;
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
  },
});
