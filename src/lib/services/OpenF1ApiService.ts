/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Based on https://github.com/ianleckey/openf1-js
 */

import axios, { AxiosInstance } from 'axios';
export interface TeamRadio {
  date: string;
  driver_number: number;
  meeting_key: number;
  recording_url: string;
  session_key: number;
}

export interface Weather {
  air_temperature: number;
  date: string;
  humidity: number;
  meeting_key: number;
  pressure: number;
  rainfall: number;
  session_key: number;
  track_temperature: number;
  wind_direction: number;
  wind_speed: number;
}
export interface Session {
  circuit_key: number;
  circuit_short_name: string;
  country_code: string;
  country_key: number;
  country_name: string;
  date_end: string;
  date_start: string;
  gmt_offset: string;
  location: string;
  meeting_key: number;
  session_key: number;
  session_name: string;
  session_type: string;
  year: number;
}

export interface SessionResult {
  dnf: boolean;
  dns: boolean;
  dsq: boolean;
  driver_number: number;
  duration: number | number[];
  gap_to_leader: number | string | number[];
  number_of_laps: number;
  meeting_key: number;
  position: number;
  session_key: number;
}

export interface StartingGrid {
  position: number;
  driver_number: number;
  lap_duration: number;
  meeting_key: number;
  session_key: number;
}

export interface Stint {
  compound: string;
  driver_number: number;
  lap_end: number;
  lap_start: number;
  meeting_key: number;
  session_key: number;
  stint_number: number;
  tyre_age_at_start: number;
}
export interface Meeting {
  circuit_key: number;
  circuit_short_name: string;
  country_code: string;
  country_key: number;
  country_name: string;
  date_start: string;
  gmt_offset: string;
  location: string;
  meeting_key: number;
  meeting_name: string;
  meeting_official_name: string;
  year: number;
  circuit_image: string;
}

export interface Pit {
  date: string;
  driver_number: number;
  lap_number: number;
  meeting_key: number;
  pit_duration: number;
  session_key: number;
}

export interface Position {
  date: string;
  driver_number: number;
  meeting_key: number;
  position: number;
  session_key: number;
}

export interface RaceControl {
  category: string;
  date: string;
  driver_number: number;
  flag: string;
  lap_number: number;
  meeting_key: number;
  message: string;
  scope: string;
  sector: number | null;
  session_key: number;
}
export interface Location {
  date: string; // ISO 8601
  driver_number: number;
  meeting_key: number;
  session_key: number;
  x: number;
  y: number;
  z: number;
}

// Types and interfaces for OpenF1 SDK
export interface Lap {
  date_start: string; // ISO 8601
  driver_number: number;
  duration_sector_1: number;
  duration_sector_2: number;
  duration_sector_3: number;
  i1_speed: number;
  i2_speed: number;
  is_pit_out_lap: boolean;
  lap_duration: number;
  lap_number: number;
  meeting_key: number;
  segments_sector_1: number[];
  segments_sector_2: number[];
  segments_sector_3: number[];
  session_key: number;
  st_speed: number;
}

export interface CarData {
  brake: number; // 0 or 100
  date: string; // ISO 8601
  driver_number: number;
  drs: number;
  meeting_key: number;
  n_gear: number;
  rpm: number;
  session_key: number;
  speed: number;
  throttle: number;
}

export interface Driver {
  broadcast_name: string;
  country_code: string;
  driver_number: number;
  first_name: string;
  full_name: string;
  headshot_url: string;
  last_name: string;
  meeting_key: number;
  name_acronym: string;
  session_key: number;
  team_colour: string;
  team_name: string;
}

export interface Interval {
  date: string; // ISO 8601
  driver_number: number;
  gap_to_leader: number | string | null; // seconds, "+1 LAP", or null
  interval: number | string | null; // seconds, "+1 LAP", or null
  meeting_key: number;
  session_key: number;
}

export interface TeamChampionship {
  meeting_key: number;
  session_key: number;
  points_current: number;
  points_start: number;
  position_current: number;
  position_start: number;
  team_name: string;
}

