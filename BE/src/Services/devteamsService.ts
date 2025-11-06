import { runQuery } from "../Dal/dal"

export async function getAllDevTeams(){
    const q = `SELECT * FROM development_teams`
    const res = await runQuery(q);
    //console.log(res);
    return res;
}
//getAllDevTeams();





