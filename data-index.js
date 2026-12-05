// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  board: { n: "Board games and chess variants", count: 301, min: 6, person: 0, f: ["Designer", "Publisher"] },
  rpg: { n: "Role-playing games", count: 173, min: 3, person: 0, f: ["Designer", "Publisher"] },
  trad: { n: "Traditional, children's and dice games", count: 89, min: 8, person: 0, f: ["Played with"] },
  toy: { n: "Toys", count: 330, min: 10, person: 0, f: ["Made by", "Invented by"] },
  puzzle: { n: "Puzzles", count: 139, min: 5, person: 0, f: ["Invented by"] },
  videogame: { n: "Famous video games", count: 311, min: 35, person: 0, f: ["Developer", "Platform", "Series"] },
  series: { n: "Video game series", count: 338, min: 10, person: 0, f: ["Developer", "Publisher"] },
  character: { n: "Video game characters", count: 309, min: 12, person: 0, f: ["Appears in", "Created by"] },
  genre: { n: "Video game genres", count: 116, min: 8, person: 0, f: [] },
  studio: { n: "Game studios and publishers", count: 358, min: 15, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  engine: { n: "Game engines", count: 118, min: 5, person: 0, f: ["Developer"] },
  designer: { n: "Game designers", count: 122, min: 10, person: 1, f: ["Known for", "Awards"] },
  chess: { n: "Chess players", count: 123, min: 35, person: 1, f: ["Title", "Awards"] },
  gamer: { n: "Esports players and pro gamers", count: 186, min: 5, person: 1, f: ["Team", "Game"] }
};
