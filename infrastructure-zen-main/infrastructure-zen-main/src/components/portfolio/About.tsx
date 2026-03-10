import { GraduationCap, MapPin, Briefcase } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "ICT Graduate", sub: "Network Engineering Focus" },
  { icon: MapPin, label: "Based in Africa", sub: "Open to Remote & Relocation" },
  { icon: Briefcase, label: "Entry Level", sub: "Ready for Professional Role" },
];

const stats = [
  { n: "3+", label: "Lab Projects" },
  { n: "10+", label: "Network Configs" },
  { n: "AWS", label: "Cloud Learning" },
  { n: "CCNA", label: "In Progress" },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      {/* Subtle section divider top */}
      <div className="section-line absolute top-0 left-0 right-0" />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Text column */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary/50" />
              <p className="text-xs font-mono text-primary tracking-widest uppercase">
                // about.me
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Building the Infrastructure
              <br />
              <span className="gradient-text">the World Runs On</span>
            </h2>

            <div className="space-y-4 text-sm text-muted-foreground leading-[1.8]">
              <p>
                I'm an ICT graduate with a deep focus on network engineering, infrastructure design,
                and systems architecture. My passion lies in building reliable, secure, and scalable
                networks that serve as the backbone of modern digital operations.
              </p>
              <p>
                With hands-on experience designing enterprise network topologies, configuring
                Cisco devices, and implementing security policies, I approach every system as an
                engineer — structured, deliberate, and solution-oriented.
              </p>
              <p>
                I'm actively expanding into cloud networking and cybersecurity governance,
                working toward becoming a well-rounded solutions architect who bridges
                on-premises and cloud environments.
              </p>
            </div>

            {/* Stat pills */}
            <div className="grid grid-cols-4 gap-3 mt-10">
              {stats.map(({ n, label }) => (
                <div
                  key={label}
                  className="glass-card px-3 py-4 rounded-xl text-center transition-all duration-300 cursor-default group"
                >
                  <div className="text-lg font-bold gradient-text mb-0.5 group-hover:scale-110 transition-transform duration-200">{n}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cards column */}
          <div className="space-y-3">
            {highlights.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="glass-card p-5 rounded-2xl flex items-center gap-5 group transition-all duration-300 cursor-default"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "hsl(192 100% 50% / 0.1)", border: "1px solid hsl(192 100% 50% / 0.22)" }}
                >
                  <Icon size={18} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground text-sm">{label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
                </div>
                <div className="w-1 h-8 rounded-full bg-primary/15 group-hover:bg-primary/55 transition-all duration-300" />
              </div>
            ))}

            {/* Terminal profile card */}
            <div className="glass-card p-5 rounded-2xl mt-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-13 h-13 rounded-xl flex items-center justify-center text-xl font-bold text-primary-foreground shrink-0"
                  style={{ background: "var(--gradient-primary)", width: "52px", height: "52px" }}
                >
                  SS
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Stanley Sigowo</div>
                  <div className="text-xs text-muted-foreground font-mono mt-0.5">Network Engineer · Systems Architect</div>
                </div>
              </div>
              <div
                className="rounded-lg px-4 py-3 text-xs font-mono leading-relaxed"
                style={{ background: "hsl(222 47% 5% / 0.7)", border: "1px solid hsl(222 35% 16% / 0.6)" }}
              >
                <span className="text-primary">$ </span>
                <span className="text-muted-foreground/70">whoami</span>
                <span className="text-muted-foreground/40"> → </span>
                <span className="text-primary/80">infrastructure-engineer</span>
                <span className="text-muted-foreground/40"> | </span>
                <span className="text-primary/80">problem-solver</span>
                <span className="text-muted-foreground/40"> | </span>
                <span className="text-primary/80">continuous-learner</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle section divider bottom */}
      <div className="section-line absolute bottom-0 left-0 right-0" />
    </section>
  );
}
