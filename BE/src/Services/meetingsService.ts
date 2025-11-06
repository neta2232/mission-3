import { runQuery } from "../Dal/dal";
import { MeetingsModel } from "../Models/meetingsModel";

export async function getAllTeamMeetings(team_id: number){
    const q = `SELECT * FROM meetings WHERE team_id=?  `;
    const res = await runQuery(q,[team_id]);
    //console.log(res);
    return res;

}

export async function addNewMeeting(meeting: Partial<MeetingsModel>) {
  const q = `
    INSERT INTO meetings 
    (team_id, start_date, end_date, description, meeting_room)
    VALUES (?, ?, ?, ?, ?)
  `;

  const params = [
    meeting.team_id,
    meeting.start_date,
    meeting.end_date,
    meeting.description,
    meeting.meeting_room,
  ];

  console.log("Running query:", q, "with params:", params);

  const res = await runQuery(q, params) as any;
  return res.lastInsertRowid;
}



