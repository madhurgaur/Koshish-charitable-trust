import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import teamMember1 from "@/assets/team-member-1.jpg";
import teamMember2 from "@/assets/team-member-2.jpg";

const council = [
  { name: "Dr. Arvind Mishra", role: "Chairperson", image: teamMember1 },
  { name: "Smt. Kamla Devi", role: "Member", image: teamMember2 },
  { name: "Shri Prakash Tiwari", role: "Member", image: teamMember1 },
  { name: "Dr. Meena Agarwal", role: "Member", image: teamMember2 },
];

const GoverningCouncil = () => (
  <Layout>
    <PageHeader title="Governing Council" subtitle="Our governance body ensures accountability and strategic direction." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {council.map((c) => (
            <div key={c.name} className="text-center rounded-xl border bg-card p-6">
              <img src={c.image} alt={c.name} className="mx-auto h-24 w-24 rounded-full object-cover mb-4" />
              <h3 className="font-display font-bold text-foreground">{c.name}</h3>
              <p className="text-sm text-primary">{c.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default GoverningCouncil;
