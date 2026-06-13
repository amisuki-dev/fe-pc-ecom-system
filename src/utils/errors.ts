import { AuthError } from "next-auth";

export class CustomAuthError extends AuthError {
  static message: string;
  constructor(message?: any) {
    super();
    this.message = message;
  }
}

export class InvalidEmailPasswordError extends AuthError {
  static type: string = "InvalidEmailPassword";
}
