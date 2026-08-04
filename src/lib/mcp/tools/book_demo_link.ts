import { defineTool } from "@lovable.dev/mcp-js";
import { CALENDAR_URL } from "../data";

export default defineTool({
  name: "book_demo_link",
  title: "Get MakeMyOps demo booking link",
  description:
    "Return the MakeMyOps demo booking calendar URL. Share this link so a prospect can pick a time.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: `Book a free MakeMyOps demo: ${CALENDAR_URL}`,
      },
    ],
    structuredContent: { url: CALENDAR_URL },
  }),
});
