import type { UnitTr } from '../tlumaczenia'

// ai2: Promptowanie – tłumaczenie EN. Źródło: ai.ts.
export default {
  title: "Prompting",
  subtitle: "Role, context, task, format and examples",
  lessons: {
    ai2l1: {
      title: "A good prompt in 5 steps",
      items: [
        { kind: 'teach', title: "The recipe for a prompt", body: [
          "Role: who the AI should be (“You are an experienced HR specialist”).",
          "Context: who it’s for, why, and in what situation.",
          "Task: one specific instruction.",
          "Format: length, form (list, table, email), tone.",
          "Example: show what the result should look like, if possible.",
        ], formula: "Role + Context + Task + Format (+ Example)", example: "Weak: “Write a post about holidays.”\nGood: “You are a copywriter. I’m writing to a team of 12 people to say that from January we will plan our holidays by the 15th of each month. Write a short, warm message for Slack, max 5 sentences, with one emoji.”" },
        { kind: 'order', q: "Put the parts of a good prompt in the recommended order", tokens: ["Role","Context","Task","Format"] },
        { kind: 'choice', q: "Which prompt will give the best result?", options: ["“You are a sales trainer. My team (5 people) is afraid of calling customers. Give me 3 fifteen-minute exercises, as a list.”","“Give me exercises.”","“Help me with my team.”","“Sales, exercises, quick!!!”"] },
        { kind: 'fill', q: "The part of a prompt that says whether the result should be a table, a list or an email is the ___.", options: ["format","role","model","context"] },
        { kind: 'tf', q: "The shorter the prompt, the better the answer, every time.", explain: "A short prompt forces the AI to guess. Context and format usually improve the result a lot." }, // FAŁSZ
      ],
    },
    ai2l2: {
      title: "Examples and iteration",
      items: [
        { kind: 'teach', title: "A conversation, not a single shot", body: [
          "The first answer is a draft. The best results come from 2–3 rounds of edits: “shorter”, “more human”, “add an example with numbers”.",
          "An example in the prompt (one or several) teaches the AI your style faster than a long description.",
          "You can ask the AI to ask you questions first: “Before you write, ask me the 3 questions you need answered.”",
        ] },
        { kind: 'choice', q: "The AI wrote an email, but it’s too formal. What do you do?", options: ["Write: “Rewrite it to be warmer and shorter, as if you were writing to a colleague.”","Delete the conversation and give up","Copy it without any changes","Send the same prompt again, word for word"] },
        { kind: 'tf', q: "Giving an example of the result you expect usually helps the AI match your style." }, // PRAWDA
        { kind: 'choice', q: "How can you get the AI to ask about missing information?", options: ["Write: “Before you start, ask me the questions you need answered.”","It can’t be done","Write the prompt in a different language","Add lots of exclamation marks"] },
        { kind: 'order', q: "Put the steps of working with AI on an important text in order", tokens: ["Prompt with context","First draft","Edits in 2–3 rounds","Fact-checking","Publishing"] },
      ],
    },
    ai2l3: {
      title: "Prompts for a manager’s tasks",
      items: [
        { kind: 'teach', title: "Ready-made templates", body: [
          "Summary: “Summarise this in 5 bullet points for the board. At the end: 1 risk and 1 decision to be made.”",
          "Feedback: “Help me prepare a conversation with an employee who keeps handing in reports late. Use the SBI model, a calm tone, 3 open questions.”",
          "Decision: “Compare option A and option B in a table: cost, time, risk, impact on the customer. At the end, give a recommendation with reasons.”",
        ] },
        { kind: 'match', q: "Match the task with a good answer format", pairs: [
          ["Comparing two offers","A table with criteria"],
          ["A note for the board","5 bullet points + a decision"],
          ["A meeting plan","An agenda with timings"],
          ["An announcement to the team","A short email or message"],
        ] },
        { kind: 'choice', q: "You want the AI to help you choose a supplier. The best prompt is…", options: ["“Compare suppliers A and B in a table: price, delivery time, quality, risk. Give a recommendation and tell me what information you’re missing to make a confident decision.”","“Which is better?”","“Choose for me.”","“Write something about suppliers.”"] },
        { kind: 'tf', q: "It’s worth asking the AI to say what it doesn’t know or what information it’s missing.", explain: "This reduces the risk of made-up answers and shows you what you need to fill in." }, // PRAWDA
        { kind: 'fill', q: "To prepare a feedback conversation, you can ask the AI to use the ___ model (situation, behaviour, impact).", options: ["SBI","BCG","ROI","MRR"], explain: "SBI stands for Situation, Behaviour, Impact." },
      ],
    },
  },
} satisfies UnitTr
