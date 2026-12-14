import type { UnitTr } from '../tlumaczenia'

// ai1: Rozmowa z chatem – tłumaczenie LV. Źródło: ai.ts.
export default {
  title: "Saruna ar tērzēšanas robotu",
  subtitle: "Kā darbojas MI tērzēšanas robots, kur tas kļūdās, ko tam uzticēt",
  lessons: {
    ai1l1: {
      title: "Kas ir MI tērzēšanas robots",
      items: [
        { kind: 'teach', title: "Valodas modelis 3 teikumos", body: [
          "Tērzēšanas roboti, piemēram, Claude, ChatGPT un Gemini, darbojas, izmantojot lielos valodas modeļus (LLM) – mākslīgā intelekta (MI) sistēmas.",
          "Modelis paredz nākamos vārdus, balstoties uz milzīgu tekstu apjomu, no kura tas ir mācījies. Tas „nezina” lietas kā enciklopēdija, bet saliek visticamāko atbildi.",
          "Tāpēc tas lieliski raksta, apkopo un tulko, bet var arī pārliecinošā tonī pateikt nepatiesību.",
        ], example: "Palūdz tērzēšanas robotam apkopot e-pastu – tas to izdarīs sekundē. Palūdz tam pateikt šodienas precīzo eiro kursu, kad tam nav piekļuves internetam, – tas var vienkārši minēt." },
        { kind: 'choice', q: "Ko dara valodas modelis, kad tas atbild?", options: ["Paredz nākamos vārdus, balstoties uz to, ko ir iemācījies","Meklē gatavu atbildi datubāzē","Savienojas ar cilvēku, kurš uzraksta atbildi","Nokopē pirmo Google rezultātu lapu"] },
        { kind: 'tf', q: "Ja tērzēšanas robots atbild pārliecinošā tonī, atbilde noteikti ir patiesa.", explain: "Pārliecinošs tonis nenozīmē, ka tā ir patiesība. Faktus, skaitļus un avotus vienmēr pārbaudi." }, // FAŁSZ
        { kind: 'fill', q: "Izdomātu, bet pārliecinoši skanošu MI atbildi sauc par ___.", options: ["halucināciju","ilūziju","kompilāciju","atjauninājumu"], explain: "Halucinācija ir atbilde, kas izklausās ticami, bet ir nepatiesa." },
        { kind: 'sort', q: "Kam MI tērzēšanas robots labi noder un kur jābūt uzmanīgam?", buckets: ["Labi noder","Uzmanies, pārbaudi"], items: [
          "Gara teksta kopsavilkums", // → Labi noder
          "E-pasta pirmā versija", // → Labi noder
          "Prāta vētra nosaukumiem", // → Labi noder
          "Precīzas tiesību normas un datumi", // → Uzmanies, pārbaudi
          "Skaitļi un statistika bez avota", // → Uzmanies, pārbaudi
          "Medicīniski padomi", // → Uzmanies, pārbaudi
        ] },
      ],
    },
    ai1l2: {
      title: "Konteksta logs un atmiņa",
      items: [
        { kind: 'teach', title: "Tērzēšanas robots atceras tikai šo sarunu", body: [
          "Modelis redz to, kas ir pašreizējā sarunā: tavus ziņojumus, savas atbildes un pievienotos failus. Tas ir konteksta logs.",
          "Ļoti gara saruna var „izplūst”: agrāk norunātais aizmirstas. Tad labāk sāc jaunu tērzēšanu un ielīmē īsu kopsavilkumu.",
          "Dažām lietotnēm ir atmiņa starp sarunām vai projekti ar failiem. Iestatījumos pārbaudi, ko tieši tās atceras.",
        ] },
        { kind: 'choice', q: "Saruna ilgst jau stundu, un tērzēšanas robots aizmirst sākumā norunāto. Ko tu dari?", options: ["Sāku jaunu tērzēšanu un ielīmēju īsu norunātā kopsavilkumu","Rakstu ar lielajiem burtiem, lai tas koncentrētos","Uzdodu to pašu jautājumu 5 reizes","Nolemju, ka MI neder"] },
        { kind: 'tf', q: "Konteksta logs ir viss, ko modelis „redz” konkrētajā sarunā." }, // PRAWDA
        { kind: 'choice', q: "Kur vislabāk glabāt pastāvīgu informāciju par uzņēmumu, pie kuras tērzēšanas robotam jāatgriežas?", options: ["Projektā vai pastāvīgajās instrukcijās tērzēšanas lietotnē","Katrā ziņojumā no jauna, vārds vārdā","Nekur, tērzēšanas robots uzminēs","Konta nosaukumā"] },
        { kind: 'match', q: "Savieno jēdzienu ar aprakstu", pairs: [
          ["Uzvedne","Tavs norādījums mākslīgajam intelektam"],
          ["Konteksts","Informācija, ko modelis redz sarunā"],
          ["Halucinācija","Pārliecinoša, bet izdomāta atbilde"],
          ["Modelis","Dzinējs, kas ģenerē atbildes"],
        ] },
      ],
    },
    ai1l3: {
      title: "Drošība un privātums",
      items: [
        { kind: 'teach', title: "Ko drīkst ielīmēt tērzēšanas robotā", body: [
          "Pirms ielīmē datus, pārbaudi uzņēmuma noteikumus un rīka iestatījumus (vai sarunas izmanto modeļu apmācībai un kam tām ir piekļuve).",
          "Neielīmē paroles, maksājumu karšu numurus, klientu personas datus vai uzņēmuma noslēpumus, ja uzņēmums to neatļauj.",
          "Īstu vārdu un datu vietā vari izmantot nosacītus apzīmējumus („Klients A”, „Uzņēmums X”).",
        ] },
        { kind: 'sort', q: "Ko vari droši ielīmēt publiski pieejamā tērzēšanas robotā un ko ne?", buckets: ["Parasti var","Neielīmē"], items: [
          "LinkedIn ieraksta melnraksts", // → Parasti var
          "Publisks raksts kopsavilkuma sagatavošanai", // → Parasti var
          "Klienta dati ar personas kodu (Polijā – PESEL)", // → Neielīmē
          "Sistēmas parole", // → Neielīmē
          "Konfidenciāls līgums bez uzņēmuma atļaujas", // → Neielīmē
          "Vispārīgs jautājums par Excel formulu", // → Parasti var
        ] },
        { kind: 'choice', q: "Tu vēlies, lai tērzēšanas robots palīdzētu sagatavot līgumu ar īstu klientu. Visdrošāk ir…", options: ["aizstāt vārdus un datus ar nosacītiem apzīmējumiem un pārbaudīt uzņēmuma noteikumus","ielīmēt visu līgumu ar visiem datiem","nosūtīt līgumu uz savu privāto e-pastu un no turienes ielīmēt tērzēšanas robotā","palūgt klientam viņa konta paroli"] },
        { kind: 'tf', q: "Par lēmumu, kas pieņemts, balstoties uz MI atbildi, atbild cilvēks, kurš šo atbildi izmanto.", explain: "MI ir rīks. Par to, ko tu ar to dari, atbildi tu." }, // PRAWDA
        { kind: 'fill', q: "Klienta īstā vārda vietā tērzēšanas robotam tu raksti, piemēram, „___ A”.", options: ["Klients","Parole","PESEL","Lietotājvārds"], explain: "Nosacīti apzīmējumi aizsargā īstus cilvēkus un uzņēmumus." },
      ],
    },
  },
} satisfies UnitTr
