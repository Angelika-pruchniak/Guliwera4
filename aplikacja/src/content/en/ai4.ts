import type { UnitTr } from '../tlumaczenia'

// ai4: Proste strony i aplikacje z AI – tłumaczenie EN. Źródło: ai.ts.
export default {
  title: "Simple websites and apps with AI",
  subtitle: "From a description to a working page, with no programming",
  lessons: {
    ai4l1: {
      title: "A description instead of code",
      items: [
        { kind: 'teach', title: "You build with words", body: [
          "Modern chatbots can build a simple web page, calculator, quiz or form from a description alone. In Claude these are called artifacts; other tools have similar features.",
          "The most important thing is a good brief: who it’s for, what it should do, which fields and buttons it needs, and which colours.",
          "Start with the simplest version. Add features one at a time and check each one.",
        ], example: "Prompt: “Make a margin calculator page for a small café. Fields: price of a coffee, cost of ingredients, coffees sold per day. Result: margin in PLN and %, monthly profit. Colours: cream and coral. In English.”" },
        { kind: 'order', q: "Put the steps for building a simple app with AI in order", tokens: ["Description: who it’s for and why","List of features","First version","Testing with examples","Fixes","Sharing"] },
        { kind: 'choice', q: "Which description will give a better first version of the app?", options: ["“A holiday calculator for a team of 10: I enter people’s holiday dates and see who is working in a given week and whether at least 6 people are left in the team.”","“Make a holiday app.”","“Something like Excel, but better.”","“An app that does everything.”"] },
        { kind: 'tf', q: "It’s better to build the simplest version first and then add features." }, // PRAWDA
        { kind: 'fill', q: "In Claude, interactive pages and apps created in the chat are called ___.", options: ["artifacts","spreadsheets","macros","plug-ins"], explain: "An artifact is a preview of a page or app next to the conversation, which you can improve and share." },
      ],
    },
    ai4l2: {
      title: "Testing and fixes",
      items: [
        { kind: 'teach', title: "Test it like a customer", body: [
          "Click every button. Enter strange data: 0, an empty value, a very large number.",
          "Check it on a phone: most people will open the page on their mobile.",
          "Describe a bug precisely: “When I enter 0 in the price field, it shows NaN. It should show a message: enter a price greater than zero.”",
        ] },
        { kind: 'choice', q: "What is the best way to report a bug in the app to AI?", options: ["“When I enter 0 in the Price field, the result is NaN. An error message should appear.”","“It doesn’t work.”","“Fix everything.”","“It’s wrong, start again.”"] },
        { kind: 'sort', q: "What do you test in a calculator?", buckets: ["Must be checked","Doesn’t matter"], items: [
          "The result for typical data", // → Must be checked
          "An empty field", // → Must be checked
          "How it looks on a phone", // → Must be checked
          "The colour of the mouse cursor", // → Doesn't matter
        ] },
        { kind: 'tf', q: "A page built by AI doesn’t need testing." }, // FAŁSZ
        { kind: 'fill', q: "Most people will open your page on their ___, so check it there too.", options: ["phone","printer","TV","watch"] },
      ],
    },
    ai4l3: {
      title: "What to do with a finished page",
      items: [
        { kind: 'teach', title: "From the chat to people", body: [
          "You can share a simple page with a link (for example by publishing an artifact), upload it as an HTML file to your company website, or give it to your team as an internal tool.",
          "Before you share it, check that it contains no confidential data and that the tool doesn’t promise more than it delivers.",
          "Forms that collect personal data need consent and a GDPR privacy notice. Your legal team or hosting company can help with this.",
        ] },
        { kind: 'choice', q: "You’ve used AI to build a sign-up form for a webinar that collects email addresses. What is missing before you publish it?", options: ["Consent and information about data processing (GDPR)","More colours","An animation on the button","Nothing, it’s ready to publish"] },
        { kind: 'tf', q: "An internal tool for your team should also be checked for confidential data." }, // PRAWDA
        { kind: 'match', q: "Match the idea with the type of app", pairs: [
          ["A quick team survey","Form"],
          ["Working out margin and price","Calculator"],
          ["Training new employees","Quiz"],
          ["An overview of the week’s tasks","Board (kanban)"],
        ] },
        { kind: 'choice', q: "Your calculator page is going out to customers. What do you check at the end?", options: ["That it works on a phone, contains no confidential data and doesn’t promise more than it delivers","That it has as many animations as possible","That it’s in a foreign language","Nothing, AI has surely done it right"] },
      ],
    },
  },
} satisfies UnitTr
