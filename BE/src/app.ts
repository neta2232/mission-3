import express from "express";
import cors from "cors"; 
import { errorHandler } from "./Middlewares/errorHandler";
import { devteamsRoutes } from "./Controllers/devteamControllers";
import { meetingsRoutes } from "./Controllers/meetingControllers";

const server = express();


server.use(cors({origin: [
    "http://127.0.0.1:3000",
    "http://localhost:5173"  
]}))

server.use(express.json()); 
server.use(devteamsRoutes)
server.use(meetingsRoutes)
server.use(errorHandler)


server.listen(3030, () => console.log("Express server started.\nhttp://localhost:3030"));