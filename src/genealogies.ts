import { histories, historyByBranch, type Work } from "./branch-history.ts";
import { developments } from "./developments.ts";
import { branches } from "./traditions.ts";

export const hegel: Work = [
  "idealism",
  "1821",
  "G. W. F. Hegel",
  "Philosophy of Right §142",
  "https://www.marxists.org/reference/archive/hegel/works/pr/philosophy-of-right.pdf#page=85",
];

type Stop = { work: Work; title: string; text: string };
export type Route = { id: string; name: string; question: string; stops: Stop[] };

function stop(id: string, title: string, text: string, work = historyByBranch.get(id)!.work): Stop {
  return { work, title, text };
}

export const concepts: Route[] = [
  {
    id: "freedom",
    name: "Freedom",
    question: "What would it take to call a choice free?",
    stops: [
      stop(
        "stoicism",
        "Command of judgment",
        "A storm can wreck a ship. Epictetus asks the sailor to distinguish what happens from the judgment the sailor makes about it. Freedom begins with that distinction.",
      ),
      stop(
        "monism",
        "Understanding necessity",
        "Spinoza asks what causes the sailor’s fear. Understanding how a passion arises can make us more active even in a world where everything follows from necessity.",
      ),
      stop(
        "kantian-ethics",
        "Giving oneself a law",
        "For Kant the test shifts to the principle of action. Could the sailor will the rule behind a promise as a law for everyone?",
      ),
      stop(
        "idealism",
        "A shared form of life",
        "Hegel asks what makes such commitments real. A promise has force within shared practices. Freedom needs institutions through which people recognize one another.",
        hegel,
      ),
      stop(
        "marxism",
        "Control over work",
        "A sailor freely signs a contract. Marx takes us aboard to ask who directs the work and owns its product. Legal agreement can coexist with dependence.",
      ),
      stop(
        "existentialism",
        "Responsibility in a situation",
        "Sartre returns to the person facing a choice. The sailor did not choose every constraint, yet treating a job as a complete identity can hide possibilities for action.",
      ),
    ],
  },
  {
    id: "liberty",
    name: "Political liberty",
    question: "Who has the power to limit a choice?",
    stops: [
      stop(
        "social-contract",
        "Protection",
        "Without a common authority, even a peaceful neighbour may be dangerous. Hobbes asks which liberties people will give up for security.",
      ),
      stop(
        "kantian-ethics",
        "Autonomy",
        "Kant offers a test for the person who must obey. Could I also will the rule as a universal law?",
      ),
      stop(
        "feminism",
        "Education",
        "Wollstonecraft asks who has the chance to develop independent judgment. A right to decide means less when education teaches dependence.",
      ),
      stop(
        "abolitionism",
        "Emancipation",
        "Douglass describes learning to read under slavery. The effort to keep him from reading shows how control over knowledge can sustain control over a life.",
      ),
      stop(
        "liberalism",
        "Limits on interference",
        "Mill asks when society may interfere with someone’s conduct. Disapproval alone cannot settle whether coercion is justified.",
      ),
      stop(
        "republicanism",
        "Freedom from domination",
        "Pettit asks about power even when nobody uses it. A landlord who could evict a tenant at whim may shape every choice the tenant makes.",
      ),
    ],
  },
  {
    id: "knowledge",
    name: "Knowledge",
    question: "Where does certainty come from?",
    stops: [
      stop(
        "platonism",
        "A stable standard",
        "Two imperfect circles can be judged against one standard. Plato asks what thought can grasp that neither drawing supplies.",
      ),
      stop(
        "rationalism",
        "A secure beginning",
        "Descartes tests what survives doubt. Even if the drawing is a dream, doubting it is an act of thought.",
      ),
      stop(
        "empiricism",
        "Materials of thought",
        "Locke asks where our ideas come from. Sensation supplies colours and shapes. Reflection discloses the mind’s own operations.",
      ),
      stop(
        "causation",
        "The missing necessity",
        "Hume presses the appeal to experience. Seeing a collision again and again gives us an expectation. Where do we see that the outcome must follow?",
      ),
      stop(
        "idealism",
        "Conditions of experience",
        "Kant turns the question around. He asks whether we could experience events in an objective order at all without bringing a rule of causal connection to them.",
      ),
    ],
  },
  {
    id: "justice",
    name: "Justice",
    question: "What would count as a fair starting point?",
    stops: [
      stop(
        "social-contract",
        "Agreement",
        "Hobbes asks why people would accept a common authority. Mutual insecurity gives even rivals a reason to agree.",
      ),
      stop(
        "utilitarianism",
        "Welfare",
        "Mill asks how the arrangement affects everyone’s well-being. What if many small gains outweigh a serious loss for a few?",
      ),
      stop(
        "fairness",
        "Fair terms",
        "Rawls hides each chooser’s future place. Would you endorse the same rules if you might be among those bearing the loss?",
      ),
      stop(
        "libertarianism",
        "Entitlement",
        "Nozick changes the test. Before judging an unequal result, ask whether the original holdings and subsequent transfers were just.",
      ),
      stop(
        "capabilities",
        "Real opportunity",
        "Sen asks what a share lets its owner do. The same income buys different amounts of mobility for people with different needs.",
      ),
      stop(
        "recognition-theory",
        "Standing",
        "Fraser asks who can participate as a peer. Even a well-paid worker may be excluded from decisions about the work.",
      ),
    ],
  },
  {
    id: "care",
    name: "Care",
    question: "How far should our concern extend?",
    stops: [
      stop(
        "confucianism",
        "Practising care",
        "A family ritual gives a child a way to express respect. Confucian ethics asks how repeated gestures can educate feeling.",
      ),
      stop(
        "mohism",
        "Across households",
        "Mozi asks what happens when rulers care only about their own people. A neighbour’s family can suffer just as much as ours.",
      ),
      stop(
        "compassion",
        "Across selves",
        "Śāntideva starts from the hand that removes a thorn from a foot. Why should the boundary between people determine whose suffering calls for help?",
      ),
      stop(
        "utilitarianism",
        "Equal consideration",
        "Mill asks us to consider all those affected by an action. Closeness to the decision maker gives no automatic extra weight to a pleasure or pain.",
      ),
      stop(
        "animal-ethics",
        "Across species",
        "Singer asks which interests we exclude by drawing the line at humanity. If suffering matters, what difference should species make?",
      ),
    ],
  },
  {
    id: "proof",
    name: "Proof",
    question: "How much can rules of reasoning establish?",
    stops: [
      stop(
        "syllogistic",
        "Patterns of inference",
        "Aristotle asks which arrangements of terms guarantee a conclusion. Change the examples and a valid form still works.",
      ),
      stop(
        "boolean-logic",
        "Calculation",
        "Boole represents classes algebraically. A question about which groups overlap becomes a calculation.",
      ),
      stop(
        "predicate-logic",
        "Relations",
        "Frege gives us a way to express who stands in which relation to whom. The order of two quantifiers can change the entire claim.",
      ),
      stop(
        "logicism",
        "Foundations",
        "Frege puts those resources to work on arithmetic. Could the idea of number itself be explained through logic?",
      ),
      stop(
        "formal-proof",
        "Limits",
        "Gödel shows that even a consistent, effectively axiomatized system strong enough for arithmetic leaves some statements undecided.",
      ),
      stop(
        "computability",
        "Decision",
        "Turing distinguishes following a procedure from deciding every case. What a machine can check and what it can always settle come apart.",
      ),
    ],
  },
];

export const timelines: Route[] = histories.map(([question, ...works]) => ({
  id: "works-" + works[0][0],
  name: question,
  question,
  stops: works.map((work) =>
    stop(work[0], branches.find((b) => b.id === work[0])!.name, developments[work[0]].changes.Introduced, work),
  ),
}));

export const routes = [...concepts, ...timelines];

export function conceptUrl(route: Route, index = 0) {
  return "/branches/?concept=" + route.id + (index ? "&stop=" + (index + 1) : "");
}
