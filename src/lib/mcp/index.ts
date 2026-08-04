import { defineMcp } from "@lovable.dev/mcp-js";
import listIndustries from "./tools/list_industries";
import getIndustryDetails from "./tools/get_industry_details";
import getContactInfo from "./tools/get_contact_info";
import bookDemoLink from "./tools/book_demo_link";

export default defineMcp({
  name: "makemyops-mcp",
  title: "MakeMyOps",
  version: "0.1.0",
  instructions:
    "Public information about MakeMyOps, the UK workforce management platform by Zaam AI Tech. Use `list_industries` to discover the industries MakeMyOps serves, `get_industry_details` for the full landing-page content of one industry (problems, benefits, features, FAQs), `get_contact_info` for company contact details, and `book_demo_link` to get the demo booking URL.",
  tools: [listIndustries, getIndustryDetails, getContactInfo, bookDemoLink],
});
