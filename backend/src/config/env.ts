const getEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) throw new Error(`Variable de entorno faltante: ${key}`);
  return value;
};

export const env = {
  MONGO_URI:               getEnv("MONGO_URI"),
  JWT_SECRET:              getEnv("JWT_SECRET"),
  FRONTEND_URL:            getEnv("FRONTEND_URL"),
  PORT:                    process.env.PORT ?? "4000",
  CLOUDINARY_CLOUD_NAME:   getEnv("CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY:      getEnv("CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET:   getEnv("CLOUDINARY_API_SECRET"),
};
