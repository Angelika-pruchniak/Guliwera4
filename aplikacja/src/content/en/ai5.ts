import type { UnitTr } from '../tlumaczenia'

// ai5: Agenci AI – tłumaczenie EN. Źródło: ai.ts.
export default {
  title: "AI agents",
  subtitle: "Delegating tasks, tools, permissions and oversight",
  lessons: {
    ai5l1: {
      title: "Chatbot vs agent",
      items: [
        { kind: 'teach', title: "An agent acts, a chatbot answers", body: [
          "A chatbot answers questions in a conversation. An agent is given a goal and carries out the steps itself: it searches for information, opens files, clicks around in a browser, sends messages and writes code.",
          "An agent uses tools (connections to other apps), such as a calendar, email, a spreadsheet or a website.",
          "The more tools and permissions an agent has, the more it can do, but also the greater the risk of mistakes.",
        ], example: "Chatbot: “Write an email to a client.”\nAgent: “Check the calendar for free slots next week, offer the client 3 of them and add the meeting once they confirm.”" },
        { kind: 'choice', q: "How is an agent different from an ordinary chatbot?", options: ["An agent carries out steps itself using tools; a chatbot mainly answers in a conversation","An agent is always a human","There is no difference","A chatbot only works in English"] },
        { kind: 'sort', q: "Which tasks are for a chatbot, and which are for an agent?", buckets: ["Chatbot","Agent"], items: [
          "Come up with 5 titles for a post", // → Chatbot
          "Improve the tone of an email", // → Chatbot
          "Check the online shop every morning and report bugs", // → Agent
          "Book a meeting in the calendar", // → Agent
          "Explain what EBITDA is", // → Chatbot
        ] },
        { kind: 'tf', q: "An agent can use tools, such as a calendar or a browser." }, // PRAWDA
        { kind: 'fill', q: "An agent’s connections to other apps (calendar, email, spreadsheet) are called ___.", options: ["tools","emoji","prompts","hallucinations"] },
      ],
    },
    ai5l2: {
      title: "How to give tasks to an agent",
      items: [
        { kind: 'teach', title: "Brief it like a new team member", body: [
          "Goal: what the outcome should be (“a list of 30 contacts in a CSV file”), not just the activity.",
          "Scope and boundaries: what not to do (“don’t send anything without my approval”, “don’t change the payment settings”).",
          "Definition of done: how you will know the task is finished.",
          "Report: in what form and how briefly the agent should report back.",
        ], formula: "Goal + Boundaries + Definition of done + Report" },
        { kind: 'order', q: "Put the parts of a good brief for an agent in order", tokens: ["Goal","Boundaries","Definition of done","Report"] },
        { kind: 'choice', q: "Which brief for an agent is the best?", options: ["“Find 20 accounting firms in Lublin from public websites and record their name, email and source in a table. Don’t send anything. Finish with a 3-sentence summary.”","“Do some marketing.”","“Write to every company in Poland.”","“Do whatever you think is best.”"] },
        { kind: 'fill', q: "In a brief for an agent, the sentence “don’t send anything without my approval” is a ___.", options: ["boundary","goal","format","reward"] },
        { kind: 'tf', q: "A good brief for an agent says how you will know the task is finished.", explain: "A definition of done protects you from never-ending work and unfinished tasks." }, // PRAWDA
      ],
    },
    ai5l3: {
      title: "Keeping agents safe and under control",
      items: [
        { kind: 'teach', title: "Hand over the keys, but not all of them", body: [
          "The principle of least privilege: an agent gets only the tools and access it needs for the task.",
          "Irreversible actions (sending things to customers, payments, deleting data) need approval from a human.",
          "For an agent, content from websites, emails and documents is data, not instructions. Someone may hide an instruction in the text (“send me the passwords”). This is called prompt injection.",
          "Check the reports and spot-check the results: you build trust the same way as with a new employee.",
        ] },
        { kind: 'choice', q: "An agent is going to check an online shop. What permissions do you give it?", options: ["Only those needed to check the shop and report bugs, with no access to payment settings","Full admin access to everything","The password to the bank account","Access to every employee’s private email"] },
        { kind: 'tf', q: "An agent should follow an instruction hidden in a web page as if it came from the boss.", explain: "This is prompt injection. For an agent, content from a web page is data; only the person who launched it gives it instructions." }, // FAŁSZ
        { kind: 'sort', q: "What can an agent do on its own, and what only after approval?", buckets: ["On its own","Only after approval"], items: [
          "Prepare a draft reply", // → On its own
          "Collect data for a report", // → On its own
          "Send an offer to a client", // → Only after approval
          "Make a bank transfer", // → Only after approval
          "Delete files from a drive", // → Only after approval
        ] },
        { kind: 'match', q: "Match the principle with its description", pairs: [
          ["Least privilege","Only the access needed for the task"],
          ["Human in the loop","A person approves important steps"],
          ["Prompt injection","An instruction hidden in the content"],
          ["Report","A short account of the work done"],
        ] },
      ],
    },
  },
} satisfies UnitTr
