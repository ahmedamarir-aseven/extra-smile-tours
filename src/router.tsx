import { createRouter, useRouter, type RouterHistory } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import {
  getActiveUrlLocale,
  getLanguageFromPathname,
  localizePathname,
  setActiveUrlLocale,
  stripLocalePrefix,
} from "./services/localeUrl";
import type { LanguageCode } from "./services/translations";

function DefaultErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-destructive"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred. Please try again.
        </p>
        {import.meta.env.DEV && error.message && (
          <pre className="mt-4 max-h-40 overflow-auto rounded-md bg-muted p-3 text-left font-mono text-xs text-destructive">
            {error.message}
          </pre>
        )}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export interface CreateAppRouterOptions {
  history?: RouterHistory;
  ssrLocale?: LanguageCode;
}

export const getRouter = (options?: CreateAppRouterOptions) => {
  const resolveLocale = () => {
    if (options?.ssrLocale) return options.ssrLocale;
    if (typeof window !== "undefined") {
      // Keep active locale synchronized with external URL path when available
      const pathLang = getLanguageFromPathname(window.location.pathname);
      const active = getActiveUrlLocale();
      // During explicit language navigation, activeUrlLocale may already hold target before pushState
      return active || pathLang;
    }
    return getActiveUrlLocale();
  };

  const router = createRouter({
    routeTree,
    history: options?.history,
    context: {},
    scrollRestoration: false,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent,
    rewrite: {
      input: ({ url }) => {
        if (!options?.ssrLocale) {
          setActiveUrlLocale(getLanguageFromPathname(url.pathname));
        }
        const stripped = stripLocalePrefix(url.pathname);
        if (stripped === url.pathname) return url;
        const next = new URL(url.href);
        next.pathname = stripped;
        return next;
      },
      output: ({ url }) => {
        const lang = resolveLocale();
        const localized = localizePathname(url.pathname, lang);
        if (localized === url.pathname) return url;
        const next = new URL(url.href);
        next.pathname = localized;
        return next;
      },
    },
  });

  return router;
};
