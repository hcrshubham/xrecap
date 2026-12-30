import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Accurate Response Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function AccurateResponseLayout({ children }) {
  return children;
}
