
export class DevteamsMModel {
    id?: number;
    team_name: string;

    constructor(
        id: number | undefined,
        team_name: string,

    ) {
        this.id = id;
        this.team_name = team_name;
    }
}