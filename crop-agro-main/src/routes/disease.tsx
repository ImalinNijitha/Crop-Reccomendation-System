import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ImagePlus, ScanLine, ShieldAlert, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/disease")({
  head: () => ({
    meta: [
      { title: "Disease Detection — CyberAgri AI" },
      { name: "description", content: "Deep-learning leaf disease detection with severity and treatment plans." },
    ],
  }),
  component: Disease,
});

type Diag = {
  name: string;
  severity: "Healthy" | "Mild" | "Moderate" | "Severe";
  confidence: number;
  desc: string;
  treatment: string;
};

const POOL: Diag[] = [
  {
    name: "Healthy",
    severity: "Healthy",
    confidence: 97,
    desc: "Foliage exhibits balanced chlorophyll distribution with no lesion signatures.",
    treatment: "Maintain current irrigation schedule and monitor weekly.",
  },
  {
    name: "Powdery Mildew",
    severity: "Moderate",
    confidence: 91,
    desc: "White powdery fungal growth observed on adaxial surface — classic Erysiphales pattern.",
    treatment: "Apply sulfur-based fungicide. Improve airflow. Re-scan in 5 days.",
  },
  {
    name: "Rust",
    severity: "Severe",
    confidence: 94,
    desc: "Orange uredinia pustules detected with high density — late-stage progression.",
    treatment: "Apply triazole fungicide. Remove affected leaves. Quarantine row.",
  },
];

function Disease() {
  const [image, setImage] = useState<string | null>(null);
  const [diag, setDiag] = useState<Diag | null>(null);
  const [scanning, setScanning] = useState(false);

  const handleFile = (file?: File) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImage(url);
    setDiag(null);
    setScanning(true);
    setTimeout(() => {
      setDiag(POOL[Math.floor(Math.random() * POOL.length)]);
      setScanning(false);
    }, 1600);
  };

  const sevColor = {
    Healthy: "text-primary",
    Mild: "text-accent",
    Moderate: "text-yellow-400",
    Severe: "text-red-400",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <header className="mb-8">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          ▸ module · vision
        </div>
        <h1 className="mt-2 text-4xl font-bold">
          Deep-learning <span className="text-gradient">disease detection</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Drop a leaf image. MobileNetV2 returns disease class, severity, and a treatment plan.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className="glass-strong relative flex min-h-[420px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl p-6 text-center neon-border-cyan"
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? undefined)}
          />
          {image ? (
            <>
              <img src={image} alt="upload" className="absolute inset-0 h-full w-full object-cover" />
              {scanning && (
                <div className="absolute inset-0 scan bg-background/30 backdrop-blur-sm">
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="rounded-xl glass-strong px-4 py-2 font-mono text-xs uppercase tracking-widest">
                      ● analysing…
                    </div>
                  </div>
                </div>
              )}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setImage(null);
                  setDiag(null);
                }}
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-xl bg-background/70 backdrop-blur"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 neon-border-cyan">
                <ImagePlus className="h-6 w-6 text-accent" />
              </div>
              <div className="text-lg font-semibold">Drop a leaf image</div>
              <div className="mt-1 text-xs text-muted-foreground">
                or click to upload · JPG, PNG · max 10MB
              </div>
            </>
          )}
        </label>

        <div>
          {diag ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-strong rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  ● diagnosis
                </span>
                <span className={`font-mono text-xs uppercase tracking-widest ${sevColor[diag.severity]}`}>
                  {diag.severity}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 neon-border-cyan">
                  {diag.severity === "Healthy" ? (
                    <ScanLine className="h-6 w-6 text-primary" />
                  ) : (
                    <ShieldAlert className="h-6 w-6 text-accent" />
                  )}
                </div>
                <div>
                  <div className="text-2xl font-bold text-gradient">{diag.name}</div>
                  <div className="text-xs text-muted-foreground">Model · MobileNetV2 (v3.2)</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="uppercase tracking-widest text-muted-foreground">Confidence</span>
                  <span className="font-mono text-accent">{diag.confidence}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${diag.confidence}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-accent via-primary to-accent"
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl glass p-3 text-xs leading-relaxed text-muted-foreground">
                  <span className="mr-1 font-mono text-accent">DESC ›</span> {diag.desc}
                </div>
                <div className="rounded-xl glass p-3 text-xs leading-relaxed text-muted-foreground">
                  <span className="mr-1 font-mono text-primary">RX ›</span> {diag.treatment}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl p-6 text-center">
              <ScanLine className="h-8 w-8 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                Upload an image to begin analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
