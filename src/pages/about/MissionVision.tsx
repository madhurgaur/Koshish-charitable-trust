import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Target, Eye, Heart } from "lucide-react";

const cards = [
  { icon: Target, title: "Our Mission", text: "To provide free, holistic care to children with mental disabilities and extend compassionate support to communities affected by disasters, ensuring dignity and hope for every life we touch." },
  { icon: Eye, title: "Our Vision", text: "A world where every child, regardless of ability, has access to quality healthcare, education, and the opportunity to thrive — and no community faces a disaster alone." },
  { icon: Heart, title: "Our Values", text: "Compassion, Integrity, Inclusivity, and Resilience guide everything we do. We believe in serving without discrimination and empowering communities to build a better future." },
];

const MissionVision = () => (
  <Layout>
    <PageHeader title="Mission & Vision" subtitle="The guiding principles behind everything we do." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="rounded-xl border bg-card p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-muted text-primary">
                <c.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-foreground">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default MissionVision;
