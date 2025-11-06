import { useEffect, useState } from "react";
import { fetchMeetings, fetchTeams } from "../../api/clientApi";
import "./Home.css";

type Team = {
  id: number;
  team_name: string;
};

type Meeting = {
  id: number;
  team_id: number;
  start_date: string;
  end_date: string;
  description: string;
  meeting_room: string;
};

export const Home = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);

  useEffect(() => {
    fetchTeams().then((response) => {
        console.log(response.data);
        
      setTeams(response.data);
    });
  }, []);

  const handleTeamChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const teamId = Number(e.target.value);
    setSelectedTeamId(teamId);

    if (!teamId) {
      setMeetings([]);
      return;
    }

    fetchMeetings(teamId).then((response) => {
      setMeetings(response.data);
    });
  };


  return (
    <div className="home-container">

      <label htmlFor="team-select">Select team:</label>
      <select id="team-select" onChange={handleTeamChange}>
        <option value="">please choose</option>
        {teams.map((team) => (            
          <option key={team.id} value={team.id}>
            {team.team_name}
          </option>
        ))}
      </select>


      {meetings.length === 0 ? (
        <p>to see meetings, you should select team</p>
      ) : (
        <p>
        <h2>Meetings:</h2>

          {meetings.map((meeting) => (
            <p key={meeting.id}>
                  <div className=" card w-50 meeting-card">
                      <p><strong>description:</strong> {meeting.description}</p>
                      <p><strong>Start:</strong> {meeting.start_date}</p>
                      <p><strong>End:</strong> {meeting.end_date}</p>
                      <p><strong>Room:</strong> {meeting.meeting_room}</p>
                  </div>

            </p>
          ))}
        </p>
      )}

    </div>
  );
};

export default Home;
