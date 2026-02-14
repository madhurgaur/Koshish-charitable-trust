import { Link } from "react-router-dom";
import { Heart, Users, Utensils, Brain, Stethoscope, CloudRain, ArrowRight, Quote } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import disasterImg from "@/assets/disaster-relief.jpg";
import teamMember1 from "@/assets/team-member-1.jpg";
import teamMember2 from "@/assets/team-member-2.jpg";

const stats = [
  { value: "30+", label: "Children Supported" },
  { value: "7+", label: "Years of Service" },
  { value: "1000+", label: "Meals Served" },
  { value: "5+", label: "Disaster Responses" },
];

const services = [
  { icon: Brain, title: "Mental Disability Treatment", desc: "Comprehensive care and rehabilitation for children with mental disabilities.", link: "/what-we-do/mental-disability" },
  { icon: Utensils, title: "Free Food & Travel", desc: "Nutritious meals and travel support for underprivileged families.", link: "/what-we-do/free-food-travel" },
  { icon: Stethoscope, title: "Professional Therapy", desc: "Expert therapy sessions including speech, occupational, and behavioral therapy.", link: "/what-we-do/professional-therapy" },
  { icon: CloudRain, title: "Disaster Relief", desc: "Rapid response during floods, earthquakes, and other natural calamities.", link: "/what-we-do/disaster-relief" },
];

const testimonials = [
  { name: "Ramesh Kumar", role: "Parent", quote: "Koshish gave my child a new life. The free treatment and care they provide is nothing short of miraculous.", image: teamMember1 },
  { name: "Sunita Devi", role: "Volunteer", quote: "Being part of Koshish has been the most fulfilling experience. Seeing the children smile makes everything worthwhile.", image: teamMember2 },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[85vh] flex items-center">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Children learning" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
      </div>
      <div className="container relative z-10 py-20">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-secondary/20 px-4 py-1.5 text-xs font-semibold text-secondary mb-6 backdrop-blur-sm border border-secondary/30">
            Since 2017 · Gorakhpur, UP
          </span>
          <h1 className="text-4xl font-display font-bold leading-tight text-background md:text-5xl lg:text-6xl">
            Empowering Special Lives Since 2017
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-background/80 max-w-xl">
            Started with just 3 children with mental disabilities, Koshish Charitable Trust now serves 30+ children with free treatment, nutritious food, and travel support across Gorakhpur.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 font-semibold text-secondary-foreground hover:opacity-90 transition-opacity"
            >
              <Heart className="h-4 w-4" /> Donate Now
            </Link>
            <Link
              to="/get-connected"
              className="inline-flex items-center gap-2 rounded-full border-2 border-background/30 px-7 py-3 font-semibold text-background hover:bg-background/10 transition-colors"
            >
              <Users className="h-4 w-4" /> Volunteer With Us
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="bg-primary py-12">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center animate-count-up">
              <div className="text-3xl font-display font-bold text-primary-foreground md:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-primary-foreground/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">What We Do</span>
          <h2 className="mt-2 text-3xl font-display font-bold text-foreground md:text-4xl">Our Core Services</h2>
          <p className="mt-3 mx-auto max-w-xl text-muted-foreground">
            We provide holistic support to children and families in need through dedicated programs.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.link}
              className="group rounded-xl border bg-card p-6 hover:shadow-lg hover:border-primary/30 transition-all"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Disaster Relief Highlight */}
    <section className="bg-section-alt py-20">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Disaster Relief</span>
            <h2 className="mt-2 text-3xl font-display font-bold text-foreground">First Responders When Calamity Strikes</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From devastating floods in Eastern UP to earthquake relief efforts, Koshish has been on the frontlines distributing food, clean water, medicines, and essential supplies to affected families.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Our rapid-response teams mobilize within hours, reaching the most remote and underserved communities first.
            </p>
            <Link
              to="/what-we-do/disaster-relief"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Learn About Our Relief Work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img src={disasterImg} alt="Disaster relief efforts" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">Testimonials</span>
          <h2 className="mt-2 text-3xl font-display font-bold text-foreground">Voices of Hope</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl border bg-card p-8">
              <Quote className="h-8 w-8 text-primary/20 mb-4" />
              <p className="text-foreground leading-relaxed italic">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={t.image} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-primary py-16">
      <div className="container text-center">
        <h2 className="text-3xl font-display font-bold text-primary-foreground md:text-4xl">
          Every Child Deserves a Chance
        </h2>
        <p className="mt-4 mx-auto max-w-lg text-primary-foreground/80">
          Join us in transforming lives. Your support provides treatment, food, and hope to children who need it most.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/donate" className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-3 font-semibold text-secondary-foreground hover:opacity-90 transition-opacity">
            <Heart className="h-4 w-4" /> Donate Now
          </Link>
          <Link to="/get-connected" className="inline-flex items-center gap-2 rounded-full border-2 border-primary-foreground/30 px-8 py-3 font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
