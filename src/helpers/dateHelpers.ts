const MS_IN_A_DAY = 24 * 60 * 60 * 1000;

export function weeksUntilMeeting(start_date: Date) {
  const relativeTime = new Intl.RelativeTimeFormat('en', {
    numeric: 'auto',
  });

  const now = new Date();
  const weeksUntil = Math.floor(
    (start_date.getTime() - now.getTime()) / MS_IN_A_DAY / 7
  );
  if (weeksUntil > 4) {
    const monthsUntil =
      start_date.getMonth() -
      now.getMonth() +
      (start_date.getFullYear() - now.getFullYear()) * 12;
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

export function formatLapTime(time: number) {
  const date = new Date();
  date.setTime(0);
  date.setMilliseconds(time * 100);
  return date.toLocaleTimeString('en-EN', {
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  });
}

export function formatGap(time: number) {
  const date = new Date();
  date.setTime(0);
  date.setMilliseconds(Math.abs(time * 100));
  const timeString = date.toLocaleTimeString('en-EN', {
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  });
  if (time > 0) {
    return `+${timeString}`;
  } else {
    return `-${timeString}`;
  }
}
