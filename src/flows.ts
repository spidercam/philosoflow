// The sequence is thematic. Only the separately curated map edges assert influence.
type Flow = {
  title: string;
  theme: string;
  question: string;
  steps: [number, string, string][];
};
export const flows: Flow[] = [
  {
    title: "Metaphysics",
    theme: "Reality",
    question: "What stays the same when everything changes?",
    steps: [
      [
        2,
        "Order in change",
        "A river endures through the movement of its water. Change itself can sustain a pattern.",
      ],
      [
        5,
        "Being and becoming",
        "Parmenides presses the opposite difficulty. If something comes to be, must it come from what is not?",
      ],
      [
        6,
        "The Forms",
        "Plato gives stability a home in the Forms. Beautiful objects alter and decay, yet beauty itself remains an object of thought.",
      ],
      [
        7,
        "Form in things",
        "Aristotle brings form into the individual. An acorn can become an oak because of the kind of thing it already is.",
      ],
      [
        25,
        "The One",
        "Plotinus asks why there are many forms at all. He traces their unity to a source beyond even intellect.",
      ],
      [
        27,
        "Essence and existence",
        "Avicenna separates two questions. What is this thing? What accounts for its existing at all?",
      ],
      [
        30,
        "The act of existing",
        "Aquinas takes up Avicenna’s distinction. In created things, existence is something received. In God, essence and existence coincide.",
      ],
      [
        33,
        "Mind and matter",
        "Descartes distinguishes thinking from occupying space. A new puzzle follows. How can a thought move a body?",
      ],
      [
        34,
        "One substance",
        "Spinoza rejects the split between substances. Thought and extension are two ways of understanding one reality.",
      ],
      [
        36,
        "Many perspectives",
        "Leibniz takes the pluralist route. Countless simple substances each express the world from a different point of view.",
      ],
      [
        37,
        "A world of perception",
        "Berkeley asks what work material substance does once we have described perceivers and everything perceived.",
      ],
      [
        40,
        "Appearance and reality",
        "Kant asks how much of the world as we experience it reflects the structure of human cognition.",
      ],
      [
        43,
        "Reality as a process",
        "Hegel challenges a fixed boundary between thought and reality. In his account, contradictions within a way of thinking drive its development.",
      ],
      [
        50,
        "Logical atomism",
        "Russell takes analysis in another direction. Can complex facts be understood by finding their simplest constituents?",
      ],
    ],
  },
  {
    title: "Epistemology",
    theme: "Knowledge",
    question: "What makes a belief worth trusting?",
    steps: [
      [
        3,
        "Knowing our limits",
        "Socrates tests a confident definition against difficult examples. Recognizing ignorance can be the first gain of an inquiry.",
      ],
      [
        6,
        "Beyond true belief",
        "In the Meno a true belief can guide someone to the right destination. Plato asks what an explanation adds to a lucky judgment.",
      ],
      [
        7,
        "From observation to causes",
        "Experience gathers cases. Aristotle asks how we advance from knowing that something happens to understanding why.",
      ],
      [
        26,
        "Illumination",
        "How can a changing mind recognize an unchanging truth? Augustine turns inward and asks what role divine illumination plays.",
      ],
      [
        28,
        "The limits of certainty",
        "Al-Ghazali questions the reliability of the senses and even the reach of reason. His account of recovered confidence gives divine light a central role.",
      ],
      [
        33,
        "Methodical doubt",
        "Descartes deliberately suspends beliefs that might be false. The very act of doubting gives him a starting point.",
      ],
      [
        35,
        "The origins of ideas",
        "Locke begins with what experience supplies, including the mind’s awareness of its own activity. He challenges appeals to innate principles.",
      ],
      [
        36,
        "Innate dispositions",
        "Replying to Locke, Leibniz compares the mind to veined marble. Its internal structure favors some shapes before a sculptor begins.",
      ],
      [
        37,
        "The object of knowledge",
        "Berkeley asks how an idea could resemble something wholly outside experience. He identifies sensible objects with collections of ideas.",
      ],
      [
        38,
        "The problem of induction",
        "Hume asks what warrants projecting past regularities into the future. Appealing to past successes already assumes the principle at stake.",
      ],
      [
        40,
        "Conditions of experience",
        "Kant replies that the mind contributes rules, including causality, that let us experience an objective succession of events.",
      ],
      [
        52,
        "Double consciousness",
        "Du Bois brings the social position of the knower into focus. How does racial domination shape the ways people understand themselves?",
      ],
      [
        51,
        "Background certainties",
        "In On Certainty, Wittgenstein asks what must stand fast for doubt and investigation to make sense in the first place.",
      ],
    ],
  },
  {
    title: "Ethics",
    theme: "Morality",
    question: "What makes a life good or an action right?",
    steps: [
      [
        3,
        "Care of the soul",
        "Socrates asks whether doing wrong harms the wrongdoer more deeply than suffering it harms the victim.",
      ],
      [
        7,
        "Character through practice",
        "For Aristotle we become just by doing just things. Practical wisdom helps us see what a particular situation calls for.",
      ],
      [
        24,
        "Freedom from disturbance",
        "Epicurus tests desires by whether satisfying them brings lasting ease. A simple pleasure can be enough.",
      ],
      [
        20,
        "Virtue and fortune",
        "The Stoic answer is more demanding. For Zeno, losing health or wealth cannot by itself take away a good life.",
      ],
      [
        14,
        "Wisdom in everyday conduct",
        "Ben Sira brings moral judgment into ordinary exchanges. How should one speak about an absent friend or respond to a request for help?",
      ],
      [
        26,
        "Ordered love",
        "Augustine asks whether we love things in the right order. Even a genuine good can become destructive when treated as the highest good.",
      ],
      [
        30,
        "Practical reason",
        "Aquinas connects habits of character with natural law. Reason can discern goods that give human action direction.",
      ],
      [
        38,
        "Moral sentiment",
        "Hume asks what moves us to approve of generosity. Knowing the facts leaves a role for feeling and sympathy.",
      ],
      [
        40,
        "Duty and autonomy",
        "Kant tests the principle behind an act. Could I will that everyone make a false promise whenever doing so was convenient?",
      ],
      [
        41,
        "Counting consequences",
        "Bentham asks a different question. How much pleasure or suffering would the choice bring to each person affected?",
      ],
      [
        44,
        "Kinds of pleasure",
        "Mill revises the utilitarian calculation. Someone acquainted with two pleasures might prefer one for its quality even at a cost in comfort.",
      ],
      [
        46,
        "Choosing a life",
        "Kierkegaard explores what happens when an individual has to commit. A complete theory cannot make that choice on our behalf.",
      ],
      [
        48,
        "The history of values",
        "Nietzsche turns the inquiry back on moral ideals. Under what conditions did people come to praise self-denial?",
      ],
      [
        53,
        "Situated freedom",
        "Beauvoir argues that one’s freedom is bound up with the freedom of others. Oppression changes what people can actually choose.",
      ],
      [
        56,
        "Intention and virtue",
        "Anscombe urges a return to questions about action and character. What must we know about someone’s intention before judging the deed?",
      ],
    ],
  },
  {
    title: "Political & Social Philosophy",
    theme: "Justice",
    question: "Who should have power, and on what terms?",
    steps: [
      [
        8,
        "Justice at the city gate",
        "Amos measures public life by what happens to the poor where disputes are heard. Religious observance cannot excuse a corrupt court.",
      ],
      [
        6,
        "A just city",
        "Plato’s Republic asks whether a city can model a well-ordered soul. Its answer assigns authority to those trained to understand the good.",
      ],
      [
        7,
        "Citizens and constitutions",
        "Aristotle distinguishes governments serving a common good from those serving their rulers. His own account excludes many inhabitants from citizenship.",
      ],
      [
        29,
        "Law and human flourishing",
        "Maimonides asks how law can provide both the social peace needed for life together and conditions for intellectual growth.",
      ],
      [
        32,
        "Security through authority",
        "Hobbes begins with vulnerability. Even equals have reason to fear one another when no common power can enforce agreements.",
      ],
      [
        35,
        "Government on trust",
        "Locke gives political power limits. A government that attacks the rights it was entrusted to protect can lose its claim to obedience.",
      ],
      [
        39,
        "Collective self-rule",
        "Rousseau asks whether people could obey laws they make as equal participants. Private interests can pull them away from the common good.",
      ],
      [
        42,
        "Who counts as an equal?",
        "Wollstonecraft challenges Rousseau’s different educational ideals for boys and girls. How can women exercise civic judgment if they are trained for dependence?",
      ],
      [
        43,
        "Recognition",
        "Hegel locates freedom in relationships and institutions. A claim to independence depends on recognition by other people.",
      ],
      [
        44,
        "The harm principle",
        "Mill asks when society may compel an individual. Disapproval alone gives too little reason to interfere with a person’s choices.",
      ],
      [
        45,
        "Ownership and labor",
        "Marx asks what formal freedom means when one group owns the means of production and another must sell its labor.",
      ],
      [
        52,
        "The color line",
        "Du Bois examines how racial exclusion shapes political participation, education and the distribution of economic power.",
      ],
      [
        54,
        "A public world",
        "Arendt asks what disappears when people lose the space to speak and act together. Politics involves the capacity to start something new.",
      ],
      [
        53,
        "The production of otherness",
        "Beauvoir shows how social arrangements can present a hierarchy between the sexes as a fact of nature.",
      ],
      [
        55,
        "Fair institutions",
        "Rawls asks which basic institutions we would choose if we did not know our own talents, wealth or social standing.",
      ],
    ],
  },
  {
    title: "Logic",
    theme: "Reasoning",
    question: "What makes a conclusion follow?",
    steps: [
      [
        7,
        "The syllogism",
        "If every poet is a writer and every writer is a reader, every poet is a reader. Aristotle isolates the pattern that guarantees the inference.",
      ],
      [
        22,
        "Reasoning with statements",
        "Chrysippus works with whole propositions. If it is day, it is light. It is day. So it is light.",
      ],
      [
        27,
        "Time and necessity",
        "Avicenna asks how the force of an inference changes when a predicate holds sometimes, always or necessarily.",
      ],
      [
        31,
        "What terms stand for",
        "For Ockham, the term “human” can stand for individual people or, in a discussion of language, for the word itself. Confusing the two can spoil an argument.",
      ],
      [
        36,
        "A calculus of thought",
        "Leibniz imagines a symbolic language in which disputed conclusions might be checked by calculation.",
      ],
      [
        47,
        "An algebra of classes",
        "Boole develops an algebra for combinations of classes. Intersecting two classes now looks like multiplying symbols.",
      ],
      [
        49,
        "Quantifiers and relations",
        "Frege’s notation separates “everyone loves someone” from “someone is loved by everyone.” The order of the quantifiers matters.",
      ],
      [
        50,
        "The form beneath grammar",
        "Russell uses quantification to analyze descriptions. A sentence can appear to name an object while actually making a claim about existence and uniqueness.",
      ],
      [
        51,
        "Truth and language",
        "Early Wittgenstein represents complex statements through the truth possibilities of simpler ones. Later he questions whether one logical model captures every use of language.",
      ],
      [
        56,
        "Practical reasoning",
        "Anscombe returns to Aristotle’s question about reasoning toward action. What happens when a conclusion takes the form of doing something?",
      ],
    ],
  },
];
