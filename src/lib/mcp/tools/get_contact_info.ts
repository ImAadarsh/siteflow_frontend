import { defineTool } from "@lovable.dev/mcp-js";
import { CALENDAR_URL, COMPANY } from "../data";

export default defineTool({
  name: "get_contact_info",
  title: "Get MakeMyOps contact info",
  description:
    "Return MakeMyOps contact details: company, phone, email, address, website, and the demo booking calendar URL.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = { ...COMPANY, bookDemoUrl: CALENDAR_URL };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
