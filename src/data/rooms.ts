import { RoomData } from '../types/game';

/** 10 unique digits (0–9), one unlocked in each of the 10 Ziggurat chambers */
export const SECRET_CODE = [2, 3, 5, 4, 7, 6, 9, 8, 1, 0] as const;

export const ROBY_PHOTOS = {
  sumerianHero: {
    src: '/src/assets/images/roby_sumerian_hero_1798549195334.jpg',
    alt: 'Roby vestito con tunica sumera e babilonese, cintura intrecciata e lampada ad olio dentro lo Ziggurat',
    objectPosition: '50% 18%',
  },
  babylonianScribe: {
    src: '/src/assets/images/roby_babylonian_scribe_1798549195082.jpg',
    alt: 'Roby vestito da giovane scriba babilonese con mantello blu lapislazzuli, stilo di canna e tavoletta cuneiforme',
    objectPosition: '50% 16%',
  },
} as const;

export const CHAMBER_SCENES = {
  rivers: {
    src: '/assets/aistudio/Gemini_Generated_Image__6__199303d3.jpeg',
    alt: 'Roby vestito da antico esploratore mesopotamico mentre aziona una valvola in bronzo tra ruote idrauliche e canali d’acqua nello Ziggurat',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#2dd4bf',
    caption: 'Sala idraulica dei due fiumi',
  },
  sumerVillage: {
    src: '/src/assets/images/room2_sumer_cities_1798549828100.jpg',
    alt: 'Roby osserva il plastico scolpito in pietra delle antiche città-stato sumere di Ur, Uruk e Lagash con ziggurat e barche sui canali',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#f59e0b',
    caption: 'Mappa in pietra di Ur, Uruk e Lagash',
  },
  archive: {
    src: '/assets/aistudio/Gemini_Generated_Image__9__8aa037f0.jpeg',
    alt: 'Roby ruota un grande cilindro in bronzo inciso di caratteri cuneiformi nella galleria illuminata dalle fiaccole',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#eab308',
    caption: 'Cilindri incisi in scrittura cuneiforme',
  },
  workshop: {
    src: '/src/assets/images/room4_artisan_courtyard_1798550401828.jpg',
    alt: 'Roby nella spaziosa bottega sumera illuminata dal sole mentre modella un vaso al tornio accanto alla ruota di legno, all’aratro, alla fornace e ai sigilli cilindrici',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#f59e0b',
    caption: 'Bottega sumera: ruota, tornio, aratro e sigilli',
  },
  ziggurat: {
    src: '/src/assets/images/room5_sacred_ziggurat_1798550401927.jpg',
    alt: 'Roby nella sala ottagonale del tempio mesopotamico mentre sistema un anello d’oro sullo Ziggurat a 7 gradoni blu e oro tra statue di sacerdoti e la stella di Ishtar',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#38bdf8',
    caption: 'Santuario dei 7 gradoni dello Ziggurat',
  },
  astronomy: {
    src: '/assets/aistudio/Gemini_Generated_Image__7__375cc130.jpeg',
    alt: 'Roby regola un astrolabio dorato sotto la grande sfera armillare in bronzo e il cielo stellato dell’osservatorio babilonese',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#60a5fa',
    caption: 'Osservatorio astronomico e sistema base 60',
  },
  gardens: {
    src: '/src/assets/images/room7_hanging_gardens_1798549831489.jpg',
    alt: 'Roby sulle terrazze dei Giardini pensili di Babilonia tra felci verdi, archi in lapislazzuli e cascate d’acqua',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#34d399',
    caption: 'Terrazze irrigate dei Giardini pensili',
  },
  stele: {
    src: '/src/assets/images/room8_hammurabi_stele_1798549831447.jpg',
    alt: 'Roby davanti alla grande stele nera di Hammurabi incisa in oro e alla bilancia in bronzo della giustizia',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#3b82f6',
    caption: 'Stele di diorite nera di Hammurabi',
  },
  society: {
    src: '/assets/aistudio/Gemini_Generated_Image__8__dbd730fe.jpeg',
    alt: 'Roby risolve un enigma sul pavimento inciso tra le grandi statue alate dei Lamassu davanti al trono babilonese',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#e3b24c',
    caption: 'Sala del trono e dei Lamassu alati',
  },
  ishtar: {
    src: '/assets/aistudio/Gemini_Generated_Image__10__85990ed1.jpeg',
    alt: 'Roby risolve il tavolo ad ingranaggi in bronzo nel santuario blu lapislazzuli della Porta di Ishtar con animali dorati',
    objectPosition: '50% 50%',
    filter: 'none',
    accentGlow: '#e3b24c',
    caption: 'Santuario blu della Porta di Ishtar',
  },
} as const;

