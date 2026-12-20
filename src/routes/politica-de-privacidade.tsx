import { createFileRoute } from "@tanstack/react-router";
import PrivacyPolicy from "@/pages/PrivacyPolicy";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: "Ressignifica | Cultive o amor-próprio todos os dias" },
      {
        name: "description",
        content:
          "Política de privacidade do aplicativo Ressignifica. Saiba como protegemos seus dados.",
      },
      { property: "og:title", content: "Ressignifica | Cultive o amor-próprio todos os dias" },
      {
        property: "og:description",
        content: "Política de privacidade do aplicativo Ressignifica.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://ressignifica.app/politica-de-privacidade" }],
  }),
  component: PrivacyPolicy,
});
