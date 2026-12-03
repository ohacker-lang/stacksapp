import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: legalTitle("privacy") }] }),
  component: () => <LegalPage k="privacy" />,
});
