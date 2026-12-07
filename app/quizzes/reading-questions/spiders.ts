export const paragraphs = [
  "There are more than 37,000 species of spiders in the world. In general, spiders pose very little risk to humans. Only about 25 species are believed to have venom that can harm people. Their venom is used mostly to paralyze prey. Each spider eats an average of 2,000 insects per year. They use their ability to jump to hunt down prey, and then pounce on it. Some spiders can jump as much as 50 times their body length. If a human had similar ability, he could jump 90 meters.",
  "Not only can spiders jump far, but they can also walk upside down on smooth surfaces. Their feet are covered with tiny hairs that enable them to hold 170 times their body weight before coming unstuck. That is equivalent to a children's super-hero carrying 170 people from danger while clinging to the side of a building with his fingers and toes.",
  "Spiders can also spin as many as seven different kinds of silk. Some of the silk is so strong that it rivals the strength of steel. Spiders use the silk for many different purposes, such as catching insects in webs and then wrapping them up so that they cannot escape. They also use silk to travel from place to place and to form egg sacs.",
];

// Each segment ends at one of the four insertion points in the passage.
export const finalParagraph = [
  "Spiders come in a wide variety of sizes.",
  "The largest known spider is the Goliath bird eater tarantula. This South American spider can be as big as a dinner plate.",
  "The smallest known spider is the mygalomorph spider from Borneo.",
  "Its body is the size of a pinhead.",
];
export const insertion = "It has been known to snatch young birds from their nests.";
export const insertionAnswer = 1;
export const questions = [
  { prompt: 'The word "pose" as used in the passage means:', options: ["accept", "endanger", "show", "present"], correct: "present", reason: "En el primer párrafo, «pose very little risk» significa «presentan muy poco riesgo»." },
  { prompt: "According to Paragraph 2, what permits spiders to walk upside-down on smooth surfaces?", options: ["The shape of their body", "A sticky substance that comes out of their feet", "Small hairs on their feet", "Toes that can grasp tiny irregularities in the surface"], correct: "Small hairs on their feet", reason: "El segundo párrafo atribuye la adherencia a los pequeños pelos que cubren sus patas." },
  { prompt: "According to the passage, spiders make silk for all of the following purposes EXCEPT:", options: ["Catching water to drink", "Spinning webs", "Making sacs for their eggs", "Traveling from one place to another"], correct: "Catching water to drink", reason: "El tercer párrafo menciona las telarañas, el transporte y los sacos de huevos. Recoger agua es el único uso que no aparece." },
];
