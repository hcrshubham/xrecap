import { NOINDEX_NOFOLLOW_METADATA } from "@/lib/seo";

export const metadata = {
  title: "Authentication",
  ...NOINDEX_NOFOLLOW_METADATA,
};

export default function AuthLayout({ children }) {
  return <div className="flex justify-center pt-40">{children}</div>;
}
