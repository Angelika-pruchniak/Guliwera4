import type { UnitTr } from '../tlumaczenia'

// u2: Metryki biznesu – tłumaczenie LV. Źródło: kurs.ts.
export default {
  title: "Biznesa rādītāji",
  subtitle: "GMV, AOV, CAC, LTV, churn, MRR",
  lessons: {
    u2l1: {
      title: "GMV, AOV un konversijas līmenis",
      items: [
        { kind: 'teach', title: "Skaitļi, kas jāzina katram veikalam", body: [
          "GMV (gross merchandise value) ir platformā pārdoto preču kopējā vērtība pirms atgriezto preču un komisijas maksu atņemšanas. GMV nav platformas ieņēmumi!",
          "AOV (average order value) ir pasūtījuma vidējā vērtība.",
          "Konversijas līmenis (CR) ir to apmeklējumu procentuālā daļa, kas beidzas ar pirkumu.",
        ], formula: "AOV = ieņēmumi ÷ pasūtījumu skaits\nKonversijas līmenis = pasūtījumi ÷ apmeklējumi", example: "Tirdzniecības platformai (marketplace) ar GMV 10 milj. PLN un 10 % komisiju ieņēmumi ir aptuveni 1 milj. PLN." },
        { kind: 'choice', q: "Tirdzniecības platformas GMV ir 50 milj. PLN, un tā ņem 8 % komisiju. Cik aptuveni lieli ir platformas ieņēmumi?", options: ["4 milj. PLN","50 milj. PLN","8 milj. PLN","46 milj. PLN"], explain: "Platforma nopelna ar komisiju: 8 % × 50 milj. = 4 milj. PLN." },
        { kind: 'tf', q: "Tirdzniecības platformas GMV ir tās ieņēmumi peļņas vai zaudējumu aprēķinā.", explain: "GMV ir darījumu vērtība. Tirdzniecības platformas ieņēmumi parasti ir komisijas un citas maksas." }, // FAŁSZ
        { kind: 'choice', q: "Veikalā: pasūtījumu skaits – 200, ieņēmumi – 30 000 PLN. Cik sanāk AOV?", options: ["150 PLN","6000 PLN","200 PLN","300 PLN"], explain: "30 000 ÷ 200 = 150 PLN." },
        { kind: 'choice', q: "Apmeklējumi: 10 000, pasūtījumi: 250. Kāds ir konversijas līmenis?", options: ["2,5 %","25 %","0,25 %","40 %"], explain: "250 ÷ 10 000 = 0,025, t. i., 2,5 %." },
        { kind: 'match', q: "Savieno saīsinājumu ar aprakstu", pairs: [
          ["GMV","Visu darījumu vērtība"],
          ["AOV","Pasūtījuma vidējā vērtība"],
          ["CR","Apmeklējumu daļa, kas beidzas ar pirkumu"],
        ] },
        { kind: 'fill', q: "Veikala ieņēmumi = apmeklējumu skaits × konversijas līmenis × ___.", options: ["AOV","CAPEX","churn","EBITDA"], explain: "Tas ir vienkāršākais „veikala vienādojums”. Lai augtu, tu palielini apmeklējumu skaitu, konversijas līmeni vai pirkuma groza vērtību." },
      ],
    },
    u2l2: {
      title: "CAC un LTV",
      items: [
        { kind: 'teach', title: "Cik maksā klients un cik viņš ir vērts", body: [
          "CAC (customer acquisition cost) ir viena klienta piesaistes izmaksas: mārketinga un pārdošanas izdevumi, dalīti ar jauno klientu skaitu.",
          "LTV (lifetime value) ir klienta mūža vērtība: cik daudz maržas klients ienes visā sadarbības laikā.",
          "Veselīgam uzņēmumam LTV ir krietni lielāka par CAC. Kā aptuvenu orientieri bieži min attiecību 3:1.",
        ], formula: "CAC = piesaistes izmaksas ÷ jaunie klienti\nLTV ≈ ieņēmumi mēnesī × marža × mēnešu skaits" },
        { kind: 'choice', q: "Tu iztērēji kampaņai 20 000 PLN un piesaistīji 400 jaunu klientu. Cik sanāk CAC?", options: ["50 PLN","400 PLN","20 PLN","8000 PLN"], explain: "20 000 ÷ 400 = 50 PLN." },
        { kind: 'choice', q: "Klients maksā 100 PLN mēnesī, marža ir 60 %, un klienti vidēji paliek 10 mēnešus. Cik sanāk LTV (rēķinot no maržas)?", options: ["600 PLN","1000 PLN","60 PLN","6000 PLN"], explain: "100 × 60 % × 10 = 600 PLN." },
        { kind: 'tf', q: "LTV = 300 PLN, CAC = 500 PLN. Katrs jauns klients uzņēmumam nes peļņu.", explain: "Tu maksā 500 PLN par klientu, kurš ienesīs 300 PLN maržas, tātad ar katru klientu tu zaudē 200 PLN." }, // FAŁSZ
        { kind: 'choice', q: "Kurš solis vistiešāk palielina LTV?", options: ["Klientu noturēšana ilgāku laiku","Lielāks reklāmas budžets","Jauns logotips","Vairāk iekšējo sanāksmju"] },
        { kind: 'match', q: "Savieno saīsinājumu ar aprakstu", pairs: [
          ["CAC","Klienta piesaistes izmaksas"],
          ["LTV","Klienta mūža vērtība"],
          ["Payback","Laiks, kurā atgūst piesaistes izmaksas"],
        ] },
        { kind: 'choice', q: "LTV:CAC = 3:1. Ko tas nozīmē?", options: ["Klients ienes 3 reizes vairāk maržas, nekā izmaksā viņa piesaiste","Klienta piesaiste izmaksā 3 reizes vairāk, nekā viņš ienes","Uzņēmumam ir 3 klienti","Kampaņa ilgst 3 mēnešus"] },
      ],
    },
    u2l3: {
      title: "Aizplūšana (churn), MRR un ARR",
      items: [
        { kind: 'teach', title: "Abonementi un klientu aiziešana", body: [
          "MRR (monthly recurring revenue) ir regulārie ikmēneša ieņēmumi no abonementiem. ARR ir regulārie gada ieņēmumi: MRR × 12.",
          "Klientu aizplūšana (churn) ir to klientu (vai ieņēmumu) procentuālā daļa, kas noteiktā periodā aiziet.",
          "Neliela ikmēneša aizplūšana ātri uzkrājas. Tā ir klusā slepkava uzņēmumiem, kas pelna ar abonementiem.",
        ], formula: "ARR = MRR × 12\nAizplūšana = aizgājušie klienti ÷ klienti perioda sākumā" },
        { kind: 'choice', q: "MRR = 50 000 PLN. Cik sanāk ARR?", options: ["600 000 PLN","50 000 PLN","500 000 PLN","4167 PLN"] },
        { kind: 'choice', q: "Mēneša sākumā bija 1000 klientu, 30 no viņiem aizgāja. Kāda ir ikmēneša aizplūšana?", options: ["3 %","30 %","0,3 %","97 %"] },
        { kind: 'tf', q: "5 % aizplūšana mēnesī nav nekas nopietns, jo tie ir tikai 5 %.", explain: "Pēc gada paliek apmēram 0,95¹² ≈ 54 % klientu, tātad gandrīz puse ir aizgājusi." }, // FAŁSZ
        { kind: 'choice', q: "Aizplūšana ir 5 % mēnesī. Cik ilgi vidēji paliek klients?", options: ["apmēram 20 mēnešus","apmēram 5 mēnešus","apmēram 12 mēnešus","apmēram 95 mēnešus"], explain: "Aptuvens novērtējums: 1 ÷ aizplūšana = 1 ÷ 0,05 = 20 mēneši." },
        { kind: 'sort', q: "Kas palielina MRR un kas to samazina?", buckets: ["Palielina MRR","Samazina MRR"], items: [
          "Jauns klients ar abonementu", // → Palielina MRR
          "Klients atsakās no abonementa", // → Samazina MRR
          "Klients pāriet uz dārgāku plānu", // → Palielina MRR
          "Klients pāriet uz lētāku plānu", // → Samazina MRR
        ] },
        { kind: 'fill', q: "To klientu procentuālo daļu, kuri atsakās no pakalpojuma, sauc par ___.", options: ["churn","upsell","CAPEX","GMV"] },
      ],
    },
  },
} satisfies UnitTr
