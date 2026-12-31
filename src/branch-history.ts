// Dates refer to these works or witnesses, not the beginnings of whole traditions.
// A number identifies a Project Gutenberg edition. Omit the URL for a library lookup.
export type Work = [branch: string, date: string, author: string, title: string, edition?: number | string];
type Thread = [question: string, ...works: Work[]];
const aristotle = "https://classics.mit.edu/Aristotle/";
const hume = "https://davidhume.org/texts/e/";
const texts = "https://ctext.org/";
const peirce = "https://www.peirce.org/writings/";
const sutra = "https://suttacentral.net/";

export const histories: Thread[] = [
  [
    "What makes something what it is?",
    ["platonism", "4th c. BCE", "Plato", "Republic", 1497],
    ["aristotelianism", "4th c. BCE", "Aristotle", "Physics II", aristotle + "physics.2.ii.html"],
    ["neoplatonism", "3rd c. CE", "Plotinus", "Enneads V.2", "https://classics.mit.edu/Plotinus/enneads.5.fifth.html"],
    ["negative-theology", "c. 500", "Pseudo-Dionysius", "Mystical Theology"],
    ["thomism", "13th c.", "Thomas Aquinas", "Summa Theologiae I, question 2", 17611],
  ],
  [
    "How can anything change?",
    ["zeno-s-paradoxes", "4th c. BCE", "Aristotle on Zeno", "Physics VI.9", aristotle + "physics.6.vi.html"],
    [
      "atomism",
      "4th c. BCE",
      "Aristotle on the atomists",
      "On Generation and Corruption I.8",
      aristotle + "gener_corr.1.i.html",
    ],
    ["process-thought", "1929", "Alfred North Whitehead", "Process and Reality"],
  ],
  [
    "What connects mind and body?",
    ["dualism", "1641", "René Descartes", "Meditations on First Philosophy", 70091],
    ["materialism", "1666", "Margaret Cavendish", "Observations upon Experimental Philosophy"],
    ["monism", "1677", "Baruch Spinoza", "Ethics", 3800],
    ["embodiment", "1945", "Maurice Merleau-Ponty", "Phenomenology of Perception"],
  ],
  [
    "Can anything stand on its own?",
    ["no-self", "Early Buddhism", "Pāli Canon", "Discourse on Not-Self (SN 22.59)", sutra + "sn22.59/en/sujato"],
    ["madhyamaka", "2nd–3rd c. CE", "Nāgārjuna", "Fundamental Verses on the Middle Way"],
    ["compassion", "8th c.", "Śāntideva", "The Way of the Bodhisattva"],
  ],
  [
    "What can we know with certainty?",
    [
      "skepticism",
      "c. 200 CE",
      "Sextus Empiricus",
      "Outlines of Pyrrhonism I (in Mary Mills Patrick’s Sextus Empiricus and Greek Scepticism)",
      17556,
    ],
    ["rationalism", "1641", "René Descartes", "Meditations on First Philosophy", 70091],
    ["empiricism", "1690", "John Locke", "An Essay Concerning Human Understanding, vol. 1", 10615],
    ["causation", "1748", "David Hume", "An Enquiry Concerning Human Understanding VII", hume + "7"],
    ["idealism", "1781 / 1787", "Immanuel Kant", "Critique of Pure Reason", 4280],
  ],
  [
    "How do we make sense of experience?",
    ["perception", "1764", "Thomas Reid", "An Inquiry into the Human Mind"],
    ["common-sense", "1785", "Thomas Reid", "Essays on the Intellectual Powers of Man"],
    ["phenomenology", "1913", "Edmund Husserl", "Ideas I"],
    ["existentialism", "1943", "Jean-Paul Sartre", "Being and Nothingness"],
    ["hermeneutics", "1960", "Hans-Georg Gadamer", "Truth and Method"],
  ],
  [
    "What makes a belief worth keeping?",
    ["fallibilism", "1877", "Charles Sanders Peirce", "The Fixation of Belief", peirce + "p107.html"],
    ["pragmatism", "1878", "Charles Sanders Peirce", "How to Make Our Ideas Clear", peirce + "p119.html"],
    [
      "abduction",
      "1878",
      "Charles Sanders Peirce",
      "Deduction, Induction, and Hypothesis",
      "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_13/August_1878/Illustrations_of_the_Logic_of_Science_VI",
    ],
    ["the-will-to-believe", "1896 (collection 1897)", "William James", "The Will to Believe", 26659],
  ],
  [
    "When should a theory change?",
    ["induction", "1748", "David Hume", "An Enquiry Concerning Human Understanding IV", hume + "4"],
    ["falsification", "1934–35 / 1959", "Karl Popper", "The Logic of Scientific Discovery"],
    ["paradigms", "1962", "Thomas Kuhn", "The Structure of Scientific Revolutions"],
  ],
  [
    "What does a good life require?",
    ["virtue-ethics", "4th c. BCE", "Aristotle", "Nicomachean Ethics II", aristotle + "nicomachaen.2.ii.html"],
    ["epicureanism", "c. 300 BCE", "Epicurus", "Letter to Menoeceus", "https://classics.mit.edu/Epicurus/menoec.html"],
    [
      "stoicism",
      "2nd c. CE",
      "Epictetus (compiled by Arrian)",
      "Enchiridion",
      "https://classics.mit.edu/Epictetus/epicench.html",
    ],
    ["cynicism", "3rd c. CE", "Diogenes Laertius on the Cynics", "Lives of Eminent Philosophers VI", 57342],
  ],
  [
    "How does practice shape what we notice?",
    ["buddhist-ethics", "Early Buddhism", "Pāli Canon", "Penetrative Discourse (AN 6.63)", sutra + "an6.63/en/sujato"],
    ["confucianism", "Early China", "Confucian tradition", "Analects", texts + "analects"],
    ["neo-confucianism", "12th c.", "Zhu Xi", "Commentary on the Great Learning"],
    ["moral-attention", "1970 collection", "Iris Murdoch", "The Sovereignty of Good"],
  ],
  [
    "What makes an action right?",
    ["natural-law", "13th c.", "Thomas Aquinas", "Summa Theologiae I–II, question 94", 17897],
    ["kantian-ethics", "1785", "Immanuel Kant", "Groundwork of the Metaphysics of Morals", 5682],
    ["utilitarianism", "1861", "John Stuart Mill", "Utilitarianism", 11224],
    ["double-effect", "1967", "Philippa Foot", "The Problem of Abortion and the Doctrine of the Double Effect"],
  ],
  [
    "Whose interests count?",
    ["mohism", "Early China", "Mohist tradition", "Mozi, Inclusive Care", texts + "mozi/universal-love-iii"],
    ["cosmopolitanism", "1795", "Immanuel Kant", "Perpetual Peace", 50922],
    ["animal-ethics", "1975", "Peter Singer", "Animal Liberation"],
  ],
  [
    "When is political power legitimate?",
    ["social-contract", "1651", "Thomas Hobbes", "Leviathan", 3207],
    ["liberalism", "1859", "John Stuart Mill", "On Liberty", 34901],
    ["democracy", "1916", "John Dewey", "Democracy and Education", 852],
    ["deliberation", "1992", "Jürgen Habermas", "Between Facts and Norms"],
    ["republicanism", "1997", "Philip Pettit", "Republicanism"],
  ],
  [
    "How do institutions reproduce inequality?",
    [
      "marxism",
      "1867",
      "Karl Marx",
      "Capital I, chapter 7",
      "https://www.marxists.org/archive/marx/works/1867-c1/ch07.htm",
    ],
    ["critical-theory", "1937", "Max Horkheimer", "Traditional and Critical Theory"],
    ["recognition-theory", "2000", "Nancy Fraser", "Rethinking Recognition"],
  ],
  [
    "Who gets to exercise equal rights?",
    ["feminism", "1792", "Mary Wollstonecraft", "A Vindication of the Rights of Woman", 3420],
    ["abolitionism", "1845", "Frederick Douglass", "Narrative of the Life of Frederick Douglass", 23],
    [
      "anti-caste-thought",
      "1936",
      "B. R. Ambedkar",
      "Annihilation of Caste",
      "https://ccnmtl.columbia.edu/projects/mmt/ambedkar/web/index.html",
    ],
  ],
  [
    "What should justice measure?",
    ["fairness", "1971", "John Rawls", "A Theory of Justice"],
    ["libertarianism", "1974", "Robert Nozick", "Anarchy, State, and Utopia"],
    ["capabilities", "1979 lecture", "Amartya Sen", "Equality of What?", "https://tannerlectures.org/documents/sen80/"],
  ],
  [
    "What makes an inference valid?",
    ["syllogistic", "4th c. BCE", "Aristotle", "Prior Analytics I", aristotle + "prior.1.i.html"],
    ["stoic-logic", "3rd c. CE", "Diogenes Laertius on the Stoics", "Lives of Eminent Philosophers VII", 57342],
    ["buddhist-logic", "5th–6th c. CE", "Dignāga", "Compendium of the Means of Knowledge"],
    ["boolean-logic", "1854", "George Boole", "An Investigation of the Laws of Thought", 15114],
    ["predicate-logic", "1879", "Gottlob Frege", "Begriffsschrift"],
  ],
  [
    "What does a name tell us?",
    [
      "school-of-names",
      "Early China",
      "Attributed to Gongsun Long",
      "White Horse Dialogue",
      texts + "gongsunlongzi/bai-ma-lun",
    ],
    [
      "daoism",
      "Early China",
      "Daoist tradition",
      "Zhuangzi, Discussion on Making All Things Equal",
      texts + "zhuangzi/adjustment-of-controversies",
    ],
    ["sense-and-reference", "1892", "Gottlob Frege", "On Sense and Reference"],
  ],
  [
    "How far can formal methods take us?",
    ["logicism", "1884", "Gottlob Frege", "The Foundations of Arithmetic"],
    ["formal-proof", "1931", "Kurt Gödel", "On Formally Undecidable Propositions"],
    [
      "computability",
      "1936–37",
      "Alan Turing",
      "On Computable Numbers, with an Application to the Entscheidungsproblem",
      "https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf",
    ],
    ["model-theory", "1944", "Alfred Tarski", "The Semantic Conception of Truth"],
  ],
  [
    "Which alternatives matter?",
    ["modal-logic", "1963", "Saul Kripke", "Semantical Analysis of Modal Logic I"],
    ["counterfactuals", "1973", "David Lewis", "Counterfactuals"],
  ],
];

