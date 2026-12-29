import { asia } from "./asia.ts";
import { later } from "./later.ts";

const sep = "https://plato.stanford.edu/entries/";
const bible = "https://bible.usccb.org/bible/";
function person(
  id: number,
  tradition:
    | (typeof asia)[number][1]
    | "African"
    | "Latin American"
    | "Greek"
    | "Hebrew"
    | "Roman"
    | "Late Antiquity"
    | "Medieval"
    | "Early Modern"
    | "Modern",
  name: string,
  date: string,
  school: string,
  summary: string,
  reading: string,
  era: string = ["Greek", "Hebrew", "Roman"].includes(tradition) ? "Ancient" : tradition,
  aliases = "",
) {
  return {
    id,
    name,
    date,
    school,
    summary,
    tradition,
    era,
    aliases,
    url: reading.startsWith("https://") ? reading : reading.includes("/") ? bible + reading : sep + reading + "/",
  };
}
export const people = [
  person(
    127,
    "Greek",
    "Zeno of Elea",
    "5th c. BCE",
    "Eleatic philosophy",
    "Give a tortoise a head start. By the time Achilles reaches its starting point, it has moved a little farther. Zeno asks how Achilles can ever catch it when the same argument applies to every gap that remains.",
    "zeno-elea",
    "Ancient",
    "Zenon of Elea Achilles tortoise dichotomy arrow paradox",
  ),
  person(
    128,
    "Greek",
    "Empedocles",
    "5th c. BCE",
    "Four roots",
    "How can the same paints make a tree, a fish or a god? Empedocles compares painters mixing pigments to the making of living things. Earth, water, air and fire combine under Love and separate under Strife.",
    "empedocles",
    "Ancient",
    "Empedokles of Acragas Agrigentum four elements Love Strife",
  ),
  person(
    129,
    "Greek",
    "Anaxagoras",
    "c. 500–428 BCE",
    "Pluralism",
    "How can eating bread help hair grow? Anaxagoras argues that even a crumb already contains a share of everything. We name a thing after what predominates in it. Mind (nous) set the original mixture spinning.",
    "anaxagoras",
    "Ancient",
    "Anaxagoras of Clazomenae nous mind mixture",
  ),
  person(
    130,
    "Greek",
    "Leucippus",
    "5th c. BCE",
    "Atomism",
    "If every place were full, where could anything move? Leucippus made empty space as essential to his account of nature as the solid atoms that move through it. Ancient reports often leave his ideas hard to separate from those of Democritus.",
    "leucippus",
    "Ancient",
    "Leukippos Leucippos atoms void",
  ),
  person(
    131,
    "Greek",
    "Protagoras",
    "c. 490–420 BCE",
    "Sophistry",
    "A wind chills one walker and refreshes another. Which walker feels its real temperature? In Plato’s account of Protagoras, each person measures how things appear to them.",
    "protagoras",
    "Ancient",
    "Protagoras of Abdera relativism",
  ),
  person(
    132,
    "Greek",
    "Gorgias",
    "c. 485–380 BCE",
    "Rhetoric",
    "Could a speech overpower someone as surely as a drug? In his defense of Helen, Gorgias asks how much blame she deserves if persuasive words carried her away.",
    "sophists",
    "Ancient",
    "Gorgias of Leontini Helen persuasion",
  ),
  person(
    133,
    "Greek",
    "Xenophon",
    "c. 430–354 BCE",
    "Socratic ethics",
    "What use is a friend who never challenges you? Xenophon portrays Socrates helping companions examine their habits, from choosing friends to resisting the temptation to take an easy way out.",
    "https://iep.utm.edu/xenophon/",
    "Ancient",
    "Xenophon of Athens Memorabilia",
  ),
  person(
    134,
    "Greek",
    "Aristippus",
    "c. 435–356 BCE",
    "Cyrenaicism",
    "Can you enjoy luxury and still be free to walk away? Stories about Aristippus praise his knack for enjoying whatever was available. Later Cyrenaics developed a theory that gives present pleasure pride of place.",
    "cyrenaics",
    "Ancient",
    "Aristippus of Cyrene hedonism",
  ),
  person(
    135,
    "Greek",
    "Pyrrho",
    "c. 360–270 BCE",
    "Skepticism",
    "What would happen if you stopped insisting that things are good or bad by nature? Pyrrho wrote nothing. A report traced to his pupil Timon links a refusal to settle such questions with peace of mind.",
    "pyrrho",
    "Ancient",
    "Pyrrhon of Elis Timon",
  ),
  person(
    136,
    "Greek",
    "Sextus Empiricus",
    "2nd–3rd c. CE",
    "Pyrrhonism",
    "Honey tastes sweet. Must a skeptic deny even that? Sextus accepts how honey tastes to him while holding back from deciding whether sweetness belongs to honey itself.",
    "sextus-empiricus",
    "Ancient",
    "Pyrrhonian skepticism epochē",
  ),
  person(
    265,
    "African",
    "Zera Yacob",
    "trad. 1599–1692",
    "Reason and faith",
    "Why would a just creator give people reason and then forbid them to use it? The Ethiopian Hatata tests competing religious teachings against the light of reason available to everyone. Scholars dispute the text’s attribution to a seventeenth-century author.",
    "https://intellectualhistory.site.ox.ac.uk/article/in-search-of-zera-yacob-philosophy-in-early-modern-ethiopia",
    "Early Modern",
    "Zär’a Ya‘əqob Zara Yaqob Ethiopia Ḥatäta",
  ),
  person(
    266,
    "African",
    "Kwasi Wiredu",
    "1931–2022",
    "Conceptual decolonization",
    "What happens when a philosophical problem moves from English into Akan? Wiredu tried thinking it through in both languages. Sometimes what looked like a necessary distinction turned out to depend on the grammar of just one.",
    "https://iep.utm.edu/wiredu/",
    "Modern",
    "Ghana Akan Twi decolonisation",
  ),
  person(
    267,
    "African",
    "Kwame Gyekye",
    "1939–2019",
    "Moderate communitarianism",
    "A community gives a child a language and a sense of right and wrong. How can that child grow up to challenge its customs? Gyekye argues that our capacity to judge for ourselves sets limits on what the community may demand.",
    "akan-person",
    "Modern",
    "Ghana Akan personhood",
  ),
  person(
    268,
    "African",
    "Henry Odera Oruka",
    "1944–1995",
    "Sage philosophy",
    "Two people can recite the same proverb. Only one can tell you when it fails. In conversations with Kenyan sages, Oruka sought out the reasoning by which individuals defend or reject what they have been taught.",
    "african-sage",
    "Modern",
    "H Odera Oruka Kenya philosophic sagacity oral philosophy",
  ),
  person(
    269,
    "African",
    "Paulin Hountondji",
    "1942–2024",
    "Critique of ethnophilosophy",
    "Who gets to disagree when a writer says that an entire people holds one philosophy? Hountondji challenged accounts of African thought that erased disputes among its authors. He wanted readers to be able to identify and answer particular arguments.",
    "africana-contemporary",
    "Modern",
    "Paulin J Hountondji Benin African philosophy",
  ),
  person(
    270,
    "Latin American",
    "Sor Juana Inés de la Cruz",
    "c. 1648–1695",
    "Women and learning",
    "Why does an egg hold together in hot fat but break apart in syrup? In her reply to a critic, Sor Juana turns kitchen observations into evidence of intellectual work. Even the duties assigned to women give her occasions to investigate nature.",
    "https://sites.berry.edu/dslade/wp-content/uploads/sites/8/2016/01/Sor-Juana.pdf",
    "Early Modern",
    "Juana Ines de Asbaje Mexico New Spain Sor Filotea",
  ),
  person(
    271,
    "Latin American",
    "José Martí",
    "1853–1895",
    "Anti-colonial republicanism",
    "Could a constitution that worked in Paris govern a country its authors barely knew? In Our America, Martí argues that the skills of government begin with knowing the people, histories and landscapes that imported political formulas leave out.",
    "latin-american-philosophy",
    "Modern",
    "Jose Marti Cuba Nuestra América",
  ),
  person(
    272,
    "Latin American",
    "Leopoldo Zea",
    "1912–2004",
    "History of ideas",
    "Does a borrowed idea stay the same when it crosses an ocean? Zea studied how Mexican thinkers put French positivism to work in struggles over education and political order. The uses they found for it belong to the history of the idea.",
    "philosophy-mexico",
    "Modern",
    "Leopoldo Zea Aguilar Mexico positivismo",
  ),
  person(
    273,
    "Latin American",
    "Enrique Dussel",
    "1934–2023",
    "Philosophy of liberation",
    "What does a celebration of 1492 sound like to the descendants of the conquered? Dussel retells the history of European modernity from the Americas. He asks who bore the costs of what others experienced as progress.",
    "liberation",
    "Modern",
    "Argentina Mexico ética de la liberación colonialism",
  ),
  person(
    274,
    "Latin American",
    "Gloria Anzaldúa",
    "1942–2004",
    "Borderlands thought",
    "What if you are told that you speak both of your languages incorrectly? Anzaldúa moves among varieties of English and Spanish to show how policing speech can divide people against themselves. She finds a capacity to live with contradiction in the experience of crossing borders.",
    "https://openlab.bmcc.cuny.edu/equity-and-english-101/wp-content/uploads/sites/2036/2022/08/Anzaldua_HowtoTameaWildTongue.pdf",
    "Modern",
    "Gloria Evangelina Anzaldua Chicana Mexico mestiza Nepantla",
  ),
  ...asia.map(([id, region, era, name, date, school, summary, source, aliases]) =>
    person(id, region, name, date, school, summary, source, era, aliases),
  ),
  ...later.map(([id, name, date, school, summary, reading, aliases = ""]) =>
    person(
      id,
      id >= 102 && id <= 106
        ? "Roman"
        : id <= 26 || id === 85 || (id >= 209 && id <= 212) || (id >= 249 && id <= 252)
          ? "Late Antiquity"
          : id <= 31 ||
              id === 93 ||
              id === 98 ||
              id === 99 ||
              id === 107 ||
              id === 108 ||
              (id >= 137 && id <= 142) ||
              (id >= 213 && id <= 218) ||
              (id >= 253 && id <= 256)
            ? "Medieval"
            : id <= 40 ||
                id === 94 ||
                id === 95 ||
                id === 100 ||
                (id >= 109 && id <= 113) ||
                (id >= 143 && id <= 148) ||
                (id >= 173 && id <= 178) ||
                id === 220 ||
                id === 308 ||
                (id >= 257 && id <= 258)
              ? "Early Modern"
              : "Modern",
      name,
      date,
      school,
      summary,
      reading,
      undefined,
      aliases,
    ),
  ),
  person(
    304,
    "Roman",
    "Musonius Rufus",
    "c. 30–100 CE",
    "Stoicism",
    "If a daughter needs courage as much as a son does, why teach philosophy to only one of them? Musonius argues that both have the capacity to reason. Both need practice in judging what is good and acting on it.",
    "https://iep.utm.edu/musonius/",
    "Ancient",
    "Gaius Musonius Rufus education daughters",
  ),
  person(
    305,
    "Roman",
    "Hierocles",
    "2nd c. CE",
    "Stoicism",
    "Draw a circle around yourself, then wider circles around family, neighbors and eventually everyone. Hierocles asks you to pull the outer circles inward. How might you treat a cousin differently if you called him a brother?",
    "https://modernstoicism.com/stoicism-and-the-family-by-liz-gloyn/",
    "Ancient",
    "Hierocles the Stoic circles of concern oikeiosis",
  ),
  person(
    306,
    "Roman",
    "Plutarch",
    "c. 45–120 CE",
    "Middle Platonism",
    "Two people resist the same temptation. One struggles against a powerful desire while the other wants what good judgment recommends. Plutarch sees a difference between self-control and a character whose feelings have learned to work with reason.",
    "plutarch",
    "Ancient",
    "Plutarch of Chaeronea Moralia Parallel Lives",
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
    undefined,
    "Ecclesiastes Koheleth",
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
    undefined,
    "Platonic Forms Republic Academy",
  ),
  person(
    7,
    "Greek",
    "Aristotle",
    "384–322 BCE",
    "Peripatetic school",
    "Aristotle studied living creatures alongside logic, ethics and politics. To explain an acorn, he would ask what it is made of, what gives it structure, what produced it and what it can become.",
    "aristotle",
    undefined,
    "Aristotelian Nicomachean Ethics Lyceum virtue ethics",
  ),
  person(
    84,
    "Hebrew",
    "Moses",
    "trad. 13th c. BCE",
    "Covenant law",
    "How can a liberated people govern themselves without repeating the tyranny they escaped? In Exodus and Deuteronomy, Moses receives and teaches a covenant law that binds ruler and stranger alike to shared moral duties. Moses appears here as the foundational lawgiver of the Torah, whose books took shape across centuries.",
    "exodus/20",
    undefined,
    "Torah Pentateuch Moshe Mosaic Law Exodus Deuteronomy",
  ),
  person(
    300,
    "Hebrew",
    "Micah",
    "8th c. BCE",
    "Prophetic justice",
    "What happens when everyone who can challenge a ruler has a price? Micah pictures judges taking bribes, priests charging for instruction and prophets selling answers. He imagines a plow cutting through the ground where their city once stood.",
    "https://www.biblegateway.com/passage/?search=Micah+3%3A11-12&version=NRSVUE",
    "Ancient",
    "Micah of Moresheth Mica Michah",
  ),
  person(
    301,
    "Hebrew",
    "Hosea",
    "8th c. BCE",
    "Covenant loyalty",
    "How long does a promise last? In Hosea 6, a people’s loyalty evaporates like dew in the morning sun. The poem asks what a lavish sacrifice can mean when the commitment behind it disappears so quickly.",
    "hosea/6",
    "Ancient",
    "Hoshea Osee",
  ),
  person(
    302,
    "Hebrew",
    "Nathan",
    "trad. 10th c. BCE",
    "Royal accountability",
    "A rich man takes a poor neighbor’s only lamb to feed a guest. King David is furious. In 2 Samuel 12, Nathan turns the verdict back on David, who arranged Uriah’s death and took his wife. Why is someone else’s abuse of power so easy to see?",
    "2samuel/12",
    "Ancient",
    "Nathan the prophet Natan David Bathsheba",
  ),
  person(
    303,
    "Hebrew",
    "Huldah",
    "late 7th c. BCE",
    "Prophetic interpretation",
    "When a scroll of the law turns up in the temple, King Josiah sends a delegation to Huldah. In 2 Kings 22 she gives two answers. Disaster still awaits Jerusalem, but the king’s grief and humility change what he himself will live to see.",
    "2kings/22",
    "Ancient",
    "Hulda Chuldah Josiah",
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
    undefined,
    "Sirach Ecclesiasticus",
  ),
  person(
    15,
    "Hebrew",
    "Philo of Alexandria",
    "c. 20 BCE–50 CE",
    "Hellenistic Judaism",
    "Philo read the Greek translation of the Torah with the tools of Greek philosophy. In his account of creation, an architect’s plan helps explain how an intelligible model could precede the visible world.",
    "philo",
    undefined,
    "Philo Judaeus",
  ),
];
const personIndex = new Map(people.map((p) => [p.id, p]));
export const byId = (id: number) => personIndex.get(id)!;
export type Person = ReturnType<typeof person>;
// Controls give each curve a clear path around intervening labels.
export type Chapter = {
  title: string;
  rows: number[][];
  routes: Record<string, string>;
  positions: Record<number, [number, number]>;
  links: [number, number, string, string, boolean?][];
};
export const chapters: Chapter[] = [
  {
    title: "Foundations",
    rows: [[0, 1], [4, 2], [5, 3], [6], [7, 84], [9, 8], [10, 11], [14, 15]],
    routes: {
      "2-6": "M300 355 C300 392 200 358 200 448 V591",
      "5-6": "M100 545 Q100 576 165 605",
      "3-6": "M300 545 Q300 576 235 605",
      "4-6": "M100 260 C4 260 9 314 9 444 S13 640 151 640",
      "6-15": "M200 640 C392 640 393 697 393 838 V1280 Q393 1400 349 1400",
      "6-7": "M200 735 C200 776 100 737 100 781",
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
      84: [90, 435],
      8: [275, 520],
      9: [465, 520],
      10: [655, 515],
      11: [845, 515],
      14: [1045, 485],
      15: [1260, 395],
    },
    links: [
      [
        0,
        1,
        "C215 206 201 99",
        "The Milesian search for a first principle continues with Anaximander, traditionally described as a successor of Thales.",
      ],
      [1, 2, "C420 99 460 99", "Both explain natural order through the interplay of opposites.", true],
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
        "C1141 130 1110 337",
        "Philo draws on the Timaeus to interpret creation in Genesis through the idea of an intelligible model.",
      ],
      [
        84,
        8,
        "C185 435 180 520",
        "Amos invokes Israel’s deliverance from Egypt and covenant law to indict a society that exploits the poor.",
      ],
      [8, 9, "C370 520 375 520", "Amos 5 and Isaiah 1 both challenge ritual observance divorced from justice.", true],
      [
        9,
        10,
        "C560 520 560 515",
        "Isaiah 1 and Jeremiah 7 both ask whether worship can excuse the neglect of vulnerable people.",
        true,
      ],
      [
        10,
        11,
        "C750 515 750 515",
        "Jeremiah 31 and Ezekiel 18 both use a proverb about sour grapes to reconsider inherited guilt.",
        true,
      ],
      [
        11,
        14,
        "C945 515 950 485",
        "Sirach 49 recalls Ezekiel’s vision of divine glory in its account of Israel’s exemplary figures.",
      ],
      [10, 14, "C755 420 945 415", "Sirach 49 recalls Jeremiah’s commission to uproot and plant, echoing Jeremiah 1."],
      [
        14,
        15,
        "C1155 485 1165 405",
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
      [25, "Plotinus interprets Plato’s Good as the source of intelligibility and of being itself."],
      [
        26,
        "Augustine credits Platonist writings, including works associated with Plotinus, with helping him conceive an immaterial reality.",
      ],
      [
        85,
        "Boethius draws on Augustine’s theology and Neoplatonism to examine providence, evil and divine foreknowledge in The Consolation of Philosophy.",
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
      [30, "Aquinas engages the Guide of the Perplexed on the limits of what human language can say about God."],
      [31, "Compare Aquinas’s account of a common nature with Ockham’s account of universals as mental signs.", true],
    ],
  ),
  strands(
    "Early Modern",
    [
      33,
      [34, "Spinoza wrote an exposition of Cartesian philosophy before developing his own account of one substance."],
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
      [38, "Hume praises Berkeley’s attack on abstract ideas while drawing different skeptical conclusions."],
      [40, "Kant credits Hume’s challenge about causation with prompting him to rethink the limits of metaphysics."],
    ],
    [
      32,
      [
        39,
        "Rousseau challenges Hobbes’s portrait of natural humanity, arguing that social conditions help produce the rivalries Hobbes describes.",
      ],
      [42, "Wollstonecraft directly criticizes the education Rousseau prescribes for Sophie in Émile."],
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
      [45, "Marx reworks Hegelian ideas about conflict and development through the history of social production."],
    ],
    [41, [44, "Mill defends Bentham’s utility principle while revising how pleasures should be compared."]],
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
      [51, "Wittgenstein studied with Russell and developed a distinct account of logical form in the Tractatus."],
      [56, "Anscombe studied with Wittgenstein and translated his Philosophical Investigations into English."],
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

chapters.push(
  strands(
    "Chinese Philosophy",
    [
      57,
      [
        58,
        "Mencius presents himself as a defender of Confucius and develops an account of how humaneness can grow from compassion.",
      ],
      [
        64,
        "Zhu Xi made the Mencius one of the Four Books at the heart of his curriculum. His commentary connects the moral sprouts to human nature.",
      ],
      [
        65,
        "Wang challenges a reading of Zhu Xi that puts investigation before action. For Wang the two belong to one process of moral learning.",
      ],
    ],
    [
      60,
      [59, "Xunzi defends ritual and music against Mohist objections that they waste resources."],
      [
        61,
        "The Han Feizi shares Xunzi’s concern with conflicting desires but places greater weight on impersonal rules. The traditional account of a teacher and pupil is uncertain.",
        true,
      ],
    ],
    [
      62,
      [
        63,
        "The Daodejing and Zhuangzi both question the wisdom of imposing a rigid plan. The texts have complex histories, so the link compares their approaches.",
        true,
      ],
    ],
  ),
  strands(
    "South Asian Philosophy",
    [
      67,
      [
        66,
        "Both traditions seek release from rebirth. Jain thought affirms enduring souls while early Buddhist texts challenge the search for a permanent self.",
        true,
      ],
      [
        74,
        "Ambedkar reinterprets the Buddha’s teachings around dignity and social equality in The Buddha and His Dhamma.",
      ],
    ],
    [
      68,
      [
        69,
        "Madhyamaka and Yogācāra both question how things appear independent. Compare Nāgārjuna’s analysis of dependence with Vasubandhu’s investigation of experience.",
        true,
      ],
      [
        70,
        "Dignāga develops questions about perception and inference already explored in Vasubandhu’s work on debate.",
      ],
      [71, "Dharmakīrti’s Commentary on Valid Cognition reworks Dignāga’s account of what makes a reason conclusive."],
    ],
    [
      72,
      [
        73,
        "Rāmānuja attacks the nondual interpretation of Vedānta associated with Śaṅkara. He argues that unity can include real differences.",
      ],
    ],
  ),
  strands(
    "Korea & Japan",
    [
      80,
      [
        75,
        "Wŏnhyo asks how rival teachings can be reconciled. The Platform Sutra asks how attachment to a teaching can itself become an obstacle.",
        true,
      ],
      [
        76,
        "Dōgen receives the Chinese Chan tradition and discusses the Sixth Ancestor Huineng in his writings on practice.",
      ],
      [
        77,
        "Dōgen and Hakuin both engage kōans. Compare Dōgen’s emphasis on sitting as realization with Hakuin’s systematic training through kōan practice.",
        true,
      ],
    ],
    [
      64,
      [
        81,
        "Yi Hwang draws on Zhu Xi’s vocabulary of principle and material force to explain how the beginnings of virtue arise.",
      ],
      [
        82,
        "Yi I responds to Yi Hwang’s account of the Four Beginnings and Seven Feelings by arguing for one process behind both.",
      ],
      [
        83,
        "Yi I and Jeong Yakyong both connect a ruler’s moral training with the practical work of improving people’s lives.",
        true,
      ],
    ],
    [
      78,
      [
        79,
        "Nishida starts with experience before the split between subject and object. Watsuji starts with relations between people. Both approaches question the isolated individual as a starting point.",
        true,
      ],
    ],
  ),
  strands(
    "Faith, Myth & Modernity",
    [
      88,
      [
        86,
        "Lewis credited Chesterton’s The Everlasting Man with helping him see Christianity as a coherent story, and echoed Chesterton’s use of paradox and ordinary wonder.",
      ],
      [
        87,
        "Lewis encouraged Tolkien to finish The Lord of the Rings, and their Inklings discussions sharpened Tolkien’s account of myth and sub-creation in On Fairy-Stories.",
      ],
    ],
    [
      46,
      [
        89,
        "In Escape from Reason, Schaeffer criticizes Kierkegaard’s leap of faith as a turning point that divorced religious meaning from rational inquiry.",
      ],
    ],
    [
      30,
      [
        90,
        "Sproul drew on Aquinas’s natural theology and cosmological reasoning to argue that philosophy and logic can point toward the existence of God.",
      ],
    ],
  ),
);

chapters.push({
  title: "Freedom & Education",
  positions: { 42: [160, 310], 92: [520, 310], 91: [880, 310], 52: [1240, 310] },
  rows: [
    [42, 92],
    [52, 91],
  ],
  routes: {},
  links: [
    [
      42,
      92,
      "C280 310 400 310",
      "Wollstonecraft’s Vindication and Cooper’s essay on higher education ask how women can exercise judgment when education is denied them. Cooper puts racial exclusion at the center of the question.",
      true,
    ],
    [
      92,
      91,
      "C640 310 760 310",
      "Compare Cooper’s case for higher education in A Voice from the South with the forbidden reading lesson in chapter VI of Douglass’s Narrative. Who benefits when learning is restricted?",
      true,
    ],
    [
      91,
      52,
      "C1000 310 1120 310",
      "In chapter III of The Souls of Black Folk, Du Bois places Douglass in a tradition of political protest and examines the costs of giving up demands for civil rights.",
    ],
  ],
});

chapters.push(
  strands(
    "Reason, Faith & Self-Interest",
    [
      26,
      [
        93,
        "In the Monologion and Proslogion, Anselm follows Augustine’s De Trinitate and his motto of faith seeking understanding.",
      ],
      [
        94,
        "Compare Anselm’s confidence in rational proof of God’s existence with Pascal’s Pensées, which distrusts metaphysical proofs and turns to the wager and the reasons of the heart.",
        true,
      ],
      [
        46,
        "Kierkegaard read Pascal’s Pensées closely in his journals, finding a kindred witness to paradox, anxiety and the limits of objective proof in faith.",
      ],
    ],
    [
      40,
      [
        96,
        "Schleiermacher responded to Kant’s restriction of religion to morality by locating religious life in a distinct intuition and feeling of absolute dependence.",
      ],
      [
        43,
        "Colleagues and rivals at the University of Berlin, Hegel sharply criticized Schleiermacher’s appeal to religious feeling, insisting that spirit must be comprehended through conceptual reason.",
      ],
    ],
    [
      38,
      [
        95,
        "Lifelong friends in the Scottish Enlightenment, Smith built on Hume’s account of sympathy while developing the impartial spectator in The Theory of Moral Sentiments.",
      ],
      [
        97,
        "Both defend voluntary exchange and commercial liberty, yet they diverge sharply on ethics: Smith grounds moral judgment in sympathy and the impartial spectator, while Rand champions rational egoism.",
        true,
      ],
    ],
  ),
);

chapters.push(
  strands(
    "Scholasticism, Humanism & Revelation",
    [
      26,
      [
        98,
        "Bonaventure builds on Augustine’s doctrine of divine illumination in The Journey of the Mind to God, reading created things as footprints of their maker.",
      ],
      [
        99,
        "Working within the Franciscan tradition after Bonaventure, Duns Scotus gives the will primacy over the intellect and develops haecceity to explain individuality.",
      ],
      [
        31,
        "Ockham directly challenges Duns Scotus’s formal distinction and common natures, arguing that universals exist only as concepts and signs.",
      ],
    ],
    [
      3,
      [
        100,
        "In The Praise of Folly and the Colloquies, Erasmus draws on Socratic irony to puncture scholarly pride and call philosophy back to practical wisdom.",
      ],
      [
        94,
        "Both turn wit and sharp prose against institutional complacency, though Erasmus champions humane moderation while Pascal presses the stark stakes of grace and conversion.",
        true,
      ],
    ],
    [
      96,
      [
        101,
        "In his Epistle to the Romans and Church Dogmatics, Barth breaks sharply with Schleiermacher’s grounding of theology in religious feeling, insisting that knowledge of God begins with revelation.",
      ],
      [
        90,
        "Compare Barth’s rejection of natural theology with Sproul’s classical apologetics, which defends rational arguments for God’s existence from creation.",
        true,
      ],
    ],
  ),
);

chapters.push(
  strands(
    "Philosophy in Rome",
    [
      22,
      [
        104,
        "Seneca brings Stoic ethics into Roman public life through letters and essays on anger, grief and the shortness of life.",
      ],
      [
        306,
        "In On Anger, Seneca argues that reason can punish wrongdoing without anger. In On Moral Virtue, Plutarch defends a role for emotions that reason has trained.",
        true,
      ],
    ],
    [
      24,
      [
        103,
        "In On the Nature of Things, Lucretius puts Epicurean atomism and ethics into Latin verse to dispel fear of death and the gods.",
      ],
      [
        102,
        "Cicero knew Lucretius’s poem and weighed Epicureanism against Stoic and Academic arguments across his Latin dialogues.",
      ],
    ],
    [
      304,
      [
        105,
        "Epictetus studied under Musonius Rufus in Rome. In Discourses 3.23 he remembers how Rufus could make each listener feel that the lecture was about his own faults.",
      ],
      [
        106,
        "In his Meditations, Marcus Aurelius repeatedly quotes Epictetus to steady his judgment amid imperial duties.",
      ],
      [
        305,
        "Marcus Aurelius begins Meditations 2 by preparing to cooperate with difficult people. Hierocles offers an exercise for seeing even distant strangers as kin.",
        true,
      ],
    ],
  ),
  strands(
    "Medieval & Renaissance",
    [
      93,
      [
        107,
        "Abelard extends Anselm’s confidence in dialectic, using logical analysis in Sic et Non and centering ethics on intention.",
      ],
      [
        108,
        "Compare Abelard’s method of reconciling conflicting authorities in Sic et Non with Averroes’s Decisive Treatise on harmonizing scripture and demonstrative philosophy.",
        true,
      ],
    ],
    [
      100,
      [
        110,
        "Luther and Erasmus clashed directly in 1524–1525 over whether the human will is free or bound in matters of salvation.",
      ],
      [
        111,
        "Building on Luther’s break with Rome, Calvin systematized Reformed theology and civic vocation in the Institutes of the Christian Religion.",
      ],
    ],
    [
      109,
      [
        112,
        "In his Essays, Montaigne engages Machiavelli’s political realism while questioning whether cunning can guarantee stability.",
      ],
      [
        113,
        "Bacon adopted Montaigne’s essay form while answering skeptical doubt with an organized program of scientific experiment.",
      ],
    ],
  ),
  strands(
    "Phenomenology & Existentialism",
    [
      114,
      [
        115,
        "Heidegger served as Husserl’s assistant and transformed phenomenology from a study of consciousness into an inquiry into Being and human existence.",
      ],
      [
        118,
        "Gadamer studied under Heidegger and developed philosophical hermeneutics around historical tradition and dialogue in Truth and Method.",
      ],
    ],
    [
      46,
      [
        116,
        "Sartre drew on Kierkegaard’s analysis of anxiety and choice to develop secular existentialism and the idea of radical freedom.",
      ],
      [
        117,
        "Close allies in postwar Paris, Sartre and Camus broke publicly over revolutionary violence and the ethics of revolt.",
      ],
    ],
  ),
  strands(
    "Pragmatism & Will",
    [
      40,
      [
        119,
        "Schopenhauer radicalized Kant’s distinction between appearance and thing-in-itself, identifying the underlying reality as blind striving Will.",
      ],
      [
        48,
        "Young Nietzsche hailed Schopenhauer as his educator before rejecting pessimism in favor of affirming life.",
      ],
    ],
    [
      120,
      [
        121,
        "James popularized Peirce’s pragmatic maxim, applying it to psychology, religious belief and lived human choices.",
      ],
      [122, "Dewey extended James’s pragmatism into education, scientific inquiry and democratic public life."],
    ],
  ),
  strands(
    "Science & Virtue",
    [
      38,
      [
        123,
        "Accepting Hume’s critique of induction, Popper argued that science advances through bold conjectures and falsification rather than inductive proof.",
      ],
      [
        124,
        "Kuhn challenged Popper’s picture of continuous falsification by showing how normal science operates inside shared paradigms until crises trigger revolutions.",
      ],
    ],
    [
      56,
      [
        126,
        "Oxford colleagues, Foot and Anscombe helped revive virtue ethics and sharpen debates over intention and double effect.",
      ],
      [
        125,
        "MacIntyre builds on Anscombe and Foot’s critique of modern moral theory in After Virtue, grounding ethics in shared practices and narrative traditions.",
      ],
    ],
  ),
);

chapters.push({
  title: "Nature and Change",
  rows: [[5, 127], [129, 7], [128, 130], [23]],
  positions: {
    5: [210, 294],
    127: [690, 90],
    7: [1150, 90],
    129: [690, 294],
    128: [690, 498],
    130: [1150, 498],
    23: [1150, 294],
  },
  routes: {
    "5-128": "M100 70 C10 70 10 125 10 190 V390 Q10 450 51 450",
  },
  links: [
    [
      5,
      127,
      "C360 130 490 90",
      "In Plato’s Parmenides, Zeno turns the tables on critics of Parmenides by asking what contradictions follow if there are many things. How far this captures Zeno’s own aims remains disputed.",
    ],
    [
      127,
      7,
      "C840 90 995 90",
      "In Physics VI.9 Aristotle answers the Achilles paradox. The distance can be divided endlessly, but so can the time available to cross it.",
    ],
    [
      5,
      129,
      "C370 294 520 294",
      "Anaxagoras takes seriously Parmenides’ objection to something arising from nothing. Fragment B17 describes what we call birth as the mixing of things already there.",
    ],
    [
      5,
      128,
      "C410 350 430 498",
      "Parmenides asks what could give rise to being. In fragment B8 Empedocles argues that what people call birth and death are the mixing and parting of enduring ingredients.",
    ],
    [
      129,
      128,
      "C875 294 875 449",
      "What would you find in a drop of blood? Empedocles describes a balance of four roots. For Anaxagoras, even this tiny sample contains a share of everything.",
      true,
    ],
    [
      128,
      130,
      "C850 498 985 498",
      "Both explain how a new object can appear while its ingredients endure. Empedocles mixes four kinds of root. Leucippus rearranges indivisible bodies in empty space.",
      true,
    ],
    [
      130,
      23,
      "C1330 450 1330 294",
      "Aristotle treats Leucippus and Democritus together in Metaphysics I.4. The same letters in a different order can spell a different word, just as a new arrangement of atoms can make a different object.",
    ],
  ],
});

chapters.push(
  strands(
    "Persuasion and Doubt",
    [
      132,
      [
        131,
        "Gorgias asks how speech can change a listener’s convictions. Protagoras asks what would make one person’s judgment a measure for another.",
        true,
      ],
      [
        6,
        "In the Theaetetus, Plato’s Socrates tests Protagoras’ measure doctrine by asking why anyone should defer to an expert if every judgment is true for its maker.",
      ],
    ],
    [
      3,
      [
        133,
        "Xenophon’s Memorabilia defends Socrates against the charge of corrupting the young by showing how he tried to improve his companions’ judgment.",
      ],
      [
        134,
        "In Memorabilia II.1 Xenophon stages a debate with Aristippus over whether self-control prepares a person for freedom or for the burdens of ruling.",
        true,
      ],
    ],
    [
      135,
      [
        136,
        "Sextus names his skeptical tradition for Pyrrho in Outlines I.7. Centuries separate the surviving accounts, so Sextus’ methods cannot simply be read back into Pyrrho’s life.",
      ],
      [
        112,
        "Montaigne draws on Sextus in the Apology for Raymond Sebond. Differences between animals and people give him reasons to question human confidence in the senses.",
      ],
    ],
  ),
  strands(
    "Reason and Revelation",
    [
      137,
      [
        27,
        "Al-Kindi begins from the unity of composite things. Avicenna asks whether their existence is necessary. Both arguments seek a first cause by examining what ordinary things lack.",
        true,
      ],
      [
        140,
        "Avicenna asks why a contingent thing exists at all. Ibn Arabi asks how the one divine reality appears in the particular forms of the world.",
        true,
      ],
    ],
    [
      6,
      [
        138,
        "Al-Farabi takes up Plato’s question about the philosopher as ruler. For him, a good ruler must also communicate truths to people who do not follow a demonstration.",
      ],
      [
        141,
        "Al-Farabi asks what end should unite a city. Ibn Khaldun asks which bonds actually keep a ruling group together as its circumstances change.",
        true,
      ],
    ],
    [
      142,
      [
        139,
        "Ibn Tufayl discusses Ibn Bajja in the prologue to Hayy ibn Yaqzan. His island story gives a new setting to the question of what a solitary thinker can attain.",
      ],
      [
        28,
        "Ibn Tufayl’s island philosopher reaches a kind of insight he struggles to put into words. Al-Ghazali describes a similar gap between knowing a definition of an experience and undergoing it.",
        true,
      ],
    ],
  ),
  strands(
    "Mind, Matter and Education",
    [
      33,
      [
        143,
        "In their 1643 correspondence Elisabeth asks Descartes how his distinction between thinking and extended substance leaves room for voluntary movement.",
      ],
      [
        145,
        "Elisabeth presses the problem of interaction. Conway changes the starting point by treating body and spirit as degrees of a single created nature.",
        true,
      ],
    ],
    [
      113,
      [
        144,
        "Bacon calls for instruments to help the senses. Cavendish’s discussion of magnification asks how we can tell when an instrument creates an appearance of its own.",
        true,
      ],
      [
        147,
        "Cavendish asks how much confidence to put in an instrument. Du Châtelet asks how an experiment might disqualify a proposed explanation.",
        true,
      ],
    ],
    [
      148,
      [
        146,
        "Masham emphasizes the education of women who teach children at home. Astell imagines a separate community in which women could study with one another.",
        true,
      ],
      [
        42,
        "Astell and Wollstonecraft both question judgments about women’s intellectual capacities made under unequal conditions of education. Their proposals for schooling differ.",
        true,
      ],
    ],
  ),
  strands(
    "Freedom and Social Change",
    [
      40,
      [
        149,
        "Fichte takes Kant’s question about the conditions of experience and seeks a single starting point for both knowing and acting in the activity of the self.",
      ],
      [
        150,
        "Schelling’s early work adopts Fichte’s language of the self. His philosophy of nature then asks how nature itself could develop into a conscious subject.",
      ],
    ],
    [
      43,
      [
        151,
        "Feuerbach turns Hegel’s treatment of religion around. He asks what apparently divine predicates reveal about the human beings who attribute them to God.",
      ],
      [
        152,
        "Stirner argues that Feuerbach’s appeal to humanity still places a sacred ideal above the particular person who is supposed to embody it.",
      ],
    ],
    [
      153,
      [
        45,
        "Engels brought his observations of English industry to a collaboration with Marx. Together they described how factories and markets reshape class relations in the Communist Manifesto.",
      ],
      [
        154,
        "Luxemburg draws on Marx’s analysis of accumulation to challenge the hope that trade unions and parliamentary reforms alone can overcome capitalist ownership.",
      ],
    ],
  ),
  strands(
    "Names and Nature",
    [
      157,
      [
        63,
        "The Zhuangzi casts Hui Shi as a debating partner. On the bridge over the Hao, he asks how Zhuangzi could know that the fish are happy.",
      ],
      [
        158,
        "The Zhuangzi plays with the boundaries of a standpoint. The White Horse Dialogue tests a different boundary by changing which horses can satisfy a request.",
        true,
      ],
    ],
    [
      62,
      [
        155,
        "Wang Bi reads the empty spaces in the Laozi’s wheel, vessel and room as clues to the role of nonbeing in making ordinary things useful.",
      ],
      [
        156,
        "Wang Bi gives nonbeing a fundamental role. Guo Xiang asks how what does not exist could possibly bring anything into existence.",
        true,
      ],
    ],
    [
      159,
      [
        160,
        "Zhou Dunyi traces the emergence of the world through activity and stillness. Zhang Zai describes how qi gathers and disperses to form and dissolve things.",
        true,
      ],
      [
        64,
        "Zhu Xi’s commentary on Zhang Zai’s Western Inscription asks how one shared principle can support different obligations to relatives and strangers.",
      ],
    ],
  ),
  strands(
    "Proof and Computation",
    [
      50,
      [
        163,
        "Gödel’s 1931 paper explicitly addresses the system of Russell and Whitehead’s Principia Mathematica. It shows how arithmetic can encode claims about proofs in such a system.",
      ],
      [
        164,
        "Gödel studies what a formal theory can prove. Tarski asks what resources a language needs to define truth for another language. Truth and provability pose different limits.",
        true,
      ],
    ],
    [
      49,
      [
        162,
        "Church takes up Frege’s distinction between sense and reference in A Formulation of the Logic of Sense and Denotation. He asks how to represent what a name conveys as well as what it names.",
      ],
      [
        161,
        "Church and Turing independently approached effective calculation. In an appendix to On Computable Numbers, Turing relates his machines to Church’s lambda-definability.",
      ],
    ],
    [
      51,
      [
        165,
        "Carnap recalls the Vienna Circle’s close reading of Wittgenstein’s Tractatus. The group took up its questions about which sentences have a meaningful logical form.",
      ],
      [
        166,
        "Quine’s Two Dogmas challenges the distinction between truths grounded in meaning and those grounded in fact, a distinction central to Carnap’s account of linguistic frameworks.",
      ],
    ],
  ),
  strands(
    "Power, Recognition and Critique",
    [
      114,
      [
        167,
        "Merleau-Ponty builds on Husserl’s phenomenology of the lifeworld, arguing that perception is rooted in an active, embodied perspective rather than pure consciousness.",
      ],
      [
        168,
        "Both draw on phenomenology to challenge a detached spectator model of the self. Merleau-Ponty starts from bodily perception; Levinas starts from the ethical demand of another person’s face.",
        true,
      ],
    ],
    [
      116,
      [
        169,
        "In Black Skin, White Masks, Fanon engages Sartre’s account of the gaze and anti-Semitism, showing how colonial racism traps the colonized subject in an imposed image.",
      ],
      [
        170,
        "Fanon examines how colonial institutions and clinics shape subjectivity. Foucault traces how hospitals, prisons and norms produce modern subjects.",
        true,
      ],
    ],
    [
      45,
      [
        171,
        "Adorno draws on Marx’s analysis of commodity fetishism to show how mass culture and instrumental reason turn even art and leisure into standardized products.",
      ],
      [
        172,
        "Habermas was Adorno’s assistant at Frankfurt. Where Adorno grew skeptical of Enlightenment reason, Habermas looks to everyday communicative agreement for a fairer ground of critique.",
      ],
    ],
  ),
  strands(
    "Cause, Custom and Liberty",
    [
      33,
      [
        173,
        "Malebranche takes up Descartes’s sharp distinction between mind and body, arguing that finite creatures have no causal power of their own and God alone moves both bodies and thoughts.",
      ],
      [
        174,
        "Malebranche asks how finite minds know eternal truths in God. Vico turns away from Cartesian geometry to argue that we understand history best because human beings made it.",
        true,
      ],
    ],
    [
      35,
      [
        175,
        "Montesquieu adapts Locke’s case for limited government into a comparative study of laws, arguing that separating legislative, executive and judicial powers guards liberty.",
      ],
      [
        176,
        "Both satirized French absolutism and admired English liberties. Montesquieu looked to institutional checks and local customs, while Voltaire championed religious toleration and sharp public critique.",
        true,
      ],
    ],
    [
      38,
      [
        177,
        "Reid responds directly to Hume’s skepticism by rejecting the assumption that we perceive only mental ideas rather than objects in the world.",
      ],
      [
        178,
        "Both appealed to inherited judgment against radical theory. Reid defended common-sense beliefs in perception and agency, while Burke defended gradual institutional wisdom against revolutionary redesign.",
        true,
      ],
    ],
  ),
  strands(
    "Meaning and Reference",
    [
      50,
      [
        182,
        "In On Referring, Strawson challenges Russell’s analysis of the present king of France. He distinguishes what a sentence means from what a speaker manages to refer to on a particular occasion.",
      ],
      [
        184,
        "Strawson asks whether a speaker has successfully picked someone out. Kripke asks how a name can keep picking out the same person when we imagine a different history.",
        true,
      ],
    ],
    [
      51,
      [
        180,
        "Wittgenstein’s language games and Austin’s speech acts both invite us to watch words at work. Austin singles out the conditions under which acts such as naming a ship succeed.",
        true,
      ],
      [
        181,
        "Austin distinguishes what speakers do in speaking from the effects they produce. Grice asks how listeners work out what a speaker leaves unsaid.",
        true,
      ],
    ],
    [
      164,
      [
        183,
        "In Truth and Meaning, Davidson adapts Tarski’s work on formal languages to a new task. Could a finite theory give the truth conditions of every sentence in a natural language?",
      ],
      [
        179,
        "Davidson asks what beliefs an interpreter must credit to a stranger. Moore starts with ordinary certainties he thinks his audience already shares, including the existence of their bodies.",
        true,
      ],
    ],
  ),
  strands(
    "Time, Mind and Possibility",
    [
      121,
      [
        185,
        "James describes a stream of thought and Bergson asks how notes persist in a melody. Both find that slicing experience into separate states loses something about its flow.",
        true,
      ],
      [
        186,
        "Bergson starts from the experience of duration. Whitehead makes becoming fundamental even to events that no human being experiences.",
        true,
      ],
    ],
    [
      43,
      [
        187,
        "In his Studies in the Hegelian Dialectic, McTaggart examines whether the movement between stages of Hegel’s logic can be understood as a process in time.",
      ],
      [
        188,
        "Broad studied under McTaggart and devoted two volumes to examining his philosophy. Where McTaggart argues against the reality of time, Broad explores what it would mean for new moments to come into existence.",
      ],
    ],
    [
      33,
      [
        189,
        "Ryle opens The Concept of Mind by attacking the picture he associates with Descartes. He argues that treating mind as a hidden companion to the body confuses logical categories.",
      ],
      [
        190,
        "Ryle describes intelligence through what someone is disposed to do. Lewis’s work on counterfactuals asks how to evaluate claims about what would happen in circumstances that never arise.",
        true,
      ],
    ],
  ),
  strands(
    "Moral Choice and Identity",
    [
      44,
      [
        191,
        "Sidgwick examines Mill’s attempt to move from each person’s desire for happiness to the general happiness. The Methods of Ethics asks what independent principle could justify that step.",
      ],
      [
        196,
        "In The Point of View of the Universe, Singer and Katarzyna de Lazari-Radek revisit Sidgwick’s case for giving equal weight to good wherever it occurs.",
      ],
    ],
    [
      40,
      [
        192,
        "Hare takes up Kant’s test of universal law. He asks what a speaker commits to in prescribing an action for anyone in relevantly similar circumstances.",
      ],
      [
        193,
        "Hare tests the consistency of a verdict across cases. Murdoch asks how love or prejudice shapes the description of a case before we reach a verdict.",
        true,
      ],
    ],
    [
      35,
      [
        195,
        "Parfit’s Reasons and Persons develops a psychological account of survival from Locke’s discussion of consciousness. A branching case tests what remains when two successors have equal claims.",
      ],
      [
        194,
        "Parfit asks which ties to a future self make survival matter. Williams asks which projects make a person want to have a future at all.",
        true,
      ],
    ],
  ),
  strands(
    "Justice and Opportunity",
    [
      55,
      [
        197,
        "Nozick’s Wilt Chamberlain example challenges patterned accounts of distribution, including Rawls’s difference principle. A series of voluntary payments can undo a pattern without anyone seizing another’s share.",
      ],
      [
        202,
        "Nozick asks whether a holding can be traced to a just acquisition. Mills asks how racial exclusion shaped who could acquire property and whose claims were enforced.",
        true,
      ],
    ],
    [
      95,
      [
        198,
        "Sen draws on Smith’s example of the linen shirt. What someone needs to appear in public without shame depends on the customs of the society in which they live.",
      ],
      [
        199,
        "Nussbaum develops Sen’s capability approach into a proposal for constitutional guarantees. She specifies central capabilities where Sen leaves more of the selection to public reasoning.",
      ],
    ],
    [
      53,
      [
        200,
        "Young’s Throwing Like a Girl takes up Beauvoir’s account of woman as Other. She examines how social expectations can restrict the space someone feels able to occupy.",
      ],
      [
        201,
        "Young asks how institutions reproduce oppression even without an individual oppressor. Fraser asks when institutional rules deny people the standing to participate as equals.",
        true,
      ],
    ],
  ),
  strands(
    "Culture and Critique",
    [
      171,
      [
        204,
        "Adorno and Horkheimer wrote Dialectic of Enlightenment together. Its chapter on the culture industry asks how commercially produced entertainment trains audiences to expect familiar formulas.",
      ],
      [
        205,
        "Marcuse joined the Institute for Social Research under Horkheimer. In One-Dimensional Man he brings its critique of industrial society into the home through the goods consumers learn to desire.",
      ],
    ],
    [
      45,
      [
        203,
        "Benjamin opens his essay on reproducible art by recalling Marx’s analysis of production. He turns to photography and film to ask how new methods of making art change its political possibilities.",
      ],
      [
        206,
        "Benjamin asks what a copy does to the authority of an original artwork. Derrida asks why an apparently unique signature must already be repeatable.",
        true,
      ],
    ],
    [
      48,
      [
        207,
        "In Nietzsche and Philosophy, Deleuze reads Nietzsche’s eternal return as a test of affirmation. He asks what it would mean to will the return of becoming itself.",
      ],
      [
        208,
        "Deleuze asks what a concept leaves out when it treats different things as instances of the same kind. Lyotard asks what happens when a dispute must be judged in the language of just one party.",
        true,
      ],
    ],
  ),
  strands(
    "Scripture and the Infinite",
    [
      15,
      [
        209,
        "Philo reads the stories of Genesis as accounts of the soul as well as the world. Origen draws on this Alexandrian tradition when he looks for spiritual instruction in difficult passages.",
      ],
      [
        210,
        "Gregory takes up Origen’s practice of reading a biblical journey as the education of a soul. In The Life of Moses, the ascent of Sinai becomes a model of growth in virtue.",
      ],
    ],
    [
      25,
      [
        211,
        "Proclus develops Plotinus’s account of how many things can depend on the One. His Elements of Theology traces a pattern of remaining, proceeding and returning at each level of reality.",
      ],
      [
        212,
        "The Divine Names draws on Proclus’s account of evil as a lack of good. Its Christian author asks how anything could be wholly evil if it depends on divine goodness for its existence.",
      ],
    ],
    [
      26,
      [
        213,
        "Augustine asks whether we love God for God’s own sake. Eckhart’s sermon on the temple merchants asks what we are trying to buy when we expect a return for our devotion.",
        true,
      ],
    ],
  ),
  strands(
    "Testimony and Definition",
    [
      84,
      [
        214,
        "Deuteronomy 4 asks witnesses at Horeb to teach their children what they saw. Saadia’s account of reliable reports asks how later generations can know what happened there.",
      ],
      [
        215,
        "Saadia examines the grounds for trusting a report. Halevi’s rabbi puts a particular report at the center of his case by recalling the exodus before discussing creation.",
        true,
      ],
    ],
    [
      27,
      [
        218,
        "Al-Razi challenges Avicenna’s account of essential definition. If you can already tell that a proposed definition includes every essential feature, what does the definition teach you?",
      ],
      [
        217,
        "Al-Razi doubts that definitions can reveal essences. Ibn Taymiyya also asks how a definition could be necessary for learning when people acquire concepts by seeing examples.",
        true,
      ],
    ],
    [
      216,
      [
        30,
        "In the Summa Theologiae I.50.2, Aquinas rejects the view he attributes to Avicebron, the Latin name for Ibn Gabirol. He argues that an angel can receive existence without being made of matter.",
      ],
    ],
  ),
  strands(
    "Faith, Judgment and Encounter",
    [
      35,
      [
        220,
        "Edwards adapts Locke’s language of simple ideas to religious experience. Hearing that honey is sweet differs from tasting it, just as hearing about holiness differs from sensing its beauty.",
      ],
      [
        219,
        "Edwards asks how to distinguish a genuine religious affection from excitement. Newman asks how a person judges that several individually uncertain signs warrant firm assent.",
        true,
      ],
    ],
    [
      221,
      [
        222,
        "Buber and Rosenzweig collaborated on a German translation of the Hebrew Bible. Their attention to repeated words and the rhythm of speech invited readers to hear a voice addressing them.",
      ],
      [
        168,
        "Rosenzweig describes revelation as an address that calls for an answer. Levinas acknowledges The Star of Redemption in the preface to Totality and Infinity as he asks how another person interrupts a closed system of thought.",
      ],
    ],
    [
      223,
      [
        193,
        "Murdoch draws on Weil’s account of attention in The Idea of Perfection. She asks how looking patiently at another person can loosen the hold of a flattering story about oneself.",
      ],
    ],
  ),
  strands(
    "Words, Evidence and the Self",
    [
      228,
      [
        70,
        "Bhartṛhari asks how a sequence of sounds yields a single understanding. Dignāga asks how hearing a word such as cow can rule out what the speaker does not mean.",
        true,
      ],
      [
        224,
        "In the Ślokavārttika, Kumārila attacks Dignāga’s account of word meaning through exclusion. How could we rule out non-cows unless we already understood what counts as a cow?",
      ],
      [
        225,
        "Kumārila asks what warrants trust in a cognition when no error has surfaced. Gaṅgeśa asks how we come to know that a particular cognition is accurate.",
        true,
      ],
    ],
    [
      73,
      [
        227,
        "Rāmānuja describes souls and the world as the body of Brahman. Madhva also defends the reality of individual souls but insists on a permanent distinction between God and every soul.",
        true,
      ],
    ],
    [
      66,
      [
        226,
        "Śāntideva brings the Buddhist teaching that no permanent self can be found into an argument about compassion. If pain has no fixed owner, why restrict relief to the pain we call ours?",
      ],
    ],
  ),
  strands(
    "Mind and Cultivation in China",
    [
      68,
      [
        229,
        "Zhiyi reads the verse on dependent arising in Nāgārjuna’s Fundamental Verses 24.18 as a guide to three truths. A thing is empty, provisionally named and understood through the middle way.",
      ],
      [
        230,
        "Zhiyi finds a whole world of possibilities in one moment of mind. Fazang starts with a building and asks how a single rafter can implicate the whole structure.",
        true,
      ],
    ],
    [
      160,
      [
        231,
        "Zhang Zai’s Western Inscription pictures strangers as siblings. Cheng Hao compares indifference to the numbness of a limb. Both ask how far a person’s concern can reach.",
        true,
      ],
      [
        232,
        "The Cheng brothers taught many of the same students. Cheng Hao’s image of a single body emphasizes humaneness, while Cheng Yi’s advice on study emphasizes discerning principle in particular affairs.",
        true,
      ],
    ],
    [
      64,
      [
        233,
        "At their meeting at Goose Lake in 1175, Lu and Zhu Xi disputed how students should begin. Lu worried that extensive study could distract a learner from recovering the moral heart-mind.",
      ],
      [
        65,
        "Later scholars paired Lu and Wang as teachers of the School of Mind. Both locate moral understanding in the heart-mind, though Wang gives special prominence to the unity of knowing and acting.",
      ],
    ],
  ),
  strands(
    "Awakening and Other Power",
    [
      234,
      [
        76,
        "Kūkai coordinates gesture, sound and visualization. Dōgen asks practitioners to sit. Both give bodily practice a role in expressing awakening here and now.",
        true,
      ],
      [
        238,
        "Dōgen speaks of practice and realization as one. Jinul distinguishes a sudden awakening from the gradual work of loosening old habits. Both leave a reason to keep practicing.",
        true,
      ],
    ],
    [
      235,
      [
        236,
        "In Philosophy as Metanoetics, Tanabe borrows Shinran’s language of Other Power to ask what can transform a thinker who has exhausted the resources of self-criticism.",
      ],
      [
        78,
        "Tanabe turns to repentance when reason reaches its limits. In his final essay on religion, Nishida explores how a self can open to what exceeds it through self-negation.",
        true,
      ],
    ],
    [
      48,
      [
        237,
        "In The Self-Overcoming of Nihilism, Nishitani studies Nietzsche’s attempt to affirm life after the collapse of inherited values. He asks how far this affirmation overcomes nihilism.",
      ],
    ],
  ),
  strands(
    "Lotus, Vow and Aesthetics",
    [
      229,
      [
        239,
        "Saichō traveled to China to study Zhiyi’s Tiantai teachings and established Japanese Tendai on Mount Hiei, bringing Zhiyi’s Lotus Sutra framework into Japanese Buddhism.",
      ],
      [
        240,
        "Hōnen trained for decades in the Tendai monastery founded by Saichō on Mount Hiei before departing from its comprehensive practices to advocate exclusive recitation of the nembutsu.",
      ],
      [
        235,
        "Shinran became Hōnen’s disciple in Kyoto and shared his exile in 1207. He radicalized Hōnen’s teaching of Other Power by treating even the trusting heart as Amida’s gift.",
      ],
    ],
    [
      234,
      [
        241,
        "In his polemical treatises, Nichiren sharply challenged Shingon esotericism founded by Kūkai, arguing that devotion to the Lotus Sutra should supersede esoteric rituals in protecting the realm.",
      ],
    ],
    [
      76,
      [
        242,
        "Dōgen treats seated meditation and daily monastic work as embodying awakening, while Zeami trains the actor’s body until performance achieves effortless grace. Both ground insight in disciplined bodily practice.",
        true,
      ],
      [
        247,
        "Zeami examines yūgen as subtle grace realized in disciplined Noh performance, while Kuki analyzes iki as an Edo urban aesthetic balancing allure, pride and resignation.",
        true,
      ],
    ],
  ),
  strands(
    "Way, Feeling and Modernity",
    [
      64,
      [
        243,
        "Itō Jinsai rejected Zhu Xi’s dualism of static principle and material force, returning to the Analects and Mencius to locate the Way in living humaneness and everyday relationships.",
      ],
      [
        244,
        "Ogyū Sorai praised Jinsai’s turn to ancient texts but criticized his account of the Way as natural, arguing instead that the ancient sage-kings instituted rites and language to bring social peace.",
      ],
      [
        245,
        "Motoori Norinaga adopted Ogyū Sorai’s philological rigor in reading ancient classics, yet turned it against Confucianism itself to recover mono no aware in Japanese literature.",
      ],
    ],
    [
      44,
      [
        246,
        "Fukuzawa Yukichi engaged Mill’s writings on liberty and representative government while adapting ideals of personal independence and civic equality to Meiji Japan.",
      ],
      [
        79,
        "Fukuzawa urges citizens to cultivate individual independence against feudal deference, whereas Watsuji argues that Western individualism overlooks the relational betweenness that makes human life possible.",
        true,
      ],
    ],
    [
      78,
      [
        248,
        "Miki studied under Nishida at Kyoto University and extended his inquiry into historical reality by bringing Kyoto School philosophy into dialogue with phenomenology and Marxism.",
      ],
      [
        236,
        "Both Nishida’s students wrestled with history and political crisis in wartime Japan: Miki turned to the creative imagination and humanism, while Tanabe later called for philosophical repentance.",
        true,
      ],
    ],
  ),
  strands(
    "Cosmos, Ritual and Creation",
    [
      25,
      [
        249,
        "Porphyry studied with Plotinus in Rome, organized and edited the Enneads, and wrote a biography that shaped how later readers understood Neoplatonism.",
      ],
      [
        250,
        "In On the Mysteries, Iamblichus directly answered Porphyry’s Letter to Anebo, rejecting the view that intellect alone suffices for union with the divine and defending sacred ritual.",
      ],
      [
        211,
        "Proclus built his systematic Neoplatonism on Iamblichus’s expanded hierarchy of intelligible principles and his defense of theurgy.",
      ],
    ],
    [
      7,
      [
        251,
        "In his commentaries on Aristotle’s Physics, Philoponus challenged both Aristotle’s account of projectile motion and his claim that the cosmos has existed from eternity.",
      ],
      [
        252,
        "Simplicius wrote sustained rebuttals against Philoponus in his commentaries on Aristotle, defending the eternity of the world and the harmony of Plato and Aristotle.",
      ],
    ],
    [
      212,
      [
        253,
        "Eriugena translated the corpus of Pseudo-Dionysius into Latin for the Carolingian court and wove its negative theology into the Periphyseon.",
      ],
    ],
  ),
  strands(
    "Motion, Infinity and Dignity",
    [
      31,
      [
        254,
        "Buridan took up the nominalist logic associated with Ockham at the University of Paris while developing his own accounts of supposition, impetus and rational choice.",
      ],
      [
        255,
        "Working in Buridan’s Parisian circle, Oresme extended medieval natural philosophy by graphing changing qualities and questioning whether sense perception can prove the Earth stands still.",
      ],
    ],
    [
      213,
      [
        256,
        "Nicholas of Cusa read and defended Meister Eckhart’s writings in his Apologia Doctae Ignorantiae, drawing on negative theology to develop the coincidence of opposites.",
      ],
    ],
    [
      25,
      [
        257,
        "Ficino translated Plotinus’s Enneads into Latin alongside Plato’s complete dialogues, bringing Neoplatonic metaphysics and contemplation into Renaissance Florence.",
      ],
      [
        258,
        "Pico joined Ficino’s Florentine circle and drew on his Platonism, while pushing further toward a synthesis of Greek, Hebrew and Arabic wisdom and emphasizing human self-fashioning.",
      ],
      [
        100,
        "Both Renaissance humanists defended human dignity and free moral choice while seeking to reconcile classical learning with Christian renewal.",
        true,
      ],
    ],
  ),
  strands(
    "Strategy and Statecraft in China",
    [
      60,
      [
        259,
        "Mozi asks whether attacking a neighbor can be right. Chapter 3 of The Art of War asks how to subdue one at the least cost. Both give reasons to spare a city, even when their judgments about conquest differ.",
        true,
      ],
      [
        260,
        "The Book of Lord Shang asks how to build an army by rewarding battlefield achievements. The Art of War asks when a commander can achieve more by keeping that army out of battle.",
        true,
      ],
    ],
    [
      62,
      [
        261,
        "The Laozi imagines people who barely notice their ruler. In Shen Buhai’s fragments, a ruler who holds back can learn more about what his ministers are doing.",
        true,
      ],
      [
        61,
        "Chapter 43 of the Han Feizi credits Shen Buhai with techniques for supervising officials. Han Fei argues that even a skilled ruler will struggle if ministers can pick among contradictory laws.",
      ],
    ],
  ),
  strands(
    "Liberty, Fear and Power",
    [
      44,
      [
        262,
        "In Two Concepts of Liberty, Berlin takes up Mill’s defense of individuality. He asks whether freedom from interference always produces the independent character Mill prized.",
      ],
      [
        264,
        "Pettit challenges the division Berlin drew between negative and positive liberty. Someone at the mercy of a kindly master can suffer domination without experiencing interference.",
      ],
    ],
    [
      112,
      [
        263,
        "In Putting Cruelty First, Shklar reads Montaigne’s accounts of torture and religious conflict to ask what changes when cruelty ranks as the worst human vice.",
      ],
      [
        54,
        "Shklar asks what it takes to speak without fear of punishment. Arendt asks what people can begin together once they have a public space in which to speak and act.",
        true,
      ],
    ],
  ),
  strands(
    "Personhood and Community",
    [
      33,
      [
        265,
        "Descartes sets aside inherited opinions to find a secure starting point. The Hatata asks how to judge rival religious teachings when each side claims divine authority.",
        true,
      ],
    ],
    [
      51,
      [
        266,
        "Wittgenstein asks how a word works in everyday use. Wiredu tests a philosophical use of English by asking how a speaker of Akan would express the same thought.",
        true,
      ],
      [
        267,
        "Gyekye challenges Wiredu’s account of the standing earned through participation in a community. In his view, even a newborn already possesses full moral personhood.",
      ],
    ],
    [
      3,
      [
        268,
        "Socrates asks Athenians to explain what they mean by virtue. Oruka asks individual Kenyan sages to defend judgments that an outsider might mistake for a communal consensus.",
        true,
      ],
      [
        269,
        "Oruka records disagreements in spoken interviews. Hountondji studies arguments in published texts. Both challenge the idea that a single voice can speak for a people.",
        true,
      ],
    ],
  ),
  strands(
    "Colonialism and Liberation",
    [
      42,
      [
        270,
        "Wollstonecraft asks how girls could demonstrate capacities they have been discouraged from developing. Sor Juana describes the education she pursued even when forbidden to open a book.",
        true,
      ],
      [
        274,
        "Sor Juana defends her right to interpret learned texts. Anzaldúa asks who gets to decide which languages a writer can use to be taken seriously.",
        true,
      ],
    ],
    [
      169,
      [
        271,
        "Fanon warns that independence can leave a colonial elite’s habits intact. Martí asks how a new republic can govern itself with formulas learned abroad.",
        true,
      ],
      [
        272,
        "Martí asks how a borrowed political model fits local conditions. Zea studies what Mexican reformers actually did with a borrowed philosophy.",
        true,
      ],
    ],
    [
      168,
      [
        273,
        "Dussel takes up Levinas’s account of the demand made by another person. In Philosophy of Liberation he asks how that demand sounds when it comes from people at the margins of a world economy.",
      ],
    ],
  ),
  strands(
    "The Conscious Mind",
    [
      33,
      [
        275,
        "Descartes asks what can be known with certainty from the first person. Nagel asks which features of that perspective escape a description available to everyone.",
        true,
      ],
      [
        278,
        "In Facing Up to the Problem of Consciousness, Chalmers uses Nagel’s question about what an experience is like to distinguish feeling from the functions a system performs.",
      ],
    ],
    [
      161,
      [
        276,
        "Putnam’s early functionalism adapts Turing’s model of a machine with internal states. A state such as pain might be identified by its relations to inputs, outputs and other states.",
      ],
      [
        279,
        "Putnam asks whether a machine’s organization could specify a mental state. Searle asks whether following even the right program would give symbols a meaning.",
        true,
      ],
    ],
    [
      189,
      [
        277,
        "Dennett studied with Ryle at Oxford. Ryle’s attack on the ghost in the machine finds an echo in Dennett’s question about who would watch a show inside the brain.",
      ],
    ],
  ),
  strands(
    "Care and Dependence",
    [
      40,
      [
        280,
        "Kant asks which rules anyone could follow. Gilligan asks what we miss when we listen only for rules in a child’s account of a moral decision.",
        true,
      ],
      [
        281,
        "Gilligan listens to how people reason about responsibilities. Noddings examines what must pass between two people for a caring relationship to exist.",
        true,
      ],
      [
        282,
        "Noddings looks for a response from the person receiving care. Tronto asks how institutions can hear such responses when they organize care on a large scale.",
        true,
      ],
    ],
    [
      53,
      [
        283,
        "In Sex and Gender in Simone de Beauvoir’s Second Sex, Butler asks how becoming a woman can involve both social constraints and an active process of interpretation.",
      ],
    ],
    [
      92,
      [
        284,
        "Cooper asks who can speak for Black women in debates over race. In From Margin to Center, hooks asks whose lives shaped the feminist movement’s account of women’s problems.",
        true,
      ],
    ],
  ),
  strands(
    "Freedom and Self-Rule in India",
    [
      286,
      [
        285,
        "In The Poet and the Charkha Gandhi answers Tagore’s worry about compulsory sameness. He defends a daily share of spinning as solidarity with people who lack paid work.",
      ],
      [
        74,
        "In his reply to Gandhi appended to Annihilation of Caste, Ambedkar questions whether an ideal of hereditary occupations can be separated from the realities of caste.",
      ],
    ],
    [
      72,
      [
        287,
        "Vivekananda draws on Śaṅkara’s nondual Vedānta in his Practical Vedanta lectures. He asks what recognizing the same self in others requires in everyday conduct.",
      ],
      [
        288,
        "Vivekananda asks how a person can realize a divinity already present. Aurobindo asks how a hidden consciousness could gradually express itself through the evolution of life.",
        true,
      ],
    ],
    [
      66,
      [
        289,
        "The Buddha’s advice to the Kālāmas asks listeners to examine the consequences of a teaching. Krishnamurti asks whether following any spiritual authority can bring insight.",
        true,
      ],
    ],
  ),
  strands(
    "The Unconscious",
    [
      48,
      [
        290,
        "Nietzsche asks what drives might lie behind a moral conviction. Freud asks what wishes might find expression in the details of a dream.",
        true,
      ],
      [
        291,
        "Jung challenges Freud’s emphasis on wish fulfillment. In General Aspects of Dream Psychology he considers how dreams might compensate for a one-sided conscious outlook.",
      ],
    ],
    [
      43,
      [
        292,
        "Lacan draws on the struggle for recognition in Hegel as interpreted by Alexandre Kojève. He asks how desire comes to depend on what another person desires.",
      ],
      [
        294,
        "Kristeva takes up Lacan’s account of entry into a world of language and law. Powers of Horror asks how a child first establishes a fragile bodily boundary.",
      ],
    ],
    [
      45,
      [
        293,
        "In Marx’s Concept of Man, Fromm interprets alienated labor as a loss of the power to recognize oneself in one’s own activity.",
      ],
    ],
  ),
  strands(
    "Knowledge and Luck",
    [
      50,
      [
        295,
        "Russell’s stopped clock gives the right time twice a day. Gettier constructs cases in which even a justified inference can lead to a true answer by luck.",
        true,
      ],
      [
        296,
        "In A Causal Theory of Knowing, Goldman responds to Gettier by asking whether the fact that makes a belief true played the right role in producing it.",
      ],
    ],
    [
      7,
      [
        297,
        "Aristotle asks what makes an action the expression of a virtue. Sosa asks what makes a true belief the achievement of an intellectual skill.",
        true,
      ],
      [
        299,
        "Sosa explains a kind of knowledge through competent performance. Williamson asks what happens if knowledge itself is a starting point for explanation.",
        true,
      ],
    ],
    [
      52,
      [
        298,
        "Du Bois describes seeing oneself through the eyes of a prejudiced society. Fricker asks how prejudice affects the credibility a listener grants a speaker.",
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
branch(
  6,
  58,
  59,
  "C625 131 717 176",
  "M300 70 Q393 70 393 179 V365 Q393 450 349 450",
  "Xunzi explicitly challenges Mencius on human nature. Is virtue a growth from what is already within us or the result of deliberate transformation?",
);
branch(
  7,
  66,
  68,
  "C527 219 490 238 355 238 C274 238 222 249",
  "M300 165 C300 182 10 140 10 342 Q10 450 51 450",
  "Nāgārjuna interprets the Buddha’s teaching of dependent arising as a challenge to any account of things as self-sufficient.",
);
branch(
  6,
  62,
  61,
  "C770 504 889 339",
  "M100 830 Q10 830 10 715 Q10 640 151 640",
  "Chapters 20 and 21 of the Han Feizi interpret passages of the Laozi. They show how teachings about the Way could be read as advice on government, though the authorship of the chapters is debated.",
);
branch(
  9,
  89,
  90,
  "C930 390 930 460",
  "M300 545 V591",
  "Both founded twentieth-century Reformed study centers, L’Abri and Ligonier, while differing over presuppositional versus classical apologetics.",
  true,
);
branch(
  42,
  260,
  61,
  "C1170 152 1170 253",
  "M200 260 Q394 260 394 376 V547 Q394 640 249 640",
  "Chapter 43 of the Han Feizi credits Shang Yang’s laws with making Qin strong. Han Fei warns that without a way to check ministers, that strength can serve their private ambitions.",
);
chapters.push(
  strands(
    "Justice & Power",
    [
      302,
      [
        12,
        "Nathan invites David to judge a story about a stolen lamb in 2 Samuel 12. In 1 Kings 3, Solomon devises a test of his own to learn which claimant would give up a child to save its life.",
        true,
      ],
    ],
    [
      8,
      [
        301,
        "Amos 5 asks what happens to the poor at the city gate. Hosea 6 asks how long a promise lasts. Both use those tests to question the value of sacrifice.",
        true,
      ],
    ],
    [
      300,
      [
        10,
        "When Jeremiah faces a death sentence, elders quote Micah’s warning about Jerusalem in Jeremiah 26:17–19. They recall that King Hezekiah listened to the warning and spared the prophet.",
      ],
      [
        303,
        "Huldah tells Josiah that his response to a scroll has been heard in 2 Kings 22. In Jeremiah 36, his son Jehoiakim cuts up Jeremiah’s scroll and burns it as it is read aloud.",
        true,
      ],
    ],
  ),
);
chapters.push({
  title: "Political Disagreements",
  positions: {
    308: [170, 150],
    307: [510, 150],
    310: [890, 150],
    309: [1230, 150],
    313: [170, 420],
    314: [510, 420],
    311: [890, 420],
    312: [1230, 420],
  },
  rows: [
    [308, 307],
    [310, 309],
    [313, 314],
    [311, 312],
  ],
  routes: {},
  links: [
    [
      308,
      307,
      "C300 115 380 115",
      "Paine denies that past generations can bind their successors. Kirk asks the living to give inherited practices the benefit of the doubt. Who owes an explanation when a custom comes under challenge?",
      true,
    ],
    [
      310,
      309,
      "C1020 115 1100 115",
      "At the Cambridge Union in 1965, Baldwin argued that unpaid Black labor helped build American prosperity. Buckley answered by pointing to recent gains. Can evidence of progress settle a question about who paid for the American Dream?",
    ],
    [
      313,
      314,
      "C300 385 380 385",
      "Responding to Strauss’s On Tyranny, Kojève argues that philosophers must test their ideas in the political world. Strauss worries that the pressure to win public agreement can distort the search for truth.",
    ],
    [
      311,
      312,
      "C1020 385 1100 385",
      "Sowell questions whether racial preferences help the students they target. Dworkin defends a university’s right to consider race in pursuit of a public purpose. What evidence would justify using that discretion?",
      true,
    ],
  ],
});
// Cross-map relationships stay accessible from profiles and the timelines.
export const bridges: [number, number, string, boolean?][] = [
  [
    178,
    308,
    "Paine wrote Rights of Man in reply to Burke’s Reflections on the Revolution in France. He challenges Burke’s account of the authority of the settlement of 1688.",
  ],
  [
    178,
    307,
    "Kirk opens The Conservative Mind with Burke and takes up his account of a partnership among the dead, the living and those yet to be born.",
  ],
  [
    52,
    310,
    "Du Bois describes seeing oneself through the eyes of others. Baldwin recalls discovering that the heroes of his childhood films would have treated him as an enemy.",
    true,
  ],
  [
    43,
    314,
    "In his Paris lectures on Hegel’s Phenomenology of Spirit, Kojève makes the struggle between master and slave central to his account of human history.",
  ],
  [
    55,
    312,
    "Rawls asks how institutions should distribute primary goods. Dworkin’s hypothetical auction asks what an equal share of resources would look like when people want different things.",
    true,
  ],
  [
    104,
    105,
    "Seneca asks how much of our time we give away. Epictetus asks which choices remain ours even when someone else commands our time.",
    true,
  ],
  [
    304,
    305,
    "Musonius’s teaching shaped the later Stoic Hierocles. Both turn household relationships into exercises in moral responsibility, from educating children to caring for extended family.",
  ],
  [
    239,
    234,
    "Saichō and Kūkai sailed on the same 804 embassy to Tang China and shaped Heian Buddhism, though they later parted ways over esoteric initiation and the supremacy of the Lotus Sutra.",
    true,
  ],
  [
    240,
    241,
    "In Risshō Ankokuron, Nichiren sharply criticized Hōnen’s Senchakushū for setting aside the Lotus Sutra in favor of exclusive recitation of the nembutsu.",
  ],
  [
    115,
    247,
    "Kuki studied with Heidegger in Marburg and Freiburg, engaging phenomenology in his analysis of iki while their conversations helped inspire Heidegger’s later dialogue on Japanese aesthetics.",
  ],
  [
    115,
    248,
    "Miki studied with Heidegger at Marburg in 1923–1924 and drew on his hermeneutics of facticity in developing philosophical anthropology.",
  ],
  [
    58,
    243,
    "Itō Jinsai treated the Mencius alongside the Analects as the clearest guide to moral cultivation, locating virtue in the growth of innate moral beginnings rather than abstract principle.",
  ],
  [
    245,
    247,
    "Norinaga’s mono no aware and Kuki’s iki both analyze how Japanese aesthetic sensibilities organize feeling without reducing it to abstract moral rules.",
    true,
  ],
  [
    224,
    71,
    "Dharmakīrti develops Dignāga’s account of exclusion in response to objections from Kumārila. He asks why distinct objects can prompt the same judgment when they serve the same purpose.",
  ],
  [
    71,
    225,
    "Dharmakīrti and Gaṅgeśa both test what makes smoke evidence for fire. Dharmakīrti looks to causal dependence, while Gaṅgeśa examines how a reasoner knows that the sign never strays from what it indicates.",
    true,
  ],
  [
    232,
    64,
    "Zhu Xi draws on Cheng Yi in his reconstruction of the missing discussion of investigating things in the Great Learning. Patient inquiry into particular cases prepares the way for wider understanding.",
  ],
  [
    75,
    238,
    "Jinul reports an awakening while reading the Platform Sutra attributed to Huineng. He later asks why someone who recognizes their own nature still needs to cultivate it.",
  ],
  [
    212,
    30,
    "Aquinas wrote a commentary on The Divine Names. He asks how names such as good can apply to both God and creatures without meaning exactly the same thing in each case.",
  ],
  [
    212,
    213,
    "Dionysius asks the reader to let go of familiar ways of naming God. Eckhart asks the listener to let go of the wish to possess God as a reward.",
    true,
  ],
  [
    221,
    168,
    "In his essay Martin Buber and the Theory of Knowledge, Levinas asks whether the reciprocity of I–Thou captures the responsibility I owe another person even if they never respond.",
  ],
  [
    94,
    219,
    "Pascal’s reflections on the heart and Newman’s account of practiced judgment both explore convictions that outrun a formal proof. Newman focuses on how particular pieces of evidence converge.",
    true,
  ],
  [
    49,
    184,
    "In Naming and Necessity, Kripke challenges the idea he associates with Frege and Russell that a description gives the meaning of an ordinary name.",
  ],
  [
    180,
    206,
    "Derrida returns to Austin’s treatment of words spoken on stage. He argues that the possibility of quotation belongs to everyday speech as well as theatrical performance.",
  ],
  [
    55,
    198,
    "In Equality of What?, Sen argues that Rawls’s index of primary goods can miss differences in what people are actually able to do with the same resources.",
  ],
  [
    55,
    202,
    "In Rawls on Race/Race in Rawls, Mills questions whether starting with a well-ordered society gives us the tools to confront the history of white supremacy.",
  ],
  [
    41,
    196,
    "Singer takes up Bentham’s question about an animal’s capacity for suffering and uses it to challenge the exclusion of animals from moral consideration.",
  ],
  [
    52,
    169,
    "Du Bois’s double consciousness and Fanon’s analysis of colonial alienation both examine what happens when a marginalized person is forced to see themselves through a dominant gaze.",
    true,
  ],
  [
    115,
    168,
    "Levinas studied with Heidegger at Freiburg, then argued that Western ontology’s focus on Being subordinated our responsibility to the concrete other person.",
  ],
  [
    48,
    170,
    "Foucault adapts Nietzsche’s genealogical method to show that institutions like the asylum and prison have contingent histories rather than inevitable rational progress.",
  ],
  [
    55,
    172,
    "In their 1995 exchange, Rawls and Habermas debate whether principles of justice should be tested by a hypothetical original position or by actual public discourse.",
    true,
  ],
  [
    116,
    167,
    "Once collaborators on Les Temps Modernes, Merleau-Ponty challenges Sartre’s sharp contrast between absolute freedom and inert things by emphasizing situated, habitual freedom.",
    true,
  ],
  [
    173,
    38,
    "Hume cites Malebranche’s critique of necessary connection in the Enquiry, adopting his doubts about perceiving causal power while dropping his appeal to divine agency.",
  ],
  [
    175,
    39,
    "Rousseau engages Montesquieu’s Spirit of the Laws in The Social Contract, agreeing that climate and custom shape institutions while insisting that legitimate authority rests on the general will.",
  ],
  [
    36,
    176,
    "Voltaire’s Candide lampoons the claim, associated with Leibniz, that this is the best of all possible worlds after the 1755 Lisbon earthquake.",
  ],
  [
    178,
    42,
    "Wollstonecraft wrote A Vindication of the Rights of Men in direct reply to Burke’s Reflections on the Revolution in France, challenging his defense of inherited rank and property.",
  ],
  [
    131,
    3,
    "In Plato’s Protagoras the two speakers argue over whether virtue can be taught. Protagoras points to the way an entire city trains children in justice, while Socrates asks why accomplished statesmen cannot pass their excellence to their sons.",
    true,
  ],
  [
    135,
    63,
    "Pyrrho’s followers and the Zhuangzi both question how securely we can rank things as good or bad. Compare their responses to uncertainty without assuming any contact between the traditions.",
    true,
  ],
  [
    7,
    137,
    "Al-Kindi’s On First Philosophy takes up Aristotle’s search for first causes. It also challenges the Aristotelian view that the world has always existed.",
  ],
  [
    138,
    142,
    "Al-Farabi describes cooperation in a virtuous city. Ibn Bajja asks what the pursuit of intellectual excellence looks like when the city falls short of that ideal.",
    true,
  ],
  [
    33,
    145,
    "Conway explicitly challenges Descartes in chapter IX of her Principles. She questions how a body defined by extension could acquire the capacity for life.",
  ],
  [
    144,
    145,
    "Cavendish and Conway both give matter a life of its own. Cavendish distinguishes kinds of matter within nature, while Conway describes creatures changing along a continuum of body and spirit.",
    true,
  ],
  [
    149,
    43,
    "Hegel’s 1801 Difference essay compares Fichte’s and Schelling’s systems, asking whether a philosophy that starts from the self can overcome the opposition between subject and object.",
  ],
  [
    152,
    45,
    "Marx and Engels devote the Saint Max section of The German Ideology to answering Stirner. They ask what a declaration of personal independence can change about material dependence.",
  ],
  [
    158,
    59,
    "The White Horse Dialogue exploits a difference between two requests. Xunzi’s chapter on rectifying names asks when clever distinctions make it harder for a community to communicate.",
    true,
  ],
  [
    164,
    165,
    "Carnap credits Tarski’s work on truth in the development of his own approach to semantics. It gave him a way to discuss how the expressions of a formal language relate to what they designate.",
  ],
  [132, 6, "In the Gorgias, Plato has Socrates press Gorgias to distinguish teaching someone from persuading them."],
  [
    3,
    134,
    "Ancient accounts count Aristippus among Socrates’ companions. Xenophon portrays him testing Socrates’ view that discipline is essential to freedom.",
  ],
  [
    24,
    134,
    "Would the best pleasure be an intense sensation or lasting freedom from disturbance? Later Cyrenaics and Epicureans disagree about the answer.",
    true,
  ],
  [
    138,
    27,
    "In his autobiography Avicenna credits a work by Al-Farabi with helping him understand the aim of Aristotle’s Metaphysics.",
  ],
  [
    35,
    148,
    "Masham and Locke exchanged letters about the conduct of life. Their writings on education both emphasize early habits, with Masham drawing attention to the education of mothers.",
  ],
  [
    36,
    147,
    "Du Châtelet takes up Leibniz’s principle of sufficient reason in the Foundations of Physics and asks what counts as an adequate explanation of a physical event.",
  ],
  [
    151,
    45,
    "In the Theses on Feuerbach, Marx argues that an account of human beings must include the practical activity through which they change their circumstances.",
  ],
  [
    159,
    64,
    "Zhu Xi wrote a commentary on Zhou Dunyi’s diagram and made its account of activity and stillness central to his teaching about principle.",
  ],
  [
    63,
    156,
    "The commentary transmitted under Guo Xiang’s name shaped the received text of the Zhuangzi and its account of freedom for creatures with different capacities.",
  ],
  [
    161,
    51,
    "Turing and Wittgenstein debated the consequences of contradictions during Wittgenstein’s 1939 lectures on the foundations of mathematics.",
    true,
  ],
  [60, 58, "Mencius rejects Mohist inclusive care when it seems to erase the special claims of parents and family."],
  [
    57,
    59,
    "Xunzi defends the Confucian emphasis on ritual while explaining its value as a means of transforming our desires.",
  ],
  [
    58,
    81,
    "The Korean Four–Seven debate takes up the four moral beginnings in the Mencius, including compassion and a sense of shame.",
  ],
  [
    63,
    75,
    "The Zhuangzi and Chan teaching both use unexpected reversals to unsettle fixed judgments. Their goals and religious settings differ.",
    true,
  ],
  [68, 80, "Wŏnhyo engages Madhyamaka arguments about emptiness in reconciling competing Buddhist interpretations."],
  [66, 76, "The Buddha’s awakening is a central reference point for Dōgen’s account of practice and realization."],
  [76, 78, "Dōgen and Nishida each challenge a sharp division between a perceiving subject and its world.", true],
  [
    7,
    57,
    "Aristotle and Confucius both ask how repeated practice can educate emotions. Their accounts of a good life arise in different social worlds.",
    true,
  ],
  [
    60,
    41,
    "Mozi and Bentham both test policies by their effects on people beyond the decision maker’s immediate circle.",
    true,
  ],
  [
    63,
    33,
    "Zhuangzi’s butterfly and Descartes’ dream both unsettle waking certainty. Descartes uses doubt to seek a secure foundation.",
    true,
  ],
  [
    69,
    37,
    "Vasubandhu and Berkeley both ask what the order of experience proves about external objects. They develop different accounts of the mind.",
    true,
  ],
  [
    71,
    38,
    "What makes one event a sign of another? Dharmakīrti looks for a necessary relation while Hume examines the habit of expectation.",
    true,
  ],
  [
    74,
    55,
    "Ambedkar examines how caste blocks social equality. Rawls asks what institutions we would choose without knowing our social rank.",
    true,
  ],
  [
    52,
    74,
    "Du Bois and Ambedkar examine how inherited social hierarchies can survive formal political equality. Race and caste have distinct histories.",
    true,
  ],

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
  [35, 36, "Leibniz’s New Essays replies to Locke chapter by chapter, arguing that the mind has native dispositions."],
  [38, 41, "Bentham credits reading Hume with helping him recognize the importance of utility for moral judgment."],
  [
    40,
    55,
    "Rawls draws on Kant’s idea of autonomy to explain how free and equal people could give themselves principles of justice.",
  ],
  [43, 53, "Beauvoir uses Hegel’s analysis of recognition to ask why women have so often been cast as the Other."],
  [44, 55, "Rawls develops justice as fairness as an alternative to the utilitarian tradition represented by Mill."],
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
  [
    84,
    15,
    "In On the Life of Moses, Philo presents Moses as the ideal philosopher-lawgiver whose Torah harmonizes with rational nature.",
  ],
  [
    84,
    29,
    "In the Guide of the Perplexed, Maimonides treats the law of Moses as aiming at both civic welfare and intellectual perfection.",
  ],
  [
    84,
    34,
    "In the Theological-Political Treatise, Spinoza reads Mosaic law as a historical political constitution and questions traditional authorship of the Pentateuch.",
  ],
  [
    7,
    85,
    "Boethius translated Aristotle’s Categories and On Interpretation into Latin and wrote commentaries that shaped the medieval logic curriculum.",
  ],
  [
    85,
    30,
    "Aquinas wrote commentaries on Boethius’s theological tractates and drew on his accounts of eternity and personhood in the Summa Theologiae.",
  ],
  [
    85,
    86,
    "In The Discarded Image and Mere Christianity, Lewis draws on Boethius’s Consolation of Philosophy to explain divine timelessness and human freedom.",
  ],
  [
    6,
    86,
    "Lewis draws on Plato’s imagery of shadow and reality throughout his essays and fiction, notably in The Abolition of Man and The Last Battle.",
  ],
  [
    30,
    86,
    "Both defend an objective natural law accessible to human reason, which Lewis calls the Tao in The Abolition of Man.",
    true,
  ],
  [
    26,
    87,
    "Tolkien’s legendarium echoes Augustine’s view of evil as a corruption of good rather than an independent creative power.",
    true,
  ],
  [
    56,
    86,
    "In a 1948 Oxford Socratic Club debate, Anscombe challenged Lewis’s argument against naturalism in Miracles, prompting him to revise his case for reason.",
  ],
  [
    30,
    88,
    "In Saint Thomas Aquinas, Chesterton championed Aquinas’s common-sense realism and gratitude for concrete existence.",
  ],
  [
    88,
    87,
    "In On Fairy-Stories, Tolkien cites Chesterton’s idea of seeing the familiar as strange to explain how fantasy recovers wonder at ordinary things.",
  ],
  [
    38,
    90,
    "Sproul engaged Hume’s skepticism about causality and miracles, defending the principle of causality as indispensable to both science and theology.",
  ],
  [
    26,
    90,
    "Sproul grounded his Reformed account of grace and divine sovereignty in Augustine’s debates with Pelagius.",
  ],
  [
    93,
    30,
    "In the Summa Theologiae (I, q. 2, a. 1), Aquinas critiques Anselm’s ontological argument, arguing that God’s existence is not self-evident to human minds.",
  ],
  [
    93,
    33,
    "Descartes’s Fifth Meditation revives an ontological argument from the concept of a supremely perfect being, echoing Anselm’s Proslogion.",
    true,
  ],
  [
    33,
    94,
    "Pascal met Descartes in 1647 and criticized Cartesian rationalism in the Pensées, contrasting the geometric spirit with the intuitive spirit of finesse.",
  ],
  [
    95,
    45,
    "Marx engaged The Wealth of Nations closely in his economic manuscripts and Capital, reworking Smith’s analysis of labor, value and the division of labor.",
  ],
  [
    7,
    97,
    "Rand credited Aristotle’s law of identity and philosophical realism as the chief foundation of Objectivism.",
  ],
  [
    48,
    97,
    "Early Rand drew inspiration from Nietzsche’s celebration of heroic individuality before rejecting his irrationalism in favor of objective reason.",
  ],
  [
    98,
    30,
    "Colleagues at the University of Paris, Bonaventure and Aquinas debated how far Aristotelian philosophy should shape Christian theology and whether reason can prove the world had a beginning.",
    true,
  ],
  [
    30,
    99,
    "Duns Scotus challenges Aquinas’s doctrine of the analogy of being, arguing that concepts like being must apply univocally if theological reasoning is to stay valid.",
  ],
  [
    93,
    101,
    "In Fides Quaerens Intellectum, Barth reads Anselm’s Proslogion not as neutral natural theology but as faith seeking understanding from within prayer.",
  ],
  [
    46,
    101,
    "Barth’s Epistle to the Romans draws on Kierkegaard’s infinite qualitative distinction between eternity and time to resist equating God with human culture.",
  ],
  [102, 26, "In the Confessions, Augustine credits Cicero’s Hortensius with kindling his lifelong passion for wisdom."],
  [
    28,
    108,
    "Averroes wrote The Incoherence of the Incoherence directly answering Al-Ghazali’s critique of the philosophers.",
  ],
  [
    108,
    30,
    "Aquinas engaged Averroes’s commentaries on Aristotle throughout the Summa Theologiae, adopting his insights while disputing the unity of the intellect.",
  ],
  [
    112,
    33,
    "Montaigne’s revival of Pyrrhonian skepticism in the Essays helped provoke Descartes’s search for an unshakable foundation in the Meditations.",
  ],
  [
    112,
    94,
    "Pascal wrestled closely with Montaigne’s skepticism throughout the Pensées, admiring his honesty about human weakness while rejecting his detachment.",
  ],
  [
    113,
    35,
    "Locke’s empiricism drew on Bacon’s call for careful observation and experiment as the path to reliable knowledge.",
  ],
  [
    115,
    54,
    "Arendt studied with Heidegger at Marburg and remained in lifelong philosophical dialogue with his account of worldliness and thought.",
  ],
  [
    116,
    53,
    "Lifelong intellectual partners, Sartre and Beauvoir developed French existentialism together while Beauvoir pressed the role of concrete social situation.",
  ],
  [
    96,
    118,
    "In Truth and Method, Gadamer engaged and revised Schleiermacher’s hermeneutics, shifting focus from psychological reconstruction to historical dialogue.",
  ],
  [
    121,
    52,
    "Du Bois studied with William James at Harvard and credited James’s pragmatism with shaping his approach to experience and social inquiry.",
  ],
  [
    7,
    125,
    "MacIntyre’s After Virtue revives Aristotle’s account of virtue, teleology and character against modern emotivism.",
  ],
  [
    249,
    85,
    "Boethius translated and wrote two commentaries on Porphyry’s Isagoge, transmitting its three questions about genera and species into the medieval debate over universals.",
  ],
  [
    211,
    251,
    "In Against Proclus on the Eternity of the World, Philoponus systematically dismantled Proclus’s eighteen arguments for an everlasting cosmos.",
  ],
  [
    210,
    253,
    "Eriugena translated Gregory of Nyssa’s On the Making of Man into Latin and adopted Gregory’s vision of humanity as a microcosm uniting spiritual and bodily creation.",
  ],
  [
    251,
    254,
    "Philoponus’s concept of an impressed force moving projectiles traveled through Islamic and Latin medieval physics to inform Buridan’s impetus theory.",
  ],
  [
    253,
    256,
    "Nicholas of Cusa owned and annotated Eriugena’s Periphyseon, echoing its dialectic of divine transcendence and immanence in On Learned Ignorance.",
  ],
  [
    267,
    57,
    "Gyekye asks how far a community can claim the loyalty of its members. Confucius considers how a child can respectfully challenge a parent’s conduct in Analects 4.18.",
    true,
  ],
  [
    269,
    272,
    "Hountondji asks who can contest a supposedly collective African philosophy. Zea asks why an argument made in Latin America should have to prove its originality to count as philosophy.",
    true,
  ],
  [
    273,
    169,
    "Dussel asks what the conquest of the Americas meant to the conquered. Fanon examines what it takes to undo the colonial division between settlers and subjects.",
    true,
  ],
  [
    274,
    284,
    "Anzaldúa switches languages to make readers experience a border. In Choosing the Margin as a Space of Radical Openness, hooks asks what can be seen from the edge of a dominant culture.",
    true,
  ],
  [
    161,
    279,
    "In Minds, Brains, and Programs, Searle challenges the inference from success in a Turing-style conversation to understanding the language being used.",
  ],
  [
    278,
    277,
    "In Facing Backwards on the Problem of Consciousness, Dennett challenges Chalmers to explain what a theory would still owe us after accounting for every discrimination and report.",
  ],
  [
    282,
    199,
    "Tronto asks how societies allocate the work of care. Nussbaum asks what opportunities a just society must secure for people who need sustained assistance.",
    true,
  ],
  [
    284,
    122,
    "In Teaching to Transgress, hooks asks how students can share authority in a classroom. Dewey asks how a school can give children practice in democratic life.",
    true,
  ],
  [
    290,
    292,
    "Lacan’s call for a return to Freud gives special weight to the wordplay in dreams and slips. He treats these shifts in meaning as evidence of how the unconscious is structured.",
  ],
  [
    290,
    293,
    "In the appendix to Escape from Freedom, Fromm contrasts his account of character shaped by social conditions with Freud’s emphasis on instinctual drives.",
  ],
  [
    295,
    299,
    "Williamson opens Knowledge and Its Limits by considering the repeated failure of attempts to repair analyses of knowledge after Gettier’s counterexamples.",
  ],
  [
    268,
    298,
    "Oruka asks whose reasoning gets recorded as philosophy. Fricker asks what happens when an audience discounts someone’s words before considering their reasons.",
    true,
  ],
];
export const links: Chapter["links"] = [
  ...chapters.flatMap((c) => c.links),
  ...bridges.map(([a, b, note, d]): Chapter["links"][number] => [a, b, "", note, d]),
];
