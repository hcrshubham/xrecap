import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Improve Text Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function ImproveTextLayout({ children }) {
  return children;
}
