# What's in my bookcase

A wall of posters, where every poster is a book.

**[Browse the wall](https://bookcase-five.vercel.app)** · Made by [Lucie Oken](https://www.linkedin.com/in/lucieoken/)

![The poster wall, with a row of bold red, blue and yellow geometric posters under the heading favorites](docs/readme/wall.jpg)

## The idea

Book recommendation pages tend to look like a shelf or a shop. This one looks like a gallery wall, inspired by the poster collection at the Zurich Design Museum. Each of the 19 books gets its own abstract poster in place of its cover.

The whole thing is one page with three sections, and each has its own poster style:

- **Favorites** are bold: big cropped circles and blocks in saturated color.
- **Learn this** is stricter: thin and thick rules, diagram-like shapes.
- **Random finds** are looser and more playful.

Hover over a poster and it lifts while the shapes inside it shift. Click and it opens the book's page.

![The learn this section, with stricter posters made of lines and blocks](docs/readme/learn-this.jpg)

The brief also set out what to leave out: no tabs, no literal shelves, no decorative props and no invented blurbs. Only real titles and authors appear on the wall. The full version is in [BRIEF.md](BRIEF.md).

## How it's made

Vite, React, Tailwind CSS and GSAP for the scroll motion. People who turn on reduced motion get a still version.

**One interesting thing:** there are no poster images in this repo. The code turns the letters of each book's id into a number, and that number picks the pattern, palette and tilt. The same book always gets the same poster, and a new book gets one for free.

## Run it

```bash
npm install
npm run dev
```

## Add a book

Everything on the wall comes from `src/data/books.js`. Copy an existing book, change the id, title, author, year and link, and the poster makes itself. The poster patterns live in `src/components/PosterSection.jsx`.
