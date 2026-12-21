import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. ROZŘAZENÍ VŠECH KOSTÍ V MODELU kostra.glb DO KATEGORIÍ PRO FILTR
const skupinyCastiTela = {
    "Lebka": [
        "FMA52734", "FMA52735", "FMA52736", "FMA52738", "FMA52739", "FMA52740",
        "FMA52748", "FMA52749", "FMA52788", "FMA52789", "FMA52892", "FMA52893",
        "FMA53645", "FMA53646", "FMA53647", "FMA53648", "FMA53649", "FMA53650",
        "FMA53655", "FMA53656", "FMA54737", "FMA54738", "FMA9710"
    ],
    "Páteř": [
        "FMA12519", "FMA12520", "FMA12521", "FMA12522", "FMA12523", "FMA12524", "FMA12525",
        "FMA9165", "FMA9187", "FMA9209", "FMA9248", "FMA9922", "FMA9945", "FMA9968", "FMA9991",
        "FMA10014", "FMA10037", "FMA10059", "FMA10081",
        "FMA13072", "FMA13073", "FMA13074", "FMA13075", "FMA13076", "FMA16202"
    ],
    "Hrudník": [
        "FMA7486", "FMA7487", "FMA7488",
        "FMA7857", "FMA7882", "FMA7909", "FMA7957", "FMA7987", "FMA8012", "FMA8039", "FMA8066",
        "FMA8093", "FMA8148", "FMA8175", "FMA8202", "FMA8229", "FMA8256", "FMA8283", "FMA8310",
        "FMA8364", "FMA8391", "FMA8445", "FMA8472", "FMA8531", "FMA8532", "FMA8533", "FMA8534"
    ],
    "Pánev": [
        "FMA16586", "FMA16587", "FMA16202"
    ],
    "Horní končetina": [
        "FMA13322", "FMA13323", "FMA13395", "FMA13396", "FMA23130", "FMA23131",
        "FMA23464", "FMA23465", "FMA23467", "FMA23468", "FMA23725",
        "FMA23938", "FMA23940", "FMA23942", "FMA23944", "FMA23951", "FMA23953", "FMA23955", "FMA23957", "FMA23959",
        "FMA24435", "FMA24436", "FMA24437", "FMA24438", "FMA24439", "FMA24440", "FMA24441", "FMA24442",
        "FMA24443", "FMA24444", "FMA24445", "FMA24446", "FMA24447", "FMA24448", "FMA24449", "FMA24450",
        "FMA24451", "FMA24452", "FMA24453", "FMA24454", "FMA24455", "FMA24456", "FMA24457", "FMA24458",
        "FMA24459", "FMA24460", "FMA24461", "FMA24462", "FMA24463", "FMA24464", "FMA24465", "FMA24466",
        "FMA24467", "FMA24468", "FMA24469", "FMA24470", "FMA24471", "FMA24472", "FMA24473",
        "FMA65470", "FMA66791", "FMA71908", "FMA71915", "FMA71916"
    ],
    "Dolní končetina": [
        "FMA24474", "FMA24475", "FMA24477", "FMA24478", "FMA24480", "FMA24481",
        "FMA24482", "FMA24483", "FMA24486", "FMA24487", "FMA24497", "FMA24498", "FMA24500", "FMA24501",
        "FMA24507", "FMA24508", "FMA24509", "FMA24510", "FMA24511", "FMA24512", "FMA24513", "FMA24514",
        "FMA24515", "FMA24516", "FMA24521", "FMA24522", "FMA24523", "FMA24524", "FMA24525", "FMA24526",
        "FMA24528", "FMA24529", "FMA230986", "FMA230988",
        "FMA32634", "FMA32635", "FMA32636", "FMA32637", "FMA32638", "FMA32639", "FMA32640", "FMA32641",
        "FMA32642", "FMA32643", "FMA32644", "FMA32645", "FMA32646", "FMA32647", "FMA32650", "FMA32651",
        "FMA32652", "FMA32653", "FMA32654", "FMA32655", "FMA32656", "FMA32657", "FMA32658", "FMA32659",
        "FMA43253", "FMA43254", "FMA45097", "FMA45098"
    ]
};

// 1b. PODČÁSTI JEDNOTLIVÝCH ČÁSTÍ TĚLA (SKUPINOVÉ OZNAČENÍ)
const podcastiCastiTela = {
    "Lebka": [
        {
            id: "lebka-mozkova",
            tlacitko: "Mozková část",
            nazev: "Mozková část lebky (Neurocranium)",
            popis: "Tvoří pevné pouzdro chránící mozek. Patří sem kost čelní, týlní, klínová, čichová a párové kosti temenní a spánkové.",
            kosti: ["FMA52734", "FMA52735", "FMA52736", "FMA52738", "FMA52739", "FMA52740", "FMA52788", "FMA52789"]
        },
        {
            id: "lebka-oblicejova",
            tlacitko: "Obličejová část",
            nazev: "Obličejová část lebky (Splanchnocranium)",
            popis: "Tvoří kostěný podklad obličeje, očnic, nosní a ústní dutiny. Zahrnuje mimo jiné horní a dolní čelist, lícní a nosní kosti.",
            kosti: [
                "FMA52748", "FMA52749", "FMA52892", "FMA52893", "FMA53645", "FMA53646",
                "FMA53647", "FMA53648", "FMA53649", "FMA53650", "FMA53655", "FMA53656",
                "FMA54737", "FMA54738", "FMA9710"
            ]
        }
    ],
    "Páteř": [
        {
            id: "pater-krcni",
            tlacitko: "Krční páteř",
            nazev: "Krční páteř (Vertebrae cervicales)",
            popis: "Tvoří ji 7 krčních obratlů (C1–C7). Je nejpohyblivějším úsekem páteře, první dva obratle (nosič a čepovec) umožňují pohyb hlavy.",
            kosti: ["FMA12519", "FMA12520", "FMA12521", "FMA12522", "FMA12523", "FMA12524", "FMA12525"]
        },
        {
            id: "pater-hrudni",
            tlacitko: "Hrudní páteř",
            nazev: "Hrudní páteř (Vertebrae thoracicae)",
            popis: "Tvoří ji 12 hrudních obratlů (Th1–Th12), ke kterým se kloubně připojují žebra.",
            kosti: [
                "FMA9165", "FMA9187", "FMA9209", "FMA9248", "FMA9922", "FMA9945",
                "FMA9968", "FMA9991", "FMA10014", "FMA10037", "FMA10059", "FMA10081"
            ]
        },
        {
            id: "pater-bederni",
            tlacitko: "Bederní páteř",
            nazev: "Bederní páteř (Vertebrae lumbales)",
            popis: "Tvoří ji 5 mohutných bederních obratlů (L1–L5), které nesou největší část hmotnosti trupu.",
            kosti: ["FMA13072", "FMA13073", "FMA13074", "FMA13075", "FMA13076"]
        },
        {
            id: "pater-krizova",
            tlacitko: "Křížová kost",
            nazev: "Kost křížová (Os sacrum)",
            popis: "Vzniká srůstem pěti křížových obratlů a pevně spojuje páteř s pánevním pletencem.",
            kosti: ["FMA16202"]
        }
    ],
    "Hrudník": [
        {
            id: "hrudnik-sternum",
            tlacitko: "Hrudní kost",
            nazev: "Hrudní kost (Sternum)",
            popis: "Plochá kost na přední straně hrudníku hrudního koše. Připojují se k ní klíční kosti a žebra pravá.",
            kosti: ["FMA7486", "FMA7487", "FMA7488"]
        },
        {
            id: "hrudnik-prava-zebra",
            tlacitko: "Pravá žebra (1.–7.)",
            nazev: "Pravá žebra (Costae verae)",
            popis: "Prvních 7 párů žeber, která se svými chrupavkami připojují přímo k hrudní kosti.",
            kosti: [
                "FMA7857", "FMA7987", "FMA7882", "FMA8012", "FMA7909", "FMA8039", "FMA7957",
                "FMA8148", "FMA8066", "FMA8093", "FMA8175", "FMA8202", "FMA8229", "FMA8256"
            ]
        },
        {
            id: "hrudnik-neprava-zebra",
            tlacitko: "Nepravá žebra (8.–10.)",
            nazev: "Nepravá žebra (Costae spuriae)",
            popis: "8. až 10. pár žeber, jejichž chrupavky se nepřipojují přímo k hrudní kosti, ale k žebrům pravým a to chrupavkami.",
            kosti: ["FMA8283", "FMA8310", "FMA8364", "FMA8391", "FMA8445", "FMA8472"]
        },
        {
            id: "hrudnik-volna-zebra",
            tlacitko: "Volná žebra (11.–12.)",
            nazev: "Volná žebra (Costae fluctuantes)",
            popis: "Poslední dva páry žeber (11. a 12.), která se nepřipojují k hrudní kosti, ale končí volně ve svalovině břišní stěny.",
            kosti: ["FMA8531", "FMA8532", "FMA8533", "FMA8534"]
        }
    ],
    "Horní končetina": [
        {
            id: "hk-pletenec",
            tlacitko: "Pletenec",
            nazev: "Pletenec horní končetiny (Cingulum membri superioris)",
            popis: "Tvoří ho klíční kosti a lopatky. Připojuje volnou horní končetinu k trupu.",
            kosti: ["FMA13322", "FMA13323", "FMA13395", "FMA13396"]
        },
        {
            id: "hk-paze",
            tlacitko: "Paže",
            nazev: "Kosti paže (Humerus)",
            popis: "Dlouhé kosti spojující ramenní a loketní kloub.",
            kosti: ["FMA23130", "FMA23131"]
        },
        {
            id: "hk-predlokti",
            tlacitko: "Předloktí",
            nazev: "Kosti předloktí (Radius a Ulna)",
            popis: "Tvoří ho kost vřetenní (na palcové straně) a kost loketní (na malíkové straně).",
            kosti: ["FMA23464", "FMA23465", "FMA23467", "FMA23468"]
        },
        {
            id: "hk-ruka",
            tlacitko: "Kostra ruky",
            nazev: "Kostra ruky (Ossa manus)",
            popis: "Zahrnuje kosti zápěstní (8 na každé ruce), záprstní (5) a články prstů (14).",
            kosti: [
                "FMA23725",
                "FMA23938", "FMA23940", "FMA23942", "FMA23944", "FMA23951", "FMA23953", "FMA23955", "FMA23957", "FMA23959",
                "FMA24435", "FMA24436", "FMA24437", "FMA24438", "FMA24439", "FMA24440", "FMA24441", "FMA24442",
                "FMA24443", "FMA24444", "FMA24445", "FMA24446", "FMA24447", "FMA24448", "FMA24449", "FMA24450",
                "FMA24451", "FMA24452", "FMA24453", "FMA24454", "FMA24455", "FMA24456", "FMA24457", "FMA24458",
                "FMA24459", "FMA24460", "FMA24461", "FMA24462", "FMA24463", "FMA24464", "FMA24465", "FMA24466",
                "FMA24467", "FMA24468", "FMA24469", "FMA24470", "FMA24471", "FMA24472", "FMA24473",
                "FMA65470", "FMA66791", "FMA71908", "FMA71915", "FMA71916"
            ]
        }
    ],
    "Pánev": [
        {
            id: "panev-panevni",
            tlacitko: "Pánevní kosti",
            nazev: "Pánevní kosti (Ossa coxae)",
            popis: "Párové kosti vzniklé srůstem kosti kyčelní, sedací a stydké. Tvoří boční a přední stěnu pánve.",
            kosti: ["FMA16586", "FMA16587"]
        },
        {
            id: "panev-krizova",
            tlacitko: "Kost křížová",
            nazev: "Kost křížová (Os sacrum)",
            popis: "Uzavírá pánevní kruh zezadu a přenáší hmotnost horní poloviny těla na pánevní kosti.",
            kosti: ["FMA16202"]
        }
    ],
    "Dolní končetina": [
        {
            id: "dk-stehno",
            tlacitko: "Stehno",
            nazev: "Stehenní kosti (Femur)",
            popis: "Nejdelší a nejsilnější kosti lidského těla, spojují kyčelní a kolenní kloub.",
            kosti: ["FMA24474", "FMA24475"]
        },
        {
            id: "dk-cesky",
            tlacitko: "Čéšky (koleno)",
            nazev: "Čéšky (Patella)",
            popis: "Sezamské kosti vložené do šlachy čtyřhlavého stehenního svalu, chrání kolenní kloub zepředu.",
            kosti: ["FMA24486", "FMA24487"]
        },
        {
            id: "dk-berec",
            tlacitko: "Bérec",
            nazev: "Kosti bérce (Tibia a Fibula)",
            popis: "Tvoří ho silnější nosná kost holenní na vnitřní straně a štíhlá kost lýtková na vnější straně.",
            kosti: ["FMA24477", "FMA24478", "FMA24480", "FMA24481"]
        },
        {
            id: "dk-noha",
            tlacitko: "Kostra nohy",
            nazev: "Kostra nohy (Ossa pedis)",
            popis: "Tvoří klenbu nohy a skládá se z kostí zánártních (7 na každé noze), nártních (5) a článků prstů (14).",
            kosti: [
                "FMA24482", "FMA24483", "FMA24497", "FMA24498", "FMA24500", "FMA24501",
                "FMA24507", "FMA24508", "FMA24509", "FMA24510", "FMA24511", "FMA24512", "FMA24513", "FMA24514",
                "FMA24515", "FMA24516", "FMA24521", "FMA24522", "FMA24523", "FMA24524", "FMA24525", "FMA24526",
                "FMA24528", "FMA24529", "FMA230986", "FMA230988",
                "FMA32634", "FMA32635", "FMA32636", "FMA32637", "FMA32638", "FMA32639", "FMA32640", "FMA32641",
                "FMA32642", "FMA32643", "FMA32644", "FMA32645", "FMA32646", "FMA32647", "FMA32650", "FMA32651",
                "FMA32652", "FMA32653", "FMA32654", "FMA32655", "FMA32656", "FMA32657", "FMA32658", "FMA32659",
                "FMA43253", "FMA43254", "FMA45097", "FMA45098"
            ]
        }
    ]
};

