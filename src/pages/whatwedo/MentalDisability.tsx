import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Brain, Heart, Users, GraduationCap } from "lucide-react";

const features = [
  { icon: Brain, title: "Diagnostic Assessment", desc: "Comprehensive evaluation by qualified professionals to understand each child's unique needs." },
  { icon: Heart, title: "Personalized Care Plans", desc: "Tailored treatment plans designed for optimal recovery and development." },
  { icon: Users, title: "Family Counseling", desc: "Support and guidance for families to better understand and help their children." },
  { icon: GraduationCap, title: "Skill Development", desc: "Programs to build life skills and promote independence in daily activities." },
];

const MentalDisability = () => (
  <Layout>
    <PageHeader title="Mental Disability Treatment" subtitle="Comprehensive, free treatment for children with mental disabilities." breadcrumb="What We Do" />
    <section className="py-16">
      <div className="container">
        <p className="max-w-3xl text-muted-foreground leading-relaxed mb-12">
          Our mental disability treatment program is at the heart of Koshish. We provide completely free diagnostic, therapeutic, and rehabilitative services to children with various mental disabilities including autism spectrum disorder, intellectual disabilities, cerebral palsy, and more.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4 rounded-xl border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default MentalDisability;
