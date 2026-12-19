import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import BackendApiClient from 'core/api/client/BackendApiClient';
import UnsubscribedPage from 'features/public/pages/UnsubscribedPage';
import { ZetkinOrganization } from 'utils/types/zetkin';

type PageProps = {
  params: Promise<{
    orgId: string;
  }>;
  searchParams: Promise<{
    senderEmail?: string;
    senderName?: string;
  }>;
};

export default async function Page(props: PageProps) {
  const { orgId } = await props.params;
  const searchParams = await props.searchParams;
  const headersList = await headers();
  const headersEntries = headersList.entries();
  const headersObject = Object.fromEntries(headersEntries);
  const apiClient = new BackendApiClient(headersObject);

  try {
    if (searchParams.senderName && searchParams.senderEmail) {
      return (
        <UnsubscribedPage
          senderEmail={searchParams.senderEmail}
          senderName={searchParams.senderName}
        />
      );
    } else {
      const org = await apiClient.get<ZetkinOrganization>(
        `/api/orgs/${orgId}`
      );

      return <UnsubscribedPage org={org} />;
    }
  } catch (err) {
    return notFound();
  }
}
