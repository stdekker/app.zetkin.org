import CompanionPage from 'features/call/pages/CompanionPage';

type Params = {
  searchParams: Promise<{
    name?: string;
    numbers?: string;
  }>;
};

export default async function Page({ searchParams }: Params) {
  const { name, numbers } = await searchParams;

  return (
    <CompanionPage name={name || ''} numbers={numbers?.split(',') || []} />
  );
}
