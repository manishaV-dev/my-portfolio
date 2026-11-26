"use client";
import React from "react";

const previewThemes = {
  spectosoft: "from-violet-950 via-indigo-950 to-slate-950",
  screener: "from-fuchsia-950 via-purple-950 to-slate-950",
  hcalls: "from-cyan-950 via-sky-950 to-slate-950",
  klizo: "from-amber-950 via-stone-950 to-neutral-950",
  lms: "from-blue-950 via-slate-900 to-indigo-950",
  analytics: "from-emerald-950 via-teal-950 to-slate-950",
  gemini: "from-indigo-950 via-violet-950 to-slate-950",
  rasacode: "from-rose-950 via-pink-950 to-slate-950",
  topclasses: "from-sky-950 via-blue-950 to-slate-950",
};

function MockupBody({ variant }) {
  switch (variant) {
    case "spectosoft":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-medium text-emerald-300 leading-none">
                WS Live • 142 Agents
              </span>
            </div>
            <span className="text-[9px] leading-none px-2 py-1 rounded bg-violet-500/30 text-violet-200 border border-violet-400/30">
              OCR + Replay
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md bg-white/10 px-2.5 py-2 border border-white/10">
              <div className="text-[9px] text-white/65 leading-tight">Active</div>
              <div className="text-xs font-semibold text-white mt-0.5 leading-tight">
                94.2%
              </div>
            </div>
            <div className="rounded-md bg-white/10 px-2.5 py-2 border border-white/10">
              <div className="text-[9px] text-white/65 leading-tight">Load</div>
              <div className="text-xs font-semibold text-emerald-300 mt-0.5 leading-tight">
                -35%
              </div>
            </div>
            <div className="rounded-md bg-white/10 px-2.5 py-2 border border-white/10">
              <div className="text-[9px] text-white/65 leading-tight">Alerts</div>
              <div className="text-xs font-semibold text-amber-300 mt-0.5 leading-tight">
                3 Risk
              </div>
            </div>
          </div>
        </div>
      );

    case "screener":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium text-fuchsia-200 leading-none">
              ATS Pipeline • AI Eval
            </span>
            <span className="text-[9px] leading-none px-2 py-1 rounded bg-emerald-500/25 text-emerald-300 border border-emerald-400/30">
              94% Job-Fit
            </span>
          </div>

          <div className="rounded-md bg-white/10 px-2.5 py-2.5 border border-white/10">
            <div className="flex justify-between text-[10px] text-white/90 mb-2 leading-tight">
              <span>Resume Parsing &amp; ATS</span>
              <span className="text-emerald-300 font-medium">Passed</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-11/12 rounded-full bg-fuchsia-400" />
            </div>
          </div>
        </div>
      );

    case "hcalls":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium text-cyan-200 leading-none">
              Live AI Interviewer
            </span>
            <span className="text-[9px] leading-none px-2 py-1 rounded bg-cyan-500/25 text-cyan-200 border border-cyan-400/30">
              Scorecard: 8.9/10
            </span>
          </div>
          <div className="rounded-md bg-white/10 p-2 border border-white/10 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-cyan-400/30 border border-cyan-300/50 flex items-center justify-center text-[8px] leading-none text-cyan-200">
                AI
              </span>
              <div className="h-1.5 w-4/5 rounded bg-white/25" />
            </div>
            <div className="flex items-center justify-end gap-1.5">
              <div className="h-1.5 w-3/5 rounded bg-cyan-400/45" />
              <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[8px] leading-none text-white">
                U
              </span>
            </div>
          </div>
          <div className="flex items-end justify-center gap-1 h-3">
            {[40, 75, 100, 60, 90, 50, 85, 65, 95, 45].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="w-1 rounded-full bg-cyan-300/80"
              />
            ))}
          </div>
        </div>
      );

    case "klizo":
      return (
        <div className="flex-1 flex items-center justify-between gap-3">
          <div className="space-y-2 flex-1">
            <div className="text-[10px] font-medium text-amber-200 leading-tight">
              GSAP + Framer Pipeline
            </div>
            <div className="h-2 w-full rounded bg-white/15 overflow-hidden">
              <div className="h-full w-11/12 bg-gradient-to-r from-amber-400 to-orange-400 rounded" />
            </div>
            <div className="flex gap-1.5">
              <span className="text-[9px] leading-none px-2 py-1 rounded bg-white/10 text-white/80">
                60 FPS
              </span>
              <span className="text-[9px] leading-none px-2 py-1 rounded bg-emerald-500/25 text-emerald-300">
                +60% Perf
              </span>
            </div>
          </div>
          <div className="w-14 h-14 rounded-full border-4 border-emerald-400/80 bg-emerald-500/15 flex flex-col items-center justify-center shrink-0">
            <span className="text-sm font-bold text-white leading-none">99</span>
            <span className="text-[7px] uppercase tracking-wider text-emerald-200 mt-0.5 leading-none">
              Score
            </span>
          </div>
        </div>
      );

    case "lms":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between text-[10px] text-blue-200 leading-none">
            <span>Course Modules</span>
            <span className="text-[9px] px-2 py-1 rounded bg-blue-500/25 border border-blue-400/25">
              Clerk Auth
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["React Hooks", "System UI"].map((c, idx) => (
              <div
                key={c}
                className="rounded-md bg-white/10 p-2 border border-white/10 space-y-2"
              >
                <div className="text-[10px] font-medium text-white leading-tight">
                  {c}
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-blue-400 ${
                      idx === 0 ? "w-4/5" : "w-3/5"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "analytics":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-[10px] text-emerald-200 leading-none">
            <span>Recharts Telemetry</span>
            <span className="text-[9px] px-2 py-1 rounded bg-emerald-500/25 text-emerald-300 font-semibold">
              +28.4%
            </span>
          </div>
          <div className="rounded-md bg-black/30 p-2 border border-white/10 flex items-end justify-between gap-1.5 h-14">
            {[38, 62, 50, 82, 68, 95, 76, 88].map((bar, idx) => (
              <div
                key={idx}
                style={{ height: `${bar}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/60 to-teal-300"
              />
            ))}
          </div>
        </div>
      );

    case "gemini":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-[10px] text-indigo-200 leading-none">
            <span>GenAI Stream</span>
            <span className="text-[9px] px-2 py-1 rounded bg-indigo-500/30 text-indigo-200">
              Real-Time
            </span>
          </div>
          <div className="rounded-md bg-white/10 p-2 border border-white/10 space-y-1.5">
            <div className="h-1.5 w-5/6 rounded bg-gradient-to-r from-indigo-300 to-fuchsia-300 opacity-85" />
            <div className="h-1.5 w-2/3 rounded bg-white/25" />
          </div>
          <div className="rounded-full bg-black/40 border border-white/15 px-2.5 py-1 flex items-center justify-between">
            <span className="text-[9px] text-white/50 leading-none">
              Ask anything...
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400/80" />
          </div>
        </div>
      );

    case "rasacode":
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between text-[10px] text-rose-200 leading-none">
            <span>Digital Agency UI</span>
            <span className="text-[9px] px-2 py-1 rounded bg-rose-500/30 text-rose-200">
              Responsive
            </span>
          </div>
          <div className="rounded-md bg-white/10 p-2 border border-white/10 space-y-1.5">
            <div className="h-2 w-3/4 rounded bg-rose-300/80" />
            <div className="h-1.5 w-full rounded bg-white/20" />
            <div className="flex gap-1.5 pt-0.5">
              <div className="h-3 w-11 rounded bg-rose-400/70" />
              <div className="h-3 w-11 rounded bg-white/15" />
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex-1 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between text-[10px] text-sky-200 leading-none">
            <span>Online Classes</span>
            <span className="text-[9px] px-2 py-1 rounded bg-sky-500/25 border border-sky-400/25">
              Schedule
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {["Math", "Code", "Sci"].map((item) => (
              <div
                key={item}
                className="rounded-md bg-white/10 p-2 text-center border border-white/10"
              >
                <div className="text-[10px] font-semibold text-white leading-tight">
                  {item}
                </div>
                <div className="h-1 w-full rounded bg-sky-300/70 mt-1.5" />
              </div>
            ))}
          </div>
        </div>
      );
  }
}

const ProjectPreview = ({ variant, category, metric, inModal = false }) => {
  const gradient = previewThemes[variant] || "from-slate-900 to-slate-950";

  return (
    <div
      className={`bg-gradient-to-br ${gradient} p-4 flex flex-col gap-3.5 relative overflow-hidden leading-snug`}
    >
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:14px_14px]"
      />

      {/* Top badges */}
      <div
        className={`relative z-10 flex items-center justify-between gap-2 ${
          inModal ? "pr-10" : ""
        }`}
      >
        <span className="text-[11px] leading-tight font-medium px-2.5 py-1 rounded-full bg-white/15 text-white backdrop-blur-sm border border-white/15">
          {category}
        </span>
        <span className="text-[11px] leading-tight font-semibold px-2.5 py-1 rounded-full bg-black/40 text-white backdrop-blur-sm border border-white/10">
          {metric}
        </span>
      </div>

      {/* Uniform-height mini product UI window */}
      <div className="relative z-10 h-[138px] flex flex-col rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-3 shadow-xl group-hover:scale-[1.02] transition-transform duration-300">
        <div className="flex items-center gap-1 mb-2.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300/80" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
        </div>
        <MockupBody variant={variant} />
      </div>
    </div>
  );
};

export default ProjectPreview;
