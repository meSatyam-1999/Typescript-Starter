//this file contains all the configuration logic for the app to start

import dotenv from "dotenv";

type ServerConfig = {
    PORT: number
}

function loadEnv(){
    dotenv.config();
}

loadEnv();

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 6767
};

