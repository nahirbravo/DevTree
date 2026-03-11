export type User = {
  name: string;
  email: string;
  handle: string;
  image: string;
  password: string;
  password_confirmation: string;
  description: string;
};

export type RegisterFormValues = Pick<User, "handle" | "email" | "name"> & {
  password: string;
  password_confirmation: string;
};

export type LoginFormValues = Pick<User, "email" | "password">;

export type LoginResponse = {
  token: string;
};

export type ProfileFormValues = Pick<User, "handle" | "description">;

export type SocialNetworks = {
  name: string;
  url: string;
  enabled: boolean;
};

export type DevTreeLinks = Pick<SocialNetworks, "name" | "url" | "enabled">;
