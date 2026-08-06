import bcrypt from "bcryptjs";

const password = process.argv[2];
if (!password) {
  console.error("Usage: node scripts/hash-admin-password.mjs <password>");
  process.exit(1);
}

const hash = await bcrypt.hash(password, 10);
console.log("Add to .env.local:");
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
