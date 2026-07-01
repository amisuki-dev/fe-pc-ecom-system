"use server";

import { sendRequest } from "@/utils/api";
import { userPath } from "@/utils/constants";
import { CustomAuthError } from "@/utils/errors";

export async function listUser(data: {
  page?: number;
  limit?: number;
  code?: string;
  email?: string;
  username?: string;
  status?: string;
  roleCode?: string;
}) {
  try {
    let listUser;
    const listUserRequest = await sendRequest<
      IBackendRes<IModelPaginate<IUser>>
    >({
      method: "GET",
      url: userPath,
      queryParams: {
        ...data,
      },
    });
    let responseMessage = listUserRequest?.message || "Lỗi không xác định";
    console.log("type of responseMessage: ", typeof responseMessage);
    if (listUserRequest?.data) {
      listUser = listUserRequest;
    }
    if (Array.isArray(responseMessage)) {
      responseMessage = responseMessage.join(", ");
    }
    if (!listUser) {
      throw new CustomAuthError(responseMessage);
    }

    return listUser;
  } catch (error: any) {
    return { error: error?.message };
  }
}
