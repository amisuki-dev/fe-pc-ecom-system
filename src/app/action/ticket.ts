"use client";

import { sendRequest } from "@/utils/api";
import { ticketClientPath } from "@/utils/constants";

interface IListTicketParams {
  page?: number;
  limit?: number;
  type?: number;
}

interface IListTicketResponse {
  error?: string;
  data: ITicket[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

interface ITicketListBackendRes {
  code: number;
  message: string;
  data?: ITicket[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

export async function listTicket(
  params: IListTicketParams = {},
): Promise<IListTicketResponse> {
  try {
    const ticketRequest = await sendRequest<ITicketListBackendRes>({
      method: "GET",
      url: ticketClientPath,
      queryParams: {
        page: params.page ?? 0,
        limit: params.limit ?? 5,
        type: params.type ?? 0,
      },
      headers: {
        "Accept-Language": "en",
      },
    });

    if (!ticketRequest?.data) {
      return {
        error:
          typeof ticketRequest?.message === "string"
            ? ticketRequest.message
            : "Fetch ticket list failed",
        data: [],
      };
    }

    return {
      data: ticketRequest.data,
      pagination: ticketRequest.pagination,
    };
  } catch (error: unknown) {
    return {
      error:
        error instanceof Error ? error.message : "Fetch ticket list failed",
      data: [],
    };
  }
}
