import type { LoaderFunctionArgs} from "@remix-run/cloudflare";

export const loader = async ({ context }: LoaderFunctionArgs) => {
  try {
    return await context.db.search_areas.findMany();
  } catch (error) {
    console.error("Failed to load search_areas:", error);
    throw new Response("Internal Server Error", { status: 500 });
  }
}