export function workUrl([, , author, title, edition]: Work) {
  if (typeof edition === "number") return "https://www.gutenberg.org/ebooks/" + edition;
  return edition ?? "https://search.worldcat.org/search?q=" + encodeURIComponent(author + " " + title);
}

export const historyByBranch = new Map(
  histories.flatMap(([question, ...works]) => works.map((work) => [work[0], { question, works, work }] as const)),
);

// Paired positions are editorial reconstructions. They need not be direct replies.
type Debate = [first: string, second: string, question: string, firstCase: string, secondCase: string];
export const debates: Debate[] = [
  [
    "platonism",
    "aristotelianism",
    "Can a separate Form explain a living thing?",
    "If every tree changes, what stable standard lets us recognize an oak through those changes?",
    "A separate standard still leaves us asking what makes this acorn grow. Its own powers explain the change.",
  ],
  [
    "dualism",
    "monism",
    "Can a decision and a movement be one event?",
    "A thought has no length or breadth. What warrants treating it like the arm that moves?",
    "Describing one event in two ways avoids a puzzle. How could a thought transmit motion across a gap between substances?",
  ],
  [
    "rationalism",
    "empiricism",
    "Can experience account for necessity?",
    "Checking a thousand triangles leaves the next one untested. Proof reaches every case.",
    "Before a proof begins we need ideas to reason with. What warrants calling those ideas innate?",
  ],
  [
    "skepticism",
    "common-sense",
    "Must sight earn our trust?",
    "If sight sometimes misleads us, how can another look establish that sight is trustworthy?",
    "Even checking an argument requires trust in memory. Which faculty could we test without relying on any other?",
  ],
  [
    "falsification",
    "paradigms",
    "When should one failed prediction overturn a theory?",
    "If every failure can be explained away, what observation would ever count against the theory?",
    "A faulty instrument can produce a failure too. Why abandon a productive theory before investigating the equipment?",
  ],
  [
    "stoicism",
    "epicureanism",
    "Is virtue enough for happiness?",
    "If peace of mind depends on relief from pain, does an injury have the power to ruin a good life?",
    "If virtue alone suffices, why does learning to overcome fear matter so much to how we live?",
  ],
  [
    "confucianism",
    "mohism",
    "Should family come first?",
    "Learning to care begins with particular people. Would a parent who treated every child alike neglect a special duty?",
    "Each ruler claims a special duty to his own people. What protects the families across the border from that reasoning?",
  ],
  [
    "kantian-ethics",
    "utilitarianism",
    "May I lie to protect a friend?",
    "If I make exceptions whenever I expect a good result, what protects the listener’s right to decide?",
    "If a truthful answer foreseeably harms an innocent friend, why should fidelity to a rule outweigh that harm?",
  ],
  [
    "virtue-ethics",
    "utilitarianism",
    "What makes a gift generous?",
    "A donor can give a great deal merely to attract praise. Does a large benefit establish a generous character?",
    "A sincere gift can go to waste. What does a good motive offer those whom a better choice could have helped?",
  ],
  [
    "liberalism",
    "republicanism",
    "Is a benevolent landlord a threat to freedom?",
    "If the landlord never interferes, which of the tenant’s choices has actually been blocked?",
    "The tenant may keep quiet to avoid eviction. Can a choice be free when it depends on another person’s goodwill?",
  ],
  [
    "marxism",
    "liberalism",
    "How free is a wage agreement?",
    "A worker may have to accept whatever wage is offered to eat. What does a right to refuse secure in that case?",
    "Who should be allowed to block an agreement both parties prefer to their alternatives?",
  ],
  [
    "fairness",
    "libertarianism",
    "Can voluntary transfers create injustice?",
    "A pattern of voluntary deals can erode the opportunities of the least advantaged. Should institutions allow that outcome?",
    "If fans pay a player from holdings they acquired justly, whose rights did the player violate by accepting?",
  ],
  [
    "fairness",
    "capabilities",
    "Are equal resources a fair measure?",
    "A public measure of resources lets citizens compare shares without officials deciding which lives are valuable.",
    "Two people can receive the same bicycle while only one can ride it. How equal is their freedom to travel?",
  ],
  [
    "no-self",
    "process-thought",
    "What persists when every part changes?",
    "A sequence of memories can hang together without an unchanging owner. What would a permanent self add?",
    "A melody depends on the way one note carries into another. Does rejecting a fixed self explain that continuity?",
  ],
];

export function debatesFor(id: string) {
  return debates.flatMap(([a, b, question, left, right]) => {
    if (id !== a && id !== b) return [];
    return [
      { other: id === a ? b : a, question, position: id === a ? left : right, objection: id === a ? right : left },
    ];
  });
}
