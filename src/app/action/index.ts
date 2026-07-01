"use server";

import { sendRequest } from "@/utils/api";
import { loginApi } from "@/utils/constants";
import { CustomAuthError } from "@/utils/errors";

export async function authenticate(values: any) {
  try {
    const { email, password } = values;

    const loginRequest = await sendRequest<IBackendRes<ILogin>>({
      method: "POST",
      url: loginApi,
      body: {
        email,
        password,
      },
    });

    let responseMessage = loginRequest?.message || "Lỗi không xác định";
    if (Array.isArray(responseMessage)) {
      responseMessage = responseMessage.join(", ");
    }

    if (!loginRequest?.data?.accessToken?.id) {
      throw new CustomAuthError(responseMessage);
    }

    return {
      success: true,
      message: responseMessage,
      data: loginRequest.data,
    };
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: "Đăng nhập thất bại" };
  }
}
