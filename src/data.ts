import { later } from "./later.ts";
const sep = "https://plato.stanford.edu/entries/";
const bible = "https://bible.usccb.org/bible/";
function person(
  id: number,
  tradition:
    | "Greek"
    | "Hebrew"
    | "Late Antiquity"
    | "Medieval"
    | "Early Modern"
    | "Modern",
  name: string,
  date: string,
  school: string,
  summary: string,
  reading: string,
) {
  return {
    id,
    name,
    date,
    school,
    summary,
    tradition,
    url: reading.startsWith("https://")
      ? reading
      : reading.includes("/")
        ? bible + reading
        : sep + reading + "/",
  };
}
export const people = [
  ...later.map(([id, name, date, school, summary, reading]) =>
    person(
      id,
      id <= 26
        ? "Late Antiquity"
        : id <= 31
          ? "Medieval"
          : id <= 40
            ? "Early Modern"
            : "Modern",
      name,
      date,
      school,
      summary,
      reading,
    ),
  ),
  person(
    12,
    "Hebrew",
    "Solomon",
    "trad. 10th c. BCE",
    "Royal wisdom",
    "In 1 Kings 3, a young king asks for the ability to listen and judge fairly. The story of two women claiming one child puts that gift to the test. Solomon appears here as a figure of the wisdom tradition. The books associated with him have complex histories.",
    "1kings/3",
  ),
  person(
    13,
    "Hebrew",
    "Qohelet",
    "c. 3rd c. BCE",
    "Wisdom literature",
    "If the wise and the foolish both die, what can wisdom achieve? The speaker of Ecclesiastes keeps returning to the value of a meal, companionship and satisfying work. Qohelet is a literary voice. The author’s identity is unknown.",
    "ecclesiastes/0",
  ),
  person(
    16,
    "Greek",
    "Antisthenes",
    "c. 445–365 BCE",
    "Socratic ethics",
    "Who is richer, someone with a large estate or someone whose needs are easily met? In Xenophon’s portrait, Antisthenes says his modest possessions leave him enough leisure for the company of Socrates.",
    "https://iep.utm.edu/antisthenes/",
  ),
  person(
    17,
    "Greek",
    "Diogenes of Sinope",
    "4th c. BCE",
    "Cynicism",
    "When a powerful ruler offered him a favor, Diogenes reportedly asked him to move out of the sunlight. Stories like this turn Cynic self-sufficiency into a public challenge. What could a king offer someone who needed so little?",
    "https://iep.utm.edu/diogenes-of-sinope/",
  ),
  person(
    18,
    "Greek",
    "Crates of Thebes",
    "c. 365–285 BCE",
    "Cynicism",
    "Crates is said to have given up a fortune to live as a Cynic. His poetry imagines a city where a simple diet leaves little reason for anyone to fight over money.",
    "https://iep.utm.edu/cynics/",
  ),
  person(
    19,
    "Greek",
    "Hipparchia",
    "c. 300 BCE",
    "Cynicism",
    "Hipparchia of Maroneia debated in public and lived as a Cynic. When challenged about leaving the loom, she reportedly asked why time spent on education should count as a loss.",
    "https://iep.utm.edu/hipparch/",
  ),
  person(
    20,
    "Greek",
    "Zeno of Citium",
    "c. 334–262 BCE",
    "Stoicism",
    "Zeno taught in the Painted Porch in Athens, giving the Stoics their name. He argued that virtue is enough for happiness. A person can prefer health and still live well through illness.",
    "stoicism",
  ),
  person(
    21,
    "Greek",
    "Cleanthes",
    "c. 331–232 BCE",
    "Stoicism",
    "In his Hymn to Zeus, Cleanthes pictures nature as a whole governed by reason. The practical question is how a person can learn to live willingly within that order.",
    "stoicism",
  ),
  person(
    22,
    "Greek",
    "Chrysippus",
    "c. 280–206 BCE",
    "Stoicism",
    "Push a cylinder and it rolls because of its shape. Chrysippus used this example to ask how our own character can help explain our actions even in a world where everything has a cause.",
    "stoicism",
  ),
  person(
    23,
    "Greek",
    "Democritus",
    "c. 460–370 BCE",
    "Atomism",
    "How can the same ingredients produce different things? Democritus compared atoms to letters. A small change in order or arrangement can turn familiar elements into something quite different.",
    "democritus",
  ),
  person(
    24,
    "Greek",
    "Epicurus",
    "341–270 BCE",
    "Epicureanism",
    "Epicurus made pleasure the goal of life, then argued that a simple meal and trusted friends could deliver it. Learning which desires are easy to satisfy helps free us from fear and restlessness.",
    "epicurus",
  ),
  person(
    0,
    "Greek",
    "Thales",
    "c. 624–546 BCE",
    "Milesian school",
    "What if the many things we see come from one substance? Aristotle reports that Thales chose water. We have no surviving work by Thales to explain the choice in his own words.",
    "presocratics",
  ),
  person(
    1,
    "Greek",
    "Anaximander",
    "c. 610–546 BCE",
    "Milesian school",
    "Where Thales proposed water, Anaximander proposed the boundless. Hot and cold, dry and wet emerge from it and give way to one another in time.",
    "presocratics",
  ),
  person(
    2,
    "Greek",
    "Heraclitus",
    "c. 500 BCE",
    "Ephesian thought",
    "A river keeps its name as new water flows through it. For Heraclitus, change can sustain an order. Even the opposing pulls of a bowstring make the bow work.",
    "presocratics",
  ),
  person(
    3,
    "Greek",
    "Socrates",
    "469–399 BCE",
    "Socratic inquiry",
    "In the streets of Athens, Socrates asked people to define familiar virtues such as courage. When their answers broke down, the conversation exposed what they had taken for granted. He left no writings.",
    "socrates",
  ),
  person(
    4,
    "Greek",
    "Pythagoras",
    "c. 570–495 BCE",
    "Pythagoreanism",
    "Pythagoras founded a community with a distinctive way of life and taught that the soul could pass between bodies. Later Pythagoreans explored number and musical harmony. Precisely which discoveries were his remains uncertain.",
    "pythagoras",
  ),
  person(
    5,
    "Greek",
    "Parmenides",
    "early 5th c. BCE",
    "Eleatic school",
    "Can something come from nothing? In a poem, a goddess leads the reader through an argument that what truly is can neither begin nor perish. The world of everyday change becomes a puzzle.",
    "presocratics",
  ),
  person(
    6,
    "Greek",
    "Plato",
    "c. 427–347 BCE",
    "Platonism",
    "What do beautiful things have in common? In several dialogues Plato asks whether changing things can be understood through stable Forms, such as Beauty itself. His Academy became a place to argue about the answers.",
    "plato",
  ),
  person(
    7,
    "Greek",
    "Aristotle",
    "384–322 BCE",
    "Peripatetic school",
    "Aristotle studied living creatures alongside logic, ethics and politics. To explain an acorn, he would ask what it is made of, what gives it structure, what produced it and what it can become.",
    "aristotle",
  ),
  person(
    8,
    "Hebrew",
    "Amos",
    "c. 760 BCE",
    "Prophetic justice",
    "Amos asks what worship is worth when the wealthy exploit the poor. In chapter 5, the test of a community is how it deals with people seeking justice at the city gate.",
    "amos/5",
  ),
  person(
    9,
    "Hebrew",
    "Isaiah",
    "8th c. BCE",
    "Prophetic justice",
    "The opening chapter of Isaiah pairs a critique of sacrifice with a demand to defend orphans and widows. The book preserves voices from several periods, beginning with the prophet of Jerusalem.",
    "isaiah/1",
  ),
  person(
    10,
    "Hebrew",
    "Jeremiah",
    "c. 627–586 BCE",
    "Covenant and conscience",
    "What would it mean to carry a law inside oneself? Jeremiah 31 imagines a renewed covenant in which instruction is written on the heart.",
    "jeremiah/31",
  ),
  person(
    11,
    "Hebrew",
    "Ezekiel",
    "6th c. BCE",
    "Exilic prophecy",
    "Speaking to a community in exile, Ezekiel challenges the idea that children must bear the guilt of their parents. Chapter 18 makes room for a person to change course.",
    "ezekiel/18",
  ),
  person(
    14,
    "Hebrew",
    "Ben Sira",
    "c. 180 BCE",
    "Wisdom literature",
    "A teacher in Jerusalem, Ben Sira brings practical advice about friendship, speech and work into conversation with the Torah. In chapter 24, Wisdom speaks in her own voice and finds a home in Israel.",
    "sirach/24",
  ),
  person(
    15,
    "Hebrew",
    "Philo of Alexandria",
    "c. 20 BCE–50 CE",
    "Hellenistic Judaism",
    "Philo read the Greek translation of the Torah with the tools of Greek philosophy. In his account of creation, an architect’s plan helps explain how an intelligible model could precede the visible world.",
    "philo",
  ),
];
export const byId = (id: number) => people.find((p) => p.id === id)!;
export type Person = ReturnType<typeof person>;
// Controls give each curve a clear path around intervening labels.
type Chapter = {
  title: string;
  rows: number[][];
  routes: Record<string, string>;
  positions: Record<number, [number, number]>;
  links: [number, number, string, string, boolean?][];
};
export const chapters: Chapter[] = [
  {
    title: "Foundations",
    rows: [[0, 1], [4, 2], [5, 3], [6], [7, 8], [10, 9], [11, 14], [15]],
    routes: {
      "2-6": "M300 355 C300 392 200 358 200 448 V591",
      "5-6": "M100 545 Q100 576 165 605",
      "3-6": "M300 545 Q300 576 235 605",
      "4-6": "M100 260 C4 260 9 314 9 444 S13 640 151 640",
      "6-15": "M200 640 C392 640 393 697 393 838 V1280 Q393 1400 249 1400",
      "6-7": "M200 735 C200 776 100 737 100 781",
      "10-14": "M100 1115 C100 1160 245 1128 274 1169",
    },
    positions: {
      0: [107, 206],
      1: [322, 99],
      2: [574, 99],
      3: [797, 226],
      4: [323, 308],
      5: [558, 306],
      6: [1016, 130],
      7: [1260, 130],
      8: [106, 435],
      9: [311, 524],
      10: [522, 505],
      11: [740, 516],
      14: [995, 485],
      15: [1252, 395],
    },
    links: [
      [
        0,
        1,
        "C215 206 201 99",
        "The Milesian search for a first principle continues with Anaximander, traditionally described as a successor of Thales.",
      ],
      [
        1,
        2,
        "C420 99 460 99",
        "Both explain natural order through the interplay of opposites.",
        true,
      ],
      [
        0,
        4,
        "C220 206 210 308",
        "Both traditions seek a common order behind diverse phenomena. Reports of a personal meeting are uncertain.",
        true,
      ],
      [
        4,
        5,
        "C430 308 460 306",
        "Ancient accounts associate Parmenides with Pythagoreans. Both traditions question whether the senses alone can guide us.",
        true,
      ],
      [
        2,
        6,
        "C746 99 860 60",
        "Plato’s Cratylus tests a Heraclitean question. If everything changes, how can we know anything?",
      ],
      [
        5,
        6,
        "C693 306 644 118",
        "Plato stages a challenge to his theory of Forms in the Parmenides and returns to the problem of nonbeing in the Sophist.",
      ],
      [
        3,
        6,
        "C896 226 915 175",
        "Plato made his teacher the central speaker in many dialogues, preserving the practice of testing definitions through questions.",
      ],
      [
        4,
        6,
        "C465 470 700 471 833 353 C905 291 901 264",
        "The Pythagorean tradition helped shape Plato’s interest in mathematics and harmony. The route through individual thinkers is debated.",
      ],
      [
        6,
        7,
        "C1115 130 1160 130",
        "Aristotle spent years in Plato’s Academy. He challenged the separation of Forms from the particular things they explain.",
      ],
      [
        6,
        15,
        "C1141 130 1104 337",
        "Philo draws on the Timaeus to interpret creation in Genesis through the idea of an intelligible model.",
      ],
      [
        8,
        9,
        "C204 435 214 524",
        "Amos 5 and Isaiah 1 both challenge ritual observance divorced from justice.",
        true,
      ],
      [
        9,
        10,
        "C407 524 423 505",
        "Isaiah 1 and Jeremiah 7 both ask whether worship can excuse the neglect of vulnerable people.",
        true,
      ],
      [
        10,
        11,
        "C626 505 634 516",
        "Jeremiah 31 and Ezekiel 18 both use a proverb about sour grapes to reconsider inherited guilt.",
        true,
      ],
      [
        11,
        14,
        "C855 516 867 485",
        "Sirach 49 recalls Ezekiel’s vision of divine glory in its account of Israel’s exemplary figures.",
      ],
      [
        10,
        14,
        "C668 416 860 423",
        "Sirach 49 recalls Jeremiah’s commission to uproot and plant, echoing Jeremiah 1.",
      ],
      [
        14,
        15,
        "C1120 485 1137 404",
        "Both bring wisdom and the law of Moses together. This parallel does not establish that Philo read Ben Sira.",
        true,
      ],
    ],
  },
  {
    title: "The Good Life",
    rows: [[3, 16], [18, 17], [20, 19], [21, 23], [22, 24], [14, 13], [12]],
    routes: {
      "18-19": "M100 355 C100 398 272 370 280 405",
      "24-19": "M300 830 C392 830 392 771 392 650 S394 450 349 450",
      "19-14": "M300 545 C300 586 200 553 200 644 V894 Q200 987 148 1010",
      "12-13": "M200 1210 Q300 1210 300 1117",
      "12-14": "M200 1210 Q100 1210 100 1117",
    },
    positions: {
      3: [100, 115],
      16: [300, 85],
      17: [500, 115],
      18: [705, 85],
      20: [910, 115],
      21: [1105, 85],
      22: [1290, 115],
      23: [180, 315],
      24: [485, 308],
      19: [850, 320],
      12: [250, 510],
      13: [654, 478],
      14: [1120, 510],
    },
    links: [
      [
        3,
        16,
        "C187 115 195 85",
        "Antisthenes was part of Socrates’ circle. In Xenophon’s Symposium he describes wealth as a condition of the soul, a way of needing very little.",
      ],
      [
        16,
        17,
        "C385 85 409 115",
        "Both ask how little a person needs to live freely. Later biographies make Antisthenes a teacher of Diogenes, but the chronology is disputed.",
        true,
      ],
      [
        17,
        18,
        "C587 115 606 85",
        "Ancient accounts describe Crates as a pupil of Diogenes. Crates carried the Cynic experiment in voluntary poverty into the streets of Athens.",
      ],
      [
        18,
        19,
        "C862 85 754 254",
        "Hipparchia chose to live and argue alongside Crates. Their partnership put Cynic independence to the test inside a marriage.",
      ],
      [
        18,
        20,
        "C790 85 820 115",
        "Zeno studied with Crates. He carried the Cynic emphasis on virtue into a school with its own theories of logic and nature.",
      ],
      [
        20,
        21,
        "C1000 115 1010 85",
        "Cleanthes succeeded Zeno as head of the Stoa. His Hymn to Zeus gives poetic form to the Stoic account of a rational cosmos.",
      ],
      [
        21,
        22,
        "C1190 85 1200 115",
        "Chrysippus followed Cleanthes as head of the school and developed detailed arguments for Stoic positions on fate and responsibility.",
      ],
      [
        23,
        24,
        "C285 315 360 308",
        "Epicurus adopted the atomist account of matter and empty space. He used it to argue that the soul disperses at death, leaving no one to suffer.",
      ],
      [
        24,
        19,
        "C613 308 684 320",
        "How far can simple living free us from anxiety? Epicurus counsels limiting desires. Hipparchia challenged the social conventions that produce them.",
        true,
      ],
      [
        12,
        13,
        "C396 510 482 500",
        "Ecclesiastes opens with a royal speaker, a son of David in Jerusalem. This invites readers to hear Solomon’s voice as the speaker tests the limits of wisdom.",
      ],
      [
        12,
        14,
        "C530 645 895 643",
        "Sirach 47 praises Solomon’s wisdom and poetry, then asks how someone so wise could make choices that divided a kingdom.",
      ],
      [
        13,
        14,
        "C823 500 947 510",
        "Ecclesiastes 9 and Sirach 14 both recommend enjoying ordinary goods while there is time. Neither thinks wealth can secure the future.",
        true,
      ],
      [
        24,
        13,
        "C611 308 551 419",
        "Epicurus values simple pleasures because they quiet desire. In Ecclesiastes 3, Qohelet sees enjoyment of food and work as a gift from God.",
        true,
      ],
      [
        19,
        14,
        "C1010 320 1013 419",
        "Who gets time to study? Hipparchia defended her choice of philosophy over weaving. Sirach 38 asks which occupations leave room for scholarship.",
        true,
      ],
    ],
  },
];