export interface OpenF1Options {
  baseURL?: string;
  mode?: 'json' | 'csv';
}

export class OpenF1ApiService {
  private axios: AxiosInstance;
  private mode: 'json' | 'csv';
  private requestsRateLimitMS: number;

  private requestsQueue = new Promise((resolve) => resolve(null));

  constructor(options: OpenF1Options = {}) {
    this.mode = options.mode === 'csv' ? 'csv' : 'json';
    this.axios = axios.create({
      baseURL: options.baseURL || 'https://api.openf1.org/v1/',
      paramsSerializer: {
        indexes: null,
      },
    });
    if (!process.env.RATE_LIMIT_MS) {
      throw new Error('Env var RATE_LIMIT_MS not defined');
    }
    this.requestsRateLimitMS = parseInt(process.env.RATE_LIMIT_MS);
  }

  private async _request<T = any>(
    endpoint: string,
    params?: Record<string, any>
  ): Promise<T | string> {
    const useCsv = this.mode === 'csv';
    const reqParams = { ...(params || {}) };
    if (useCsv) reqParams.csv = true;

    const request = () => {
      return this.axios
        .get(endpoint, {
          params: reqParams,
          headers: useCsv ? { Accept: 'text/csv' } : undefined,
          responseType: useCsv ? 'text' : 'json',
        })
        .then((res) => res.data);
    };

    const newRequestQueue = this.requestsQueue.then(
      () =>
        new Promise((resolve, reject) => {
          setTimeout(
            () => request().then(resolve).catch(reject),
            this.requestsRateLimitMS
          );
        })
    );

    this.requestsQueue = newRequestQueue;

    return (await newRequestQueue) as Promise<T | string>;
  }

  async getSessions(params?: Record<string, any>): Promise<Session[] | string> {
    return this._request<Session[]>('sessions', params);
  }
  async getSessionResult(
    params?: Record<string, any>
  ): Promise<SessionResult[] | string> {
    return this._request<SessionResult[]>('session_result', params);
  }
  async getStartingGrid(
    params?: Record<string, any>
  ): Promise<StartingGrid[] | string> {
    return this._request<StartingGrid[]>('starting_grid', params);
  }
  async getStints(params?: Record<string, any>): Promise<Stint[] | string> {
    return this._request<Stint[]>('stints', params);
  }
  async getMeetings(params?: Record<string, any>): Promise<Meeting[] | string> {
    return this._request<Meeting[]>('meetings', params);
  }
  async getPit(params?: Record<string, any>): Promise<Pit[] | string> {
    return this._request<Pit[]>('pit', params);
  }
  async getPosition(
    params?: Record<string, any>
  ): Promise<Position[] | string> {
    return this._request<Position[]>('position', params);
  }
  async getRaceControl(
    params?: Record<string, any>
  ): Promise<RaceControl[] | string> {
    return this._request<RaceControl[]>('race_control', params);
  }
  async getLocation(
    params?: Record<string, any>
  ): Promise<Location[] | string> {
    return this._request<Location[]>('location', params);
  }
  async getLaps(params?: Record<string, any>): Promise<Lap[] | string> {
    return this._request<Lap[]>('laps', params);
  }
  async getCarData(params?: Record<string, any>): Promise<CarData[] | string> {
    return this._request<CarData[]>('car_data', params);
  }
  async getDrivers(params?: Record<string, any>): Promise<Driver[] | string> {
    return this._request<Driver[]>('drivers', params);
  }
  async getIntervals(
    params?: Record<string, any>
  ): Promise<Interval[] | string> {
    return this._request<Interval[]>('intervals', params);
  }
  async getTeamRadio(
    params?: Record<string, any>
  ): Promise<TeamRadio[] | string> {
    return this._request<TeamRadio[]>('team_radio', params);
  }
  async getWeather(params?: Record<string, any>): Promise<Weather[] | string> {
    return this._request<Weather[]>('weather', params);
  }
  async getTeamChampionship(
    params?: Record<string, any>
  ): Promise<TeamChampionship[] | string> {
    return this._request<TeamChampionship[]>('championship_teams', params);
  }
}
