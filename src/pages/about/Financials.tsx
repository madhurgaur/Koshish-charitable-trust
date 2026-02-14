import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Treatment & Therapy", value: 40, color: "hsl(170, 62%, 30%)" },
  { name: "Food & Nutrition", value: 25, color: "hsl(38, 92%, 50%)" },
  { name: "Travel Support", value: 15, color: "hsl(170, 40%, 50%)" },
  { name: "Disaster Relief", value: 12, color: "hsl(25, 95%, 55%)" },
  { name: "Administration", value: 8, color: "hsl(210, 15%, 70%)" },
];

const Financials = () => (
  <Layout>
    <PageHeader title="Financials" subtitle="Complete transparency on how your donations are utilized." breadcrumb="About Us" />
    <section className="py-16">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Donation Utilization</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe in complete financial transparency. Here's how every rupee you donate is utilized to maximize impact.
            </p>
            <div className="flex flex-col gap-3">
              {data.map((d) => (
                <div key={d.name} className="flex items-center justify-between rounded-lg bg-muted px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-sm font-medium text-foreground">{d.name}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" outerRadius={130} dataKey="value" label={({ name, value }) => `${value}%`}>
                  {data.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Financials;
