import Image from "next/image";
import { AccountsDeskPhoto } from "@/components/accounts-desk-photo";
import { AnimatedSlice } from "@/components/animated-slice";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { SKILL_ICONS_URL } from "@/utils/constants";

// Mobile: one column in DOM order — toolkit, photo, journey heading, timeline.
// Desktop: grid where the journey heading owns row 1, so the photo (row 2)
// starts level with the first timeline entry; the toolkit sits below it.
export function SkillsExperienceSection() {
  return (
    <section className="px-6 sm:px-10 md:px-20 lg:px-32 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_auto_1fr] lg:gap-x-16 lg:gap-y-0">
          {/* My Toolkit */}
          <div className="lg:col-start-1 lg:row-start-3 lg:mt-16">
            <AnimatedSlice inView delay={0}>
              <p className="text-teal font-sans text-sm font-semibold tracking-widest uppercase mb-3">
                My toolkit
              </p>
            </AnimatedSlice>
            <AnimatedSlice inView delay={0.08}>
              <h2 className="font-title text-4xl sm:text-5xl font-black text-foreground mb-8">
                I Work With
              </h2>
            </AnimatedSlice>
            <AnimatedSlice inView delay={0.16}>
              <Image
                src={SKILL_ICONS_URL}
                alt="Aariyan Apu tech stack: TypeScript, JavaScript, Python, React, Next.js, Tailwind CSS, Node.js, NestJS, PostgreSQL, MongoDB, Docker and more"
                width={270}
                height={400}
                className="w-full max-w-xs opacity-80 grayscale-50"
                unoptimized
              />
            </AnimatedSlice>
          </div>

          {/* Desk photo — level with the New Green Fashion entry on desktop */}
          <AnimatedSlice
            inView
            delay={0.16}
            className="lg:col-start-1 lg:row-start-2"
          >
            <AccountsDeskPhoto className="lg:mx-0" />
          </AnimatedSlice>

          {/* My Journey */}
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <AnimatedSlice inView delay={0}>
              <p className="text-teal font-sans text-sm font-semibold tracking-widest uppercase mb-3">
                My journey
              </p>
            </AnimatedSlice>
            <AnimatedSlice inView delay={0.08}>
              <h2 className="font-title text-4xl sm:text-5xl font-black text-foreground mb-8">
                Where I've Worked
              </h2>
            </AnimatedSlice>
          </div>

          <ExperienceTimeline className="-mt-14 min-w-0 lg:col-start-2 lg:row-start-2 lg:row-span-2 lg:mt-0" />
        </div>
      </div>
    </section>
  );
}
