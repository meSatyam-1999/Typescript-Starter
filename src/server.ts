import express from "express";
import { serverConfig } from "./config/index.js";
import pingRouter from "./routers/ping.router.js";

const app = express();


//Demo route handler
app.use(pingRouter);

app.listen(serverConfig.PORT, ()=> {
    console.log(`Server is started on: http://loacalhost:${serverConfig.PORT}`);
})