import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import disasterImg from "@/assets/disaster-relief.jpg";
import { Droplets, Home, Pill, Truck } from "lucide-react";

const efforts = [
  { icon: Droplets, title: "Clean Water Distribution", desc: "Providing safe drinking water to flood-affected areas." },
  { icon: Home, title: "Temporary Shelters", desc: "Setting up relief camps and temporary shelters for displaced families." },
  { icon: Pill, title: "Medical Aid", desc: "Distributing essential medicines and first-aid supplies." },
  { icon: Truck, title: "Supply Distribution", desc: "Food, clothing, and essential supplies delivered to remote areas." },
];

const DisasterRelief = () => (
  <Layout>
    <PageHeader title="Disaster Relief" subtitle="Rapid response during floods, earthquakes, and natural calamities." breadcrumb="What We Do" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Eastern Uttar Pradesh is highly vulnerable to floods and other natural disasters. Koshish mobilizes within hours of any calamity to provide immediate relief to affected communities.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our disaster relief operations have supported thousands of families across multiple floods and earthquake events, delivering critical supplies when they're needed most.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img src={disasterImg} alt="Disaster relief" className="w-full object-cover" />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {efforts.map((e) => (
            <div key={e.title} className="rounded-xl border bg-card p-6 text-center">
              <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted text-primary">
                <e.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">{e.title}</h3>
              <p className="text-sm text-muted-foreground">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default DisasterRelief;
