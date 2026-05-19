import { Router } from "express";
import { randomUUID } from "crypto";
import { createHmac } from "crypto";

const router = Router();

interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

const users: Map<string, User> = new Map();

function hashPassword(password: string): string {
  return createHmac("sha256", process.env.SESSION_SECRET ?? "denim-secret")
    .update(password)
    .digest("hex");
}

function generateToken(userId: string): string {
  const payload = { userId, iat: Date.now() };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64");
  const sig = createHmac("sha256", process.env.SESSION_SECRET ?? "denim-secret")
    .update(data)
    .digest("hex");
  return `${data}.${sig}`;
}

router.post("/auth/register", (req, res) => {
  const { username, email, password } = req.body as {
    username: string;
    email: string;
    password: string;
  };

  if (!username || !email || !password) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }

  const existing = [...users.values()].find((u) => u.email === email);
  if (existing) {
    res.status(400).json({ error: "Email already registered" });
    return;
  }

  const user: User = {
    id: randomUUID(),
    username,
    email,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  users.set(user.id, user);

  const token = generateToken(user.id);

  res.status(201).json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
});

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body as { email: string; password: string };

  if (!email || !password) {
    res.status(400).json({ error: "Email and password required" });
    return;
  }

  const user = [...users.values()].find((u) => u.email === email);
  if (!user || user.passwordHash !== hashPassword(password)) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const token = generateToken(user.id);

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
});

export default router;
