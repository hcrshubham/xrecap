import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Roadmap Generator Workspace",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function GenerateRoadmapLayout({ children }) {
  return children;
}
