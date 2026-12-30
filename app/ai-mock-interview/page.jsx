import ToolLandingPage from "@/components/tool-landing-page";
import MockInterviewSetup from "@/components/mock-interview-setup";
import { TOOL_BY_SLUG } from "@/data/aiTools";
import { buildPageMetadata } from "@/lib/seo";

const tool = TOOL_BY_SLUG["ai-mock-interview"];

export const metadata = buildPageMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.path,
});

export default function AiMockInterviewPage() {
  return (
    <ToolLandingPage tool={tool}>
      <MockInterviewSetup />
    </ToolLandingPage>
  );
}
