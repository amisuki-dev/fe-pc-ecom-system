export {};
// https://bobbyhadz.com/blog/typescript-make-types-global#declare-global-types-in-typescript

declare global {
  interface IRequest {
    url: string;
    method: string;
    body?: { [key: string]: any };
    queryParams?: any;
    useCredentials?: boolean;
    headers?: any;
    nextOption?: any;
  }

  interface IBackendRes<T> {
    error?: string | string[];
    message: string;
    statusCode: number | string;
    data?: T;
    code: string;
  }

  interface IModelPaginate<T> {
    pagination: {
      page: number;
      limit: number;
      total: number;
    };
    data: T[];
  }

  interface IUser {
    email: string;
    username: string;
    displayName: string;
  }

  interface IRole {
    name: string;
    code: string;
  }

  interface IAccessToken {
    id: string;
    ttl: number;
    created: string;
    expired: number;
  }

  interface ILogin {
    createdAt: string;
    updatedAt: string;
    name: string;
    code: string;
    email: string;
    description: string | null;
    more: Record<string, unknown>;
    role: IRole;
    accessToken: IAccessToken;
  }

  interface ICreatedBy {
    id: string;
    name: string;
    code: string;
    email: string;
  }

  interface ITicketType {
    id: string;
    name: string;
    code: string;
  }

  interface ITicket {
    id: string;
    name: string;
    code: string;
    quantity: number;
    status: number;
    type: number;
    timezone: string;
    email: string;
    description: string;
    nation: string | null;
    createdBy: ICreatedBy;
    createdAt: string;
    ticketType: ITicketType;
    updatedAt: string;
  }

  interface IPlatform {
    id: string;
    name: string;
    code: string;
  }

  interface IProvider {
    id: string;
    name: string;
    code: string;
  }

  interface IAdAccount {
    id: string;
    code: string;
    name: string;
    status: number;
    type: number;
    accountId: string;
    bmId: string;
    email: string;
    timezone: string;
    channelType: string;
    returnTime: string;
    pixelId: string;
    pixelName: string;
    platform: IPlatform;
    provider: IProvider;
    createdAt: string;
    updatedAt: string;
  }
}
