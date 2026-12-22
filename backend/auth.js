const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const db = require("./db");
const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32)
  throw Error("Configure JWT_SECRET with at least 32 random characters");
const credentials = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  password: z
    .string()
    .min(8)
    .refine((p) => Buffer.byteLength(p) <= 72, "Password exceeds 72 bytes"),
});
router.post("/register", async (req, res) => {
  const { email, password } = credentials.parse(req.body);
  if(await db.user.findUnique({where:{email},select:{id:true}})) return res.status(409).json({error:"Email already registered."});
  const user = await db.user.create({
    data: { email, passwordHash: await bcrypt.hash(password, 12) },
    select: { id: true, email: true },
  });
  res.status(201).json({ user });
});
router.post("/login", async (req, res) => {
  const { email, password } = credentials.parse(req.body);
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ error: "Email or password is incorrect." });
  const token = jwt.sign({}, secret, {
    subject: user.id,
    expiresIn: "8h",
    algorithm: "HS256",
  });
  res.json({ user: { id: user.id, email }, token });
});
function authenticate(req, res, next) {
  const token = req.get("Authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  try {
    req.userId = jwt.verify(token, secret, { algorithms: ["HS256"] }).sub;
    if (!z.uuid().safeParse(req.userId).success) throw Error();
  } catch {
    return res.status(401).json({ error: "Please log in again." });
  }
  next();
}
module.exports = { router, authenticate };

