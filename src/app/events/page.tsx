import MeetingsTable from '@/components/MeetingsTable/MeetingsTable';

export default async function Events({ searchParams }: PageProps<'/events'>) {
  const { mode, sorting } = await searchParams;

  return <MeetingsTable mode={mode ?? 'ALL'} sorting={sorting ?? 'ASC'} />;
}
