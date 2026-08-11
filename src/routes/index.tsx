import { createFileRoute, redirect } from "@tanstack/react-router";

// The Embriosul site is a standalone HTML/CSS/vanilla-JS build served from
// /public (public/index.html). "/" forwards to it.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Embriosul — Formação prática em Embriologia e RHA" },
      {
        name: "description",
        content:
          "Escola de educação profissional em Embriologia e Reprodução Humana Assistida. Teoria online ao vivo e práticas presenciais em Curitiba/PR.",
      },
      { property: "og:title", content: "Embriosul — Formação prática em Embriologia e RHA" },
      {
        property: "og:description",
        content:
          "Da teoria à prática de laboratório de FIV: capacitação técnica com corpo docente atuante em clínicas de reprodução humana.",
      },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ href: "/index.html" });
  },
  component: () => null,
});