// Each strand begins with a thinker and follows links in reading order.
// A final true flag marks a comparison rather than historical transmission.
type Strand = [number, ...[number, string, boolean?][]];
function strands(title: string, ...lines: Strand[]): Chapter {
  const positions: Chapter["positions"] = {};
  const rows: number[][] = [];
  const links: Chapter["links"] = [];
  lines.forEach(([first, ...steps], row) => {
    const ids = [first, ...steps.map((s) => s[0])];
    const spacing = Math.min(360, 1120 / steps.length);
    ids.forEach((id, i) => {
      const x = Math.round(700 + (i - steps.length / 2) * spacing);
      const y = 100 + row * 202 + (i % 2) * 22;
      positions[id] = [x, y];
      if (i) {
        const from = ids[i - 1],
          [px, py] = positions[from];
        const mid = Math.round((x + px) / 2);
        const [, note, shared] = steps[i - 1];
        links.push([from, id, `C${mid} ${py} ${mid} ${y}`, note, shared]);
      }
    });
    for (let i = 0; i < ids.length; i += 2) {
      const pair = ids.slice(i, i + 2);
      rows.push(i % 4 ? pair.reverse() : pair);
    }
  });
  return { title, positions, links, rows, routes: {} };
}
chapters.push(
  strands(
    "Late Antiquity & Medieval",
    [
      6,
      [
        25,
        "Plotinus interprets Plato’s Good as the source of intelligibility and of being itself.",
      ],
      [
        26,
        "Augustine credits Platonist writings, including works associated with Plotinus, with helping him conceive an immaterial reality.",
      ],
    ],
    [
      7,
      [
        27,
        "Avicenna reconstructs Aristotle’s account of being around the distinction between what is necessary and what is possible.",
      ],
      [
        28,
        "In The Incoherence of the Philosophers, Al-Ghazali challenges claims of demonstrative certainty in the tradition of Avicenna.",
      ],
    ],
    [
      15,
      [
        29,
        "Both read scripture philosophically and resist picturing God in human form. This is a comparison across centuries.",
        true,
      ],
      [
        30,
        "Aquinas engages the Guide of the Perplexed on the limits of what human language can say about God.",
      ],
      [
        31,
        "Compare Aquinas’s account of a common nature with Ockham’s account of universals as mental signs.",
        true,
      ],
    ],
  ),
  strands(
    "Early Modern",
    [
      33,
      [
        34,
        "Spinoza wrote an exposition of Cartesian philosophy before developing his own account of one substance.",
      ],
      [
        36,
        "Leibniz met Spinoza and resisted the idea that everything follows from one substance with strict necessity.",
      ],
    ],
    [
      35,
      [
        37,
        "Berkeley challenges Locke’s distinction between primary qualities such as shape and secondary qualities such as color.",
      ],
      [
        38,
        "Hume praises Berkeley’s attack on abstract ideas while drawing different skeptical conclusions.",
      ],
      [
        40,
        "Kant credits Hume’s challenge about causation with prompting him to rethink the limits of metaphysics.",
      ],
    ],
    [
      32,
      [
        39,
        "Rousseau challenges Hobbes’s portrait of natural humanity, arguing that social conditions help produce the rivalries Hobbes describes.",
      ],
      [
        42,
        "Wollstonecraft directly criticizes the education Rousseau prescribes for Sophie in Émile.",
      ],
    ],
  ),
  strands(
    "The 19th Century",
    [
      40,
      [
        43,
        "Hegel inherits Kant’s question about the conditions of knowledge and challenges the limits Kant places on it.",
      ],
      [
        45,
        "Marx reworks Hegelian ideas about conflict and development through the history of social production.",
      ],
    ],
    [
      41,
      [
        44,
        "Mill defends Bentham’s utility principle while revising how pleasures should be compared.",
      ],
    ],
    [
      46,
      [
        48,
        "Both challenge unthinking conformity. Kierkegaard explores Christian commitment while Nietzsche questions the value of Christian morality.",
        true,
      ],
      [
        53,
        "Beauvoir engages Nietzsche’s critiques of inherited values while developing an ethics of freedom with others.",
      ],
    ],
  ),
  strands(
    "Modern Logic & Society",
    [
      47,
      [
        49,
        "Frege compared his logical notation with Boole’s algebra, emphasizing the expression of relations and multiple quantifiers.",
      ],
      [
        50,
        "Russell took up Frege’s project of grounding arithmetic in logic and identified a contradiction in his system.",
      ],
      [
        51,
        "Wittgenstein studied with Russell and developed a distinct account of logical form in the Tractatus.",
      ],
      [
        56,
        "Anscombe studied with Wittgenstein and translated his Philosophical Investigations into English.",
      ],
    ],
    [
      45,
      [
        52,
        "Du Bois engages Marxian accounts of labor and class in Black Reconstruction, giving the actions of enslaved workers a central place.",
      ],
    ],
    [
      54,
      [
        55,
        "Arendt asks what makes collective action possible. Rawls asks what makes the institutions people share fair.",
        true,
      ],
    ],
  ),
);

