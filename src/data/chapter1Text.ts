import type { LocationId } from "../domain/Location";
import type { RitualPosition } from "../domain/Ritual";

export interface CutsceneBeat {
  readonly title: string;
  readonly lines: readonly string[];
}

export const CULTURAL_DISCLAIMER =
  "[Note: Yoonu Dellu draws inspiration from Lébou heritage and Senegalese spiritual traditions, " +
  "but the ritual arrangement, puzzle logic, and supernatural events in this game are fictional " +
  "mechanics and not documented traditional Xamb or Ndëpp practices.]";

export const CHAPTER_1_TITLE = "Chapter 1 - The Forgotten Path";

export const CHAPTER_1_DESCRIPTION =
  "Trapped in a supernatural reflection of Rufisque, Mr. Ndoye and his students must gather offerings, " +
  "uncover historical clues, and reconstruct the ritual in the Xamb.";

export const INTRO_SCENES: readonly CutsceneBeat[] = [
  {
    title: "Scene 1 - The Announcement",
    lines: [
      "The Ministry of Education announces a nationwide reform: schools must bring Senegal's local history, cultures, and traditions into the classroom.",
      "At his school, Mr. Ndoye—a teacher deeply versed in Lébou history and oral traditions—organizes an educational field trip to Rufisque for his primary school class:",
      'Mr. Ndoye: "Today we leave the textbooks behind. We are going to Rufisque to learn how the Lébou people shaped this town."',
    ],
  },
  {
    title: "Scene 2 - The Visit to Rufisque",
    lines: [
      "The group arrives in Rufisque. A local guide walks them through the old quarters, speaking of the Lébou community, their deep bond with the sea (guedj gui), and the guardians of the coast.",
      "Their final stop is the Xamb, a quiet sacred space steeped in memory and spiritual significance.",
      'Guide: "Look closely, but touch nothing. The food offerings placed here are sarax—intended for the spiritual being--Coumba. They must never be eaten by the living."',
      "While Mr. Ndoye speaks with the guide, a small group of friends: Yakhara, Lamine, and Ndieme exchange glances. Convinced it is just superstition, the students secretly pocket and taste some of the offering.",
      "At first, the afternoon sun shines as usual, and nothing happens.",
    ],
  },
  {
    title: "Scene 3 - The Return and Disappearance",
    lines: [
      "The outing ends and everyone returns home, to school. Later, back in their classroom, the three students finish the remaining pieces of the offering they hid away.",
      "A sudden chill sweeps the room. Their vision blurs. One by one, they collapse into unconsciousness.",
      "When they open their eyes, the desks and black boards are gone. They are standing in Rufisque again—yet nothing feels right.",
      "Mr Ndoye, seeing them collapse all at once, understands what just happened and rushes to them and collect the remaining offerings in order to trigger a ritual to find the kids"
    ],
  },
  {
    title: "Scene 4 - The Forgotten Rufisque",
    lines: [
      "The streets are empty. Familiar buildings lean at unsettling angles beneath a heavy, colorless sky. Shadows dart across walls where no one stands.",
      'A mocking, echoing voice ripples through the stillness—Coumba: "Welcome back to Rufisque, little guests. Since you were so eager to taste what was not yours, let us see how well you walk the Yoonu Dellu"',
      "Mr. Ndoye stiffens. He recognizes Coumba's presence. A memory of the mischievious group of students eating in class flashes trough his mind, and knows why she has dragged them into this distorted mirror of the town. He hides his fear behind a calm voice.",
      'Yakhara: "Mr. Ndoye... you know who that is, don\'t you? Your face just went pale."',
      'Mr. Ndoye: "Listen to me carefully kids. To return home, we must reconstruct the ritual at the Xamb. We need the food offering you ate in class, milk (soow), millet gruel (lakh), and a tam-tam not to mention the historical records from City Hall to place them correctly. Move quickly, before Coumba\'s patience runs out."',
    ],
  },
];

export const LOCATION_DESCRIPTIONS: Record<LocationId, { name: string; description: string; arrival: string }> = {
  market: {
    name: "The Market",
    description:
      "A distorted echo of Rufisque's bustling market. Stalls of carved drums and baskets of grain sit eerily silent under shifting shadows.",
    arrival:
      "Coumba: \"The market still remembers the rhythm of the living... though no merchant will answer you here.\"",
  },
  city_hall: {
    name: "City Hall",
    description:
      "Rufisque's colonial-era administrative building. Dusty archives, maps, and old Lébou historical records lie scattered across wooden tables.",
    arrival:
      'Coumba: "Paper and ink! Mortals love to write down what they barely understand. Let us see if your Ndieme can read between the lines."',
  },
  xamb: {
    name: "The Xamb",
    description:
      "The sacred heart of the ritual. Three stone markers frame the ground: one at the center, one on the seaward side facing the ocean, and one at the entrance side facing the town.",
    arrival:
      'Coumba: "Back where your mistake began. Place the offerings where they belong—if you dare—before the sand runs out."',
  },
};

export interface DocumentText {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly ndiemeNote: string;
}

