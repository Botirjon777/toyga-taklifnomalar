import { NextResponse } from "next/server";

export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token || token === "your_bot_token_here") {
    return NextResponse.json(
      { error: "Bot tokeni o'rnatilmagan" },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/getUpdates`,
    );
    const data = await response.json();
    console.log("Telegram Updates:", JSON.stringify(data, null, 2));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Xatolik yuz berdi" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log("--- Incoming POST Request ---");
    console.log(JSON.stringify(data, null, 2));

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Bot tokeni yo'q" },
        { status: 500 },
      );
    }

    // --- HANDLE TELEGRAM WEBHOOK (e.g. /start) ---
    if (data.message && data.message.text === "/start") {
      const welcomeText = `
<b>Assalomu alaykum!</b> 👋

Siz <b>WeddingInvite</b> botiga xush kelibsiz. 
Biz orqali siz o'zingizning to'y taklifnomangiz holatini kuzatib borishingiz mumkin.

Buyurtma berish uchun quyidagi saytimizga o'ting:
🌐 <a href="https://toyga-taklifnomalar.vercel.app/">WeddingInvite.uz</a>
      `.trim();

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: data.message.chat.id,
          text: welcomeText,
          parse_mode: "HTML",
        }),
      });
      return NextResponse.json({ success: true });
    }

    // --- HANDLE WEBSITE FORM SUBMISSION ---
    if (!chatId) {
      console.error("Telegram chat ID missing");
      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 },
      );
    }

    const text = `
<b>🆕 Yangi Buyurtma!</b>
━━━━━━━━━━━━━━
<b>👤 Ismlar:</b> ${escapeHtml(data.groomName)} & ${escapeHtml(data.brideName)}
<b>📅 Sana:</b> ${data.date}
<b>📍 Manzil:</b> ${escapeHtml(templateValue(data.location))}
<b>🎨 Shablon:</b> ${data.template}
<b>📞 Tel:</b> ${data.phone}
<b>📨 Telegram:</b> @${data.telegram.replace("@", "")}
━━━━━━━━━━━━━━
<i>⚡️ Tezda bog'laning!</i>
    `.trim();

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "HTML",
        }),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      console.error("Telegram API error:", error);
      throw new Error("Telegram notification failed");
    }

    return NextResponse.json({
      success: true,
      botUrl: process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL,
    });
  } catch (error) {
    console.error("Order submission error:", error);
    return NextResponse.json(
      { success: false, message: "Buyurtmani yuborishda xatolik yuz berdi" },
      { status: 500 },
    );
  }
}

function templateValue(val: string) {
  return val || "Ko'rsatilmagan";
}

function escapeHtml(unsafe: any) {
  if (typeof unsafe !== "string") return String(unsafe || "");
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
