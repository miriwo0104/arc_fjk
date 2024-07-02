import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
  useLoaderData,
} from "@remix-run/react";
import stylesheet from "~/tailwind.css?url";
import type { LoaderFunctionArgs, LinksFunction } from "@remix-run/cloudflare";
import NotFound from "./routes/404";
import InternalServerError from "./routes/500";
import { json } from "@remix-run/cloudflare";

const isAuthorized = (request: Request, context: { cloudflare: { env: Env } }) => {
  const header = request.headers.get('Authorization');
  if (!header) return false;
  const base64 = header.replace('Basic ', '');

  // Bufferの代わりにatob関数を使用
  const decoded = atob(base64);
  const [username, password] = decoded.split(':');

  return username === context.cloudflare.env.BASIC_AUTH_ID && password === context.cloudflare.env.BASIC_AUTH_PASS;
};

export const loader = ({ request, context }: LoaderFunctionArgs) => {
  if (isAuthorized(request, context)) {
    return json({ authorized: true });
  } else {
    return json({ authorized: false }, { status: 401 });
  }
};

export function Layout({ children }: { children: React.ReactNode }) {
  const { authorized } = useLoaderData<typeof loader>();
  if (!authorized) {
    return <>Authorization Required</>;
  }
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (error.status === 404) {
    return <NotFound />;
  }

  return <InternalServerError />;
}

export const links: LinksFunction = () => [
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  {
    rel: "icon",
    type: "image/png",
    sizes: "192x192",
    href: "/android-chrome-192x192.png",
  },
  {
    rel: "icon",
    type: "image/png",
    sizes: "512x512",
    href: "/android-chrome-512x512.png",
  },
  { rel: "stylesheet", href: stylesheet },
];