// 2. DETAILNÍ POPISKY JEDNOTLIVÝCH KOSTÍ
const kostiData = {
    // --- LEBKA ---
    "FMA52734": { nazev: "Kost čelní (Os frontale)", popis: "Tvoří podklad čela a horní stěnu očnic." },
    "FMA52788": { nazev: "Kost temenní pravá (Os parietale)", popis: "Párová kost tvořící vrchol a boky mozkovny." },
    "FMA52789": { nazev: "Kost temenní levá (Os parietale)", popis: "Párová kost tvořící vrchol a boky mozkovny." },
    "FMA52735": { nazev: "Kost týlní (Os occipitale)", popis: "Je uložena vzadu v lebce. V této kosti je nápadný velký týlní otvor, kterým vstupuje mícha do mozku. Po stranách týlního otvoru jsou dva kloubní hrboly, které slouží pro psojení s prvním krčním obratlem - atlasem/nosičem." },
    "FMA52736": { nazev: "Kost klínová (Os sphenoidale)", popis: "Nepárová kost ve středu spodiny lebeční; v jejím tureckém sedle je uložena podvěsek mozkový (hypofýza)." },
    "FMA52738": { nazev: "Kost spánková pravá (Os temporale)", popis: "Obsahuje sluchové a rovnovážné ústrojí." },
    "FMA52739": { nazev: "Kost spánková levá (Os temporale)", popis: "Obsahuje sluchové a rovnovážné ústrojí." },
    "FMA52740": { nazev: "Kost čichová (Os ethmoidale)", popis: "Lehká kost mezi očnicemi tvořící strop nosní dutiny; její dírkovanou ploténkou procházejí čichové nervy." },
    "FMA52748": { nazev: "Dolní čelist (Mandibula)", popis: "Jediná kloubně pohyblivá kost lebky." },
    "FMA52749": { nazev: "Jazylka (Os hyoideum)", popis: "Drobná kost podkovovitého tvaru pod dolní čelistí, na kterou se upínají svaly jazyka a hrtanu." },
    "FMA52892": { nazev: "Kost lícní pravá (Os zygomaticum)", popis: "Párová kost tvořící podklad tváře a zevní okraj očnice." },
    "FMA52893": { nazev: "Kost lícní levá (Os zygomaticum)", popis: "Párová kost tvořící podklad tváře a zevní okraj očnice." },
    "FMA53645": { nazev: "Kost slzní pravá (Os lacrimale)", popis: "Drobná plochá kost na vnitřní stěně očnice, kterou prochází slzovod." },
    "FMA53646": { nazev: "Kost slzní levá (Os lacrimale)", popis: "Drobná plochá kost na vnitřní stěně očnice, kterou prochází slzovod." },
    "FMA53647": { nazev: "Kost nosní pravá (Os nasale)", popis: "Malá párová kost tvořící kostěný podklad kořene a hřbetu nosu." },
    "FMA53648": { nazev: "Kost nosní levá (Os nasale)", popis: "Malá párová kost tvořící kostěný podklad kořene a hřbetu nosu." },
    "FMA53649": { nazev: "Horní čelist pravá (Maxilla)", popis: "Párová kost tvořící střední část obličeje a horní zubní oblouk." },
    "FMA53650": { nazev: "Horní čelist levá (Maxilla)", popis: "Párová kost tvořící střední část obličeje a horní zubní oblouk." },
    "FMA53655": { nazev: "Kost patrová pravá (Os palatinum)", popis: "Párová kost tvořící zadní část tvrdého patra a část boční stěny nosní dutiny." },
    "FMA53656": { nazev: "Kost patrová levá (Os palatinum)", popis: "Párová kost tvořící zadní část tvrdého patra a část boční stěny nosní dutiny." },
    "FMA54737": { nazev: "Dolní nosní skořepa pravá (Concha nasalis inferior)", popis: "Samostatná tenká kost uvnitř nosní dutiny, která zvětšuje plochu sliznice pro ohřívání a zvlhčování vzduchu." },
    "FMA54738": { nazev: "Dolní nosní skořepa levá (Concha nasalis inferior)", popis: "Samostatná tenká kost uvnitř nosní dutiny, která zvětšuje plochu sliznice pro ohřívání a zvlhčování vzduchu." },
    "FMA9710":  { nazev: "Kost radličná (Vomer)", popis: "Tenká nepárová kost tvořící zadní a dolní část nosní přepážky." },

    // --- PÁTEŘ ---
    "FMA12519": { nazev: "Nosič (atlas)", popis: "První krční obratel, který má odlišný tvar od ostatních obratlů. Nemá tělo, ale dva obratlové oblouky, mezi nimiž je velký obratlový otvor. Spojuje se s týlní kostí lebky." },
    "FMA12520": { nazev: "Čepovec (axis)", popis: "Druhý krční obratel, který má odlišný tvar od ostatních obratlů, podobně jako nošič. Má krátké tělo, ze kterého vystupuje výběžek zvaný zub čepovce. Atlas se okolo tohot výběžku otáčí. Spojení kosti týlní, nosiče a čepovce umožňuje kývavé a otáčivé pohyby hlavy." },
    "FMA12521": { nazev: "3. krční obratel (C3)", popis: "Typický krční obratel s malým tělem a otvory v příčných výběžcích pro průchod cév k mozku." },
    "FMA12522": { nazev: "4. krční obratel (C4)", popis: "Krční obratel zajišťující ohebnost krku a ochranu krční části míchy." },
    "FMA12523": { nazev: "5. krční obratel (C5)", popis: "Krční obratel podílející se na pohyblivosti krční páteře a podpoře hlavy." },
    "FMA12524": { nazev: "6. krční obratel (C6)", popis: "Dolní krční obratel s výraznějšími výběžky pro úpon šíjových svalů." },
    "FMA12525": { nazev: "7. krční obratel (C7 – vertebra prominens)", popis: "Poslední krční obratel s dlouhým, pod kůží dobře hmatným trnovým výběžkem na přechodu krku a zad." },

    "FMA9165":  { nazev: "1. hrudní obratel (Th1)", popis: "První hrudní obratel, ke kterému se připojuje 1. pár žeber." },
    "FMA9187":  { nazev: "2. hrudní obratel (Th2)", popis: "Horní hrudní obratel s kloubními ploškami pro připojení 2. páru žeber." },
    "FMA9209":  { nazev: "3. hrudní obratel (Th3)", popis: "Hrudní obratel tvořící zadní oporu horní části hrudního koše (3. pár žeber)." },
    "FMA9248":  { nazev: "4. hrudní obratel (Th4)", popis: "Hrudní obratel s kloubním spojením pro 4. pár žeber a šikmo skloněným trnovým výběžkem." },
    "FMA9922":  { nazev: "5. hrudní obratel (Th5)", popis: "Střední hrudní obratel nesoucí 5. pár žeber a chránící hrudní část míchy." },
    "FMA9945":  { nazev: "6. hrudní obratel (Th6)", popis: "Střední hrudní obratel, ke kterému se kloubně připojuje 6. pár žeber." },
    "FMA9968":  { nazev: "7. hrudní obratel (Th7)", popis: "Střední hrudní obratel s výrazně dolů skloněným trnovým výběžkem (7. pár žeber)." },
    "FMA9991":  { nazev: "8. hrudní obratel (Th8)", popis: "Hrudní obratel s mohutnějším tělem nesoucí 8. pár žeber." },
    "FMA10014": { nazev: "9. hrudní obratel (Th9)", popis: "Dolní hrudní obratel, ke kterému se připojuje 9. pár žeber." },
    "FMA10037": { nazev: "10. hrudní obratel (Th10)", popis: "Dolní hrudní obratel nesoucí 10. pár žeber; jeho tělo se velikostí přibližuje bederním obratlům." },
    "FMA10059": { nazev: "11. hrudní obratel (Th11)", popis: "Přechodný hrudní obratel, ke kterému se připojuje 11. pár (volných) žeber." },
    "FMA10081": { nazev: "12. hrudní obratel (Th12)", popis: "Poslední a nejmohutnější hrudní obratel, ke kterému se připojuje 12. pár (volných) žeber." },

    "FMA13072": { nazev: "1. bederní obratel (L1)", popis: "První bederní obratel s masivním tělem, které přenáší hmotnost horní části trupu." },
    "FMA13073": { nazev: "2. bederní obratel (L2)", popis: "Mohutný bederní obratel umožňující předklon a záklon v oblasti beder." },
    "FMA13074": { nazev: "3. bederní obratel (L3)", popis: "Střední bederní obratel tvořící vrchol přirozeného prohnutí bederní páteře (lordózy)." },
    "FMA13075": { nazev: "4. bederní obratel (L4)", popis: "Silný dolní bederní obratel vystavený velké mechanické zátěži při stoji a chůzi." },
    "FMA13076": { nazev: "5. bederní obratel (L5)", popis: "Největší volný obratel páteře, který spojuje bederní páteř s křížovou kostí." },

    // --- HRUDNÍK A PÁNEV ---
    "FMA7486":  { nazev: "Rukojeť hrudní kosti (Manubrium sterni)", popis: "Horní a rozšířená část hrudní kosti, ke které se připojují klíční kosti." },
    "FMA7487":  { nazev: "Tělo hrudní kosti (Corpus sterni)", popis: "Střední a nejdelší část hrudní kosti, na kterou se upínají žebra." },
    "FMA7488":  { nazev: "Mečovitý výběžek (Processus xiphoideus)", popis: "Krátký dolní konec hrudní kosti, obvykle ve tvaru hrotu." },

    "FMA7857":  { nazev: "1. žebro pravé (Costa I)", popis: "Nejkratší a nejširší pravé žebro, výrazně zahnuté; připojuje se přímo k rukojeti hrudní kosti." },
    "FMA7987":  { nazev: "1. žebro levé (Costa I)", popis: "Nejkratší a nejširší pravé žebro, výrazně zahnuté; připojuje se přímo k rukojeti hrudní kosti." },
    "FMA7882":  { nazev: "2. žebro pravé (Costa II)", popis: "Pravé žebro připojující se chrupavkou na rozhraní rukojeti a těla hrudní kosti." },
    "FMA8012":  { nazev: "2. žebro levé (Costa II)", popis: "Pravé žebro připojující se chrupavkou na rozhraní rukojeti a těla hrudní kosti." },
    "FMA7909":  { nazev: "3. žebro pravé (Costa III)", popis: "Pravé žebro chránící horní část plic a připojující se přímo k tělu hrudní kosti." },
    "FMA8039":  { nazev: "3. žebro levé (Costa III)", popis: "Pravé žebro chránící horní část plic a připojující se přímo k tělu hrudní kosti." },
    "FMA7957":  { nazev: "4. žebro pravé (Costa IV)", popis: "Pravé žebro tvořící střední část hrudního koše s přímým připojením k hrudní kosti." },
    "FMA8148":  { nazev: "4. žebro levé (Costa IV)", popis: "Pravé žebro tvořící střední část hrudního koše s přímým připojením k hrudní kosti." },
    "FMA8066":  { nazev: "5. žebro pravé (Costa V)", popis: "Pravé žebro chránící srdce a plíce; chrupavkou se pojí přímo s tělem hrudní kosti." },
    "FMA8093":  { nazev: "5. žebro levé (Costa V)", popis: "Pravé žebro chránící srdce a plíce; chrupavkou se pojí přímo s tělem hrudní kosti." },
    "FMA8175":  { nazev: "6. žebro pravé (Costa VI)", popis: "Dlouhé pravé žebro s přímým chrupavčitým připojením ke spodní části těla hrudní kosti." },
    "FMA8202":  { nazev: "6. žebro levé (Costa VI)", popis: "Dlouhé pravé žebro s přímým chrupavčitým připojením ke spodní části těla hrudní kosti." },
    "FMA8229":  { nazev: "7. žebro pravé (Costa VII)", popis: "Nejdelší žebro a zároveň poslední z pravých žeber připojených přímo k hrudní kosti." },
    "FMA8256":  { nazev: "7. žebro levé (Costa VII)", popis: "Nejdelší žebro a zároveň poslední z pravých žeber připojených přímo k hrudní kosti." },
    "FMA8283":  { nazev: "8. žebro pravé (Costa VIII)", popis: "První z nepravých žeber; jeho chrupavka se připojuje k chrupavce 7. žebra a tvoří žeberní oblouk." },
    "FMA8310":  { nazev: "8. žebro levé (Costa VIII)", popis: "První z nepravých žeber; jeho chrupavka se připojuje k chrupavce 7. žebra a tvoří žeberní oblouk." },
    "FMA8364":  { nazev: "9. žebro pravé (Costa IX)", popis: "Nepravé žebro připojené chrupavkou k předchozímu žebru; chrání horní břišní orgány." },
    "FMA8391":  { nazev: "9. žebro levé (Costa IX)", popis: "Nepravé žebro připojené chrupavkou k předchozímu žebru; chrání horní břišní orgány." },
    "FMA8445":  { nazev: "10. žebro pravé (Costa X)", popis: "Poslední z nepravých žeber, které uzavírá dolní okraj žeberního oblouku." },
    "FMA8472":  { nazev: "10. žebro levé (Costa X)", popis: "Poslední z nepravých žeber, které uzavírá dolní okraj žeberního oblouku." },
    "FMA8531":  { nazev: "11. žebro pravé (Costa XI)", popis: "Volné žebro bez spojení s hrudní kostí; jeho přední konec končí volně ve svalovině břišní stěny." },
    "FMA8532":  { nazev: "11. žebro levé (Costa XI)", popis: "Volné žebro bez spojení s hrudní kostí; jeho přední konec končí volně ve svalovině břišní stěny." },
    "FMA8533":  { nazev: "12. žebro pravé (Costa XII)", popis: "Krátké volné žebro na dolním okraji hrudního koše, které chrání zadní stranu ledvin." },
    "FMA8534":  { nazev: "12. žebro levé (Costa XII)", popis: "Krátké volné žebro na dolním okraji hrudního koše, které chrání zadní stranu ledvin." },

    "FMA16202": { nazev: "Kost křížová (Os sacrum)", popis: "Vzniká srůstem pěti křížových obratlů a tvoří zadní část pánve." },
    "FMA16586": { nazev: "Kost pánevní pravá (Os coxae)", popis: "Srostlá z kosti kyčelní, sedací a stydké." },
    "FMA16587": { nazev: "Kost pánevní levá (Os coxae)", popis: "Srostlá z kosti kyčelní, sedací a stydké." },

    // --- HORNÍ KONČETINA ---
    "FMA13322": { nazev: "Klíční kost pravá (Clavicula)", popis: "Spojuje lopatku s hrudní kostí." },
    "FMA13323": { nazev: "Klíční kost levá (Clavicula)", popis: "Spojuje lopatku s hrudní kostí." },
    "FMA13395": { nazev: "Lopatka pravá (Scapula)", popis: "Plochá trojúhelníková kost na zadní straně hrudníku." },
    "FMA13396": { nazev: "Lopatka levá (Scapula)", popis: "Plochá trojúhelníková kost na zadní straně hrudníku." },
    "FMA23130": { nazev: "Kost pažní pravá (Humerus)", popis: "Dlouhá kost spojující ramenní a loketní kloub." },
    "FMA23131": { nazev: "Kost pažní levá (Humerus)", popis: "Dlouhá kost spojující ramenní a loketní kloub." },
    "FMA23464": { nazev: "Kost vřetenní pravá (Radius)", popis: "Kost předloktí směřující k palci." },
    "FMA23465": { nazev: "Kost vřetenní levá (Radius)", popis: "Kost předloktí směřující k palci." },
    "FMA23467": { nazev: "Kost loketní pravá (Ulna)", popis: "Kost předloktí směřující k malíčku." },
    "FMA23468": { nazev: "Kost loketní levá (Ulna)", popis: "Kost předloktí směřující k malíčku." },

    // Zápěstní kosti (Ossa carpi)
    "FMA24435": { nazev: "Kost člunková pravá (Os scaphoideum)", popis: "Největší kost bližší řady zápěstí na palcové straně; spojuje předloktí s rukou." },
    "FMA24436": { nazev: "Kost člunková levá (Os scaphoideum)", popis: "Největší kost bližší řady zápěstí na palcové straně; spojuje předloktí s rukou." },
    "FMA24437": { nazev: "Kost poloměsíčitá pravá (Os lunatum)", popis: "Zápěstní kost bližší řady uložená uprostřed mezi kostí člunkovou a trojhrannou." },
    "FMA24438": { nazev: "Kost poloměsíčitá levá (Os lunatum)", popis: "Zápěstní kost bližší řady uložená uprostřed mezi kostí člunkovou a trojhrannou." },
    "FMA24439": { nazev: "Kost trojhranná pravá (Os triquetrum)", popis: "Zápěstní kost bližší řady na malíkové straně zápěstí." },
    "FMA24440": { nazev: "Kost trojhranná levá (Os triquetrum)", popis: "Zápěstní kost bližší řady na malíkové straně zápěstí." },
    "FMA24441": { nazev: "Kost hrášková pravá (Os pisiforme)", popis: "Drobná sezamská kost uložená na dlaňové straně kosti trojhranné." },
    "FMA24442": { nazev: "Kost hrášková levá (Os pisiforme)", popis: "Drobná sezamská kost uložená na dlaňové straně kosti trojhranné." },
    "FMA24443": { nazev: "Kost mnohohranná větší pravá (Os trapezium)", popis: "Zápěstní kost vzdálenější řady na palcové straně; tvoří sedlový kloub s 1. záprstní kostí." },
    "FMA24444": { nazev: "Kost mnohohranná větší levá (Os trapezium)", popis: "Zápěstní kost vzdálenější řady na palcové straně; tvoří sedlový kloub s 1. záprstní kostí." },
    "FMA23725": { nazev: "Kost mnohohranná menší pravá (Os trapezoideum)", popis: "Nejmenší kost vzdálenější řady zápěstí, která se pojí s 2. záprstní kostí." },
    "FMA24445": { nazev: "Kost mnohohranná menší levá (Os trapezoideum)", popis: "Nejmenší kost vzdálenější řady zápěstí, která se pojí s 2. záprstní kostí." },
    "FMA24446": { nazev: "Kost hlavatá pravá (Os capitatum)", popis: "Největší zápěstní kost ležící uprostřed zápěstí; slouží jako střed pohybu ruky." },
    "FMA24447": { nazev: "Kost hlavatá levá (Os capitatum)", popis: "Největší zápěstní kost ležící uprostřed zápěstí; slouží jako střed pohybu ruky." },
    "FMA24448": { nazev: "Kost háková pravá (Os hamatum)", popis: "Zápěstní kost vzdálenější řady na malíkové straně s typickým výběžkem do dlaně." },
    "FMA24449": { nazev: "Kost háková levá (Os hamatum)", popis: "Zápěstní kost vzdálenější řady na malíkové straně s typickým výběžkem do dlaně." },

    // Záprstní kosti (Ossa metacarpi)
    "FMA24464": { nazev: "1. záprstní kost pravá (Os metacarpi I)", popis: "Krátká a silná záprstní kost palce s velkou pohyblivostí umožňující úchop." },
    "FMA24465": { nazev: "1. záprstní kost levá (Os metacarpi I)", popis: "Krátká a silná záprstní kost palce s velkou pohyblivostí umožňující úchop." },
    "FMA24466": { nazev: "2. záprstní kost pravá (Os metacarpi II)", popis: "Nejdelší záprstní kost tvořící podklad dlaně v linii ukazováku." },
    "FMA24467": { nazev: "2. záprstní kost levá (Os metacarpi II)", popis: "Nejdelší záprstní kost tvořící podklad dlaně v linii ukazováku." },
    "FMA24468": { nazev: "3. záprstní kost pravá (Os metacarpi III)", popis: "Záprstní kost tvořící střední osu dlaně v linii prostředníku." },
    "FMA24469": { nazev: "3. záprstní kost levá (Os metacarpi III)", popis: "Záprstní kost tvořící střední osu dlaně v linii prostředníku." },
    "FMA24470": { nazev: "4. záprstní kost pravá (Os metacarpi IV)", popis: "Štíhlejší záprstní kost tvořící podklad dlaně v linii prsteníku." },
    "FMA24471": { nazev: "4. záprstní kost levá (Os metacarpi IV)", popis: "Štíhlejší záprstní kost tvořící podklad dlaně v linii prsteníku." },
    "FMA24472": { nazev: "5. záprstní kost pravá (Os metacarpi V)", popis: "Nejmenší ze záprstních kostí dlaně v linii malíku." },
    "FMA24473": { nazev: "5. záprstní kost levá (Os metacarpi V)", popis: "Nejmenší ze záprstních kostí dlaně v linii malíku." },

    // Články prstů ruky (Phalanges manus)
    "FMA24450": { nazev: "Bližší článek palce pravé ruky (Phalanx proximalis I)", popis: "Základní článek palce spojující 1. záprstní kost s koncovým článkem palce." },
    "FMA65470": { nazev: "Bližší článek palce levé ruky (Phalanx proximalis I)", popis: "Základní článek palce spojující 1. záprstní kost s koncovým článkem palce." },
    "FMA24451": { nazev: "Bližší článek ukazováku pravé ruky (Phalanx proximalis II)", popis: "První a nejdelší článek ukazováku navazující na 2. záprstní kost." },
    "FMA71915": { nazev: "Bližší článek ukazováku levé ruky (Phalanx proximalis II)", popis: "První a nejdelší článek ukazováku navazující na 2. záprstní kost." },
    "FMA24452": { nazev: "Bližší článek prostředníku pravé ruky (Phalanx proximalis III)", popis: "Nejdelší prstový článek ruky navazující na 3. záprstní kost." },
    "FMA71908": { nazev: "Bližší článek prostředníku levé ruky (Phalanx proximalis III)", popis: "Nejdelší prstový článek ruky navazující na 3. záprstní kost." },
    "FMA24453": { nazev: "Bližší článek prsteníku pravé ruky (Phalanx proximalis IV)", popis: "První článek prsteníku navazující na 4. záprstní kost." },
    "FMA71916": { nazev: "Bližší článek prsteníku levé ruky (Phalanx proximalis IV)", popis: "První článek prsteníku navazující na 4. záprstní kost." },
    "FMA24454": { nazev: "Bližší článek malíku pravé ruky (Phalanx proximalis V)", popis: "První článek malíku navazující na 5. záprstní kost." },
    "FMA66791": { nazev: "Bližší článek malíku levé ruky (Phalanx proximalis V)", popis: "První článek malíku navazující na 5. záprstní kost." },

    "FMA24455": { nazev: "Střední článek ukazováku pravé ruky (Phalanx media II)", popis: "Střední článek ukazováku spojující bližší a koncový článek prstu." },
    "FMA23938": { nazev: "Střední článek ukazováku levé ruky (Phalanx media II)", popis: "Střední článek ukazováku spojující bližší a koncový článek prstu." },
    "FMA24456": { nazev: "Střední článek prostředníku pravé ruky (Phalanx media III)", popis: "Střední článek prostředníku umožňující jemné ohýbání prstu." },
    "FMA23940": { nazev: "Střední článek prostředníku levé ruky (Phalanx media III)", popis: "Střední článek prostředníku umožňující jemné ohýbání prstu." },
    "FMA24457": { nazev: "Střední článek prsteníku pravé ruky (Phalanx media IV)", popis: "Střední článek prsteníku spojující bližší a koncový článek." },
    "FMA23942": { nazev: "Střední článek prsteníku levé ruky (Phalanx media IV)", popis: "Střední článek prsteníku spojující bližší a koncový článek." },
    "FMA24458": { nazev: "Střední článek malíku pravé ruky (Phalanx media V)", popis: "Nejkratší střední prstový článek ruky v linii malíku." },
    "FMA23944": { nazev: "Střední článek malíku levé ruky (Phalanx media V)", popis: "Nejkratší střední prstový článek ruky v linii malíku." },

    "FMA24459": { nazev: "Koncový článek palce pravé ruky (Phalanx distalis I)", popis: "Široký koncový článek palce tvořící kostěnou oporu nehtu a bříška palce." },
    "FMA23951": { nazev: "Koncový článek palce levé ruky (Phalanx distalis I)", popis: "Široký koncový článek palce tvořící kostěnou oporu nehtu a bříška palce." },
    "FMA24460": { nazev: "Koncový článek ukazováku pravé ruky (Phalanx distalis II)", popis: "Koncový článek ukazováku tvořící podklad špičky prstu a nehtového lůžka." },
    "FMA23953": { nazev: "Koncový článek ukazováku levé ruky (Phalanx distalis II)", popis: "Koncový článek ukazováku tvořící podklad špičky prstu a nehtového lůžka." },
    "FMA24461": { nazev: "Koncový článek prostředníku pravé ruky (Phalanx distalis III)", popis: "Koncový článek prostředníku tvořící oporu špičky prstu." },
    "FMA23955": { nazev: "Koncový článek prostředníku levé ruky (Phalanx distalis III)", popis: "Koncový článek prostředníku tvořící oporu špičky prstu." },
    "FMA24462": { nazev: "Koncový článek prsteníku pravé ruky (Phalanx distalis IV)", popis: "Koncový článek prsteníku tvořící oporu špičky prstu." },
    "FMA23957": { nazev: "Koncový článek prsteníku levé ruky (Phalanx distalis IV)", popis: "Koncový článek prsteníku tvořící oporu špičky prstu." },
    "FMA24463": { nazev: "Koncový článek malíku pravé ruky (Phalanx distalis V)", popis: "Nejmenší koncový článek ruky tvořící oporu špičky malíku." },
    "FMA23959": { nazev: "Koncový článek malíku levé ruky (Phalanx distalis V)", popis: "Nejmenší koncový článek ruky tvořící oporu špičky malíku." },

    // --- DOLNÍ KONČETINA ---
    "FMA24474": { nazev: "Kost stehenní pravá (Femur)", popis: "Nejdelší a nejsilnější kost v lidském těle." },
    "FMA24475": { nazev: "Kost stehenní levá (Femur)", popis: "Nejdelší a nejsilnější kost v lidském těle." },
    "FMA24486": { nazev: "Čéška pravá (Patella)", popis: "Sezamská kost chránící kolenní kloub." },
    "FMA24487": { nazev: "Čéška levá (Patella)", popis: "Sezamská kost chránící kolenní kloub." },
    "FMA24477": { nazev: "Kost holenní pravá (Tibia)", popis: "Hlavní nosná kost bérce na vnitřní straně." },
    "FMA24478": { nazev: "Kost holenní levá (Tibia)", popis: "Hlavní nosná kost bérce na vnitřní straně." },
    "FMA24480": { nazev: "Kost lýtková pravá (Fibula)", popis: "Tenčí kost bérce na vnější straně." },
    "FMA24481": { nazev: "Kost lýtková levá (Fibula)", popis: "Tenčí kost bérce na vnější straně." },

    // Zánártní kosti (Ossa tarsi)
    "FMA24482": { nazev: "Kost hlezenní pravá (Talus)", popis: "Zánártní kost tvořící hlezenní (kotníkový) kloub s kostí holenní a lýtkovou; přenáší hmotnost těla na nohu." },
    "FMA24483": { nazev: "Kost hlezenní levá (Talus)", popis: "Zánártní kost tvořící hlezenní (kotníkový) kloub s kostí holenní a lýtkovou; přenáší hmotnost těla na nohu." },
    "FMA24497": { nazev: "Kost patní pravá (Calcaneus)", popis: "Největší zánártní kost tvořící podklad paty; upíná se na ni Achillova šlacha." },
    "FMA24498": { nazev: "Kost patní levá (Calcaneus)", popis: "Největší zánártní kost tvořící podklad paty; upíná se na ni Achillova šlacha." },
    "FMA24500": { nazev: "Kost loďkovitá pravá (Os naviculare)", popis: "Zánártní kost na vnitřní straně nohy mezi kostí hlezenní a klínovými kostmi; podporuje klenbu nohy." },
    "FMA24501": { nazev: "Kost loďkovitá levá (Os naviculare)", popis: "Zánártní kost na vnitřní straně nohy mezi kostí hlezenní a klínovými kostmi; podporuje klenbu nohy." },
    "FMA24521": { nazev: "Kost klínová vnitřní pravá (Os cuneiforme mediale)", popis: "Největší ze tří klínových kostí na palcové straně nohy; navazuje na 1. nártní kost." },
    "FMA24522": { nazev: "Kost klínová vnitřní levá (Os cuneiforme mediale)", popis: "Největší ze tří klínových kostí na palcové straně nohy; navazuje na 1. nártní kost." },
    "FMA24523": { nazev: "Kost klínová střední pravá (Os cuneiforme intermedium)", popis: "Nejmenší klínová kost zaklíněná mezi ostatními zánártními kostmi; navazuje na 2. nártní kost." },
    "FMA24524": { nazev: "Kost klínová střední levá (Os cuneiforme intermedium)", popis: "Nejmenší klínová kost zaklíněná mezi ostatními zánártními kostmi; navazuje na 2. nártní kost." },
    "FMA24525": { nazev: "Kost klínová zevní pravá (Os cuneiforme laterale)", popis: "Zánártní kost mezi střední klínovou a krychlovou kostí; navazuje na 3. nártní kost." },
    "FMA24526": { nazev: "Kost klínová zevní levá (Os cuneiforme laterale)", popis: "Zánártní kost mezi střední klínovou a krychlovou kostí; navazuje na 3. nártní kost." },
    "FMA24528": { nazev: "Kost krychlová pravá (Os cuboideum)", popis: "Zánártní kost na vnější straně nohy před patní kostí; spojuje se se 4. a 5. nártní kostí." },
    "FMA24529": { nazev: "Kost krychlová levá (Os cuboideum)", popis: "Zánártní kost na vnější straně nohy před patní kostí; spojuje se se 4. a 5. nártní kostí." },

    // Nártní kosti (Ossa metatarsi)
    "FMA24507": { nazev: "1. nártní kost pravá (Os metatarsi I)", popis: "Nejsilnější a nejkratší nártní kost v linii palce; nese velkou část váhy při odrazu chodidla." },
    "FMA24508": { nazev: "1. nártní kost levá (Os metatarsi I)", popis: "Nejsilnější a nejkratší nártní kost v linii palce; nese velkou část váhy při odrazu chodidla." },
    "FMA24509": { nazev: "2. nártní kost pravá (Os metatarsi II)", popis: "Nejdelší a pevně zaklíněná nártní kost tvořící stabilní osu přednoží." },
    "FMA24510": { nazev: "2. nártní kost levá (Os metatarsi II)", popis: "Nejdelší a pevně zaklíněná nártní kost tvořící stabilní osu přednoží." },
    "FMA24511": { nazev: "3. nártní kost pravá (Os metatarsi III)", popis: "Nártní kost tvořící střední část nártu a příčné klenby nohy." },
    "FMA24512": { nazev: "3. nártní kost levá (Os metatarsi III)", popis: "Nártní kost tvořící střední část nártu a příčné klenby nohy." },
    "FMA24513": { nazev: "4. nártní kost pravá (Os metatarsi IV)", popis: "Štíhlá nártní kost na vnější polovině nártu v linii 4. prstu." },
    "FMA24514": { nazev: "4. nártní kost levá (Os metatarsi IV)", popis: "Štíhlá nártní kost na vnější polovině nártu v linii 4. prstu." },
    "FMA24515": { nazev: "5. nártní kost pravá (Os metatarsi V)", popis: "Zevní nártní kost na malíkové straně chodidla s výraznou drsnatinou pro úpon lýtkového svalu." },
    "FMA24516": { nazev: "5. nártní kost levá (Os metatarsi V)", popis: "Zevní nártní kost na malíkové straně chodidla s výraznou drsnatinou pro úpon lýtkového svalu." },

    // Články prstů nohy (Phalanges pedis) a sezamské kosti
    "FMA43253": { nazev: "Bližší článek palce pravé nohy (Phalanx proximalis I)", popis: "Mohutný základní článek palce nohy zajišťující oporu při odrazu." },
    "FMA43254": { nazev: "Bližší článek palce levé nohy (Phalanx proximalis I)", popis: "Mohutný základní článek palce nohy zajišťující oporu při odrazu." },
    "FMA32634": { nazev: "Bližší článek 2. prstu pravé nohy (Phalanx proximalis II)", popis: "Základní článek 2. prstu nohy navazující na 2. nártní kost." },
    "FMA32635": { nazev: "Bližší článek 2. prstu levé nohy (Phalanx proximalis II)", popis: "Základní článek 2. prstu nohy navazující na 2. nártní kost." },
    "FMA32636": { nazev: "Bližší článek 3. prstu pravé nohy (Phalanx proximalis III)", popis: "Základní článek 3. prstu nohy navazující na 3. nártní kost." },
    "FMA32637": { nazev: "Bližší článek 3. prstu levé nohy (Phalanx proximalis III)", popis: "Základní článek 3. prstu nohy navazující na 3. nártní kost." },
    "FMA32638": { nazev: "Bližší článek 4. prstu pravé nohy (Phalanx proximalis IV)", popis: "Základní článek 4. prstu nohy navazující na 4. nártní kost." },
    "FMA32639": { nazev: "Bližší článek 4. prstu levé nohy (Phalanx proximalis IV)", popis: "Základní článek 4. prstu nohy navazující na 4. nártní kost." },
    "FMA32640": { nazev: "Bližší článek malíku pravé nohy (Phalanx proximalis V)", popis: "Základní článek 5. prstu (malíku) nohy navazující na 5. nártní kost." },
    "FMA32641": { nazev: "Bližší článek malíku levé nohy (Phalanx proximalis V)", popis: "Základní článek 5. prstu (malíku) nohy navazující na 5. nártní kost." },

    "FMA32642":  { nazev: "Střední článek 2. prstu pravé nohy (Phalanx media II)", popis: "Krátký střední článek 2. prstu nohy mezi bližším a koncovým článkem." },
    "FMA32643":  { nazev: "Střední článek 2. prstu levé nohy (Phalanx media II)", popis: "Krátký střední článek 2. prstu nohy mezi bližším a koncovým článkem." },
    "FMA32644":  { nazev: "Střední článek 3. prstu pravé nohy (Phalanx media III)", popis: "Krátký střední článek 3. prstu nohy." },
    "FMA32645":  { nazev: "Střední článek 3. prstu levé nohy (Phalanx media III)", popis: "Krátký střední článek 3. prstu nohy." },
    "FMA32646":  { nazev: "Střední článek 4. prstu pravé nohy (Phalanx media IV)", popis: "Krátký střední článek 4. prstu nohy." },
    "FMA32647":  { nazev: "Střední článek 4. prstu levé nohy (Phalanx media IV)", popis: "Krátký střední článek 4. prstu nohy." },
    "FMA230986": { nazev: "Střední článek malíku pravé nohy (Phalanx media V)", popis: "Velmi drobný střední článek 5. prstu (malíku) nohy, který někdy srůstá s koncovým článkem." },
    "FMA230988": { nazev: "Střední článek malíku levé nohy (Phalanx media V)", popis: "Velmi drobný střední článek 5. prstu (malíku) nohy, který někdy srůstá s koncovým článkem." },

    "FMA32650": { nazev: "Koncový článek palce pravé nohy (Phalanx distalis I)", popis: "Široký koncový článek palce nohy tvořící oporu nehtu a špičky palce." },
    "FMA32651": { nazev: "Koncový článek palce levé nohy (Phalanx distalis I)", popis: "Široký koncový článek palce nohy tvořící oporu nehtu a špičky palce." },
    "FMA32652": { nazev: "Koncový článek 2. prstu pravé nohy (Phalanx distalis II)", popis: "Drobný koncový článek tvořící oporu špičky 2. prstu nohy." },
    "FMA32653": { nazev: "Koncový článek 2. prstu levé nohy (Phalanx distalis II)", popis: "Drobný koncový článek tvořící oporu špičky 2. prstu nohy." },
    "FMA32654": { nazev: "Koncový článek 3. prstu pravé nohy (Phalanx distalis III)", popis: "Drobný koncový článek tvořící oporu špičky 3. prstu nohy." },
    "FMA32655": { nazev: "Koncový článek 3. prstu levé nohy (Phalanx distalis III)", popis: "Drobný koncový článek tvořící oporu špičky 3. prstu nohy." },
    "FMA32656": { nazev: "Koncový článek 4. prstu pravé nohy (Phalanx distalis IV)", popis: "Drobný koncový článek tvořící oporu špičky 4. prstu nohy." },
    "FMA32657": { nazev: "Koncový článek 4. prstu levé nohy (Phalanx distalis IV)", popis: "Drobný koncový článek tvořící oporu špičky 4. prstu nohy." },
    "FMA32658": { nazev: "Koncový článek malíku pravé nohy (Phalanx distalis V)", popis: "Nejmenší koncový článek nohy tvořící oporu špičky malíku." },
    "FMA32659": { nazev: "Koncový článek malíku levé nohy (Phalanx distalis V)", popis: "Nejmenší koncový článek nohy tvořící oporu špičky malíku." },

    "FMA45097": { nazev: "Sezamské kosti palce pravé nohy (Ossa sesamoidea)", popis: "Drobná sezamská tělíska pod hlavičkou 1. nártní kosti, která chrání šlachy a rozkládají zátěž při chůzi." },
    "FMA45098": { nazev: "Sezamské kosti palce levé nohy (Ossa sesamoidea)", popis: "Drobná sezamská tělíska pod hlavičkou 1. nártní kosti, která chrání šlachy a rozkládají zátěž při chůzi." }
};

