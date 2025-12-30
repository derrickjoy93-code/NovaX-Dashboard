export interface UserAccount {
  id: string;
  name: string;
  type: string;
  currency: string;
  isDemo: boolean;
  status: "Active" | "Inactive";
  metrics: {
    available: number;
    equity: number;
    pl: number;
    margin: number;
  };
}

export interface Alert {
  id: string;
  symbol: string;
  targetPrice: number;
  condition: "above" | "below";
  active: boolean;
}

export interface DashboardData {
  accounts: UserAccount[];
}

export const getDashboardData = async (): Promise<DashboardData> => {
  return {
    accounts: [
      {
        id: "1",
        name: "Demo - GBP",
        type: "CFD",
        currency: "GBP",
        isDemo: true,
        status: "Active",
        metrics: {
          available: 1000.00,
          equity: 1000.00,
          pl: 0,
          margin: 0
        }
      },
      {
        id: "2",
        name: "Demo - USD",
        type: "CFD",
        currency: "USD",
        isDemo: true,
        status: "Inactive",
        metrics: {
          available: 50000.00,
          equity: 50000.00,
          pl: -125.50,
          margin: 240.00
        }
      }
    ]
  };
};

export const getAlerts = async (): Promise<Alert[]> => {
  return []; 
};