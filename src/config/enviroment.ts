import dotenv from "dotenv";
dotenv.config();

export const env = {
  BUILD_MODE: process.env.BUILD_MODE,
  APP_PORT: process.env.APP_PORT,
  APP_HOST: process.env.APP_HOST,
};