// 3. ZÁKLADNÍ NASTAVENÍ 3D SCÉNY
const container = document.getElementById('model-viewport');
const scene = new THREE.Scene();

const VYCHOZI_POZICE_KAMERY = new THREE.Vector3(0, 0, 220);
const VYCHOZI_CIL_KAMERY = new THREE.Vector3(0, 0, 0);

const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 1, 3000);
camera.position.copy(VYCHOZI_POZICE_KAMERY);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 5;
controls.maxDistance = 500;
controls.target.copy(VYCHOZI_CIL_KAMERY);

scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
dirLight.position.set(50, 100, 150);
scene.add(dirLight);

const VYCHOZI_BARVA = 0xe5e7eb;
const VYBRANA_BARVA = 0x3b82f6;

const aktivniFiltry = new Set();    // Zakliknuté hlavní části těla
const aktivniPodcasti = new Map();  // Zakliknuté podčásti (id -> { kategorie, podcast })
let pouzeVybranePodcasti = false;   // Stav ON/OFF přepínače
let vybraneKosti = [];              // Aktuálně vybrané meshe
let izolovanaKost = null;           // Kost izolovaná dvojklikem
let predchoziPohled = null;         // Uložený pohled kamery před izolací
let posledniPrepnutiIzolace = 0;    // Pojistka proti dvojímu spuštění na dotyku
let ciloveZamereni = null;          // Bod, na který se má plynule přesunout střed přibližování
const pomocnyPosun = new THREE.Vector3();
let nactenyModel = null;
let vsechnyMeshe = [];
let viditelneMeshe = [];

