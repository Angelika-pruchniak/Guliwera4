import type { UnitTr } from '../tlumaczenia'

// u5: Myśl jak konsultant – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Think like a consultant",
  subtitle: "MECE, issue trees, the pyramid, 80/20",
  lessons: {
    u5l1: {
      title: "MECE",
      items: [
        { kind: 'teach', title: "No gaps and no overlaps", body: [
          "MECE stands for “Mutually Exclusive, Collectively Exhaustive”.",
          "You split a problem into parts that do not overlap (no duplicates) and together cover the whole (no gaps).",
        ], example: "Customers by age: up to 24, 25–44, 45–64, 65+ is a MECE split. “Students, young people, women” is not." },
        { kind: 'choice', q: "Which split of a shop’s customers is MECE?", options: ["New / returning","Women / students / pensioners","From Warsaw / satisfied","Large / loyal / online"] },
        { kind: 'tf', q: "Splitting costs into “salaries”, “marketing” and “IT” is MECE.", explain: "“Other” is missing (a gap), and a marketer’s salary fits into two buckets (an overlap)." }, // FAŁSZ
        { kind: 'choice', q: "What is the simplest way to “close” a split so that it is exhaustive?", options: ["Add an “other” category","Remove the largest category","Change the names","Add colours"] },
        { kind: 'fill', q: "The “ME” in MECE means that the categories do not ___.", options: ["overlap","end","add up","change"] },
        { kind: 'choice', q: "Profit is falling. Which first split of the problem is MECE?", options: ["Revenue / costs","Marketing / Kasia / the weather","Customers / competitors","Premium / promotions / products"] },
      ],
    },
    u5l2: {
      title: "Issue trees and hypotheses",
      items: [
        { kind: 'teach', title: "From a big question to specifics", body: [
          "An issue tree breaks a big question down into smaller branches. Each level should be MECE.",
          "You keep breaking it down until you reach things you can check with data.",
          "Start with a hypothesis: instead of analysing everything, you assume the most likely answer and test it quickly.",
        ] },
        { kind: 'order', q: "Put the branch of the tree in order, from general to specific", tokens: ["Why is profit falling?","Revenue is falling","The number of orders is falling","Traffic from ads is falling"] },
        { kind: 'choice', q: "Revenue = number of customers × …", options: ["average spend per customer","number of employees","rent","net margin"] },
        { kind: 'tf', q: "A good hypothesis is a statement that data can confirm or disprove." }, // PRAWDA
        { kind: 'choice', q: "Which hypothesis is the easiest to test?", options: ["Traffic fell because our search ads have not been running since March","Something is wrong with the market","Customers are strange","We need to try harder"] },
        { kind: 'choice', q: "The last level of an issue tree should contain…", options: ["specific, measurable questions to investigate","general slogans","the names of the people to blame","rhetorical questions"] },
      ],
    },
    u5l3: {
      title: "The Minto pyramid and 80/20",
      items: [
        { kind: 'teach', title: "Answer first", body: [
          "The pyramid principle (described by Barbara Minto): you start with the conclusion, then give 2–4 arguments, and finish with the data.",
          "Your boss reads the first sentence, so make it the answer.",
          "The Pareto principle (80/20): often about 20% of causes produce about 80% of effects. It is an observation, not a law of nature.",
        ] },
        { kind: 'order', q: "Put the email to the board in pyramid order", tokens: ["I recommend entering the Czech market in Q3","Demand: three large customers are already asking","Cost: the investment pays for itself in 14 months","Attachment: detailed calculations"] },
        { kind: 'choice', q: "How should you start a summary for a busy boss?", options: ["With the conclusion or recommendation","With the history of the project","With a list of meetings","With thank-yous"] },
        { kind: 'choice', q: "Analysis: 15% of customers bring in 78% of revenue. What is a sensible first step?", options: ["Understand this group and take special care of it","Drop the other 85% of customers from tomorrow","Ignore the data","Lower prices for everyone"] },
        { kind: 'tf', q: "The 80/20 rule says that exactly 20% of causes always produce 80% of effects.", explain: "It is a rule of thumb. The split can be 70/30 or 90/10. The key point: effects are distributed unevenly." }, // FAŁSZ
        { kind: 'fill', q: "In the Minto pyramid, the conclusion is at the ___.", options: ["top","bottom","end of the attachment","edge of the page"] },
      ],
    },
  },
} satisfies UnitTr
