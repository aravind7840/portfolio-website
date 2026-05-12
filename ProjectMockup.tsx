import type { Project } from "../data/portfolio";

type ProjectMockupProps = {
  project: Project;
};

export default function ProjectMockup({ project }: ProjectMockupProps) {
  return (
    <div className={`relative h-56 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.34),transparent_18%),linear-gradient(135deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:auto,24px_24px]" />
      <div className="absolute inset-x-6 bottom-6 top-8 rounded-2xl border border-white/25 bg-slate-950/55 p-4 backdrop-blur-md">
        <div className="mb-4 flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        {project.pattern === "campus" ? <CampusPattern /> : null}
        {project.pattern === "expense" ? <ExpensePattern /> : null}
        {project.pattern === "ai" ? <AiPattern /> : null}
        {project.pattern === "tasks" ? <TaskPattern /> : null}
      </div>
    </div>
  );
}

function CampusPattern() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-12 rounded-xl border border-cyan-200/20 bg-white/10" />
      ))}
    </div>
  );
}

function ExpensePattern() {
  return (
    <div className="flex h-32 items-end gap-3">
      {[48, 74, 38, 94, 66, 86].map((height) => (
        <div key={height} className="flex-1 rounded-t-xl bg-white/25" style={{ height: `${height}%` }} />
      ))}
    </div>
  );
}

function AiPattern() {
  return (
    <div className="relative h-32">
      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/40 bg-cyan-200/10" />
      {["left-8 top-4", "right-10 top-8", "left-14 bottom-3", "right-16 bottom-0"].map((position) => (
        <span key={position} className={`absolute ${position} h-6 w-6 rounded-full bg-white/30`} />
      ))}
    </div>
  );
}

function TaskPattern() {
  return (
    <div className="space-y-3">
      {["w-11/12", "w-3/4", "w-5/6", "w-2/3"].map((width) => (
        <div key={width} className="flex items-center gap-3">
          <span className="h-4 w-4 rounded-md border border-white/40 bg-white/20" />
          <span className={`h-3 ${width} rounded-full bg-white/25`} />
        </div>
      ))}
    </div>
  );
}