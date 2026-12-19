import PublicOrgPage from 'features/public/pages/PublicOrgPage';

type Props = {
  params: Promise<{
    orgId: string;
  }>;
};

const Page = async ({ params }: Props) => {
  const { orgId } = await params;
  return <PublicOrgPage orgId={Number(orgId)} />;
};

export default Page;
