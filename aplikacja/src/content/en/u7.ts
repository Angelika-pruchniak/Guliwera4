import type { UnitTr } from '../tlumaczenia'

// u7: Prowadzenie zespołu – tłumaczenie EN. Źródło: kurs.ts.
export default {
  title: "Leading a team",
  subtitle: "Priorities, goals, delegation, feedback",
  lessons: {
    u7l1: {
      title: "Priorities",
      items: [
        { kind: 'teach', title: "Not everything was due yesterday", body: [
          "The urgent/important matrix (associated with Eisenhower): do important and urgent tasks now, schedule important but not urgent ones, delegate urgent but unimportant ones, and drop the rest.",
          "The “important, not urgent” quadrant is where growth happens, so block time for it in your calendar.",
          "The impact/effort matrix: start with quick wins (high impact, low effort).",
        ] },
        { kind: 'match', q: "What do you do with the task?", pairs: [
          ["Important and urgent","Do it now"],
          ["Important, not urgent","Schedule it"],
          ["Urgent, not important","Delegate it"],
          ["Neither urgent nor important","Drop it"],
        ] },
        { kind: 'choice', q: "A key customer has a serious technical failure and the contract is at risk. What do you do?", options: ["Deal with it straight away","Schedule it for next week","Remove it from the list","Put it off until Friday"] },
        { kind: 'choice', q: "Where does “prepare a one-year team development plan” go?", options: ["Important, not urgent: schedule it in the calendar","Urgent and important","To be dropped","To be handed to the intern"] },
        { kind: 'choice', q: "According to the impact/effort matrix, which idea should you do first?", options: ["High impact, low effort","Low impact, high effort","High impact, high effort","Low impact, low effort"] },
        { kind: 'tf', q: "Important but not urgent tasks are the easiest to neglect.", explain: "Nothing is on fire, so they lose out to emails. That is why you should reserve time for them." }, // PRAWDA
      ],
    },
    u7l2: {
      title: "Goals: SMART, KPIs, OKRs",
      items: [
        { kind: 'teach', title: "A goal you can check", body: [
          "SMART: a goal that is specific, measurable, achievable, relevant and time-bound.",
          "A KPI is a key performance indicator that you measure regularly.",
          "An OKR is an ambitious goal (Objective) plus 2–5 measurable Key Results.",
        ] },
        { kind: 'choice', q: "Which goal is SMART?", options: ["Raise the shop’s conversion rate from 1.8% to 2.5% by 30 June","Improve sales","Be the best team","Do more marketing"] },
        { kind: 'match', q: "Decode SMART", pairs: [
          ["S","Specific"],
          ["M","Measurable"],
          ["A","Achievable"],
          ["R","Relevant"],
          ["T","Time-bound"],
        ] },
        { kind: 'choice', q: "A Key Result in an OKR should be…", options: ["measurable, e.g. “NPS from 30 to 45”","general, e.g. “happy customers”","a list of tasks","secret"] },
        { kind: 'tf', q: "KPIs and OKRs are exactly the same thing.", explain: "A KPI is an indicator you monitor all the time. An OKR is an ambitious goal for a period, with measurable results. A KPI often helps to measure a KR." }, // FAŁSZ
        { kind: 'fill', q: "An indicator that you measure regularly to assess performance is called a ___.", options: ["KPI","CAPEX","SWOT","MECE"] },
      ],
    },
    u7l3: {
      title: "Delegation and feedback",
      items: [
        { kind: 'teach', title: "Hand over the task, not just the work", body: [
          "When you delegate, agree on: the expected outcome, the deadline, the resources, how much they can decide, and when you will check in. Do not dictate “how” unless you have to.",
          "Feedback: describe the situation, the specific behaviour and its impact. Then ask for their view and agree on the next step together.",
          "Avoid judging the person (“you are careless”). Talk about facts.",
        ] },
        { kind: 'choice', q: "Which feedback is the best?", options: ["At Tuesday’s meeting you interrupted the client three times and the client withdrew. How do you see it?","You are rude.","You always interrupt people.","That was poor, do better."] },
        { kind: 'tf', q: "Delegating means handing over a task together with responsibility for the outcome and the authority needed." }, // PRAWDA
        { kind: 'order', q: "Put the feedback in the right order", tokens: ["Situation: yesterday’s presentation","Behaviour: slides with no conclusions","Impact: the board did not make a decision","Question: what will help next time?"] },
        { kind: 'choice', q: "What should you avoid when delegating?", options: ["Taking the task back at the first problem","Setting a deadline","Saying what outcome you expect","Agreeing on a checkpoint"] },
        { kind: 'choice', q: "Micromanagement is…", options: ["excessive control over the details of the team’s work","managing a small company","delegating small tasks","short meetings"] },
      ],
    },
  },
} satisfies UnitTr
