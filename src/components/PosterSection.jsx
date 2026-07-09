import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const paletteGroups = [
  [
    ["#f4efe3", "#111111", "#d9272e", "#0067a7", "#f1b51c"],
    ["#f6f1e8", "#111111", "#ff4c55", "#1368c4", "#f5b82e"],
    ["#f7f3ea", "#182b3a", "#ed5a2a", "#0f6fb8", "#f7c542"],
    ["#faf5eb", "#101820", "#e7462e", "#f6c945", "#0c6b58"],
  ],
  [
    ["#f8f4ea", "#151515", "#111111", "#e94d35", "#1d76b8"],
    ["#f3eee5", "#161616", "#df1f33", "#f0eee6", "#1469ad"],
    ["#f7f4ec", "#111111", "#1d76b8", "#e8e1d3", "#d8292f"],
    ["#f5f1e8", "#17212b", "#f0b323", "#17212b", "#e1463b"],
  ],
  [
    ["#f2eadc", "#141414", "#0f7c62", "#e33b2f", "#f2b705"],
    ["#f5efe2", "#223f52", "#f05d43", "#f6c445", "#1b1b1b"],
    ["#f7f0e4", "#0f332f", "#e6455f", "#f7f0e4", "#0f332f"],
    ["#f2eee5", "#18333a", "#f0b323", "#244f9e", "#e1463b"],
  ],
];

const patternsPerSection = 10;

function designFor(book, shelfIndex, bookIndex) {
  const hash = [...book.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const groupIndex = shelfIndex % paletteGroups.length;
  const groupPalettes = paletteGroups[groupIndex];
  const patternIndex = groupIndex * patternsPerSection + ((hash + bookIndex * 3) % patternsPerSection);
  const palette = groupPalettes[(hash + bookIndex) % groupPalettes.length];
  return {
    pattern: `poster-pattern-${patternIndex}`,
    palette,
    number: String(bookIndex + 1).padStart(2, "0"),
    tilt: `${((hash % 13) - 6) * 1.4}deg`,
    slide: `${(hash % 11) - 5}%`,
    scale: (0.86 + (hash % 7) * 0.045).toFixed(2),
    band: `${22 + (hash % 30)}%`,
  };
}

function openBook(book) {
  if (book.link) window.open(book.link, "_blank", "noopener");
}

export default function PosterSection({ shelf, shelfIndex }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const posters = section.querySelectorAll(".poster-card");
    const rail = section.querySelector(".category-rail");

    const context = gsap.context(() => {
      gsap.fromTo(
        rail,
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        posters,
        { opacity: 0, y: 34, rotate: -0.4 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: 0.72,
          stagger: { each: 0.045, from: "start" },
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section id={shelf.id} ref={sectionRef} className={`poster-section poster-theme-${shelfIndex % 3}`}>
      <aside className="category-rail">
        <span className="category-count">{String(shelfIndex + 1).padStart(2, "0")}</span>
        <h2>{shelf.title}</h2>
      </aside>

      <div className="poster-grid" role="list">
        {shelf.books.map((book, bookIndex) => {
          const design = designFor(book, shelfIndex, bookIndex);
          const [paper, ink, one, two, three] = design.palette;

          return (
            <button
              key={book.id}
              type="button"
              className={`poster-card ${design.pattern}`}
              style={{
                "--poster-paper": paper,
                "--poster-ink": ink,
                "--poster-one": one,
                "--poster-two": two,
                "--poster-three": three,
                "--poster-tilt": design.tilt,
                "--poster-slide": design.slide,
                "--poster-scale": design.scale,
                "--poster-band": design.band,
              }}
              onClick={() => openBook(book)}
              aria-label={`Open ${book.title} by ${book.author}`}
              role="listitem"
            >
              <span className="poster-shape shape-a" aria-hidden="true" />
              <span className="poster-shape shape-b" aria-hidden="true" />
              <span className="poster-shape shape-c" aria-hidden="true" />
              <span className="poster-shape shape-d" aria-hidden="true" />

              <span className="poster-meta">
                <span>{design.number}</span>
                <span>{book.year}</span>
              </span>
              <span className="poster-corner" aria-hidden="true">
                <span>open</span>
              </span>
              <span className="poster-label">
                <span className="poster-title">{book.title}</span>
                <span className="poster-author">{book.author}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
