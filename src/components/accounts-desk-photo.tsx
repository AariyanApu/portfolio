import Image from "next/image";
import { cn } from "@/lib/utils";

export function AccountsDeskPhoto({ className }: { className?: string }) {
  return (
    <figure className={cn("mx-auto w-64 sm:w-72", className)}>
      <div className="relative">
        {/* Decorative offset border */}
        <div className="absolute inset-0 rounded-2xl border border-teal/40 translate-x-3 translate-y-3" />
        <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl">
          <Image
            src="/asset/accounts-desk.jpg"
            alt="Aariyan Apu at the accounts desk of New Green Fashion in Ashulia, Dhaka, with the MIS Department trainee recognition award"
            width={1140}
            height={1506}
            sizes="(min-width: 640px) 288px, 256px"
            className="object-cover w-full grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-teal/5 hover:bg-transparent transition-colors duration-500 pointer-events-none" />
        </div>
      </div>
      <figcaption className="mt-6 font-sans text-xs text-muted-foreground leading-relaxed">
        My desk in the{" "}
        <span className="text-teal font-semibold">accounts department</span> at
        New Green Fashion, Ashulia — over five years, from MIS Trainee Executive to
        Assistant Accountant.
      </figcaption>
    </figure>
  );
}
