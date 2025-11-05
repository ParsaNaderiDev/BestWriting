import Image from "next/image";
import type { Testimonial } from "@/data";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="flex h-full flex-col gap-6 rounded-3xl border border-stone-200 bg-white/70 p-8 shadow-[0_20px_50px_rgba(33,25,0,0.1)]">
      <p className="text-lg font-medium leading-8 text-stone-700">“{testimonial.quote}”</p>
      <div className="flex items-center gap-4">
        <div className="relative h-12 w-12 overflow-hidden rounded-full">
          <Image
            src={testimonial.avatar}
            alt={testimonial.author}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">{testimonial.author}</p>
          <p className="text-xs text-stone-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
