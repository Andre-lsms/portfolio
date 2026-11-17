import { Resend } from "resend";

/**
 * Envio do formulário de contato (Resend): um e-mail interno para o estúdio
 * e uma confirmação automática para quem escreveu.
 *
 * Variáveis: RESEND_API_KEY (obrigatória) e, opcionais, CONTACT_EMAIL_TO,
 * CONTACT_EMAIL_FROM e CONTACT_CONFIRMATION_FROM.
 */

const TO = process.env.CONTACT_EMAIL_TO ?? "contato@andrestudio.com.br";
const FROM = process.env.CONTACT_EMAIL_FROM ?? "Portfólio <site@andrestudio.com.br>";
const CONFIRMATION_FROM =
  process.env.CONTACT_CONFIRMATION_FROM ?? "AS Design <design@andrestudio.com.br>";

const LIMITS = { name: 80, email: 254, assunto: 120, message: 1000 } as const;
type Field = keyof typeof LIMITS;

/** Escapa o texto digitado no formulário antes de colocá-lo no HTML. */
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const multiline = (value: string) => escapeHtml(value).replace(/\n/g, "<br>");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Corpo inválido." }, { status: 400 });
  }

  const fields = {} as Record<Field, string>;
  for (const key of Object.keys(LIMITS) as Field[]) {
    const value = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (!value || value.length > LIMITS[key]) {
      return Response.json(
        { success: false, error: `Campo inválido: ${key}.` },
        { status: 400 },
      );
    }
    fields[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ success: false, error: "E-mail inválido." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY não configurada.");
    return Response.json({ success: false, error: "Envio indisponível." }, { status: 500 });
  }
  const resend = new Resend(apiKey);

  const name = escapeHtml(fields.name);
  const firstName = escapeHtml(fields.name.split(/\s+/)[0]);
  const email = escapeHtml(fields.email);
  const assunto = escapeHtml(fields.assunto);
  const message = multiline(fields.message);

  try {
    // 1. E-MAIL INTERNO (o que o estúdio recebe)
    const internal = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: fields.email,
      subject: `[Novo Contato] ${fields.assunto}`,
      html: layout(
        "Novo Contato <span>//</span>",
        `
        <div class="field"><div class="label">Nome do Cliente</div><div class="value">${name}</div></div>
        <div class="field"><div class="label">E-mail para Retorno</div><div class="value">
          <a href="mailto:${email}" style="color: #1a1a1a; text-decoration: none; font-weight: 500;">${email}</a>
        </div></div>
        <div class="field"><div class="label">Assunto / Interesse</div><div class="value">${assunto}</div></div>
        <div class="field"><div class="label">Mensagem</div><div class="message-box">${message}</div></div>
        `,
        "André Santos Studio • E-mail Automático Interno",
      ),
    });
    if (internal.error) throw new Error(internal.error.message);

    // 2. E-MAIL DO CLIENTE (confirmação automática)
    await resend.emails.send({
      from: CONFIRMATION_FROM,
      to: [fields.email],
      subject: `Recebemos sua mensagem, ${fields.name.split(/\s+/)[0]}!`,
      html: layout(
        "Mensagem Recebida",
        `
        <p class="text-block" style="font-size: 20px; font-weight: bold; color: #1a1a1a;">Olá, ${firstName}!</p>
        <p class="text-block">Obrigado por entrar em contato. Este é um e-mail automático apenas para confirmar que recebi a sua mensagem referente a <strong>${assunto}</strong>.</p>
        <p class="text-block">Vou analisar os detalhes com calma e retornarei o mais breve possível neste mesmo e-mail para darmos o próximo passo no seu projeto.</p>
        <div class="field" style="margin-top: 40px;">
          <div class="label">Resumo da sua mensagem</div>
          <div class="message-box" style="font-style: italic;">${message}</div>
        </div>
        `,
        "André Santos Studio <br>• Este é um e-mail automático e não deve ser respondido.",
      ),
    });

    return Response.json({ success: true, id: internal.data?.id ?? null });
  } catch (error) {
    console.error("Erro ao enviar e-mail de contato:", error);
    return Response.json({ success: false, error: "Falha no envio." }, { status: 502 });
  }
}

/** Mesma identidade visual para os dois e-mails. */
function layout(title: string, content: string, footer: string) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>${CSS}</style>
</head>
<body>
  <div class="container">
    <div class="header"><h1>${title}</h1></div>
    <div class="content">${content}</div>
    <div class="footer">${footer}</div>
  </div>
</body>
</html>`;
}

const CSS = `
  body, p, h1, h2, div { margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
  body { background-color: #F9F8F6; color: #1a1a1a; padding: 40px 20px; }
  .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #eaeaea; }
  .header { background-color: #71562C; padding: 40px; text-align: left; }
  .header h1 { color: #ffffff; font-size: 16px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase; margin: 0; }
  .header span { color: #e6d5b8; opacity: 0.7; }
  .content { padding: 40px; }
  .field { margin-bottom: 30px; }
  .field:last-child { margin-bottom: 0; }
  .text-block { font-size: 15px; line-height: 1.8; color: #444444; margin-bottom: 20px; }
  .label { font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #888888; margin-bottom: 10px; font-weight: bold; }
  .value { font-size: 16px; color: #1a1a1a; line-height: 1.5; padding: 16px 20px; background-color: #F9F8F6; border-radius: 8px; border-left: 4px solid #71562c; }
  .message-box { padding: 24px; background-color: #F9F8F6; border-radius: 12px; font-size: 15px; line-height: 1.8; color: #333333; border: 1px solid #f0f0f0; white-space: pre-wrap; }
  .footer { padding: 30px 40px; background-color: #fafafa; border-top: 1px solid #eaeaea; text-align: center; font-size: 10px; color: #aaaaaa; letter-spacing: 1px; text-transform: uppercase; line-height: 1.8; }
`;