const elKategorie = document.getElementById('bone-category');
const elNazev = document.getElementById('bone-title');
const elPopis = document.getElementById('bone-desc');
const elPodcastiSekce = document.getElementById('subpart-section');
const elPodcastiKontejner = document.getElementById('subpart-container');
const elPrepinacIzolace = document.getElementById('isolate-subparts-toggle');
const elPlovouciKarta = document.getElementById('bone-floating-card');
const elZavritKartu = document.getElementById('close-card-btn');

function ziskejKategorii(idKosti) {
    for (const kategorie of aktivniFiltry) {
        if ((skupinyCastiTela[kategorie] || []).includes(idKosti)) {
            return kategorie;
        }
    }
    for (const [kategorie, seznamId] of Object.entries(skupinyCastiTela)) {
        if (seznamId.includes(idKosti)) return kategorie;
    }
    return "Ostatní";
}

function resetujDetailText() {
    elKategorie.textContent = "Vyberte kost";
    elNazev.textContent = "";
    elPopis.textContent = "";
    elPlovouciKarta.classList.add('hidden');
}

function zrusBarvuVyberu() {
    vybraneKosti.forEach((kost) => {
        kost.material.color.setHex(VYCHOZI_BARVA);
    });
    vybraneKosti = [];
}

function zrusVyber(resetovatText = true) {
    zrusBarvuVyberu();
    aktivniPodcasti.clear();

    document.querySelectorAll('.subpart-btn.active').forEach((btn) => {
        btn.classList.remove('active');
    });

    if (resetovatText) {
        resetujDetailText();
    }
}

