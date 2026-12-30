import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Code Converter Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function CodeConverterLayout({ children }) {
  return children;
}
