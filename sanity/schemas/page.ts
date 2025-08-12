export default {
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    { name: "title", type: "string" },
    { name: "slug", type: "slug", options: { source: "title" } },
    { name: "hero", type: "text" },
    { name: "blocks", type: "array", of: [{ type: "string" }] }
  ]
}
