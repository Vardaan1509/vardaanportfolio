import { Badge } from "@/components/ui/badge";
import GlowText from "./GlowText";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface ExperienceItem {
  term: string; // co-op term shown on the timeline
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  technologies?: string[];
}

// Newest first.
const experiences: ExperienceItem[] = [
  {
    term: "Winter 2027",
    role: "Software Engineering Intern",
    company: "Manulife / John Hancock",
    location: "Waterloo, ON",
    period: "Jan 2027 to Apr 2027",
    current: true,
    bullets: [],
  },
  {
    term: "Fall 2026",
    role: "Web Developer",
    company: "University of Waterloo Computer Science Club",
    location: "Waterloo, ON",
    period: "Sep 2026 to Dec 2026",
    bullets: [
      "Built Codemon, a Waterloo themed game in React and HTML5 Canvas, for CSC's website.",
      "Validated game rules with 26 automated checks and balanced difficulty with thousands of simulated players.",
    ],
    technologies: ["React", "TypeScript", "HTML5 Canvas"],
  },
  {
    term: "Summer 2026",
    role: "Full Stack Developer",
    company: "APi Group (Habtech Division)",
    location: "Mississauga, ON",
    period: "Apr 2026 to Aug 2026",
    bullets: [
      "Owned a payroll and timesheet system for 10,000+ employees in C#/.NET and SQL.",
      "Cut manual dispatch coordination by 90% with a Next.js app and .NET APIs on AWS.",
      "Modernized a 30 year old C++ security platform, with about $1M in projected savings.",
    ],
    technologies: ["C#", ".NET", "SQL", "Next.js", "AWS", "DynamoDB"],
  },
  {
    term: "Summer 2025",
    role: "Software Engineering Intern",
    company: "Bharat Denim",
    location: "Remote, Canada",
    period: "May 2025 to Aug 2025",
    bullets: [
      "Built inventory and order backend features for 10,000+ customers.",
      "Cut daily processing time by 15% by optimizing MySQL and PostgreSQL schemas.",
    ],
    technologies: ["MySQL", "PostgreSQL"],
  },
];

const Experience = () => {
  const [sectionRef, isSectionVisible] = useScrollAnimation();
  const [titleRef, isTitleVisible] = useScrollAnimation({ threshold: 0.3 });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`py-24 bg-background relative transition-opacity duration-700 ${
        isSectionVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative">
        <div
          ref={titleRef}
          className={`mb-16 transition-all duration-700 delay-100 ${
            isTitleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            <GlowText text="Experience" />
          </h2>
          <p className="mt-3 text-muted-foreground text-lg">
            Where I've worked and what I've built.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/50 via-border to-border" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <TimelineCard key={exp.term} experience={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface TimelineCardProps {
  experience: ExperienceItem;
  index: number;
}

const TimelineCard = ({ experience, index }: TimelineCardProps) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.3 });
  const { current } = experience;

  return (
    <div
      ref={ref}
      className={`relative pl-12 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="absolute left-0 top-0 flex items-center justify-center">
        <div
          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            current
              ? "bg-primary/20 border-primary shadow-[0_0_12px_hsl(var(--primary)/0.3)]"
              : "bg-primary/10 border-primary/60"
          }`}
        >
          <Briefcase className="w-4 h-4 text-primary" />
        </div>
      </div>

      <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3 leading-10">
        {experience.term}
      </p>

      <div className="group bg-card border border-border rounded-xl p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-semibold text-foreground">{experience.role}</h3>
              {current && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-medium rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Current
                </span>
              )}
            </div>
            <p className="text-primary font-medium text-sm">{experience.company}</p>
          </div>
          <div className="flex flex-col sm:items-end gap-0.5 text-xs text-muted-foreground shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              {experience.period}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              {experience.location}
            </span>
          </div>
        </div>

        {experience.bullets.length > 0 && (
          <ul className="space-y-1.5 mt-3 mb-3">
            {experience.bullets.map((bullet, i) => (
              <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                <span className="text-primary/70 mt-1 shrink-0">▸</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {experience.technologies && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/50">
            {experience.technologies.map((tech, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="text-[10px] font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
              >
                {tech}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Experience;
