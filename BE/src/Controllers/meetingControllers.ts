import express, { NextFunction, Request, response, Response } from 'express';
import { getAllDevTeams } from '../Services/devteamsService';
import { addNewMeeting, getAllTeamMeetings } from '../Services/meetingsService';
import { MeetingsModel } from '../Models/meetingsModel';


export const meetingsRoutes = express.Router();

meetingsRoutes.get('/team-meetings/:id', async (req: Request, res: Response, next: NextFunction) => {
    const mid = Number(req.params.id);
    const meetings = await getAllTeamMeetings(mid);
    console.log(meetings);
        
    res.status(200).json(meetings);
});

meetingsRoutes.post("/meetings", async (req: Request, res: Response, next: NextFunction) => {

    const newMeeting = new MeetingsModel(
        undefined,
        req.body.team_id,
        req.body.start_date,
        req.body.end_date,
        req.body.description,
        req.body.meeting_room
    )

    const newId = await addNewMeeting(newMeeting);
    res.status(200).send("new meeting added" + newId);
})