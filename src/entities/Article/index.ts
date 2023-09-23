import { Category } from "@entities/Category";
import { Meta } from "@entities/Meta";
import { User } from "@entities/User";

type ArticlePagination = {
  data: Article[];
  ct: number;
};

interface Article extends Meta {
  title: string;
  short_description: string;
  slug: string;
  image: string;
  content?: string;
  data?: string;
  published_at?: string | Date;
  tags?: string;
  section: number;
  category_id?: number;
  category?: Category;
  author_id?: number;
  author?: User;
}

export type { Article, ArticlePagination };
