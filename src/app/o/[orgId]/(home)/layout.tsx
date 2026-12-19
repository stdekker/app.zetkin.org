import { FC, ReactNode } from 'react';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import HomeThemeProvider from 'features/my/components/HomeThemeProvider';
import PublicOrgLayout from 'features/public/layouts/PublicOrgLayout';
import BackendApiClient from 'core/api/client/BackendApiClient';
import { ZetkinOrganization } from 'utils/types/zetkin';
import { getOrganizationOpenGraphTags, getSeoTags } from 'utils/seoTags';
import { ApiClientError } from 'core/api/errors';

type Props = {
  children: ReactNode;
  params: Promise<{
    orgId: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { orgId } = await params;
  const headersList = await headers();
  const headersEntries = headersList.entries();
  const headersObject = Object.fromEntries(headersEntries);
  const apiClient = new BackendApiClient(headersObject);

  try {
    const org = await apiClient.get<ZetkinOrganization>(`/api/orgs/${orgId}`);

    const baseTags = getSeoTags(org.title, '', `/o/${org.id}`);
    return {
      ...baseTags,
      openGraph: {
        ...baseTags.openGraph,
        ...(await getOrganizationOpenGraphTags(org)),
      },
      robots: { follow: true, index: org.is_public },
    };
  } catch (e) {
    if (e instanceof ApiClientError && e.status === 404) {
      notFound();
    }
    throw e;
  }
}

const OrgLayout: FC<Props> = async ({ children, params }) => {
  const { orgId } = await params;
  const headersList = await headers();
  const headersEntries = headersList.entries();
  const headersObject = Object.fromEntries(headersEntries);
  const apiClient = new BackendApiClient(headersObject);

  try {
    const org = await apiClient.get<ZetkinOrganization>(`/api/orgs/${orgId}`);

    return (
      <HomeThemeProvider>
        <PublicOrgLayout org={org}>{children}</PublicOrgLayout>
      </HomeThemeProvider>
    );
  } catch (e) {
    if (e instanceof ApiClientError && e.status === 404) {
      notFound();
    }
    throw e;
  }
};

export default OrgLayout;
