import type { UnitTr } from '../tlumaczenia'

// u1: Język pieniędzy – tłumaczenie LV. Źródło: kurs.ts.
export default {
  title: "Naudas valoda",
  subtitle: "Ieņēmumi, peļņa, EBITDA, OPEX un CAPEX",
  lessons: {
    u1l1: {
      title: "Ieņēmumi, izmaksas, peļņa",
      items: [
        { kind: 'teach', title: "Trīs vārdi, kas tev jāzina", body: [
          "Ieņēmumi (angliski revenue) ir nauda no pārdošanas, pirms tu kaut ko atņem.",
          "Peļņa (angliski profit) ir tas, kas paliek pēc izmaksu atņemšanas.",
          "Marža parāda peļņu procentos no ieņēmumiem. Ar to vari salīdzināt mazu kafejnīcu ar lielu kafejnīcu tīklu.",
        ], formula: "Peļņa = ieņēmumi − izmaksas\nMarža = peļņa ÷ ieņēmumi", example: "Kafejnīca pārdeva kafiju par 10 000 PLN, izmaksas bija 7000 PLN. Peļņa: 3000 PLN, marža: 30 %." },
        { kind: 'choice', q: "Kafejnīcas ieņēmumi ir 20 000 PLN, izmaksas – 15 000 PLN. Cik liela ir peļņa?", options: ["5000 PLN","35 000 PLN","15 000 PLN","20 000 PLN"], explain: "Peļņa = 20 000 − 15 000 = 5000 PLN." },
        { kind: 'choice', q: "Kāda ir šīs kafejnīcas peļņas marža (peļņa 5000 PLN, ieņēmumi 20 000 PLN)?", options: ["25 %","75 %","5 %","33 %"], explain: "5000 ÷ 20 000 = 0,25, t. i., 25 %." },
        { kind: 'tf', q: "Ieņēmumi un peļņa ir viens un tas pats.", explain: "Ieņēmumi ir nauda, kas ienāk no pārdošanas. Peļņa paliek tikai pēc izmaksu atņemšanas." }, // FAŁSZ
        { kind: 'match', q: "Savieno jēdzienu ar aprakstu", pairs: [
          ["Ieņēmumi","Nauda, kas ienāk no pārdošanas"],
          ["Izmaksas","Tas, ko tērē, lai uzņēmums darbotos"],
          ["Peļņa","Ieņēmumi mīnus izmaksas"],
          ["Marža","Peļņa kā % no ieņēmumiem"],
        ] },
        { kind: 'fill', q: "Naudu, ko uzņēmums iegūst no pārdošanas pirms izmaksu atņemšanas, sauc par ___.", options: ["ieņēmumiem","peļņu","izmaksām","maržu"], explain: "Ieņēmumi ir nauda no pārdošanas (finanšu pārskatos to bieži sauc par „neto apgrozījumu”). Peļņa ir tas, kas paliek pēc izmaksām." },
        { kind: 'choice', q: "Bruto peļņas marža (angliski gross margin) parāda, kāda ieņēmumu daļa paliek, kad no tiem atņem…", options: ["pārdotās produkcijas ražošanas izmaksas","visas izmaksas un nodokļus","tikai nodokļus","valdes atalgojumu"], explain: "Bruto peļņas marža = (ieņēmumi − pārdotās produkcijas ražošanas izmaksas, angliski COGS) ÷ ieņēmumi. Pārējās izmaksas atņem tālāk peļņas vai zaudējumu aprēķinā." },
      ],
    },
    u1l2: {
      title: "EBITDA un EBIT",
      items: [
        { kind: 'teach', title: "EBITDA bez noslēpumiem", body: [
          "EBITDA ir saīsinājums no Earnings Before Interest, Taxes, Depreciation and Amortization, t. i., peļņa pirms procentiem, nodokļiem, nolietojuma un amortizācijas.",
          "Tā parāda, cik nopelna pati pamatdarbība. Tā neņem vērā finansēšanas veidu (procentus), nodokļus un ieguldījumu izmaksu grāmatvedisko sadalīšanu pa gadiem (nolietojumu un amortizāciju).",
          "EBIT ir pamatdarbības peļņa: EBITDA mīnus nolietojums un amortizācija.",
        ], formula: "EBITDA = EBIT + nolietojums un amortizācija", example: "Ieņēmumi 1000, pamatdarbības izmaksas bez nolietojuma un amortizācijas 700, tātad EBITDA = 300. Nolietojums un amortizācija 100, tātad EBIT = 200." },
        { kind: 'choice', q: "Ko nozīmē burts „D” saīsinājumā EBITDA?", options: ["Depreciation – pamatlīdzekļu nolietojums","Debt – parāds","Dividends – dividendes","Discount – atlaide"], explain: "D = depreciation, A = amortization. Abi sadala aktīvu izmaksas laikā: nolietojums attiecas uz materiālajiem pamatlīdzekļiem, amortizācija – uz nemateriālajiem ieguldījumiem." },
        { kind: 'choice', q: "EBIT = 200 tūkst. PLN, nolietojums un amortizācija = 50 tūkst. PLN. Cik sanāk EBITDA?", options: ["250 tūkst. PLN","150 tūkst. PLN","200 tūkst. PLN","50 tūkst. PLN"], explain: "EBITDA = EBIT + nolietojums un amortizācija = 200 + 50 = 250 tūkst. PLN." },
        { kind: 'tf', q: "EBITDA aprēķina pēc kredīta procentu atņemšanas.", explain: "„I” = interest, t. i., procenti. EBITDA aprēķina pirms procentiem, tāpēc tos neatņem." }, // FAŁSZ
        { kind: 'order', q: "Sakārto peļņas līmeņus tādā secībā, kādā tie ir peļņas vai zaudējumu aprēķinā (no augšas uz leju)", tokens: ["Ieņēmumi","EBITDA","EBIT","Peļņa pirms nodokļiem","Neto peļņa"], explain: "No ieņēmumiem atņem pamatdarbības izmaksas (EBITDA), tad nolietojumu un amortizāciju (EBIT), procentus (peļņa pirms nodokļiem) un nodokli (neto peļņa)." },
        { kind: 'choice', q: "Kāpēc investori bieži skatās uz EBITDA?", options: ["Lai salīdzinātu pamatdarbības rezultātus uzņēmumiem ar atšķirīgu parādu un ieguldījumu apjomu","Jo tā ir naudas summa bankas kontā","Jo tā ir peļņa pēc nodokļiem","Jo to prasa likums"], explain: "EBITDA atvieglo salīdzināšanu. Taču tā nav nauda, un tajā neredz, cik daudz uzņēmumam jāiegulda." },
        { kind: 'tf', q: "Augsta EBITDA vienmēr nozīmē, ka uzņēmumam ir daudz naudas.", explain: "Uzņēmums ar augstu EBITDA var daudz tērēt ieguldījumiem, parādu atmaksai vai krājumiem. Naudu redz naudas plūsmas pārskatā." }, // FAŁSZ
      ],
    },
    u1l3: {
      title: "OPEX un CAPEX",
      items: [
        { kind: 'teach', title: "Izdevumi šodienai vai gadiem?", body: [
          "OPEX (operating expenditure) ir kārtējie darbības izdevumi: algas, īre, mārketings, abonementi. Tie uzreiz kļūst par izmaksām.",
          "CAPEX (capital expenditure) ir kapitālieguldījumi aktīvos, kas kalpo gadiem: iekārtās, ēkās, serveros. Tos uzskaita bilancē kā aktīvus, un ar nolietojumu tie pakāpeniski „pāriet” izmaksās.",
        ], example: "Mākoņpakalpojuma abonements ir OPEX. Savas serveru telpas iegāde ir CAPEX." },
        { kind: 'sort', q: "Kurā atvilktnē?", buckets: ["OPEX","CAPEX"], items: [
          "Komandas algas", // → OPEX
          "Jauna ražošanas līnija", // → CAPEX
          "Reklāmas kampaņa", // → OPEX
          "Noliktavas būvniecība", // → CAPEX
          "Elektrības rēķins", // → OPEX
        ] },
        { kind: 'tf', q: "Pāreja no saviem serveriem uz mākoņpakalpojuma abonementu pārvērš CAPEX par OPEX.", explain: "Tā vietā, lai pirktu aparatūru (CAPEX), tu maksā katru mēnesi (OPEX). Sākumā tev nav jāiesaldē nauda." }, // PRAWDA
        { kind: 'tf', q: "Iekārtas iegāde par 2 milj. PLN (CAPEX) iegādes gadā samazina EBITDA par 2 milj. PLN.", explain: "CAPEX uzskaita bilancē kā aktīvu. Izmaksās tas nonāk caur nolietojumu, ko EBITDA neatņem. Tāpēc skaties arī uz naudas plūsmu." }, // FAŁSZ
        { kind: 'fill', q: "Kārtējos uzņēmuma darbības izdevumus sauc par ___.", options: ["OPEX","CAPEX","EBITDA","GMV"] },
        { kind: 'choice', q: "Nolietojums ir…", options: ["pamatlīdzekļa izmaksu sadalīšana pa tā lietošanas gadiem","kredīta maksājums","nodoklis par iekārtām","piegādātāja atlaide"] },
        { kind: 'choice', q: "Uzņēmums par 3 milj. PLN pērk ražošanas līniju, ko izmantos 10 gadus. Kā to parasti uzskaita?", options: ["Kā CAPEX, t. i., pamatlīdzekli, ko nolieto vairāku gadu laikā","Kā OPEX, visu summu iekļaujot iegādes mēneša izmaksās","Kā ieņēmumus","Neuzskaita nemaz, jo tas ir ieguldījums"] },
      ],
    },
  },
} satisfies UnitTr
