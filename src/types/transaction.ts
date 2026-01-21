export interface Transaction {
  id: string;
  date: string; // ISO date string
  amount: number;
  category: string;
  description?: string;
  type: "income" | "expense";
}

