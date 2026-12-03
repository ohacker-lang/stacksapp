import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/LegalPage";

export const Route = createFileRoute("/security")({
  head: () => ({ meta: [{ title: legalTitle("security") }] }),
  component: () => <LegalPage k="security" />,
});
