export default {
  async fetch(request, env) {
    return new Response("LoveHint AI 💜 — Online", {
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    });
  }
};
