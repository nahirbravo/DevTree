import api from "../config/axios";
import type { User, ProfileFormValues } from "../types";

export const getUser = async (): Promise<User> => {
  const { data } = await api.get<User>("/user");
  return data;
};
export const updateProfile = async (
  formData: ProfileFormValues,
): Promise<User> => {
  const { data } = await api.patch<User>("/user", formData);
  return data;
};

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file);
  try {
    const { data } = await api.post<User>("/user/image", formData);
    return data;
  } catch (error) {
    throw error;
  }
};
