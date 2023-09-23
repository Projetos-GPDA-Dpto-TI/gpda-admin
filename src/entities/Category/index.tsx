import { Meta } from "@entities/Meta";

interface Category extends Meta {
  name: string;
  description: string;
  type: number;
}

export type { Category };
