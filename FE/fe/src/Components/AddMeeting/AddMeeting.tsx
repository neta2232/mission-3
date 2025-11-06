import { useEffect, useState } from "react";
import { fetchTeams, AddNewMeeting } from "../../api/clientApi";
import "./AddMeeting.css";
type Team = {
  id: number;
  team_name: string;
};

export const AddMeeting = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchTeams().then((response) => {
      setTeams(response.data);
    });
  }, []);

const handleNewMeeting = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("he-IL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const form = e.currentTarget;
  const rawData = {
    team_id: form.team_id.value,
    description: form.description.value,
    start_date: form.start_date.value,
    end_date: form.end_date.value,
    meeting_room: form.meeting_room.value,
  };

  const formattedData = {
    ...rawData,
    start_date: formatDate(rawData.start_date),
    end_date: formatDate(rawData.end_date),
  };

  AddNewMeeting(formattedData)
    .then(() => alert("Meeting created!"))
    .catch(() => alert("Failed to create meeting"));
};


  return (
    <div className="add-meeting-container">
      <h1>Add new Meeting</h1>
      <form onSubmit={handleNewMeeting}>
        <label>
          Team:
          <select required name="team_id">
            <option value="">-- Select team --</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.team_name}
              </option>
            ))}
          </select>
        </label>
        <br />

        <label>
          Description:
          <input required type="text" name="description" placeholder="Meeting topic..." />
        </label>
        <br />

        <label>
          Start Date:
          <input required type="datetime-local" name="start_date" />
        </label>
        <br />

        <label>
          End Date:
          <input required type="datetime-local" name="end_date" />
          
        </label>
        <br />

        <label>
          Meeting Room:
          <input required type="text" name="meeting_room" placeholder="Room name..." />
        </label>
        <br />

        <button type="submit">Create Meeting</button>
      </form>
    </div>
  );
};

export default AddMeeting;

