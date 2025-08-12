export default {
  name: "settings",
  title: "Settings",
  type: "document",
  fields: [
    { name: "brandTokens", type: "text" },
    { name: "contactChannels", type: "array", of: [{ type: "string" }] },
    { name: "capCounter", type: "number" },
    { name: "privacyCopy", type: "text" }
  ]
}
