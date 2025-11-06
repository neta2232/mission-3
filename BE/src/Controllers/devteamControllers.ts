import express, { NextFunction, Request, response, Response } from 'express';
import { getAllDevTeams } from '../Services/devteamsService';


export const devteamsRoutes = express.Router();

devteamsRoutes.get('/development-teams', async (req: Request, res: Response, next: NextFunction) => {
    const devteams = await getAllDevTeams() ;    
    res.status(200).json(devteams);
});




