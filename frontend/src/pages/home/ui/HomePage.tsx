import { Link } from '@tanstack/react-router';
import { Button } from '@/shared/ui';

export function HomePage() {
  return (
    <section className="space-y-10">
      <div className="relative overflow-hidden rounded-card border border-line bg-surface p-8 sm:p-12 lg:p-16">
        
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />

        <div className="relative space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/12 px-3 py-1 text-sm font-semibold text-brand-600 dark:text-brand-300">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Quiz Builder
          </span>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Build quizzes with a{' '}
            <span className="text-brand-500">bold, simple</span> flow.
          </h1>

          <p className="max-w-xl text-base text-muted sm:text-lg">
            Create quizzes with true/false, free-text and multiple-choice questions — then browse,
            preview and manage them.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link to="/create">
              <Button size="lg" className="w-full sm:w-auto">
                + Create a quiz
              </Button>
            </Link>
            <Link to="/quizzes">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Browse quizzes
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Feature title="True / False" body="Quick boolean questions with a correct answer." />
        <Feature title="Text answer" body="Free-text questions with an expected response." />
        <Feature title="Multiple choice" body="Checkbox options with one or more correct picks." />
      </div>
    </section>
  );
}

/** Page-local marketing card; intentionally not promoted to a shared component. */
function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <div className="mb-2 h-1.5 w-10 rounded-full bg-brand-500" />
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{body}</p>
    </div>
  );
}
