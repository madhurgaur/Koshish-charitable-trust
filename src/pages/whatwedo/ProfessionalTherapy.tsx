import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Stethoscope, MessageCircle, Hand, Music } from "lucide-react";

const therapies = [
  { icon: Stethoscope, title: "Occupational Therapy", desc: "Helping children develop fine motor skills and daily living activities." },
  { icon: MessageCircle, title: "Speech Therapy", desc: "Improving communication abilities through specialized speech and language programs." },
  { icon: Hand, title: "Behavioral Therapy", desc: "Applied behavior analysis and positive reinforcement techniques." },
  { icon: Music, title: "Art & Music Therapy", desc: "Creative therapies that promote emotional expression and cognitive development." },
];

const ProfessionalTherapy = () => (
  <Layout>
    <PageHeader title="Professional Therapy" subtitle="Expert therapeutic services for holistic child development." breadcrumb="What We Do" />
    <section className="py-16">
      <div className="container">
        <p className="max-w-3xl text-muted-foreground leading-relaxed mb-12">
          Our therapy programs are led by qualified professionals who specialize in child development and disability care. We offer a range of evidence-based therapies tailored to each child's needs.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {therapies.map((t) => (
            <div key={t.title} className="flex items-start gap-4 rounded-xl border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                <t.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default ProfessionalTherapy;
