import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Email Writing Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function EmailWritingLayout({ children }) {
  return children;
}
