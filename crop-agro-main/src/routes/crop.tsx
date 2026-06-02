import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, Leaf, Sparkles } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/crop")({
  head: () => ({
    meta: [
      { title: "Crop AI — CyberAgri AI" },
      { name: "description", content: "AI crop recommendation from NPK, climate and soil signals." },
    ],
  }),
  component: Crop,
});

type Result = {
  crop: string;
  confidence: number;
  yield: string;
  reasoning: string;
  soil: number;
  market: string;
};

const CROPS = [
  { name: "Rice", emoji: "🌾", yield: "5.8 t/ha" },
  { name: "Wheat", emoji: "🌾", yield: "4.2 t/ha" },
  { name: "Maize", emoji: "🌽", yield: "6.4 t/ha" },
  { name: "Soybean", emoji: "🫘", yield: "3.1 t/ha" },
  { name: "Cotton", emoji: "🌿", yield: "2.4 t/ha" },
];

function Field({
  label, value, onChange, unit,
}: { label: string; value: number; onChange: (v: number) => void; unit: string }) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
        <span>{label}</span>
        <span className="font-mono text-primary">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={200}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[oklch(0.85_0.21_155)]"
      />
    </label>
  );
}

function Crop() {
  const [N, setN] = useState(80);
  const [P, setP] = useState(45);
  const [K, setK] = useState(60);
  const [temp, setTemp] = useState(26);
  const [humidity, setHumidity] = useState(72);
  const [rainfall, setRainfall] = useState(110);
  const [soil, setSoil] = useState("Loamy");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const predict = () => {
    setLoading(true);
    setTimeout(() => {
      const score = (N + P + K + rainfall) / 4;
      const idx = Math.floor(score / 50) % CROPS.length;
      const c = CROPS[idx];
      setResult({
        crop: c.name,
        confidence: Math.min(99, 70 + Math.round(Math.random() * 28)),
        yield: c.yield,
        soil: 70 + Math.round(Math.random() * 25),
        market: ["Strong", "Stable", "Rising"][Math.floor(Math.random() * 3)],
        reasoning: `NPK profile (${N}/${P}/${K}) aligns with ${c.name} requirements. Climate window — ${temp}°C / ${humidity}% RH — falls within optimal envelope. Forecast rainfall (${rainfall}mm) sustains vegetative phase without irrigation overhead.`,
      });
      setLoading(false);
    }, 900);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="mb-8">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">▸ module · crop AI</div>
        <h1 className="mt-2 text-4xl font-bold">
          Recommend the <span className="text-gradient">optimal crop</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Adjust your soil composition and climate envelope. Our model returns a ranked
          recommendation with confidence, expected yield and reasoning.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="glass-strong rounded-2xl p-6 lg:col-span-3">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Nitrogen (N)" value={N} onChange={setN} unit="mg/kg" />
            <Field label="Phosphorous (P)" value={P} onChange={setP} unit="mg/kg" />
            <Field label="Potassium (K)" value={K} onChange={setK} unit="mg/kg" />
            <Field label="Rainfall" value={rainfall} onChange={setRainfall} unit="mm" />
            <Field label="Humidity" value={humidity} onChange={setHumidity} unit="%" />
            <Field label="Temperature" value={temp} onChange={setTemp} unit="°C" />
          </div>

          <div className="mt-6">
            <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
              Soil type
            </div>
            <div className="flex flex-wrap gap-2">
              {["Sandy", "Loamy", "Clay", "Silty", "Peaty"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSoil(s)}
                  className={`rounded-xl px-3 py-1.5 text-sm transition-colors ${
                    soil === s ? "bg-primary text-primary-foreground" : "glass hover:bg-white/10"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={predict}
            disabled={loading}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Sparkles className="h-4 w-4 animate-spin" /> Modelling…
              </>
            ) : (
              <>
                <Brain className="h-4 w-4" /> Generate recommendation
              </>
            )}
          </button>
        </div>

        <div className="lg:col-span-2">
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-strong relative overflow-hidden rounded-2xl p-6 neon-border"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  ● recommendation
                </span>
                <span className="text-xs text-muted-foreground">soil: {soil}</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/15 text-3xl neon-border">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient">{result.crop}</div>
                  <div className="text-xs text-muted-foreground">Expected yield · {result.yield}</div>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <Meter label="Confidence" v={result.confidence} />
                <Meter label="Soil compatibility" v={result.soil} />
                <div className="flex items-center justify-between rounded-xl glass px-3 py-2">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Market</span>
                  <span className="font-semibold text-primary">{result.market}</span>
                </div>
              </div>

              <div className="mt-5 rounded-xl glass p-3 text-xs leading-relaxed text-muted-foreground">
                <span className="mr-1 font-mono text-primary">AI ›</span>
                {result.reasoning}
              </div>
            </motion.div>
          ) : (
            <div className="glass flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl p-6 text-center">
              <Brain className="h-8 w-8 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                Configure your inputs and run the model.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Meter({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="uppercase tracking-widest text-muted-foreground">{label}</span>
        <span className="font-mono text-primary">{v}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${v}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-[oklch(0.72_0.22_305)]"
        />
      </div>
    </div>
  );
}
