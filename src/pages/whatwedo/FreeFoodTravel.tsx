import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Utensils, Bus, Package, Clock } from "lucide-react";

const services = [
  { icon: Utensils, title: "Nutritious Meals", desc: "Balanced, healthy meals provided to children and families at our center daily." },
  { icon: Bus, title: "Travel Support", desc: "Free transportation for families who cannot afford to travel to our treatment center." },
  { icon: Package, title: "Take-Home Rations", desc: "Monthly ration kits for families in extreme need to ensure food security at home." },
  { icon: Clock, title: "Emergency Support", desc: "Round-the-clock food and travel assistance during emergencies and crises." },
];

const FreeFoodTravel = () => (
  <Layout>
    <PageHeader title="Free Food & Travel Support" subtitle="Ensuring no family goes hungry or misses treatment due to poverty." breadcrumb="What We Do" />
    <section className="py-16">
      <div className="container">
        <p className="max-w-3xl text-muted-foreground leading-relaxed mb-12">
          Many families we serve cannot afford basic meals, let alone travel expenses to reach our center. We ensure these barriers are removed by providing free nutritious meals and complete travel support.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="flex items-start gap-4 rounded-xl border bg-card p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default FreeFoodTravel;