function zamerKameruNaObjekty(objekty) {
    const box = new THREE.Box3();
    objekty.forEach((obj) => {
        if (obj && obj.visible) {
            box.expandByObject(obj);
        }
    });

    if (!box.isEmpty()) {
        ciloveZamereni = box.getCenter(new THREE.Vector3());
    }
}

function vyberJednotlivouKost(kliknutaKost, zameritKameru = true, zvyraznitBarvou = true) {
    if (pouzeVybranePodcasti && aktivniPodcasti.size > 0) {
        // Při izolovaných podčástech zachováme izolaci a zvýrazníme jen konkrétní kliknutou kost
        zrusBarvuVyberu();
    } else {
        zrusVyber(false);
    }

    vybraneKosti.push(kliknutaKost);
    if (zvyraznitBarvou) {
        kliknutaKost.material.color.setHex(VYBRANA_BARVA);
    }

    const idKosti = kliknutaKost.name;
    const info = kostiData[idKosti];
    const kategorie = ziskejKategorii(idKosti);

    if (info) {
        elKategorie.textContent = kategorie;
        elNazev.textContent = info.nazev;
        elPopis.textContent = info.popis;
    } else {
        elKategorie.textContent = kategorie + " (" + idKosti + ")";
        elNazev.textContent = "Nepopsaná kost (" + idKosti + ")";
        elPopis.textContent =
            `Pro přidání popisku vlož do objektu kostiData v souboru script.js položku pod klíčem "${idKosti}".`;
    }

    elPlovouciKarta.classList.remove('hidden');

    if (zameritKameru) {
        zamerKameruNaObjekty([kliknutaKost]);
    }
}

