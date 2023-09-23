import { Category } from "@services/categories/types";

export type Courses = {
  ct: number;
  data: CourseProps[];
};

export type CourseProps = {
  id: number;
  created_at: string | Date;
  updated_at: string | Date;
  title: string;
  description: string;
  type?: number;
  image: string;
  image2?: string;
  video: string;
  what_learn?: string;
  price: number;
  views?: number;
  qty_seller?: number;
  visible?: boolean;
  score?: number;
  category: Category;
  category_id: number;
  product_id?: number;
  course_group?: CourseGroup[];
};

export type CourseGroup = {
  id: number;
  created_at: string | Date;
  updated_at: string | Date;
  title: string;
  total_time: string;
  order: number;
  visible: boolean;
  course_id: number;
};
