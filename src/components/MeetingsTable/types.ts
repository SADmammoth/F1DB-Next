export type MeetingData = {
  meeting_key: string;
  meeting_name: string;
  country_name: string;
  date_start: string;
  sessions: SessionsData[];
  location: string;
};

export type SessionsData = {
  session_key: string;
  meeting_key: string;
  session_name: string;
  country_name: string;
  date_start: string;
  location: string;
};
