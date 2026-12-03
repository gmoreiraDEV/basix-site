import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";
import { Resend } from "resend";
import { WELLNESS_BOOKING_URL } from "@/lib/wellness-booking";

const connectionString = process.env.POSTGRES_URL || process.env.DATABASE_URL;

if (!connectionString) {
  console.warn(
    "[⚠️] POSTGRES_URL/DATABASE_URL is not set. Form submissions will fail."
  );
}

const pool = connectionString
  ? new Pool({
      connectionString,
      ssl:
        process.env.POSTGRES_SSL === "true"
          ? { rejectUnauthorized: false }
          : undefined,
    })
  : null;

function normalizeBRPhone(input: string | undefined): string {
  if (!input) return "";

  let digits = String(input).replace(/[^\d]/g, "");

  if (!digits.startsWith("55")) {
    digits = "55" + digits;
  }

  return digits;
}

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;
const notificationRecipient = process.env.NOTIFY_EMAIL_TO;
const notificationSender =
  process.env.NOTIFY_EMAIL_FROM ||
  "Basix Digital <no-reply@basixdigital.com.br>";
const basixWhatsappNumber = "+55 11 99135-9596";

async function sendConfirmationEmail(payload: { name: string; email: string; source?: string }) {
  if (!resend) {
    throw new Error(
      "Resend API key ausente. O lead não receberá confirmação por e-mail."
    );
  }

  const { name, email, source } = payload;
  const wellnessBookingCta = source === "wellness"
    ? `<p>Quer conversar com a Basix? <a href="${WELLNESS_BOOKING_URL}">Escolha um horário para a conversa sobre o Wellness</a>.</p>`
    : "";

  const { error } = await resend.emails.send({
    from: notificationSender,
    to: email,
    replyTo: notificationRecipient,
    subject: "Recebemos sua mensagem na Basix",
    html: `
      <h2>Olá, ${name}!</h2>
      <p>Recebemos o seu formulário e nossa equipe entrará em contato em breve.</p>
      ${wellnessBookingCta}
      <p>Se a sua urgência for grande, fale diretamente conosco no WhatsApp: <strong>${basixWhatsappNumber}</strong>.</p>
      <p><a href="https://wa.me/5511991359596">Iniciar conversa no WhatsApp</a></p>
      <p>Obrigado pelo interesse em conversar com a Basix!</p>
    `,
  });

  if (error) {
    throw new Error(
      `[❌] Erro ao enviar confirmação ao lead: ${error.message ?? error}`
    );
  }
}

async function sendNotificationEmail(payload: {
  name: string;
  email: string;
  whatsapp?: string;
  company?: string;
  revenue?: string;
  message: string;
}) {
  if (!resend || !notificationRecipient) {
    console.warn("[ℹ️] Email notifications are not configured.");
    return;
  }

  const { name, email, whatsapp, company, revenue, message } = payload;

  const { error } = await resend.emails.send({
    from: notificationSender,
    to: notificationRecipient,
    replyTo: email,
    subject: "Novo formulário recebido",
    html: `
            <h2>Novo formulário enviado</h2>
            <p><strong>Nome:</strong> ${name}</p>
            <p><strong>E-mail:</strong> ${email}</p>
            ${
              whatsapp
                ? `<p><strong>WhatsApp:</strong> <a href="https://wa.me/${normalizeBRPhone(
                    whatsapp
                  )}">${whatsapp}</a></p>`
                : ""
            }
            ${company ? `<p><strong>Empresa:</strong> ${company}</p>` : ""}
            ${revenue ? `<p><strong>Faturamento:</strong> ${revenue}</p>` : ""}
           <p><strong>Mensagem:</strong></p>
            <p>${message}</p>
        `,
  });

  if (error) {
    console.error("[❌] Erro ao enviar notificação de e-mail:", error);
  }
}

export async function POST(req: NextRequest) {
  if (!pool) {
    return NextResponse.json(
      { status: "error", message: "Configuração do banco de dados ausente." },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { name, email, whatsapp, message, company, revenue, source } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          status: "error",
          message: "Nome, e-mail e mensagem são obrigatórios.",
        },
        { status: 400 }
      );
    }

    const client = await pool.connect();

    try {
      const existing = await client.query(
        "SELECT id FROM leads WHERE email = $1 LIMIT 1",
        [email]
      );

      if (existing.rows.length > 0) {
        return NextResponse.json(
          {
            status: "duplicate",
            message: "Este e-mail já foi registrado. Obrigado pelo interesse!",
          },
          { status: 400 }
        );
      }

      await client.query(
        `INSERT INTO leads (name, email, whatsapp, company, revenue, message, source)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          name,
          email,
          whatsapp ?? null,
          company ?? null,
          revenue ?? null,
          message,
          source ?? "website",
        ]
      );

      // The lead is committed before any email is attempted. Email delivery is
      // best-effort so a Resend outage cannot make a saved submission look lost.
      const emailResults = await Promise.allSettled([
        sendConfirmationEmail({ name, email, source }),
        sendNotificationEmail({
          name,
          email,
          whatsapp,
          company,
          revenue,
          message,
        }),
      ]);

      emailResults.forEach((result, index) => {
        if (result.status === "rejected") {
          const recipient = index === 0 ? "lead confirmation" : "internal notification";
          console.error(`[⚠️] Failed to send ${recipient}; lead remains saved.`, result.reason);
        }
      });

      return NextResponse.json({ status: "success" });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("[🔥] Erro interno na API:", err);
    return NextResponse.json(
      { status: "error", message: "Erro interno no servidor." },
      { status: 500 }
    );
  }
}
