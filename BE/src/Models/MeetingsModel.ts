
export class MeetingsModel {
    id?: number;
    team_id: number;
    start_date: Date;
    end_date: Date;
    description: string;
    meeting_room: string;

    constructor(
        id: number | undefined,
        team_id: number,
        start_date: Date,
        end_date: Date,
        description: string,
        meeting_room: string

    ) {
        this.id = id;
        this.team_id = team_id;
        this.start_date = start_date;
        this.end_date = end_date;
        this.description = description;
        this.meeting_room = meeting_room;
    }
}