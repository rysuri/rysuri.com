import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import resumePDF from "../assets/media/ry-suriyathep-resume.pdf";
import portrait from "../assets/media/portrait.png";

const CONSTRAINED = "max-w-[1092px] mx-auto px-5 sm:px-7 lg:px-8 xl:px-0";

const FALLBACK_COMMENTS = [
  { _id: 1, name: "Alex Chen", message: "Ry is an incredibly talented engineer, always delivers clean and thoughtful work!" },
  { _id: 2, name: "Sarah M.", message: "Working with Ry was a pleasure. Super communicative and sharp." },
  { _id: 3, name: "James K.", message: "One of the best developers I've had the chance to collaborate with." },
  { _id: 4, name: "Priya S.", message: "Ry's attention to detail is unmatched. Highly recommend!" },
  { _id: 5, name: "Marcus T.", message: "Great problem solver and even better teammate." },
  { _id: 6, name: "Leila R.", message: "Ry brought so much energy and skill to our project. Fantastic work." },
  { _id: 7, name: "Tom W.", message: "Incredibly fast learner and a joy to work with." },
];

const LINKS = [
  { label: "YouTube", href: "https://www.youtube.com/@ryvsu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rysuri" },
  { label: "GitHub", href: "https://github.com/rysuri" },
];

function HeroSection() {
  const [comments, setComments] = useState(FALLBACK_COMMENTS);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/comments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length >= 3) {
          setComments(data);
        }
      })
      .catch(() => {
        // keep fallback data
      });
  }, []);

  return (
    <>
      <style>{`
        @keyframes heroPortrait {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes heroText {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes testimonialMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .hero-portrait { animation: heroPortrait 0.7s ease both; }
        .hero-text     { animation: heroText 0.6s ease both; animation-delay: 0.15s; }
        .testimonial-track {
          animation: testimonialMarquee linear infinite;
        }
        .testimonial-wrap:hover .testimonial-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-portrait, .hero-text { animation: none; }
          .testimonial-track { animation: none; }
          .testimonial-wrap { overflow-x: auto; }
        }
      `}</style>

      <section className="relative w-full overflow-hidden">
        {/* Soft background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[32rem] w-[48rem] rounded-full bg-white blur-3xl opacity-80"
        />

        <div className={`${CONSTRAINED} relative pt-28 pb-24 sm:pt-40 sm:pb-36 lg:pt-48 lg:pb-44`}>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            {/* Copy */}
            <div className="hero-text order-2 lg:order-1 flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
                สวัสดี, ฉันคือ &middot; Las Vegas, NV
              </p>

              <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] text-neutral-900">
                Ry Suriyathep
              </h1>

              <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-500">
                Software Engineer at UNLV. I build full-stack web apps with React,
                Node.js, and AWS.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  to="/projects"
                  className="inline-flex items-center rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
                >
                  View projects
                </Link>
                <a
                  href={resumePDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-neutral-300 bg-white/70 px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-900"
                >
                  Resume
                </a>
                <Link
                  to="/contact"
                  className="px-3 py-2.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  Contact
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-4 text-sm text-neutral-400">
                {LINKS.map((link, i) => (
                  <span key={link.label} className="flex items-center gap-4">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-neutral-900"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </div>
            </div>

            {/* Portrait */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-neutral-200"
                />
                <img
                  src={portrait}
                  alt="Ry Suriyathep"
                  className="hero-portrait relative h-80 w-72 rounded-[2rem] object-cover object-[50%_15%] shadow-lg sm:h-[26rem] sm:w-80"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Kind words ticker */}
        <div className="testimonial-wrap overflow-hidden border-y border-neutral-200/80 bg-neutral-100/70 py-3 text-neutral-500">
          <div
            className="testimonial-track flex w-max"
            style={{ animationDuration: `${Math.max(comments.length, 1) * 9}s` }}
          >
            {["a", "b"].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === "b"}
                className="flex shrink-0 items-center"
              >
                {comments.map((comment) => (
                  <span key={`${copy}-${comment._id}`} className="flex shrink-0 items-center whitespace-nowrap">
                    <span className="px-6 text-sm font-medium">
                      &ldquo;{comment.message}&rdquo;
                      <span className="ml-2 text-neutral-400">&mdash; {comment.name}</span>
                    </span>
                    <span aria-hidden="true" className="text-xs text-neutral-300">
                      &#10022;
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroSection;