function prepniIzolaciKosti(kost) {
    const nyni = performance.now();
    if (nyni - posledniPrepnutiIzolace < 250) return;
    posledniPrepnutiIzolace = nyni;
    ciloveZamereni = null;

    if (izolovanaKost) {
        // Návrat ze zobrazení jedné kosti zpět na předchozí pohled a její opětovné zvýraznění
        const navracenaKost = izolovanaKost;
        izolovanaKost = null;
        aplikujFiltry(!predchoziPohled);

        if (navracenaKost.visible) {
            vyberJednotlivouKost(navracenaKost, false, true);
        }

        if (predchoziPohled) {
            camera.position.copy(predchoziPohled.pozice);
            controls.target.copy(predchoziPohled.cil);
            controls.update();
            predchoziPohled = null;
        }
        return;
    }

    if (!kost) return;

    // Uložíme aktuální pohled kamery a zobrazíme pouze vybranou kost v původní barvě
    predchoziPohled = {
        pozice: camera.position.clone(),
        cil: controls.target.clone()
    };
    izolovanaKost = kost;
    vyberJednotlivouKost(kost, false, false);
    aplikujFiltry(true);
}

function aktualizujZvyrazneniPodcasti() {
    zrusBarvuVyberu();

    if (aktivniPodcasti.size === 0) {
        resetujDetailText();
        return;
    }

    const povoleneId = new Set();
    const kategorieVyberu = new Set();
    const polozky = Array.from(aktivniPodcasti.values());

    polozky.forEach(({ kategorie, podcast }) => {
        kategorieVyberu.add(kategorie);
        podcast.kosti.forEach((id) => povoleneId.add(id));
    });

    viditelneMeshe.forEach((mesh) => {
        if (povoleneId.has(mesh.name)) {
            mesh.material.color.setHex(VYBRANA_BARVA);
            vybraneKosti.push(mesh);
        }
    });

    if (polozky.length === 1) {
        const { kategorie, podcast } = polozky[0];
        elKategorie.textContent = kategorie;
        elNazev.textContent = podcast.nazev;
        elPopis.textContent = podcast.popis;
    } else {
        elKategorie.textContent = Array.from(kategorieVyberu).join(', ');
        elNazev.textContent = `Vybrané podčásti (${polozky.length})`;
        elPopis.textContent = polozky.map(({ podcast }) => podcast.tlacitko).join(', ') + '.';
    }

    elPlovouciKarta.classList.remove('hidden');

    if (!pouzeVybranePodcasti && vybraneKosti.length > 0) {
        zamerKameruNaObjekty(vybraneKosti);
    }
}

