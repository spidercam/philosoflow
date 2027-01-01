import { amazonTag } from "./amazon-meta.ts";
import type { Work } from "./branch-history.ts";

export { amazonDisclosure, amazonTag } from "./amazon-meta.ts";

const skipHost = /(?:^|\.)((?:bible\.)?usccb\.org|biblegateway\.com|normanmailer\.us|dwillard\.org|acton\.org)$/i;

// Search the published book or collection, not a chapter, sutta number, or Gutenberg filename.
const workQueries: Record<string, string> = {
  platonism: "Plato Republic",
  aristotelianism: "Aristotle Physics",
  neoplatonism: "Plotinus Enneads",
  "negative-theology": "Pseudo-Dionysius Complete Works",
  thomism: "Aquinas Summa Theologiae",
  "zeno-s-paradoxes": "Aristotle Physics",
  atomism: "Aristotle On Generation and Corruption",
  "process-thought": "Whitehead Process and Reality",
  dualism: "Descartes Meditations on First Philosophy",
  materialism: "Margaret Cavendish Observations upon Experimental Philosophy",
  monism: "Spinoza Ethics",
  embodiment: "Merleau-Ponty Phenomenology of Perception",
  "no-self": "Bhikkhu Bodhi Connected Discourses of the Buddha",
  madhyamaka: "Nagarjuna Fundamental Verses of the Middle Way",
  compassion: "Shantideva Way of the Bodhisattva",
  skepticism: "Sextus Empiricus Outlines of Scepticism",
  rationalism: "Descartes Meditations on First Philosophy",
  empiricism: "Locke Essay Concerning Human Understanding",
  causation: "Hume Enquiry Concerning Human Understanding",
  idealism: "Kant Critique of Pure Reason",
  perception: "Thomas Reid Inquiry into the Human Mind",
  "common-sense": "Thomas Reid Essays on the Intellectual Powers of Man",
  phenomenology: "Husserl Ideas Pertaining to a Pure Phenomenology",
  existentialism: "Sartre Being and Nothingness",
  hermeneutics: "Gadamer Truth and Method",
  fallibilism: "Peirce Collected Papers Fixation of Belief",
  pragmatism: "Peirce How to Make Our Ideas Clear",
  abduction: "Peirce Illustrations of the Logic of Science",
  "the-will-to-believe": "William James The Will to Believe",
  induction: "Hume Enquiry Concerning Human Understanding",
  falsification: "Popper Logic of Scientific Discovery",
  paradigms: "Kuhn Structure of Scientific Revolutions",
  "virtue-ethics": "Aristotle Nicomachean Ethics",
  epicureanism: "Epicurus Letter to Menoeceus",
  stoicism: "Epictetus Enchiridion",
  cynicism: "Diogenes Laertius Lives of Eminent Philosophers",
  "buddhist-ethics": "Bhikkhu Bodhi Numerical Discourses of the Buddha",
  confucianism: "Confucius Analects",
  "neo-confucianism": "Zhu Xi Great Learning commentary",
  "moral-attention": "Iris Murdoch Sovereignty of Good",
  "natural-law": "Aquinas Summa Theologiae",
  "kantian-ethics": "Kant Groundwork of the Metaphysics of Morals",
  utilitarianism: "John Stuart Mill Utilitarianism",
  "double-effect": "Philippa Foot Virtues and Vices",
  mohism: "Mozi Ian Johnston translation",
  cosmopolitanism: "Kant Perpetual Peace",
  "animal-ethics": "Peter Singer Animal Liberation",
  "social-contract": "Hobbes Leviathan",
  liberalism: "John Stuart Mill On Liberty",
  democracy: "Dewey Democracy and Education",
  deliberation: "Habermas Between Facts and Norms",
  republicanism: "Philip Pettit Republicanism",
  marxism: "Marx Capital Volume 1",
  "critical-theory": "Horkheimer Critical Theory Selected Essays",
  "recognition-theory": "Nancy Fraser Rethinking Recognition",
  feminism: "Wollstonecraft Vindication of the Rights of Woman",
  abolitionism: "Frederick Douglass Narrative",
  "anti-caste-thought": "Ambedkar Annihilation of Caste",
  fairness: "Rawls A Theory of Justice",
  libertarianism: "Nozick Anarchy State and Utopia",
  capabilities: "Amartya Sen Equality of What",
  syllogistic: "Aristotle Prior Analytics",
  "stoic-logic": "Diogenes Laertius Lives of Eminent Philosophers",
  "buddhist-logic": "Dignaga Pramanasamuccaya",
  "boolean-logic": "George Boole Laws of Thought",
  "predicate-logic": "Frege Begriffsschrift",
  "school-of-names": "Gongsun Longzi White Horse Dialogue",
  daoism: "Zhuangzi Complete Works",
  "sense-and-reference": "Frege Translations from the Philosophical Writings",
  logicism: "Frege Foundations of Arithmetic",
  "formal-proof": "Godel On Formally Undecidable Propositions",
  computability: "Turing On Computable Numbers",
  "model-theory": "Tarski Logic Semantics Metamathematics",
  "modal-logic": "Kripke Semantical Analysis of Modal Logic",
  counterfactuals: "David Lewis Counterfactuals",
  hegel: "Hegel Philosophy of Right",
};

