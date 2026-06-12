'use client';

import { Typography } from 'antd';
import { Driver } from 'openf1-js';

export const renderTeamName = (team_name: string, { team_colour }: Driver) => (
  <Typography.Text style={{ color: `#${team_colour}` }}>
    {team_name}
  </Typography.Text>
);
