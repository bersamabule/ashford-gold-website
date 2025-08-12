export default {
  name: "essay",
  title: "Essay",
  type: "document",
  fields: [
    { name: "title", type: "string" },
    { name: "dek", type: "string" },
    { name: "author", type: "string" },
    { name: "cover", type: "image" },
    { name: "tags", type: "array", of: [{ type: "string" }] },
    { name: "publishStatus", type: "string", options: { list: ["draft","published"] } },
    { name: "body", type: "array", of: [{ type: "block" }] }
  ]
}
