import type { UnitTr } from '../tlumaczenia'

// ai2: Promptowanie – tłumaczenie LV. Źródło: ai.ts.
export default {
  title: "Uzvedņu rakstīšana",
  subtitle: "Loma, konteksts, uzdevums, formāts un piemēri",
  lessons: {
    ai2l1: {
      title: "Laba uzvedne 5 soļos",
      items: [
        { kind: 'teach', title: "Uzvednes recepte", body: [
          "Loma: kādā lomā jādarbojas MI („Tu esi pieredzējusi personāla vadības speciāliste”).",
          "Konteksts: kam, kāpēc un kādā situācijā.",
          "Uzdevums: viens konkrēts norādījums.",
          "Formāts: garums, forma (saraksts, tabula, e-pasts), tonis.",
          "Piemērs: ja iespējams, parādi, kā jāizskatās rezultātam.",
        ], formula: "Loma + Konteksts + Uzdevums + Formāts (+ Piemērs)", example: "Vāja: „Uzraksti ierakstu par atvaļinājumu.”\nLaba: „Tu esi tekstu autore. Es rakstu 12 cilvēku komandai, ka no janvāra atvaļinājumus plānosim līdz katra mēneša 15. datumam. Uzraksti īsu, sirsnīgu ziņu Slack kanālam, ne vairāk kā 5 teikumos, ar vienu emocijzīmi.”" },
        { kind: 'order', q: "Sakārto labas uzvednes daļas ieteicamajā secībā", tokens: ["Loma","Konteksts","Uzdevums","Formāts"] },
        { kind: 'choice', q: "Kura uzvedne dos vislabāko rezultātu?", options: ["„Tu esi pārdošanas trenere. Mana komanda (5 cilvēki) baidās zvanīt klientiem. Iedod 3 vingrinājumus (katrs 15 minūtes) saraksta veidā.”","„Iedod vingrinājumus.”","„Palīdzi man ar komandu.”","„Pārdošana, vingrinājumi, ātri!!!”"] },
        { kind: 'fill', q: "Uzvednes daļa, kas nosaka, vai rezultātam jābūt tabulai, sarakstam vai e-pastam, ir ___.", options: ["formāts","loma","modelis","konteksts"] },
        { kind: 'tf', q: "Jo īsāka uzvedne, jo labāka atbilde – vienmēr.", explain: "Īsa uzvedne liek MI minēt. Konteksts un formāts parasti ļoti uzlabo rezultātu." }, // FAŁSZ
      ],
    },
    ai2l2: {
      title: "Piemēri un iterācija",
      items: [
        { kind: 'teach', title: "Saruna, nevis viens mēģinājums", body: [
          "Pirmā atbilde ir melnraksts. Vislabākos rezultātus dod 2–3 labojumu kārtas: „īsāk”, „cilvēcīgāk”, „pievieno piemēru ar skaitļiem”.",
          "Piemērs uzvednē (viens vai vairāki) iemāca MI tavu stilu ātrāk nekā garš apraksts.",
          "Vari palūgt, lai MI vispirms uzdotu tev jautājumus: „Pirms sāc rakstīt, uzdod man 3 jautājumus, uz kuriem tev vajag atbildes.”",
        ] },
        { kind: 'choice', q: "MI uzrakstīja e-pastu, bet tas ir pārāk oficiāls. Ko tu dari?", options: ["Rakstu: „Pārraksti siltāk un īsāk, it kā rakstītu kolēģei.”","Izdzēšu sarunu un padodos","Nokopēju to bez izmaiņām","Nosūtu to pašu uzvedni vēlreiz vārds vārdā"] },
        { kind: 'tf', q: "Gaidītā rezultāta piemērs parasti palīdz MI precīzāk atveidot tavu stilu." }, // PRAWDA
        { kind: 'choice', q: "Kā panākt, lai MI pajautātu par trūkstošo informāciju?", options: ["Uzrakstīt: „Pirms sāc, uzdod man jautājumus, uz kuriem tev vajag atbildes.”","To nav iespējams izdarīt","Uzrakstīt uzvedni citā valodā","Pievienot daudz izsaukuma zīmju"] },
        { kind: 'order', q: "Sakārto soļus darbā ar MI pie svarīga teksta", tokens: ["Uzvedne ar kontekstu","Pirmais melnraksts","Labojumi 2–3 kārtās","Faktu pārbaude","Publicēšana"] },
      ],
    },
    ai2l3: {
      title: "Uzvednes vadītāja uzdevumiem",
      items: [
        { kind: 'teach', title: "Gatavi paraugi", body: [
          "Kopsavilkums: „Apkopo šo 5 punktos valdei. Beigās: 1 risks un 1 lēmums, kas jāpieņem.”",
          "Atgriezeniskā saite: „Palīdzi man sagatavot sarunu ar darbinieku, kurš kavē atskaišu iesniegšanu. Izmanto SBI modeli, mierīgu toni un 3 atvērtā tipa jautājumus.”",
          "Lēmums: „Salīdzini A un B variantu tabulā: izmaksas, laiks, risks, ietekme uz klientu. Beigās sniedz ieteikumu ar pamatojumu.”",
        ] },
        { kind: 'match', q: "Savieno uzdevumu ar piemērotu atbildes formātu", pairs: [
          ["Divu piedāvājumu salīdzinājums","Tabula ar kritērijiem"],
          ["Ziņojums valdei","5 punkti + lēmums"],
          ["Sanāksmes plāns","Darba kārtība ar laika sadalījumu"],
          ["Paziņojums komandai","Īss e-pasts vai ziņa"],
        ] },
        { kind: 'choice', q: "Tu vēlies, lai MI palīdzētu izvēlēties piegādātāju. Labākā uzvedne ir…", options: ["„Salīdzini piegādātājus A un B tabulā: cena, piegādes termiņš, kvalitāte, risks. Sniedz ieteikumu un uzraksti, kādas informācijas tev trūkst, lai varētu droši izlemt.”","„Kurš ir labāks?”","„Izvēlies manā vietā.”","„Uzraksti kaut ko par piegādātājiem.”"] },
        { kind: 'tf', q: "Ir vērts lūgt MI uzrakstīt, ko tas nezina vai kādas informācijas tam trūkst.", explain: "Tas mazina izdomātu atbilžu risku un parāda, kas tev jāpapildina." }, // PRAWDA
        { kind: 'fill', q: "Lai sagatavotu atgriezeniskās saites sarunu, vari lūgt MI izmantot ___ modeli (situācija, uzvedība, ietekme).", options: ["SBI","BCG","ROI","MRR"], explain: "SBI: Situation, Behavior, Impact – situācija, uzvedība, ietekme." },
      ],
    },
  },
} satisfies UnitTr
