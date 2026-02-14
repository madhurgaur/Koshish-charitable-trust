import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Award } from "lucide-react";

const awards = [
  { year: "2023", title: "Best NGO in Disability Care", org: "UP State Government" },
  { year: "2022", title: "Community Service Excellence Award", org: "Gorakhpur District Administration" },
  { year: "2021", title: "Outstanding Disaster Relief Contribution", org: "National Disaster Management Authority" },
  { year: "2020", title: "Social Impact Award", org: "Eastern UP NGO Federation" },
];

const AwardsPage = () => (
  <Layout>
    <PageHeader title="Awards & Recognition" subtitle="Our work has been recognized by various institutions." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container max-w-3xl">
        <div className="flex flex-col gap-6">
          {awards.map((a) => (
            <div key={a.title} className="flex items-start gap-4 rounded-xl border bg-card p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-light text-secondary">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold text-primary">{a.year}</span>
                <h3 className="font-display font-bold text-foreground">{a.title}</h3>
                <p className="text-sm text-muted-foreground">{a.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default AwardsPage;
