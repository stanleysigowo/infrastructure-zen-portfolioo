import { Wifi, Shield, Cpu, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Wifi,
    title: "Networking & Infrastructure",
    accentColor: "hsl(192 100% 50%)",
    skills: [
      "TCP/IP Networking", "Cisco IOS Configuration", "VLANs & Trunking",
      "OSPF / RIP Routing", "STP & EtherChannel", "Network Troubleshooting",
      "Subnetting & CIDR", "WAN Technologies", "DNS & DHCP",
    ],
  },
  {
    icon: Shield,
    title: "Security & Governance",
    accentColor: "hsl(199 89% 48%)",
    skills: [
      "Firewall Policy Design", "ACL Implementation", "VPN Configuration",
      "Network Hardening", "Security Auditing", "Intrusion Detection",
      "Risk Assessment", "Zero Trust Principles", "Compliance Frameworks",
    ],
  },
  {
    icon: Cpu,
    title: "Systems & Architecture",
    accentColor: "hsl(160 84% 45%)",
    skills: [
      "Enterprise Network Design", "Server Administration", "Linux CLI",
      "Virtualization (VMs)", "Systems Monitoring", "High Availability",
      "Disaster Recovery", "Capacity Planning", "Documentation",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    accentColor: "hsl(38 92% 55%)",
    skills: [
      "Cisco Packet Tracer", "GNS3", "Wireshark",
      "AWS (Fundamentals)", "Microsoft Azure", "Git & GitHub",
      "Python (Scripting)", "Bash / Shell", "Office 365",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative">
      <div className="tech-grid absolute inset-0 opacity-25 pointer-events-none" />
      <div className="container relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary/40" />
            <p className="text-xs font-mono text-primary tracking-widest uppercase">
              // skills.inventory
            </p>
            <div className="h-px w-12 bg-primary/40" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
            A structured toolkit built through academic study, hands-on labs, and self-directed learning.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {skillCategories.map(({ icon: Icon, title, accentColor, skills }) => (
            <div
              key={title}
              className="glass-card rounded-2xl group transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Top accent bar */}
              <div
                className="h-0.5 transition-opacity duration-300 opacity-50 group-hover:opacity-100"
                style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}
              />
              <div className="p-6 flex flex-col flex-1">
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${accentColor}16`,
                      border: `1px solid ${accentColor}32`,
                    }}
                  >
                    <Icon size={17} style={{ color: accentColor }} />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground leading-tight">{title}</h3>
                </div>

                {/* Divider */}
                <div
                  className="h-px mb-5 rounded-full"
                  style={{ background: `linear-gradient(to right, ${accentColor}50, transparent)` }}
                />

                {/* Skills list */}
                <div className="flex flex-col gap-2.5 flex-1">
                  {skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2.5">
                      <div
                        className="w-1 h-1 rounded-full shrink-0 transition-all duration-200 group-hover:scale-125"
                        style={{ background: accentColor }}
                      />
                      <span className="text-xs text-muted-foreground group-hover:text-foreground/75 transition-colors duration-200">
                        {skill}
                      </span>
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
