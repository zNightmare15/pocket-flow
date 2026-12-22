export type MovementType = "gasto" | "ingreso";

export const CATEGORIES = [
  "Comida",
  "Transporte",
  "Ocio",
  "Casa",
  "Suscripciones",
  "Otros",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Movement {
  id: string;
  description: string;
  amount: number;
  type: MovementType;
  category: Category;
  date: string; // Formato YYYY-MM-DD
}

export type DebtType = "me_deben" | "debo";

export interface Debt {
  id: string;
  person: string;
  description: string;
  amount: number;
  type: DebtType;
  paid: boolean;
  date: string; // Formato YYYY-MM-DD
}
