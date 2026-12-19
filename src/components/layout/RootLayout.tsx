import { Outlet } from 'react-router-dom';
import { LenisProvider } from '../../app/providers/LenisProvider';
import { PageShell } from './PageShell';

export function RootLayout() {
  return (
    <LenisProvider>
      <PageShell>
        <Outlet />
      </PageShell>
    </LenisProvider>
  );
}
