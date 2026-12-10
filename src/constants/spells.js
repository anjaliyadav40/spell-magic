export const spells = [
  {
    id: "bloom",
    icon: "🌸",
    name: "Bloom",
    description:
      "Grow a trail of enchanted flowers wherever your fingertip wanders.",
    gesture: "☝️ One hand · point your index finger",
    hands: 1,
    steps: [
      "☝️ Point and move your index finger to grow flowers.",
      "✊ Make a fist to freeze the garden.",
      "🖐️ Open your hand to shatter every flower.",
    ],
    instruction:
      "Point to grow · Fist to freeze · Open hand to shatter",
  },
  {
    id: "star",
    icon: "⭐",
    name: "Starfall",
    description:
      "Place stars in the air, light them up, then send them shooting across the sky.",
    gesture: "☝️ One hand · point, then fist, then open",
    hands: 1,
    steps: [
      "☝️ Point and move your finger to place stars.",
      "✊ Close your fist to light them.",
      "🖐️ Open your hand to make a wish and launch them.",
    ],
    instruction:
      "Point to place a star · Fist to light them · Open hand to make a wish",
  },
  {
    id: "heart",
    icon: "💗",
    name: "Heart",
    description:
      "Trace a heart in the air and bring it to life with a beating pulse.",
    gesture: "☝️ One hand · trace a heart shape",
    hands: 1,
    steps: [
      "☝️ Point and trace a heart outline with your fingertip.",
      "✊ Close your fist to turn the drawing into a heart.",
      "🖐️ Open your hand to make the heart beat.",
    ],
    instruction:
      "Draw a heart · Fist to create it · Open hand to make it beat",
  },
  {
    id: "thunder",
    icon: "⚡",
    name: "Thunder",
    description:
      "Channel crackling lightning between the tips of both index fingers.",
    gesture: "☝️☝️ Two hands · both index fingers pointing",
    hands: 2,
    steps: [
      "✋✋ Raise both hands in front of the camera.",
      "☝️☝️ Point both index fingers.",
      "⚡ Move your hands apart to stretch the lightning.",
    ],
    instruction:
      "Point with both hands · Create lightning between them",
  },
  {
    id: "invisible",
    icon: "🫥",
    name: "Invisible",
    description:
      "Frame a window with your hands and vanish behind the room around you.",
    gesture: "🤏🤏 Two hands · pinch, then L + inverted L",
    hands: 2,
    steps: [
      "🤏🤏 Pinch thumb and index on both hands to activate.",
      "🫲 Left hand: L shape · 🫱 Right hand: inverted L shape.",
      "🫥 Spread your hands apart to frame the invisible window.",
    ],
    instruction:
      "🤏 Pinch both hands → L + inverted L · Become invisible",
  },
];

export function getSpell(id) {
  return (
    spells.find((spell) => spell.id === id) ||
    spells[0]
  );
}
