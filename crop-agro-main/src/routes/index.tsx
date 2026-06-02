import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Brain,
  CloudRain,
  Droplets,
  FileBarChart,
  Leaf,
  LineChart,
  Mic,
  ScanLine,
  Shield,
  Sprout,
  Sun,
  Wheat,
  Zap,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { GlowCard } from "@/components/GlowCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CyberAgri AI — Intelligent Agriculture Platform" },
      {
        name: "description",
        content:
          "Crop recommendation, disease detection, yield forecasting and soil intelligence powered by deep learning.",
      },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Sprout, title: "Crop Recommendation", desc: "Predict the optimal crop from soil, climate and NPK data with confidence scoring." },
  { icon: Droplets, title: "Smart Fertilizer", desc: "Quantity, cost and environmental impact tuned to your soil profile." },
  { icon: ScanLine, title: "Disease Detection", desc: "MobileNetV2-powered leaf scan with severity and treatment plans." },
  { icon: CloudRain, title: "Weather Intelligence", desc: "Hyperlocal forecast fused with crop-stage modelling." },
  { icon: LineChart, title: "Yield Prediction", desc: "Forecast harvest with seasonality, soil and historic yield signals." },
  { icon: Leaf, title: "Carbon Footprint", desc: "Estimate and reduce per-hectare CO₂ across the season." },
  { icon: Bot, title: "AgriMind Chatbot", desc: "Conversational farming co-pilot, always on, always learning." },
  { icon: Mic, title: "Voice Assistant", desc: "Hands-free queries from the field — speech to action." },
];

const stats = [
  { v: "42K+", l: "Hectares analysed" },
  { v: "98.4%", l: "Disease accuracy" },
  { v: "1.2M", l: "Daily predictions" },
  { v: "31%", l: "Avg water saved" },
];

const activity = [
  { t: "Crop scan", d: "Field A-12 → Rice · 94% confidence", c: "text-primary" },
  { t: "Disease alert", d: "Powdery mildew flagged in sector 7", c: "text-yellow-400" },
  { t: "Irrigation", d: "Auto-paused — 18mm rainfall forecast", c: "text-accent" },
  { t: "Yield update", d: "Wheat plot B revised: +6.2% est.", c: "text-primary" },
  { t: "Carbon", d: "−2.4t CO₂ vs. last cycle", c: "text-[oklch(0.72_0.22_305)]" },
];

function Home() {
  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative isolate overflow-hidden px-4">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0">
          <ParticleField density={40} />
        </div>
        <div className="glow-dot left-[10%] top-[10%] h-72 w-72 bg-primary/40" />
        <div className="glow-dot right-[5%] top-[30%] h-80 w-80 bg-accent/40" />
        <div className="glow-dot left-[30%] bottom-[10%] h-72 w-72 bg-[oklch(0.72_0.22_305)]/40" />

        <div className="relative mx-auto max-w-6xl pb-24 pt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Live · v2.4 · Neural farming OS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
          >
            The <span className="text-gradient">neural operating system</span>
            <br />
            for modern agriculture.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
          >
            CyberAgri AI fuses computer vision, climate models and on-farm telemetry into a
            single intelligent control plane — so every plot performs at its peak.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/dashboard"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Zap className="h-4 w-4" />
              Open the console
            </Link>
            <Link
              to="/crop"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <Brain className="h-4 w-4" />
              Try crop AI
            </Link>
          </motion.div>

          {/* Orbiting hero visualization */}
          <div className="relative mx-auto mt-20 h-[360px] w-[360px] md:h-[460px] md:w-[460px]">
            <div className="absolute inset-0 rounded-full border border-white/10 [mask-image:radial-gradient(circle,black_60%,transparent_70%)]" />
            <div className="absolute inset-6 rounded-full border border-white/10 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-12 rounded-full border border-white/10 animate-[spin_22s_linear_infinite_reverse]" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative grid h-44 w-44 place-items-center rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-[oklch(0.72_0.22_305)]/30 neon-border scan">
                <div className="grid h-32 w-32 place-items-center rounded-full bg-background/60 glass">
                  <Leaf className="h-10 w-10 text-primary" />
                </div>
              </div>
            </div>
            {[Wheat, Droplets, Sun, CloudRain, Sprout, Shield].map((Icon, i) => {
              const angle = (i / 6) * Math.PI * 2;
              const r = 180;
              const x = Math.cos(angle) * r;
              const y = Math.sin(angle) * r;
              return (
                <motion.div
                  key={i}
                  animate={{ y: [y, y - 8, y] }}
                  transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ left: `calc(50% + ${x}px - 24px)`, top: `calc(50% + ${y}px - 24px)` }}
                  className="absolute grid h-12 w-12 place-items-center rounded-2xl glass-strong neon-border-cyan"
                >
                  <Icon className="h-5 w-5 text-accent" />
                </motion.div>
              );
            })}
          </div>

          {/* stats */}
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="glass rounded-2xl p-5 text-left">
                <div className="text-3xl font-bold text-gradient">{s.v}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative mx-auto max-w-6xl px-4 py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              ▸ Capabilities
            </div>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">
              Twelve <span className="text-gradient">intelligent systems</span>,
              <br /> one unified field brain.
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm text-muted-foreground md:block">
            Every module shares context — soil readings inform irrigation, weather
            adjusts fertilizer, disease scans update yield forecasts.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.04 }}
            >
              <GlowCard className="h-full">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 neon-border">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LIVE FEED + DASHBOARD CTA */}
      <section className="relative mx-auto max-w-6xl px-4 py-24">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              ▸ Live telemetry
            </div>
            <h2 className="mt-3 text-4xl font-bold">
              A control plane that <span className="text-gradient">never sleeps</span>.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Streaming predictions, sensor events and weather deltas — visualised in real
              time across your operation.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Activity, k: "Throughput", v: "2,184 req/s" },
                { icon: FileBarChart, k: "Models live", v: "14 / 14" },
                { icon: Shield, k: "Anomalies", v: "0 critical" },
                { icon: CloudRain, k: "Forecast accuracy", v: "96.1%" },
              ].map((m) => (
                <div key={m.k} className="glass flex items-center gap-3 rounded-2xl p-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 neon-border-cyan">
                    <m.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {m.k}
                    </div>
                    <div className="text-base font-semibold">{m.v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-strong relative overflow-hidden rounded-3xl p-5 neon-border-cyan lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm font-semibold">Activity stream</div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                ● live
              </span>
            </div>
            <ul className="space-y-3">
              {activity.map((a, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass flex items-start gap-3 rounded-xl p-3"
                >
                  <span className={`mt-1 h-2 w-2 rounded-full bg-current ${a.c}`} />
                  <div>
                    <div className="text-sm font-medium">{a.t}</div>
                    <div className="text-xs text-muted-foreground">{a.d}</div>
                  </div>
                </motion.li>
              ))}
            </ul>
            <Link
              to="/dashboard"
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Open full dashboard →
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-primary" />
            <span>CyberAgri AI · © {new Date().getFullYear()}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest">
            Built for the future of food.
          </div>
        </div>
      </footer>
    </div>
  );
}
