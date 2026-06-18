'use client';

import { Driver } from '../../services/F1ApiService';

import { Typography } from 'antd';

export const renderTeamName = (team_name: string, { team_colour }: Driver) => (
  <Typography.Text style={{ color: `#${team_colour}` }}>
    {team_name}
  </Typography.Text>
);
