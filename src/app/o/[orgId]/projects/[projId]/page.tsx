'use server';

import PublicProjPage from 'features/public/pages/PublicProjPage';

type Props = {
  params: Promise<{
    orgId: string;
    projId: string;
  }>;
};

const Page = async ({ params }: Props) => {
  const { orgId, projId } = await params;
  return <PublicProjPage orgId={Number(orgId)} projectId={Number(projId)} />;
};

export default Page;
