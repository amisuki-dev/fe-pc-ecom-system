const backendUrl = "http://localhost:1808/api/v1";
export const userPath = `${backendUrl}/user`;
export const loginApi = `${userPath}/login`;
export const ticketPath = `${backendUrl}/ticket`;
export const ticketClientPath = "/api/ticket";
export const adAccountPath = `${backendUrl}/ad-account`;
export const adAccountClientPath = "/api/ad-account";
export const ACCESS_TOKEN_STORAGE_KEY = "access_token";

export const globalConfig = {
  defaultPage: 0,
  defaultLimit: 10,
  defaultMaxLimit: 100,
};
