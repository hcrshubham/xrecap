import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Dashboard",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function DashboardLayout({ children }) {
  return children;
}
