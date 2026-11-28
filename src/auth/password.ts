import bcrypt from "bcryptjs";

export class PasswordError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PasswordError";
  }
}

export function bcryptRounds() {
  const rounds = Number(process.env.BCRYPT_ROUNDS || 12);
  if (!Number.isFinite(rounds) || rounds < 4 || rounds > 15) return 12;
  return rounds;
}

export function assertPassword(password: string) {
  if (password.length < 10 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    throw new PasswordError("Le mot de passe doit contenir au moins 10 caractères, une lettre et un chiffre.");
  }
}

export async function hashPassword(password: string) {
  assertPassword(password);
  return bcrypt.hash(password, bcryptRounds());
}

export async function verifyPassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}
