import type { UnitTr } from '../tlumaczenia'

// u3: Ekonomia na co dzień – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Everyday economics",
  subtitle: "Demand, supply, elasticity, costs",
  lessons: {
    u3l1: {
      title: "Supply and demand",
      items: [
        { kind: 'teach', title: "Two forces of the market", body: [
          "Demand is the quantity customers want to buy at a given price. Usually, the higher the price, the fewer buyers there are.",
          "Supply is the quantity sellers want to sell. The higher the price, the more they want to sell.",
          "The equilibrium price is the point where demand and supply meet.",
        ], example: "Before Christmas, demand for carp (a traditional Polish Christmas Eve dish) rises, so the price rises too, until fish farmers bring more to the market." },
        { kind: 'choice', q: "Concert ticket prices go up and nothing else changes. What usually happens to the number of tickets bought?", options: ["It falls","It rises","It stays the same","It doubles"] },
        { kind: 'tf', q: "When demand grows faster than supply, prices tend to rise." }, // PRAWDA
        { kind: 'choice', q: "There is a surplus of goods on the market (supply is greater than demand). What does this usually lead to?", options: ["Falling prices","Rising prices","No change","A ban on sales"] },
        { kind: 'choice', q: "An example of a substitute for coffee is…", options: ["tea","sugar","a cup","a coffee machine"], explain: "A substitute replaces a product. Sugar and a coffee machine are complements, i.e. goods bought together with coffee." },
        { kind: 'sort', q: "Substitutes or complements?", buckets: ["Substitutes","Complements"], items: [
          "Butter and margarine", // → Substitutes
          "A printer and ink", // → Complements
          "Train and bus", // → Substitutes
          "A car and fuel", // → Complements
        ] },
      ],
    },
    u3l2: {
      title: "Elasticity and opportunity cost",
      items: [
        { kind: 'teach', title: "How strongly do customers react to price?", body: [
          "Price elasticity of demand tells you how much sales change when the price changes.",
          "Elastic demand: a small price rise, a big drop in sales. Inelastic demand: people keep buying despite a price rise (medicines, electricity).",
          "Opportunity cost is the value of the best option you give up when you choose another one.",
        ] },
        { kind: 'choice', q: "Which product usually has the least elastic demand?", options: ["Insulin","Cinema tickets","Branded chocolate bars","Holidays abroad"] },
        { kind: 'choice', q: "You raise the price by 10% and sales fall by 30%. Demand is…", options: ["elastic","inelastic","completely fixed","equal to zero"], explain: "The quantity fell by more (30%) than the price rose (10%), so demand is elastic." },
        { kind: 'tf', q: "When demand is inelastic, a price rise usually increases revenue.", explain: "You sell only slightly less, but at a higher price, so revenue goes up." }, // PRAWDA
        { kind: 'choice', q: "Instead of taking a PLN 800 job, you spend Saturday on a course. What is the opportunity cost of the course?", options: ["The PLN 800 you could have earned from the job","Nothing, because it’s Saturday","Only the coffee during the break","Your neighbour’s travel costs"] },
        { kind: 'fill', q: "The value of the best option you give up is called the ___ cost.", options: ["opportunity","fixed","marginal","sunk"] },
      ],
    },
    u3l3: {
      title: "Costs and the break-even point",
      items: [
        { kind: 'teach', title: "When do you start making money?", body: [
          "Fixed costs do not depend on how much you sell (rent, salaries). Variable costs rise with every unit you sell (raw materials, courier fees).",
          "Contribution margin per unit is the price minus the variable cost. You use it to “pay off” your fixed costs.",
          "The break-even point (BEP) is the quantity at which revenue equals costs.",
          "A sunk cost is money already spent that you cannot get back. It should not affect decisions about the future.",
        ], formula: "BEP = fixed costs ÷ (price − variable cost per unit)" },
        { kind: 'sort', q: "Fixed or variable cost?", buckets: ["Fixed","Variable"], items: [
          "Rent for the premises", // → Fixed
          "Flour in a bakery", // → Variable
          "The accountant’s salary", // → Fixed
          "The courier fee per parcel", // → Variable
          "A subscription to invoicing software", // → Fixed
        ] },
        { kind: 'choice', q: "Fixed costs are PLN 10,000 a month, the price is PLN 50, and the variable cost is PLN 30 per unit. Where is the break-even point?", options: ["500 units","200 units","333 units","1,000 units"], explain: "10,000 ÷ (50 − 30) = 500 units." },
        { kind: 'fill', q: "Price minus variable cost per unit is the ___ margin.", options: ["contribution","net","EBITDA","tax"] },
        { kind: 'tf', q: "We have already spent PLN 200k on the project, so we must finish it, or the money will be wasted.", explain: "This is the sunk cost trap. The PLN 200k is spent whatever you decide. All that matters is whether further spending will pay off." }, // FAŁSZ
        { kind: 'choice', q: "Marginal cost is…", options: ["the cost of producing one extra unit","the cost of all production","the last invoice of the year","the cost of closing the company"] },
      ],
    },
  },
} satisfies UnitTr
