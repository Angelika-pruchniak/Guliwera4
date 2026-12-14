import type { UnitTr } from '../tlumaczenia'

// ai3: AI w pracy na co dzień – tłumaczenie EN. Źródło: ai.ts.
export default {
  title: "AI in everyday work",
  subtitle: "Emails, notes, Excel data and checking the results",
  lessons: {
    ai3l1: {
      title: "Emails, notes, meetings",
      items: [
        { kind: 'teach', title: "Cut the hours, not the thinking", body: [
          "AI is great at first drafts: emails, meeting notes, agendas, job descriptions.",
          "You add what AI doesn’t know: relationships, history, decisions and your company’s tone.",
          "The 80/20 rule: AI does 80% of the work in a few seconds, and you polish the most important 20%.",
        ] },
        { kind: 'choice', q: "You have rough notes from a meeting. What do you ask AI to do?", options: ["Organise them into decisions, tasks (who, by when) and open questions","Invent what else might have been said at the meeting","Send them straight to the whole company","Translate them into Chinese"] },
        { kind: 'tf', q: "It’s worth reading an email drafted by AI before you send it." }, // PRAWDA
        { kind: 'fill', q: "The rule for working with AI: AI writes the draft, and I add ___ and the decision.", options: ["context","emoji","random words","nothing"] },
        { kind: 'sort', q: "What can AI do, and what stays with you?", buckets: ["AI","You"], items: [
          "First draft of an email", // → AI
          "Meeting agenda", // → AI
          "Deciding on a promotion", // → You
          "A conversation with an employee", // → You
        ] },
      ],
    },
    ai3l2: {
      title: "Data and Excel with AI",
      items: [
        { kind: 'teach', title: "AI as an analyst’s assistant", body: [
          "You can ask for a formula: “Write an Excel formula that calculates the margin in column D from revenue in B and cost in C.”",
          "You can paste in a table (without sensitive data) and ask: “What 3 insights do you see? What looks unusual?”",
          "Always check the numbers on a small sample: AI can make mistakes in calculations.",
        ], example: "Prompt: “Column B is revenue, C is cost. Write a formula for D that shows the margin in %, and explain it in one sentence.”" },
        { kind: 'choice', q: "AI gives you a conclusion: “sales grew by 40%”. What do you do?", options: ["Check the calculation against the source data","Paste it into the board report without checking","Round it up to 50% because it sounds better","Ask AI if it’s sure – that’s enough"] },
        { kind: 'tf', q: "Before pasting a table into a chatbot, it’s worth removing personal and confidential data." }, // PRAWDA
        { kind: 'choice', q: "The best question to ask about a table of sales results is…", options: ["“What 3 trends do you see and what might have caused them? Mark what is a hypothesis.”","“Is it OK?”","“Change the numbers so they look better.”","“Do something with this.”"] },
        { kind: 'fill', q: "You first check AI’s calculations on a small ___.", options: ["sample","font","graphic","page"], explain: "Work out 2–3 rows by hand and compare them with AI’s result." },
      ],
    },
    ai3l3: {
      title: "Checking AI’s output",
      items: [
        { kind: 'teach', title: "Trust, but verify", body: [
          "Facts, dates, regulations, quotes and numbers: check them in the source.",
          "Ask AI for sources, then open them yourself: sometimes the source doesn’t exist or says something different.",
          "Important documents (contracts, offers, crisis statements) are always read by a person.",
        ] },
        { kind: 'sort', q: "What do you need to check against a source, and what is it enough simply to read?", buckets: ["Check the source","Just read it"], items: [
          "A quote from a law", // → Check the source
          "An amount from a report", // → Check the source
          "The date a regulation comes into force", // → Check the source
          "Name ideas for a workshop", // → Just read it
          "The tone of an email to the team", // → Just read it
        ] },
        { kind: 'choice', q: "AI gives you a source with a link. What do you do?", options: ["Open the link and check it says the same thing","Trust it, because there’s a link","Copy the link without opening it","Delete the link because it looks serious"] },
        { kind: 'tf', q: "AI can give you a source that doesn’t exist." }, // PRAWDA
        { kind: 'fill', q: "Before a contract, an offer or a crisis statement goes out, ___ always reads it.", options: ["a human","another chatbot","nobody","the printer"] },
      ],
    },
  },
} satisfies UnitTr
