import { Star, Quote, MapPin } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../data/portfolioContent';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#DBEAFE]/25 dark:bg-[#0B1F3B] relative transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DBEAFE]/80 dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA] text-xs font-mono font-semibold mb-4 border border-[#60A5FA]/30">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Client Testimonials</span>
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] mb-4"
          >
            Trusted by Businesses in Lahore &amp; Across Pakistan
          </h2>
          <p className="text-sm sm:text-base text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75">
            Feedback from real estate agencies, retail stores, and product teams working with Syed Maaz Alam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLIENT_TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-7 flex flex-col justify-between shadow-sm hover:shadow-lg hover:border-[#60A5FA] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div role="img" className="flex items-center gap-1 text-[#2563EB] dark:text-[#60A5FA]" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[#DBEAFE]/80 dark:bg-[#2563EB]/25 text-[#1D4ED8] dark:text-[#60A5FA]">
                    {t.projectType}
                  </span>
                </div>

                <Quote className="w-6 h-6 text-[#2563EB]/30 dark:text-[#60A5FA]/30 mb-2" />
                <p className="text-sm sm:text-base text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#DBEAFE] dark:border-[#60A5FA]/15 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#0B1F3B] dark:text-[#F0F7FF]">{t.name}</p>
                  <p className="text-xs text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70">
                    {t.role}, {t.company}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-mono text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70">
                  <MapPin className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                  <span>{t.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
