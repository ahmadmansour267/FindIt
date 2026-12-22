require("dotenv").config({ quiet: true });
const express = require("express");
const { ZodError } = require("zod");
const { router, authenticate } = require("./auth");
const app = express();
app.use(require("cors")());
app.use(express.json({ limit: "16kb" }));
app.use("/auth", router);
app.use("/reports", authenticate, require("./reports"));
app.use((req, res) => res.status(404).json({ error: "Unknown route." }));
app.use((err, req, res, next) => {
  if (err instanceof ZodError) {
    const issue = err.issues[0];
    return res
      .status(400)
      .json({
        error: [issue.path.join("."), issue.message].filter(Boolean).join(": "),
      });
  }
  if (err.code === "P2002")
    return res.status(409).json({ error: "Email already registered." });
  if (err.code === "P2025")
    return res.status(404).json({ error: "Report no longer available." });
  if (err.status >= 400 && err.status < 500)
    return res.status(err.status).json({ error: "Invalid request body." });
  console.error(err.code || err.name);
  res.status(500).json({ error: "Server error. Please try again." });
});
app.listen(process.env.PORT || 4000, process.env.HOST || "127.0.0.1", () =>
  console.log("FindIt API listening"),
);
