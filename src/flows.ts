import { categories } from "./categories.ts";

// The sequence is thematic. Only the separately curated map edges assert influence.
type Flow = {
  title: string;
  theme: string;
  question: string;
  steps: [number, string, string][];
};
export const flows: Flow[] = [
  {
    ...categories[0],
    steps: [
      [
        0,
        "A shared source",
        "Thales asks whether the diversity of nature can be traced to a single underlying element. Looking to water turns explanation from myth toward natural principle.",
      ],
      [
        1,
        "The boundless",
        "If one definite element dominated everything, Anaximander asks, how could its opposites survive? He traces changing things to an indefinite source he calls the apeiron.",
      ],
      [
        4,
        "Number as structure",
        "Pythagoras and his followers noticed that musical harmonies obey simple numerical ratios and asked whether mathematical order structures the whole cosmos.",
      ],
      [2, "Order in change", "A river endures through the movement of its water. Change itself can sustain a pattern."],
      [
        5,
        "Being and becoming",
        "Parmenides presses the opposite difficulty. If something comes to be, must it come from what is not?",
      ],
      [
        66,
        "A self in motion",
        "A body changes, and so do feelings and perceptions. The Buddha asks whether any of these changing processes can be identified as a permanent self under our control.",
      ],
      [
        129,
        "A share of everything",
        "Anaxagoras explains growth by asking what food already contains. A change in which ingredients predominate can make something new appear.",
      ],
      [
        127,
        "Crossing the gap",
        "Zeno asks how a runner can finish a race if every stretch of track still to cross can be divided again.",
      ],
      [
        128,
        "Four enduring roots",
        "For Empedocles a bone can form and dissolve while the earth, water, air and fire that made it survive.",
      ],
      [
        130,
        "Room to move",
        "Leucippus gives empty space a job. Without gaps between solid atoms, they could never move into new arrangements.",
      ],
      [
        23,
        "Atoms and the void",
        "Democritus argues that sweet, bitter and color belong to convention; in reality there are only indivisible atoms moving and recombining in empty space.",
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
        62,
        "The use of emptiness",
        "The Daodejing points to the hollow hub of a wheel. An absence can be as important to what something does as the material we can touch.",
      ],
      [
        103,
        "Atoms and the swerve",
        "Lucretius pictures a wholly material cosmos of atoms falling and swerving in void, leaving room for novelty and freedom without divine intervention.",
      ],
      [
        15,
        "The Logos as blueprint",
        "Philo of Alexandria compares the divine Logos to an architect’s plan, bridging Greek accounts of intelligible form with biblical creation.",
      ],
      [
        68,
        "Dependent arising",
        "Nāgārjuna asks what it would mean for a thing to exist entirely on its own. If it depended on nothing, how could conditions ever bring it about or change it?",
      ],
      [
        25,
        "The One",
        "Plotinus asks why there are many forms at all. He traces their unity to a source beyond even intellect.",
      ],
      [
        155,
        "The work of absence",
        "Wang Bi asks how what has no determinate shape can ground the many shapes we encounter.",
      ],
      [
        250,
        "Ritual and ascent",
        "If the human soul descends completely into the material world, thought alone cannot lift it back. Iamblichus gives sacred ritual a role in reuniting the soul with the divine.",
      ],
      [
        156,
        "Spontaneous emergence",
        "Guo Xiang questions the need for an independent maker behind the changing world.",
      ],
      [
        211,
        "Return to the source",
        "Proclus treats dependence as an enduring relation. Even after something comes to be, its activity is directed back toward the source of its being.",
      ],
      [
        85,
        "Eternity and time",
        "In The Consolation of Philosophy, Boethius distinguishes unending time from eternity—possessing a whole life at once—to ask how divine foreknowledge leaves room for free choice.",
      ],
      [
        251,
        "A cosmos with a beginning",
        "If the world had existed forever, an infinite number of days would already have elapsed. Philoponus argues against an eternal universe and proposes that a thrown object keeps moving through an impressed force.",
      ],
      [
        252,
        "Harmony in the cosmos",
        "Simplicius defends the eternity of the world against Philoponus and reads Plato and Aristotle as expressing a deeper agreement beneath their verbal disputes.",
      ],
      [
        229,
        "A world in a moment",
        "Zhiyi’s three thousand realms express how each state of mind includes possibilities usually associated with quite different states.",
      ],
      [
        230,
        "Parts that depend on wholes",
        "A building needs its rafters, but the building also makes a piece of timber a rafter. Fazang explores dependence in both directions.",
      ],
      [
        72,
        "Nonduality",
        "Śaṅkara argues that the distinction we ordinarily draw between our deepest self and Brahman rests on a misunderstanding. Knowledge can undo it.",
      ],
      [
        239,
        "Universal Buddhahood",
        "Saichō defends the Lotus Sutra’s claim that every sentient being shares Buddha-nature, rejecting doctrines that permanently divide beings into fixed spiritual ranks.",
      ],
      [
        137,
        "The source of unity",
        "Al-Kindi reasons from the mixture of unity and multiplicity in ordinary things to a cause that is wholly one.",
      ],
      [
        253,
        "Four divisions of nature",
        "Eriugena maps all reality as a single cycle of nature—from God as uncreated creator, through the primordial causes and created world, back to God as final rest.",
      ],
      [
        27,
        "Essence and existence",
        "Avicenna separates two questions. What is this thing? What accounts for its existing at all?",
      ],
      [
        159,
        "Movement and stillness",
        "Zhou Dunyi traces the emergence of diverse things to the interplay of activity and stillness.",
      ],
      [
        216,
        "Spiritual matter",
        "If a thing can receive a form, must there be something in it that receives that form? Ibn Gabirol follows this question beyond the physical world.",
      ],
      [
        93,
        "The ontological argument",
        "In the Proslogion, Anselm argues that conceiving of a greatest possible being already implies its existence in reality, not merely in thought.",
      ],
      [
        73,
        "Unity with difference",
        "For Rāmānuja, a body depends on a self without being identical to it. He uses this relationship to explain how a diverse world can belong to one ultimate reality.",
      ],
      [
        64,
        "Pattern and material force",
        "Zhu Xi asks how different things can share an intelligible order. He distinguishes the pattern of a thing from the material force through which that pattern takes shape.",
      ],
      [
        140,
        "Divine self-disclosure",
        "Ibn Arabi asks how the variety of the world can express the unity of its divine source.",
      ],
      [
        76,
        "Being and time",
        "Dōgen asks us to consider a mountain, a bamboo stalk or a person as an expression of time. Time is woven into what each thing is.",
      ],
      [
        325,
        "One intellect",
        "Siger of Brabant asks whether understanding belongs to each person or to a single intellect shared by all. He treats the unity of the intellect as a philosophical conclusion drawn from Aristotle and Averroes.",
      ],
      [
        30,
        "The act of existing",
        "Aquinas takes up Avicenna’s distinction. In created things, existence is something received. In God, essence and existence coincide.",
      ],
      [
        227,
        "Difference that endures",
        "For Madhva, the difference between two souls belongs to reality itself. Greater knowledge can reveal the relation between them without dissolving it.",
      ],
      [
        99,
        "Haecceity and being",
        "Duns Scotus asks what makes an individual this unique thing rather than another of the same kind, answering with haecceity while arguing that being applies univocally across God and creatures.",
      ],
      [
        256,
        "Coincidence of opposites",
        "Stretch a circle until its radius is infinite, and its curved rim becomes a straight line. Cusanus uses mathematical limits to suggest how distinctions that hold in finite things coincide in the infinite.",
      ],
      [
        257,
        "The soul as cosmic bond",
        "Ficino places the rational soul at the midpoint of creation, linking timeless intelligible forms with changing material bodies.",
      ],
      [
        326,
        "Hidden powers and vanity",
        "Agrippa gathers natural, celestial and ceremonial magic into one philosophy, then asks how much of learned inquiry is vanity when it loses sight of divine wisdom.",
      ],
      [
        33,
        "Mind and matter",
        "Descartes distinguishes thinking from occupying space. A new puzzle follows. How can a thought move a body?",
      ],
      [
        143,
        "Mental causation",
        "Elisabeth asks what power an immaterial mind could have to change the direction of moving matter.",
      ],
      [
        144,
        "Matter in motion",
        "Cavendish explains coordinated natural activity through matter that moves and perceives on its own.",
      ],
      [
        145,
        "Degrees of spirit",
        "Conway imagines a living continuum in which creatures can grow more bodily or more spiritual.",
      ],
      [
        34,
        "One substance",
        "Spinoza rejects the split between substances. Thought and extension are two ways of understanding one reality.",
      ],
      [
        173,
        "God as sole cause",
        "Malebranche denies that bodies or minds move one another directly; every regular sequence is sustained by divine agency.",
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
        149,
        "The active self",
        "Fichte starts from an act of self-awareness and asks how an independent world can appear to a subject.",
      ],
      [
        43,
        "Reality as a process",
        "Hegel challenges a fixed boundary between thought and reality. In his account, contradictions within a way of thinking drive its development.",
      ],
      [
        150,
        "Productive nature",
        "Schelling sees a common history behind the forces that shape nature and the activity of a conscious mind.",
      ],
      [
        119,
        "The world as Will",
        "Schopenhauer argues that beneath every appearance lies a restless, striving Will, making desire and suffering woven into existence itself.",
      ],
      [
        151,
        "Human predicates",
        "Feuerbach asks what remains of the idea of God once we remove every attribute drawn from human experience.",
      ],
      [
        290,
        "A divided mind",
        "Freud treats an ordinary dream as a clue to mental activity that the dreamer cannot report directly while awake.",
      ],
      [
        185,
        "Lived time",
        "A clock places instants side by side. In experience the past colors the present, so even a repeated note can sound different.",
      ],
      [
        186,
        "A world of occasions",
        "Each event takes up a settled past and adds something to what later events can inherit. Continuity emerges from this succession.",
      ],
      [
        187,
        "The moving present",
        "Earlier and later stay fixed. McTaggart asks whether a world described entirely by those relations could contain genuine change.",
      ],
      [
        78,
        "Before subject and object",
        "Nishida asks whether experience begins with a ready-made subject facing an object. He looks instead to the undivided activity from which that contrast emerges.",
      ],
      [
        50,
        "Logical atomism",
        "Russell takes analysis in another direction. Can complex facts be understood by finding their simplest constituents?",
      ],
      [
        288,
        "Consciousness in matter",
        "Aurobindo interprets the emergence of mind as the unfolding of a capacity already present in the material world.",
      ],
      [
        88,
        "Wonder at existence",
        "In Orthodoxy, Chesterton argues that treating the world’s order as mere mechanical habit blinds us to the astonishment that anything exists at all.",
      ],
      [
        291,
        "Compensating dreams",
        "Jung interprets some dreams as counterweights to a conscious picture of the self that has become too narrow.",
      ],
      [
        188,
        "A growing past",
        "On the growing block view, the arrival of a new event increases the sum of what exists without removing any earlier event.",
      ],
      [
        115,
        "The question of Being",
        "In Being and Time, Heidegger asks what it means to be at all, beginning with human existence as already immersed in a meaningful world.",
      ],
      [
        247,
        "The problem of contingency",
        "Kuki examines the encounter that had no necessity of occurring yet alters a life, asking how contingency belongs to reality alongside necessity.",
      ],
      [
        87,
        "Myth and sub-creation",
        "In On Fairy-Stories, Tolkien argues that inventing coherent secondary worlds does not escape reality; it mirrors creation and helps us see familiar things afresh.",
      ],
      [
        237,
        "From nihilism to emptiness",
        "Nishitani asks whether the sense that nothing matters still assumes a self standing apart from the world to judge it.",
      ],
      [
        292,
        "An image of unity",
        "Lacan asks how an external image can organize a sense of self even as it conceals the disarray of bodily experience.",
      ],
      [
        167,
        "Embodied perception",
        "Merleau-Ponty argues that our body is not an object among others, but the living standpoint through which a world appears at all.",
      ],
      [
        207,
        "Productive difference",
        "We often begin with fixed objects and list their differences. Deleuze asks how differences in intensity give rise to distinct forms in the first place.",
      ],
      [
        276,
        "One role, many bodies",
        "The early Putnam asks whether the same mental state could be realized in many kinds of physical material.",
      ],
      [
        279,
        "Rules and meaning",
        "Searle argues that a program specifies how to manipulate symbols while leaving open what gives them meaning.",
      ],
      [
        275,
        "A point of view",
        "Nagel asks whether a description that leaves out every particular point of view can capture an experience that belongs to one.",
      ],
      [
        190,
        "Ways things could be",
        "Lewis explains possibility by asking what happens somewhere in the plurality of worlds. Necessity requires holding across them all.",
      ],
      [
        294,
        "Drawing a bodily boundary",
        "Kristeva examines the role of disgust in maintaining a distinction between what belongs to the self and what must be expelled.",
      ],
      [
        195,
        "What matters in survival",
        "Psychological continuity can branch. If both successors remember your life, concern for the future may reach beyond strict identity.",
      ],
      [
        278,
        "The explanatory gap",
        "Chalmers asks what could connect an account of the functions a brain performs to the felt quality of an experience.",
      ],
      [
        277,
        "No final screening",
        "Dennett challenges the idea that there must be one place where the brain’s many discriminations become a finished experience.",
      ],
    ],
  },
  {
    ...categories[1],
    steps: [
      [
        131,
        "The human measure",
        "Protagoras tests whether a judgment about how something feels can be corrected by another observer.",
      ],
      [
        132,
        "Persuasive speech",
        "Gorgias shows how words can produce conviction even when a listener lacks firsthand knowledge.",
      ],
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
        135,
        "Living with uncertainty",
        "Reports about Pyrrho raise the possibility that tranquility follows when we loosen our grip on fixed judgments.",
      ],
      [
        63,
        "The butterfly’s perspective",
        "Zhuangzi’s dream reverses the usual question. What gives the waking person authority to decide which experience is the real one?",
      ],
      [
        102,
        "Weighing what is probable",
        "Cicero defends Academic skepticism as a practical discipline: when certainty escapes us, comparing rival arguments still guides reasonable action.",
      ],
      [
        136,
        "Suspending judgment",
        "Sextus sets rival arguments side by side. When neither outweighs the other, the skeptic leaves the question open.",
      ],
      [
        209,
        "A stumbling block in the text",
        "An apparent impossibility can be evidence about how a passage asks to be read. Origen tests a literal interpretation against the rest of the narrative.",
      ],
      [
        26,
        "Illumination",
        "How can a changing mind recognize an unchanging truth? Augustine turns inward and asks what role divine illumination plays.",
      ],
      [
        69,
        "Dreams and appearances",
        "Vasubandhu notes that a dream can present an orderly world. How much can we conclude about external objects from the way experience is organized?",
      ],
      [
        70,
        "Perception and concepts",
        "Dignāga separates a particular flash of color from the judgment that it is a blue flower. What does perception supply before we classify what we see?",
      ],
      [
        212,
        "The limits of naming",
        "Calling God wise may import the limits of human wisdom. Withdrawing the description can check that error without supplying a better definition.",
      ],
      [
        75,
        "Sudden awakening",
        "The Platform Sutra associates Huineng with seeing one’s nature directly. What kind of understanding can emerge in a moment rather than accumulate one lesson at a time?",
      ],
      [
        224,
        "Trust before verification",
        "A demand for independent proof of every belief threatens an endless regress. Kumārila gives a special role to evidence that exposes an error.",
      ],
      [
        234,
        "Embodied understanding",
        "For Kūkai, a practitioner can discover the meaning of a teaching through the coordinated activity of voice, hands and imagination.",
      ],
      [
        214,
        "Knowledge by report",
        "Much of what we know comes from other people. Saadia asks how perception and reasoning can establish when a report deserves trust.",
      ],
      [
        232,
        "Learning case by case",
        "Cheng Yi asks students to look for order in conduct, texts and everyday encounters. Sustained investigation can bring scattered insights together.",
      ],
      [
        28,
        "The limits of certainty",
        "Al-Ghazali questions the reliability of the senses and even the reach of reason. His account of recovered confidence gives divine light a central role.",
      ],
      [
        215,
        "A community as witness",
        "Halevi contrasts the reach of an abstract argument with the authority a community gives to an event it remembers together.",
      ],
      [
        139,
        "Learning in solitude",
        "Ibn Tufayl imagines how far observation and reflection could take someone raised without human language.",
      ],
      [
        108,
        "Reason and revelation",
        "In The Decisive Treatise, Averroes argues that truth cannot contradict truth, defending demonstrative philosophy alongside careful scriptural interpretation.",
      ],
      [
        64,
        "Investigating things",
        "Zhu Xi recommends sustained inquiry into concrete cases. Understanding a principle in a familiar relationship prepares us to recognize it elsewhere.",
      ],
      [
        233,
        "The learner’s motives",
        "A reader seeking prestige and one seeking to act rightly can study the same words. Lu asks how the aim of study shapes what the reader comes to know.",
      ],
      [
        98,
        "Divine illumination",
        "In The Journey of the Mind to God, Bonaventure argues that certain knowledge of unchanging truths depends on the mind’s participation in eternal light.",
      ],
      [
        322,
        "Light and experience",
        "Grosseteste treats light as the first bodily form and asks how mathematics and experience together can certify what a demonstration claims about nature.",
      ],
      [
        323,
        "Looking at particulars",
        "Albert paraphrases Aristotle while insisting that natural philosophy answer to observation, including plants, stones and animals he has examined himself.",
      ],
      [
        324,
        "Experimental science",
        "In the Opus maius, Roger Bacon argues that authority without experience cannot certify a conclusion, and that experiment can test what demonstration leaves uncertain.",
      ],
      [
        255,
        "Appearances in motion",
        "A sailor on a smoothly moving ship sees the shore drift past. Oresme argues that everyday observation alone cannot settle whether the sky turns around the Earth or the Earth rotates on its axis.",
      ],
      [
        242,
        "Seeing from the audience’s eyes",
        "Zeami teaches the actor to cultivate detached sight, observing one’s own posture and timing from the spectators’ vantage point rather than from private feeling alone.",
      ],
      [
        256,
        "Learned ignorance",
        "A polygon with more and more sides approaches a circle without ever becoming one. Cusanus argues that recognizing the exact limits of finite measurement is itself a form of wisdom.",
      ],
      [
        65,
        "Knowing and acting",
        "Wang Yangming asks whether someone who can describe filial care but never practices it really understands it. Genuine moral knowledge is already active.",
      ],
      [
        327,
        "A chemical workshop",
        "Paracelsus rejects much university medicine and reads the body and its remedies through salt, sulfur and mercury rather than through Galen’s commentary tradition alone.",
      ],
      [
        328,
        "Defending Galen",
        "Erastus asks what public evidence a physician should demand before abandoning Aristotelian and Galenic medicine for Paracelsus’s appeal to secret causes.",
      ],
      [
        112,
        "What do I know?",
        "Montaigne revives ancient skepticism in his Essays, showing how custom and pride distort our certainty and urging intellectual humility.",
      ],
      [
        113,
        "Idols of the mind",
        "In the Novum Organum, Bacon diagnoses recurring mental biases and outlines systematic induction to test nature rather than rely on authority.",
      ],
      [
        33,
        "Methodical doubt",
        "Descartes deliberately suspends beliefs that might be false. The very act of doubting gives him a starting point.",
      ],
      [
        265,
        "Inherited belief",
        "The Hatata asks why being raised among believers should count as evidence for what they believe.",
      ],
      [
        94,
        "Reasons of the heart",
        "In the Pensées, Pascal argues that first principles are grasped by intuition rather than demonstration, and uses his wager to show how practical stakes enter belief under uncertainty.",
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
        270,
        "A kitchen experiment",
        "Sor Juana notices how heat changes an egg. Who gets recognized as a student of nature depends in part on where the experiment takes place.",
      ],
      [
        174,
        "Knowing what we make",
        "Vico argues that human beings grasp history, language and law from the inside because human activity created them.",
      ],
      [
        37,
        "The object of knowledge",
        "Berkeley asks how an idea could resemble something wholly outside experience. He identifies sensible objects with collections of ideas.",
      ],
      [
        77,
        "The limits of an answer",
        "Hakuin’s kōans invite a student to demonstrate understanding. A clever explanation memorized from a teacher may leave the original difficulty untouched.",
      ],
      [
        147,
        "Testing hypotheses",
        "Du Châtelet gives conjecture a disciplined role in discovering which experiments to try next.",
      ],
      [
        38,
        "The problem of induction",
        "Hume asks what warrants projecting past regularities into the future. Appealing to past successes already assumes the principle at stake.",
      ],
      [
        177,
        "Direct perception",
        "Reid challenges the theory of ideas by arguing that sensation immediately acquaints us with external objects rather than mental copies.",
      ],
      [
        40,
        "Conditions of experience",
        "Kant replies that the mind contributes rules, including causality, that let us experience an objective succession of events.",
      ],
      [
        245,
        "Knowing mono no aware",
        "Norinaga treats literary responsiveness as a form of knowing: to grasp the poignancy of things requires feeling them directly rather than forcing them under abstract moral formulas.",
      ],
      [
        96,
        "The art of interpretation",
        "Schleiermacher turns epistemology toward understanding texts and speech, showing how grasping a part depends on anticipating the whole in a hermeneutic circle.",
      ],
      [
        219,
        "Converging reasons",
        "Several independent clues can warrant assent together. Newman asks how we judge when the combined evidence is sufficient without a rule that covers every case.",
      ],
      [
        120,
        "Pragmatic inquiry",
        "Peirce links the meaning of a concept to its conceivable practical consequences and treats truth as the long-run convergence of fallible inquiry.",
      ],
      [
        121,
        "The will to believe",
        "James asks when a forced, momentous choice justifies committing to a belief before conclusive evidence arrives.",
      ],
      [
        316,
        "Common grace",
        "Bavinck argues that sin distorts human judgment without destroying the ability to discover truth. That gives Christians a theological reason to study the work of people outside the church.",
      ],
      [
        114,
        "Back to the things themselves",
        "Husserl brackets everyday assumptions to examine how perception, memory and meaning actually appear to consciousness.",
      ],
      [
        122,
        "Learning from experience",
        "Dewey rejects the spectator view of knowledge, treating inquiry as active experimentation aimed at resolving real problems.",
      ],
      [
        52,
        "Double consciousness",
        "Du Bois brings the social position of the knower into focus. How does racial domination shape the ways people understand themselves?",
      ],
      [
        179,
        "Two hands",
        "When a skeptical argument conflicts with something you know well, which side owes the other an explanation?",
      ],
      [
        101,
        "Revelation over natural theology",
        "Barth challenges the claim that unaided human reason can climb from nature to God, insisting that theology starts from God’s own self-disclosure.",
      ],
      [
        51,
        "Background certainties",
        "In On Certainty, Wittgenstein asks what must stand fast for doubt and investigation to make sense in the first place.",
      ],
      [
        203,
        "Learning to look",
        "A camera can slow a gesture or magnify a detail. New techniques of seeing can make familiar actions available for investigation.",
      ],
      [
        289,
        "Following a teacher",
        "Krishnamurti asks how far instruction can take a student toward an insight that each person must arrive at independently.",
      ],
      [
        204,
        "Situated inquiry",
        "The division of labor shapes which facts reach a researcher’s desk. Examining those conditions becomes part of understanding the evidence.",
      ],
      [
        248,
        "Logic of the imagination",
        "Miki argues that myth, technology and institutions arise through the creative imagination, which mediates between bodily feeling and conceptual reason in history.",
      ],
      [
        86,
        "Reason and naturalism",
        "In Miracles, Lewis asks whether human reasoning can be trusted if every thought is explained solely by non-rational physical causes.",
      ],
      [
        118,
        "Fusion of horizons",
        "In Truth and Method, Gadamer argues that understanding a text or tradition happens through dialogue between its horizon and our own.",
      ],
      [
        189,
        "Knowing how",
        "A cyclist can balance without stating any rules of balance. Ryle asks whether exercising a skill always requires first consulting a proposition.",
      ],
      [
        123,
        "Falsifiability",
        "Popper argues that what makes a theory scientific is not finding confirmations, but sticking its neck out to possible refutation.",
      ],
      [
        166,
        "A web of belief",
        "Quine argues that even a stubborn observation rarely determines by itself which part of a theory must change.",
      ],
      [
        272,
        "Ideas in transit",
        "Zea reads Mexican positivism through the problems its advocates hoped to solve. A familiar doctrine can do unfamiliar work.",
      ],
      [
        89,
        "Presuppositions and truth",
        "In The God Who Is There, Schaeffer argues that every worldview rests on basic assumptions and asks whether a philosophy can be lived out consistently in daily life.",
      ],
      [
        183,
        "Interpreting strangers",
        "A translator needs a starting point. Taking speakers to be broadly right about their surroundings makes particular mistakes intelligible.",
      ],
      [
        124,
        "Paradigm shifts",
        "Kuhn shows how scientific communities work within shared paradigms until accumulating anomalies spark a conceptual revolution.",
      ],
      [
        208,
        "Justifying knowledge",
        "A measurement of efficiency can guide a choice of means. Can it also tell a community which questions deserve an answer?",
      ],
      [
        170,
        "Power and knowledge",
        "Foucault examines how historical regimes of classification and expertise determine which claims count as true or normal.",
      ],
      [
        295,
        "Right by accident",
        "Gettier separates the reason a belief is held from the fact that makes it true. The two can come apart even when the believer reasons well.",
      ],
      [
        319,
        "Learning from consensus",
        "Oden tests a reading of scripture against interpreters separated by centuries and cultures. Which assumptions might readers in one place share without realizing it?",
      ],
      [
        266,
        "Thinking across languages",
        "Wiredu uses translation to test whether a puzzle belongs to the world or to one way of talking about it.",
      ],
      [
        318,
        "Properly basic belief",
        "A memory can give you reason to believe you ate breakfast without an argument about the reliability of memory. Plantinga asks whether belief in God can have the same starting point.",
      ],
      [
        320,
        "Cumulative evidence",
        "For Swinburne, a fact can count in favor of theism even if it leaves theism improbable. The first question is whether learning that fact raises the probability at all.",
      ],
      [
        296,
        "Telling the difference",
        "Goldman asks whether a perceiver can discriminate the actual scene from relevant alternatives that would mislead them.",
      ],
      [
        90,
        "Natural theology and reason",
        "Sproul defends the classical view that human reason can recognize objective order in creation, preparing the ground for faith rather than bypassing logic.",
      ],
      [
        317,
        "Three perspectives",
        "Frame calls the rule, the situation and the person judging it the normative, situational and existential perspectives. How can you know which rule applies before you understand the facts?",
      ],
      [
        297,
        "Success through skill",
        "Sosa calls a belief apt when the thinker gets it right because of the competence exercised in forming it.",
      ],
      [
        269,
        "Whose claim?",
        "Hountondji asks what evidence of disagreement disappears when an observer reconstructs a single collective worldview.",
      ],
      [
        268,
        "Arguments in conversation",
        "Oruka’s interviews make it possible to ask a second question of someone who has just explained a received belief.",
      ],
      [
        299,
        "Beginning with knowledge",
        "Williamson asks how much we can explain about belief and evidence by taking knowledge as our starting point.",
      ],
      [
        298,
        "Unequal credibility",
        "Fricker asks how prejudice can distort an audience’s judgment before it has weighed the evidence a speaker offers.",
      ],
    ],
  },
  {
    ...categories[2],
    steps: [
      [
        12,
        "Discerning judgment",
        "In the traditions gathered around Solomon, wisdom is not abstract theory but the practical discernment to see what a dispute or moment calls for.",
      ],
      [
        67,
        "How far does nonviolence reach?",
        "The Jain commitment to nonviolence extends moral attention to the smallest living beings. Even an ordinary step can demand care.",
      ],
      [
        57,
        "Learning to care",
        "For Confucius, practicing a ritual gives concern for others a concrete form. A flawless gesture without humaneness misses its point.",
      ],
      [
        66,
        "Intention and suffering",
        "The Buddha directs attention to the intention behind an act. Training attention can change the craving and hostility from which harmful actions arise.",
      ],
      [
        3,
        "Care of the soul",
        "Socrates asks whether doing wrong harms the wrongdoer more deeply than suffering it harms the victim.",
      ],
      [
        16,
        "Virtue as self-sufficiency",
        "Antisthenes holds that virtue is enough for a good life, needing no wealth or reputation once a person has Socratic strength of character.",
      ],
      [
        134,
        "Pleasure and independence",
        "Aristippus tests self-command by asking whether someone who enjoys a comfort can also do without it.",
      ],
      [
        133,
        "The work of friendship",
        "Xenophon’s Socrates asks what qualities we must develop to earn the friendship we seek.",
      ],
      [
        7,
        "Character through practice",
        "For Aristotle we become just by doing just things. Practical wisdom helps us see what a particular situation calls for.",
      ],
      [
        17,
        "Living according to nature",
        "Diogenes of Sinope puts self-sufficiency on public display, challenging citizens to ask which conventions actually serve a free life.",
      ],
      [
        18,
        "Freedom in simplicity",
        "Crates of Thebes gives away his fortune to practice Cynic philosophy in the streets, treating detachment from status as a source of cheerfulness and candor.",
      ],
      [
        19,
        "Choosing philosophy",
        "Hipparchia defends her decision to study and argue in public, asking why time spent on education should count as a loss.",
      ],
      [
        58,
        "The sprouts of virtue",
        "Mencius finds an unplanned impulse to help in the sight of a child in danger. The next question is how to extend that concern beyond the immediate encounter.",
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
        21,
        "Willing consent to order",
        "In his Hymn to Zeus, Cleanthes asks how human beings can align their choices with a rational cosmos rather than resist what reason requires.",
      ],
      [
        59,
        "Virtue as an achievement",
        "Xunzi challenges the image of a sprout. Teachers and rituals reshape spontaneous desires much as a craftsperson straightens bent wood.",
      ],
      [
        13,
        "Living with fleetingness",
        "Qohelet tests wealth, toil and reputation against the brevity of life, commending honest enjoyment of ordinary work and companionship.",
      ],
      [
        14,
        "Wisdom in everyday conduct",
        "Ben Sira brings moral judgment into ordinary exchanges. How should one speak about an absent friend or respond to a request for help?",
      ],
      [
        104,
        "Practicing steadiness",
        "Seneca turns Stoicism into everyday counsel on anger, time and mortality, asking how to live attentively before life slips away.",
      ],
      [
        304,
        "Who learns virtue?",
        "Musonius asks parents who want their daughters to be just and courageous why they would reserve philosophical training for their sons.",
      ],
      [
        306,
        "Educating desire",
        "For Plutarch, the work of forming character goes beyond resisting temptation. With practice, our feelings can come to support a sound decision.",
      ],
      [
        105,
        "What is up to us",
        "Epictetus divides everything into what lies in our power and what does not, locating freedom in how we examine our impressions.",
      ],
      [
        305,
        "Circles of concern",
        "Hierocles invites us to practice treating distant people as we would those a little closer to home. The exercise extends care outward one relationship at a time.",
      ],
      [
        106,
        "Daily self-examination",
        "In his Meditations, Marcus Aurelius trains himself to meet injustice and hardship with restraint, duty and compassion for fellow citizens.",
      ],
      [
        210,
        "Unfinished virtue",
        "A finish line makes sense for a race. Gregory asks whether love of the good can have a point beyond which further growth would be a defect.",
      ],
      [
        26,
        "Ordered love",
        "Augustine asks whether we love things in the right order. Even a genuine good can become destructive when treated as the highest good.",
      ],
      [
        226,
        "Exchanging perspectives",
        "Śāntideva invites us to rehearse another person’s point of view. The exercise puts pressure on the special importance we give to our own discomfort.",
      ],
      [
        160,
        "Kinship with all things",
        "Zhang Zai extends the obligations of family life to a world whose inhabitants share a common material source.",
      ],
      [
        231,
        "One body",
        "Cheng Hao draws on a medical use of the term for a lack of humaneness. Insensitivity can make a real connection hard to feel.",
      ],
      [
        107,
        "Intention and consent",
        "Abelard argues that moral goodness and blame rest not in the outward deed alone, but in what a person knowingly consents to do.",
      ],
      [
        142,
        "Choosing company",
        "Ibn Bajja asks when limiting social ties might protect a person’s capacity to think well.",
      ],
      [
        240,
        "Entrusting to the vow",
        "Hōnen asks what path remains open when strict monastic perfection seems unattainable, placing single-minded reliance on Amida’s vow at the center of religious life.",
      ],
      [
        238,
        "Insight and habit",
        "Recognizing a harmful impulse does not make it disappear. Jinul gives continued practice a role even after a decisive moment of awakening.",
      ],
      [
        235,
        "The limits of merit",
        "Keeping a tally of good acts can strengthen the very self-concern a religious practice seeks to loosen. Shinran asks what action looks like when the tally falls away.",
      ],
      [
        30,
        "Practical reason",
        "Aquinas connects habits of character with natural law. Reason can discern goods that give human action direction.",
      ],
      [
        213,
        "Acting without a bargain",
        "A generous deed can conceal a claim on the recipient. Eckhart asks what becomes possible when we release even the hope of being thanked.",
      ],
      [
        258,
        "Fashioning a nature",
        "Other creatures arrive with a fixed role in the hierarchy of nature. Pico imagines human beings as sculptors of themselves, free to sink toward brute appetite or rise toward contemplative wisdom.",
      ],
      [
        100,
        "The philosophy of Christ",
        "Erasmus turns ethics away from technical disputes toward humane conduct, peace and moral self-examination, using irony in The Praise of Folly to expose vanity.",
      ],
      [
        110,
        "Freedom and service",
        "Luther frames Christian ethics as a paradox: freed from earning standing before God, the believer is freed to serve the neighbor.",
      ],
      [
        81,
        "The beginnings of morality",
        "Yi Hwang asks what distinguishes compassion from a feeling like anger. He gives moral principle a distinctive role in the emergence of the four moral beginnings.",
      ],
      [
        82,
        "One emotional life",
        "Yi I argues that the same process produces ordinary emotions and moral impulses. Cultivation helps us respond in the right measure to a particular situation.",
      ],
      [
        243,
        "Living humaneness",
        "Itō Jinsai turns away from metaphysical theories of principle to locate virtue in everyday affection, loyalty and care practiced among concrete people.",
      ],
      [
        220,
        "Two kinds of inability",
        "A locked door and a refusal can both keep someone from helping. Edwards asks why only one of these obstacles ordinarily excuses the failure.",
      ],
      [
        38,
        "Moral sentiment",
        "Hume asks what moves us to approve of generosity. Knowing the facts leaves a role for feeling and sympathy.",
      ],
      [
        95,
        "The impartial spectator",
        "In The Theory of Moral Sentiments, Adam Smith argues that we test our own motives by imagining how a well-informed, impartial observer would judge them.",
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
      [152, "Ownness", "Stirner asks who gains authority over us when we treat an ideal as binding in its own right."],
      [
        46,
        "Choosing a life",
        "Kierkegaard explores what happens when an individual has to commit. A complete theory cannot make that choice on our behalf.",
      ],
      [
        191,
        "Two rational standpoints",
        "My future welfare gives me reasons to act. So does everyone else’s welfare. What decides between them when they conflict?",
      ],
      [
        48,
        "The history of values",
        "Nietzsche turns the inquiry back on moral ideals. Under what conditions did people come to praise self-denial?",
      ],
      [
        287,
        "Service as worship",
        "Vivekananda draws an ethical demand from the unity of existence. Service gives a person a way to practice that conviction.",
      ],
      [
        221,
        "Meeting a Thou",
        "Knowing many facts about someone can coexist with failing to address them as a person. Buber asks what changes in the speaker when a genuine meeting occurs.",
      ],
      [
        236,
        "Reason confronting failure",
        "Tanabe asks what can interrupt a person’s ability to justify their own conduct. Acknowledging the limits of self-correction opens a role for help from beyond the self.",
      ],
      [
        222,
        "A command in the present",
        "A personal appeal calls for an answer now. Rosenzweig explores how a response to divine love can extend into love of a neighbor.",
      ],
      [
        79,
        "Between people",
        "Watsuji asks what a promise would mean without someone to whom it is made. Ethical life takes shape in relations of trust and responsibility.",
      ],
      [
        116,
        "Condemned to be free",
        "Sartre argues that without a fixed human essence to excuse us, every choice defines who we are and exposes bad faith.",
      ],
      [
        97,
        "Rational egoism",
        "Rand rejects ethics grounded in self-sacrifice, arguing that each individual’s own life and rational flourishing is their highest moral purpose.",
      ],
      [
        168,
        "Responsibility to the Other",
        "Levinas argues that ethics begins before rules or reciprocity, in the unchosen responsibility awakened by encountering another person.",
      ],
      [
        53,
        "Situated freedom",
        "Beauvoir argues that one’s freedom is bound up with the freedom of others. Oppression changes what people can actually choose.",
      ],
      [
        223,
        "Making room for another",
        "Someone else’s pain can disappear behind our own urge to be helpful. Weil treats the ability to wait and listen as a moral achievement.",
      ],
      [
        117,
        "Living with the absurd",
        "Camus asks how to affirm life and solidarity without illusions when the universe offers no built-in guarantee of meaning.",
      ],
      [
        56,
        "Intention and virtue",
        "Anscombe urges a return to questions about action and character. What must we know about someone’s intention before judging the deed?",
      ],
      [
        86,
        "Objective value",
        "In The Abolition of Man, Lewis argues that reducing moral judgments to private feelings leaves people with no rational ground to resist manipulation.",
      ],
      [
        87,
        "Power and renunciation",
        "Across his essays and fiction, Tolkien asks why the urge to dominate corrupts even good intentions, making restraint and pity harder than conquest.",
      ],
      [
        193,
        "Learning to see",
        "Resentment can decide which details we notice long before a choice arises. Patient attention can loosen its grip.",
      ],
      [
        192,
        "Changing places",
        "To test a prescription, imagine occupying each affected person’s position, including their preferences. Can you still endorse it?",
      ],
      [
        126,
        "Natural goodness",
        "Foot grounds moral evaluation in what human beings need to flourish, while her trolley problem tests how intentions and side effects differ.",
      ],
      [
        125,
        "Virtue and tradition",
        "In After Virtue, MacIntyre argues that moral life becomes intelligible through shared practices, roles and the narrative unity of a life.",
      ],
      [
        194,
        "Personal projects",
        "The projects that give a person reasons to go on living can also make some apparently beneficial actions unthinkable.",
      ],
      [
        281,
        "Receiving care",
        "Noddings looks for signs that an act of care has reached the other person. A good intention alone cannot tell us that.",
      ],
      [
        311,
        "The limits of sympathy",
        "Sowell draws on Adam Smith to ask how people can cooperate despite the limits of their sympathy for strangers.",
      ],
      [
        321,
        "Training for virtue",
        "Willard distinguishes deciding to forgive an insult from training to become someone who readily forgives. What habits could prepare a person for an insult that comes without warning?",
      ],
      [
        280,
        "Listening for care",
        "Gilligan hears moral reasoning in a child’s effort to keep a relationship intact even when the child hesitates to state a rule.",
      ],
      [
        267,
        "Room for dissent",
        "Gyekye asks how duties to a community can coexist with the right to criticize its expectations.",
      ],
      [
        196,
        "Equal consideration",
        "If suffering counts morally, Singer asks what could justify giving comparable pain less weight simply because another species feels it.",
      ],
    ],
  },
  {
    ...categories[3],
    steps: [
      [
        84,
        "Law above the ruler",
        "In Exodus and Deuteronomy, covenant law binds community and king alike, setting limits on power and demanding care for the stranger and the poor.",
      ],
      [
        302,
        "The king judges himself",
        "Nathan lets David condemn a stranger before revealing whose conduct the story describes. Can a ruler be trusted to judge a case in which he has a stake?",
      ],
      [
        8,
        "Justice at the city gate",
        "Amos measures public life by what happens to the poor where disputes are heard. Religious observance cannot excuse a corrupt court.",
      ],
      [
        301,
        "A promise that lasts",
        "Hosea compares a community’s loyalty to dew that vanishes by morning. What would count as evidence of a lasting commitment between public ceremonies?",
      ],
      [
        300,
        "Judgment for sale",
        "Micah pictures a city where the wealthy can buy a favorable verdict and a prophet’s reassurance. Who can still challenge those in power?",
      ],
      [
        9,
        "Defending the vulnerable",
        "Isaiah insists that public worship loses its meaning when a society neglects widows, orphans and the poor in its courts and policies.",
      ],
      [
        10,
        "Law written on the heart",
        "Jeremiah warns that sacred institutions cannot shield an unjust city, imagining a covenant internalized by every member rather than enforced only from outside.",
      ],
      [
        11,
        "Individual responsibility",
        "Ezekiel rejects the proverb that children pay for their parents’ wrongs, holding each person accountable for their own conduct.",
      ],
      [
        303,
        "A reader outside the court",
        "Josiah sends his officials to ask Huldah what a rediscovered law means for his kingdom. Even a king who takes the law seriously depends on someone else to interpret it.",
      ],
      [
        57,
        "Governing by example",
        "Confucius contrasts a ruler who relies on punishment with one who cultivates virtue. What would encourage citizens to judge their own conduct when nobody is watching?",
      ],
      [
        60,
        "Whose loss counts?",
        "Mozi asks why a ruler who punishes a thief should celebrate the capture of another state. Inclusive care makes the victims across the border morally visible.",
      ],
      [
        6,
        "A just city",
        "Plato’s Republic asks whether a city can model a well-ordered soul. Its answer assigns authority to those trained to understand the good.",
      ],
      [
        260,
        "Rank for service",
        "Shang Yang offers a route to rank through military service. Who gains power when the state decides which achievements deserve honor?",
      ],
      [
        261,
        "A silent ruler",
        "Shen Buhai asks the ruler to listen before revealing his views. A minister who has to speak first gives the ruler a proposal to test.",
      ],
      [
        259,
        "The cost of victory",
        "The Art of War ranks a siege last among a commander’s options. A ruler’s anger can pass, but the people killed in a campaign cannot return.",
      ],
      [
        7,
        "Citizens and constitutions",
        "Aristotle distinguishes governments serving a common good from those serving their rulers. His own account excludes many inhabitants from citizenship.",
      ],
      [
        58,
        "When a ruler loses authority",
        "For Mencius a ruler who destroys humaneness can forfeit the moral standing of a king. A title alone cannot settle whether obedience is owed.",
      ],
      [
        61,
        "Holding officials to account",
        "Han Fei wants the ruler to compare promises with results. This may curb self-serving ministers, but who then holds the ruler accountable?",
      ],
      [
        138,
        "A city’s purpose",
        "Al-Farabi asks whether political institutions teach citizens to recognize and pursue genuine happiness.",
      ],
      [
        29,
        "Law and human flourishing",
        "Maimonides asks how law can provide both the social peace needed for life together and conditions for intellectual growth.",
      ],
      [
        241,
        "Right teaching and the realm",
        "Nichiren links natural disasters and political turmoil to spiritual error, insisting that rulers bear responsibility for upholding the teaching that secures public peace.",
      ],
      [
        141,
        "Group solidarity",
        "Ibn Khaldun treats the ability to act together as a source of political power that changes over a dynasty’s life.",
      ],
      [
        109,
        "Political realism",
        "Machiavelli examines how republics and rulers actually win and keep power, asking whether civic survival demands harsher measures than private morality allows.",
      ],
      [
        111,
        "Vocation and lawful rule",
        "Calvin treats ordinary work as a calling and argues that lesser magistrates have a duty to restrain tyrannical rulers.",
      ],
      [
        329,
        "Undivided sovereignty",
        "Bodin defines sovereignty as the perpetual power to make law, and asks what a commonwealth can do when several authorities each claim the last word.",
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
        148,
        "Reason at home",
        "Masham connects public virtue with the education available to the people who shape a child’s first habits.",
      ],
      [
        244,
        "The Way created by sages",
        "Ogyū Sorai treats the Way as a political achievement rather than a law of nature: rites, music and institutions were crafted by ancient sages to bring peace to the realm.",
      ],
      [
        146,
        "Education and independence",
        "Astell examines how a society that discourages women from reasoning can then mistake the effects of that training for nature.",
      ],
      [
        175,
        "Separation of powers",
        "Montesquieu argues that political liberty depends on institutional design so that legislative, executive and judicial authorities restrain one another.",
      ],
      [
        176,
        "Toleration and critique",
        "Voltaire challenges religious persecution and arbitrary authority, using public satire to expose cruelty justified in the name of orthodoxy.",
      ],
      [
        39,
        "Collective self-rule",
        "Rousseau asks whether people could obey laws they make as equal participants. Private interests can pull them away from the common good.",
      ],
      [
        95,
        "Commercial society",
        "In The Wealth of Nations, Adam Smith examines how division of labor and voluntary trade generate prosperity, while warning against monopolies and asking what public duties remain for the state.",
      ],
      [
        178,
        "Tradition and reform",
        "Burke warns that sweeping away inherited institutions in the name of abstract rights destroys the slow trust that keeps liberty stable.",
      ],
      [
        308,
        "The authority of the living",
        "Paine asks how a generation that claims the right to choose its government could deny that choice to its descendants.",
      ],
      [
        42,
        "Who counts as an equal?",
        "Wollstonecraft challenges Rousseau’s different educational ideals for boys and girls. How can women exercise civic judgment if they are trained for dependence?",
      ],
      [
        83,
        "The ethics of public office",
        "Jeong Yakyong brings the question of justice to the local magistrate. Decisions about famine relief and taxation reveal whose welfare administration serves.",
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
        91,
        "Literacy and freedom",
        "Douglass discovers the political force of reading when his enslaver tries to stop him from learning. An order meant to enforce obedience becomes a lesson in how domination works.",
      ],
      [
        153,
        "The geography of class",
        "Engels reads the layout of an industrial city as evidence of who bears the costs of production.",
      ],
      [
        45,
        "Ownership and labor",
        "Marx asks what formal freedom means when one group owns the means of production and another must sell its labor.",
      ],
      [
        246,
        "Independence and self-respect",
        "Fukuzawa argues that a free nation cannot be built on passive subjects: citizens must cultivate independent judgment and equal standing rather than relying on hereditary rank.",
      ],
      [
        315,
        "Limits of state power",
        "Kuyper asks where a university gets the authority to judge a discovery. If that authority comes from the work of inquiry itself, a minister cannot settle a scientific dispute by decree.",
      ],
      [
        271,
        "Local knowledge",
        "Martí asks prospective leaders to learn the history of their own societies before borrowing a model of government.",
      ],
      [
        92,
        "Who can speak?",
        "Cooper asks what a society can know about justice if Black women are denied the education and authority to speak for themselves.",
      ],
      [
        286,
        "Freedom to invent",
        "Tagore questions a national program that prizes uniform action above the different talents of its participants.",
      ],
      [
        52,
        "The color line",
        "Du Bois examines how racial exclusion shapes political participation, education and the distribution of economic power.",
      ],
      [
        285,
        "Withdrawing consent",
        "Gandhi locates a source of political power in ordinary acts of cooperation that subjects can withhold.",
      ],
      [
        154,
        "Reform and revolution",
        "Luxemburg distinguishes the immediate gains of organizing from the transformation of the institutions workers confront.",
      ],
      [
        88,
        "Distributism",
        "Rejecting both concentrated corporate capitalism and state socialism, Chesterton argues that widespread ownership of property and small institutions best guards ordinary liberty.",
      ],
      [
        74,
        "Democracy beyond the ballot",
        "Ambedkar asks whether equal votes can sustain democracy in a society divided by caste. Political equality needs social relationships in which people can meet as equals.",
      ],
      [
        205,
        "The limits of choice",
        "A wide choice of products can leave people with little say over what gets produced or how they spend their working lives.",
      ],
      [
        313,
        "Judging a regime",
        "Strauss asks whether a society’s own account of justice can tell us enough to judge its laws.",
      ],
      [
        293,
        "Fear of independence",
        "Fromm examines why someone newly free to choose might seek security by letting others supply the choices.",
      ],
      [
        314,
        "An end to struggle?",
        "Kojève imagines a political order in which no one has to fight to be recognized as an equal.",
      ],
      [
        171,
        "The culture industry",
        "Adorno argues that standardized mass media trains citizens to accept the existing order by turning even leisure and dissent into commodities.",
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
        262,
        "Two kinds of liberty",
        "Berlin calls freedom from interference negative liberty and the power to direct one’s own life positive liberty. A government can claim to know your true wishes while silencing your objections.",
      ],
      [
        307,
        "A case for continuity",
        "Kirk asks reformers to look for the practical knowledge a community has stored in its customs.",
      ],
      [
        55,
        "Fair institutions",
        "Rawls asks which basic institutions we would choose if we did not know our own talents, wealth or social standing.",
      ],
      [
        310,
        "Who built the country?",
        "Baldwin counts the labor of enslaved people among the foundations of American wealth. What does the country owe their descendants?",
      ],
      [
        309,
        "Measuring progress",
        "Buckley appeals to changes in living standards and political participation to defend the promise of American institutions.",
      ],
      [
        169,
        "Decolonization and recognition",
        "Fanon examines how colonial rule relies on both material force and psychological domination, asking what new humanity must emerge after empire.",
      ],
      [
        263,
        "Freedom from fear",
        "Shklar asks us to judge institutions from the position of those most vulnerable to official cruelty. Can they protest mistreatment in safety?",
      ],
      [
        172,
        "Deliberative democracy",
        "Habermas argues that laws earn legitimacy when all affected can test them through free and equal public debate.",
      ],
      [
        311,
        "Consequences of admissions",
        "Sowell asks how a preference affects a student’s chances of earning a degree. Counting offers of admission leaves that question open.",
      ],
      [
        312,
        "Equal concern",
        "Dworkin asks whether fairness to applicants requires a medical school to rank them by grades and test scores alone.",
      ],
      [
        198,
        "Freedom to achieve",
        "A bicycle expands mobility only for someone who can ride it on accessible roads. Resources alone tell us too little about freedom.",
      ],
      [
        273,
        "The cost of progress",
        "Dussel asks whether the people made to bear the costs of an economic order can challenge its very measure of success.",
      ],
      [
        197,
        "A history of transfers",
        "Two identical distributions can have very different histories. Entitlement depends on acquisition, transfer and the repair of past wrongs.",
      ],
      [
        274,
        "Linguistic borders",
        "Anzaldúa asks who gains authority when a school treats the language of a child’s home as a mistake.",
      ],
      [
        264,
        "Freedom as non-domination",
        "For Pettit, a citizen must be able to contest the exercise of public power. Even a benevolent government can dominate people who have no way to challenge it.",
      ],
      [
        199,
        "A threshold for each person",
        "High average prosperity can coexist with a group’s exclusion from public life. Nussbaum tests each central capability separately for each person.",
      ],
      [
        201,
        "Participation as peers",
        "Both a lack of resources and an institution’s rules about whose voice counts can block equal participation. Justice calls for attention to both.",
      ],
      [
        200,
        "Shared responsibility",
        "Tracing blame to a culprit can leave a harmful system intact. Young asks who is positioned to organize with others to change it.",
      ],
      [
        202,
        "Exclusion by agreement",
        "A contract can organize domination among groups. Mills asks how political theory changes if racial hierarchy is part of the starting point.",
      ],
      [
        282,
        "Time to participate",
        "Tronto asks whose care work gives other citizens the time to govern and whose needs remain off the agenda.",
      ],
      [
        284,
        "Setting the agenda",
        "hooks asks how race and class shape which women can speak for a movement and which problems it takes up.",
      ],
      [
        283,
        "The force of repetition",
        "Butler asks how repeated acts make a social expectation look like a natural fact about a body.",
      ],
    ],
  },
  {
    ...categories[4],
    steps: [
      [
        60,
        "Testing a claim",
        "The Mohists ask how a doctrine measures up against precedent, what people can observe and what happens when it guides policy. Each test exposes a different way to go wrong.",
      ],
      [
        7,
        "The syllogism",
        "If every poet is a writer and every writer is a reader, every poet is a reader. Aristotle isolates the pattern that guarantees the inference.",
      ],
      [
        157,
        "Testing distinctions",
        "Hui Shi’s puzzles ask how a shift of standpoint might upset familiar contrasts such as large and small.",
      ],
      [
        59,
        "Correcting names",
        "Xunzi asks how words can guide collective action. If a speaker changes which things a term picks out halfway through an argument, apparent agreement can hide confusion.",
      ],
      [
        158,
        "The white horse",
        "The White Horse Dialogue tests the difference between two expressions having the same meaning and one class including another.",
      ],
      [
        22,
        "Reasoning with statements",
        "Chrysippus works with whole propositions. If it is day, it is light. It is day. So it is light.",
      ],
      [
        249,
        "Five ways of classifying",
        "When you call Socrates a human or an animal, what kind of label are you applying? Porphyry’s Isagoge maps five basic predicables and asks whether genera and species exist outside the mind.",
      ],
      [
        228,
        "A sentence as a whole",
        "The meaning of an utterance can settle which sense of a word is relevant. Can we build the whole entirely from parts whose meanings depend on it?",
      ],
      [
        85,
        "Translating logic",
        "Boethius’s Latin translations and commentaries on Aristotle’s Categories and On Interpretation preserved the study of logic and the problem of universals for medieval philosophy.",
      ],
      [
        70,
        "A sign that supports inference",
        "For Dignāga a good reason must apply to the case, occur in relevant similar cases and be absent from counterexamples. Smoke on a hill becomes a test of how we reason to fire.",
      ],
      [
        80,
        "Reconciling a dispute",
        "Wŏnhyo asks whether two claims that seem contradictory answer the same question under the same assumptions. Recovering their different contexts can dissolve the conflict.",
      ],
      [
        71,
        "Why the sign works",
        "Dharmakīrti asks what prevents an exception. An effect can indicate its cause because it depends on it. Mere coincidence gives us no such guarantee.",
      ],
      [
        27,
        "Time and necessity",
        "Avicenna asks how the force of an inference changes when a predicate holds sometimes, always or necessarily.",
      ],
      [
        218,
        "Checking a definition",
        "A definition can unpack the meaning we attach to a word. Al-Razi questions the further inference that we have discovered every essential feature of its object.",
      ],
      [
        217,
        "Learning from particulars",
        "A strict definition uses words a learner must already understand. Ibn Taymiyya asks how encounters with particular things supply that understanding.",
      ],
      [
        31,
        "What terms stand for",
        "For Ockham, the term “human” can stand for individual people or, in a discussion of language, for the word itself. Confusing the two can spoil an argument.",
      ],
      [
        254,
        "Reasons in balance",
        "How does a rational agent act when two options look equally good? Buridan treats logic as a tool for checking how statements work and argues that reason can pause to deliberate rather than act blindly.",
      ],
      [
        225,
        "A dependable sign",
        "A single counterexample can break the link between a sign and a conclusion. Gaṅgeśa asks how to state the link precisely enough to test it.",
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
        186,
        "Mathematics from logic",
        "How much arithmetic can Whitehead and Russell prove from logic alone in Principia Mathematica?",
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
        164,
        "Languages about languages",
        "Tarski uses a richer metalanguage to define truth for the sentences of a specified formal language.",
      ],
      [
        165,
        "Choosing a framework",
        "Carnap treats the choice of linguistic rules as a practical question about what we want a language to do.",
      ],
      [
        162,
        "Effective calculation",
        "Church uses lambda-definability to draw a boundary around what a fixed computational procedure can accomplish.",
      ],
      [
        163,
        "Limits of proof",
        "Gödel assigns numbers to formulas and proofs so that arithmetic can express claims about formal reasoning itself.",
      ],
      [
        180,
        "Doing things with words",
        "A wedding vow can misfire if the ceremony is invalid. Truth and falsity alone cannot capture all the ways an utterance can go wrong.",
      ],
      [
        161,
        "Mechanical procedures",
        "Turing describes a machine that reads and writes symbols one step at a time, giving precise form to the idea of following a rule.",
      ],
      [
        181,
        "Reading between the lines",
        "An assumption of cooperation lets a listener reason from what a speaker said to what they meant to convey.",
      ],
      [
        56,
        "Practical reasoning",
        "Anscombe returns to Aristotle’s question about reasoning toward action. What happens when a conclusion takes the form of doing something?",
      ],
      [
        182,
        "Failed reference",
        "A sentence can make perfect sense even when a particular use of it fails to pick out a subject.",
      ],
      [
        206,
        "Repeatable signs",
        "A sign has to remain legible in situations its author never anticipated. That openness limits how completely intention can settle meaning.",
      ],
      [
        90,
        "First principles",
        "In Classical Apologetics, Sproul argues that coherent thought and theology alike depend on the law of non-contradiction and the principle of causality.",
      ],
      [
        184,
        "Rigid designation",
        "Hold the person fixed while varying what happens to them. A name lets us ask which of their properties they could have lacked.",
      ],
    ],
  },
];
