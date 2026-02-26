export interface User {
    id: number;
    email: string;
    password: string;
    name: string;
}

export interface Order {
    id: number;
    customer: string;
    email: string;
    product: string;
    amount: number;
    status: string;
    date: string;
}

export interface MonthData {
    month: string;
    orders: number;
    revenue: number;
}

export interface Stats {
    totalOrders: number;
    revenue: number;
    activeClients: number;
    monthlyOrders: MonthData[];
}
