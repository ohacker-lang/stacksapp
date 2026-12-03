import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: legalTitle("terms") }] }),
  component: () => <LegalPage k="terms" />,
});
