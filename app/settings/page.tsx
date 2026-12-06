import type { Metadata } from 'next';

import { SettingsContent } from './_components/SettingsContent';

export const metadata: Metadata = {
  title: 'Настройки — Juniors Bootcamp',
  robots: { index: false }
};

const SettingsPage = () => <SettingsContent />;

export default SettingsPage;
