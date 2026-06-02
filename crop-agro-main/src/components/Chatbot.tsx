import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { useState } from "react";

type Msg = { role: "user" | "ai"; text: string };

const seedReplies = [
  "Based on soil moisture at 38% and 12mm forecast rainfall, hold irrigation 24h.",
  "Your NPK ratio favors rice — confidence 92%. Wheat is viable at 71%.",
  "Detected early powdery mildew risk; apply sulfur-based spray within 48h.",
  "Switch to drip irrigation — projected water savings: 31%, yield +6%.",
];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hi — I'm AgriMind. Ask me about crops, soil, weather or disease scans." },
  ]);

  const send = () => {
    const t = input.trim();
    if (!t) return;
    const reply = seedReplies[Math.floor(Math.random() * seedReplies.length)];
    setMessages((m) => [...m, { role: "user", text: t }, { role: "ai", text: reply }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground neon-border ring-pulse transition-transform hover:scale-105"
        aria-label="Open AgriMind assistant"
      >
        {open ? <X className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", damping: 22, stiffness: 220 }}
            className="glass-strong fixed bottom-24 right-6 z-50 flex h-[28rem] w-[22rem] flex-col overflow-hidden rounded-2xl neon-border-cyan"
          >
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold">AgriMind Assistant</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                ● live
              </span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-primary/90 text-primary-foreground"
                        : "glass text-foreground"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-white/5 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about your farm…"
                className="flex-1 rounded-xl bg-white/5 px-3 py-2 text-sm outline-none ring-1 ring-white/10 placeholder:text-muted-foreground focus:ring-primary/50"
              />
              <button
                onClick={send}
                className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
