import { ExternalLink, Globe, Network, Lock, Clock, Tag, CheckCircle2 } from "lucide-react";
import { MiniDiagram } from "./DiagramFigure";

const projects = [
  {
    id: "CS-001",
    icon: Globe,
    category: "Web Application",
    title: "ElevateU Study Companion",
    description:
      "A productivity web app for students to manage study sessions, track goals, and organize academic resources. Built with modern web technologies and a clean, intuitive UI designed for focus and retention.",
    tech: ["React", "JavaScript", "CSS", "Local Storage"],
    diagramSrc: "/images/system-flow-elevateu.png",
    diagramAlt: "System flow diagram for ElevateU Study Companion",
    status: "Completed",
    duration: "6 weeks",
    accentColor: "hsl(192 100% 50%)",
    highlights: [
      { label: "Study session timer with Pomodoro logic" },
      { label: "Goal tracking & milestone system" },
      { label: "Offline-capable resource organizer" },
    ],
    outcomes: ["Improved study consistency", "Zero backend dependency"],
  },
  {
    id: "CS-002",
    icon: Network,
    category: "Network Lab",
    title: "Network Design & Security Lab",
    description:
      "Enterprise-grade network simulation covering multi-site topology design, VLAN segmentation, inter-VLAN routing, and multi-layer security controls in a virtualized environment.",
    tech: ["Cisco IOS", "Packet Tracer", "OSPF", "VLANs", "ACLs"],
    diagramSrc: "/images/network-topology.png",
    diagramAlt: "Network topology diagram showing VLAN segmentation and routing",
    status: "Completed",
    duration: "8 weeks",
    accentColor: "hsl(199 89% 48%)",
    highlights: [
      { label: "Multi-site topology with redundant links" },
      { label: "VLAN segmentation across 5 departments" },
      { label: "OSPF dynamic routing with failover" },
    ],
    outcomes: ["99.9% uptime simulation", "Full ACL policy coverage"],
  },
  {
    id: "CS-003",
    icon: Lock,
    category: "Security Blueprint",
    title: "Small Office Secure Network",
    description:
      "A full network blueprint for a small business environment featuring DMZ architecture, role-based VLAN separation, IPSec VPN tunneling, and hardened endpoint policies aligned to security best practices.",
    tech: ["Cisco", "Firewall", "VPN", "DMZ", "Network Policy"],
    diagramSrc: "/images/cloud-architecture.png",
    diagramAlt: "Architecture diagram for small office secure network / cloud starter architecture",
    status: "Completed",
    duration: "5 weeks",
    accentColor: "hsl(38 92% 55%)",
    highlights: [
      { label: "DMZ architecture with firewall zoning" },
      { label: "IPSec VPN site-to-site tunnel" },
      { label: "Role-based access & endpoint hardening" },
    ],
    outcomes: ["Attack surface reduced by 70%", "Full audit trail design"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="tech-grid absolute inset-0 opacity-20 pointer-events-none" />
      <div className="container relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary/40" />
            <p className="text-xs font-mono text-primary tracking-widest uppercase">
              // projects.showcase
            </p>
            <div className="h-px w-12 bg-primary/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Case Studies</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
            Hands-on projects demonstrating real-world infrastructure design, security architecture, and engineering principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
          {projects.map(({ id, icon: Icon, category, title, description, tech, diagramSrc, diagramAlt, status, duration, accentColor, highlights, outcomes }) => (
            <div
              key={title}
              className="glass-card rounded-2xl group transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Colored top accent bar */}
              <div
                className="h-0.5 w-full transition-all duration-300 group-hover:opacity-100 opacity-60"
                style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}
              />

              <div className="p-6 flex flex-col flex-1">
                {/* Case study ID + status row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded"
                      style={{
                        background: `${accentColor}14`,
                        color: accentColor,
                        border: `1px solid ${accentColor}28`,
                      }}
                    >
                      {id}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground/60 flex items-center gap-1">
                      <Tag size={9} />
                      {category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={11} style={{ color: "hsl(160 84% 45%)" }} />
                    <span className="text-[10px] font-mono" style={{ color: "hsl(160 84% 50%)" }}>{status}</span>
                  </div>
                </div>

                {/* Icon + title */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 mt-0.5"
                    style={{
                      background: `${accentColor}12`,
                      border: `1px solid ${accentColor}28`,
                    }}
                  >
                    <Icon size={20} style={{ color: accentColor }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground text-base leading-snug mb-1">{title}</h3>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-muted-foreground/60">
                      <Clock size={9} />
                      <span>{duration}</span>
                    </div>
                  </div>
                  <ExternalLink
                    size={13}
                    className="text-muted-foreground/30 group-hover:text-primary transition-colors duration-200 shrink-0 mt-1"
                  />
                </div>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed mb-5">{description}</p>

                {/* Diagram preview */}
                <MiniDiagram
                  imageSrc={diagramSrc}
                  alt={diagramAlt}
                  hrefFull={diagramSrc}
                />

                {/* Key highlights */}
                <div
                  className="rounded-xl p-4 mb-5 space-y-2.5"
                  style={{ background: "hsl(222 44% 7% / 0.6)", border: "1px solid hsl(222 35% 16% / 0.5)" }}
                >
                  <p className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest mb-3">Key Highlights</p>
                  {highlights.map(({ label }) => (
                    <div key={label} className="flex items-start gap-2.5 text-xs">
                      <div
                        className="w-1 h-1 rounded-full shrink-0 mt-1.5"
                        style={{ background: accentColor }}
                      />
                      <span className="text-muted-foreground leading-relaxed">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Outcomes */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {outcomes.map((o) => (
                    <span
                      key={o}
                      className="text-[10px] font-mono px-2 py-1 rounded-md"
                      style={{
                        background: "hsl(160 84% 45% / 0.08)",
                        color: "hsl(160 84% 55%)",
                        border: "1px solid hsl(160 84% 45% / 0.2)",
                      }}
                    >
                      ✓ {o}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 border-t pt-4 mt-auto" style={{ borderColor: "hsl(222 35% 16% / 0.5)" }}>
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono transition-colors duration-200"
                      style={{
                        background: `${accentColor}0e`,
                        color: accentColor,
                        border: `1px solid ${accentColor}22`,
                      }}
                    >
                      {t}
                    </span>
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
