// A reading of a particular argument, not a classification of an entire school.
// Each step introduces named currents. The branch itself is always the anchor.
export const banks = {
  Synthesis: ["Contributions", "Consequences"],
  Analysis: ["The problem", "Distinctions & tests"],
  Dialectic: ["Sources of tension", "Responses"],
  Critique: ["Under scrutiny", "Further tests"],
  Divergence: ["Shared questions", "Different answers"],
};

export type Development = {
  kind: keyof typeof banks;
  relations: Record<string, string>;
  steps: [title: string, text: string, ...currents: string[]][];
  changes: { Inherited: string; Challenged: string; Introduced: string };
};

export const developments: Record<string, Development> = {
  idealism: {
    kind: "Dialectic",
    relations: {
      Rationalism: "Thesis",
      Empiricism: "Antithesis",
      Enlightenment: "Adds freedom",
      Marxism: "Reframes",
      Existentialism: "Challenges",
    },
    steps: [
      [
        "Thesis",
        "Reason can grasp necessary truths. If a cause must produce its effect, can reason alone tell us why?",
        "Rationalism",
      ],
      [
        "Antithesis",
        "Hume asks us to watch two billiard balls collide. We see one move after the other. Where do we see that the second had to move?",
        "Empiricism",
      ],
      [
        "Synthesis",
        "Kant gives each side a role. Sensation supplies the events. The mind uses concepts such as causality to experience them in an objective order.",
      ],
      [
        "A new tension",
        "If every event has a cause, how can I freely choose an action? Kant’s successors inherit the Enlightenment demand for self-government.",
        "Enlightenment",
      ],
      [
        "Two responses",
        "Marx turns to the conditions under which people work. Kierkegaard asks what any system can tell an individual facing a choice. Where would you look for freedom?",
        "Marxism",
        "Existentialism",
      ],
    ],
    changes: {
      Inherited: "The search for necessity and Hume’s demand to examine experience.",
      Challenged: "The assumption that the mind simply receives an already ordered world.",
      Introduced: "Kant asks what the mind must contribute for experience to be possible.",
    },
  },
  marxism: {
    kind: "Dialectic",
    relations: {
      "German Idealism": "Reworks",
      "French Socialism": "Draws on",
      "British Political Economy": "Critiques",
      Leninism: "Extends",
      "Critical Theory": "Reframes",
    },
    steps: [
      [
        "Thesis",
        "A weaver agrees to sell a day’s capacity to work for a wage. Suppose the owner pays its full value. The exchange looks fair.",
        "British Political Economy",
      ],
      [
        "Antithesis",
        "Inside the mill, workers make cloth together. The owner controls the cloth and can keep the surplus. How can an equal exchange produce this unequal result?",
        "German Idealism",
      ],
      [
        "The distinction",
        "Marx distinguishes labour power from the labour performed. The weaver can create the value of the wage before the working day ends and keep producing value afterward.",
      ],
      [
        "An open conflict",
        "Cooperative ownership offers another possibility. Marx and Engels ask how workers could organize to change who controls production.",
        "French Socialism",
      ],
      [
        "Where does power lie?",
        "Lenin asks how workers can organize politically. Critical theorists ask how commercial culture shapes what workers imagine possible.",
        "Leninism",
        "Critical Theory",
      ],
    ],
    changes: {
      Inherited: "Political economy’s inquiry into value and Hegel’s attention to internal conflict.",
      Challenged: "The idea that a fair wage settles the question of exploitation.",
      Introduced: "An explanation of surplus value grounded in the difference between labour and labour power.",
    },
  },
  "zeno-s-paradoxes": {
    kind: "Dialectic",
    relations: {
      Motion: "Thesis",
      Division: "Antithesis",
      Infinity: "Raises a puzzle",
      "Deductive validity": "Tests",
      Aristotelianism: "Replies",
    },
    steps: [
      [
        "Thesis",
        "Achilles runs faster than the tortoise. Give it a small lead and you still expect him to pass it.",
        "Motion",
      ],
      [
        "Antithesis",
        "Zeno makes Achilles reach each place the tortoise has just left. Each time, there is another gap to close.",
        "Division",
      ],
      [
        "The impasse",
        "The list of gaps has no last member. Does the race therefore have no meeting point?",
        "Infinity",
      ],
      [
        "The hidden premise",
        "To infer that Achilles never catches up, we need a reason why infinitely many intervals must take infinitely much time.",
        "Deductive validity",
      ],
      [
        "Aristotle’s reply",
        "Divide the time alongside the distance. A finite stretch of either can always be divided again. What becomes of the inference?",
        "Aristotelianism",
      ],
    ],
    changes: {
      Inherited: "The everyday expectation that a faster runner can overtake a slower one.",
      Challenged: "Our confidence that describing each part of a motion explains the whole.",
      Introduced: "A test of how infinite divisibility fits into a finite race.",
    },
  },
  thomism: {
    kind: "Synthesis",
    relations: {
      Aristotelianism: "Draws on",
      Avicenna: "Adapts",
      Creation: "Integrates",
      "Natural Law": "Extends",
      Analogy: "Raises a question",
    },
    steps: [
      [
        "A possibility",
        "An acorn can become an oak. Aristotle gives Aquinas a way to distinguish what a thing can be from what it already is.",
        "Aristotelianism",
      ],
      [
        "A deeper question",
        "You can describe a phoenix without knowing whether one exists. Avicenna helps separate what a thing is from whether it must exist.",
        "Avicenna",
      ],
      [
        "The synthesis",
        "Aquinas treats existence as what makes a finite essence actual. Even a world without a first moment could depend on a creator for its existence.",
        "Creation",
      ],
      [
        "Two consequences",
        "What can our powers tell us about human goods? And when we call a person and the creator good, how much meaning do they share?",
        "Natural Law",
        "Analogy",
      ],
    ],
    changes: {
      Inherited: "Aristotle’s account of actuality and Avicenna’s account of possibility.",
      Challenged: "The equation of creation with a first event in time.",
      Introduced: "An account of creation as continuing dependence for existence.",
    },
  },
  neoplatonism: {
    kind: "Synthesis",
    relations: {
      Platonism: "Inherits",
      Unity: "Integrates",
      Contemplation: "Connects",
      "Negative theology": "Explores limits",
      Augustine: "Adapts",
    },
    steps: [
      [
        "Order",
        "Plato’s Forms help explain why many beautiful things are intelligible as beautiful. But the Forms themselves are many.",
        "Platonism",
      ],
      [
        "Unity",
        "Even a crowd must hang together to count as one crowd. Plotinus asks what gives any collection its unity.",
        "Unity",
      ],
      [
        "The synthesis",
        "Plotinus traces intelligible order to the One. In contemplation the soul can retrace that dependence toward its source.",
        "Contemplation",
      ],
      [
        "The limit of words",
        "How can language describe a source beyond every category? Augustine takes up the inward search in a Christian account of God.",
        "Negative theology",
        "Augustine",
      ],
    ],
    changes: {
      Inherited: "Plato’s search for intelligible order.",
      Challenged: "The sufficiency of many Forms as a final explanation of unity.",
      Introduced: "An account of how things proceed from the One and turn back toward it.",
    },
  },
  "neo-confucianism": {
    kind: "Synthesis",
    relations: {
      Confucianism: "Inherits",
      Investigation: "Integrates",
      "Self-interest": "Challenges",
      "Knowledge and action": "Revises",
      "Virtue Ethics": "Compare",
    },
    steps: [
      [
        "An ordinary duty",
        "A parent calls for help. A student can quote a passage about family duty. What would show that the lesson has taken root?",
        "Confucianism",
      ],
      [
        "Study",
        "For Zhu Xi, investigating the pattern in a relationship helps the student see what this parent needs today.",
        "Investigation",
      ],
      [
        "Cultivation",
        "The student wants to keep reading. Zhu Xi joins study to the work of recognizing when personal convenience clouds judgment.",
        "Self-interest",
      ],
      [
        "A disagreement",
        "Wang Yangming presses further. If the student never acts, in what sense did they know the good?",
        "Knowledge and action",
      ],
      [
        "A comparison",
        "Aristotle also asks how repeated action shapes character. Would practice change what the student notices next time?",
        "Virtue Ethics",
      ],
    ],
    changes: {
      Inherited: "Confucian attention to everyday relationships.",
      Challenged: "The adequacy of reciting a duty while ignoring a need.",
      Introduced: "Zhu Xi links investigation of principle to the cultivation of character.",
    },
  },
  "sense-and-reference": {
    kind: "Analysis",
    relations: {
      Identity: "Poses a puzzle",
      Reference: "Identifies",
      Sense: "Distinguishes",
      "Belief reports": "Tests",
      "Predicate Logic": "Formalizes",
    },
    steps: [
      [
        "A discovery",
        "The morning star is the morning star. The morning star is the evening star. Why did only the second claim take astronomical work to establish?",
        "Identity",
      ],
      [
        "Reference",
        "Aim a telescope at each in turn. Both expressions pick out Venus, so naming the object alone leaves the puzzle intact.",
        "Reference",
      ],
      [
        "Sense",
        "One expression presents Venus at dawn, the other at dusk. Frege calls this way of presenting the object its sense.",
        "Sense",
      ],
      [
        "A test",
        "An observer knows the morning star is visible. Can you report that they know the evening star is visible? What does writing a = b leave out?",
        "Belief reports",
        "Predicate Logic",
      ],
    ],
    changes: {
      Inherited: "The question of what makes an identity statement true.",
      Challenged: "The idea that a name’s contribution is exhausted by its bearer.",
      Introduced: "A distinction between the object and the way a name presents it.",
    },
  },
  "the-will-to-believe": {
    kind: "Analysis",
    relations: {
      "Live options": "Tests possibility",
      "Forced choice": "Tests delay",
      Stakes: "Tests importance",
      Pragmatism: "Explores effects",
      Skepticism: "Challenges",
    },
    steps: [
      [
        "Is it live?",
        "Someone offers you a place on a long expedition. Could you genuinely imagine trusting this crew and going with them?",
        "Live options",
      ],
      [
        "Is it forced?",
        "The ship leaves tonight. If you wait for proof that the crew will trust you in return, you stay behind.",
        "Forced choice",
      ],
      [
        "Is it momentous?",
        "Suppose this is your only chance. James asks what you may decide when the stakes are high and evidence cannot settle a live, unavoidable choice.",
        "Stakes",
      ],
      [
        "Two risks",
        "Trust might help create the cooperation you hope for. Which risk matters more here, being mistaken or losing a chance to discover the truth?",
        "Pragmatism",
        "Skepticism",
      ],
    ],
    changes: {
      Inherited: "The demand to take evidence seriously.",
      Challenged: "The assumption that waiting for evidence always leaves our options open.",
      Introduced: "A test for choices that are live, forced and momentous.",
    },
  },
  "double-effect": {
    kind: "Analysis",
    relations: {
      "Natural Law": "Draws on",
      Intention: "Examines",
      Means: "Distinguishes",
      Proportionality: "Weighs",
      Utilitarianism: "Compare",
    },
    steps: [
      [
        "Two effects",
        "Aquinas considers self-defence. A single act may protect a life and kill an attacker. How should we assess the second effect?",
        "Natural Law",
      ],
      [
        "The aim",
        "Now imagine diverting a trolley. You want to save five people and foresee that one person on the side track will die.",
        "Intention",
      ],
      [
        "The means",
        "Suppose the person jumps clear. The five are still safe. That suggests the death played no necessary part in your plan.",
        "Means",
      ],
      [
        "The remaining test",
        "How serious must the danger be to justify the risk? Would the same numbers justify a plan that required someone’s death?",
        "Proportionality",
        "Utilitarianism",
      ],
    ],
    changes: {
      Inherited: "Aquinas’s discussion of self-defence.",
      Challenged: "The assumption that identical outcomes settle two cases alike.",
      Introduced: "A test separating intended means from foreseeable side effects.",
    },
  },
  causation: {
    kind: "Critique",
    relations: {
      Empiricism: "Draws on",
      Sequence: "Questions",
      Habit: "Reframes",
      Induction: "Challenges",
      Counterfactuals: "Compare",
    },
    steps: [
      [
        "The claim",
        "A billiard ball strikes another and makes it move. Hume asks which part of the scene shows us the force of that word “makes”.",
        "Empiricism",
      ],
      [
        "The objection",
        "We hear a click and then see motion. Mere sequence would give the click as good a claim to be the cause as the impact.",
        "Sequence",
      ],
      [
        "A shift in focus",
        "Watch a hundred collisions. The next shot looks much like the first, but now you anticipate the result. Repetition has changed the observer.",
        "Habit",
      ],
      [
        "Two tests",
        "What justifies extending that expectation to tomorrow? And would the second ball have moved if the first had missed?",
        "Induction",
        "Counterfactuals",
      ],
    ],
    changes: {
      Inherited: "The search for the experience behind an idea.",
      Challenged: "The claim that we can observe necessity in a single collision.",
      Introduced: "An explanation of causal expectation through habit.",
    },
  },
  falsification: {
    kind: "Critique",
    relations: {
      Induction: "Challenges",
      Deduction: "Uses",
      Testing: "Reframes",
      Fallibilism: "Supports",
      Paradigms: "Questions",
    },
    steps: [
      [
        "The claim",
        "Every swan we have seen is white. How many sightings would establish that every swan everywhere is white?",
        "Induction",
      ],
      [
        "The asymmetry",
        "One well-identified black swan contradicts the universal claim. A thousand white ones still leave the next swan’s colour open.",
        "Deduction",
      ],
      [
        "A new standard",
        "Popper asks what observation would count against a theory. Specify that risk before looking for evidence.",
        "Testing",
      ],
      [
        "A complication",
        "A dark bird appears in the distance. Should we revise the theory, check the light or question the identification? Kuhn asks how scientists actually handle anomalies.",
        "Fallibilism",
        "Paradigms",
      ],
    ],
    changes: {
      Inherited: "The problem of justifying universal claims from particular cases.",
      Challenged: "Counting favourable observations as a sufficient test of science.",
      Introduced: "Falsifiability as a criterion for scientific theories.",
    },
  },
  "social-contract": {
    kind: "Divergence",
    relations: {
      Equality: "Starts from",
      Consent: "Asks who agrees",
      Security: "Hobbes",
      Liberalism: "Locke",
      "General will": "Rousseau",
      Fairness: "Rawls",
    },
    steps: [
      [
        "A shared problem",
        "If no one is born entitled to rule, what could give a government authority over you? Consider what people could agree to.",
        "Equality",
        "Consent",
      ],
      [
        "Hobbes",
        "A promise to disarm is dangerous if your neighbour stays armed. A common power able to enforce agreements can make peace possible.",
        "Security",
      ],
      [
        "Locke",
        "What if the ruler becomes the threat? People entrust government with protecting rights and can resist a breach of that trust.",
        "Liberalism",
      ],
      [
        "Rousseau",
        "Can obedience be a form of freedom? Citizens can collectively author laws directed toward their common interest.",
        "General will",
      ],
      [
        "Rawls",
        "Now hide your future wealth and rank. Which principles would you choose for society’s institutions? The agreement has become a test of fairness.",
        "Fairness",
      ],
    ],
    changes: {
      Inherited: "The need to justify political authority among equals.",
      Challenged: "The idea that birth alone gives someone a right to govern.",
      Introduced: "Different tests of political order through imagined agreement.",
    },
  },
  "critical-theory": {
    kind: "Synthesis",
    relations: {
      Marxism: "Inherits",
      Psychoanalysis: "Integrates",
      "Weberian Sociology": "Draws on",
      "Communicative Action": "Reframes",
      "Recognition Theory": "Extends",
    },
    steps: [
      [
        "Who benefits?",
        "A factory sets the pace of work. Marx’s account of ownership helps explain who gets to set it.",
        "Marxism",
      ],
      [
        "Why comply?",
        "A worker takes pride in never asking for a break. Could the demand for obedience become a desire for approval?",
        "Psychoanalysis",
      ],
      [
        "A system of rules",
        "Weber’s account of bureaucracy helps explain how a timetable can govern everyone even when the manager changes.",
        "Weberian Sociology",
      ],
      [
        "Two ways to object",
        "Can workers challenge the rules in open discussion? Would anyone take their complaints seriously without respect for their work?",
        "Communicative Action",
        "Recognition Theory",
      ],
    ],
    changes: {
      Inherited: "Marx’s question about control over production.",
      Challenged: "The idea that economic interests alone explain compliance.",
      Introduced: "A study of domination through institutions, desires and habits.",
    },
  },
  platonism: {
    kind: "Synthesis",
    relations: {
      "Socratic inquiry": "Inherits",
      Geometry: "Models",
      Flux: "Challenges",
      Aristotelianism: "Questions",
      Neoplatonism: "Extends",
    },
    steps: [
      [
        "One answer",
        "Socrates asks for what all cases of courage share. A list of brave people leaves that question open.",
        "Socratic inquiry",
      ],
      [
        "A standard",
        "Draw two circles in sand. Their edges wobble, yet you can tell which comes closer to a perfect circle.",
        "Geometry",
      ],
      [
        "A lasting object",
        "Wind erases both drawings. Plato asks whether the standard that made comparison possible could vanish with them.",
        "Flux",
      ],
      [
        "Where are Forms?",
        "Aristotle seeks form in things themselves. Plotinus places the Forms together in divine intellect. Which view better explains the drawing?",
        "Aristotelianism",
        "Neoplatonism",
      ],
    ],
    changes: {
      Inherited: "The search for a common definition.",
      Challenged: "The sufficiency of changing examples as standards.",
      Introduced: "Forms as stable objects of understanding.",
    },
  },
  aristotelianism: {
    kind: "Dialectic",
    relations: {
      Platonism: "Thesis",
      Biology: "Counterexample",
      Change: "Reframes",
      Thomism: "Extends",
      "Virtue Ethics": "Applies",
    },
    steps: [
      [
        "Thesis",
        "A stable form explains what many oaks have in common. Could a Form existing apart from them explain how they grow?",
        "Platonism",
      ],
      ["Antithesis", "Put an acorn and a pebble in the same soil. Only one has the power to become an oak.", "Biology"],
      [
        "Reply",
        "Aristotle locates the principle of growth within the living thing. Growth realizes a capacity the acorn already has.",
        "Change",
      ],
      [
        "Beyond the oak",
        "Aquinas asks what makes a thing actual at all. Ethics asks which human capacities a good life develops.",
        "Thomism",
        "Virtue Ethics",
      ],
    ],
    changes: {
      Inherited: "Plato’s demand for an account of form.",
      Challenged: "The explanatory power of a separate Form.",
      Introduced: "An account of change through potentiality and actuality.",
    },
  },
  atomism: {
    kind: "Dialectic",
    relations: {
      Being: "Thesis",
      Motion: "Antithesis",
      Perception: "Tests",
      Epicureanism: "Extends",
      Materialism: "Questions",
    },
    steps: [
      ["Thesis", "If being cannot simply vanish, what becomes of the stone worn away by a stream?", "Being"],
      [
        "Antithesis",
        "The stone plainly changes. Atomists let enduring particles move through void, changing the arrangement that made up the stone.",
        "Motion",
      ],
      [
        "The cost",
        "What about sweetness? Rearranging particles explains a change of shape more readily than the taste of honey.",
        "Perception",
      ],
      [
        "Two directions",
        "Epicurus uses atoms to explain frightening events in nature. Can a material account also explain the experience of fear?",
        "Epicureanism",
        "Materialism",
      ],
    ],
    changes: {
      Inherited: "The demand that something persist through change.",
      Challenged: "The inference that persistence rules out motion.",
      Introduced: "Enduring atoms whose arrangements can change.",
    },
  },
  dualism: {
    kind: "Analysis",
    relations: {
      Doubt: "Tests",
      Geometry: "Defines",
      "Self-awareness": "Identifies",
      Interaction: "Challenges",
      Monism: "Reframes",
    },
    steps: [
      [
        "A doubt",
        "Suppose every sensation of raising your arm occurs in a dream. Which part of the experience survives that doubt?",
        "Doubt",
      ],
      [
        "The thinker",
        "Even the attempt to doubt is an act of thinking. Descartes finds certainty in the act itself.",
        "Self-awareness",
      ],
      [
        "The body",
        "A geometrical account describes an arm through dimensions and position. Where would a thought fit in that description?",
        "Geometry",
      ],
      [
        "The gap",
        "Elisabeth asks how a thought could move an arm. Spinoza questions the division into two substances that produced the puzzle.",
        "Interaction",
        "Monism",
      ],
    ],
    changes: {
      Inherited: "The search for certainty under doubt.",
      Challenged: "The assumption that thought is known in the same way as a body.",
      Introduced: "A distinction between thinking and extended substance.",
    },
  },
  monism: {
    kind: "Dialectic",
    relations: {
      Dualism: "Thesis",
      Rationalism: "Antithesis",
      Necessity: "Tests",
      Freedom: "Reframes",
      "German Idealism": "Inspires",
    },
    steps: [
      [
        "Thesis",
        "A decision and a moving hand seem to belong to different substances. How could either act on the other?",
        "Dualism",
      ],
      [
        "Antithesis",
        "Spinoza seeks one intelligible order. Thought and extension express the same substance in different ways.",
        "Rationalism",
      ],
      [
        "A consequence",
        "A wave depends on the sea. If everything follows from the nature of one substance, could any choice have gone otherwise?",
        "Necessity",
      ],
      [
        "Freedom reconsidered",
        "Spinoza asks how understanding a passion changes its hold on us. German idealists confront the problem of freedom within a unified system.",
        "Freedom",
        "German Idealism",
      ],
    ],
    changes: {
      Inherited: "The distinction between thought and extension.",
      Challenged: "Treating that distinction as a division between substances.",
      Introduced: "One substance expressed through many finite modes.",
    },
  },
  "process-thought": {
    kind: "Synthesis",
    relations: {
      Becoming: "Inherits",
      Duration: "Draws on",
      Relations: "Integrates",
      Identity: "Tests",
      Ecology: "Applies",
    },
    steps: [
      ["A note", "Freeze a melody at one instant. The sound that remains tells you little about the tune.", "Becoming"],
      [
        "A phrase",
        "The last note still colours how you hear the next. The experience stretches across time.",
        "Duration",
      ],
      [
        "An event",
        "Whitehead treats an occasion as a gathering of past influences that makes a fresh contribution to what follows.",
        "Relations",
      ],
      [
        "What persists?",
        "Try describing a person or a forest this way. Which connections would have to continue for it to remain the same?",
        "Identity",
        "Ecology",
      ],
    ],
    changes: {
      Inherited: "The puzzle of how things endure through change.",
      Challenged: "The priority of unchanging objects in describing reality.",
      Introduced: "Events that inherit a past and shape a future.",
    },
  },
  madhyamaka: {
    kind: "Critique",
    relations: {
      "Dependent arising": "Draws on",
      "No self": "Extends",
      Dilemmas: "Challenges",
      "Two truths": "Distinguishes",
      Compassion: "Applies",
    },
    steps: [
      [
        "A cart",
        "Remove the wheels and axle. What could make the cart independent of the parts on which it depends?",
        "Dependent arising",
      ],
      [
        "A person",
        "The Buddhist inquiry into self asks a similar question about body and experience. Nāgārjuna extends the inquiry to the parts themselves.",
        "No self",
      ],
      [
        "Two difficulties",
        "If the cart were identical to a single part, which one? If entirely separate, why would taking the parts away matter?",
        "Dilemmas",
      ],
      [
        "A practical return",
        "You can still travel by cart. If people too exist through conditions, what follows for our responsibility to relieve suffering?",
        "Two truths",
        "Compassion",
      ],
    ],
    changes: {
      Inherited: "Dependent arising and inquiry into selfhood.",
      Challenged: "An independent essence in either the whole or its parts.",
      Introduced: "A way to affirm ordinary use while denying intrinsic existence.",
    },
  },
  existentialism: {
    kind: "Dialectic",
    relations: {
      "German Idealism": "Challenges",
      Phenomenology: "Draws on",
      Value: "Reframes",
      Ambiguity: "Extends",
      Feminism: "Applies",
    },
    steps: [
      [
        "The system",
        "Imagine an account of society that explains exactly why a waiter has this job. Has it settled how he should live?",
        "German Idealism",
      ],
      [
        "The encounter",
        "Sartre describes a waiter acting with exaggerated precision, as if every gesture were dictated by the role.",
        "Phenomenology",
      ],
      [
        "The tension",
        "He needs the wage and faces real constraints. Taking the role as his entire identity lets him evade the choices still available.",
        "Value",
      ],
      [
        "Other people",
        "Beauvoir asks how others can expand or restrict our freedom. When does a social expectation begin to look like destiny?",
        "Ambiguity",
        "Feminism",
      ],
    ],
    changes: {
      Inherited: "The problem of individual freedom within a larger order.",
      Challenged: "The claim that a social role exhausts a person’s possibilities.",
      Introduced: "An account of responsibility within concrete circumstances.",
    },
  },
  rationalism: {
    kind: "Analysis",
    relations: {
      Platonism: "Draws on",
      "Methodic doubt": "Tests",
      "Innate ideas": "Proposes",
      Monism: "Extends",
      "German Idealism": "Revises",
    },
    steps: [
      [
        "A proof",
        "Measure a thousand triangles. What lets a proof reach every triangle when measurements reach only those on the page?",
        "Platonism",
      ],
      [
        "A test",
        "Descartes suspends trust in the senses. The attempt to doubt still gives him an instance of thinking.",
        "Methodic doubt",
      ],
      [
        "A source",
        "Could the mind have resources of its own for understanding necessity? The question motivates appeals to innate ideas.",
        "Innate ideas",
      ],
      [
        "The scope of reason",
        "Spinoza develops a deductive system of nature. Kant asks which conditions the mind supplies for experience and where its claims must stop.",
        "Monism",
        "German Idealism",
      ],
    ],
    changes: {
      Inherited: "The search for knowledge that holds universally.",
      Challenged: "The adequacy of a finite sample to establish necessity.",
      Introduced: "A role for reason as a source of knowledge in its own right.",
    },
  },
  empiricism: {
    kind: "Analysis",
    relations: {
      Sensation: "Supplies",
      Reflection: "Distinguishes",
      Experiment: "Tests",
      Induction: "Questions",
      "German Idealism": "Reframes",
    },
    steps: [
      [
        "A sample",
        "Handle a piece of gold. Locke asks you to trace the ideas of yellow and heavy back to particular sensations.",
        "Sensation",
      ],
      [
        "An operation",
        "Now imagine a golden mountain. Reflection lets you notice the mind combining materials it has acquired separately.",
        "Reflection",
      ],
      [
        "A trial",
        "Hammer the sample into a sheet. A new experience adds malleability to your idea of the metal.",
        "Experiment",
      ],
      [
        "A limit",
        "What warrants expecting the next sample to behave alike? Hume examines habit. Kant asks what makes an ordered experience possible.",
        "Induction",
        "German Idealism",
      ],
    ],
    changes: {
      Inherited: "The question of where ideas originate.",
      Challenged: "The need to posit a ready-made idea of gold.",
      Introduced: "Locke’s distinction between sensation and reflection.",
    },
  },
  skepticism: {
    kind: "Dialectic",
    relations: {
      Disagreement: "Opposes",
      Relativity: "Complicates",
      Regress: "Questions",
      Rationalism: "Redirects",
      Fallibilism: "Reframes",
    },
    steps: [
      [
        "Thesis",
        "One observer calls a tower round. Another insists it is square. Each appeals to the evidence of sight.",
        "Disagreement",
      ],
      [
        "Antithesis",
        "Switch their positions. The distant view and the close view now support opposite judgments for each observer.",
        "Relativity",
      ],
      [
        "A demand for reasons",
        "Which view deserves priority? If every test needs another test, a Pyrrhonist may suspend judgment when the reasons balance.",
        "Regress",
      ],
      [
        "Responses to doubt",
        "Descartes searches for a certainty that withstands doubt. A fallibilist asks how much confidence the evidence warrants today.",
        "Rationalism",
        "Fallibilism",
      ],
    ],
    changes: {
      Inherited: "Conflicting judgments supported by appearances.",
      Challenged: "The automatic priority of a preferred standpoint.",
      Introduced: "Suspension of judgment when opposing reasons balance.",
    },
  },
  induction: {
    kind: "Critique",
    relations: {
      Empiricism: "Draws on",
      Comparison: "Tests",
      Habit: "Reframes",
      Falsification: "Challenges",
      Abduction: "Explores",
    },
    steps: [
      [
        "The record",
        "A heated metal strip lengthens on every trial. The record tells us exactly what happened in the lab.",
        "Empiricism",
      ],
      [
        "The leap",
        "Compare tomorrow’s strip with today’s. Why expect a resemblance in colour and composition to extend to behaviour under heat?",
        "Comparison",
      ],
      [
        "A circle",
        "Past predictions worked. Using that record to defend future predictions already assumes the past will guide us. Hume turns to habit to explain our expectation.",
        "Habit",
      ],
      [
        "Other strategies",
        "What result would refute the prediction? What explanation would also predict how another metal behaves?",
        "Falsification",
        "Abduction",
      ],
    ],
    changes: {
      Inherited: "The use of observation to guide prediction.",
      Challenged: "Using past success to justify the reliability of induction.",
      Introduced: "A distinction between explaining expectation and justifying it.",
    },
  },
  pragmatism: {
    kind: "Analysis",
    relations: {
      Inquiry: "Starts from",
      Experiment: "Tests",
      Belief: "Clarifies",
      Fallibilism: "Qualifies",
      Democracy: "Extends",
    },
    steps: [
      [
        "A dispute",
        "Two jewellers disagree over whether a diamond is hard. What would either of them do differently if convinced?",
        "Inquiry",
      ],
      [
        "A test",
        "Ask what would scratch the stone under specified conditions. Each prediction gives the disagreement a consequence.",
        "Experiment",
      ],
      [
        "A habit",
        "For Peirce, a belief guides how we would act. If every conceivable test and action agrees, what dispute remains?",
        "Belief",
      ],
      [
        "Public inquiry",
        "A new test can undo confidence. Dewey asks how citizens might likewise try a policy, inspect its effects and revise it together.",
        "Fallibilism",
        "Democracy",
      ],
    ],
    changes: {
      Inherited: "The demand for clarity in inquiry.",
      Challenged: "Verbal distinctions with no conceivable practical difference.",
      Introduced: "A test of meaning through possible consequences.",
    },
  },
  phenomenology: {
    kind: "Analysis",
    relations: {
      Intentionality: "Identifies",
      Perspective: "Distinguishes",
      Suspension: "Examines",
      Existentialism: "Extends",
      Embodiment: "Reframes",
    },
    steps: [
      [
        "About something",
        "Close your eyes and remember a cup. The cup can be absent while the memory is still directed toward it.",
        "Intentionality",
      ],
      [
        "A partial view",
        "Open your eyes. You see the near side, yet you expect a handle to appear when you turn the cup.",
        "Perspective",
      ],
      [
        "A pause",
        "Husserl asks us to set aside whether the cup really exists long enough to describe how it appears as a whole.",
        "Suspension",
      ],
      [
        "Change the observer",
        "What changes when someone watches you reach? What did your hand already know about the cup before you looked?",
        "Existentialism",
        "Embodiment",
      ],
    ],
    changes: {
      Inherited: "The question of how objects are given in experience.",
      Challenged: "The assumption that perception contains only what is currently visible.",
      Introduced: "A method for describing the directed structure of experience.",
    },
  },
  hermeneutics: {
    kind: "Synthesis",
    relations: {
      Translation: "Draws on",
      History: "Integrates",
      Phenomenology: "Inherits",
      Dialogue: "Develops",
      "Critical Theory": "Challenges",
    },
    steps: [
      [
        "A word",
        "A translator encounters “bank” in a letter. A mention of floodwater changes the meaning of the opening sentence.",
        "Translation",
      ],
      [
        "A distance",
        "Learn how the writer’s community used the word. An assumption that felt obvious to you may belong to your own time.",
        "History",
      ],
      [
        "A return",
        "Attend to how the whole letter now appears. Each revised detail can change the whole that first guided your reading.",
        "Phenomenology",
      ],
      [
        "A conversation",
        "Gadamer asks what a text can teach us to question. Critical theorists ask whose authority might go unexamined even after agreement.",
        "Dialogue",
        "Critical Theory",
      ],
    ],
    changes: {
      Inherited: "The interpreter’s movement between part and whole.",
      Challenged: "The hope of starting without assumptions.",
      Introduced: "An account of understanding as a historically situated dialogue.",
    },
  },
  paradigms: {
    kind: "Critique",
    relations: {
      Training: "Examines",
      Anomalies: "Challenges",
      History: "Reframes",
      Comparison: "Questions",
      Progress: "Tests",
    },
    steps: [
      [
        "Learning to see",
        "A textbook teaches a worked solution. Students learn which quantities to measure and which details to ignore.",
        "Training",
      ],
      [
        "A bad fit",
        "An unexpected result might signal a faulty instrument. When would it justify questioning the example that guided the test?",
        "Anomalies",
      ],
      [
        "A revolution",
        "Kuhn looks at episodes where whole communities changed their standards. An awkward exception can become the central puzzle of a successor theory.",
        "History",
      ],
      [
        "Progress",
        "How do we compare two traditions when each values different solutions? Does solving more puzzles guarantee greater truth?",
        "Comparison",
        "Progress",
      ],
    ],
    changes: {
      Inherited: "The practice of learning science through examples.",
      Challenged: "A picture of scientific progress as simple accumulation.",
      Introduced: "An account of changing paradigms and standards of inquiry.",
    },
  },
  fallibilism: {
    kind: "Dialectic",
    relations: {
      Skepticism: "Thesis",
      Pragmatism: "Antithesis",
      Induction: "Tests",
      Falsification: "Applies",
      "Public inquiry": "Extends",
    },
    steps: [
      [
        "A skeptical demand",
        "A map may contain an error. Must a traveller rule out every mistake before trusting it?",
        "Skepticism",
      ],
      [
        "A practical reply",
        "A well-surveyed route gives the traveller a reason to set out. More evidence could still change that judgment.",
        "Pragmatism",
      ],
      [
        "The remaining risk",
        "A bridge stood yesterday and on every earlier visit. A storm overnight could make the next crossing different.",
        "Induction",
      ],
      [
        "Building in correction",
        "Seek evidence that would show the route is closed. Ask another traveller to check the part you took for granted.",
        "Falsification",
        "Public inquiry",
      ],
    ],
    changes: {
      Inherited: "The skeptic’s reminder that evidence can mislead.",
      Challenged: "The demand for infallibility as a condition of warranted belief.",
      Introduced: "A conception of inquiry that allows justified beliefs to be revised.",
    },
  },
  "virtue-ethics": {
    kind: "Synthesis",
    relations: {
      "Socratic inquiry": "Inherits",
      Habit: "Integrates",
      Flourishing: "Orients",
      "Practical wisdom": "Exercises",
      "Natural Law": "Extends",
    },
    steps: [
      [
        "A definition",
        "A rescue and a reckless charge both involve danger. What makes just one of them courageous?",
        "Socratic inquiry",
      ],
      [
        "A practice",
        "Repeatedly facing manageable danger can teach someone when fear deserves attention and when to press ahead.",
        "Habit",
      ],
      [
        "A purpose",
        "For Aristotle the habit matters because of the life it helps someone lead. Courage must serve worthwhile ends.",
        "Flourishing",
      ],
      [
        "A judgment",
        "Practical wisdom asks whether this rescue is worth the risk. Aquinas asks which human goods give such judgments direction.",
        "Practical wisdom",
        "Natural Law",
      ],
    ],
    changes: {
      Inherited: "The Socratic search for the character of a virtue.",
      Challenged: "The idea that outward boldness alone establishes courage.",
      Introduced: "An account of virtue through habit, judgment and flourishing.",
    },
  },
  stoicism: {
    kind: "Synthesis",
    relations: {
      Cynicism: "Inherits",
      Socrates: "Draws on",
      "Stoic Logic": "Integrates",
      "Self-command": "Applies",
      Cosmopolitanism: "Extends",
    },
    steps: [
      [
        "Strip away wealth",
        "A storm can destroy a sailor’s cargo. The Cynics ask how far a good life should depend on possessions.",
        "Cynicism",
      ],
      [
        "Keep a commitment",
        "Socrates offers an example of someone prepared to suffer rather than abandon a judgment about what is right.",
        "Socrates",
      ],
      [
        "Examine an impression",
        "“The cargo is lost” and “my life is ruined” are different claims. A Stoic can accept the first and question the second.",
        "Stoic Logic",
      ],
      [
        "Turn outward",
        "The sailor can still choose how to help the crew. If reason is shared, why stop at helping those from the same city?",
        "Self-command",
        "Cosmopolitanism",
      ],
    ],
    changes: {
      Inherited: "Cynic independence and Socratic concern for character.",
      Challenged: "The power of external fortune to determine moral worth.",
      Introduced: "A practice of examining judgments before giving assent.",
    },
  },
  epicureanism: {
    kind: "Synthesis",
    relations: {
      Atomism: "Draws on",
      Pleasure: "Defines",
      Desire: "Distinguishes",
      Friendship: "Applies",
      "Fear of death": "Challenges",
    },
    steps: [
      [
        "A natural fear",
        "If sensation depends on a living arrangement of atoms, who will experience pain once that arrangement dissolves?",
        "Atomism",
      ],
      [
        "Relief",
        "Epicurus connects the investigation of nature with pleasure. Losing a persistent fear can improve a life as surely as gaining a delight.",
        "Pleasure",
      ],
      [
        "A choice",
        "A banquet on credit brings worry tomorrow. A modest meal can answer hunger without creating a new source of distress.",
        "Desire",
      ],
      [
        "Two comforts",
        "Friends can offer security at dinner. Lucretius asks whether the time before your birth might also teach you how to regard death.",
        "Friendship",
        "Fear of death",
      ],
    ],
    changes: {
      Inherited: "An atomist account of living bodies.",
      Challenged: "The assumption that a more lavish choice brings greater pleasure.",
      Introduced: "A way to weigh desires by their lasting effects on peace of mind.",
    },
  },
  cynicism: {
    kind: "Critique",
    relations: {
      Socrates: "Inherits",
      Convention: "Challenges",
      Training: "Tests",
      Stoicism: "Inspires",
      Cosmopolitanism: "Extends",
    },
    steps: [
      ["A question", "Socrates asks what makes a life good. The Cynics take the question into the street.", "Socrates"],
      [
        "An offer",
        "A king offers Diogenes a favour. In the famous story, all he wants is for the king to move out of his sunlight.",
        "Convention",
      ],
      [
        "A discipline",
        "Try going without an admired possession. Practice reveals how much effort you spend winning approval from people who can withdraw it.",
        "Training",
      ],
      [
        "A wider freedom",
        "Zeno carries this independence into Stoicism. If rank and wealth can lose their authority, what about the accident of birthplace?",
        "Stoicism",
        "Cosmopolitanism",
      ],
    ],
    changes: {
      Inherited: "The Socratic examination of ordinary values.",
      Challenged: "Dependence on rank and conventional signs of success.",
      Introduced: "Public experiments in living with fewer needs.",
    },
  },
  confucianism: {
    kind: "Divergence",
    relations: { Ritual: "Examines", Family: "Locates", Example: "Teaches", Mencius: "Develops", Xunzi: "Revises" },
    steps: [
      ["A gesture", "A mourner bows. If grief is already sincere, what work can a prescribed gesture do?", "Ritual"],
      [
        "A relationship",
        "Within a family, the rite gives people a shared way to acknowledge loss and care for one another.",
        "Family",
      ],
      [
        "An example",
        "A child follows an elder through the ceremony. Is the child expressing a feeling already there or learning how to feel?",
        "Example",
      ],
      [
        "Two accounts",
        "Mencius finds beginnings of care in spontaneous responses. Xunzi emphasizes deliberate training that reshapes desire. What would each notice in the child?",
        "Mencius",
        "Xunzi",
      ],
    ],
    changes: {
      Inherited: "A tradition of learning through ritual practice.",
      Challenged: "The assumption that sincerity makes ritual unnecessary.",
      Introduced: "Different accounts of how conduct and feeling educate one another.",
    },
  },
  "buddhist-ethics": {
    kind: "Analysis",
    relations: {
      Suffering: "Traces",
      Intention: "Distinguishes",
      Impermanence: "Examines",
      Compassion: "Extends",
      Madhyamaka: "Deepens",
    },
    steps: [
      [
        "The injury",
        "An insult lasts seconds. Rehearsing it can occupy an afternoon. Which part of the distress are you renewing?",
        "Suffering",
      ],
      [
        "The impulse",
        "Notice the wish to retaliate before speaking. Attending to intention gives you a chance to interrupt the sequence.",
        "Intention",
      ],
      [
        "A change",
        "The anger rises and fades. What happens when you stop treating it as a fixed feature of who you are?",
        "Impermanence",
      ],
      [
        "A wider inquiry",
        "Śāntideva asks whose pain matters. Madhyamaka asks how anything could stand apart from the conditions that sustain it.",
        "Compassion",
        "Madhyamaka",
      ],
    ],
    changes: {
      Inherited: "The practical task of understanding suffering.",
      Challenged: "The apparent inevitability of acting on aversion.",
      Introduced: "An examination of changing intentions that can interrupt harm.",
    },
  },
  "natural-law": {
    kind: "Synthesis",
    relations: {
      Aristotelianism: "Inherits",
      Thomism: "Integrates",
      "Common good": "Directs",
      "Unjust laws": "Questions",
      Rights: "Grounds",
    },
    steps: [
      [
        "A human power",
        "People can deliberate and cooperate. Aristotle’s account of human capacities suggests asking what helps these activities go well.",
        "Aristotelianism",
      ],
      [
        "An obligation",
        "You make a promise in private. For Aquinas, practical reason can recognize a good in keeping faith even without a court.",
        "Thomism",
      ],
      [
        "A public standard",
        "A law can help people rely on one another. Whose good does it serve if it protects only the ruler’s friends?",
        "Common good",
      ],
      [
        "A limit",
        "Can an unjust command bind the conscience? Consider how a duty to protect life could support a claim against the very person issuing orders.",
        "Unjust laws",
        "Rights",
      ],
    ],
    changes: {
      Inherited: "Aristotle’s account of human powers and ends.",
      Challenged: "The sufficiency of a ruler’s command to create obligation.",
      Introduced: "An account of law grounded in practical reason and the common good.",
    },
  },
  "kantian-ethics": {
    kind: "Analysis",
    relations: {
      Rationalism: "Draws on",
      Autonomy: "Tests",
      "Good will": "Distinguishes",
      Dignity: "Protects",
      Fairness: "Inspires",
    },
    steps: [
      [
        "A rule",
        "You need a loan and plan to promise repayment falsely. Write down the rule that would authorize this whenever convenient.",
        "Rationalism",
      ],
      [
        "A law",
        "Imagine everyone adopting your rule. Could a promise still secure the trust on which the plan depends?",
        "Autonomy",
      ],
      [
        "A motive",
        "Now suppose you repay only to preserve your reputation. Kant asks what would move you if no one would ever find out.",
        "Good will",
      ],
      [
        "Other agents",
        "Deceiving a lender denies them an informed choice. Rawls later asks what terms free and equal people could accept without knowing their position.",
        "Dignity",
        "Fairness",
      ],
    ],
    changes: {
      Inherited: "The search for moral reasons that bind every rational agent.",
      Challenged: "Granting oneself exceptions that depend on others following a rule.",
      Introduced: "A test of whether one could will a principle as universal law.",
    },
  },
  utilitarianism: {
    kind: "Synthesis",
    relations: {
      Pleasure: "Values",
      Impartiality: "Integrates",
      Reform: "Applies",
      "Higher pleasures": "Revises",
      "Animal Ethics": "Extends",
    },
    steps: [
      [
        "A benefit",
        "A theatre offers years of enjoyment. A water system prevents illness. How could a town compare these gains?",
        "Pleasure",
      ],
      [
        "A count",
        "Include the residents who cannot afford a ticket and the neighbourhoods already served by clean water. Each person’s welfare matters.",
        "Impartiality",
      ],
      [
        "A decision",
        "Estimate the gains and losses under each plan. The utilitarian case for reform depends on what the alternatives do to overall well-being.",
        "Reform",
      ],
      [
        "New questions",
        "Mill asks how the quality of pleasures matters. If suffering counts wherever it occurs, which animals must enter the town’s calculation?",
        "Higher pleasures",
        "Animal Ethics",
      ],
    ],
    changes: {
      Inherited: "Concern for pleasure and relief from suffering.",
      Challenged: "Giving greater weight to someone’s interests because of rank.",
      Introduced: "An impartial assessment of policies by their consequences for welfare.",
    },
  },
  "animal-ethics": {
    kind: "Divergence",
    relations: {
      Utilitarianism: "Draws on",
      Sentience: "Identifies",
      Capabilities: "Broadens",
      "Food systems": "Tests",
      Wildlife: "Applies",
    },
    steps: [
      [
        "A bargain",
        "A new farming method cuts the price of eggs. How should a calculation include the costs borne by hens?",
        "Utilitarianism",
      ],
      [
        "A threshold",
        "If a hen can suffer, its pain gives us a reason to consider its treatment even when it cannot voice a complaint.",
        "Sentience",
      ],
      [
        "A wider question",
        "Imagine painless confinement. A capabilities approach asks whether the hen still has opportunities to move, forage and interact.",
        "Capabilities",
      ],
      [
        "Two settings",
        "Compare a farm and a wildlife reserve. Would reducing suffering and enabling characteristic activities always recommend the same intervention?",
        "Food systems",
        "Wildlife",
      ],
    ],
    changes: {
      Inherited: "An impartial concern for suffering.",
      Challenged: "Limiting moral consideration to members of one species.",
      Introduced: "Competing tests of welfare and opportunities for animal life.",
    },
  },
  liberalism: {
    kind: "Divergence",
    relations: {
      "Social Contract": "Inherits",
      Toleration: "Tests",
      Liberty: "Defends",
      Feminism: "Extends",
      Libertarianism: "Restricts",
    },
    steps: [
      [
        "A mandate",
        "Citizens authorize a government to protect them. Does that agreement give a majority authority over another person’s conscience?",
        "Social Contract",
      ],
      [
        "A dissenter",
        "A minority publishes a deeply unpopular view. Toleration becomes difficult precisely when the majority sincerely believes it is wrong.",
        "Toleration",
      ],
      [
        "A boundary",
        "Distinguish the offence people take from the harm an action causes others. What evidence should a censor have to offer?",
        "Liberty",
      ],
      [
        "Two extensions",
        "Wollstonecraft asks who gets educated for independent judgment. Nozick asks how tightly individual rights should constrain the state.",
        "Feminism",
        "Libertarianism",
      ],
    ],
    changes: {
      Inherited: "The demand to justify government to those it governs.",
      Challenged: "The reach of majority opinion into individual judgment.",
      Introduced: "A protected sphere of liberty whose scope remains disputed.",
    },
  },
  republicanism: {
    kind: "Dialectic",
    relations: {
      Citizenship: "Thesis",
      "Roman liberty": "Antithesis",
      "Civic conflict": "Reframes",
      "Checks on power": "Applies",
      Democracy: "Extends",
    },
    steps: [
      [
        "Thesis",
        "Suppose a ruler grants every request citizens make. If freedom means going about your business without interference, those citizens seem free.",
        "Citizenship",
      ],
      [
        "Antithesis",
        "The Roman distinction between freedom and slavery draws attention to status. Tomorrow the ruler can withdraw every permission at will.",
        "Roman liberty",
      ],
      [
        "A different test",
        "Ask who can contest the exercise of power. Disagreement in public can expose dependence that a quiet city conceals.",
        "Civic conflict",
      ],
      [
        "Institutions",
        "Dividing offices limits what one official can do. Giving citizens ways to challenge decisions tests whether those limits actually work.",
        "Checks on power",
        "Democracy",
      ],
    ],
    changes: {
      Inherited: "The contrast between civic freedom and servitude.",
      Challenged: "Measuring liberty solely by how rarely power interferes.",
      Introduced: "Freedom understood as security against arbitrary power.",
    },
  },
  democracy: {
    kind: "Synthesis",
    relations: {
      Equality: "Grounds",
      Republicanism: "Draws on",
      Pragmatism: "Integrates",
      Deliberation: "Develops",
      Inclusion: "Challenges",
    },
    steps: [
      [
        "Equal votes",
        "Everyone gets one vote on a school closure. A small committee chose the only two options. Who shaped the outcome?",
        "Equality",
      ],
      [
        "Public control",
        "A republican concern with arbitrary power directs attention to the committee. Can families challenge its decision to leave alternatives off the ballot?",
        "Republicanism",
      ],
      [
        "A shared experiment",
        "Dewey’s approach invites families to investigate the costs together, try an alternative and revise it in light of experience.",
        "Pragmatism",
      ],
      [
        "A test of voice",
        "Habermas asks whether reasons can be challenged. Young asks whether the meeting’s rules exclude some ways of communicating experience.",
        "Deliberation",
        "Inclusion",
      ],
    ],
    changes: {
      Inherited: "Political equality and the demand for public control.",
      Challenged: "Treating the act of voting as a complete measure of participation.",
      Introduced: "A conception of democracy as shared inquiry and contestable decision-making.",
    },
  },
  feminism: {
    kind: "Critique",
    relations: {
      Liberalism: "Extends",
      Existentialism: "Draws on",
      Labour: "Examines",
      Intersectionality: "Deepens",
      Capabilities: "Compare",
    },
    steps: [
      [
        "An open door",
        "A job advertisement welcomes every applicant. A liberal test asks whether anyone is formally barred from applying.",
        "Liberalism",
      ],
      [
        "An expectation",
        "Beauvoir asks how a social role comes to feel inevitable. Who is expected to give up paid work when a relative needs care?",
        "Existentialism",
      ],
      [
        "A hidden cost",
        "The job requires evening shifts. Map the unpaid work that makes those hours available to one applicant and impossible for another.",
        "Labour",
      ],
      [
        "Overlapping barriers",
        "How might race and gender combine in hiring? Compare the opportunities people can actually use after the rules change.",
        "Intersectionality",
        "Capabilities",
      ],
    ],
    changes: {
      Inherited: "The promise of equal freedom.",
      Challenged: "Reading equal access directly from identical rules.",
      Introduced: "An analysis of how social roles and unpaid labour shape opportunity.",
    },
  },
  fairness: {
    kind: "Dialectic",
    relations: {
      "Social Contract": "Reworks",
      "Kantian Ethics": "Draws on",
      Utilitarianism: "Challenges",
      Libertarianism: "Questions",
      Capabilities: "Revises",
    },
    steps: [
      [
        "Thesis",
        "An arrangement raises total welfare but leaves a small group permanently worse off. Is the gain enough to justify it?",
        "Utilitarianism",
      ],
      [
        "Antithesis",
        "The people bearing the cost have lives of their own. What reasons could they accept as equals for the sacrifice?",
        "Kantian Ethics",
      ],
      [
        "A test",
        "Rawls asks you to choose principles without knowing your place. Which inequalities would you accept if you might be among the least advantaged?",
        "Social Contract",
      ],
      [
        "Objections",
        "Nozick asks how the distribution arose. Sen asks what the shares actually enable each person to do.",
        "Libertarianism",
        "Capabilities",
      ],
    ],
    changes: {
      Inherited: "Contract reasoning and Kantian concern for equal persons.",
      Challenged: "Justifying losses to some solely through larger gains to others.",
      Introduced: "The original position as a test of principles of justice.",
    },
  },
  libertarianism: {
    kind: "Dialectic",
    relations: {
      Liberalism: "Draws on",
      Ownership: "Tests",
      Fairness: "Challenges",
      Rectification: "Qualifies",
      "Minimal state": "Limits",
    },
    steps: [
      [
        "Thesis",
        "Imagine a distribution that everyone agrees is fair. Must justice preserve that pattern tomorrow?",
        "Fairness",
      ],
      [
        "Antithesis",
        "A million fans voluntarily pay a player from their legitimate shares. The player now has much more than anyone else. Which transfer wronged someone?",
        "Ownership",
      ],
      [
        "A different test",
        "Nozick asks how each holding was acquired and transferred. Preserving a fixed pattern could require interfering with repeated choices.",
        "Liberalism",
      ],
      [
        "Unfinished business",
        "What if the original property was stolen? How much public authority is needed to rectify wrongs and protect future transfers?",
        "Rectification",
        "Minimal state",
      ],
    ],
    changes: {
      Inherited: "The liberal concern for individual rights.",
      Challenged: "Using a preferred distribution alone to judge holdings.",
      Introduced: "A historical test involving acquisition, transfer and rectification.",
    },
  },
  capabilities: {
    kind: "Critique",
    relations: {
      Fairness: "Questions",
      Development: "Reframes",
      "Virtue Ethics": "Compare",
      Disability: "Applies",
      "Animal Ethics": "Extends",
    },
    steps: [
      [
        "Equal shares",
        "Two neighbours receive identical bicycles. Only one can use the pedals. What kind of equality has the gift achieved?",
        "Fairness",
      ],
      [
        "A new measure",
        "Sen asks about the journeys each can actually choose. A safe road or an adapted bicycle can change the answer.",
        "Development",
      ],
      [
        "A fuller life",
        "Compare Aristotle’s question about flourishing. Which activities should people have a real opportunity to pursue, even if they choose otherwise?",
        "Virtue Ethics",
      ],
      [
        "A change of setting",
        "A ramp can expand access more than a cash payment. Nussbaum also asks what surroundings allow animals to pursue their characteristic activities.",
        "Disability",
        "Animal Ethics",
      ],
    ],
    changes: {
      Inherited: "Concern for fair shares and human development.",
      Challenged: "Using resources alone to measure advantage.",
      Introduced: "A focus on genuine opportunities to be and do particular things.",
    },
  },
  abolitionism: {
    kind: "Dialectic",
    relations: {
      Testimony: "Antithesis",
      "Natural rights": "Thesis",
      Resistance: "Acts on",
      Citizenship: "Extends",
      Education: "Develops",
    },
    steps: [
      [
        "Thesis",
        "A nation celebrates independence and proclaims a natural right to liberty. Who is included in that declaration?",
        "Natural rights",
      ],
      [
        "Antithesis",
        "Douglass addresses the celebration from the standpoint of people held in slavery. Their experience exposes a contradiction in the nation’s self-description.",
        "Testimony",
      ],
      [
        "A demand",
        "The contradiction becomes a reason to act. Resistance by enslaved people challenges both the institution and the assumption that others must speak for them.",
        "Resistance",
      ],
      [
        "After emancipation",
        "Who has the vote and the protection of law? Anna Julia Cooper asks what freedom requires of educational institutions for Black women.",
        "Citizenship",
        "Education",
      ],
    ],
    changes: {
      Inherited: "The public language of natural rights.",
      Challenged: "A celebration of universal liberty alongside slavery.",
      Introduced: "A test of professed principles through testimony and demands for emancipation.",
    },
  },
  cosmopolitanism: {
    kind: "Synthesis",
    relations: {
      Cynicism: "Inherits",
      Stoicism: "Grounds",
      Hospitality: "Develops",
      "Global justice": "Extends",
      Migration: "Tests",
    },
    steps: [
      [
        "An allegiance",
        "Calling yourself a citizen of the world loosens the tie between moral membership and the city of your birth.",
        "Cynicism",
      ],
      [
        "A reason",
        "Stoics find a ground for that claim in shared reason. A stranger can have a claim on you before any local agreement.",
        "Stoicism",
      ],
      [
        "A shore",
        "A traveller arrives by sea. Kant’s account of hospitality asks what peaceful visitors can demand on arrival. Does it extend to a right to stay?",
        "Hospitality",
      ],
      [
        "Across borders",
        "Consider access to medicine and the right to migrate. Which obligations follow from common humanity and which from citizenship?",
        "Global justice",
        "Migration",
      ],
    ],
    changes: {
      Inherited: "The Cynic challenge to narrow civic allegiance.",
      Challenged: "Treating national membership as the boundary of moral concern.",
      Introduced: "An account of duties owed to strangers across political borders.",
    },
  },
  syllogistic: {
    kind: "Analysis",
    relations: {
      Classification: "Organizes",
      Quantity: "Distinguishes",
      Negation: "Tests",
      "Boolean Logic": "Recasts",
      "Predicate Logic": "Extends",
    },
    steps: [
      [
        "Kinds",
        "Every oak is a tree. Every tree is a plant. The middle term “tree” connects two classifications. What follows about oaks?",
        "Classification",
      ],
      [
        "How many?",
        "Change the second premise to “some trees are plants.” Those trees might be outside the group of oaks. The original inference has lost its guarantee.",
        "Quantity",
      ],
      [
        "A denial",
        "Try “no trees are animals” instead. Every oak is still a tree, so the exclusion reaches every oak.",
        "Negation",
      ],
      [
        "Other languages",
        "Boole calculates with classes. Predicate logic can also represent which gardener planted which oak. What can each language express?",
        "Boolean Logic",
        "Predicate Logic",
      ],
    ],
    changes: {
      Inherited: "The practice of arguing through classifications.",
      Challenged: "Judging an inference by the plausibility of its conclusion.",
      Introduced: "Patterns of validity sensitive to quantity and negation.",
    },
  },
  "stoic-logic": {
    kind: "Analysis",
    relations: {
      Conditionals: "Combines",
      Disjunction: "Distinguishes",
      Contradiction: "Tests",
      Deduction: "Derives",
      "Boolean Logic": "Compare",
    },
    steps: [
      [
        "A condition",
        "If it is day, it is light. Grant the conditional and the claim that it is day. The conclusion follows from two complete statements.",
        "Conditionals",
      ],
      [
        "A choice",
        "Now take “either it is day or it is night” with exactly one option true. Ruling out day settles the other option.",
        "Disjunction",
      ],
      [
        "A clash",
        "Keep the first conditional but suppose it is dark. Asserting that it is day would now commit you to incompatible claims.",
        "Contradiction",
      ],
      [
        "A pattern",
        "Denying the consequence lets you deny the antecedent. Compare how a modern truth table checks whether any row defeats this inference.",
        "Deduction",
        "Boolean Logic",
      ],
    ],
    changes: {
      Inherited: "Everyday arguments joining complete statements.",
      Challenged: "The need to analyze every inference through classes of objects.",
      Introduced: "Deductive patterns built from connections between propositions.",
    },
  },
  "buddhist-logic": {
    kind: "Analysis",
    relations: {
      Perception: "Observes",
      "Shared cases": "Supports",
      Counterexamples: "Challenges",
      Debate: "Tests",
      Exclusion: "Extends",
    },
    steps: [
      [
        "A sign",
        "You see smoke above a hill. The fire lies out of sight. Which part of the judgment comes directly from perception?",
        "Perception",
      ],
      [
        "An agreement",
        "You and a debating partner both know the smoky kitchen hearth. The example makes the proposed link between smoke and fire explicit.",
        "Shared cases",
      ],
      [
        "A bad sign",
        "Try “visible” as a reason for fire. A visible lake without fire defeats it. What would similarly discredit smoke as a sign?",
        "Counterexamples",
      ],
      [
        "Public reasons",
        "A debate requires reasons another person can inspect. The inquiry into exclusion asks how ruling things out also helps a word classify objects.",
        "Debate",
        "Exclusion",
      ],
    ],
    changes: {
      Inherited: "The distinction between seeing something and inferring it.",
      Challenged: "Accepting a sign merely because it occurs in a favourable example.",
      Introduced: "Tests of a reason across the case at hand, similar cases and counterexamples.",
    },
  },
  "boolean-logic": {
    kind: "Synthesis",
    relations: {
      Syllogistic: "Inherits",
      Algebra: "Integrates",
      Complement: "Defines",
      Circuits: "Applies",
      "Truth tables": "Reinterprets",
    },
    steps: [
      [
        "Two classes",
        "A catalogue marks books in French and books in verse. A French poem belongs to both classes.",
        "Syllogistic",
      ],
      [
        "An operation",
        "Boole gives the overlap an algebraic expression. Selecting French books and then verse gives the same result as reversing the selections.",
        "Algebra",
      ],
      [
        "An opposite",
        "Within this catalogue, the complement of the French books contains everything outside that class. Which volumes remain if you also require verse?",
        "Complement",
      ],
      [
        "Two uses",
        "A pair of switches in series requires both to close. A truth table records the same requirement for two statements to be true together.",
        "Circuits",
        "Truth tables",
      ],
    ],
    changes: {
      Inherited: "An account of reasoning about classes.",
      Challenged: "The separation of logical inference from algebraic calculation.",
      Introduced: "Operations that make combinations of classes calculable.",
    },
  },
  "predicate-logic": {
    kind: "Analysis",
    relations: {
      Syllogistic: "Extends",
      Functions: "Uses",
      Relations: "Distinguishes",
      Logicism: "Supports",
      "Model Theory": "Interprets",
    },
    steps: [
      [
        "A gap",
        "Everyone admires someone. Grouping people into admirers and admired people loses the detail of who admires whom.",
        "Syllogistic",
      ],
      [
        "Open places",
        "Write “___ admires ___”. Filling each place with a name gives a statement. Keeping the places open lets us ask what varies.",
        "Functions",
      ],
      [
        "Order matters",
        "Let each person name someone they admire. The answers may differ. Requiring one person whom everyone admires is a stronger claim.",
        "Relations",
      ],
      [
        "A test",
        "Try a pair who admire only each other. A model separates the claims. Frege also uses quantifiers to ask what it means to count.",
        "Logicism",
        "Model Theory",
      ],
    ],
    changes: {
      Inherited: "The search for valid forms of inference.",
      Challenged: "The adequacy of class membership for reasoning about relations.",
      Introduced: "A way to express dependence through the order of quantifiers.",
    },
  },
  logicism: {
    kind: "Synthesis",
    relations: {
      "Predicate Logic": "Uses",
      Counting: "Examines",
      Definition: "Integrates",
      Paradox: "Challenges",
      Types: "Revises",
    },
    steps: [
      [
        "A language",
        "Quantifiers let us say that something exists and that nothing else satisfies the same description. Can logic alone capture number?",
        "Predicate Logic",
      ],
      [
        "A pairing",
        "Match each cup with a saucer, leaving nothing over. You know the collections have the same size before saying how many there are.",
        "Counting",
      ],
      [
        "A programme",
        "Frege uses one-to-one correspondence to explain sameness of number. The next ambition is to derive arithmetic using logical definitions and proofs.",
        "Definition",
      ],
      [
        "A setback",
        "Russell asks whether the collection of all collections that exclude themselves includes itself. A hierarchy of types limits which expressions can apply to themselves.",
        "Paradox",
        "Types",
      ],
    ],
    changes: {
      Inherited: "The resources of quantified logic.",
      Challenged: "The need to take arithmetic as an independent starting point.",
      Introduced: "A programme for reconstructing number and proof in logical terms.",
    },
  },
  "modal-logic": {
    kind: "Analysis",
    relations: {
      Necessity: "Distinguishes",
      Possibility: "Contrasts",
      Relations: "Specifies",
      Identity: "Tests",
      Counterfactuals: "Extends",
    },
    steps: [
      [
        "A possibility",
        "A coin lands heads. You can describe a different outcome consistent with the same rules of the toss.",
        "Possibility",
      ],
      [
        "A necessity",
        "Under the rule that the result is exactly one of heads or tails, one of them must occur. Neither individual result is required.",
        "Necessity",
      ],
      [
        "A boundary",
        "Specify which alternatives count. A rule of a game can exclude an outcome that the laws of physics would permit.",
        "Relations",
      ],
      [
        "Two uses",
        "Could two names for the same object have picked out different things? Which alternatives matter when we ask what would have happened?",
        "Identity",
        "Counterfactuals",
      ],
    ],
    changes: {
      Inherited: "The distinction between what is and what could be.",
      Challenged: "Equating truth in the actual situation with necessity.",
      Introduced: "An account of possibility and necessity across related alternatives.",
    },
  },
  "model-theory": {
    kind: "Analysis",
    relations: {
      "Predicate Logic": "Uses",
      Interpretation: "Assigns",
      Truth: "Evaluates",
      Consequence: "Tests",
      "Modal Logic": "Extends",
    },
    steps: [
      [
        "A sentence",
        "Between any two distinct ordered elements there is another. The sentence specifies a pattern without telling us what the elements are.",
        "Predicate Logic",
      ],
      [
        "A domain",
        "Interpret the elements as integers and the order as less than. Try to put another integer strictly between one and two.",
        "Interpretation",
      ],
      [
        "A different result",
        "Use rational numbers instead. The midpoint of any two distinct rationals works. The same sentence has changed truth value with its interpretation.",
        "Truth",
      ],
      [
        "A countermodel",
        "To defeat an inference, find a model with true premises and a false conclusion. In modal logic a model can also relate different worlds.",
        "Consequence",
        "Modal Logic",
      ],
    ],
    changes: {
      Inherited: "The formal language of predicates and quantifiers.",
      Challenged: "Reading a formula as if it came with one fixed subject matter.",
      Introduced: "A way to evaluate truth and consequence by varying interpretations.",
    },
  },
  computability: {
    kind: "Analysis",
    relations: {
      Algorithms: "Defines",
      "Formal proof": "Distinguishes",
      Encoding: "Enables",
      Halting: "Limits",
      Simulation: "Extends",
    },
    steps: [
      [
        "A procedure",
        "Give someone a finite list of precise instructions. What makes it possible to follow each step without inventing a new method?",
        "Algorithms",
      ],
      [
        "Two tasks",
        "Checking a proposed proof gives you a sequence to inspect. Deciding whether any proof exists gives you no such sequence.",
        "Formal proof",
      ],
      [
        "A description",
        "Turing describes a machine by its rules. Once those rules can be written as data, another machine can read them.",
        "Encoding",
      ],
      [
        "Reach and limit",
        "A universal machine can simulate another. Yet no procedure always decides whether an arbitrary program on a given input will eventually stop.",
        "Halting",
        "Simulation",
      ],
    ],
    changes: {
      Inherited: "The search for mechanical methods of reasoning.",
      Challenged: "The expectation that every precise decision problem admits a general procedure.",
      Introduced: "Formal models that expose both the reach and the limits of calculation.",
    },
  },
  abduction: {
    kind: "Analysis",
    relations: {
      Surprise: "Starts from",
      Hypothesis: "Proposes",
      Alternatives: "Compares",
      Pragmatism: "Tests",
      Induction: "Checks",
    },
    steps: [
      [
        "A surprise",
        "The lawn is wet after a forecast of clear skies. What happened while you were asleep?",
        "Surprise",
      ],
      [
        "A proposal",
        "Rain would explain the wet grass. Peirce calls the move to a possible explanation abduction. The grass alone has yet to establish rain.",
        "Hypothesis",
      ],
      [
        "A rival",
        "A sprinkler would also fit. Think of a place the rain could reach that the sprinkler could not.",
        "Alternatives",
      ],
      [
        "A check",
        "Look at the neighbour’s driveway. Deduction tells you what to expect under each proposal. Repeated checks help assess the reliability of your explanation.",
        "Pragmatism",
        "Induction",
      ],
    ],
    changes: {
      Inherited: "The need to explain unexpected observations.",
      Challenged: "Treating a plausible explanation as a demonstrated conclusion.",
      Introduced: "A distinct role for proposing hypotheses before testing them.",
    },
  },
  materialism: {
    kind: "Dialectic",
    relations: {
      Atomism: "Revises",
      Motion: "Examines",
      Dualism: "Challenges",
      Perception: "Tests",
      Embodiment: "Compare",
    },
    steps: [
      [
        "Thesis",
        "If matter is passive, a flea’s coordinated leap seems to call for something else to direct its body.",
        "Dualism",
      ],
      [
        "A rival",
        "An atomist can appeal to the arrangement of moving particles. But must a material account always start with separate particles?",
        "Atomism",
      ],
      [
        "Another possibility",
        "Cavendish gives matter powers of motion and perception. The flea’s own matter can direct its jump.",
        "Motion",
      ],
      [
        "Back to the flea",
        "A microscope alters what we see. Compare the question of how the flea perceives with the way its legs shape the movements available to it.",
        "Perception",
        "Embodiment",
      ],
    ],
    changes: {
      Inherited: "Debate about the powers of matter.",
      Challenged: "The premise that matter must await direction from outside itself.",
      Introduced: "Cavendish’s account of active, perceptive matter.",
    },
  },
  daoism: {
    kind: "Critique",
    relations: {
      Emptiness: "Reframes",
      Perspective: "Questions",
      Change: "Examines",
      "Unforced action": "Applies",
      Skepticism: "Compare",
    },
    steps: [
      [
        "A vessel",
        "A potter works on clay. The Daodejing draws attention to the empty space that makes the pot useful. Which part did the work create?",
        "Emptiness",
      ],
      [
        "A viewpoint",
        "A tree that offers poor timber might survive to give shade. Change the purpose and the judgment of usefulness shifts.",
        "Perspective",
      ],
      [
        "A transformation",
        "In the Zhuangzi a dreamer becomes a butterfly. On waking, what gives one perspective final authority over the other?",
        "Change",
      ],
      [
        "A practice",
        "A practised movement can become awkward when forced. Compare loosening a fixed judgment with the skeptic’s suspension of assent.",
        "Unforced action",
        "Skepticism",
      ],
    ],
    changes: {
      Inherited: "Everyday distinctions between useful and useless.",
      Challenged: "Treating the present standpoint as final.",
      Introduced: "Ways of attending to change that make room for unforced action.",
    },
  },
  "negative-theology": {
    kind: "Dialectic",
    relations: {
      Neoplatonism: "Inherits",
      Names: "Thesis",
      Negation: "Antithesis",
      Silence: "Explores",
      Thomism: "Reframes",
    },
    steps: [
      [
        "Thesis",
        "Someone shares bread and we call the act good. What do we carry over when we apply that name to God?",
        "Names",
      ],
      [
        "A difficulty",
        "If the source of everything exceeds familiar categories, a description learned from a finite act risks placing a limit on its source.",
        "Neoplatonism",
      ],
      [
        "Antithesis",
        "Pseudo-Dionysius denies the limits carried by the name. Even a denial can mislead if it sounds like an exhaustive description.",
        "Negation",
      ],
      [
        "Two responses",
        "What could silence communicate here? Aquinas explores how the same word can apply in related senses to creatures and their creator.",
        "Silence",
        "Thomism",
      ],
    ],
    changes: {
      Inherited: "The idea of a source beyond ordinary categories.",
      Challenged: "Confidence that either affirmation or denial fully captures that source.",
      Introduced: "A practice of testing divine names by withdrawing their implied limits.",
    },
  },
  perception: {
    kind: "Dialectic",
    relations: {
      Empiricism: "Examines",
      Perspective: "Tests",
      Skepticism: "Challenges",
      Embodiment: "Compare",
      "Buddhist Logic": "Compare",
    },
    steps: [
      [
        "Thesis",
        "Suppose what you see directly is a mental picture of a table. How could you check the picture against the table itself?",
        "Empiricism",
      ],
      [
        "The difficulty",
        "If the very same picture could appear without a table, the proposal seems to leave the external object in doubt.",
        "Skepticism",
      ],
      [
        "Reid’s reply",
        "Walk around the table. Its apparent shape changes while you keep seeing the same object. Why treat the appearance as a separate object you must inspect first?",
        "Perspective",
      ],
      [
        "Two comparisons",
        "Reach for the edge and notice your grip. Compare the Buddhist distinction between perceiving a colour and judging that a cloth is red.",
        "Embodiment",
        "Buddhist Logic",
      ],
    ],
    changes: {
      Inherited: "The empiricist question of what sight supplies.",
      Challenged: "Placing a mental object between the perceiver and the table.",
      Introduced: "Reid’s account of direct perception through changing appearances.",
    },
  },
  embodiment: {
    kind: "Synthesis",
    relations: {
      Phenomenology: "Inherits",
      Habit: "Integrates",
      Perception: "Reframes",
      Capabilities: "Compare",
      Pragmatism: "Compare",
    },
    steps: [
      [
        "A room",
        "Describe a hallway from where you stand. The door appears within reach and the far wall beyond it.",
        "Phenomenology",
      ],
      [
        "A habit",
        "The lights go out. Your hand still finds the handle. Practice has given you a way around that requires no explicit measurements.",
        "Habit",
      ],
      [
        "A field of action",
        "Merleau-Ponty brings movement into the account of perception. The handle already appears as something to turn.",
        "Perception",
      ],
      [
        "A different body",
        "How does a step change someone’s opportunities to enter? Compare knowing what a tool is with knowing how to use it.",
        "Capabilities",
        "Pragmatism",
      ],
    ],
    changes: {
      Inherited: "Phenomenological attention to lived experience.",
      Challenged: "Describing perception independently of what a body can do.",
      Introduced: "An account of bodily habits that organize the perceived world.",
    },
  },
  "no-self": {
    kind: "Critique",
    relations: {
      Impermanence: "Examines",
      Control: "Tests",
      Memory: "Questions",
      Madhyamaka: "Extends",
      Compassion: "Applies",
    },
    steps: [
      [
        "A candidate",
        "Try identifying yourself with a feeling of contentment. The feeling can disappear while the rest of your day continues.",
        "Impermanence",
      ],
      [
        "A command",
        "Try to keep it by deciding it must stay. Early Buddhist inquiry asks whether something so resistant to command can serve as a secure self.",
        "Control",
      ],
      [
        "A memory",
        "You remember yesterday’s feeling. Does the connection between two experiences establish an unchanging owner of both?",
        "Memory",
      ],
      [
        "A wider challenge",
        "Nāgārjuna examines whether the parts themselves exist independently. Śāntideva asks what makes your future pain more urgent than someone else’s pain today.",
        "Madhyamaka",
        "Compassion",
      ],
    ],
    changes: {
      Inherited: "A search for security amid changing experiences.",
      Challenged: "Identifying a permanent self with body, feeling or awareness.",
      Introduced: "A method of examining each candidate for selfhood in turn.",
    },
  },
  compassion: {
    kind: "Synthesis",
    relations: {
      "Buddhist Ethics": "Inherits",
      "No Self": "Integrates",
      Perspective: "Reframes",
      Mohism: "Compare",
      "Animal Ethics": "Compare",
    },
    steps: [
      [
        "A response",
        "You step on a thorn. Your hand reaches down to help before you have time to ask which part of you hurts.",
        "Buddhist Ethics",
      ],
      [
        "A boundary",
        "Śāntideva asks why the hand helps the foot when the two are distinct. What makes them parts of one concern?",
        "No Self",
      ],
      [
        "A shift",
        "Imagine another person with the same thorn. If suffering gives you a reason to act, how much work should the word “mine” do?",
        "Perspective",
      ],
      [
        "How far?",
        "Compare Mohist concern for distant families. Would a creature’s inability to tell you about the pain weaken its claim to relief?",
        "Mohism",
        "Animal Ethics",
      ],
    ],
    changes: {
      Inherited: "A Buddhist commitment to relieving suffering.",
      Challenged: "Giving pain automatic priority solely because it belongs to oneself.",
      Introduced: "An argument for widening care by examining the boundary of self.",
    },
  },
  mohism: {
    kind: "Dialectic",
    relations: {
      Consistency: "Tests",
      Family: "Thesis",
      Consequences: "Antithesis",
      Confucianism: "Compare",
      Cosmopolitanism: "Compare",
    },
    steps: [
      [
        "Thesis",
        "A ruler gives priority to his own people as a parent might favour a child. Can that loyalty justify taking a neighbour’s land?",
        "Family",
      ],
      [
        "A contradiction",
        "The ruler punishes a thief for taking another person’s goods. Mozi asks why taking a whole territory earns praise.",
        "Consistency",
      ],
      [
        "Antithesis",
        "Count the harm to families on both sides. Inclusive care gives the losses across the border a place in the ruler’s decision.",
        "Consequences",
      ],
      [
        "Competing claims",
        "Compare the Confucian starting point in family relationships with the cosmopolitan appeal to shared humanity. What special duties survive either test?",
        "Confucianism",
        "Cosmopolitanism",
      ],
    ],
    changes: {
      Inherited: "The expectation that rulers protect those in their care.",
      Challenged: "Praising large-scale aggression while condemning smaller thefts.",
      Introduced: "A test of conduct that includes the consequences for other communities.",
    },
  },
  deliberation: {
    kind: "Synthesis",
    relations: {
      Democracy: "Inherits",
      "Critical Theory": "Draws on",
      Reasons: "Integrates",
      "Recognition Theory": "Tests",
      Capabilities: "Compare",
    },
    steps: [
      [
        "An invitation",
        "The council gives everyone a turn to discuss a bus closure. The meeting ends after the last bus. Who can stay to vote?",
        "Democracy",
      ],
      [
        "A hidden constraint",
        "A schedule can silence riders without anyone ordering them to leave. Critical theory asks how power operates through an ordinary arrangement.",
        "Critical Theory",
      ],
      [
        "A standard",
        "For Habermas, those affected must be able to challenge the reasons for a rule. What would give the riders that opportunity?",
        "Reasons",
      ],
      [
        "Beyond attendance",
        "Change the meeting time. Are riders now treated as credible witnesses? Can they afford to miss a shift to attend?",
        "Recognition Theory",
        "Capabilities",
      ],
    ],
    changes: {
      Inherited: "Democratic equality and the critique of hidden power.",
      Challenged: "Equating an invitation with an effective voice.",
      Introduced: "A test of legitimacy through the public exchange of reasons.",
    },
  },
  "recognition-theory": {
    kind: "Analysis",
    relations: {
      Status: "Identifies",
      "Critical Theory": "Draws on",
      Feminism: "Examines",
      Redistribution: "Distinguishes",
      Deliberation: "Tests",
    },
    steps: [
      [
        "A seat at the table",
        "Care workers receive higher wages. Managers continue to decide how long a visit should last without consulting them.",
        "Status",
      ],
      [
        "A pattern",
        "An individual manager might be courteous. The rule about who gets to decide can still prevent workers from participating as peers.",
        "Critical Theory",
      ],
      [
        "An assumption",
        "Who gets credited with expertise in care? Feminist criticism asks how familiar expectations about gender enter the answer.",
        "Feminism",
      ],
      [
        "Two levers",
        "Higher wages can free up time to attend a meeting. Changing who is heard can alter the decision. Fraser asks which barriers each reform removes.",
        "Redistribution",
        "Deliberation",
      ],
    ],
    changes: {
      Inherited: "Critical inquiry into social inequality.",
      Challenged: "Reducing every obstacle to participation to a shortage of money.",
      Introduced: "A distinction between unequal resources and unequal standing.",
    },
  },
  "anti-caste-thought": {
    kind: "Critique",
    relations: {
      "Inherited work": "Challenges",
      Equality: "Tests",
      Democracy: "Reframes",
      "Buddhist Ethics": "Develops",
      Capabilities: "Compare",
    },
    steps: [
      [
        "A rank",
        "A village assigns work by birth. Ambedkar asks what happens to workers when occupations carry inherited ranks and people cannot move between them.",
        "Inherited work",
      ],
      [
        "An equal vote",
        "Each adult receives one vote. After the election, some still cannot choose their work or associate on equal terms.",
        "Equality",
      ],
      [
        "A democratic test",
        "What would equality require in a workplace or a neighbourhood? The question extends democratic life into ordinary social relations.",
        "Democracy",
      ],
      [
        "A change of life",
        "Ambedkar turns to Buddhism for a shared ethical life. Compare the capabilities question of which futures a young person can actually pursue.",
        "Buddhist Ethics",
        "Capabilities",
      ],
    ],
    changes: {
      Inherited: "The democratic promise of equal citizenship.",
      Challenged: "The claim that political equality alone undoes inherited hierarchy.",
      Introduced: "An account of social democracy that reaches everyday relations.",
    },
  },
  counterfactuals: {
    kind: "Analysis",
    relations: {
      "Modal Logic": "Draws on",
      Similarity: "Ranks",
      Alternatives: "Compares",
      Causation: "Applies",
      Abduction: "Compare",
    },
    steps: [
      [
        "A possibility",
        "You missed the train. Imagine a day when you leave five minutes earlier and a day when the train runs late. Both let you catch it.",
        "Modal Logic",
      ],
      [
        "Hold one change fixed",
        "Ask specifically what would have happened had you left earlier. Now compare an ordinary trip with one where the station closes unexpectedly.",
        "Alternatives",
      ],
      [
        "A ranking",
        "Lewis asks which possibilities most closely resemble what actually happened while satisfying the condition. Why introduce a station closure without a reason?",
        "Similarity",
      ],
      [
        "Two questions",
        "Did the delay at home cause the missed train? Compare changing one condition in imagination with proposing an explanation for what actually happened.",
        "Causation",
        "Abduction",
      ],
    ],
    changes: {
      Inherited: "A language for reasoning about alternative possibilities.",
      Challenged: "Using any convenient possible outcome to answer a “would” question.",
      Introduced: "A way to evaluate counterfactuals through comparative similarity.",
    },
  },
  "formal-proof": {
    kind: "Critique",
    relations: {
      Axioms: "Specifies",
      Deduction: "Tests",
      Logicism: "Questions",
      Computability: "Distinguishes",
      "Model Theory": "Compare",
    },
    steps: [
      [
        "A starting list",
        "Specify axioms and rules precisely enough for a checker to recognize a legitimate proof.",
        "Axioms",
      ],
      [
        "A local test",
        "The checker can inspect each line of a submitted derivation. What should it do when no one has supplied a proof?",
        "Deduction",
      ],
      [
        "A limit",
        "Gödel shows that a consistent, effectively axiomatized system strong enough for arithmetic leaves some sentences neither provable nor refutable within it.",
        "Logicism",
      ],
      [
        "Two distinctions",
        "Checking a proof differs from deciding every case. Compare what follows by formal rules with what is true in a particular interpretation.",
        "Computability",
        "Model Theory",
      ],
    ],
    changes: {
      Inherited: "The ambition to put arithmetic on explicit logical foundations.",
      Challenged: "Inferring completeness from the ability to check each proof.",
      Introduced: "A precise limit on what a single such system can settle.",
    },
  },
  "school-of-names": {
    kind: "Dialectic",
    relations: {
      Classification: "Thesis",
      Reference: "Antithesis",
      Disagreement: "Distinguishes",
      "Predicate Logic": "Compare",
      Daoism: "Compare",
    },
    steps: [
      [
        "Thesis",
        "A white horse clearly belongs among horses. Why would anyone dispute that a white horse is a horse?",
        "Classification",
      ],
      [
        "Antithesis",
        "Offer a black horse to someone who requested a horse. Then make the same offer to someone who requested a white horse. Only one request is met.",
        "Reference",
      ],
      [
        "The ambiguity",
        "The dialogue associated with Gongsun Long invites us to ask whether the two expressions cover exactly the same things or whether one class includes the other.",
        "Disagreement",
      ],
      [
        "Two comparisons",
        "Predicate logic can separate inclusion from equality. The Zhuangzi asks when our confidence in a verbal distinction becomes a trap.",
        "Predicate Logic",
        "Daoism",
      ],
    ],
    changes: {
      Inherited: "Ordinary practices of naming and sorting.",
      Challenged: "Treating two descriptions as interchangeable because both fit one animal.",
      Introduced: "A puzzle about what it means for names to agree.",
    },
  },
  "common-sense": {
    kind: "Dialectic",
    relations: {
      Perception: "Examines",
      Memory: "Extends",
      Skepticism: "Challenges",
      "First principles": "Grounds",
      Fallibilism: "Qualifies",
    },
    steps: [
      [
        "Thesis",
        "A skeptic asks you to prove sight is reliable before accepting that there is a tree outside.",
        "Skepticism",
      ],
      [
        "A test",
        "Walk outside to check. You have used sight again, perhaps along with touch. What could count as evidence if every faculty first needed proof?",
        "Perception",
      ],
      [
        "Antithesis",
        "Even an argument for reliability requires remembering its earlier steps. Reid argues that inquiry begins with some trust in our faculties.",
        "Memory",
      ],
      [
        "Room for doubt",
        "Ordinary perception can serve as a starting point. A reflection in the glass gives you a particular reason to check again. How is that different from doubting all sight?",
        "First principles",
        "Fallibilism",
      ],
    ],
    changes: {
      Inherited: "The skeptic’s demand for reasons.",
      Challenged: "Requiring an independent proof of every faculty at once.",
      Introduced: "A defence of basic commitments that make inquiry possible.",
    },
  },
  "moral-attention": {
    kind: "Analysis",
    relations: {
      "First impressions": "Examines",
      "Self-scrutiny": "Questions",
      Description: "Revises",
      "Virtue Ethics": "Compare",
      Compassion: "Compare",
    },
    steps: [
      [
        "A verdict",
        "In Murdoch’s example, a mother-in-law treats a younger woman politely while privately dismissing her as vulgar. What might an observer miss?",
        "First impressions",
      ],
      [
        "A suspicion",
        "The older woman considers her own jealousy. Could a wish to feel superior be shaping which details she notices?",
        "Self-scrutiny",
      ],
      [
        "A second description",
        "What looked like vulgarity might be spontaneity. She tests the new description against the person before her. Has a moral change already occurred?",
        "Description",
      ],
      [
        "A practice",
        "Compare the work of forming a virtue with learning to notice another person’s strengths. How could a fairer judgment change what you feel for them?",
        "Virtue Ethics",
        "Compassion",
      ],
    ],
    changes: {
      Inherited: "The concern to judge another person justly.",
      Challenged: "Measuring moral progress only by visible changes in conduct.",
      Introduced: "Attention as a form of moral work in its own right.",
    },
  },
};

export function bankLabels(id: string) {
  return banks[developments[id].kind];
}
