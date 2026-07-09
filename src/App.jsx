import { shelves } from "./data/books.js";
import PosterSection from "./components/PosterSection.jsx";

export default function App() {
  return (
    <main className="gallery-shell">
      <header className="gallery-head">
        <div>
          <p className="kicker">lucie oken</p>
          <h1>what's in my bookcase</h1>
          <p className="gallery-copy">
            Recommended reading based on some of my favorites, some I've learned from, and
            some I think are just fun. Layout inspired by the{" "}
            <a
              href="https://museum-gestaltung.ch/en/exhibition/150-years-exhibition-posters-museum-fur-gestaltung-zurich-0"
              target="_blank"
              rel="noreferrer"
            >
              Zurich Design Museum
            </a>{" "}
            poster collection.
          </p>
        </div>
        <nav className="section-index" aria-label="Book categories">
          {shelves.map((shelf) => (
            <a key={shelf.id} href={`#${shelf.id}`}>
              {shelf.title}
            </a>
          ))}
        </nav>
      </header>

      <section className="wall" aria-label="Book poster wall">
        <div className="wall-rule" aria-hidden="true" />
        <div className="poster-sections">
          {shelves.map((shelf, index) => (
            <PosterSection key={shelf.id} shelf={shelf} shelfIndex={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
