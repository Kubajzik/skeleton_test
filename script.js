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
    // Lebka
    "FMA52734": { nazev: "Kost čelní (Os frontale)", popis: "Tvoří podklad čela a horní stěnu očnic." },
    "FMA52788": { nazev: "Kost temenní pravá (Os parietale)", popis: "Párová kost tvořící vrchol a boky mozkovny." },
    "FMA52789": { nazev: "Kost temenní levá (Os parietale)", popis: "Párová kost tvořící vrchol a boky mozkovny." },
    "FMA52735": { nazev: "Kost týlní (Os occipitale)", popis: "Je uložena vzadu v lebce. V této kosti je nápadný velký týlní otvor, kterým vstupuje mícha do mozku. Po stranách týlního otvoru jsou dva kloubní hrboly, které slouží pro psojení s prvním krčním obratlem - atlasem/nosičem." },
    "FMA52738": { nazev: "Kost spánková pravá (Os temporale)", popis: "Obsahuje sluchové a rovnovážné ústrojí." },
    "FMA52739": { nazev: "Kost spánková levá (Os temporale)", popis: "Obsahuje sluchové a rovnovážné ústrojí." },
    "FMA53649": { nazev: "Horní čelist pravá (Maxilla)", popis: "Párová kost tvořící střední část obličeje a horní zubní oblouk." },
    "FMA53650": { nazev: "Horní čelist levá (Maxilla)", popis: "Párová kost tvořící střední část obličeje a horní zubní oblouk." },
    "FMA52748": { nazev: "Dolní čelist (Mandibula)", popis: "Jediná kloubně pohyblivá kost lebky." },

    // Trup a pánev
    "FMA7486":  { nazev: "Rukojeť hrudní kosti (Manubrium sterni)", popis: "Horní a rozšířená část hrudní kosti, ke které se připojují klíční kosti." },
    "FMA7487":  { nazev: "Tělo hrudní kosti (Corpus sterni)", popis: "Střední a nejdelší část hrudní kosti, na kterou se upínají žebra." },
    "FMA7488":  { nazev: "Mečovitý výběžek (Processus xiphoideus)", popis: "Krátký dolní konec hrudní kosti, obvykle ve tvaru hrotu." },
    "FMA16202": { nazev: "Kost křížová (Os sacrum)", popis: "Vzniká srůstem pěti křížových obratlů a tvoří zadní část pánve." },
    "FMA16586": { nazev: "Kost pánevní pravá (Os coxae)", popis: "Srostlá z kosti kyčelní, sedací a stydké." },
    "FMA16587": { nazev: "Kost pánevní levá (Os coxae)", popis: "Srostlá z kosti kyčelní, sedací a stydké." },

    // Horní končetina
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

    // Dolní končetina
    "FMA24474": { nazev: "Kost stehenní pravá (Femur)", popis: "Nejdelší a nejsilnější kost v lidském těle." },
    "FMA24475": { nazev: "Kost stehenní levá (Femur)", popis: "Nejdelší a nejsilnější kost v lidském těle." },
    "FMA24486": { nazev: "Čéška pravá (Patella)", popis: "Sezamská kost chránící kolenní kloub." },
    "FMA24487": { nazev: "Čéška levá (Patella)", popis: "Sezamská kost chránící kolenní kloub." },
    "FMA24477": { nazev: "Kost holenní pravá (Tibia)", popis: "Hlavní nosná kost bérce na vnitřní straně." },
    "FMA24478": { nazev: "Kost holenní levá (Tibia)", popis: "Hlavní nosná kost bérce na vnitřní straně." },
    "FMA24480": { nazev: "Kost lýtková pravá (Fibula)", popis: "Tenčí kost bérce na vnější straně." },
    "FMA24481": { nazev: "Kost lýtková levá (Fibula)", popis: "Tenčí kost bérce na vnější straně." },

    // Páteř
    "FMA12519": { nazev: "Nosič (atlas)", popis: "První krční obratel, který má odlišný tvar od ostatních obratlů. Nemá tělo, ale dva obratlové oblouky, mezi nimiž je velký obratlový otvor. Spojuje se s týlní kostí lebky." },
    "FMA12520": { nazev: "Čepovec (axis)", popis: "Druhý krční obratel, který má odlišný tvar od ostatních obratlů, podobně jako nošič. Má krátké tělo, ze kterého vystupuje výběžek zvaný zub čepovce. Atlas se okolo tohot výběžku otáčí. Spojení kosti týlní, nosiče a čepovce umožňuje kývavé a otáčivé pohyby hlavy." }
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
        // Návrat ze zobrazení jedné kosti zpět na předchozí pohled
        izolovanaKost = null;
        aplikujFiltry(!predchoziPohled);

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
        vyberJednotlivouKost(kliknutaKost, !izolovanaKost, !izolovanaKost);
    }
});

// Nativní dvojklik myší / na touchpadu
renderer.domElement.addEventListener('dblclick', (e) => {
    e.preventDefault();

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

// 7. PŘIZPŮSOBENÍ OKNA A VYKRESLOVACÍ SMYČKA
window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});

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