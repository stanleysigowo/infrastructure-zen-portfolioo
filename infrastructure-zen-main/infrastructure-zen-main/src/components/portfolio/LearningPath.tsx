import { BookOpen, Cloud, ChevronRight } from "lucide-react";

const learningItems = [
  {
    icon: BookOpen,
    cert: "Cisco CCNA",
    subtitle: "200-301 Certification",
    description:
      "Covering network fundamentals, IP connectivity, IP services, security fundamentals, automation, and programmability. Hands-on lab practice with Cisco Packet Tracer.",
    status: "In Progress",
    statusType: "active",
    progress: 65,
    topics: ["Network Access", "IP Connectivity", "Security Fundamentals", "Automation"],
    eta: "Q3 2025",
  },
  {
    icon: Cloud,
    cert: "AWS Cloud Practitioner",
    subtitle: "CLF-C02 Certification",
    description:
      "Understanding core AWS services, cloud concepts, security, and pricing. Preparing to bridge on-premises expertise with cloud infrastructure.",
    status: "Learning Path",
    statusType: "learning",
    progress: 30,
    topics: ["Cloud Concepts", "Core Services", "Security & Compliance", "Pricing"],
    eta: "Q4 2025",
  },
];

export default function LearningPath() {
  return (
    <section id="learning" className="py-24 relative">
      <div className="tech-grid absolute inset-0 opacity-20 pointer-events-none" />
      <div className="container relative">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            // learning.path
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Certification <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
            Structured pursuit of industry-recognized credentials to validate engineering expertise.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {learningItems.map(({ icon: Icon, cert, subtitle, description, status, statusType, progress, topics, eta }, index) => (
            <div key={cert} className="relative flex gap-6">
              {/* Timeline line */}
              {index < learningItems.length - 1 && (
                <div className="absolute left-[22px] top-14 bottom-0 w-px bg-gradient-to-b from-primary/40 to-transparent pointer-events-none" />
              )}

              {/* Node */}
              <div className="shrink-0 flex flex-col items-center gap-1 pt-1">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center z-10"
                  style={{
                    background: statusType === "active" ? "hsl(192 100% 50% / 0.15)" : "hsl(38 92% 55% / 0.12)",
                    border: statusType === "active" ? "1px solid hsl(192 100% 50% / 0.4)" : "1px solid hsl(38 92% 55% / 0.35)",
                    animation: statusType === "active" ? "pulse-glow 2s ease-in-out infinite" : undefined,
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: statusType === "active" ? "hsl(192 100% 50%)" : "hsl(38 92% 55%)" }}
                  />
                </div>
              </div>

              {/* Card */}
              <div className="glass-card p-6 rounded-2xl flex-1 group transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-foreground">{cert}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          statusType === "active" ? "badge-active" : "badge-learning"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">{subtitle}</div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground font-mono">
                    <div className="text-primary font-semibold">{progress}%</div>
                    <div>ETA: {eta}</div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{description}</p>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>Progress</span>
                    <span className="text-primary font-mono">{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${progress}%`,
                        background: statusType === "active" ? "var(--gradient-primary)" : "linear-gradient(90deg, hsl(38 92% 55%), hsl(38 92% 65%))",
                      }}
                    />
                  </div>
                </div>

                {/* Topics */}
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-1 text-xs text-muted-foreground">
                      <ChevronRight size={10} className="text-primary/50" />
                      {topic}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
