import { NextRequest, NextResponse } from "next/server";
import { ticketPath } from "@/utils/constants";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const url = `${ticketPath}?${searchParams.toString()}`;

    const authorization = request.headers.get("authorization") || "";
    const acceptLanguage = request.headers.get("accept-language") || "en";

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: authorization,
        "Accept-Language": acceptLanguage,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      {
        code: -1,
        message: "Failed to fetch ticket list.",
        data: [],
      },
      { status: 500 },
    );
  }
}
