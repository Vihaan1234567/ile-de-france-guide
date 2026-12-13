// Supabase Edge Function : envoie le courriel de bienvenue avec Resend.
// Déploiement : supabase functions deploy send-welcome
// Secret requis : supabase secrets set RESEND_API_KEY=...
// À brancher sur un Database Webhook (INSERT dans email_subscribers).
Deno.serve(async (req) => {
  const payload = await req.json().catch(() => null);
  const email = payload?.record?.email;
  if (!email) return new Response("no email", { status: 400 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Guides touristiques <onboarding@resend.dev>",
      to: [email],
      subject: "Bienvenue — Guides touristiques : Île-de-France",
      html: "<p>Bonjour ! Merci de votre inscription. Venez vite nous voir en Île-de-France !</p>",
    }),
  });

  return new Response(await res.text(), { status: res.status });
});