const readingQueries: Record<number, string> = {
  1: "Simplicius Commentary on Aristotle Physics",
  2: "Heraclitus fragments",
  5: "Parmenides fragments",
  16: "Xenophon Symposium",
  22: "Cicero On Fate",
  26: "Augustine Confessions",
  27: "Avicenna The Healing",
  39: "Rousseau Social Contract",
  43: "Hegel Phenomenology of Spirit",
  46: "Kierkegaard Fear and Trembling",
  48: "Nietzsche On the Genealogy of Morality",
  51: "Wittgenstein Philosophical Investigations",
  52: "W. E. B. Du Bois Souls of Black Folk",
  53: "Simone de Beauvoir The Second Sex",
  54: "Hannah Arendt The Human Condition",
  58: "Mencius",
  59: "Xunzi",
  62: "Laozi Daodejing",
  104: "Seneca Moral Letters to Lucilius",
  106: "Marcus Aurelius Meditations",
  115: "Heidegger Being and Time",
  117: "Camus The Myth of Sisyphus",
  128: "Empedocles fragments",
  129: "Anaxagoras fragments",
  131: "Plato Theaetetus",
  135: "Pyrrho Eusebius Preparation for the Gospel",
  157: "Zhuangzi",
  261: "Han Feizi",
  95: "Adam Smith The Theory of Moral Sentiments",
  137: "Al-Kindi On First Philosophy",
  225: "Gangesa Tattvacintamani",
  230: "Fazang Treatise on the Five Teachings of Huayan",
  304: "Musonius Rufus lectures",
  323: "Albertus Magnus Physica",
  326: "Heinrich Cornelius Agrippa De occulta philosophia",
  305: "Hierocles Stobaeus Anthology",
  306: "Plutarch On Moral Virtue",
  0: "Aristotle Metaphysics",
  3: "Plato Apology",
};

const locator =
  /,\s+(?:on |the |chapter\b|chapters\b|book\b|part\b|lecture\b|lectures\b|section\b|sections\b|introduction\b|opening\b|preface\b|fragments?\b|discussion\b|diagram\b|first letter\b|questions?\b|corollary\b|prologue\b|concluding\b|closing\b|proposition\b|distinction\b|fascicle\b|case\b|principles\b|famine\b|Estranged\b|Men Without\b|How to Tame\b|An Alienated\b|Restatement\b|All Things\b|Of Cannibals\b|Recovery\b).*$/i;
const witness =
  /^(Plato|Aristotle|Cicero|Xenophon|Simplicius|Stobaeus|Heraclitus|Parmenides|Empedocles|Anaxagoras),\s+/i;

export function amazonUrl(query: string) {
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", query);
  return `${url.origin}${url.pathname}?${url.searchParams.toString()}&tag=${amazonTag}`;
}

export function amazonWorkUrl(work: Work | string) {
  const id = typeof work === "string" ? work : work[0];
  const query = workQueries[id];
  return query ? amazonUrl(query) : undefined;
}

function skipAmazon(title: string, url: string) {
  try {
    if (skipHost.test(new URL(url).hostname)) return true;
  } catch {
    return true;
  }
  return /\b(debate|interview)\b/i.test(title);
}

function cleanAuthor(author: string) {
  return author
    .replace(/\s*\(compiled by Arrian\)/i, "")
    .replace(/^Aristotle on (?:Zeno|the atomists)$/i, "Aristotle")
    .replace(/^Diogenes Laertius on the (?:Cynics|Stoics)$/i, "Diogenes Laertius")
    .replace(/^Attributed to /i, "")
    .replace(/ tradition$/i, "")
    .replace(/^Pāli Canon$/i, "")
    .trim();
}

function cleanTitle(title: string, author: string) {
  let work = title.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  if (work.toLowerCase().startsWith(`${author.toLowerCase()},`)) work = work.slice(author.length + 1).trim();
  work = work.replace(witness, "");
  work = work.replace(locator, "");
  work = work
    .replace(/\s+§.*$/, "")
    .replace(/\s+[IVXLC]+(?:\.\d+)+(?:[–-][\d.]+)?$/i, "")
    .replace(/\s+[IVXLC]+(?:\.\d+)?(?:[–-][\dIVXLC.]+)?(?:\s+and\s+[IVXLC]+(?:\.\d+)?)?$/i, "")
    .replace(/\s+\d+[A-Za-z]?\d*(?:\.\d+)*(?:[–-]\d+[A-Za-z]?\d*)?$/i, "")
    .replace(/\s+\d+[A-Z](?:[–-]\d+[A-Z])?$/i, "")
    .replace(/,\s+\d{1,2}\s+\w+(?:\s+\d{4})?$/i, "")
    .replace(/\s+fragments?\b.*$/i, " fragments")
    .replace(/,+\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return work;
}

export function amazonReadingUrl(id: number, title: string, author: string, url: string) {
  if (readingQueries[id]) return amazonUrl(readingQueries[id]);
  if (skipAmazon(title, url)) return undefined;
  const who = cleanAuthor(author);
  const work = cleanTitle(title, who);
  const query = work && work.toLowerCase() !== who.toLowerCase() ? `${who} ${work}` : who || work;
  return query ? amazonUrl(query) : undefined;
}

export function amazonBookUrl(book: { key: string; name: string; detail: string; url: string; ids: number[] }) {
  if (book.key.startsWith("work:")) return amazonWorkUrl(book.key.slice(5));
  const id = Number(book.key.slice("reading:".length));
  const author = book.detail.startsWith("Reading for ")
    ? book.detail.slice("Reading for ".length)
    : book.detail.split(" · ")[0] || book.name;
  return amazonReadingUrl(id, book.name, author, book.url);
}
