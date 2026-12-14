import type { UnitTr } from '../tlumaczenia'

// u1: Język pieniędzy – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "The language of money",
  subtitle: "Revenue, profit, EBITDA, OPEX and CAPEX",
  lessons: {
    u1l1: {
      title: "Revenue, costs, profit",
      items: [
        { kind: 'teach', title: "Three words you need to know", body: [
          "Revenue is the money from sales, before you subtract anything.",
          "Profit is what is left after you subtract costs.",
          "Margin shows profit as a percentage of revenue. It lets you compare a small café with a big chain.",
        ], formula: "Profit = revenue − costs\nMargin = profit ÷ revenue", example: "A café sold coffee worth PLN 10,000 and its costs were PLN 7,000. Profit: PLN 3,000, margin: 30%." },
        { kind: 'choice', q: "A café has revenue of PLN 20,000 and costs of PLN 15,000. What is its profit?", options: ["PLN 5,000","PLN 35,000","PLN 15,000","PLN 20,000"], explain: "Profit = 20,000 − 15,000 = PLN 5,000." },
        { kind: 'choice', q: "What is this café’s profit margin (profit PLN 5,000, revenue PLN 20,000)?", options: ["25%","75%","5%","33%"], explain: "5,000 ÷ 20,000 = 0.25, which is 25%." },
        { kind: 'tf', q: "Revenue and profit are the same thing.", explain: "Revenue is the money coming in from sales. Profit is only what remains after you subtract costs." }, // FAŁSZ
        { kind: 'match', q: "Match each term to its description", pairs: [
          ["Revenue","Money coming in from sales"],
          ["Cost","What you spend to keep the business running"],
          ["Profit","Revenue minus costs"],
          ["Margin","Profit as a % of revenue"],
        ] },
        { kind: 'fill', q: "Money a company earns from sales, before any costs are subtracted, is called ___.", options: ["revenue","profit","cost","margin"], explain: "Revenue is the money from sales (sometimes simply called “sales”). Profit is what is left after costs." },
        { kind: 'choice', q: "Gross margin shows what share of revenue is left after subtracting…", options: ["the cost of making the products sold","all costs and taxes","taxes only","management salaries"], explain: "Gross margin = (revenue − cost of goods sold, or COGS) ÷ revenue. Other costs are subtracted further down the income statement." },
      ],
    },
    u1l2: {
      title: "EBITDA and EBIT",
      items: [
        { kind: 'teach', title: "EBITDA made simple", body: [
          "EBITDA stands for Earnings Before Interest, Taxes, Depreciation and Amortisation.",
          "It shows how much the operating business itself earns. It ignores how the company is financed (interest), taxes, and the accounting practice of spreading investments over time (depreciation and amortisation).",
          "EBIT is operating profit: EBITDA minus depreciation and amortisation.",
        ], formula: "EBITDA = EBIT + depreciation and amortisation", example: "Revenue 1,000, operating costs excluding depreciation and amortisation 700, so EBITDA = 300. Depreciation and amortisation 100, so EBIT = 200." },
        { kind: 'choice', q: "What does the letter “D” in EBITDA stand for?", options: ["Depreciation of fixed assets","Debt","Dividends","Discount"], explain: "D = depreciation, A = amortisation. Both spread the cost of assets over time: depreciation for physical fixed assets, amortisation for intangible assets." },
        { kind: 'choice', q: "EBIT = PLN 200k, depreciation and amortisation = PLN 50k. What is EBITDA?", options: ["PLN 250k","PLN 150k","PLN 200k","PLN 50k"], explain: "EBITDA = EBIT + depreciation and amortisation = 200 + 50 = PLN 250k." },
        { kind: 'tf', q: "EBITDA is calculated after subtracting interest on loans.", explain: "“I” stands for interest. EBITDA is calculated before interest, so interest is not subtracted." }, // FAŁSZ
        { kind: 'order', q: "Put the profit levels in order, from the top of the income statement down", tokens: ["Revenue","EBITDA","EBIT","Profit before tax","Net profit"], explain: "From revenue we subtract operating costs (EBITDA), then depreciation and amortisation (EBIT), interest (profit before tax) and tax (net profit)." },
        { kind: 'choice', q: "Why do investors often look at EBITDA?", options: ["To compare the operating results of companies with different levels of debt and investment","Because it is the amount of cash in the bank","Because it is profit after tax","Because the law requires it"], explain: "EBITDA makes comparisons easier. But it is not cash, and it does not show how much the company needs to invest." },
        { kind: 'tf', q: "A high EBITDA always means that a company has a lot of cash.", explain: "A company with a high EBITDA may spend a lot on investment, debt repayment or stock. You can see cash in the cash flow statement." }, // FAŁSZ
      ],
    },
    u1l3: {
      title: "OPEX and CAPEX",
      items: [
        { kind: 'teach', title: "Spending for today or for years?", body: [
          "OPEX (operating expenditure) is day-to-day operating spending: salaries, rent, marketing, subscriptions. It goes straight into costs.",
          "CAPEX (capital expenditure) is investment spending on assets that last for years: machines, buildings, servers. It goes onto the balance sheet as assets and gradually “moves” into costs through depreciation.",
        ], example: "A cloud subscription is OPEX. Buying your own server room is CAPEX." },
        { kind: 'sort', q: "Which drawer does it go in?", buckets: ["OPEX","CAPEX"], items: [
          "Team salaries", // → OPEX
          "A new production line", // → CAPEX
          "An advertising campaign", // → OPEX
          "Building a warehouse", // → CAPEX
          "The electricity bill", // → OPEX
        ] },
        { kind: 'tf', q: "Moving from your own servers to a cloud subscription turns CAPEX into OPEX.", explain: "Instead of buying equipment (CAPEX), you pay every month (OPEX). You don’t tie up cash at the start." }, // PRAWDA
        { kind: 'tf', q: "Buying a machine for PLN 2m (CAPEX) reduces EBITDA by PLN 2m in the year of purchase.", explain: "CAPEX goes onto the balance sheet as an asset. It becomes a cost through depreciation, which EBITDA does not subtract. That’s why you should also look at cash flow." }, // FAŁSZ
        { kind: 'fill', q: "Day-to-day spending on running a business is called ___.", options: ["OPEX","CAPEX","EBITDA","GMV"] },
        { kind: 'choice', q: "Depreciation is…", options: ["spreading the cost of a fixed asset over the years it is used","a loan instalment","a tax on machines","a discount from a supplier"] },
        { kind: 'choice', q: "A company buys a production line for PLN 3m that will last 10 years. How is this usually recorded?", options: ["As CAPEX: a fixed asset depreciated over several years","As OPEX, all in the month of purchase","As revenue","Not at all, because it is an investment"] },
      ],
    },
  },
} satisfies UnitTr
