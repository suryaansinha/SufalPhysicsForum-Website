import { useEffect, useState } from 'react';
import { Star, Quote, Image as ImageIcon } from 'lucide-react';
import type { InstitutePublic, Testimonial } from '../../types';
import { fetchInstitutePublicProfile } from '../../lib/api';

const ABOUT_IMAGE_URL = '';
const INSTITUTE_SLUG = 'sufal-physics-forum';

export default function AboutPage() {
  const [institute, setInstitute] = useState<InstitutePublic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInstitutePublicProfile(INSTITUTE_SLUG)
      .then((data) => {
        setInstitute(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to fetch institute data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-transparent">
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-100 mb-6">About {institute?.name}</h1>
            <div className="prose prose-lg mx-auto">
              <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
                <div className="lg:basis-[68%]">
                  <div className="!text-left text-slate-400 leading-relaxed whitespace-pre-wrap">
                    {institute?.aboutDescription ? (
                      <p className="text-slate-400 leading-relaxed whitespace-pre-wrap">{institute.aboutDescription}</p>
                    ) : (
                      <p className="text-slate-400 leading-relaxed">No about description available yet.</p>
                    )}
                  </div>
                </div>
                <div className="mt-8 lg:mt-0 lg:basis-[32%]">
                  <div className="hidden lg:block sticky top-[100px]">
                    {ABOUT_IMAGE_URL ? (
                      <img
                        src={ABOUT_IMAGE_URL}
                        alt="About SufalPhysicsForum"
                        className="w-full aspect-[4/5] rounded-2xl object-cover bg-slate-800/40 border border-slate-700/50"
                      />
                    ) : (
                      <div className="aspect-[4/5] w-full rounded-2xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-center">
                        <div className="text-center">
                          <ImageIcon className="w-12 h-12 text-slate-500/60 mx-auto mb-2" />
                          <p className="text-sm text-slate-500/60">Image coming soon</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="lg:hidden">
                    {ABOUT_IMAGE_URL ? (
                      <img
                        src={ABOUT_IMAGE_URL}
                        alt="About SufalPhysicsForum"
                        className="w-full max-w-[280px] aspect-[4/5] rounded-2xl object-cover bg-slate-800/40 border border-slate-700/50 mx-auto"
                      />
                    ) : (
                      <div className="aspect-[4/5] w-full max-w-[280px] rounded-2xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-center">
                        <div className="text-center">
                          <ImageIcon className="w-12 h-12 text-slate-500/60 mx-auto mb-2" />
                          <p className="text-sm text-slate-500/60">Image coming soon</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {institute?.experienceText && (
            <div className="bg-gradient-to-r from-blue-600 to-yellow-500 rounded-3xl p-8 lg:p-12 text-white">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Our Experience</h2>
                <p className="text-blue-50 leading-relaxed whitespace-pre-wrap">
                  {institute.experienceText}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {institute?.testimonials && institute.testimonials.length > 0 && (
        <section className="bg-slate-900/20 backdrop-blur-xl border-y border-slate-700/50 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-100">Student Success Stories</h2>
              <p className="mt-4 text-lg text-slate-400">Hear from our accomplished students</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {institute.testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="px-4 pt-8 pb-16 text-center sm:px-6 lg:px-8">
        <a
          href="https://www.youtube.com/@SufalPhysicsForum/videos"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-xl bg-[#FF0000] px-6 py-3 text-base font-medium text-white shadow-lg shadow-red-500/20 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-[#CC0000] hover:shadow-red-500/30"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0" />
            <path d="m10 15 5-3-5-3z" />
          </svg>
          Watch Latest Videos
        </a>
      </div>
    </div>
  );
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 ease-in-out hover:-translate-y-1">
      <Quote className="w-8 h-8 text-yellow-400/60 mb-4" />
      <p className="text-slate-300 mb-6 line-clamp-4">{testimonial.content}</p>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-slate-100">{testimonial.studentName}</p>
          {testimonial.examCleared && (
            <p className="text-sm text-slate-500">{testimonial.examCleared}</p>
          )}
        </div>
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
