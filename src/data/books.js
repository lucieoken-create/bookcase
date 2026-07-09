/* ----------------------------------------------------------------------------
   my bookcase — content
   ----------------------------------------------------------------------------
   Everything shown in the bookcase is driven by this file. To edit:

   - Change a title / author / link: edit the fields below.
   - Add or remove a book: add/remove an object in the shelf's `books` array.
   - Poster visuals are generated from the book id in PosterSection.jsx.
     The empty `note` fields are reserved for a later detail phase.

   This shape maps cleanly onto a Sanity schema later if you want a CMS.
---------------------------------------------------------------------------- */

export const shelves = [
  {
    id: "favorites",
    title: "favorites",
    books: [
      {
        id: "jade-city",
        title: "Jade City",
        author: "Fonda Lee",
        year: 2017,
        note: "",
        link: "https://www.goodreads.com/en/book/show/43587154-jade-city",
        spine: { bg: "#1f4d3f", ink: "#e9e2cf", w: 52, h: 0.98, font: "display", case: "title" },
      },
      {
        id: "outlander",
        title: "Outlander",
        author: "Diana Gabaldon",
        year: 1991,
        note: "",
        link: "https://www.goodreads.com/en/book/show/10964.Outlander",
        spine: { bg: "#3c4a57", ink: "#dfe3e1", w: 60, h: 1, font: "display", case: "title" },
      },
      {
        id: "throne-of-glass",
        title: "Throne of Glass",
        author: "Sarah J. Maas",
        year: 2012,
        note: "",
        link: "https://www.goodreads.com/book/show/76703559-throne-of-glass",
        spine: { bg: "#6e1f2e", ink: "#f0d9a8", w: 46, h: 0.95, font: "display", case: "title" },
      },
      {
        id: "play-nice",
        title: "Play Nice",
        author: "Jason Schreier",
        year: 2024,
        note: "",
        link: "https://www.goodreads.com/en/book/show/207567968-play-nice",
        spine: { bg: "#23211e", ink: "#d8553f", w: 42, h: 0.9, font: "label", case: "upper" },
      },
      {
        id: "fallen-night",
        title: "A Day of Fallen Night",
        author: "Samantha Shannon",
        year: 2023,
        note: "",
        link: "https://www.goodreads.com/book/show/60766189-a-day-of-fallen-night",
        spine: { bg: "#1b2740", ink: "#d8c79a", w: 56, h: 1, font: "display", case: "title" },
      },
      {
        id: "legendborn",
        title: "Legendborn",
        author: "Tracy Deonn",
        year: 2020,
        note: "",
        link: "https://www.goodreads.com/book/show/50892338-legendborn",
        spine: { bg: "#5a1828", ink: "#e7d2c0", w: 48, h: 0.93, font: "display", case: "title" },
      },
    ],
  },
  {
    id: "learn",
    title: "learn this",
    books: [
      {
        id: "politics-of-design",
        title: "The Politics of Design",
        author: "Ruben Pater",
        year: 2016,
        note: "",
        link: "https://www.goodreads.com/en/book/show/27150875-the-politics-of-design",
        spine: { bg: "#c8402f", ink: "#f4ece0", w: 44, h: 0.96, font: "label", case: "upper" },
      },
      {
        id: "creative-act",
        title: "The Creative Act",
        author: "Rick Rubin",
        year: 2023,
        note: "",
        link: "https://www.goodreads.com/book/show/60965426-the-creative-act",
        spine: { bg: "#d9d2c4", ink: "#26241f", w: 50, h: 1, font: "display", case: "title" },
      },
      {
        id: "brand-book",
        title: "The Brand Book",
        author: "Daryl Fielding",
        year: 2022,
        note: "",
        link: "https://www.goodreads.com/en/book/show/60420392-the-brand-book",
        spine: { bg: "#d8a531", ink: "#262017", w: 40, h: 0.88, font: "label", case: "upper" },
      },
      {
        id: "unmasking-ai",
        title: "Unmasking AI",
        author: "Joy Buolamwini",
        year: 2023,
        note: "",
        link: "https://www.goodreads.com/book/show/136342721-unmasking-ai",
        spine: { bg: "#2b2622", ink: "#e8c4d2", w: 46, h: 0.97, font: "label", case: "upper" },
      },
      {
        id: "alignment-problem",
        title: "The Alignment Problem",
        author: "Brian Christian",
        year: 2020,
        note: "",
        link: "https://www.goodreads.com/en/book/show/50489349-the-alignment-problem",
        spine: { bg: "#41597a", ink: "#e4e7e3", w: 54, h: 0.99, font: "label", case: "upper" },
      },
      {
        id: "the-practice",
        title: "The Practice",
        author: "Seth Godin",
        year: 2020,
        note: "",
        link: "https://www.goodreads.com/book/show/52855564-the-practice",
        spine: { bg: "#1f73a8", ink: "#f2efe6", w: 42, h: 0.9, font: "label", case: "upper" },
      },
    ],
  },
  {
    id: "odds",
    title: "random finds",
    books: [
      {
        id: "crash-of-the-titans",
        title: "Crash of the Titans",
        author: "Greg Farrell",
        year: 2010,
        note: "",
        link: "https://www.goodreads.com/book/show/10448673-crash-of-the-titans",
        spine: { bg: "#26221d", ink: "#cda451", w: 48, h: 0.97, font: "label", case: "upper" },
      },
      {
        id: "glossy",
        title: "Glossy",
        author: "Marisa Meltzer",
        year: 2023,
        note: "",
        link: "https://www.goodreads.com/book/show/62919856-glossy",
        spine: { bg: "#e6c0c8", ink: "#3a2a2e", w: 38, h: 0.86, font: "display", case: "title" },
      },
      {
        id: "careless-people",
        title: "Careless People",
        author: "Sarah Wynn-Williams",
        year: 2025,
        note: "",
        link: "https://www.goodreads.com/book/show/228578720-careless-people",
        spine: { bg: "#aeb9c0", ink: "#22303a", w: 52, h: 1, font: "label", case: "upper" },
      },
      {
        id: "quit",
        title: "Quit",
        author: "Annie Duke",
        year: 2022,
        note: "",
        link: "https://www.goodreads.com/book/show/74951736-quit",
        spine: { bg: "#2f6b46", ink: "#eef0e6", w: 36, h: 0.84, font: "label", case: "upper" },
      },
      {
        id: "serviceberry",
        title: "The Serviceberry",
        author: "Robin Wall Kimmerer",
        year: 2024,
        note: "",
        link: "https://www.goodreads.com/book/show/208840291-the-serviceberry",
        spine: { bg: "#b5602f", ink: "#f1e3cf", w: 44, h: 0.94, font: "display", case: "title" },
      },
      {
        id: "knife",
        title: "Knife",
        author: "Salman Rushdie",
        year: 2024,
        note: "",
        link: "https://www.goodreads.com/book/show/199344846-knife",
        spine: { bg: "#161412", ink: "#c63a2f", w: 40, h: 0.92, font: "label", case: "upper" },
      },
      {
        id: "everything-i-need",
        title: "Everything I Need I Get from You",
        author: "Kaitlyn Tiffany",
        year: 2022,
        note: "",
        link: "https://www.goodreads.com/book/show/58772737-everything-i-need-i-get-from-you",
        spine: { bg: "#d98b5f", ink: "#2b1f18", w: 46, h: 0.96, font: "display", case: "title" },
      },
    ],
  },
];
