import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import teamMember1 from "@/assets/team-member-1.jpg";
import teamMember2 from "@/assets/team-member-2.jpg";

const team = [
  { name: "Rajesh Gupta", role: "Founder & President", image: teamMember1, bio: "Passionate social worker dedicated to uplifting children with disabilities." },
  { name: "Sunita Sharma", role: "Vice President", image: teamMember2, bio: "Leading community outreach and volunteer coordination efforts." },
  { name: "Amit Verma", role: "Secretary", image: teamMember1, bio: "Managing operations and ensuring smooth execution of all programs." },
  { name: "Priya Singh", role: "Treasurer", image: teamMember2, bio: "Overseeing financial transparency and donation management." },
  { name: "Vikram Yadav", role: "Program Director", image: teamMember1, bio: "Designing and implementing therapy and treatment programs." },
  { name: "Neha Patel", role: "Volunteer Coordinator", image: teamMember2, bio: "Building and managing our growing volunteer network." },
];

const OurTeam = () => (
  <Layout>
    <PageHeader title="Our Team" subtitle="Meet the dedicated individuals behind Koshish Charitable Trust." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t) => (
            <div key={t.name} className="rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-shadow">
              <img src={t.image} alt={t.name} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="font-display font-bold text-foreground">{t.name}</h3>
                <p className="text-sm font-medium text-primary mb-2">{t.role}</p>
                <p className="text-sm text-muted-foreground">{t.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default OurTeam;
