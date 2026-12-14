import type { UnitTr } from '../tlumaczenia'

// u8: Makro i inwestycje – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Macro and investing",
  subtitle: "Inflation, interest rates, ROI, NPV",
  lessons: {
    u8l1: {
      title: "Inflation and interest rates",
      items: [
        { kind: 'teach', title: "The economy around your business", body: [
          "Inflation is a rise in the general level of prices: the same money buys you less.",
          "In Poland, interest rates are set by the Monetary Policy Council (RPP) of the National Bank of Poland (NBP). Higher rates make loans more expensive and usually slow inflation down.",
          "GDP is the value of all goods and services produced in a country over a given period.",
        ] },
        { kind: 'tf', q: "Inflation is 5% and your salary goes up by 3%. In real terms, you earn less.", explain: "Real change ≈ 3% − 5% = −2%." }, // PRAWDA
        { kind: 'choice', q: "Who sets the interest rates of the NBP (Poland’s central bank)?", options: ["The Monetary Policy Council","The Ministry of Finance","The Sejm (Polish parliament)","The Warsaw Stock Exchange"] },
        { kind: 'choice', q: "The central bank raises interest rates. What usually happens to the instalment on a variable-rate loan?", options: ["It goes up","It goes down","It stays the same","It disappears"] },
        { kind: 'choice', q: "GDP is…", options: ["the value of goods and services produced in a country over a given period","the state budget","the total of all salaries","the value of exports"] },
        { kind: 'choice', q: "The Polish zloty weakens against the euro. Who does this usually help?", options: ["A Polish exporter selling in euros","An importer paying in euros","Tourists going to Spain","Nobody"] },
      ],
    },
    u8l2: {
      title: "ROI and payback period",
      items: [
        { kind: 'teach', title: "Is it worth it?", body: [
          "ROI (return on investment) shows how much you earned compared with how much you put in.",
          "The payback period tells you how long it takes to get your money back.",
        ], formula: "ROI = (returns − cost) ÷ cost\nPayback period = investment ÷ annual cash inflow" },
        { kind: 'choice', q: "An investment of PLN 100,000 brings in PLN 130,000 in total. What is the ROI?", options: ["30%","130%","13%","3%"] },
        { kind: 'choice', q: "A machine costs PLN 120,000 and generates PLN 40,000 in cash per year. What is the payback period?", options: ["3 years","4 years","1.2 years","12 years"] },
        { kind: 'tf', q: "ROI tells you nothing about how long you wait for the return.", explain: "30% in one year and 30% in 10 years are completely different investments. That’s why time matters too." }, // PRAWDA
        { kind: 'choice', q: "A campaign cost PLN 10,000 and generated PLN 25,000 in margin. What is the ROI?", options: ["150%","250%","25%","15%"], explain: "(25,000 − 10,000) ÷ 10,000 = 1.5, which is 150%." },
      ],
    },
    u8l3: {
      title: "Time value of money and NPV",
      items: [
        { kind: 'teach', title: "PLN 1 today > PLN 1 tomorrow", body: [
          "Money today is worth more than the same amount a year from now: you can invest it, and inflation eats away at its value.",
          "Discounting converts future amounts into today’s money.",
          "NPV (net present value) is the sum of discounted future cash flows minus the initial investment. NPV > 0 means the investment creates value.",
        ], formula: "Value today = future amount ÷ (1 + r)ⁿ" },
        { kind: 'choice', q: "Would you rather have PLN 1,000 today or PLN 1,000 in a year?", options: ["Today, because I can invest it before it loses value","In a year, because there will be more of it","It makes no difference","In a year, because inflation increases the value of money"] },
        { kind: 'choice', q: "How much is PLN 1,100 received in a year’s time worth today, at a rate of 10%?", options: ["PLN 1,000","PLN 1,100","PLN 1,210","PLN 990"], explain: "1,100 ÷ 1.10 = PLN 1,000." },
        { kind: 'tf', q: "A project with a negative NPV (at the right discount rate) destroys value." }, // PRAWDA
        { kind: 'choice', q: "When the discount rate is higher, the present value of future cash flows is…", options: ["lower","higher","the same","always zero"] },
        { kind: 'fill', q: "We invest if NPV is ___ zero.", options: ["greater than","less than","equal to","independent of"] },
      ],
    },
  },
} satisfies UnitTr