function prepniPodcast(kategorie, podcast) {
    izolovanaKost = null;
    predchoziPohled = null;

    if (aktivniPodcasti.has(podcast.id)) {
        aktivniPodcasti.delete(podcast.id);
    } else {
        aktivniPodcasti.set(podcast.id, { kategorie, podcast });
    }

    aplikujFiltry(pouzeVybranePodcasti);
    aktualizujZvyrazneniPodcasti();
}

function vykresliPodcasti() {
    elPodcastiKontejner.innerHTML = "";

    if (aktivniFiltry.size === 0) {
        elPodcastiSekce.classList.add('hidden');
        return;
    }

    const zobrazitNadpisySkupin = aktivniFiltry.size > 1;
    let pridanoNeco = false;

    aktivniFiltry.forEach((kategorie) => {
        const seznamPodcasti = podcastiCastiTela[kategorie];
        if (!seznamPodcasti || seznamPodcasti.length === 0) return;

        pridanoNeco = true;
        const skupinaDiv = document.createElement('div');
        skupinaDiv.className = 'subpart-group';

        if (zobrazitNadpisySkupin) {
            const nadpis = document.createElement('div');
            nadpis.className = 'subpart-group-title';
            nadpis.textContent = kategorie;
            skupinaDiv.appendChild(nadpis);
        }

        const tlacitkaDiv = document.createElement('div');
        tlacitkaDiv.className = 'subpart-buttons';

        seznamPodcasti.forEach((podcast) => {
            const btn = document.createElement('button');
            btn.className = 'subpart-btn';
            btn.textContent = podcast.tlacitko;

            if (aktivniPodcasti.has(podcast.id)) {
                btn.classList.add('active');
            }

            btn.addEventListener('click', () => {
                prepniPodcast(kategorie, podcast);
            });

            tlacitkaDiv.appendChild(btn);
        });

        skupinaDiv.appendChild(tlacitkaDiv);
        elPodcastiKontejner.appendChild(skupinaDiv);
    });

    if (pridanoNeco) {
        elPodcastiSekce.classList.remove('hidden');
    } else {
        elPodcastiSekce.classList.add('hidden');
    }
}

// 4. NAČTENÍ MODELU kostra.glb
const loader = new GLTFLoader();
loader.load('kostra.glb', (gltf) => {
    nactenyModel = gltf.scene;
    vsechnyMeshe = [];

    nactenyModel.traverse((child) => {
        if (child.isMesh) {
            child.material = new THREE.MeshStandardMaterial({
                color: VYCHOZI_BARVA,
                roughness: 0.55,
                metalness: 0.05
            });
            vsechnyMeshe.push(child);
        }
    });

    scene.add(nactenyModel);
    aplikujFiltry(aktivniFiltry.size > 0);
});

// 5. VÍCENÁSOBNÉ FILTROVÁNÍ ČÁSTÍ TĚLA, IZOLACE PODČÁSTÍ A VYCENTROVÁNÍ KAMERY
function aplikujFiltry(vycentrovatKameru = true) {
    let odebranaPodcast = false;
    for (const [id, data] of aktivniPodcasti.entries()) {
        if (!aktivniFiltry.has(data.kategorie)) {
            aktivniPodcasti.delete(id);
            odebranaPodcast = true;
        }
    }

    vykresliPodcasti();

    if (!nactenyModel) return;

    const box = new THREE.Box3();
    viditelneMeshe = [];

    if (izolovanaKost) {
        vsechnyMeshe.forEach((mesh) => {
            mesh.visible = (mesh === izolovanaKost);
            if (mesh.visible) {
                viditelneMeshe.push(mesh);
                box.expandByObject(mesh);
            }
        });
    } else {
        const zobrazitVse = aktivniFiltry.size === 0;
        const izolovat = !zobrazitVse && pouzeVybranePodcasti && aktivniPodcasti.size > 0;

        const povoleneKosti = new Set();
        if (izolovat) {
            aktivniPodcasti.forEach(({ podcast }) => {
                podcast.kosti.forEach((id) => povoleneKosti.add(id));
            });
        } else if (!zobrazitVse) {
            aktivniFiltry.forEach((kategorie) => {
                const seznam = skupinyCastiTela[kategorie] || [];
                seznam.forEach((id) => povoleneKosti.add(id));
            });
        }

        vsechnyMeshe.forEach((mesh) => {
            mesh.visible = zobrazitVse ? true : povoleneKosti.has(mesh.name);
            if (mesh.visible) {
                viditelneMeshe.push(mesh);
                box.expandByObject(mesh);
            }
        });
    }

    if (odebranaPodcast) {
        aktualizujZvyrazneniPodcasti();
    } else if (vybraneKosti.length > 0 && vybraneKosti.every((k) => !k.visible)) {
        zrusBarvuVyberu();
        resetujDetailText();
    }

    if (vycentrovatKameru && !box.isEmpty()) {
        ciloveZamereni = null;
        const stred = box.getCenter(new THREE.Vector3());
        const velikost = box.getSize(new THREE.Vector3());
        const maxRozmer = Math.max(velikost.x, velikost.y, velikost.z);

        controls.target.copy(stred);
        if (izolovanaKost) {
            const vzdalenost = Math.max(maxRozmer * 2.2, 10);
            camera.position.set(stred.x, stred.y, stred.z + vzdalenost);
        } else {
            camera.position.set(stred.x, stred.y, stred.z + maxRozmer * 1.4 + 15);
        }
        controls.update();
    }
}

