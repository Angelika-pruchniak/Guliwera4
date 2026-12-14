import type { UnitTr } from '../tlumaczenia'

// u6: Strategia – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Strategy",
  subtitle: "SWOT, the five forces, the BCG matrix, the 7S model",
  lessons: {
    u6l1: {
      title: "SWOT and the five forces",
      items: [
        { kind: 'teach', title: "The company and its environment", body: [
          "SWOT: strengths and weaknesses (inside the company), and opportunities and threats (in its environment).",
          "The five forces model (described by Michael Porter) assesses how attractive an industry is: rivalry, the threat of new entrants, substitutes, supplier power and buyer power.",
        ] },
        { kind: 'sort', q: "Where does it go in SWOT?", buckets: ["Strength","Weakness","Opportunity","Threat"], items: [
          "An experienced sales team", // → Strength
          "An outdated IT system", // → Weakness
          "New grants for digitalisation", // → Opportunity
          "A large competitor entering the market", // → Threat
        ] },
        { kind: 'choice', q: "Which of the five forces does this question relate to: “Can customers easily replace our product with something else?”", options: ["The threat of substitutes","Supplier power","Industry rivalry","The threat of new entrants"] },
        { kind: 'tf', q: "In SWOT, opportunities and threats are about the company’s environment, not the company itself." }, // PRAWDA
        { kind: 'choice', q: "High barriers to entry (e.g. expensive licences) mean…", options: ["a lower threat of new entrants","more rivalry","weaker suppliers","more substitutes"] },
        { kind: 'match', q: "Match the force to its description", pairs: [
          ["Buyer power","Customers force prices down"],
          ["Supplier power","A supplier dictates the terms"],
          ["New entrants","It is easy to enter the market"],
          ["Substitutes","Another product meets the same need"],
        ] },
      ],
    },
    u6l2: {
      title: "The BCG matrix",
      items: [
        { kind: 'teach', title: "Your product portfolio on one page", body: [
          "The growth-share matrix (popularised by Boston Consulting Group) sorts products along two axes: market growth rate and relative market share.",
          "Stars (fast growth, high share): invest.",
          "Cash cows (slow growth, high share): collect the cash.",
          "Question marks (fast growth, low share): decide whether to invest or let them go.",
          "Dogs (slow growth, low share): consider exiting.",
        ] },
        { kind: 'match', q: "Match the quadrant to its description", pairs: [
          ["Star","Market growing, share high"],
          ["Cash cow","Market flat, share high"],
          ["Question mark","Market growing, share low"],
          ["Dog","Market flat, share low"],
        ] },
        { kind: 'choice', q: "A product leads a mature, stable market. Where does it sit in the matrix?", options: ["Cash cow","Star","Question mark","Dog"] },
        { kind: 'choice', q: "The typical role of a cash cow in the portfolio is…", options: ["funding the stars and question marks","the biggest marketing investments","being withdrawn quickly","no role at all"] },
        { kind: 'tf', q: "A question mark should always be withdrawn.", explain: "It is a decision point: invest to turn it into a star, or let it go." }, // FAŁSZ
        { kind: 'fill', q: "The axes of the BCG matrix are market growth rate and relative market ___.", options: ["share","cost","profit","age"] },
      ],
    },
    u6l3: {
      title: "The 7S model",
      items: [
        { kind: 'teach', title: "Seven elements that must fit together", body: [
          "The 7S model (described by McKinsey consultants) says that an effective organisation needs seven elements to be aligned.",
          "“Hard” elements: strategy, structure, systems.",
          "“Soft” elements: shared values (at the centre), management style, staff and skills.",
          "If you change only the structure, the other elements will keep pulling the company back to the old ways.",
        ] },
        { kind: 'sort', q: "Hard or soft element of the 7S model?", buckets: ["Hard","Soft"], items: [
          "Strategy", // → Hard
          "Structure", // → Hard
          "Systems", // → Hard
          "Shared values", // → Soft
          "Management style", // → Soft
          "Skills", // → Soft
        ] },
        { kind: 'choice', q: "What is at the centre of the 7S model?", options: ["Shared values","Structure","Strategy","IT systems"] },
        { kind: 'choice', q: "The new strategy is “the customer comes first”, but bonuses depend only on the number of tickets closed. Which 7S element does not fit?", options: ["Systems (the bonus scheme)","Shared values","Structure","Strategy"] },
        { kind: 'tf', q: "According to the 7S model, change requires aligning many elements, not just a new organisational chart." }, // PRAWDA
      ],
    },
  },
} satisfies UnitTr
