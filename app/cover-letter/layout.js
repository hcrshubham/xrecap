import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Cover Letter Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function CoverLetterLayout({ children }) {
  return children;
}
