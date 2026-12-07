import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";

const uppercase = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const lowercase = "abcdefghijkmnopqrstuvwxyz";
const numbers = "23456789";
const lifetimeMs = 5 * 60 * 1000;

function getSecret() {
  const secret =
    process.env.SMTP_APP_PASSWORD || process.env.EMAIL_APP_PASSWORD;
  if (!secret) {
    throw new Error("Set SMTP_APP_PASSWORD to enable CAPTCHA.");
  }
  return secret;
}

function getEncryptionKey() {
  return createHash("sha256").update(getSecret()).digest();
}

function createAnswer() {
  const characters = [
    uppercase[randomInt(uppercase.length)],
    lowercase[randomInt(lowercase.length)],
    numbers[randomInt(numbers.length)],
  ];
  const alphabet = uppercase + lowercase + numbers;

  while (characters.length < 6) {
    characters.push(alphabet[randomInt(alphabet.length)]);
  }

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(index + 1);
    [characters[index], characters[swapIndex]] = [
      characters[swapIndex],
      characters[index],
    ];
  }

  return characters.join("");
}

function createImage(answer) {
  const characters = Array.from(answer, (character, index) => {
    const x = 20 + index * 32;
    const rotation = randomInt(-17, 18);
    const color = index % 3 === 0 ? "#1E1E1E" : "#8A5A00";
    return `<text x="${x}" y="48" transform="rotate(${rotation} ${x} 38)" fill="${color}" font-family="Arial,sans-serif" font-size="31" font-weight="700">${character}</text>`;
  });
  const noise = Array.from({ length: 5 }, () => {
    const y1 = randomInt(12, 59);
    const y2 = randomInt(12, 59);
    return `<path d="M${randomInt(0, 210)} ${y1} Q${randomInt(35, 175)} ${randomInt(0, 72)} ${randomInt(0, 210)} ${y2}" fill="none" stroke="#FDC425" stroke-opacity=".48" stroke-width="1.5"/>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 72"><rect width="210" height="72" rx="12" fill="#FBFFEE"/>${noise.join("")}${characters.join("")}</svg>`;
}

export function createCaptcha() {
  const answer = createAnswer();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(
      JSON.stringify({ answer, expiresAt: Date.now() + lifetimeMs }),
      "utf8",
    ),
    cipher.final(),
  ]);
  const token = [
    iv.toString("base64url"),
    encrypted.toString("base64url"),
    cipher.getAuthTag().toString("base64url"),
  ].join(".");

  return {
    token,
    svg: createImage(answer),
  };
}

export function verifyCaptcha(token, answer) {
  if (
    typeof token !== "string" ||
    token.length > 2048 ||
    typeof answer !== "string" ||
    answer.length !== 6 ||
    !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)
  ) {
    return false;
  }

  try {
    const [encodedIv, encodedPayload, encodedTag] = token.split(".");
    const iv = Buffer.from(encodedIv, "base64url");
    const encrypted = Buffer.from(encodedPayload, "base64url");
    const tag = Buffer.from(encodedTag, "base64url");
    if (iv.length !== 12 || tag.length !== 16 || encrypted.length > 1024) {
      return false;
    }

    const decipher = createDecipheriv(
      "aes-256-gcm",
      getEncryptionKey(),
      iv,
    );
    decipher.setAuthTag(tag);
    const payload = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]).toString("utf8");
    const challenge = JSON.parse(payload);
    const expectedAnswer = Buffer.from(challenge.answer);
    const suppliedAnswer = Buffer.from(answer);

    return (
      Number.isFinite(challenge.expiresAt) &&
      challenge.expiresAt > Date.now() &&
      expectedAnswer.length === suppliedAnswer.length &&
      timingSafeEqual(expectedAnswer, suppliedAnswer)
    );
  } catch {
    return false;
  }
}
