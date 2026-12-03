import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/LegalPage";

export const Route = createFileRoute("/support")({
  head: () => ({ meta: [{ title: legalTitle("support") }] }),
  component: () => <LegalPage k="support" />,
});
