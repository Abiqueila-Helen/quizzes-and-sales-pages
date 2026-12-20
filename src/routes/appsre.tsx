import { createFileRoute } from "@tanstack/react-router";
import AppsrePage from "@/pages/AppsrePage";

export const Route = createFileRoute("/appsre")({
  head: () => ({
    meta: [
      { title: "Ressignifica | Cultive o amor-próprio todos os dias" },
      {
        name: "description",
        content:
          "Trilhas de afirmações para ressignificar crenças, com afirmação do dia, evolução e lembretes. Planos a partir de R$ 3,99 por mês.",
      },
      { property: "og:title", content: "Ressignifica | Cultive o amor-próprio todos os dias" },
      {
        property: "og:description",
        content:
          "Trilhas de afirmações para ressignificar crenças, com afirmação do dia, evolução e lembretes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ressignifica.app/appsre" },
    ],
    links: [{ rel: "canonical", href: "https://ressignifica.app/appsre" }],
  }),
  component: AppsrePage,
});
