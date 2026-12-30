export type Journey = { question: string; start: string; steps: [number, string][]; end: string };
export const journeys: Journey[] = [
  {
    question: "Do we choose freely?",
    start: "You knew your friend would decline an invitation. Did your certainty take away their choice?",
    steps: [
      [
        22,
        "Separate the push that starts a cylinder rolling from the shape that lets it roll. Could character play the same role in a decision?",
      ],
      [
        85,
        "Move from a friend’s prediction to perfect knowledge. Boethius imagines all time present to an eternal observer. Does watching someone act make them act?",
      ],
      [
        34,
        "Now include character itself in the chain of causes. Spinoza asks what freedom understanding those causes could give us.",
      ],
    ],
    end: "If you could explain every cause of your decision, would it feel more like your own?",
  },
  {
    question: "What makes a life meaningful?",
    start: "You finish a project that took half your life. Tomorrow it passes to a stranger.",
    steps: [
      [
        13,
        "Qohelet confronts the possibility that a fool might inherit everything. Consider the difference between enjoying an activity and owning its results.",
      ],
      [7, "Aristotle locates flourishing in sustained activity. What did the years of work allow you to become?"],
      [
        87,
        "Tolkien suggests that imaginative work can renew attention. Try looking at a familiar object as if you had just encountered it in a story.",
      ],
    ],
    end: "Which work would you still do if your name were erased from it?",
  },
  {
    question: "Can we know anything for certain?",
    start: "A dream feels perfectly ordinary until you wake up.",
    steps: [
      [
        63,
        "Zhuangzi imagines a butterfly dreaming a human life. What makes one perspective the standard for the other?",
      ],
      [33, "Descartes extends the doubt even to calculation. Try to doubt that you are thinking right now."],
      [
        38,
        "Hume asks what licenses the leap from familiar patterns to future events. Try to defend that leap without appealing to past success.",
      ],
    ],
    end: "Which of your everyday beliefs needs certainty, and which can live with trust?",
  },
  {
    question: "What is the self?",
    start: "Imagine meeting yourself at the age of five. What exactly would you share?",
    steps: [
      [
        66,
        "Look for something permanent among bodily sensations, feelings and thoughts. Can you keep any of them exactly as they are?",
      ],
      [27, "Avicenna removes sensory contact in a thought experiment. Would you still be aware of existing?"],
      [
        35,
        "Locke moves a prince’s consciousness into a cobbler’s body. Decide whose promises the person who wakes up should keep.",
      ],
    ],
    end: "Would losing a memory release you from a promise?",
  },
  {
    question: "Why should we be good?",
    start: "A stranger needs help. Nobody else is watching.",
    steps: [
      [
        58,
        "Mencius starts with the alarm you might feel seeing a child near a well. Ask whether this first response already contains a moral beginning.",
      ],
      [
        59,
        "Xunzi asks how training transforms desire. Imagine that helping requires patience long after the alarm fades.",
      ],
      [
        40,
        "Kant asks whether the rule you act on could hold for everyone. Consider a world in which nobody helps a stranger.",
      ],
    ],
    end: "If kindness became effortless, would it become more admirable or less?",
  },
  {
    question: "Is suffering avoidable?",
    start: "A pleasant afternoon is spoiled by the thought that it will end.",
    steps: [
      [66, "Notice the difference between a passing sensation and the demand that it last. Where does distress begin?"],
      [
        24,
        "Epicurus distinguishes necessary wants from desires that keep growing. Think of a pleasure that becomes harder to satisfy each time.",
      ],
      [
        74,
        "Ambedkar turns Buddhist practice toward social change. Ask what an account of individual desire leaves out when exclusion is enforced by others.",
      ],
    ],
    end: "When should you change your expectations, and when should you change the conditions?",
  },
  {
    question: "What makes a government legitimate?",
    start: "A city offers safety in return for obedience. Decide what you would need to know before agreeing.",
    steps: [
      [32, "Hobbes imagines strangers without a common power. What could make it safe to keep an agreement first?"],
      [
        39,
        "Rousseau asks how citizens might obey laws they give themselves. Who gets to count as an author of the law?",
      ],
      [
        91,
        "Douglass shows how withholding literacy can sustain power. What would consent mean if people could not read the terms?",
      ],
      [
        92,
        "Cooper asks whose voices are missing from accounts of progress. Reconsider the city from the position of someone excluded from its schools.",
      ],
    ],
    end: "Could a government lose legitimacy even while keeping its promise of safety?",
  },
  {
    question: "Who gets to speak for a tradition?",
    start: "An outsider summarizes your community’s beliefs in a single paragraph. What disappears in that summary?",
    steps: [
      [
        270,
        "Sor Juana defends a woman’s right to study philosophy and theology inside a convent. Ask what authority she claims when she appeals to everyday observation in the kitchen.",
      ],
      [
        268,
        "Oruka interviews individual sages rather than recording only shared proverbs. Notice what changes when a tradition is shown arguing with itself.",
      ],
      [
        269,
        "Hountondji critiques the idea of a single unanimous worldview. Ask how treating a culture as uniform silences dissenters.",
      ],
      [
        274,
        "Anzaldúa writes across languages from the borderlands. Consider what can be thought at the meeting point of two worlds that neither side sees alone.",
      ],
    ],
    end: "When you inherit a tradition, what makes your criticism of it belong to that tradition too?",
  },
  {
    question: "How should we face anger and loss?",
    start: "Someone insults you in public, and the resentment stays with you all evening.",
    steps: [
      [
        104,
        "Seneca treats anger as a brief madness that reason never needs. Ask whether pausing before replying would change what you want to do.",
      ],
      [
        306,
        "Plutarch disagrees: trained anger can support courage when reason sets its bounds. Decide whether eliminating passion removes something useful.",
      ],
      [
        105,
        "Epictetus separates the event from your judgment about it. Notice which part of the evening is still inside your control.",
      ],
      [
        106,
        "Marcus Aurelius reminds himself each morning that he will meet difficult people who share the same human nature. Ask what cooperation requires when you cannot choose your neighbors.",
      ],
    ],
    end: "Is it wiser to uproot anger completely or to train it to serve justice?",
  },
  {
    question: "How do feeling and principle work together?",
    start:
      "You feel a rush of sympathy and a surge of frustration in the same conversation. Do they come from the same place?",
    steps: [
      [
        58,
        "Mencius identifies four moral beginnings—compassion, shame, deference and discernment—that sprout spontaneously in human life.",
      ],
      [
        81,
        "Yi Hwang separates the four moral beginnings from the seven ordinary emotions so moral principle keeps a clear lead over impulse.",
      ],
      [
        82,
        "Yi I responds that principle never acts apart from material energy; the four beginnings are simply the seven emotions when properly balanced.",
      ],
      [
        83,
        "Jeong Yakyong shifts focus from cosmic metaphysics to concrete choices. Ask how daily practice turns an inclination into a habit.",
      ],
    ],
    end: "When a moral principle feels cold, is the remedy better arguments or better habits of feeling?",
  },
];
