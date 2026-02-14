import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { FileCheck } from "lucide-react";

const certs = [
  { title: "12A Registration Certificate", desc: "Income Tax exemption under Section 12A" },
  { title: "80G Certificate", desc: "Donors eligible for tax deduction under Section 80G" },
  { title: "NGO Darpan Registration", desc: "Registered with NITI Aayog under NGO Darpan" },
  { title: "Society Registration", desc: "Registered under the Societies Registration Act, 1860" },
];

const CertificatesPage = () => (
  <Layout>
    <PageHeader title="Certificates" subtitle="Our registrations and certifications for full transparency." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2">
          {certs.map((c) => (
            <div key={c.title} className="flex items-start gap-4 rounded-xl border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                <FileCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default CertificatesPage;
