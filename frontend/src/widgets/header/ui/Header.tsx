import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '@/features/theme-toggle';

const navLink =
  'rounded-lg px-3 py-1.5 text-sm font-semibold text-muted transition-colors hover:bg-elevated hover:text-ink sm:text-[0.95rem]';
const navLinkActive = 'bg-brand-500/12 text-brand-600 dark:text-brand-300';


export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6 lg:max-w-4xl">
        <Link to="/" className="flex items-center gap-2 font-heading text-lg font-extrabold">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500 text-sm text-white">
            Q
          </span>
          <span className="hidden sm:inline">Quiz Builder</span>
        </Link>
        <nav className="flex items-center gap-1">
          <Link to="/quizzes" className={navLink} activeProps={{ className: navLinkActive }}>
            Quizzes
          </Link>
          <Link to="/create" className={navLink} activeProps={{ className: navLinkActive }}>
            Create
          </Link>
        </nav>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
