import type { UnitTr } from '../tlumaczenia'

// eplus1: Erasmus+ demo (prototype) – EN. Source: erasmus.ts. Amounts adapted to euros (same logic as in PL).
export default {
  title: "Business and AI in 5 minutes",
  subtitle: "Prototype: budget, pricing a service, checking AI",
  lessons: {
    eplus1l1: {
      title: "Your first salary and budget",
      items: [
        { kind: 'teach', title: "Gross, net and a plan for the month", body: [
          "Gross pay is the amount in your contract. Net pay is the amount that reaches your bank account.",
          "The difference is deductions: income tax and social insurance contributions. How much is deducted depends on the country and the type of contract, so always check your payslip.",
          "You plan your budget from your net pay. A popular 50/30/20 rule: half for needs, 30% for wants, 20% for savings. It is a starting point, not a strict rule.",
        ], formula: "Net = gross − tax − contributions", example: "Your net pay is €1,000. Under the 50/30/20 rule: €500 for needs, €300 for wants and €200 for savings." },
        { kind: 'fill', q: "The amount in your contract, before deductions, is your ___ pay.", options: ["gross","net","annual","minimum"], explain: "Gross is the amount before deductions. Net is what is left after tax and contributions." },
        { kind: 'tf', q: "The amount paid into your account is usually lower than your gross pay.", explain: "Your employer deducts tax and contributions, so net pay is lower than gross pay." }, // PRAWDA
        { kind: 'choice', q: "Your net pay is €1,000 and you use the 50/30/20 rule. How much do you save each month?", options: ["€200","€300","€500","€100"], explain: "20% of €1,000 is €200." },
        { kind: 'sort', q: "Which part of the budget does it go in?", buckets: ["Needs","Wants","Savings"], items: [
          "Rent", // → Needs
          "Monthly travel pass", // → Needs
          "A concert", // → Wants
          "A new game", // → Wants
          "Emergency fund", // → Savings
        ] },
        { kind: 'choice', q: "What should you check on your payslip?", options: ["Gross pay, deductions and net pay","Only the company logo","Only the print date","Nothing, it’s just a formality"], explain: "Your payslip shows where your pay comes from. If you read it, you will spot a mistake in your hours or rate sooner." },
      ],
    },
    eplus1l2: {
      title: "How much does my service cost?",
      items: [
        { kind: 'teach', title: "A price that pays off", body: [
          "The price of a service must cover your costs: materials, your time and a share of fixed costs (e.g. tools, travel, phone).",
          "On top of the costs you add a margin, which is your profit. Without it you work, but your business cannot grow.",
          "Check your competitors’ prices too. You don’t have to be the cheapest: customers pay for quality, reliability and trust.",
        ], formula: "Price = materials + time × rate + margin", example: "A bike repair: parts €10, 1 hour of work at €20. Cost: €30. A 20% margin: €6. Price: €36." },
        { kind: 'choice', q: "Parts cost €10, the work takes 1 hour and your rate is €20 an hour. What does the service cost you?", options: ["€30","€20","€10","€40"], explain: "€10 + 1 × €20 = €30." },
        { kind: 'choice', q: "The service costs €30. You add a 20% margin. What is the price?", options: ["€36","€40","€32","€60"], explain: "20% of €30 is €6. €30 + €6 = €36." },
        { kind: 'tf', q: "If the price only covers materials, the service pays off.", explain: "You would be giving away your time and fixed costs for free. The price must cover all costs and leave a profit." }, // FAŁSZ
        { kind: 'order', q: "Put the steps of pricing a service in order", tokens: ["Add up the materials","Estimate the working time","Add the fixed costs","Add a margin","Compare with competitors"], explain: "First the costs, then the profit, and finally a check against the market." },
        { kind: 'fill', q: "The part of the price you keep after covering your costs is the ___.", options: ["margin","discount","deposit","invoice"], explain: "The margin is the profit included in the price." },
      ],
    },
    eplus1l3: {
      title: "Checking an AI answer",
      items: [
        { kind: 'teach', title: "AI helps, you are responsible", body: [
          "An AI chatbot writes fluently, but it can give false facts, figures or sources. This is called a hallucination.",
          "Check important information in a reliable source: an official website, the legislation, the manufacturer or your teacher.",
          "Don’t paste personal data or confidential company information into a chatbot. When you use AI at school or at work, follow the rules that apply there.",
        ], example: "AI gave you a deadline for submitting a document. Before you write it down, you check it on the official website." },
        { kind: 'tf', q: "If an AI answer sounds confident, it is true.", explain: "A confident tone says nothing about the truth. AI can be wrong just as confidently as it can be right." }, // FAŁSZ
        { kind: 'choice', q: "AI quoted a regulation and an article number. What do you do?", options: ["Check it in the official text of the law","Copy it without checking","Ask the AI if it is sure","Change the number to a different one"], explain: "AI can make up an article number. The official text is the source of truth." },
        { kind: 'sort', q: "Should you paste it into a public AI chatbot?", buckets: ["OK","Don’t paste"], items: [
          "A general question about a household budget", // → OK
          "A request to improve my CV, without my contact details", // → OK
          "A customer’s ID card number", // → Don’t paste
          "The password to a company account", // → Don’t paste
          "A company’s confidential price list", // → Don’t paste
        ] },
        { kind: 'order', q: "Put the steps of using AI responsibly in order", tokens: ["Ask a clear question","Read the answer critically","Check the facts in a source","Edit it and add your own conclusions"], explain: "AI gives you a draft. You are responsible for the final version." },
        { kind: 'fill', q: "False information that AI presents as fact is called a ___.", options: ["hallucination","update","compilation","backup"], explain: "A hallucination is made-up content delivered in a confident tone." },
      ],
    },
  },
} satisfies UnitTr
