import { Meta } from "@entities/Meta";

type ProductPagination = {
  data: Product[];
  ct: number;
};

interface Product extends Meta {
  name: string;
  description: string;
  image: string;
  type: number;
  price: number;
  has_first_steps?: boolean;
  has_report?: boolean;
  has_wallet?: boolean;
  has_course?: boolean;
  has_qa?: boolean;
  published_at?: string | Date;
}

export type { ProductPagination, Product };
