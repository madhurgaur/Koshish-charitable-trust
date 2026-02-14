import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import heroBg from "@/assets/hero-bg.jpg";

const Overview = () => (
  <Layout>
    <PageHeader title="About Koshish" subtitle="Learn about our journey, mission, and the impact we've made since 2017." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Koshish Charitable Trust was founded in 2017 in Gorakhpur, Uttar Pradesh, with a simple yet powerful mission — to provide free treatment and care to children with mental disabilities. What started with just 3 children has now grown into a movement serving over 30 children and their families.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our team of dedicated volunteers, therapists, and social workers provides comprehensive support including medical treatment, nutritious meals, transportation, and emotional counseling — all completely free of charge.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond disability care, Koshish has expanded its reach to include disaster relief operations during floods and earthquakes, ensuring no community is left behind when calamity strikes.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img src={heroBg} alt="Koshish children" className="w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Overview;
