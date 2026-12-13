const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (clean(body?.website, 100)) return Response.json({ ok: true }); // спам-бот

  const problem = clean(body?.problem, 1000);
  const address = clean(body?.address, 200);
  const phone = clean(body?.phone, 30);

  if (!problem || phone.replace(/\D/g, "").length < 10) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const res = await fetch(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: `Нова заявка\n\n${problem}\n\nАдреса: ${address || "-"}\nТелефон: ${phone}`,
      }),
    }
  );

  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}