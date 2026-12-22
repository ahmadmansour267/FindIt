const router = require("express").Router();
const { z } = require("zod");
const db = require("./db");
const field = (min, max) => z.string().trim().min(min).max(max);
const schema = z.strictObject({
  name: field(2, 100),
  description: field(5, 1500),
  location: field(2, 150),
  category: z.enum(["Keys", "Wallets", "Electronics", "Student IDs", "Other"]),
  status: z.enum(["Lost", "Found"]),
  contact: field(5, 254).refine(
    (v) =>
      z.email().safeParse(v).success ||
      (/^\+?[\d ().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ""))),
    "Enter an email or phone number.",
  ),
});
router.get("/", async (req, res) => {
  res.json({
    reports: await db.report.findMany({ orderBy: { createdAt: "desc" } }),
  });
});
router.post("/", async (req, res) => {
  const data = schema.parse(req.body);
  const report = await db.report.create({
    data: { ...data, ownerId: req.userId },
  });
  res.status(201).json({ report });
});
router.param("id", async (req, res, next, id) => {
  const report = await db.report.findUnique({
    where: { id: z.uuid().parse(id) },
  });
  if (!report)
    return res.status(404).json({ error: "Report no longer available." });
  req.report = report;
  next();
});
function owned(req, res, next) {
  if (req.report.ownerId !== req.userId)
    return res
      .status(403)
      .json({ error: "Only the author can change this report." });
  req.where = { id: req.report.id, ownerId: req.userId };
  next();
}
router.get("/:id", (req, res) => res.json({ report: req.report }));
router.put("/:id", owned, async (req, res) => {
  const report = await db.report.update({
    where: req.where,
    data: schema.parse(req.body),
  });
  res.json({ report });
});
router.delete("/:id", owned, async (req, res) => {
  await db.report.delete({ where: req.where });
  res.json({ deleted: true });
});
module.exports = router;
