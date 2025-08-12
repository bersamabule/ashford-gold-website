export default {
  name: "proofItem",
  title: "Proof Item",
  type: "document",
  fields: [
    { name: "media", type: "url" },
    { name: "redactionLevel", type: "string" },
    { name: "verificationMeta", type: "text" },
    { name: "consent", type: "boolean" }
  ]
}
