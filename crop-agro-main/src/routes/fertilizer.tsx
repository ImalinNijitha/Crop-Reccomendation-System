import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Droplets, FlaskConical, Leaf } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/fertilizer")({
  head: () => ({
    meta: [
      { title: "Fertilizer AI — CyberAgri AI" },
      { name: "description", content: "Optimal fertilizer blend, dosage, cost and environmental impact." },
    ],
  }),
  component: Fert,
});

const BLENDS = [
  { name: "Urea + DAP", qty: "120 kg/ha", cost: "$84", impact: "Low" },
  { name: "NPK 20-20-20", qty: "180 kg/ha", cost: "$126", impact: "Medium" },
  { name: "Organic compost", qty: "2.4 t/ha", cost: "$58", impact: "Very low" },
  { name: "MOP + Urea", qty: "150 kg/ha", cost: "$98", impact: "Low" },
];

function Fert() {
  const [N, setN] = useState(60);
  const [P, setP] = useState(40);
  const [K, setK] = useState(55);
  const [moisture, setMoisture] = useState(48);
  const [crop, setCrop] = useState("Rice");
  const [out, setOut] = useState<(typeof BLENDS)[number] | null>(null);

  const run = () => {
    const idx = (N + P + K + moisture) % BLENDS.length;
    setOut(BLENDS[idx]);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="mb-8">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          ▸ module · fertilizer
        </div>
        <h1 className="mt-2 text-4xl font-bold">
          Engineer the <span className="text-gradient">perfect blend</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          We tune dosage, cost and CO₂ impact against your soil + crop profile.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="glass-strong rounded-2xl p-6 lg:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { l: "Nitrogen", v: N, s: setN },
              { l: "Phosphorous", v: P, s: setP },
              { l: "Potassium", v: K, s: setK },
              { l: "Soil moisture %", v: moisture, s: setMoisture },
            ].map((f) => (
              <label key={f.l}>
                <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                  <span>{f.l}</span>
                  <span className="font-mono text-primary">{f.v}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={120}
                  value={f.v}
                  onChange={(e) => f.s(Number(e.target.value))}
                  className="w-full accent-[oklch(0.85_0.21_155)]"
                />
              </label>
            ))}
          </div>

          <div className="mt-6">
            <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
              Crop
            </div>
            <div className="flex flex-wrap gap-2">
              {["Rice", "Wheat", "Maize", "Soybean", "Cotton"].map((c) => (
                <button
                  key={c}
                  onClick={() => setCrop(c)}
                  className={`rounded-xl px-3 py-1.5 text-sm ${
                    crop === c ? "bg-primary text-primary-foreground" : "glass hover:bg-white/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={run}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground"
          >
            <FlaskConical className="h-4 w-4" />
            Generate blend
          </button>
        </div>

        <div className="lg:col-span-2">
          {out ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-strong rounded-2xl p-6 neon-border"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                ● recommended blend
              </div>
              <div className="mt-3 text-3xl font-bold text-gradient">{out.name}</div>
              <div className="text-xs text-muted-foreground">For {crop}</div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { i: Droplets, k: "Dose", v: out.qty },
                  { i: FlaskConical, k: "Cost", v: out.cost },
                  { i: Leaf, k: "Impact", v: out.impact },
                ].map((s) => (
                  <div key={s.k} className="rounded-xl glass p-3 text-center">
                    <s.i className="mx-auto h-4 w-4 text-primary" />
                    <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                      {s.k}
                    </div>
                    <div className="text-sm font-semibold">{s.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl glass p-3 text-xs leading-relaxed text-muted-foreground">
                <span className="mr-1 font-mono text-primary">AI ›</span>
                Apply in two split doses — basal at sowing, top-dress at tillering. Maintain
                soil moisture between 40–60% to maximise uptake.
              </div>
            </motion.div>
          ) : (
            <div className="glass flex h-full min-h-[300px] items-center justify-center rounded-2xl p-6 text-center text-sm text-muted-foreground">
              Run the model to see your blend.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
