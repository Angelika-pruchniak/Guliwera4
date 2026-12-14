import type { UnitTr } from '../tlumaczenia'

// eplus1: Erasmus+ demo (prototips) – LV MELNRAKSTS. Avots: erasmus.ts. Summas eiro (tā pati loģika kā PL).
export default {
  title: "Bizness un MI 5 minūtēs",
  subtitle: "Prototips: budžets, pakalpojuma cena, MI pārbaude",
  lessons: {
    eplus1l1: {
      title: "Pirmā alga un budžets",
      items: [
        { kind: 'teach', title: "Bruto, neto un mēneša plāns", body: [
          "Bruto alga ir summa, kas norādīta līgumā. Neto alga ir summa, kas nonāk tavā kontā.",
          "Starpība ir ieturējumi: iedzīvotāju ienākuma nodoklis un sociālās apdrošināšanas iemaksas. To apmērs ir atkarīgs no valsts un līguma veida, tāpēc vienmēr pārbaudi algas aprēķina lapiņu.",
          "Budžetu plāno no neto summas. Populārs noteikums 50/30/20: puse vajadzībām, 30 % izpriecām, 20 % uzkrājumiem. Tas ir sākumpunkts, nevis stingrs likums.",
        ], formula: "Neto = bruto − nodoklis − iemaksas", example: "Tava neto alga ir 1000 eiro. Pēc noteikuma 50/30/20: 500 eiro vajadzībām, 300 eiro izpriecām un 200 eiro uzkrājumiem." },
        { kind: 'fill', q: "Līgumā norādītā summa pirms ieturējumiem ir ___ alga.", options: ["bruto","neto","gada","minimālā"], explain: "Bruto ir summa pirms ieturējumiem. Neto paliek pēc nodokļa un iemaksu atskaitīšanas." },
        { kind: 'tf', q: "Kontā parasti tiek ieskaitīts mazāk, nekā ir bruto alga.", explain: "Darba devējs ietur nodokli un iemaksas, tāpēc neto alga ir mazāka par bruto." }, // PRAWDA
        { kind: 'choice', q: "Tava neto alga ir 1000 eiro, un tu izmanto noteikumu 50/30/20. Cik tu katru mēnesi uzkrāj?", options: ["200 eiro","300 eiro","500 eiro","100 eiro"], explain: "20 % no 1000 eiro ir 200 eiro." },
        { kind: 'sort', q: "Kurā budžeta daļā tas iederas?", buckets: ["Vajadzības","Izpriecas","Uzkrājumi"], items: [
          "Īre", // → Vajadzības
          "Mēnešbiļete", // → Vajadzības
          "Koncerts", // → Izpriecas
          "Jauna spēle", // → Izpriecas
          "Ārkārtas fonds", // → Uzkrājumi
        ] },
        { kind: 'choice', q: "Ko vērts pārbaudīt algas aprēķina lapiņā?", options: ["Bruto summu, ieturējumus un neto summu","Tikai uzņēmuma logotipu","Tikai izdrukas datumu","Neko, tā ir formalitāte"], explain: "Lapiņa parāda, no kā veidojas tava alga. Ja to izlasi, ātrāk pamanīsi kļūdu stundās vai likmē." },
      ],
    },
    eplus1l2: {
      title: "Cik maksā mans pakalpojums?",
      items: [
        { kind: 'teach', title: "Cena, kas atmaksājas", body: [
          "Pakalpojuma cenai jāsedz izmaksas: materiāli, tavs laiks un daļa no fiksētajām izmaksām (piem., instrumenti, ceļš, telefons).",
          "Izmaksām pieskaiti uzcenojumu jeb peļņu. Bez tā tu strādā, bet tavs uzņēmums neattīstās.",
          "Pārbaudi arī konkurentu cenas. Tev nav jābūt lētākajam: klients maksā par kvalitāti, precizitāti un uzticību.",
        ], formula: "Cena = materiāli + laiks × likme + uzcenojums", example: "Velosipēda remonts: detaļas 10 eiro, 1 darba stunda par 20 eiro. Izmaksas: 30 eiro. Uzcenojums 20 %: 6 eiro. Cena: 36 eiro." },
        { kind: 'choice', q: "Detaļas maksā 10 eiro, darbs aizņem 1 stundu, un tava likme ir 20 eiro stundā. Cik tev izmaksā pakalpojums?", options: ["30 eiro","20 eiro","10 eiro","40 eiro"], explain: "10 eiro + 1 × 20 eiro = 30 eiro." },
        { kind: 'choice', q: "Pakalpojuma izmaksas ir 30 eiro. Tu pieskaiti 20 % uzcenojumu. Kāda ir cena?", options: ["36 eiro","40 eiro","32 eiro","60 eiro"], explain: "20 % no 30 eiro ir 6 eiro. 30 + 6 = 36 eiro." },
        { kind: 'tf', q: "Ja cena sedz tikai materiālus, pakalpojums atmaksājas.", explain: "Tad tu par brīvu atdod savu laiku un fiksētās izmaksas. Cenai jāsedz visas izmaksas un jādod peļņa." }, // FAŁSZ
        { kind: 'order', q: "Sakārto pakalpojuma cenas noteikšanas soļus", tokens: ["Saskaiti materiālus","Novērtē darba laiku","Pieskaiti fiksētās izmaksas","Pieskaiti uzcenojumu","Salīdzini ar konkurentiem"], explain: "Vispirms izmaksas, tad peļņa, beigās pārbaude tirgū." },
        { kind: 'fill', q: "Cenas daļa, kas tev paliek pēc izmaksu segšanas, ir ___.", options: ["uzcenojums","atlaide","avanss","rēķins"], explain: "Uzcenojums ir cenā iekļautā peļņa." },
      ],
    },
    eplus1l3: {
      title: "Pārbaudu MI atbildi",
      items: [
        { kind: 'teach', title: "MI palīdz, atbildi tu", body: [
          "MI tērzēšanas robots raksta raiti, bet var sniegt nepatiesus faktus, skaitļus vai avotus. To sauc par halucināciju.",
          "Svarīgu informāciju pārbaudi uzticamā avotā: iestādes oficiālajā tīmekļvietnē, normatīvajos aktos, pie ražotāja vai pie skolotāja.",
          "Neielīmē tērzēšanas robotā personas datus vai uzņēmuma konfidenciālu informāciju. Ja izmanto MI skolā vai darbā, ievēro tur noteiktos noteikumus.",
        ], example: "MI norādīja dokumenta iesniegšanas termiņu. Pirms to pieraksti, tu to pārbaudi iestādes oficiālajā tīmekļvietnē." },
        { kind: 'tf', q: "Ja MI atbilde izklausās pārliecinoša, tā ir patiesa.", explain: "Pārliecinošs tonis neko neliecina par patiesību. MI var kļūdīties tikpat pārliecinoši, kā būt pareizs." }, // FAŁSZ
        { kind: 'choice', q: "MI citēja noteikumus un panta numuru. Ko tu dari?", options: ["Pārbaudu to oficiālajā normatīvā akta tekstā","Nokopēju bez pārbaudes","Pajautāju MI, vai tas ir pārliecināts","Nomainu numuru pret citu"], explain: "MI var izdomāt panta numuru. Patiesības avots ir oficiālais teksts." },
        { kind: 'sort', q: "Vai to drīkst ielīmēt publiski pieejamā MI tērzēšanas robotā?", buckets: ["Drīkst","Neielīmēt"], items: [
          "Vispārīgs jautājums par mājsaimniecības budžetu", // → Drīkst
          "Lūgums uzlabot manu CV bez kontaktinformācijas", // → Drīkst
          "Klienta personas apliecības numurs", // → Neielīmēt
          "Uzņēmuma konta parole", // → Neielīmēt
          "Uzņēmuma konfidenciālais cenrādis", // → Neielīmēt
        ] },
        { kind: 'order', q: "Sakārto atbildīgas MI lietošanas soļus", tokens: ["Uzdod skaidru jautājumu","Kritiski izlasi atbildi","Pārbaudi faktus avotā","Labo un pievieno savus secinājumus"], explain: "MI dod melnrakstu. Par galīgo versiju atbildi tu." },
        { kind: 'fill', q: "Nepatiesu informāciju, ko MI pasniedz kā faktu, sauc par ___.", options: ["halucināciju","atjauninājumu","kompilāciju","rezerves kopiju"], explain: "Halucinācija ir izdomāts saturs, kas pasniegts pārliecinošā tonī." },
      ],
    },
  },
} satisfies UnitTr