export const ROOMS: RoomData[] = [
  {
    id: 1,
    numberLabel: 'Stanza 1',
    title: 'La Sala dei Due Fiumi',
    shortTitle: 'Due Fiumi',
    civilization: 'Sumeri e Babilonesi',
    eraLabel: 'Geografia della Mesopotamia',
    scene: 'rivers',
    robyPhoto: 'sumerianHero',
    robySpeech:
      '«Guarda le gemme turchesi attorno alla nicchia! Ho trovato una mappa scolpita sulla parete: parliamo del Tigri e dell’Eufrate per la 1ª cifra.»',
    introStory:
      'Indossando la sua tunica di lino con bordi in lapislazzuli, Roby entra nella prima camera dello Ziggurat. I bassorilievi raccontano di barche di canna, palme da dattero e due grandi fiumi che davano vita al deserto.',
    stages: [
      {
        type: 'multiple-choice',
        title: 'La terra tra i due fiumi',
        instructions: 'Scegli l’unica risposta esatta per ciascuna domanda.',
        questions: [
          {
            id: 'r1-q1',
            prompt: 'Che cosa significa la parola «Mesopotamia»?',
            options: [
              { id: 'a', text: 'Campo degli Ippopotami' },
              { id: 'b', text: 'Terra tra due fiumi' },
              { id: 'c', text: 'Regione nel deserto' },
              { id: 'd', text: 'Mese della potatura' },
            ],
            correctOptionId: 'b',
            hint: 'In greco antico «meso» vuol dire in mezzo e «potamos» vuol dire fiume.',
            explanation:
              'Esatto! Sia i Sumeri sia i Babilonesi vissero proprio in questa fertile terra compresa fra due grandi fiumi.',
          },
          {
            id: 'r1-q2',
            prompt: 'Quali due fiumi attraversavano la Mesopotamia?',
            options: [
              { id: 'a', text: 'Nilo e Giordano' },
              { id: 'b', text: 'Po e Tevere' },
              { id: 'c', text: 'Tigri ed Eufrate' },
              { id: 'd', text: 'Indo e Gange' },
            ],
            correctOptionId: 'c',
            hint: 'Nascono dai monti a nord e si incontrano prima del Golfo Persico.',
            explanation:
              'Ottimo! I Sumeri abitarono vicino alla foce del Tigri e dell’Eufrate, mentre Babilonia sorse lungo l’Eufrate.',
          },
        ],
      },
      {
        type: 'matching',
        title: 'Collega acqua e agricoltura',
        instructions:
          'Tocca prima un elemento a sinistra, poi la descrizione corretta a destra.',
        leftHeading: 'Elemento',
        rightHeading: 'A che cosa serviva',
        pairs: [
          {
            id: 'r1-p1',
            left: 'Limo',
            right: 'Fango ricco lasciato dalle piene che rendeva fertili i campi',
            explanation: 'Grazie al limo crescevano abbondanti orzo, grano e datteri.',
          },
          {
            id: 'r1-p2',
            left: 'Canali di irrigazione',
            right: 'Fossati per portare l’acqua dei fiumi fino alle coltivazioni',
            explanation: 'Sumeri e Babilonesi collaboravano per scavare e pulire i canali.',
          },
          {
            id: 'r1-p3',
            left: 'Golfo Persico',
            right: 'Il mare in cui sfociavano le acque del Tigri e dell’Eufrate',
            explanation: 'Era anche una via importante per i commerci marittimi.',
          },
        ],
        hint: 'Il limo fertilizza la terra, i canali spostano l’acqua e il Golfo Persico è un mare.',
      },
    ],
    riddle: {
      question:
        'Enigma della 1ª cifra: quanti grandi fiumi scorrono e danno il nome alla Mesopotamia?',
      hint: 'Conta il Tigri e l’Eufrate!',
      correctDigit: 2,
      explanation: 'Prima cifra sbloccata: 2! I fiumi della Mesopotamia sono il Tigri e l’Eufrate.',
    },
    notebookSummary:
      'Sumeri e Babilonesi vissero in Mesopotamia («terra tra due fiumi»), dove il Tigri e l’Eufrate lasciavano il limo fertile e alimentavano i canali di irrigazione.',
    notebookKeyFacts: [
      'Mesopotamia significa «terra tra due fiumi» (Tigri ed Eufrate).',
      'I fiumi sfociano nel Golfo Persico.',
      'Le dighe e i canali servivano a controllare le piene.',
    ],
  },
  {
    id: 2,
    numberLabel: 'Stanza 2',
    title: 'Le Città-Stato dei Sumeri',
    shortTitle: 'Città Sumere',
    civilization: 'Sumeri',
    eraLabel: 'Circa 4000 – 3000 a.C.',
    scene: 'sumerVillage',
    robyPhoto: 'babylonianScribe',
    robySpeech:
      '«I Sumeri furono i primi grandi costruttori di città in Mesopotamia! Mettiamo in ordine come nacquero le loro città-stato.»',
    introStory:
      'Lungo questa parete la luce calda illumina antiche barche di canna e palmeti scolpiti. Ogni città sumera aveva il proprio re, le proprie mura di mattoni d’argilla e il proprio tempio.',
    stages: [
      {
        type: 'ordering',
        title: 'Dal villaggio alla città-stato sumera',
        instructions:
          'Usa le frecce Su e Giù per ordinare i passaggi dal più antico (1) al più recente (4).',
        startLabel: 'Inizio',
        endLabel: 'Risultato',
        correctOrder: [
          { id: 'sv1', text: 'Gruppi di persone coltivano orzo e grano lungo i fiumi' },
          { id: 'sv2', text: 'Si scavano argini e canali per guidare l’acqua nei campi' },
          { id: 'sv3', text: 'I raccolti aumentano e i villaggi crescono con magazzini e mura' },
          { id: 'sv4', text: 'Nascono le potenti città-stato sumere: Ur, Uruk e Lagash' },
        ],
        initialOrderIds: ['sv3', 'sv1', 'sv4', 'sv2'],
        hint: 'Prima si inizia a coltivare, poi si costruiscono i canali, poi crescono i villaggi e infine nascono le città-stato.',
        explanation:
          'Esatto! L’abbondanza di raccolti rese possibile vivere in grandi città organizzate e indipendenti.',
      },
      {
        type: 'multiple-choice',
        title: 'Che cos’era una città-stato?',
        instructions: 'Scegli l’unica risposta corretta.',
        questions: [
          {
            id: 'r2-q1',
            prompt: 'Perché Ur, Uruk e Lagash si chiamavano «città-stato»?',
            options: [
              { id: 'a', text: 'Perché erano fatte tutte in legno galleggiante' },
              {
                id: 'b',
                text: 'Perché ognuna era indipendente, con un proprio re, proprie leggi e il proprio dio protettore',
              },
              { id: 'c', text: 'Perché erano disabitate d’estate' },
              { id: 'd', text: 'Perché si trovavano in Egitto' },
            ],
            correctOptionId: 'b',
            hint: 'Ogni città si governava da sola come un piccolo Stato.',
            explanation:
              'Perfetto! A volte le città-stato sumere commerciavano tra loro, altre volte combattevano per l’acqua e le terre.',
          },
        ],
      },
    ],
    riddle: {
      question:
        'Enigma della 2ª cifra: quante famose città-stato sumere hai appena letto nella prova?',
      hint: 'Conta Ur (1), Uruk (2), Lagash (…)!',
      correctDigit: 3,
      explanation: 'Seconda cifra sbloccata: 3! Ur, Uruk e Lagash sono le 3 celebri città-stato sumere.',
    },
    notebookSummary:
      'I Sumeri costruirono le prime grandi città-stato della storia, come Ur, Uruk e Lagash. Ognuna era indipendente, circondata da mura di mattoni d’argilla e guidata da un re-sacerdote.',
    notebookKeyFacts: [
      'Tra le città-stato sumere ricordiamo Ur, Uruk e Lagash.',
      'Ogni città aveva il proprio re, leggi, esercito e divinità.',
      'Le case e le mura erano costruite con mattoni di argilla essiccata al sole.',
    ],
  },
  {
    id: 3,
    numberLabel: 'Stanza 3',
    title: 'L’Archivio delle Tavolette d’Argilla',
    shortTitle: 'Scrittura',
    civilization: 'Sumeri',
    eraLabel: 'Invenzione della scrittura (3000 a.C.)',
    scene: 'archive',
    robyPhoto: 'babylonianScribe',
    robySpeech:
      '«Ho portato la mia tavoletta e il mio stilo di canna! Scopriamo come i Sumeri inventarono la prima vera scrittura della storia.»',
    introStory:
      'Centinaia di nicchie colme di tavolette d’argilla circondano Roby. Sul banco di pietra tre lucerne ad olio illuminano lo stilo appuntito con cui gli antichi scribi incidevano parole e conti.',
    stages: [
      {
        type: 'ordering',
        title: 'Come si scrive una tavoletta cuneiforme',
        instructions:
          'Metti in ordine le 4 fasi di lavoro dello scriba sumero, dalla prima (1) all’ultima (4).',
        startLabel: 'Primo gesto',
        endLabel: 'Ultimo gesto',
        correctOrder: [
          { id: 't1', text: 'Raccogliere l’argilla fresca lungo le rive del fiume' },
          { id: 't2', text: 'Impastare e modellare una tavoletta piatta' },
          { id: 't3', text: 'Incidere i segni a forma di cuneo con uno stilo di canna' },
          { id: 't4', text: 'Essiccare la tavoletta al sole o cuocerla in forno' },
        ],
        initialOrderIds: ['t4', 't2', 't1', 't3'],
        hint: 'Prima serve l’argilla umida, poi la si modella, poi si scrive e solo alla fine si lascia indurire.',
        explanation:
          'Ottimo! Molte tavolette cotte nei forni sono arrivate intatte fino a noi dopo oltre 4000 anni!',
      },
      {
        type: 'multiple-choice',
        title: 'I segreti dello scriba',
        instructions: 'Rispondi alle 2 domande sulla scrittura inventata dai Sumeri.',
        questions: [
          {
            id: 'r3-q1',
            prompt: 'Perché la scrittura sumera si chiama «cuneiforme»?',
            options: [
              { id: 'a', text: 'Perché era scritta su foglie rotonde' },
              { id: 'b', text: 'Perché era stata inventata a Cuneo' },
              { id: 'c', text: 'Perché era composta da piccoli punti come dei nei' },
              { id: 'd', text: 'Perché i segni avevano la forma di piccoli cunei o triangoli' },
            ],
            correctOptionId: 'd',
            hint: 'Premendo lo stilo di canna obliquamente sull’argilla usciva un segno a triangolo allungato.',
            explanation:
              'Bravo! I primi segni erano pittogrammi (piccoli disegni), poi divennero segni a forma di cuneo.',
          },
          {
            id: 'r3-q2',
            prompt: 'A che cosa servì la scrittura all’inizio nelle città sumere?',
            options: [
              { id: 'a', text: 'A scrivere messaggi sulle pareti degli edifici' },
              { id: 'b', text: 'A comunicare tra persone che non sapevano parlare' },
              { id: 'c', text: 'A decorare le vele delle barche' },
              { id: 'd', text: 'A registrare raccolti, sacchi di grano, merci e tasse nei magazzini' },
            ],
            correctOptionId: 'd',
            hint: 'I sacerdoti dovevano tenere i conti di ciò che entrava e usciva dal tempio.',
            explanation:
              'Esatto! Con l’invenzione della scrittura (circa 3000 a.C.) finisce la Preistoria e inizia la Storia.',
          },
        ],
      },
    ],
    riddle: {
      question:
        'Enigma della 3ª cifra: conta le lettere della parola CUNEO (la forma dei segni incisi sull’argilla dai Sumeri).',
      hint: 'C - U - N - E - O: quante lettere sono?',
      correctDigit: 5,
      explanation: 'Terza cifra sbloccata: 5! La parola CUNEO ha 5 lettere.',
    },
    notebookSummary:
      'Verso il 3000 a.C. i Sumeri inventarono la scrittura cuneiforme incidendo l’argilla fresca con uno stilo di canna. Gli scribi erano custodi dei conti e delle leggi.',
    notebookKeyFacts: [
      'Con la nascita della scrittura inizia la Storia vera e propria.',
      'I segni erano a forma di cuneo (chiodo/triangolo).',
      'Le scuole degli scribi si chiamavano «edubba» (case delle tavolette).',
    ],
  },
  {
    id: 4,
    numberLabel: 'Stanza 4',
    title: 'L’Officina della Ruota e dell’Aratro',
    shortTitle: 'Invenzioni',
    civilization: 'Sumeri',
    eraLabel: 'Scienza e tecnica sumera',
    scene: 'workshop',
    robyPhoto: 'sumerianHero',
    robySpeech:
      '«Guarda le ruote scolpite su questa parete! I Sumeri furono inventori geniali: colleghiamo ogni scoperta al suo uso.»',
    introStory:
      'Nella luce dorata che filtra tra le colonne a mosaico, i bassorilievi celebrano gli artigiani e i contadini sumeri: ruote piene in legno, aratri trainati da buoi e sigilli incisi.',
    stages: [
      {
        type: 'matching',
        title: 'Le 4 grandi invenzioni sumere',
        instructions:
          'Collega ciascuna invenzione alla sua funzione quotidiana in Mesopotamia.',
        leftHeading: 'Invenzione sumera',
        rightHeading: 'A che cosa serviva',
        pairs: [
          {
            id: 'w1',
            left: 'La ruota',
            right: 'Far girare il tornio del vasaio e muovere i carri pesanti',
            explanation: 'Nata per i vasi in argilla e poi usata per i carri da trasporto!',
          },
          {
            id: 'w2',
            left: 'L’aratro',
            right: 'Scavare solchi profondi nella terra con l’aiuto dei buoi',
            explanation: 'Permetteva di seminare molto più grano in meno tempo.',
          },
          {
            id: 'w3',
            left: 'La barca a vela',
            right: 'Navigare sul Tigri e sull’Eufrate sfruttando il vento',
            explanation: 'Così si trasportavano legname, metalli e grano tra le città.',
          },
          {
            id: 'w4',
            left: 'Il sigillo cilindrico',
            right: 'Firmare le tavolette d’argilla facendolo rotolare sull’impasto',
            explanation: 'Era come la firma personale di mercanti e re.',
          },
        ],
        hint: 'Pensa al tornio e ai carri (ruota), ai campi (aratro), al vento sul fiume (vela) e alla firma sull’argilla (sigillo).',
      },
      {
        type: 'multiple-choice',
        title: 'Un salto tecnologico',
        instructions: 'Scegli la risposta corretta.',
        questions: [
          {
            id: 'r4-q1',
            prompt: 'Per lavorare attrezzi e armi resistenti, quale lega di metalli impararono a usare in Mesopotamia?',
            options: [
              { id: 'a', text: 'Acciaio (Ferro più carbonio)' },
              { id: 'b', text: 'Bronzo (Rame più stagno)' },
              { id: 'c', text: 'Ottone (Rame più zinco)' },
              { id: 'd', text: 'Argilla e ferro' },
            ],
            correctOptionId: 'b',
            hint: 'Il periodo storico prende proprio il nome da questo metallo dorato-rossastro.',
            explanation:
              'Corretto! Il bronzo era molto più duro della pietra e del rame puro.',
          },
        ],
      },
    ],
    riddle: {
      question:
        'Enigma della 4ª cifra: quante grandi invenzioni sumere hai appena collegato nell’Officina?',
      hint: 'Conta ruota, aratro, barca a vela e sigillo cilindrico.',
      correctDigit: 4,
      explanation: 'Quarta cifra sbloccata: 4! Hai collegato 4 invenzioni fondamentali dei Sumeri.',
    },
    notebookSummary:
      'I Sumeri ci hanno lasciato invenzioni che usiamo ancora oggi: la ruota, il tornio del vasaio, l’aratro trainato dai buoi, la barca a vela e i sigilli cilindrici.',
    notebookKeyFacts: [
      'La ruota fu usata prima per modellare i vasi al tornio e poi sui carri.',
      'L’aratro rese l’agricoltura molto più produttiva.',
      'I sigilli cilindrici servivano come firma sull’argilla fresca.',
    ],
  },
  {
    id: 5,
    numberLabel: 'Stanza 5',
    title: 'La Torre a Gradoni e gli Dèi',
    shortTitle: 'Ziggurat',
    civilization: 'Sumeri e Babilonesi',
    eraLabel: 'Architettura sacra e religione',
    scene: 'ziggurat',
    robyPhoto: 'sumerianHero',
    robySpeech:
      '«Eccoci davanti alla colonna con la stella di Ishtar e la mezzaluna! Questo edificio monumentale in cui ci troviamo era molto più di un tempio.»',
    introStory:
      'Nel cuore dello Ziggurat una colonna intagliata ruota mostrando simboli mesopotamici: la stella a otto punte, la falce lunare e le scalinate che puntano verso il cielo.',
    stages: [
      {
        type: 'matching',
        title: 'Le funzioni dello Ziggurat e la religione',
        instructions:
          'Collega ogni termine della colonna di sinistra al suo significato esatto.',
        leftHeading: 'Termine',
        rightHeading: 'Significato',
        pairs: [
          {
            id: 'z1',
            left: 'Ziggurat',
            right: 'Torre a gradoni: tempio in alto, magazzini e botteghe in basso',
            explanation: 'Era il cuore religioso ed economico di ogni città mesopotamica.',
          },
          {
            id: 'z2',
            left: 'Politeismo',
            right: 'Credenza in molti dèi legati agli elementi della natura',
            explanation: 'Sia i Sumeri sia i Babilonesi pregavano molti dèi diversi.',
          },
          {
            id: 'z3',
            left: 'Marduk',
            right: 'Il grande dio protettore della città di Babilonia',
            explanation: 'I Babilonesi gli dedicarono un tempio altissimo in cima allo Ziggurat.',
          },
          {
            id: 'z4',
            left: 'Sacerdoti',
            right: 'Guidavano i riti, osservavano gli astri e custodivano i raccolti',
            explanation: 'Avevano un ruolo fondamentale accanto al re.',
          },
        ],
        hint: '«Poli» significa molti; Marduk è il dio di Babilonia.',
      },
      {
        type: 'multiple-choice',
        title: 'Come si costruiva uno Ziggurat?',
        instructions: 'Scegli l’unica risposta esatta.',
        questions: [
          {
            id: 'r5-q1',
            prompt: 'Con quale materiale principale venivano costruiti gli Ziggurat?',
            options: [
              { id: 'a', text: 'Sabbia, ghiaia, fango e terra' },
              { id: 'b', text: 'Pietra e muratura a secco' },
              { id: 'c', text: 'Pali di legno infissi nel terreno o legati tra loro e fogliame' },
              { id: 'd', text: 'Mattoni di argilla essiccati al sole o cotti al forno' },
            ],
            correctOptionId: 'd',
            hint: 'In Mesopotamia mancava la pietra, ma c’era tantissimo fango dei fiumi.',
            explanation:
              'Bravo! Per questo gli Ziggurat dovevano essere restaurati spesso dai re, e oggi ne restano solo le grandi basi.',
          },
        ],
      },
    ],
    riddle: {
      question:
        'Enigma della 5ª cifra: quanti grandi gradoni aveva il celebre Ziggurat di Babilonia chiamato Etemenanki?',
      hint: 'Lo stesso numero dei giorni di una settimana!',
      correctDigit: 7,
      explanation: 'Quinta cifra sbloccata: 7! I 7 gradoni rappresentavano i 7 astri antichi conosciuti.',
    },
    notebookSummary:
      'Lo Ziggurat era una torre a gradoni costruita in mattoni di argilla. In basso si trovavano i magazzini del grano, mentre in cima c’era il santuario dedicato agli dèi.',
    notebookKeyFacts: [
      'Sumeri e Babilonesi erano politeisti.',
      'Marduk era il dio principale di Babilonia.',
      'Lo Ziggurat di Babilonia (Etemenanki) era famoso per i suoi 7 gradoni.',
    ],
  },
  {
    id: 6,
    numberLabel: 'Stanza 6',
    title: 'La Sala della Luna e dei Numeri',
    shortTitle: 'Numeri e Cielo',
    civilization: 'Sumeri e Babilonesi',
    eraLabel: 'Astronomia e sistema base 60',
    scene: 'astronomy',
    robyPhoto: 'babylonianScribe',
    robySpeech:
      '«In cima allo Ziggurat i sacerdoti guardavano la Luna e le stelle! E guarda: usavano un modo di contare che usiamo ancora oggi sull’orologio!»',
    introStory:
      'Una luce azzurrina scende dal lucernario alto, illuminando tavolette di calcoli astronomici. I Babilonesi impararono a prevedere le stagioni e le eclissi osservando il cielo ogni notte.',
    stages: [
      {
        type: 'multiple-choice',
        title: 'Contare come i Babilonesi',
        instructions: 'Rispondi alle 2 domande su astronomia e matematica mesopotamica.',
        questions: [
          {
            id: 'r6-q1',
            prompt: 'Quale eredità babilonese usiamo ancora tutti i giorni quando guardiamo l’orologio?',
            options: [
              { id: 'a', text: 'La sveglia' },
              { id: 'b', text: 'L’anno di 365 giorni' },
              { id: 'c', text: 'Un’ora ha 60 minuti e un minuto ha 60 secondi' },
              { id: 'd', text: 'Una settimana ha 7 giorni di 24 ore' },
            ],
            correctOptionId: 'c',
            hint: 'Il loro sistema matematico si chiama «sessagesimale» perché si basa sul numero 60.',
            explanation:
              'Esatto! Anche i 360 gradi del cerchio derivano dai calcoli di Sumeri e Babilonesi.',
          },
          {
            id: 'r6-q2',
            prompt: 'Che cosa osservavano i sacerdoti babilonesi per creare il calendario?',
            options: [
              { id: 'a', text: 'Le fasi della Luna e il movimento delle stelle' },
              { id: 'b', text: 'L’andamento delle maree e le onde' },
              { id: 'c', text: 'Il cambiamento di colore della sabbia del deserto' },
              { id: 'd', text: 'Le migrazioni degli uccelli' },
            ],
            correctOptionId: 'a',
            hint: 'Il loro calendario si chiama infatti «lunare».',
            explanation:
              'Perfetto! Il calendario lunare era utilissimo per sapere quando seminare e quando sarebbero arrivate le piene dei fiumi.',
          },
        ],
      },
      {
        type: 'ordering',
        title: 'Ordina le misure del tempo',
        instructions:
          'Dalla durata più breve (1) alla durata più lunga (4).',
        startLabel: 'Più breve',
        endLabel: 'Più lunga',
        correctOrder: [
          { id: 'tm1', text: 'Secondo (60 in un minuto)' },
          { id: 'tm2', text: 'Minuto (60 in un’ora)' },
          { id: 'tm3', text: 'Ora (24 in un giorno)' },
          { id: 'tm4', text: 'Mese lunare (circa 29-30 giorni)' },
        ],
        initialOrderIds: ['tm3', 'tm1', 'tm4', 'tm2'],
        hint: 'Parti dal battito più veloce dell’orologio e arriva fino al giro completo delle fasi della Luna.',
        explanation: 'Bravissimo! Un’altra scoperta che arriva dritta dalla Mesopotamia.',
      },
    ],
    riddle: {
      question:
        'Enigma della 6ª cifra: qual è la cifra importante del numero 60, su cui si basavano i calcoli di Sumeri e Babilonesi?',
      hint: 'Guarda la cifra delle decine di 60!',
      correctDigit: 6,
      explanation: 'Sesta cifra sbloccata: 6! Dal numero 60 nascono i nostri 60 secondi e 60 minuti.',
    },
    notebookSummary:
      'Sumeri e Babilonesi inventarono il sistema numerico sessagesimale (base 60) e crearono il calendario lunare studiando le fasi della Luna dalla cima dello Ziggurat.',
    notebookKeyFacts: [
      'Dal sistema base 60 derivano 60 secondi, 60 minuti e i 360° del cerchio.',
      'Il calendario lunare aiutava a pianificare semine e raccolti.',
      'Gli astronomi annotavano stelle e pianeti su tavolette di argilla.',
    ],
  },
  {
    id: 7,
    numberLabel: 'Stanza 7',
    title: 'Babilonia e i Giardini Pensili',
    shortTitle: 'Babilonia',
    civilization: 'Babilonesi',
    eraLabel: 'Regno di Nabucodonosor II',
    scene: 'gardens',
    robyPhoto: 'sumerianHero',
    robySpeech:
      '«I Babilonesi ereditarono molto dai Sumeri e trasformarono Babilonia in una città meravigliosa piena di mura azzurre e terrazze verdi!»',
    introStory:
      'In questa galleria brillano mattoni azzurro-lapislazzuli e decorazioni dorate. Qui si celebra il periodo in cui Babilonia divenne la capitale più splendida del mondo antico.',
    stages: [
      {
        type: 'multiple-choice',
        title: 'La splendida capitale sull’Eufrate',
        instructions: 'Scegli la risposta giusta per ciascuna domanda.',
        questions: [
          {
            id: 'r7-q1',
            prompt: 'Che cosa significava l’antico nome «Babilonia» (Bab-ilim)?',
            options: [
              { id: 'a', text: 'Fiumi nella sabbia' },
              { id: 'b', text: 'Porta degli dèi' },
              { id: 'c', text: 'Terra dei Baobab' },
              { id: 'd', text: 'Torre di Babele' },
            ],
            correctOptionId: 'b',
            hint: 'Era considerata il punto di incontro tra la terra e il cielo degli dèi.',
            explanation:
              'Corretto! «Bab-ilim» voleva dire proprio «Porta degli dèi».',
          },
          {
            id: 'r7-q2',
            prompt: 'Quale grande re babilonese è ricordato per lo splendore delle mura blu e per i celebri Giardini pensili?',
            options: [
              { id: 'a', text: 'Cheope' },
              { id: 'b', text: 'Nabucodonosor II' },
              { id: 'c', text: 'Romolo' },
              { id: 'd', text: 'Pericle' },
            ],
            correctOptionId: 'b',
            hint: 'Il suo nome lungo inizia con «Nabu...».',
            explanation:
              'Ottimo! Sotto Nabucodonosor II (VI secolo a.C.) Babilonia era ammirata in tutto il mondo antico.',
          },
          {
            id: 'r7-q3',
            prompt: 'A quale nazione attuale corrisponde l’antica Babilonia?',
            options: [
              { id: 'a', text: 'Polonia' },
              { id: 'b', text: 'Egitto' },
              { id: 'c', text: 'Iraq' },
              { id: 'd', text: 'Arabia Saudita' },
            ],
            correctOptionId: 'c',
            hint: 'È l’unico Paese al mondo il cui nome finisce con quella lettera!',
            explanation:
              'Eccellente! L’antica Babilonia corrisponde all’attuale Iraq. Più precisamente, le rovine della città si trovano lungo l’Eufrate, vicino alla moderna Al Hillah, a circa 80 km a sud di Baghdad.',
          },
        ],
      },
      {
        type: 'matching',
        title: 'Collega i luoghi di Babilonia',
        instructions:
          'Abbina ciascun elemento alla sua corretta descrizione.',
        leftHeading: 'Luogo o re',
        rightHeading: 'Descrizione',
        pairs: [
          {
            id: 'g1',
            left: 'Eufrate',
            right: 'Il grande fiume che attraversava la città di Babilonia',
            explanation: 'Ponti e mura collegavano le due rive del fiume.',
          },
          {
            id: 'g2',
            left: 'Giardini pensili',
            right: 'Terrazze piene di alberi e fiori irrigate con ingegnosi impianti',
            explanation: 'Erano considerati una delle sette meraviglie del mondo antico.',
          },
          {
            id: 'g3',
            left: 'Nabucodonosor II',
            right: 'Il re che ricostruì Babilonia e abbellì la Porta di Ishtar',
            explanation: 'Rese la città un capolavoro di mattoni smaltati.',
          },
        ],
        hint: 'Eufrate è un fiume, i Giardini sono terrazze verdi, Nabucodonosor II è un re.',
      },
    ],
    riddle: {
      question:
        'Enigma della 7ª cifra: quante lettere formano la parola che indica la terra abitata dai babilonesi?',
      hint: 'Conta bene: B-A-B-I-L-O-N-I-A!',
      correctDigit: 9,
      explanation: 'Settima cifra sbloccata: 9! La parola BABILONIA ha esattamente 9 lettere.',
    },
    notebookSummary:
      'Dopo i Sumeri si affermarono i Babilonesi. La loro capitale Babilonia («Porta degli dèi») sorgeva lungo l’Eufrate e raggiunse il massimo splendore con Nabucodonosor II e la leggenda dei Giardini pensili.',
    notebookKeyFacts: [
      'Babilonia significa «Porta degli dèi».',
      'Sorgeva sulle rive del fiume Eufrate.',
      'I Giardini pensili erano terrazze verdi irrigate artificialmente.',
    ],
  },
  {
    id: 8,
    numberLabel: 'Stanza 8',
    title: 'La Sala del Codice di Hammurabi',
    shortTitle: 'Hammurabi',
    civilization: 'Babilonesi',
    eraLabel: 'Circa 1792 – 1750 a.C.',
    scene: 'stele',
    robyPhoto: 'babylonianScribe',
    robySpeech:
      '«Eccola! Questa è la celebre stele di pietra nera di re Hammurabi: qui sono incise 282 leggi scritte in cuneiforme!»',
    introStory:
      'Nella nicchia centrale, illuminata da quattro gemme blu lapislazzuli, si innalza la maestosa stele in diorite nera. Sulla sommità il re riceve i simboli della giustizia dal dio Shamash.',
    stages: [
      {
        type: 'multiple-choice',
        title: 'Le leggi scritte nella pietra',
        instructions: 'Rispondi alle 3 domande sul celebre Codice di Hammurabi.',
        questions: [
          {
            id: 'r8-q1',
            prompt: 'Perché il Codice di Hammurabi fu una grandissima novità?',
            options: [
              { id: 'a', text: 'Perché è il codice più antico mai scritto' },
              { id: 'b', text: 'Perché le leggi erano scritte su pietra e tutti potevano conoscerle' },
              { id: 'c', text: 'Perché era scritto solo per chi rispettava le leggi' },
              { id: 'd', text: 'Perché da quel momento tutti rispettarono le leggi' },
            ],
            correctOptionId: 'b',
            hint: 'Prima le regole si ricordavano solo a voce e potevano essere ingiuste.',
            explanation:
              'Bravo! Scrivere le leggi rese i giudizi più chiari e stabili in tutto l’impero babilonese.',
          },
          {
            id: 'r8-q2',
            prompt: 'Di che materiale era fatta la stele di Hammurabi?',
            options: [
              { id: 'a', text: 'Fogli di papiro egizio' },
              { id: 'b', text: 'Granito chiaro con incisioni a fuoco' },
              { id: 'c', text: 'Pietra nera molto dura chiamata diorite' },
              { id: 'd', text: 'Legno di pino con incisioni manuali' },
            ],
            correctOptionId: 'c',
            hint: 'Guarda la foto della camera: è alta, arrotondata e scurissima.',
            explanation:
              'Esatto! La stele di diorite nera era alta più di due metri ed è oggi conservata al museo del Louvre.',
          },
          {
            id: 'r8-q3',
            prompt: 'Che cosa significava la legge del taglione («occhio per occhio, dente per dente»)?',
            options: [
              { id: 'a', text: 'Che nessuno in realtà veniva mai punito' },
              { id: 'b', text: 'Che la punizione doveva essere della stessa misura del danno commesso' },
              { id: 'c', text: 'Che in ogni caso ci guadagnavano gli oculisti e i dentisti' },
              { id: 'd', text: 'Che chi commetteva un reato doveva dare qualcosa in cambio' },
            ],
            correctOptionId: 'b',
            hint: 'Serviva a evitare vendette esagerate.',
            explanation:
              'Perfetto! Anche se oggi ci sembra severa, limitava le vendette private.',
          },
        ],
      },
    ],
    riddle: {
      question:
        'Enigma della 8ª cifra: sulla stele di Hammurabi erano incise circa 282 leggi. Qual è la cifra che rappresenta le decine nel numero 282?',
      hint: 'Guarda il numero nel mezzo: 2 - ? - 2.',
      correctDigit: 8,
      explanation: 'Ottava cifra sbloccata: 8! È la cifra delle decine di 282.',
    },
    notebookSummary:
      'Il re babilonese Hammurabi raccolse 282 leggi e le fece incidere su una stele di pietra nera (diorite) in scrittura cuneiforme affinché tutti conoscessero le regole del regno.',
    notebookKeyFacts: [
      'Il Codice contiene circa 282 leggi scritte in caratteri cuneiformi.',
      'In cima alla stele c’è Hammurabi davanti al dio del sole e della giustizia Shamash.',
      'La legge del taglione fissava pene proporzionate al danno.',
    ],
  },
  {
    id: 9,
    numberLabel: 'Stanza 9',
    title: 'Il Tribunale e le Classi Sociali',
    shortTitle: 'Società',
    civilization: 'Babilonesi',
    eraLabel: 'Organizzazione della società',
    scene: 'society',
    robyPhoto: 'sumerianHero',
    robySpeech:
      '«Guarda i rilievi dei tessitori, dei contadini e dei giudici! Scopriamo come era divisa la società babilonese secondo il Codice.»',
    introStory:
      'Un braciere illumina le scene di vita quotidiana scolpite nella pietra: donne al telaio, agricoltori al lavoro e funzionari che amministrano i beni della città.',
    stages: [
      {
        type: 'matching',
        title: 'Collega le 3 classi sociali babilonesi',
        instructions:
          'Abbina ciascun gruppo previsto dal Codice di Hammurabi a chi ne faceva parte.',
        leftHeading: 'Classe sociale',
        rightHeading: 'Chi ne faceva parte',
        pairs: [
          {
            id: 's1',
            left: 'Awilum (uomini liberi)',
            right: 'Nobili, sacerdoti, ricchi mercanti e funzionari del re',
            explanation: 'Erano al vertice della società e avevano i diritti maggiori.',
          },
          {
            id: 's2',
            left: 'Mushkenum (semiliberi)',
            right: 'Contadini, artigiani e lavoratori dipendenti',
            explanation: 'Lavoravano spesso per il palazzo o il tempio.',
          },
          {
            id: 's3',
            left: 'Wardum (schiavi)',
            right: 'Prigionieri di guerra o persone prive di libertà',
            explanation: 'Erano all’ultimo gradino della piramide sociale.',
          },
        ],
        hint: 'Awilum = liberi e nobili; mushkenum = lavoratori; wardum = privi di libertà.',
      },
      {
        type: 'ordering',
        title: 'La piramide sociale di Babilonia',
        instructions:
          'Ordina le classi sociali da quella con più diritti (1) a quella con meno diritti (3).',
        startLabel: 'Più diritti',
        endLabel: 'Meno diritti',
        correctOrder: [
          { id: 'ps1', text: 'Awilum (uomini liberi, nobili e sacerdoti)' },
          { id: 'ps2', text: 'Mushkenum (artigiani, contadini e semiliberi)' },
          { id: 'ps3', text: 'Wardum (schiavi)' },
        ],
        initialOrderIds: ['ps3', 'ps1', 'ps2'],
        hint: 'In cima stanno gli uomini liberi e in basso gli schiavi.',
        explanation:
          'Esatto! Secondo il Codice di Hammurabi, anche le pene cambiavano a seconda della classe sociale.',
      },
    ],
    riddle: {
      question:
        'Enigma della 9ª cifra: in cima alla piramide sociale stava una sola grande classe di nobili e uomini liberi (gli awilum). Quale numero rappresenta la prima classe?',
      hint: 'Una sola classe dominante in cima: il numero…',
      correctDigit: 1,
      explanation: 'Nona cifra sbloccata: 1! Una sola classe (awilum) occupava la vetta della società.',
    },
    notebookSummary:
      'La società babilonese era divisa in 3 grandi gruppi: awilum (uomini liberi), mushkenum (semiliberi, artigiani e contadini) e wardum (schiavi).',
    notebookKeyFacts: [
      'Il Codice di Hammurabi applicava pene diverse a seconda della classe sociale.',
      'Anche le donne libere potevano possedere beni e svolgere commerci.',
      'Molti lavoratori erano tessitori, vasai, mercanti e agricoltori.',
    ],
  },
  {
    id: 10,
    numberLabel: 'Stanza 10',
    title: 'Il Santuario della Porta di Ishtar',
    shortTitle: 'Porta di Ishtar',
    civilization: 'Babilonesi',
    eraLabel: 'Arte sacra e grande riepilogo',
    scene: 'ishtar',
    robyPhoto: 'sumerianHero',
    robySpeech:
      '«Eccoci davanti alla grande Porta di bronzo e lapislazzuli! Supera l’ultima prova su Sumeri e Babilonesi e sbloccheremo la 10ª e ultima cifra!»',
    introStory:
      'Le mura scintillano di blu lapislazzuli, percorse da leoni e tori dorati in rilievo. Dai bordi della porta finale filtrano già i raggi caldi del sole: manca soltanto l’ultima cifra!',
    stages: [
      {
        type: 'multiple-choice',
        title: 'I simboli di Babilonia',
        instructions: 'Rispondi alle 2 domande finali sulla Porta di Ishtar.',
        questions: [
          {
            id: 'r10-q1',
            prompt: 'Di che colore brillavano i mattoni smaltati della Porta di Ishtar?',
            options: [
              { id: 'a', text: 'Nero d’avorio opaco con riflessi argentati' },
              { id: 'b', text: 'Indaco con malachite e zinco giallo' },
              { id: 'c', text: 'Turchese brillante striato di bronzo dorato' },
              { id: 'd', text: 'Blu lapislazzuli con figure dorate' },
            ],
            correctOptionId: 'd',
            hint: 'Guardati attorno nella stanza: è lo stesso blu intenso delle colonne e delle pareti!',
            explanation:
              'Magnifico! I mattoni smaltati luccicavano al sole della Via delle Processioni.',
          },
          {
            id: 'r10-q2',
            prompt: 'Quali animali reali e sacri proteggevano la Porta di Ishtar?',
            options: [
              { id: 'a', text: 'Ovini e capre' },
              { id: 'b', text: 'Bufali e mucche' },
              { id: 'c', text: 'Leoni, tori e draghi sacri' },
              { id: 'd', text: 'Antilopi, grifoni e gnu' },
            ],
            correctOptionId: 'c',
            hint: 'Osserva gli animali dorati che camminano lungo i mattoni blu della stanza!',
            explanation:
              'Esatto! I leoni simboleggiavano la forza, i tori l’abbondanza e il drago (mushkhushshu) proteggeva il dio Marduk.',
          },
        ],
      },
      {
        type: 'ordering',
        title: 'Gran finale: la linea del tempo della Mesopotamia',
        instructions:
          'Metti in ordine cronologico (dal più antico al più recente) i seguenti 6 eventi della storia mesopotamica:',
        startLabel: 'Più antico',
        endLabel: 'Più recente',
        correctOrder: [
          { id: 'fn1', text: 'Nascita delle prime città-stato sumere' },
          { id: 'fn2', text: 'Invenzione della scrittura cuneiforme' },
          { id: 'fn3', text: 'Costruzione delle prime ziggurat nelle città sumere' },
          { id: 'fn4', text: 'Ascesa del regno babilonese di Hammurabi' },
          { id: 'fn5', text: 'Emanazione del Codice di Hammurabi' },
          { id: 'fn6', text: 'Splendore dell’impero neobabilonese con Nabucodonosor II' },
        ],
        initialOrderIds: ['fn4', 'fn1', 'fn6', 'fn3', 'fn2', 'fn5'],
        hint: 'Parti dai Sumeri (città-stato, scrittura, ziggurat), poi passa a Hammurabi (prima il regno, poi il Codice) e concludi con Nabucodonosor II.',
        explanation:
          'Complimenti! Hai ordinato perfettamente i 6 grandi eventi della storia mesopotamica!',
      },
    ],
    riddle: {
      question:
        'Enigma della 10ª cifra: quanti simboli degli Egiziani (come faraoni, sfingi o piramidi) appartengono ai Sumeri e ai Babilonesi?',
      hint: 'Sono due civiltà diverse: gli Egiziani stavano sul Nilo, non sul Tigri e l’Eufrate!',
      correctDigit: 0,
      explanation:
        'Decima cifra sbloccata: 0! I Sumeri e i Babilonesi avevano una propria cultura ricchissima e ZERO simboli egiziani. Ora hai tutte e 10 le cifre!',
    },
    notebookSummary:
      'La Porta di Ishtar era decorata con mattoni blu lapislazzuli, leoni, tori e draghi dorati. Sumeri e Babilonesi sono due civiltà della Mesopotamia con arte, scrittura e leggi uniche.',
    notebookKeyFacts: [
      'La Porta di Ishtar brillava di mattoni smaltati blu lapislazzuli.',
      'Leoni, tori e draghi erano i simboli sacri di Babilonia.',
      'Sumeri e Babilonesi vissero tra Tigri ed Eufrate (diversi dagli Egiziani del Nilo).',
    ],
  },
];