// Napojení kliknutí na filtrační tlačítka (podpora více záložek najednou)
const tlacitkaFiltru = document.querySelectorAll('.filter-btn');
const tlacitkoVse = document.querySelector('.filter-btn[data-filter="Vše"]');

tlacitkaFiltru.forEach((btn) => {
    btn.addEventListener('click', () => {
        izolovanaKost = null;
        predchoziPohled = null;

        const kategorie = btn.getAttribute('data-filter');

        if (kategorie === "Vše") {
            aktivniFiltry.clear();
            tlacitkaFiltru.forEach((b) => b.classList.remove('active'));
            tlacitkoVse.classList.add('active');
        } else {
            if (aktivniFiltry.has(kategorie)) {
                aktivniFiltry.delete(kategorie);
                btn.classList.remove('active');
            } else {
                aktivniFiltry.add(kategorie);
                btn.classList.add('active');
            }

            if (aktivniFiltry.size === 0) {
                tlacitkoVse.classList.add('active');
            } else {
                tlacitkoVse.classList.remove('active');
            }
        }

        aplikujFiltry(true);
    });
});

// Přepínač ON/OFF pro zobrazení pouze vybraných podčástí
elPrepinacIzolace.addEventListener('change', () => {
    izolovanaKost = null;
    predchoziPohled = null;
    pouzeVybranePodcasti = elPrepinacIzolace.checked;
    if (aktivniPodcasti.size > 0) {
        aplikujFiltry(true);
    }
});

// Zavření plovoucího okénka s popisem
elZavritKartu.addEventListener('click', () => {
    if (izolovanaKost) {
        elPlovouciKarta.classList.add('hidden');
    } else {
        const bylaIzolovanaPodcast = pouzeVybranePodcasti && aktivniPodcasti.size > 0;
        zrusVyber(true);
        if (bylaIzolovanaPodcast) {
            aplikujFiltry(false);
        }
    }
});

// Tlačítko pro restart pohledu
const tlacitkoReset = document.getElementById('reset-view-btn');

tlacitkoReset.addEventListener('click', () => {
    ciloveZamereni = null;
    if (izolovanaKost || aktivniFiltry.size > 0) {
        aplikujFiltry(true);
    } else {
        camera.position.copy(VYCHOZI_POZICE_KAMERY);
        controls.target.copy(VYCHOZI_CIL_KAMERY);
        controls.update();
    }
});

// 6. ROZLIŠENÍ KOSTI PŘI KLIKNUTÍ A IZOLACE PŘI DVOJKLIKU (Raycaster)
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let startX = 0;
let startY = 0;

let posledniZasah = { kost: null, x: 0, y: 0, cas: 0 };
let posledniDotykCas = 0;
let posledniDotykX = 0;
let posledniDotykY = 0;
let posledniDotykKost = null;
let casovacOdznaceni = null;

function zrusCasovacOdznaceni() {
    if (casovacOdznaceni) {
        clearTimeout(casovacOdznaceni);
        casovacOdznaceni = null;
    }
}

function odznacJednotlivouKost(kost) {
    casovacOdznaceni = null;
    if (izolovanaKost || vybraneKosti.length !== 1 || vybraneKosti[0] !== kost) return;

    ciloveZamereni = null;
    if (pouzeVybranePodcasti && aktivniPodcasti.size > 0) {
        zrusBarvuVyberu();
        resetujDetailText();
    } else {
        zrusVyber(true);
    }
}

function najdiKostPodKurzorem(clientX, clientY) {
    if (viditelneMeshe.length === 0) return null;

    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const zasahy = raycaster.intersectObjects(viditelneMeshe, false);
    return zasahy.length > 0 ? zasahy[0].object : null;
}

renderer.domElement.addEventListener('pointerdown', (e) => {
    // Při ručním posunu (pravé tlačítko nebo Shift/Ctrl) přerušíme plynulé zaměřování
    if (e.pointerType === 'mouse' && (e.button !== 0 || e.shiftKey || e.ctrlKey)) {
        ciloveZamereni = null;
        return;
    }
    startX = e.clientX;
    startY = e.clientY;
});

renderer.domElement.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
        posledniDotykCas = 0;
        posledniDotykKost = null;
        return;
    }

    const kliknutaKost = najdiKostPodKurzorem(e.clientX, e.clientY);
    posledniZasah = {
        kost: kliknutaKost,
        x: e.clientX,
        y: e.clientY,
        cas: performance.now()
    };

    // Dvojité klepnutí na dotykových displejích
    if (e.pointerType === 'touch') {
        const jeDvojklepnuti =
            (e.timeStamp - posledniDotykCas) <= 450 &&
            Math.hypot(e.clientX - posledniDotykX, e.clientY - posledniDotykY) <= 30;

        if (jeDvojklepnuti && (izolovanaKost || (kliknutaKost && kliknutaKost === posledniDotykKost))) {
            zrusCasovacOdznaceni();
            posledniDotykCas = 0;
            posledniDotykKost = null;
            prepniIzolaciKosti(kliknutaKost);
            return;
        }

        posledniDotykCas = e.timeStamp;
        posledniDotykX = e.clientX;
        posledniDotykY = e.clientY;
        posledniDotykKost = kliknutaKost;
    }

    if (kliknutaKost) {
        const jeJizVybrana =
            !izolovanaKost &&
            vybraneKosti.length === 1 &&
            vybraneKosti[0] === kliknutaKost;

        if (jeJizVybrana) {
            zrusCasovacOdznaceni();
            casovacOdznaceni = setTimeout(() => odznacJednotlivouKost(kliknutaKost), 260);
        } else {
            zrusCasovacOdznaceni();
            vyberJednotlivouKost(kliknutaKost, !izolovanaKost, !izolovanaKost);
        }
    }
});

// Nativní dvojklik myší / na touchpadu
renderer.domElement.addEventListener('dblclick', (e) => {
    e.preventDefault();
    zrusCasovacOdznaceni();

    // Pokud už je kost izolovaná, stačí dvojkliknout kamkoli pro návrat zpět
    if (izolovanaKost) {
        prepniIzolaciKosti(null);
        return;
    }

    const cerstvyZasah =
        (performance.now() - posledniZasah.cas) < 200 &&
        Math.hypot(e.clientX - posledniZasah.x, e.clientY - posledniZasah.y) <= 10;

    const kliknutaKost = cerstvyZasah
        ? posledniZasah.kost
        : najdiKostPodKurzorem(e.clientX, e.clientY);

    if (kliknutaKost) {
        prepniIzolaciKosti(kliknutaKost);
    }
});

// 7. OVLÁDÁNÍ MOBILNÍHO MENU, PŘIZPŮSOBENÍ OKNA A VYKRESLOVACÍ SMYČKA
const elInfoPanel = document.getElementById('info-panel');
const elToggleMenuBtn = document.getElementById('toggle-menu-btn');
const elCloseMenuBtn = document.getElementById('close-menu-btn');
const elMenuBackdrop = document.getElementById('menu-backdrop');

function nastavMobilniMenu(otevrit) {
    if (!elInfoPanel || !elToggleMenuBtn || !elMenuBackdrop) return;
    elInfoPanel.classList.toggle('open', otevrit);
    elMenuBackdrop.classList.toggle('open', otevrit);
    elToggleMenuBtn.setAttribute('aria-expanded', String(otevrit));
    elToggleMenuBtn.innerHTML = otevrit ? '&times; Skrýt' : '&#9776; Menu';
}

if (elToggleMenuBtn) {
    elToggleMenuBtn.addEventListener('click', () => {
        nastavMobilniMenu(!elInfoPanel.classList.contains('open'));
    });
}

if (elCloseMenuBtn) {
    elCloseMenuBtn.addEventListener('click', () => nastavMobilniMenu(false));
}

if (elMenuBackdrop) {
    elMenuBackdrop.addEventListener('click', () => nastavMobilniMenu(false));
}

function aktualizujVelikostCanvasu() {
    const sirka = container.clientWidth;
    const vyska = container.clientHeight;
    if (sirka === 0 || vyska === 0) return;

    camera.aspect = sirka / vyska;
    camera.updateProjectionMatrix();
    renderer.setSize(sirka, vyska);
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 850) {
        nastavMobilniMenu(false);
    }
    aktualizujVelikostCanvasu();
});

if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(aktualizujVelikostCanvasu).observe(container);
}

function animate() {
    requestAnimationFrame(animate);

    if (ciloveZamereni) {
        pomocnyPosun.subVectors(ciloveZamereni, controls.target);

        if (pomocnyPosun.lengthSq() < 0.01) {
            controls.target.add(pomocnyPosun);
            camera.position.add(pomocnyPosun);
            ciloveZamereni = null;
        } else {
            pomocnyPosun.multiplyScalar(0.15);
            controls.target.add(pomocnyPosun);
            camera.position.add(pomocnyPosun);
        }
    }

    controls.update();
    renderer.render(scene, camera);
}
animate();