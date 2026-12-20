import { createFileRoute } from "@tanstack/react-router";
import TermsOfUse from "@/pages/TermsOfUse";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    meta: [
      { title: "Ressignifica | Cultive o amor-próprio todos os dias" },
      {
        name: "description",
        content:
          "Termos de uso do aplicativo Ressignifica: assinatura, garantia, livro bônus e suporte.",
      },
      { property: "og:title", content: "Ressignifica | Cultive o amor-próprio todos os dias" },
      {
        property: "og:description",
        content:
          "Termos de uso do aplicativo Ressignifica: assinatura, garantia, livro bônus e suporte.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://ressignifica.app/termos-de-uso" }],
  }),
  component: TermsOfUse,
});
