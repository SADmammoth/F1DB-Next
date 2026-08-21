import { DataService } from '@/services/DataService';
import { Table } from 'antd';
import {
  qualifyingSessionResultsColumns,
  raceSessionResultsColumns,
} from './sessionResultsParams';
import { formatGap, formatLapTime } from '@/helpers/dateHelpers';

type Props = {
  sessionKey: string;
  meetingKey: string;
};

async function SessionResults({ meetingKey, sessionKey }: Props) {
  const { results: sessionResults, cached: sessionResultsCached } =
    await DataService.sessionResults([sessionKey]);

  const { results: drivers, cached: driversCached } = await DataService.drivers(
    meetingKey,
    null,
    sessionKey
  );

  const isQualifying = sessionResults[0].duration instanceof Array;

  return (
    <Table
      dataSource={sessionResults.map((sessionResult) => {
        const driver = drivers.find(
          ({ driver_number }) => driver_number === sessionResult.driver_number
        );
        const lapTimes =
          sessionResult.duration instanceof Array ? sessionResult.duration : [];

        const gapToLeader = sessionResult.gap_to_leader;
        let gapToLeaderFormatted = gapToLeader;

        if (sessionResult.dnf) {
          gapToLeaderFormatted = 'DNF';
        } else if (sessionResult.dns) {
          gapToLeaderFormatted = 'DNS';
        } else if (sessionResult.dsq) {
          gapToLeaderFormatted = 'DSQ';
        } else if (typeof gapToLeader === 'number') {
          if (gapToLeader === 0) {
            gapToLeaderFormatted = '-';
          } else {
            gapToLeaderFormatted = formatGap(gapToLeader);
          }
        }

        return {
          ...sessionResult,
          position: sessionResult.position ?? 'NC',
          driverName: driver?.full_name,
          ...(isQualifying && {
            Q1: lapTimes[0] ? formatLapTime(lapTimes[0]) : '',
            Q2: lapTimes[1] ? formatLapTime(lapTimes[1]) : '',
            Q3: lapTimes[2] ? formatLapTime(lapTimes[2]) : '',
          }),
          gapToLeaderFormatted,
        };
      })}
      columns={
        isQualifying
          ? qualifyingSessionResultsColumns
          : raceSessionResultsColumns
      }
      pagination={false}
      scroll={{ x: true }}
    />
  );
}

export default SessionResults;
