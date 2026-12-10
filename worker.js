export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("LoveHint AI 💜 — Online");
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    if (!env.WEBHOOK_SECRET ||
        request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) {
      return new Response("Forbidden", { status: 403 });
    }

    const update = await request.json();
    const chatId = update.message?.chat?.id;
    const text = update.message?.text;

    if (!chatId || !text) {
      return new Response("OK");
    }

    const reply = text === "/start"
      ? "Привіт! 💜 Я LoveHint AI — твій помічник у спілкуванні."
      : "Повідомлення отримано 💜 Штучний інтелект ще підключаємо.";

    const result = await fetch(
      `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: reply
        })
      }
    );

    return new Response(result.ok ? "OK" : "Telegram error", {
      status: result.ok ? 200 : 502
    });
  }
};
