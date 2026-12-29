// A step's bridge also supplies the comparison for the adjacent pair.
export const trails = [
  {
    id: "care",
    question: "Where does my responsibility end?",
    steps: ["no-self", "compassion", "mohism"],
    bridges: [
      "If I care about a future self who will change, Śāntideva asks why difference alone should keep another person’s pain from moving me.",
      "Śāntideva uses the parts of a body to widen our concern. Mozi tests the limits of concern by asking us to judge an invasion as we would a theft.",
    ],
    reflect: "You can help a neighbour or a distant stranger in greater need. Which details should matter?",
  },
  {
    id: "access",
    question: "Who can take part in a public meeting?",
    steps: ["embodiment", "capabilities", "deliberation"],
    bridges: [
      "A staircase offers a route to one visitor and an obstacle to another. Compare the experience of a place with the opportunities it gives each person.",
      "Being able to enter the room is one condition for participation. What would it take for everyone there to challenge a proposal?",
    ],
    reflect: "Redesign one part of a meeting so that a person usually left out could change the outcome.",
  },
  {
    id: "names",
    question: "What can a name tell us?",
    steps: ["school-of-names", "predicate-logic", "formal-proof"],
    bridges: [
      "A white horse meets two descriptions. Predicate logic lets us ask separately whether one description implies the other and whether the converse holds.",
      "Once we express an argument in symbols we can check each step against a rule. What are the limits of this method when we turn to arithmetic?",
    ],
    reflect: "Write two descriptions that apply to you. Would either have to apply to everyone who meets the other?",
  },
  {
    id: "power",
    question: "What keeps a society from changing?",
    steps: ["idealism", "marxism", "critical-theory"],
    bridges: [
      "Hegel and Marx both look for tensions within an existing order. Hegel traces the development of freedom through institutions. Marx asks who controls production and who must sell their labour.",
      "Both traditions ask how domination persists. Marx examines the wage relation. Frankfurt School writers bring that critique into the cinema and ask how entertainment shapes desire.",
    ],
    reflect: "Think of a streaming service. Who owns it, who works for it, and how does it shape what you want?",
  },
  {
    id: "forms",
    question: "Where does a thing get its form?",
    steps: ["platonism", "aristotelianism", "thomism"],
    bridges: [
      "Both use form to explain what things are. Plato’s Forms can stand apart from individual things. Aristotle looks for the form of a living thing in its own organization.",
      "Aristotle and Aquinas both distinguish potential from actual. Aquinas presses a further question. What gives a thing with a definite nature its existence?",
    ],
    reflect: "You can describe a perfect tree that has never grown. What does your description leave out?",
  },
  {
    id: "evidence",
    question: "How far can evidence take us?",
    steps: ["empiricism", "induction", "falsification"],
    bridges: [
      "Both start from observation. Empiricism asks where ideas come from. Induction poses a further problem for Hume. Why expect an unobserved case to resemble the ones we know?",
      "Both put predictions to the test. Inductive reasoning can take many successes as support for a rule. Popper asks what single observation could refute it.",
    ],
    reflect: "Every sample so far has been safe. What would you test next, and what could that test establish?",
  },
  {
    id: "freedom",
    question: "How much do we need to live well?",
    steps: ["cynicism", "stoicism", "cosmopolitanism"],
    bridges: [
      "Cynics and Stoics both seek independence from fortune. Cynics challenge convention by living with little. Stoics ask how to exercise sound judgment even while holding public office.",
      "Stoic and cosmopolitan arguments both reach beyond local custom. The focus shifts from governing your own judgments to deciding what you owe a stranger.",
    ],
    reflect: "If you lost your citizenship tomorrow, which duties would you still have toward your neighbours?",
  },
  {
    id: "justice",
    question: "What makes an unequal society fair?",
    steps: ["social-contract", "fairness", "capabilities"],
    bridges: [
      "Contract theories test authority through agreement. Rawls changes the bargaining conditions. Would you accept the rules if you knew nothing of your future place in society?",
      "Both approaches ask how institutions affect people with fewer advantages. Rawls compares primary goods. Sen asks what different people can actually do with the same resources.",
    ],
    reflect:
      "Two people receive the same transport allowance. One needs an accessible taxi. How would you assess their opportunities?",
  },
  {
    id: "proof",
    question: "What makes a conclusion follow?",
    steps: ["syllogistic", "predicate-logic", "model-theory"],
    bridges: [
      "Both isolate the form of an argument. Syllogisms connect classes through shared terms. Predicate logic can also distinguish everyone loving someone from someone being loved by everyone.",
      "Both examine formal sentences. Predicate logic gives us quantifiers and relations. Model theory varies their interpretation to ask when true premises guarantee a true conclusion.",
    ],
    reflect:
      "Draw three people in a circle, each pointing to the next. Does everyone point to someone? Does anyone receive every arrow?",
  },
];