export const CITY_HALL_DOCUMENTS: readonly DocumentText[] = [
  {
    id: "map",
    title: "Detailed Map of Rufisque",
    content:
      "An archival map marking the coastline, the old market, City Hall, and the Xamb. Arrows show the Xamb's orientation: its seaward side opens directly toward the Atlantic, while its entrance side faces the streets of the town.",
    ndiemeNote:
      'Ndieme: "Look at the compass rose on the Xamb—one side faces the ocean, and the opposite entrance faces the town itself."',
  },
  {
    id: "coumba_dossier",
    title: "Historical Accounts of Coumba",
    content:
      "Collected oral testimonies describing Coumba as a watchful spirit tied to Rufisque's waters and memory. Those who disrespect sacred offerings are pulled into a timeless reflection of the town until the proper balance is restored.",
    ndiemeNote:
      'Ndieme: "Mr. Ndoye, this confirms what you suspected—she isn\'t just haunting us. She is testing whether we respect what was forgotten."',
  },
  {
    id: "ritual_account",
    title: "Old Manuscript on the Xamb Ritual",
    content:
      'A faded chronicle describing the fictionalized ritual arrangement: "When restoring the broken Xamb, set the drum at its heart, the sea\'s offering turned toward the water, and the harvest turned toward the people."',
    ndiemeNote:
      'Ndieme: "That\'s the key! The drum—the tam-tam—goes in the center. Milk comes from the herds and ties to the sea\'s offering facing the ocean, and millet is the harvest facing the town!"',
  },
];

export const COUMBA_HINTS: Record<LocationId, readonly [string, string, string]> = {
  market: [
    'Coumba (Hint 1): "A ritual needs sound, nourishment from the land, and a white offering. Have you checked both the food stalls and the instrument makers?"',
    'Coumba (Hint 2): "Look for three things among these silent stalls: milk (soow), millet (dugub), and a tam-tam."',
    'Coumba (Hint 3): "Pick up the Milk, the Millet, and the Tam-tam right here in The Market, then take them—and your wits—to City Hall or the Xamb."',
  ],
  city_hall: [
    'Coumba (Hint 1): "The truth is buried in the archives. Read the papers left on the tables."',
    'Coumba (Hint 2): "The old manuscript speaks of a heart, the water, and the people. Pair it with the map of Rufisque."',
    'Coumba (Hint 3): "Center = Tam-tam (heart). Seaward side = Milk (sea\'s offering). Entrance side = Millet (harvest toward the people)."',
  ],
  xamb: [
    'Coumba (Hint 1): "Three positions await your offerings: the center, the seaward side, and the entrance side. Do not guess blindly—City Hall holds the answer."',
    'Coumba (Hint 2): "Think of the manuscript\'s words: the drum at the heart, the white offering toward the ocean, the grain toward the town."',
    'Coumba (Hint 3): "Place the Tam-tam in the Center, Milk on the Seaward side, and Millet on the Entrance side."',
  ],
};

export const TIMER_WARNINGS: Record<10 | 5 | 2, string> = {
  10: 'Coumba: "Half your time has slipped away like tidewater, Mr. Ndoye. The shadows are growing bolder..."',
  5: 'Coumba: "Only a sliver of time remains! Can you hear the drums beating in the dark? Hurry!"',
  2: 'Coumba: "Two breaths left before the forgotten Rufisque claims you forever... Choose wisely!"',
};

export const RITUAL_MESSAGES = {
  missingItems: (missing: readonly string[]) =>
    `You cannot complete the reconstruction yet—you are missing: ${missing.join(", ")}. Search The Market before time runs out!`,
  correctPlacement: (itemName: string, positionLabel: string) =>
    `You place the ${itemName} at the ${positionLabel}. A faint, warm resonance hums through the Xamb.`,
  wrongPlacement: (itemName: string, positionLabel: string) =>
    `You set the ${itemName} at the ${positionLabel}, but the stone rejects it with a cold tremor! Coumba laughs: "Wrong place, teacher! Try again—if you have the time."`,
  alreadyPlacedAtPosition: (positionLabel: string) =>
    `An offering is already resting at the ${positionLabel}.`,
  itemNotInInventory: (itemName: string) =>
    `You don't have ${itemName} in your inventory.`,
  positionLabels: {
    center: "Center",
    seaward: "Seaward side (facing the ocean)",
    entrance: "Entrance side (facing the town)",
  } satisfies Record<RitualPosition, string>,
};

export const GAME_OVER_TEXT = [
  "The last grain of time vanishes. Darkness surges across Rufisque, swallowing the Xamb and the streets beyond.",
  'Coumba: "Tick tack...Time is up, Mr. Ndoye! You took too long to remember what should never have been forgotten. Now, you and your students belong to the shadows of Yoonu Dellu—ahaha!"',
  "GAME OVER - You ran out of time before reconstructing the ritual.",
];

export const CHAPTER_COMPLETE_SCENE_7: readonly string[] = [
  "Scene 7 - End of Chapter 1",
  "The final offering settles into place. Before Mr. Ndoye and the three students, the ritual arrangement in the Xamb stands complete—the tam-tam at its heart starts beating the rhythm that Coumba was humming, the milk facing the ocean, and the millet turned toward the town.",
  "The mocking laughter fades. Coumba's voice returns, unexpectedly quiet and grave.",
  'Coumba: "You have done what was asked of you, Ndoye. You remembered the pieces... yet you have only rebuilt the threshold. What sleeps beneath Rufisque\'s forgotten heritage is far older—and far larger—than your students can imagine."',
  "The air grows heavy and electric. The ritual is reconstructed, poised on the edge of activation...",
  "CHAPTER 1 COMPLETE",
  "(The ritual has been reconstructed, but not yet activated, only the tam-tam rythm started echoing. Its consequences await in Chapter 2.)",
];
