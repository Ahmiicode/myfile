// Run once: node scripts/create-admin.mjs
// Asks for your admin email and password and saves them (password hashed) to .env.local.
import fs from "node:fs";
import crypto from "node:crypto";
import readline from "node:readline";
import bcrypt from "bcryptjs";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let hidden = false;
rl._writeToOutput = (text) => {
  if (!hidden) rl.output.write(text);
};
const ask = (question, secret = false) =>
  new Promise((resolve) => {
    rl.question(question, (answer) => {
      if (secret) rl.output.write("\n");
      hidden = false;
      resolve(answer);
    });
    hidden = secret;
  });

const email = (await ask("Admin email: ")).trim().toLowerCase();
const password = await ask("Password (at least 12 characters, hidden): ", true);
const again = await ask("Repeat password: ", true);
rl.close();

if (!email.includes("@")) throw new Error("That is not an email address.");
if (password.length < 12) throw new Error("Password must be at least 12 characters.");
if (password !== again) throw new Error("The passwords do not match.");

const file = ".env.local";
const values = {
  ADMIN_EMAIL: email,
  ADMIN_PASSWORD_HASH_B64: Buffer.from(await bcrypt.hash(password, 12)).toString("base64"),
};
let env = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
if (!/^NEXTAUTH_SECRET=/m.test(env)) values.NEXTAUTH_SECRET = crypto.randomBytes(32).toString("base64");
if (!/^NEXTAUTH_URL=/m.test(env)) values.NEXTAUTH_URL = "http://localhost:3000";

for (const [key, value] of Object.entries(values)) {
  const line = `${key}=${value}`;
  env = new RegExp(`^${key}=.*$`, "m").test(env) ? env.replace(new RegExp(`^${key}=.*$`, "m"), () => line) : `${env.trimEnd()}\n${line}\n`;
}
fs.writeFileSync(file, env);
console.log("Saved to .env.local. Add the same ADMIN_EMAIL, ADMIN_PASSWORD_HASH_B64 and NEXTAUTH_SECRET in Vercel.");
