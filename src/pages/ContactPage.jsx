import ContactBlock from "../components/ContactBlock";
import PageHeader from "../components/PageHeader";
import { usePageTitle } from "../hooks/usePageTitle";

export default function ContactPage() {
  usePageTitle("Contact — Vighnesh H M");

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact"
        lead="Direct lines for roles, collaborations, and questions about my work."
      />
      <ContactBlock compact />
    </>
  );
}
