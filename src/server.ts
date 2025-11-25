import express, { Request, Response } from "express";
import { env } from "~/config/enviroment";

const START_SERVER = () => {
  const app = express();

  app.listen(env.APP_PORT, () => {
    console.log(`Server running at http://${env.APP_HOST}:${env.APP_PORT}`);
  });
};

START_SERVER();
