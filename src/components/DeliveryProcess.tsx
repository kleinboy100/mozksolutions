import { Link } from "react-router-dom";
import {
  ArrowRight,
  ClipboardList,
  Workflow,
  PanelsTopLeft,
  FlaskConical,
  LifeBuoy,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Understand the work",
    description:
      "We get to know your goals, day-to-day operations, people and the problem the work needs to solve.",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Map systems and data",
    description:
      "We identify where information lives, how it moves and which tasks can be made simpler or smarter.",
  },
  {
    number: "03",
    icon: PanelsTopLeft,
    title: "Shape the solution",
    description:
      "We define a practical mix of software, data, cloud and AI that fits your users and workflows.",
  },
  {
    number: "04",
    icon: FlaskConical,
    title: "Build and refine",
    description:
      "We develop in clear stages, test with real users and refine the details before launch.",
  },
  {
    number: "05",
    icon: LifeBuoy,
    title: "Launch and support",
    description:
      "We help your team get started, then provide ongoing maintenance and support as needs evolve.",
  },
];

export function DeliveryProcess() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-6 pr-14 sm:pr-6">
        <div className="grid gap-8 border-b border-border pb-8 md:grid-cols-2 md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              How we work
            </span>
            <h2 className="mt-4 max-w-xl text-3xl font-bold text-foreground md:text-4xl">
              From business challenge to supported solution.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground leading-relaxed md:justify-self-end">
            A clear, collaborative path keeps the technology grounded in your
            operations—from the first conversation through launch and ongoing
            support.
          </p>
        </div>

        <ol className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li key={step.number} className="border-t-2 border-accent/40 pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-primary">{step.number}</span>
                <step.icon aria-hidden="true" className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Button asChild variant="outline">
            <Link to="/contact">
              Discuss a project <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}