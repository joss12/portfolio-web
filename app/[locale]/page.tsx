import type { Metadata } from 'next';

import { setRequestLocale } from 'next-intl/server';


import {
  createSEOMetadata,
  resolveSEOLocale,
} from '@/lib/seo';




import HomePage from './HomePage';

type HomePageProps = {
  params: Promise<{
    locale: string;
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
    'home',
  );
}

export default async function Page({
  params,
}: HomePageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  return <HomePage />;
}



