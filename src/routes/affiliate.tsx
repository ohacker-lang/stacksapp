import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalTitle } from "@/components/LegalPage";

export const Route = createFileRoute("/affiliate")({
  head: () => ({ meta: [{ title: legalTitle("affiliate") }] }),
  component: () => <LegalPage k="affiliate" />,
});
