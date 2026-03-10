import { Mail, Linkedin, Github, Send, MapPin } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "stanley.sigowo@email.com",
    href: "mailto:stanley.sigowo@email.com",
    color: "hsl(192 100% 50%)",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/stanleysigowo",
    href: "https://linkedin.com/in/stanleysigowo",
    color: "hsl(199 89% 48%)",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/stanleysigowo",
    href: "https://github.com/stanleysigowo",
    color: "hsl(215 20% 65%)",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "hsl(192 100% 50% / 0.06)", filter: "blur(60px)" }}
      />
      <div className="tech-grid absolute inset-0 opacity-20 pointer-events-none" />

      <div className="container relative">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
            // contact.connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
            Open to full-time roles, internships, and collaborative projects in networking,
            infrastructure, and systems engineering.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Links */}
          <div className="space-y-4">
            <div className="glass-card p-4 rounded-2xl mb-2 flex items-center gap-3">
              <MapPin size={14} className="text-primary shrink-0" />
              <span className="text-sm text-muted-foreground">Based in Africa — Open to remote & on-site opportunities</span>
            </div>
            {contactLinks.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-5 rounded-2xl flex items-center gap-4 group transition-all duration-300"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${color}15`,
                    border: `1px solid ${color}30`,
                  }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground font-mono">{label}</div>
                  <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {value}
                  </div>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}15` }}
                  >
                    <Send size={11} style={{ color }} />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Quick message form */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-foreground mb-1 text-base">Send a Message</h3>
            <p className="text-xs text-muted-foreground mb-6 font-mono">// quick.inquiry</p>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1.5 block">Your Name</label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full px-4 py-3 rounded-xl text-sm bg-secondary/60 border border-border/60 text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:bg-secondary/80 transition-all"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl text-sm bg-secondary/60 border border-border/60 text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:bg-secondary/80 transition-all"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1.5 block">Message</label>
                <textarea
                  rows={4}
                  placeholder="I'd like to discuss a network infrastructure project..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-secondary/60 border border-border/60 text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:bg-secondary/80 transition-all resize-none"
                />
              </div>
              <button
                className="w-full py-3 rounded-xl text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_24px_hsl(192_100%_50%/0.4)] flex items-center justify-center gap-2"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Send size={14} />
                Send Message
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border/40">
          <p className="text-xs text-muted-foreground font-mono">
            Designed & built by{" "}
            <span className="text-primary">Stanley Sigowo</span> · 2025
          </p>
        </div>
      </div>
    </section>
  );
}
