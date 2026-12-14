import type { UnitTr } from '../tlumaczenia'

// u2: Metryki biznesu – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Business metrics",
  subtitle: "GMV, AOV, CAC, LTV, churn, MRR",
  lessons: {
    u2l1: {
      title: "GMV, AOV and conversion rate",
      items: [
        { kind: 'teach', title: "The numbers every shop needs", body: [
          "GMV (gross merchandise value) is the total value of goods sold through a platform, before returns and commissions are subtracted. It is not the platform’s revenue!",
          "AOV (average order value) is the average value of an order.",
          "Conversion rate (CR) is the percentage of visits that end in a purchase.",
        ], formula: "AOV = revenue ÷ number of orders\nConversion rate = orders ÷ visits", example: "A marketplace with a GMV of PLN 10m and a 10% commission has revenue of about PLN 1m." },
        { kind: 'choice', q: "A marketplace has a GMV of PLN 50m and charges an 8% commission. What is the platform’s approximate revenue?", options: ["PLN 4m","PLN 50m","PLN 8m","PLN 46m"], explain: "The platform earns its commission: 8% × 50m = PLN 4m." },
        { kind: 'tf', q: "A marketplace’s GMV is its revenue in the income statement.", explain: "GMV is the value of transactions. A marketplace’s revenue is usually its commissions and fees." }, // FAŁSZ
        { kind: 'choice', q: "A shop has 200 orders and revenue of PLN 30,000. What is its AOV?", options: ["PLN 150","PLN 6,000","PLN 200","PLN 300"], explain: "30,000 ÷ 200 = PLN 150." },
        { kind: 'choice', q: "10,000 visits, 250 orders. What is the conversion rate?", options: ["2.5%","25%","0.25%","40%"], explain: "250 ÷ 10,000 = 0.025, which is 2.5%." },
        { kind: 'match', q: "Match each abbreviation to its description", pairs: [
          ["GMV","Value of all transactions"],
          ["AOV","Average order value"],
          ["CR","Percentage of visits with a purchase"],
        ] },
        { kind: 'fill', q: "Shop revenue = traffic × conversion rate × ___.", options: ["AOV","CAPEX","churn","EBITDA"], explain: "This is the simplest “shop equation”. To grow, you increase traffic, conversion rate or basket value." },
      ],
    },
    u2l2: {
      title: "CAC and LTV",
      items: [
        { kind: 'teach', title: "What a customer costs and what they are worth", body: [
          "CAC (customer acquisition cost) is the cost of acquiring one customer: marketing and sales spending divided by the number of new customers.",
          "LTV (lifetime value) is a customer’s value over time: how much margin they bring in during the whole relationship.",
          "A healthy business has an LTV clearly higher than its CAC. A ratio of 3:1 is often quoted as a rough guide.",
        ], formula: "CAC = acquisition costs ÷ new customers\nLTV ≈ monthly revenue × margin × number of months" },
        { kind: 'choice', q: "You spent PLN 20,000 on a campaign and won 400 new customers. What is your CAC?", options: ["PLN 50","PLN 400","PLN 20","PLN 8,000"], explain: "20,000 ÷ 400 = PLN 50." },
        { kind: 'choice', q: "A customer pays PLN 100 a month, the margin is 60%, and customers stay for 10 months on average. What is the LTV (based on margin)?", options: ["PLN 600","PLN 1,000","PLN 60","PLN 6,000"], explain: "100 × 60% × 10 = PLN 600." },
        { kind: 'tf', q: "LTV = PLN 300, CAC = PLN 500. Every new customer makes money for the company.", explain: "You pay PLN 500 for a customer who will bring in PLN 300 of margin, so you lose PLN 200 on each one." }, // FAŁSZ
        { kind: 'choice', q: "Which move most directly increases LTV?", options: ["Keeping customers for longer","A bigger advertising budget","A new logo","More internal meetings"] },
        { kind: 'match', q: "Match each abbreviation to its description", pairs: [
          ["CAC","Cost of acquiring a customer"],
          ["LTV","Customer value over time"],
          ["Payback","Time to earn back the acquisition cost"],
        ] },
        { kind: 'choice', q: "LTV:CAC = 3:1. What does this mean?", options: ["A customer brings in 3× more margin than it costs to acquire them","Acquiring a customer costs 3× more than they bring in","The company has 3 customers","The campaign lasts 3 months"] },
      ],
    },
    u2l3: {
      title: "Churn, MRR and ARR",
      items: [
        { kind: 'teach', title: "Subscriptions and cancellations", body: [
          "MRR (monthly recurring revenue) is the regular monthly revenue from subscriptions. ARR is annual recurring revenue: MRR × 12.",
          "Churn is the percentage of customers (or revenue) lost in a given period.",
          "A small monthly churn rate adds up quickly. It is the silent killer of subscription businesses.",
        ], formula: "ARR = MRR × 12\nChurn = customers lost ÷ customers at the start of the period" },
        { kind: 'choice', q: "MRR = PLN 50,000. What is ARR?", options: ["PLN 600,000","PLN 50,000","PLN 500,000","PLN 4,167"] },
        { kind: 'choice', q: "At the start of the month there were 1,000 customers, and 30 left. What is the monthly churn rate?", options: ["3%","30%","0.3%","97%"] },
        { kind: 'tf', q: "A churn rate of 5% a month is nothing to worry about, because it’s only 5%.", explain: "After a year, about 0.95¹² ≈ 54% of customers remain, so almost half have left." }, // FAŁSZ
        { kind: 'choice', q: "The churn rate is 5% a month. How long does a customer stay on average?", options: ["about 20 months","about 5 months","about 12 months","about 95 months"], explain: "A rough estimate: 1 ÷ churn = 1 ÷ 0.05 = 20 months." },
        { kind: 'sort', q: "What increases MRR and what reduces it?", buckets: ["Increases MRR","Reduces MRR"], items: [
          "A new subscription customer", // → Increases MRR
          "A customer cancels", // → Reduces MRR
          "A customer upgrades to a higher plan", // → Increases MRR
          "A customer moves to a cheaper plan", // → Reduces MRR
        ] },
        { kind: 'fill', q: "The percentage of customers who cancel a service is called ___.", options: ["churn","upsell","CAPEX","GMV"] },
      ],
    },
  },
} satisfies UnitTr
