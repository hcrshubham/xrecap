import ToolLandingPage from "@/components/tool-landing-page";
import { TOOL_BY_SLUG } from "@/data/aiTools";
import { buildPageMetadata } from "@/lib/seo";

const tool = TOOL_BY_SLUG["ai-text-summarizer"];

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.path,
});

export default function AiTextSummarizerPage() {
  return <ToolLandingPage tool={tool} />;
}
