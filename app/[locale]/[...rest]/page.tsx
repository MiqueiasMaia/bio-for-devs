import { notFound } from "next/navigation";

/** Any address under a locale that matches no page renders the 404 page. */
export default function CatchAll() {
  notFound();
}
