import { BASE_URL } from '../config';
import axios from 'axios';

export async function fetchMeetings(team_id: number) {
    let url = `${BASE_URL}team-meetings/${team_id}`
    const res = axios.get(url);
    return res;

}

export async function fetchTeams() {
    let url = `${BASE_URL}development-teams`
    const res = axios.get(url);
    return res;

}

export async function AddNewMeeting(meetingData: { team_id: string; description: string; start_date: string;
     end_date: string; meeting_room: string;}) {
  const url = `${BASE_URL}meetings`;
  const res = await axios.post(url, meetingData);
  return res;
}

