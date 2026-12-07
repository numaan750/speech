import { createCaptcha, verifyCaptcha } from "@/lib/captcha";

export async function GET() {
  try {
    const challenge = createCaptcha();
    const image = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(challenge.svg)}`;

    return Response.json({
      token: challenge.token,
      image,
    }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Could not create CAPTCHA challenge:", error);
    return Response.json(
      { error: "Security check is unavailable. Please try again later." },
      { status: 503 },
    );
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid verification request." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid verification request." }, { status: 400 });
  }

  try {
    return Response.json({
      valid: verifyCaptcha(body.token, body.answer),
    });
  } catch (error) {
    console.error("Could not verify CAPTCHA challenge:", error);
    return Response.json(
      { error: "Security check is unavailable. Please try again later." },
      { status: 503 },
    );
  }
}
