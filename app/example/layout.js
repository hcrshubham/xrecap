import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Example",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function ExampleLayout({ children }) {
  return children;
}
