"use server";

import { signIn } from "@/auth"; // Import từ file auth.ts cấu hình gốc của bạn
import { AuthError } from "next-auth";

export async function authenticate(values: any) {
  try {
    const { identifier, password } = values;

    // Gọi hàm signIn của Server (Auth.js V5)
    await signIn("credentials", {
      identifier,
      password,
      redirect: false, // Ngăn không cho tự động redirect lỗi
    });

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: error.message };
    }
    throw error;
  }
}
