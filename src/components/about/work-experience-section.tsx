import { AccountsDeskPhoto } from "@/components/accounts-desk-photo";
import { AnimatedSlice } from "@/components/animated-slice";
import { ExperienceTimeline } from "@/components/experience-timeline";

export function WorkExperienceSection() {
  return (
    <section className="px-6 sm:px-10 md:px-20 lg:px-32 py-16">
      <div className="max-w-5xl mx-auto">
        <AnimatedSlice inView delay={0}>
          <p className="text-teal font-sans text-sm font-semibold tracking-widest uppercase mb-3">
            Career
          </p>
        </AnimatedSlice>
        <AnimatedSlice inView delay={0.08}>
          <h2 className="font-title text-4xl sm:text-5xl font-black text-foreground mb-10">
            Work Experience
          </h2>
        </AnimatedSlice>

        <div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-start">
          <AnimatedSlice
            inView
            delay={0.1}
            className="w-full lg:w-64 xl:w-72 shrink-0 lg:sticky lg:top-28"
          >
            <AccountsDeskPhoto className="lg:w-full" />
          </AnimatedSlice>

          <ExperienceTimeline className="flex-1 min-w-0 w-full" />
        </div>
      </div>
    </section>
  );
}
