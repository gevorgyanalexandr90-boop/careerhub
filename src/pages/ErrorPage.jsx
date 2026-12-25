import { useRouteError } from 'react-router';
import Logo from '@/components/brand/Logo.jsx';
import Button from '@/components/ui/Button.jsx';

/** Shown instead of a blank page if something in the app breaks. */
export default function ErrorPage() {
  const error = useRouteError();
  if (import.meta.env.DEV) console.error(error);
  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-start justify-center px-6">
      <Logo />
      <h1 className="type-page mt-10">This page stopped working</h1>
      <p className="mt-3 text-lg">Your saved jobs and applications are safe. Reload the page, and if it happens again, start from the homepage.</p>
      <div className="mt-7 flex gap-3">
        <Button onClick={() => window.location.reload()}>Reload page</Button>
        <Button variant="outline" to="/">
          Go to the homepage
        </Button>
      </div>
    </main>
  );
}
