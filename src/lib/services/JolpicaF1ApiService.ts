/* eslint-disable @typescript-eslint/no-explicit-any */

import axios, { AxiosInstance } from 'axios';
import path from 'path';

export type JolpicaResultsParams = {
  circuits?: string;
  constructors?: string;
  drivers?: string;
  fastest?: number;
  grid?: number;
  status?: string;
};

export type JolpicaDriver = {
  driverId: string;
  permanentNumber: string;
  code: string;
  url: string;
  givenName: string;
  familyName: string;
  dateOfBirth: string;
  nationality: string;
};

export type JolpicaTime = {
  time: string;
};

export type JolpicaSpeed = {
  units: string;
  speed: string;
};

export type JolpicaConstructor = {
  constructorId: string;
  url: string;
  name: string;
  nationality: string;
};

export type JolpicaFastestLap = {
  rank: string;
  lap: string;
  Time: JolpicaTime;
  AverageSpeed: JolpicaSpeed;
};

export type JolpicaResults = {
  number: string;
  position: string;
  positionText: string;
  points: string;
  Driver: JolpicaDriver;
  Constructor?: JolpicaConstructor;
  grid?: string;
  laps?: string;
  status?: string;
  FastestLap?: JolpicaFastestLap;
};

export type JoplicaQualifyingResults = {
  number: string;
  position: string;
  Driver: JolpicaDriver;
  Constructor?: JolpicaConstructor;
  Q1?: string;
  Q2?: string;
  Q3?: string;
};

export type JolpicaResponseType<T> = {
  MRData: {
    total: number;
    RaceTable: {
      Races: ({
        season: string;
        date: string;
      } & T)[];
    };
  };
};

export class JolpicaF1ApiService {
  private axios: AxiosInstance;
  private requestsRateLimitMS: number;

  private requestsQueue = new Promise((resolve) => resolve(null));

  constructor() {
    this.axios = axios.create({
      baseURL: 'https://api.jolpi.ca/ergast/f1/',
    });
    if (!process.env.RATE_LIMIT_MS) {
      throw new Error('Env var RATE_LIMIT_MS not defined');
    }
    this.requestsRateLimitMS = parseInt(process.env.RATE_LIMIT_MS);
  }

  private async _request<T = any>(
    endpoint: string,
    params?: Record<string, any>,
    limit?: number,
    offset?: number
  ): Promise<T> {
    const pathParams = Object.entries(params || {}).map(([param, value]) =>
      value ? `${param}/${value}/` : `${param}/`
    );

    const fullEndpoint = path.join(...[...pathParams, endpoint]);

    const request = () => {
      return this.axios
        .get(fullEndpoint, { params: { limit, offset } })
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

    return (await newRequestQueue) as Promise<T>;
  }

  async getRaceResults(
    params?: JolpicaResultsParams,
    limit?: number,
    offset?: number
  ): Promise<JolpicaResponseType<{ Results: JolpicaResults[] }>> {
    return this._request<JolpicaResponseType<{ Results: JolpicaResults[] }>>(
      'results',
      params,
      limit,
      offset
    );
  }

  async getQualifyingResults(
    params?: JolpicaResultsParams,
    limit?: number,
    offset?: number
  ): Promise<
    JolpicaResponseType<{ QualifyingResults: JoplicaQualifyingResults[] }>
  > {
    return this._request<
      JolpicaResponseType<{ QualifyingResults: JoplicaQualifyingResults[] }>
    >('qualifying', params, limit, offset);
  }
}
