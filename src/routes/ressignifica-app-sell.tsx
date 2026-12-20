import { createFileRoute } from "@tanstack/react-router";
import RessignificaAppSellPage from "@/pages/RessignificaAppSellPage";

const TITLE = "Ressignifica | Cultive o amor-próprio todos os dias";
const DESC =
  "Trilhas de afirmações, evolução diária e lembretes para cultivar o amor-próprio e ressignificar crenças. Planos a partir de R$ 3,99 por mês.";
const URL = "https://ressignifica.app/ressignifica-app-sell";

export const Route = createFileRoute("/ressignifica-app-sell")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "product" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: RessignificaAppSellPage,
});
