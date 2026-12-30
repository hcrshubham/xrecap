import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Text Summarizer Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function TextSummarizeLayout({ children }) {
  return children;
}
