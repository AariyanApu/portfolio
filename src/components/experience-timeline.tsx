import { AnimatedSlice } from "@/components/animated-slice";
import { cn } from "@/lib/utils";
import { experiences } from "@/utils/constants";

type Experience = (typeof experiences)[number];

type Span = { start: Date; end: Date | null };

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// "1 Feb 2022 — 30 Jun 2026" | "1 Apr 2021 — Present"
function parsePeriod(period: string): Span {
  const [from, to] = period.split("—").map((part) => part.trim());
  const parse = (value: string) => {
    const [day, month, year] = value.split(" ");
    return new Date(Number(year), MONTHS.indexOf(month), Number(day));
  };
  return { start: parse(from), end: to === "Present" ? null : parse(to) };
}

function formatMonth(date: Date | null) {
  return date ? `${MONTHS[date.getMonth()]} ${date.getFullYear()}` : "Now";
}

// Inclusive month count, e.g. 1 May 2021 — 31 Jan 2022 → 9 mo
function formatDuration({ start, end }: Span) {
  if (!end) return "ongoing";
  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr`, rest && `${rest} mo`]
    .filter(Boolean)
    .join(" ");
}

type Group = {
  company: string;
  location: string;
  span: Span;
  roles: (Experience & { span: Span })[];
};

// Consecutive roles at the same company collapse into one entry, so a
// promotion reads as a single chapter instead of two unrelated jobs.
function groupByCompany(items: readonly Experience[]): Group[] {
  const groups: Group[] = [];
  for (const exp of items) {
    const span = parsePeriod(exp.period);
    const last = groups.at(-1);
    if (last && last.company === exp.company) {
      last.roles.push({ ...exp, span });
      if (span.start < last.span.start) last.span.start = span.start;
      if (!span.end || (last.span.end && span.end > last.span.end))
        last.span.end = span.end;
      continue;
    }
    groups.push({
      company: exp.company,
      location: exp.location,
      span: { ...span },
      roles: [{ ...exp, span }],
    });
  }
  return groups;
}

export function ExperienceTimeline({ className }: { className?: string }) {
  const groups = groupByCompany(experiences);

  return (
    <ol className={cn("@container relative", className)}>
      {groups.map((group, gi) => {
        const isCurrent = group.span.end === null;
        return (
          <li
            key={`${group.company}-${group.span.start.getTime()}`}
            className="relative"
          >
            <AnimatedSlice inView delay={0.08 + gi * 0.06}>
              <div className="grid grid-cols-[1.25rem_1fr] gap-x-4 @lg:grid-cols-[7.5rem_1.25rem_1fr] @lg:gap-x-5">
                {/* Ledger margin — dates (wide containers only) */}
                <div className="hidden @lg:block pt-1 text-right">
                  <p className="font-sans text-xs font-semibold tabular-nums tracking-wide text-foreground">
                    {formatMonth(group.span.end)}
                  </p>
                  <p className="font-sans text-xs tabular-nums tracking-wide text-muted-foreground">
                    {formatMonth(group.span.start)}
                  </p>
                  <p className="mt-2 font-sans text-[0.65rem] font-semibold uppercase tracking-widest text-teal">
                    {formatDuration(group.span)}
                  </p>
                </div>

                {/* Rail */}
                <div className="relative flex justify-center">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-5 w-px bg-gradient-to-b from-teal/50 to-border",
                      gi === groups.length - 1
                        ? "bottom-0 to-transparent"
                        : "-bottom-1",
                    )}
                  />
                  <span
                    aria-hidden
                    className="relative mt-1.5 flex size-3 items-center justify-center"
                  >
                    {isCurrent && (
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal/50" />
                    )}
                    <span
                      className={cn(
                        "relative size-3 rounded-full border-2 border-teal",
                        isCurrent ? "bg-teal" : "bg-background",
                      )}
                    />
                  </span>
                </div>

                {/* Entry */}
                <div className="min-w-0 pb-12">
                  <header className="mb-4">
                    {/* Dates inline on narrow containers */}
                    <p className="@lg:hidden mb-1.5 flex flex-wrap items-baseline gap-x-2 font-sans text-xs tabular-nums tracking-wide text-muted-foreground">
                      <span>
                        {formatMonth(group.span.start)} —{" "}
                        {formatMonth(group.span.end)}
                      </span>
                      <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-teal">
                        {formatDuration(group.span)}
                      </span>
                    </p>
                    <h3 className="font-title text-xl font-black leading-tight text-foreground text-balance">
                      {group.company}
                    </h3>
                    <p className="mt-1 font-sans text-xs text-muted-foreground">
                      {group.location}
                    </p>
                  </header>

                  <div className="space-y-3">
                    {group.roles.map((role) => (
                      <article
                        key={role.period}
                        className="group rounded-xl border border-border bg-muted/20 px-4 py-4 transition-colors duration-300 hover:border-teal/30 hover:bg-muted/30 @sm:px-5"
                      >
                        <div className="flex flex-col gap-1 @md:flex-row @md:items-baseline @md:justify-between @md:gap-4">
                          <h4 className="min-w-0 font-sans text-sm font-bold leading-snug text-foreground">
                            {role.role}
                          </h4>
                          {group.roles.length > 1 && (
                            <span className="shrink-0 font-sans text-xs tabular-nums text-muted-foreground">
                              {formatMonth(role.span.start)} —{" "}
                              {formatMonth(role.span.end)}
                              <span className="ml-2 text-teal">
                                {formatDuration(role.span)}
                              </span>
                            </span>
                          )}
                        </div>

                        <p className="mt-2 font-sans text-xs leading-relaxed text-muted-foreground">
                          {role.description}
                        </p>

                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {role.highlights.map((point) => (
                            <li
                              key={point}
                              className="inline-flex items-center gap-1.5 rounded-full border border-teal/20 bg-teal/10 px-2.5 py-0.5 font-sans text-xs font-medium text-teal"
                            >
                              <span className="size-1 rounded-full bg-teal" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSlice>
          </li>
        );
      })}
    </ol>
  );
}
