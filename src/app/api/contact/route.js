import nodemailer from "nodemailer";
import { verifyCaptcha } from "@/lib/captcha";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const { name, email, phone, message, captchaToken, captchaAnswer } = body;
  if (
    typeof name !== "string" ||
    name.trim().length < 1 ||
    name.trim().length > 100 ||
    typeof email !== "string" ||
    email.length > 254 ||
    !emailPattern.test(email.trim()) ||
    typeof phone !== "string" ||
    phone.trim().length < 5 ||
    phone.trim().length > 40 ||
    typeof message !== "string" ||
    message.trim().length < 1 ||
    message.trim().length > 5000
  ) {
    return Response.json(
      { error: "Please complete all fields with valid information." },
      { status: 400 },
    );
  }

  try {
    if (!verifyCaptcha(captchaToken, captchaAnswer)) {
      return Response.json(
        { error: "The security code is incorrect or has expired. Please try again." },
        { status: 400 },
      );
    }
  } catch (error) {
    console.error("Could not verify contact form CAPTCHA:", error);
    return Response.json(
      { error: "Security check is unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const sender = process.env.SMTP_EMAIL || process.env.EMAIL_USER;
  const password = (
    process.env.SMTP_APP_PASSWORD || process.env.EMAIL_APP_PASSWORD
  )?.replace(/\s/g, "");

  if (!sender || !password) {
    return Response.json(
      { error: "Email service is not configured. Please contact the site owner." },
      { status: 503 },
    );
  }

  const port = Number(process.env.SMTP_PORT || 465);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("Invalid SMTP_PORT configuration.");
    return Response.json(
      { error: "Email service is not configured correctly." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === "true"
      : port === 465,
    auth: { user: sender, pass: password },
  });

  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safePhone = escapeHtml(phone.trim());
  const safeMessage = escapeHtml(message.trim()).replace(/\r?\n/g, "<br>");
  const submittedAt = new Date().toISOString();
  const text = [
    "New contact form submission — Text to Speech",
    "",
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Submitted: ${submittedAt}`,
    "",
    "Message:",
    message.trim(),
  ].join("\n");
  const html = `
    <div style="background:#f7f5eb;padding:32px 16px;font-family:Arial,sans-serif;color:#1e1e1e">
      <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #f0dfaa;border-radius:16px;overflow:hidden">
        <div style="background:#fff3c4;padding:24px 28px;border-bottom:1px solid #f0dfaa">
          <p style="margin:0 0 6px;color:#8a5a00;font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">Text to Speech</p>
          <h1 style="margin:0;font-size:22px">New contact form message</h1>
        </div>
        <div style="padding:24px 28px">
          <p style="margin:0 0 20px;color:#555">A visitor submitted the contact form on your Text to Speech website.</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="padding:10px 0;color:#777;width:110px">Name</td><td style="padding:10px 0;font-weight:bold">${safeName}</td></tr>
            <tr><td style="padding:10px 0;color:#777">Email</td><td style="padding:10px 0"><a href="mailto:${safeEmail}" style="color:#8a5a00">${safeEmail}</a></td></tr>
            <tr><td style="padding:10px 0;color:#777">Phone</td><td style="padding:10px 0">${safePhone}</td></tr>
            <tr><td style="padding:10px 0;color:#777">Submitted</td><td style="padding:10px 0">${submittedAt}</td></tr>
          </table>
          <div style="margin-top:20px;padding:18px;background:#fbffee;border-radius:12px">
            <h2 style="margin:0 0 10px;font-size:16px">Message</h2>
            <p style="margin:0;line-height:1.7;overflow-wrap:anywhere">${safeMessage}</p>
          </div>
          <p style="margin:22px 0 0;color:#777;font-size:12px">Reply directly to this email to respond to the sender.</p>
        </div>
      </div>
    </div>`;

  try {
    await transporter.sendMail({
      from: { name: "Text to Speech Website", address: sender },
      to: sender,
      replyTo: { name: name.trim(), address: email.trim() },
      subject: "New contact form submission | Text to Speech",
      text,
      html,
    });

    return Response.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Could not send contact form email:", error);
    return Response.json(
      { error: "We could not send your message right now. Please try again later." },
      { status: 500 },
    );
  }
}
