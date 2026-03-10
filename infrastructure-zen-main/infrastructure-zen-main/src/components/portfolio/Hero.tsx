import heroBg from "@/assets/hero-bg.jpg";
import { ArrowRight, ChevronDown, Terminal, Wifi, Server, Shield, Code2 } from "lucide-react";

const floatingBadges = [
  { icon: Wifi, label: "CCNA", top: "22%", left: "6%", delay: "0s" },
  { icon: Server, label: "Infrastructure", top: "68%", right: "5%", delay: "0.9s" },
  { icon: Shield, label: "Security", top: "28%", right: "8%", delay: "1.7s" },
  { icon: Code2, label: "Linux CLI", bottom: "30%", left: "7%", delay: "2.3s" },
];

const techStack = ["Cisco IOS", "Linux", "TCP/IP", "VLANs", "Firewalls", "AWS"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Multi-layer overlay for depth */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, hsl(222 47% 6% / 0.6) 0%, transparent 60%, hsl(222 47% 6% / 0.4) 100%)" }}
      />
      {/* Tech grid overlay */}
      <div className="absolute inset-0 tech-grid opacity-50" />

      {/* Radial glow accent */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none blur-3xl"
        style={{ background: "hsl(192 100% 50% / 0.06)" }}
      />

      {/* Floating badges */}
      {floatingBadges.map(({ icon: Icon, label, top, left, right, bottom, delay }) => (
        <div
          key={label}
          className="absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono text-primary animate-float"
          style={{
            top, left, right, bottom, animationDelay: delay,
            background: "hsl(222 44% 10% / 0.75)",
            border: "1px solid hsl(192 100% 50% / 0.25)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 4px 20px hsl(192 100% 50% / 0.1)",
          }}
        >
          <Icon size={11} className="text-primary" />
          {label}
        </div>
      ))}

      {/* Content */}
      <div className="container relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Status badge */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 animate-fade-in"
            style={{
              background: "hsl(192 100% 50% / 0.08)",
              border: "1px solid hsl(192 100% 50% / 0.28)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-mono text-primary tracking-widest uppercase">
              Available for opportunities
            </span>
          </div>

          {/* Eyebrow line */}
          <div className="flex items-center gap-3 mb-5 animate-fade-up">
            <div className="h-px w-8 bg-primary/50" />
            <span className="text-xs font-mono text-primary/70 tracking-widest uppercase">Network & Systems Engineer</span>
          </div>

          {/* Headline */}
          <h1
            className="font-bold leading-[1.08] mb-6 animate-fade-up"
            style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)", animationDelay: "0.08s" }}
          >
            <span className="text-foreground">Stanley</span>{" "}
            <span className="text-foreground">Sigowo</span>
            <br />
            <span className="gradient-text text-glow">
              Designing Infrastructure
            </span>
            <br />
            <span className="text-foreground/90">the World Runs On.</span>
          </h1>

          {/* Premium divider */}
          <div
            className="h-px w-32 mb-6 rounded-full animate-fade-up"
            style={{
              background: "linear-gradient(to right, hsl(192 100% 50% / 0.7), transparent)",
              animationDelay: "0.15s",
            }}
          />

          {/* Subheadline */}
          <p
            className="text-base sm:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.18s" }}
          >
            ICT graduate architecting secure, scalable infrastructure systems —
            from enterprise network topologies to cloud-ready deployments. Precision in every packet.
          </p>

          {/* Terminal-style context */}
          <div
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg mb-10 animate-fade-up font-mono text-xs"
            style={{
              background: "hsl(222 44% 8% / 0.8)",
              border: "1px solid hsl(222 35% 20% / 0.7)",
              animationDelay: "0.22s",
            }}
          >
            <Terminal size={12} className="text-primary shrink-0" />
            <span className="text-primary/60">$</span>
            <span className="text-muted-foreground">specialization</span>
            <span className="text-primary/40">→</span>
            <span className="text-primary">network · security · cloud</span>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-10 animate-fade-up" style={{ animationDelay: "0.28s" }}>
            {techStack.map((tag) => (
              <span key={tag} className="skill-pill px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-200 cursor-default">
                {tag}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.36s" }}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_36px_hsl(192_100%_50%/0.5)] hover:-translate-y-0.5"
              style={{ background: "var(--gradient-primary)" }}
            >
              View Projects
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-foreground transition-all duration-200 hover:border-primary/60 hover:bg-primary/10 hover:-translate-y-0.5"
              style={{ border: "1px solid hsl(222 35% 22% / 0.8)" }}
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <span className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">Scroll</span>
        <ChevronDown size={14} className="text-muted-foreground" />
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to top, hsl(222 47% 6%), transparent)" }}
      />
    </section>
  );
}
