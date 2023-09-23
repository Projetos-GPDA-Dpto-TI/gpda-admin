import { Meta } from "@entities/Meta";
import { Product } from "@entities/Product";
import { User } from "@entities/User";

type PostPagination = {
  data: Post[];
  ct: number;
};

interface Post extends Meta {
  title: string;
  short_description: string;
  slug: string;
  content?: string;
  data?: string;
  image?: string;
  published_at?: string | Date;
  type: number;
  content_type: number;
  link?: string;
  order?: number;
  author_id?: number;
  author?: User;
  product_id?: number;
  product?: Product;
}

export type { Post, PostPagination };
