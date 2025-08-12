export default {
  name: "pathway",
  title: "Pathway",
  type: "document",
  fields: [
    { name: "name", type: "string" },
    { name: "outcomeTarget", type: "string" },
    { name: "prerequisites", type: "array", of: [{ type: "string" }] },
    { name: "milestones", type: "array", of: [{ type: "string" }] },
    { name: "evidenceItems", type: "array", of: [{ type: "url" }] }
  ]
}
