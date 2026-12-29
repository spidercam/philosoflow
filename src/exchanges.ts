// Close readings for particular connections. Other currents use their own
// authored note, the corresponding guide step and the branch's reading prompt.
type Exchange = [challenge: string, response: string, open: string, source?: string, reply?: string];
export const exchanges: Record<string, Exchange | undefined> = {
  "idealism/empiricism": [
    "Hume asks what we actually see when one ball strikes another. Repeated collisions teach us to expect motion, but where is the necessity?",
    "Kant’s Second Analogy asks what lets us distinguish the order in which we happen to look at things from the order in which events occur. He argues that an objective sequence requires a causal rule.",
    "If causality is a condition of experience, what can we say about things beyond possible experience?", "causation", "idealism"],
  "idealism/rationalism": [
    "A proof can establish a necessary truth. Can the same method tell us how the world must be, independently of observation?",
    "Kant limits theoretical knowledge to objects of possible experience. Reason can examine the conditions of that experience without settling every metaphysical dispute.",
    "Where does a condition of thought end and a claim about the world begin?", "rationalism", "idealism"],
  "platonism/aristotelianism": [
    "If every tree changes, what stable standard lets us recognize one kind across many examples?",
    "Aristotle asks how a separate Form could explain growth. He looks for a principle within the acorn that makes it capable of becoming an oak.",
    "Can a form belong to each tree and still explain what all oaks share?", "platonism", "aristotelianism"],
  "falsification/paradigms": [
    "Popper asks which observation would count against a theory. Without that risk, apparent successes come too easily.",
    "Kuhn draws attention to the work scientists do after a failed prediction. The anomaly might disclose a flaw in the apparatus or a puzzle worth solving within the theory.",
    "How many failed predictions justify changing the standards of a whole field?", "falsification", "paradigms"],
  "fairness/libertarianism": [
    "Rawls asks which inequalities people could accept without knowing whether they would be among the least advantaged.",
    "Nozick asks us to start with a fair distribution and let fans pay a player. Preserving the original pattern would require interference with choices they made freely.",
    "What if the choices of one generation decide the starting positions of the next?", "fairness", "libertarianism"],
  "fairness/capabilities": [
    "Rawls uses primary goods to compare citizens’ prospects without prescribing a single good life.",
    "Sen asks how differently people can convert the same goods into real opportunities. A bicycle gives little mobility to someone who cannot use its pedals.",
    "How should institutions measure opportunity while respecting different priorities?", "fairness", "capabilities"],
  "marxism/critical-theory": [
    "If the organization of work creates conflicts of interest, why might workers help sustain it?",
    "Frankfurt School writers extend the investigation into leisure and family life. The habits that keep a factory running might also shape what feels satisfying after work.",
    "How could an audience distinguish a freely chosen pleasure from a cultivated demand?", "marxism", "critical-theory"],
  "dualism/interaction": [
    "Descartes distinguishes the mind that decides to raise an arm from the extended body that moves.",
    "Elisabeth of Bohemia presses him to explain how an unextended mind can determine bodily motion. The clearer the distinction, the harder the interaction is to explain.",
    "Must every explanation of bodily movement involve physical contact?", "dualism"],

  "idealism/marxism": [
    "Hegel sees freedom taking shape through the institutions people build together. Can a contract between legal equals secure that freedom?",
    "Marx follows the parties into the workshop. One party directs production and controls the product even when the exchange of wages for labour power was voluntary.",
    "What would workers need to control to make their agreement meaningful?", "hegel", "marxism"],
  "monism/dualism": [
    "Descartes can describe an extended body without mentioning thought. Must thought and extension belong to separate substances?",
    "Spinoza makes them attributes of the same substance. The idea of a movement and its bodily occurrence express one order in different ways.",
    "Can this account explain what it feels like to initiate an action?", "dualism", "monism"],
  "induction/falsification": [
    "Hume asks how yesterday’s successful predictions can justify trusting the same pattern tomorrow without assuming precisely that pattern.",
    "Popper changes the task. Seek a prediction that could fail and expose the theory to a test. Even a successful test leaves the theory open to revision.",
    "Why rely on a theory that survived a test when choosing what to do tomorrow?", "induction", "falsification"],
  "skepticism/rationalism": [
    "What happens when the reasons for accepting and rejecting a belief balance? A Pyrrhonist can suspend judgment.",
    "Descartes gives doubt another use. Trying to doubt everything discloses an act of thinking that he cannot doubt while performing it.",
    "How much can we establish about the thinker from that single act?", "skepticism", "rationalism"],
  "utilitarianism/animal-ethics": [
    "If each affected individual counts in assessing an action, where should we draw the boundary of the calculation?",
    "Singer argues that comparable suffering deserves equal consideration across species. A cheaper meal must be weighed against the lives of the animals producing it.",
    "Could large benefits to consumers ever justify severe suffering on a farm?", "utilitarianism", "animal-ethics"],
  "mohism/confucianism": [
    "Family rituals can train us to notice the needs of those closest to us. What ensures that such care reaches beyond the household?",
    "Mozi asks a ruler to count the losses of families across a border. Loyalty to one group can otherwise turn the harm done to another into a victory.",
    "What special duties can we keep while taking every family’s welfare seriously?", "confucianism", "mohism"],
  "no-self/compassion": [
    "The body and feelings change, yet we take precautions today against pain we may feel years from now. What binds those experiences together?",
    "Śāntideva asks why distance in time seems less important than the distance between people. If a hand can help a hurting foot, why stop at one body?",
    "What makes a future pain of mine more urgent than a stranger’s pain now?", "no-self", "compassion"],
  "syllogistic/predicate-logic": [
    "A syllogism can link classes through a middle term. What happens when the conclusion depends on which person admires whom?",
    "Frege’s quantifiers distinguish a different admirer for each person from one admirer shared by all. The order of the variables preserves a detail that a list of classes loses.",
    "Can two people who admire only each other both have admirers without sharing one?", "syllogistic", "predicate-logic"],
  "phenomenology/embodiment": [
    "Husserl asks how a cup can appear as a whole while only its near side is visible.",
    "Merleau-Ponty brings the perceiver’s body into view. The handle presents a possibility of grasping because the hand already knows how to approach it.",
    "How would the same room appear if the movements available to you changed?", "phenomenology", "embodiment"],
  "anti-caste-thought/capabilities": [
    "Ambedkar asks what equal political rights mean if a person’s birth still determines which work is open to them.",
    "Compare Sen’s test of real opportunity. A place at a training college counts differently for someone whose community can punish them for attending.",
    "Can an opportunity be real if exercising it costs a person their social ties?", "anti-caste-thought", "capabilities"],
  "school-of-names/predicate-logic": [
    "If every white horse is a horse, why can a black horse satisfy only one of the two requests?",
    "In modern notation we could separate inclusion from equality. Every white horse belongs to the class of horses, while some horses fall outside the class of white horses.",
    "Does a relation between classes capture everything a speaker does when asking for a horse?", "school-of-names", "predicate-logic"],
  "daoism/skepticism": [
    "The butterfly dream unsettles our confidence about which standpoint we should take as final.",
    "Compare a Pyrrhonist facing equally compelling appearances. Suspension of judgment is one response. The dream also invites us to consider what it means to change perspectives.",
    "Does uncertainty call for withholding a judgment or trying out another way of living?", "daoism", "skepticism"],
  "syllogistic/boolean-logic": [
    "How can we check a chain of claims about classes without drawing a new diagram for every argument?",
    "Boole expresses the overlap of two classes as a product. A claim that no member belongs to both can then be represented by setting that product equal to zero.",
    "What happens to a statement about all members of a class when the class is empty?", "syllogistic", "boolean-logic"],
  "fairness/utilitarianism": [
    "A policy gives many people a small benefit at a severe cost to a few. Can the sum of the gains justify that distribution?",
    "Rawls asks which principles people would choose before they knew whose losses they would be. Each person has a place in the agreement.",
    "Would a guarantee of basic liberties change the risks you would accept?", "utilitarianism", "fairness"],
};
