import Iron from '@hapi/iron';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';

import EmbeddedJoinForm from 'features/public/components/EmbeddedJoinForm';
import { EmbeddedJoinFormData } from 'features/joinForms/types';
import { getNonce } from 'core/utils/getNonce';

type PageProps = {
  params: Promise<{
    formData: string;
    orgId: string;
  }>;
  searchParams: Promise<{
    stylesheet?: string;
  }>;
};

function sanitizeUrl(urlStr: string): string {
  return new URL(urlStr).toString();
}

export default async function Page({ params, searchParams }: PageProps) {
  const { formData } = await params;
  const { stylesheet } = await searchParams;

  try {
    const formDataStr = decodeURIComponent(formData);
    const formDataObj = (await Iron.unseal(
      formDataStr,
      process.env.SESSION_PASSWORD || '',
      Iron.defaults
    )) as EmbeddedJoinFormData;

    const headersList = await headers();
    const nonce = getNonce(Object.fromEntries(headersList.entries()));

    return (
      <div>
        <EmbeddedJoinForm encrypted={formDataStr} fields={formDataObj.fields} />
        {stylesheet && (
          <style nonce={nonce}>{`@import url(${sanitizeUrl(
            stylesheet
          )})`}</style>
        )}
        {!stylesheet && (
          <style nonce={nonce}>{`
            body {
              padding: 0.5rem;
            }

            .zetkin-joinform__field {
              margin-bottom: 1rem;
            }

            .zetkin-joinform__field input[type=text], .zetkin-joinform__field select {
              width: 100%;
              max-width: 600px;
              padding: 0.3rem;
              font-size: 1.5rem;
            }

            .zetkin-joinform__submit-button {
              border-width: 0;
              font-size: 1.5rem;
              background-color: black;
              color: white;
              padding: 0.5rem 1rem;
              border-radius: 0.2rem;
            }
          `}</style>
        )}
      </div>
    );
  } catch (err) {
    return notFound();
  }
}
