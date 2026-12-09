import type { Metadata } from 'next';

import { setRequestLocale } from 'next-intl/server';

//import { getPageMetadata } from '@/lib/seo';

import {
  createSEOMetadata,
  resolveSEOLocale,
} from '@/lib/seo';

import ContactForm from './ContactForm';

type ContactPageProps = {
  params: Promise<{
    locale: string;
  }>;

  searchParams: Promise<{
    service?: string | string[];
    prefill?: string | string[];
  }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return createSEOMetadata(
    resolveSEOLocale(locale),
    'contact',
  );
}

export default async function ContactPage({
  params,
  searchParams,
}: ContactPageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const query = await searchParams;

  const initialService =
    typeof query.service === 'string'
      ? query.service
      : '';

  const shouldPrefill =
    query.prefill === '1';

  return (
    <ContactForm
      key={`${initialService}:${shouldPrefill}`}
      initialService={initialService}
      shouldPrefill={shouldPrefill}
    />
  );
}
