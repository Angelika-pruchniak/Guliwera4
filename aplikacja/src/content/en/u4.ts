import type { UnitTr } from '../tlumaczenia'

// u4: Sprawozdania finansowe – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Financial statements",
  subtitle: "Balance sheet, income statement, cash flow",
  lessons: {
    u4l1: {
      title: "The balance sheet",
      items: [
        { kind: 'teach', title: "A snapshot of the company on one day", body: [
          "The balance sheet shows the state of the company on a specific day.",
          "Assets: what the company has (machines, inventory, accounts receivable, cash).",
          "Equity and liabilities: how it is financed (the owners’ equity and liabilities, e.g. loans, unpaid invoices).",
        ], formula: "Assets = Equity + Liabilities\nEquity = assets − liabilities" },
        { kind: 'choice', q: "Assets are PLN 1m and liabilities are PLN 600k. What is the equity?", options: ["PLN 400k","PLN 1.6m","PLN 600k","PLN 1m"] },
        { kind: 'sort', q: "Assets, or equity and liabilities?", buckets: ["Assets","Equity and liabilities"], items: [
          "Cash in the bank account", // → Assets
          "Bank loan", // → Equity and liabilities
          "Stock in the warehouse", // → Assets
          "Capital put in by the partners", // → Equity and liabilities
          "Money owed by customers", // → Assets
          "Unpaid supplier invoices", // → Equity and liabilities
        ] },
        { kind: 'tf', q: "The balance sheet shows how the company performed over the whole year.", explain: "The balance sheet shows the position on a given day. Performance over a period is shown in the income statement." }, // FAŁSZ
        { kind: 'fill', q: "Money that customers owe us is called ___.", options: ["accounts receivable","liabilities","provisions","costs"] },
        { kind: 'choice', q: "Net working capital is…", options: ["current assets minus current liabilities","all of the company’s cash","share capital","net profit minus tax"] },
      ],
    },
    u4l2: {
      title: "The income statement",
      items: [
        { kind: 'teach', title: "A film of the whole period", body: [
          "The income statement (also called the profit and loss account, or P&L) shows revenue, costs and the result for a period, e.g. a quarter.",
          "It goes from the top (the “top line”, i.e. revenue) to the bottom (the “bottom line”, i.e. net profit).",
        ], formula: "Revenue − cost of goods sold = gross profit\n− overheads = operating profit (EBIT)\n− interest = profit before tax\n− tax = net profit" },
        { kind: 'choice', q: "Revenue is 500, cost of goods sold is 300 and overheads are 120. What is the operating profit?", options: ["80","200","380","120"], explain: "500 − 300 = 200 (gross profit), and 200 − 120 = 80." },
        { kind: 'tf', q: "The “top line” is revenue and the “bottom line” is net profit." }, // PRAWDA
        { kind: 'choice', q: "P&L is another name for…", options: ["the income statement","the balance sheet","the cash flow statement","the class timetable"] },
        { kind: 'choice', q: "Profit before tax is PLN 100k and the tax rate is 19%. What is the net profit?", options: ["PLN 81k","PLN 119k","PLN 19k","PLN 100k"] },
        { kind: 'match', q: "Match the term to its description", pairs: [
          ["Top line","Revenue"],
          ["Bottom line","Net profit"],
          ["EBIT","Operating profit"],
          ["COGS","Cost of goods sold"],
        ] },
      ],
    },
    u4l3: {
      title: "Cash flow: profit is not cash",
      items: [
        { kind: 'teach', title: "Cash is king", body: [
          "The cash flow statement shows how much cash really came in and went out.",
          "It has three parts: operating (customers, salaries), investing (e.g. CAPEX) and financing (loans, dividends).",
          "A profitable company can still go under if it runs out of cash, e.g. when customers pay after 90 days but suppliers want their money straight away.",
        ], formula: "Free cash flow ≈ operating cash flow − CAPEX" },
        { kind: 'tf', q: "A company can make a profit and have liquidity problems at the same time." }, // PRAWDA
        { kind: 'sort', q: "Which part of the cash flow statement?", buckets: ["Operating","Investing","Financing"], items: [
          "Payments from customers", // → Operating
          "Buying a machine", // → Investing
          "Taking out a loan", // → Financing
          "Paying salaries", // → Operating
          "Paying a dividend", // → Financing
          "Selling an old warehouse", // → Investing
        ] },
        { kind: 'choice', q: "Operating cash flow is PLN 500k and CAPEX is PLN 200k. What is the free cash flow?", options: ["PLN 300k","PLN 700k","PLN 200k","PLN 500k"] },
        { kind: 'choice', q: "Your customers pay you after 60 days, but you pay your suppliers after 14. What does this do to your cash?", options: ["It ties it up, because you are lending to your customers","Nothing","It gives you extra cash","It lowers your taxes"] },
        { kind: 'fill', q: "A company’s ability to pay its current liabilities is called ___.", options: ["liquidity","profitability","elasticity","depreciation"] },
      ],
    },
  },
} satisfies UnitTr
