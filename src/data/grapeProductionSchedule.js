/** Production weeks (ISO-style calendar weeks used in grape export). */
export const WEEKS_WHITE = [45, 46, 47, 48, 49, 50, 51, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
export const WEEKS_RED_BLACK = [47, 48, 49, 50, 51, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

function range(from, to) {
  const weeks = WEEKS_WHITE;
  const fromIdx = weeks.indexOf(from);
  const toIdx = weeks.indexOf(to);
  if (fromIdx === -1 || toIdx === -1) return [];
  if (fromIdx <= toIdx) return weeks.slice(fromIdx, toIdx + 1);
  return [...weeks.slice(fromIdx), ...weeks.slice(0, toIdx + 1)];
}

export const grapeScheduleSections = [
  {
    id: "white",
    title: "White Seedless",
    theme: "yellow",
    weeks: WEEKS_WHITE,
    rows: [
      { variety: "Thompson", type: "", activeWeeks: range(47, 18) },
      { variety: "Sonaka", type: "", activeWeeks: range(47, 18) },
      { variety: "Super Sonaka", type: "", activeWeeks: range(4, 18) },
      { variety: "Manikchaman", type: "", activeWeeks: range(47, 18) },
      { variety: "RG", type: "", activeWeeks: range(47, 18) },
    ],
    grapeColor: "green",
  },
  {
    id: "red",
    title: "Red Varieties",
    theme: "pink",
    weeks: WEEKS_RED_BLACK,
    rows: [
      { variety: "Red Globe", type: "Red Seeded", activeWeeks: range(4, 18) },
      { variety: "Crimson", type: "Red Seedless", activeWeeks: range(4, 18) },
      { variety: "Flame", type: "Red Seedless", activeWeeks: range(47, 18) },
    ],
    grapeColor: "red",
  },
  {
    id: "black",
    title: "Black Seedless",
    theme: "purple",
    weeks: WEEKS_RED_BLACK,
    rows: [
      { variety: "Sharad", type: "", activeWeeks: range(4, 18) },
      { variety: "Black Jumbo", type: "", activeWeeks: range(4, 18) },
    ],
    grapeColor: "dark",
  },
];
