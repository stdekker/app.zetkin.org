'use server';

import SubOrgsPage from 'features/public/pages/SubOrgsPage';

type Props = {
  params: Promise<{
    orgId: string;
  }>;
};

const Page = async ({ params }: Props) => {
  const { orgId } = await params;
  return <SubOrgsPage orgId={Number(orgId)} />;
};

export default Page;
