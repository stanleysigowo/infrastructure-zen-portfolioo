import { ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    tag: "Networking",
    tagColor: "hsl(192 100% 50%)",
    title: "How VLANs Improve Security in Enterprise Networks",
    excerpt:
      "A deep-dive into VLAN segmentation strategies and how proper trunk configuration can isolate sensitive traffic from the general network.",
    readTime: "6 min read",
    date: "Jan 2025",
  },
  {
    tag: "Security",
    tagColor: "hsl(199 89% 48%)",
    title: "Zero Trust Architecture: From Theory to Network Reality",
    excerpt:
      "Exploring how the zero-trust model translates to practical network design decisions, from identity-aware firewalls to micro-segmentation.",
    readTime: "8 min read",
    date: "Dec 2024",
  },
  {
    tag: "Cloud",
    tagColor: "hsl(38 92% 55%)",
    title: "Bridging On-Prem to AWS: A Network Engineer's Perspective",
    excerpt:
      "How traditional network engineers can leverage their skills in cloud environments, covering VPC design, Direct Connect, and hybrid architectures.",
    readTime: "10 min read",
    date: "Nov 2024",
  },
];

export default function Insights() {
  return (
    <section id="insights" className="py-24 relative">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
              // insights.blog
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Technical <span className="gradient-text">Insights</span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium group"
          >
            View all articles
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {articles.map(({ tag, tagColor, title, excerpt, readTime, date }) => (
            <article
              key={title}
              className="glass-card p-6 rounded-2xl group transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Meta */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-md"
                  style={{
                    background: `${tagColor}12`,
                    color: tagColor,
                    border: `1px solid ${tagColor}25`,
                  }}
                >
                  {tag}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock size={10} />
                  {readTime}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-semibold text-foreground text-sm leading-snug mb-3 group-hover:text-primary transition-colors">
                {title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed flex-1">{excerpt}</p>

              {/* Footer */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/40">
                <span className="text-xs text-muted-foreground font-mono">{date}</span>
                <div className="flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more <ArrowRight size={10} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
