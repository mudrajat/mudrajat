const staticExport = process.env.STATIC_EXPORT === "1";
export default {
  ...(staticExport && { output: "export" }),
  trailingSlash: true,
  poweredByHeader: false,
};
