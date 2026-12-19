import type { Locale } from "@/i18n/config";

const text = {
  es: {
    lang: "es",
    title: "Esta página ya no existe",
    body: "Los cursos y el blog se retiraron de la web.",
    link: "Ir a la portada",
    home: "/",
  },
  en: {
    lang: "en",
    title: "This page no longer exists",
    body: "The courses and the blog were removed from the site.",
    link: "Go to the home page",
    home: "/en",
  },
} as const;

export function gone(locale: Locale): Response {
  const t = text[locale];
  const html = `<!doctype html><html lang="${t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${t.title}</title></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;color:#0a0a0a;background:#fafaf9"><h1>${t.title}</h1><p>${t.body}</p><p><a href="${t.home}">${t.link}</a></p></body></html>`;

  return new Response(html, {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