// These are thematic comparisons, independent of the routes through the diagram.
export const contrasts: [string, string, string][] = [
  [
    "process-thought",
    "no-self",
    "A melody changes from note to note. Process thinkers use that continuity to ask what an event is. Buddhist inquiry turns a similar question on the listener. What makes the person who hears the last note the same as the one who heard the first?",
  ],
  [
    "abolitionism",
    "republicanism",
    "Douglass tests the promise of liberty against the experience of enslavement. Republican accounts of domination help explain why even a slaveholder who rarely interferes still holds power over another person’s life.",
  ],
  [
    "confucianism",
    "mohism",
    "A parent can rescue one child. Should it matter which child belongs to the family? Confucian thinkers give special relationships a role in learning to care. Mohists ask what happens when partiality gives us permission to neglect outsiders.",
  ],
  [
    "rationalism",
    "empiricism",
    "Both ask what warrants belief. Descartes looks for truths that survive doubt about the senses. Locke asks how ideas arise through sensation and reflection.",
  ],
  [
    "dualism",
    "monism",
    "Both must explain what happens when you decide to lift your arm. Descartes distinguishes thinking mind from extended body. Spinoza treats thought and extension as attributes of one substance.",
  ],
  [
    "kantian-ethics",
    "utilitarianism",
    "Both demand impartial judgment. Imagine a lie that would spare a friend pain. Kant asks whether the principle behind it could be a universal law. A utilitarian weighs the effects on everyone involved.",
  ],
  [
    "virtue-ethics",
    "utilitarianism",
    "Both take human well-being seriously. A virtue ethicist asks what a generous person would notice and do. A utilitarian asks which use of the money would produce the greatest overall benefit.",
  ],
  [
    "stoicism",
    "epicureanism",
    "Both seek freedom from needless distress. Stoics hold virtue sufficient for a good life. Epicureans look to pleasure understood in terms of freedom from pain and disturbance.",
  ],
  [
    "fairness",
    "libertarianism",
    "Rawls and Nozick both defend individual liberty. Rawls asks how inequalities affect the least advantaged. Nozick asks whether people acquired and transferred holdings justly.",
  ],
  [
    "falsification",
    "paradigms",
    "Both examine what happens when a prediction fails. Popper stresses exposing theories to risky tests. Kuhn describes why researchers often work through anomalies within a familiar framework.",
  ],
  [
    "liberalism",
    "republicanism",
    "Both defend freedom. Is a tenant free if a landlord can evict them at will but never does? A view focused on interference may say yes. Republican freedom also rules out dependence on arbitrary power.",
  ],
  [
    "syllogistic",
    "stoic-logic",
    "Both ask when a conclusion must follow. Aristotle’s syllogisms connect terms such as human and mortal. Stoic arguments can connect whole claims through words such as if and or.",
  ],
  [
    "marxism",
    "liberalism",
    "Both ask what freedom means at work. A liberal account can emphasize the right to sign or refuse a contract. Marx asks how ownership shapes the alternatives available to a worker.",
  ],
];
