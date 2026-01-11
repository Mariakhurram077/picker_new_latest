export type LoginResponse = {
    token: string;
    hasInventory: boolean;
    enableBusinessInformation: boolean;
    tenant: number;
    fullName: string;
    appConfig: Record<string, any>;
    message: string;
  };
  