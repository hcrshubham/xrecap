import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "AI Mock Interview Session",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function MockInterviewSessionLayout({ children }) {
  return children;
}
