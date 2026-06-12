import { Outlet } from '@tanstack/react-router';
import { Header } from '@/widgets/header';

export function RootLayout() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:max-w-4xl lg:py-14">
        <Outlet />
      </main>
    </div>
  );
}
