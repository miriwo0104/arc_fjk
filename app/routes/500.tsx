import { errorPageMeta } from "~/components/root/RootErrorBoundary";

export const meta = errorPageMeta;

export default function InternalServerError() {
  throw new Response("Internal Server Error", { status: 500 }); // The error is caught by RootErrorBoundary
}
