import { createFileRoute } from "@tanstack/react-router";
import { ServicesSection } from "@/components/portfolio/ServicesSection";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "My Services — Muhammad Haseeb Safdar" },
    { name: "description", content: "Android, React.js, full-stack development, backend APIs, Firebase integration and database services by Muhammad Haseeb Safdar." },
    { property: "og:title", content: "My Services — Muhammad Haseeb Safdar" },
    { property: "og:description", content: "Explore Android, web, backend, Firebase and database development services." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ServicesPage,
});

function ServicesPage() {
  return <div className="pt-28"><ServicesSection /></div>;
}