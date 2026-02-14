import { useState } from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Heart, Shield, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const presetAmounts = [500, 1000, 2500, 5000, 10000, 25000];

const Donate = () => {
  const { toast } = useToast();
  const [amount, setAmount] = useState<number | "">("");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(1000);

  const currentAmount = selectedPreset || amount;

  const handleDonate = () => {
    if (!currentAmount || currentAmount < 1) {
      toast({ title: "Please enter an amount", variant: "destructive" });
      return;
    }
    toast({
      title: "Razorpay Integration",
      description: `Payment gateway will process ₹${currentAmount}. Razorpay integration placeholder.`,
    });
  };

  return (
    <Layout>
      <PageHeader title="Donate" subtitle="Your generosity transforms lives. Every rupee counts." breadcrumb="Support Us" />
      <section className="py-16">
        <div className="container max-w-2xl">
          <div className="rounded-2xl border bg-card p-8 md:p-10">
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">Choose Your Donation</h2>
            <p className="text-muted-foreground text-sm mb-8">All donations are eligible for tax exemption under Section 80G.</p>

            {/* Preset amounts */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {presetAmounts.map((a) => (
                <button
                  key={a}
                  onClick={() => { setSelectedPreset(a); setAmount(""); }}
                  className={`rounded-lg border py-3 text-sm font-semibold transition-colors ${
                    selectedPreset === a
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary/50"
                  }`}
                >
                  ₹{a.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <div className="mb-8">
              <label className="text-sm font-medium text-foreground mb-2 block">Or enter custom amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">₹</span>
                <input
                  type="number"
                  min={1}
                  max={10000000}
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value ? Number(e.target.value) : "");
                    setSelectedPreset(null);
                  }}
                  className="w-full rounded-lg border bg-background py-3 pl-8 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            {/* Donate button */}
            <button
              onClick={handleDonate}
              className="w-full rounded-full bg-secondary py-3.5 font-semibold text-secondary-foreground hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Heart className="h-4 w-4" />
              Donate {currentAmount ? `₹${Number(currentAmount).toLocaleString("en-IN")}` : "Now"}
            </button>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-primary" /> 100% Secure</div>
              <div className="flex items-center gap-1.5"><CreditCard className="h-4 w-4 text-primary" /> Razorpay Protected</div>
              <div className="flex items-center gap-1.5">📜 80G Tax Benefit</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Donate;
