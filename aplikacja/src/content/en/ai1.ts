import type { UnitTr } from '../tlumaczenia'

// ai1: Rozmowa z chatem – tłumaczenie EN. Źródło: ai.ts.
export default {
  title: "Talking to a chatbot",
  subtitle: "How an AI chatbot works, where it gets things wrong, what to trust it with",
  lessons: {
    ai1l1: {
      title: "What is an AI chatbot?",
      items: [
        { kind: 'teach', title: "A language model in 3 sentences", body: [
          "Chatbots such as Claude, ChatGPT and Gemini run on large language models (LLMs).",
          "The model predicts the next words based on the huge amount of text it learned from. It doesn’t “know” things like an encyclopaedia; it puts together the most likely answer.",
          "That’s why it is great at writing, summarising and translating, but it can also state something untrue in a confident tone.",
        ], example: "Ask a chatbot to summarise an email: it will do it in a second. Ask it for today’s exact euro exchange rate without internet access: it may just guess." },
        { kind: 'choice', q: "What does a language model do when it answers?", options: ["It predicts the next words based on what it has learned","It looks up a ready-made answer in a database","It connects to a person who writes the answer","It copies the first page of Google results"] },
        { kind: 'tf', q: "If a chatbot answers in a confident tone, the answer is definitely true.", explain: "A confident tone doesn’t mean it’s true. Always check facts, numbers and sources." }, // FAŁSZ
        { kind: 'fill', q: "A made-up answer from AI that sounds convincing is called ___.", options: ["a hallucination","an illusion","a compilation","an update"], explain: "A hallucination is an answer that sounds believable but is untrue." },
        { kind: 'sort', q: "What is an AI chatbot good for, and where do you need to be careful?", buckets: ["Good for this","Be careful, check"], items: [
          "Summarising a long text", // → Good for this
          "A first draft of an email", // → Good for this
          "Brainstorming names", // → Good for this
          "Exact legal rules and dates", // → Be careful, check
          "Numbers and statistics without a source", // → Be careful, check
          "Medical advice", // → Be careful, check
        ] },
      ],
    },
    ai1l2: {
      title: "Context window and memory",
      items: [
        { kind: 'teach', title: "The chatbot only remembers this conversation", body: [
          "The model sees what is in the current conversation: your messages, its own replies and any attached files. This is the context window.",
          "A very long conversation can get “blurry”: things agreed earlier get lost. Then it’s better to start a new chat and paste in a short summary.",
          "Some apps have memory between conversations or projects with files. Check the settings to see exactly what is remembered.",
        ] },
        { kind: 'choice', q: "The conversation has been going on for an hour and the chatbot is forgetting what you agreed at the start. What do you do?", options: ["Start a new chat and paste in a short summary of what was agreed","Write in capital letters so it focuses","Ask the same question 5 times","Decide that AI is useless"] },
        { kind: 'tf', q: "The context window is everything the model “sees” in a given conversation." }, // PRAWDA
        { kind: 'choice', q: "Where is the best place to keep standing information about your company that the chatbot should keep coming back to?", options: ["In a project or custom instructions in the chatbot app","In every message, repeated word for word","Nowhere, the chatbot will guess","In the account name"] },
        { kind: 'match', q: "Match the term with its description", pairs: [
          ["Prompt","Your instruction to the AI"],
          ["Context","The information the model sees in the conversation"],
          ["Hallucination","A confident but made-up answer"],
          ["Model","The engine that generates the answers"],
        ] },
      ],
    },
    ai1l3: {
      title: "Safety and privacy",
      items: [
        { kind: 'teach', title: "What you can paste into a chatbot", body: [
          "Before you paste in any data, check your company’s rules and the tool’s settings (whether conversations are used to train models, and who has access to them).",
          "Don’t paste passwords, card numbers, customers’ personal data or company secrets if your company doesn’t allow it.",
          "Instead of real names and data, you can use placeholders (“Client A”, “Company X”).",
        ] },
        { kind: 'sort', q: "What can you safely paste into a public chatbot, and what not?", buckets: ["Usually fine","Don’t paste"], items: [
          "A draft LinkedIn post", // → Usually fine
          "A public article to summarise", // → Usually fine
          "Client data with their PESEL (Polish national ID number)", // → Don’t paste
          "A system password", // → Don’t paste
          "A confidential contract, without the company’s permission", // → Don’t paste
          "A general question about an Excel formula", // → Usually fine
        ] },
        { kind: 'choice', q: "You want a chatbot to help with a contract with a real client. The safest option is to…", options: ["replace names and data with placeholders and check your company’s rules","paste in the whole contract with all the data","send the contract to your private email and paste it into the chatbot from there","ask the client for the password to their account"] },
        { kind: 'tf', q: "The person who uses an AI answer is responsible for the decision made based on it.", explain: "AI is a tool. You are responsible for what you do with it." }, // PRAWDA
        { kind: 'fill', q: "Instead of the client’s real name, in the chat you write, for example, “___ A”.", options: ["Client","Password","PESEL","Login"], explain: "Placeholder data protects real people and companies." },
      ],
    },
  },
} satisfies UnitTr
