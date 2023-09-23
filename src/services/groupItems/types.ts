import { CourseProps } from "@services/courses/types";

export type Groups = {
  ct: number;
  data: GroupProps[];
};

export type GroupProps = {
  id: number;
  created_at: string | Date;
  updated_at: string | Date;
  title: string;
  total_time: number;
  order: number;
  visible?: boolean;
  course_id: number;
  course_item?: CourseItem[];
};

export type CourseItem = {
  id: number;
  created_at: string | Date;
  updated_at: string | Date;
  title: string;
  description: string;
  video: string;
  time: number;
  image: string;
  order: number;
  visible: boolean;
  course_group_id: number;
  course_id: number;
  course: CourseProps[];
};
