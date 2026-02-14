import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Handshake } from "lucide-react";

const partners = [
  { name: "District Administration, Gorakhpur", type: "Government" },
  { name: "BRD Medical College", type: "Healthcare" },
  { name: "Gorakhpur Development Authority", type: "Government" },
  { name: "Lions Club Gorakhpur", type: "Service Club" },
  { name: "Rotary Club Gorakhpur", type: "Service Club" },
  { name: "Local Corporate Sponsors", type: "Corporate" },
];

const Partners = () => (
  <Layout>
    <PageHeader title="Our Partners" subtitle="Together, we create a larger impact. Meet our valued partners." breadcrumb="Partners" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <div key={p.name} className="flex items-center gap-4 rounded-xl border bg-card p-6 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                <Handshake className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">{p.name}</h3>
                <p className="text-xs text-muted-foreground">{p.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Partners;
