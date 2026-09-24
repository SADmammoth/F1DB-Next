const MS_IN_A_DAY = 24 * 60 * 60 * 1000;

export function weeksUntilMeeting(start_date: Date, from?: Date) {
  const relativeTime = new Intl.RelativeTimeFormat('en', {
    numeric: 'auto',
  });

  const today = from ?? new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(start_date);
  startDate.setHours(0, 0, 0, 0);

  const startDateWeekday = startDate.getUTCDay();
  const mondayOnMeetingWeek = new Date(
    start_date.getTime() - startDateWeekday * MS_IN_A_DAY
  );

  const weekdayToday = today.getUTCDay();
  const lastMonday = new Date(today.getTime() - weekdayToday * MS_IN_A_DAY);

  const weeksUntil = Math.floor(
    (mondayOnMeetingWeek.getTime() - lastMonday.getTime()) / (MS_IN_A_DAY * 7)
  );

  if (Math.abs(weeksUntil) > 4) {
    const monthsUntil =
      start_date.getMonth() -
      today.getMonth() +
      (start_date.getFullYear() - today.getFullYear()) * 12;
    return relativeTime.format(monthsUntil, 'month');
  }

  return relativeTime.format(weeksUntil, 'week');
}

export function formatDate(date: Date) {
  const formattedDate = date.toLocaleString('en-EN', {
    timeZone: 'Europe/Minsk',
    month: 'short',
    weekday: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h24',
  });
  return formattedDate;
}

export function formatLapTime(timeS: number) {
  const date = new Date();
  date.setTime(0);
  date.setMilliseconds(timeS * 1000);
  return date.toLocaleTimeString('en-EN', {
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  });
}

export function formatGap(timeS: number) {
  const date = new Date();
  date.setTime(0);
  date.setMilliseconds(Math.abs(timeS * 100));
  const timeString = date.toLocaleTimeString('en-EN', {
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  });
  if (timeS > 0) {
    return `+${timeString}`;
  } else {
    return `-${timeString}`;
  }
}

export function timeStringToMS(timeString: string) {
  const timeStringRegex = /(?<m>\d+):(?<s>\d+)\.(?<ms>\d+)/;
  const time = timeString.match(timeStringRegex);

  if (!time || !time.groups) {
    return NaN;
  }

  const { m, s, ms } = time.groups;

  const minutesNumber = parseInt(m);
  const secondsNumber = parseInt(s);
  const millisecondsNumber = parseInt(ms);

  return millisecondsNumber + secondsNumber * 1000 + minutesNumber * 60000;
}
