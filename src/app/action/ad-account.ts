"use client";

import { sendRequest } from "@/utils/api";
import { adAccountClientPath } from "@/utils/constants";

interface IListAdAccountParams {
  page?: number;
  limit?: number;
  type?: number;
  fromDate?: string;
  toDate?: string;
  status?: number;
}

interface IListAdAccountResponse {
  error?: string;
  data: IAdAccount[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

interface IAdAccountListBackendRes {
  code: number;
  message: string;
  data?: IAdAccount[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

export async function listAdAccount(
  params: IListAdAccountParams = {},
): Promise<IListAdAccountResponse> {
  try {
    const adAccountRequest = await sendRequest<IAdAccountListBackendRes>({
      method: "GET",
      url: adAccountClientPath,
      queryParams: {
        page: params.page ?? 0,
        limit: params.limit ?? 5,
        type: params.type ?? 0,
        fromDate: params.fromDate,
        toDate: params.toDate,
        status: params.status,
      },
      headers: {
        "Accept-Language": "en",
      },
    });

    if (!adAccountRequest?.data) {
      return {
        error:
          typeof adAccountRequest?.message === "string"
            ? adAccountRequest.message
            : "Fetch ad account list failed",
        data: [],
      };
    }

    return {
      data: adAccountRequest.data,
      pagination: adAccountRequest.pagination,
    };
  } catch (error: unknown) {
    return {
      error:
        error instanceof Error ? error.message : "Fetch ad account list failed",
      data: [],
    };
  }
}
