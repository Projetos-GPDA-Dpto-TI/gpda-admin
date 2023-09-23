type UserProps = {
  username: string;
  email: string;
  password: string;
  current_password: string;
};

export type UsernameUpdateProps = Pick<
  UserProps,
  "username" | "current_password"
>;

export type EmailUpdateProps = Pick<UserProps, "email" | "current_password">;

export type PasswordUpdateProps = Pick<
  UserProps,
  "password" | "current_password"
>;
