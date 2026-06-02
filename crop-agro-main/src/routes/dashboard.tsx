import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Pie,
  PieChart,
} from "recharts";
import { Activity, CloudRain, Droplets, Leaf, Sprout, TrendingUp, Zap } from "lucide-react";
import { GlowCard } from "@/components/GlowCard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — CyberAgri AI" },
      { name: "description", content: "Realtime farm intelligence, yield analytics, soil and weather telemetry." },
    ],
  }),
  component: Dashboard,
});

const yieldData = Array.from({ length: 12 }, (_, i) => ({
  m: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  predicted: 40 + Math.sin(i / 1.6) * 18 + i * 1.4,
  actual: 38 + Math.sin(i / 1.6) * 16 + i * 1.2,
}));

const weather = Array.from({ length: 7 }, (_, i) => ({
  d: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i],
  temp: 24 + Math.round(Math.random() * 8),
  rain: Math.round(Math.random() * 22),
}));

const soil = [
  { k: "N", v: 78 },
  { k: "P", v: 64 },
  { k: "K", v: 82 },
  { k: "pH", v: 70 },
  { k: "Moist", v: 56 },
  { k: "Organic", v: 73 },
];

const crops = [
  { name: "Rice", v: 38 },
  { name: "Wheat", v: 26 },
  { name: "Maize", v: 18 },
  { name: "Soy", v: 12 },
  { name: "Other", v: 6 },
];

const CHART_COLORS = ["oklch(0.85 0.21 155)", "oklch(0.78 0.18 220)", "oklch(0.72 0.22 305)", "oklch(0.85 0.18 80)", "oklch(0.7 0.22 25)"];

const kpis = [
  { icon: Sprout, k: "Active fields", v: "248", d: "+12 this week", c: "text-primary" },
  { icon: TrendingUp, k: "Yield forecast", v: "+6.4%", d: "vs. last cycle", c: "text-accent" },
  { icon: Droplets, k: "Water saved", v: "31%", d: "season-to-date", c: "text-[oklch(0.72_0.22_305)]" },
  { icon: CloudRain, k: "Forecast acc.", v: "96.1%", d: "7-day average", c: "text-primary" },
];

function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">▸ console</div>
          <h1 className="mt-2 text-4xl font-bold">Mission control</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Realtime intelligence across your entire operation.
          </p>
        </div>
        <div className="glass rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-widest">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
          Telemetry · streaming
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.k}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlowCard>
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{k.k}</span>
                <k.icon className={`h-4 w-4 ${k.c}`} />
              </div>
              <div className="mt-3 text-3xl font-bold text-gradient-soft">{k.v}</div>
              <div className="mt-1 text-xs text-muted-foreground">{k.d}</div>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass-strong rounded-2xl p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Yield — predicted vs actual</div>
              <div className="text-xs text-muted-foreground">Tonnes / hectare</div>
            </div>
            <Activity className="h-4 w-4 text-accent" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={yieldData}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.85 0.21 155)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="oklch(0.85 0.21 155)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.18 220)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="oklch(0.78 0.18 220)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="m" stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.19 0.03 250)",
                  border: "1px solid oklch(1 0 0 / 0.1)",
                  borderRadius: 12,
                }}
              />
              <Area type="monotone" dataKey="predicted" stroke="oklch(0.85 0.21 155)" fill="url(#g1)" strokeWidth={2} />
              <Area type="monotone" dataKey="actual" stroke="oklch(0.78 0.18 220)" fill="url(#g2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-strong rounded-2xl p-5">
          <div className="mb-4 text-sm font-semibold">Soil health profile</div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={soil}>
              <PolarGrid stroke="oklch(1 0 0 / 0.1)" />
              <PolarAngleAxis dataKey="k" stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <Radar dataKey="v" stroke="oklch(0.85 0.21 155)" fill="oklch(0.85 0.21 155)" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="glass-strong rounded-2xl p-5">
          <div className="mb-4 text-sm font-semibold">7-day weather</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weather}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="d" stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.19 0.03 250)",
                  border: "1px solid oklch(1 0 0 / 0.1)",
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="rain" fill="oklch(0.78 0.18 220)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="temp" fill="oklch(0.85 0.21 155)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-strong rounded-2xl p-5">
          <div className="mb-4 text-sm font-semibold">Crop distribution</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={crops} dataKey="v" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {crops.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 11, color: "oklch(0.7 0.03 230)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-strong rounded-2xl p-5">
          <div className="mb-4 text-sm font-semibold">Carbon trend (t CO₂)</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={yieldData}>
              <CartesianGrid stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="m" stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <YAxis stroke="oklch(0.7 0.03 230)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.19 0.03 250)",
                  border: "1px solid oklch(1 0 0 / 0.1)",
                  borderRadius: 12,
                }}
              />
              <Line type="monotone" dataKey="actual" stroke="oklch(0.72 0.22 305)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 glass-strong rounded-2xl p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-semibold">Live prediction feed</div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-primary">● streaming</span>
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {[
            { i: Leaf, t: "Field A-12", d: "Rice · 94% · NPK optimal" },
            { i: Droplets, t: "Sector 4", d: "Irrigation paused · rain in 3h" },
            { i: Zap, t: "Plot 9", d: "Fertilizer batch dispatched" },
            { i: CloudRain, t: "Zone N", d: "Storm watch · prep 24h" },
          ].map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="glass flex items-center gap-3 rounded-xl p-3"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 neon-border">
                <r.i className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{r.t}</div>
                <div className="text-xs text-muted-foreground">{r.d}</div>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
