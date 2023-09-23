export type Categories = {
  ct: number;
  data: Category[];
};

export type Category = {
  id: number;
  created_at?: string | Date;
  updated_at?: string | Date;
  name: string;
  description?: string;
  type: number;
};
