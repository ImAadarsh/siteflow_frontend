import { defineTool } from "@lovable.dev/mcp-js";
import { INDUSTRIES, SITE_URL } from "../data";

export default defineTool({
  name: "list_industries",
  title: "List MakeMyOps industries",
  description:
    "List the industries MakeMyOps serves, with the URL and short headline for each dedicated landing page.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const items = Object.values(INDUSTRIES).map((i) => ({
      slug: i.slug,
      name: i.name,
      url: `${SITE_URL}${i.path}`,
      headline: i.content.heroTitle,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: { industries: items },
    };
  },
});
