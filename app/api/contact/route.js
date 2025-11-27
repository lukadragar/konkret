import nodemailer from "nodemailer";

export async function POST(req) {
  const data = await req.formData();
  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: email,
    to: process.env.MAIL_USER,
    subject: `Novo sporočilo s spletne strani od ${name}`,
    text: message,
  });

  return new Response("OK", { status: 200 });
}