// Connections between strands use explicit control points and phone routes.
function branch(
  chapter: number,
  from: number,
  to: number,
  curve: string,
  route: string,
  note: string,
  comparison = false,
) {
  const c = chapters[chapter];
  c.links.push([from, to, curve, note, comparison]);
  c.routes[from + "-" + to] = route;
}
branch(
  2,
  27,
  30,
  "C870 324 800 415",
  "M300 450 C391 450 394 527 394 673 V872 Q394 1020 349 1020",
  "Aquinas takes up Avicenna’s distinction between essence and existence in On Being and Essence.",
);
branch(
  3,
  39,
  40,
  "C915 526 1083 430",
  "M300 830 C300 751 10 802 10 735 Q10 640 51 640",
  "Kant credits Rousseau with changing his estimate of the worth of ordinary people. Both make self-legislation central to freedom.",
);
branch(
  3,
  33,
  35,
  "C178 100 140 184",
  "M100 70 Q10 70 10 170 V340 Q10 450 51 450",
  "Locke challenges the appeal to innate ideas associated with Cartesian rationalism. He traces the materials of thought to experience.",
);
branch(
  4,
  43,
  46,
  "C486 175 198 252",
  "M300 70 Q393 70 393 220 V490 Q393 575 245 575 Q149 575 130 602",
  "Kierkegaard’s pseudonymous authors challenge the ambition of Hegelian philosophy to capture existence in a system.",
);
branch(
  5,
  45,
  54,
  "C350 302 356 474",
  "M100 735 V781",
  "Arendt engages Marx’s account of labor in The Human Condition, distinguishing labor from the fabrication of objects and from political action.",
);
// Cross-map relationships stay accessible from profiles and the timelines.
export const bridges: [number, number, string, boolean?][] = [
  [
    7,
    30,
    "Aquinas wrote commentaries on Aristotle and reworked his account of virtue within a Christian account of happiness.",
  ],
  [
    7,
    56,
    "Anscombe returns to Aristotle’s account of practical reasoning to explain what people know when acting intentionally.",
  ],
  [
    7,
    29,
    "Maimonides uses Aristotelian physics and metaphysics while disputing whether the eternity of the world has been proved.",
  ],
  [
    35,
    36,
    "Leibniz’s New Essays replies to Locke chapter by chapter, arguing that the mind has native dispositions.",
  ],
  [
    38,
    41,
    "Bentham credits reading Hume with helping him recognize the importance of utility for moral judgment.",
  ],
  [
    40,
    55,
    "Rawls draws on Kant’s idea of autonomy to explain how free and equal people could give themselves principles of justice.",
  ],
  [
    43,
    53,
    "Beauvoir uses Hegel’s analysis of recognition to ask why women have so often been cast as the Other.",
  ],
  [
    44,
    55,
    "Rawls develops justice as fairness as an alternative to the utilitarian tradition represented by Mill.",
  ],
  [
    46,
    53,
    "Kierkegaard and Beauvoir both explore the responsibility of choosing a life under conditions of uncertainty.",
    true,
  ],
  [
    28,
    38,
    "Both ask whether repeated observation reveals necessary connections. Their explanations differ sharply. No transmission is assumed.",
    true,
  ],
  [
    8,
    55,
    "Amos condemns injustice toward the poor. Rawls asks what terms of cooperation the least advantaged could accept.",
    true,
  ],
];
export const links: Chapter["links"] = [
  ...chapters.flatMap((c) => c.links),
  ...bridges.map(([a, b, note, d]): Chapter["links"][number] => [
    a,
    b,
    "",
    note,
    d,
  ]),
];
