import MeetingsTable from '@/components/MeetingsTable/MeetingsTable';

export default async function Events({ searchParams }: PageProps<'/events'>) {
  const params = await searchParams;
  const mode =
    'mode' in params && params.mode && params.mode === 'SCHEDULED'
      ? params.mode
      : 'ALL';

  return <MeetingsTable mode={mode} />;
}
