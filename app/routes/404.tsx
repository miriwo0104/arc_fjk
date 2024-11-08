import { errorPageMeta } from '~/components/root/RootErrorBoundary';

export const meta = errorPageMeta;

export default function NotFound() {
  throw new Response('Not Found', { status: 404 }); // The error is caught by RootErrorBoundary
}
