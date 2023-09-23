import { Meta } from "@entities/Meta";

type UserPagination = {
  data: User[];
  ct: number;
};

interface User extends Meta {
  username: string;
  email: string;
  image: string;
  name: string;
  phone: string;
  role: number;
  ban: boolean;
}

export type { User, UserPagination };
