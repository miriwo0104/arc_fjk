import type { LinksFunction } from "@remix-run/node";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  json,
  ScrollRestoration,
  useLoaderData
} from "@remix-run/react";
import stylesheet from "~/tailwind.css?url";
import type {LoaderFunctionArgs, LinksFunction} from "@remix-run/node";
import styles from "~/styles/tailwind.css?url";
export const links: LinksFunction = () => {
  return [
    { rel: "stylesheet", href: styles }
  ];
};

const isAuthorized = (request: Request) => {
  const header = request.headers.get('Authorization')
  if (!header) return false
  const base64 = header.replace('Basic ', '')
  const [username, password] = Buffer.from(base64, 'base64')
    .toString()
    .split(':')
  return username === process.env.BASIC_AUTH_ID && password === process.env.BASIC_AUTH_PASS
}

export const loader = ({request}: LoaderFunctionArgs) => {
  if (isAuthorized(request)) {
    return json({authorized: true})
  } else {
    return json({authorized: false}, {status: 401})
  }
}

export function Layout({children}: { children: React.ReactNode }) {
  const {authorized} = useLoaderData<typeof loader>()
  if (!authorized) {
    return <>Authorization Required</>
  }
  return (
    <html lang="en">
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

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
];
