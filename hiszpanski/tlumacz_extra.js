// Dodatkowe 40 zdań PL → ES z rozborem krok po kroku (x01–x40).
// Ładowany po baza.js i po tlumacz_kroki.js (tlumacz_kroki.js nadpisuje window.KROKI).
(function () {
  "use strict";
  const P = window.PYTANIA = window.PYTANIA || [];
  const K = window.KROKI = window.KROKI || {};

  const T = (id, pl, es, odp, wyj, gus) => ({
    id,
    zestaw: "tlumacz",
    pod: gus ? "gustar" : "inne",
    typ: "tlum",
    pl,
    es,
    odp,
    wyj: wyj || ""
  });

  P.push(
    // ===== POZIOM 1 (14 zdań: 8 gustar, 6 inne) =====
    T("x01", "Pablo lubi pływanie.", "A Pablo le gusta la natación.",
      ["a pablo le gusta la natación", "la natación le gusta a pablo"],
      "Osoba przed czasownikiem typu gustar stoi z <b>a</b>: <b>A Pablo le…</b>. Pływanie jako dyscyplina = <b>la natación</b> → <b>gusta</b>.", true),
    T("x02", "Czy smakuje Panu zupa?", "¿A usted le gusta la sopa?",
      ["[a usted |]le gusta la sopa"],
      "Forma grzecznościowa <b>usted</b> ma zaimek <b>le</b> (nie te). Zupa = <b>la sopa</b> → <b>gusta</b>.", true),
    T("x03", "Moim rodzicom przeszkadza hałas.", "A mis padres les molesta el ruido.",
      ["a mis padres les molesta el ruido", "el ruido les molesta a mis padres"],
      "Liczba mnoga osób (<b>mis padres</b>) daje <b>les</b> i przyimek <b>a</b>. Hałas jest jeden (<b>el ruido</b>) → <b>molesta</b>.", true),
    T("x04", "Bolą mnie oczy.", "Me duelen los ojos.",
      ["[a mí |]me duelen los ojos"],
      "<b>Los ojos</b> to liczba mnoga, więc <b>duelen</b> (o→ue). Przy częściach ciała używasz rodzajnika, nie <i>mis</i>.", true),
    T("x05", "Boimy się pająków.", "Nos dan miedo las arañas.",
      ["[a nosotros |]nos dan miedo las arañas"],
      "Bać się = <b>dar miedo</b> (budzić strach). Pająki są w l. mnogiej (<b>las arañas</b>), więc <b>dan</b>.", true),
    T("x06", "Nudzi mnie golf.", "Me aburre el golf.",
      ["[a mí |]me aburre el golf"],
      "Nudzić = <b>aburrir</b>, konstrukcja jak gustar. Sport jako podmiot dostaje rodzajnik: <b>el golf</b>.", true),
    T("x07", "Nie lubisz swojego trenera?", "¿Te cae mal tu entrenador?",
      ["[a ti |]te cae mal tu entrenador", "tu entrenador te cae mal"],
      "Nie lubić kogoś (antypatia) = <b>caer mal</b>. Jeden trener (<b>tu entrenador</b>) → <b>cae</b>.", true),
    T("x08", "Moja mama uwielbia truskawki.", "A mi madre le encantan las fresas.",
      ["a mi madre le encantan las fresas"],
      "Osoba nazwana rzeczownikiem wymaga <b>a</b> i zaimka: <b>A mi madre le…</b>. Truskawki w l. mnogiej → <b>encantan</b> (bez mucho).", true),

    T("x09", "Wolę herbatę z cytryną.", "Prefiero el té con limón.",
      ["[yo |]prefiero [el |un |]té con limón"],
      "<b>Preferir</b> to zwykły czasownik (e→ie: <b>prefiero</b>), bez me. Herbata = <b>el té</b> z akcentem."),
    T("x10", "Noszę pierścionek na palcu.", "Llevo el anillo en el dedo.",
      ["[yo |]llevo [el |un |]anillo en [el|un] dedo"],
      "Nosić na sobie = <b>llevar</b>. Palec = <b>el dedo</b> (rodzaj męski). Miejsce na ciele wprowadza <b>en</b>."),
    T("x11", "Zawsze kładę się spać o jedenastej.", "Siempre me acuesto a las once.",
      ["siempre me acuesto a las once", "me acuesto siempre a las once", "me acuesto a las once siempre"],
      "<b>Acostarse</b> jest zwrotny i zmienia o→ue: <b>me acuesto</b>. Godzina z przyimkiem <b>a</b>: <b>a las once</b>."),
    T("x12", "Chcę grać w koszykówkę.", "Quiero jugar al baloncesto.",
      ["[yo |]quiero jugar al baloncesto"],
      "<b>Querer</b> zmienia e→ie: <b>quiero</b>. Po <i>jugar</i> przed sportem męskim dajesz <b>al</b> (a + el)."),
    T("x13", "Noszę okulary na nosie.", "Llevo las gafas en la nariz.",
      ["[yo |]llevo [las |unas |]gafas en la nariz"],
      "Okulary po hiszpańsku to zawsze liczba mnoga: <b>las gafas</b>. Nos = <b>la nariz</b> (rodzaj żeński)."),
    T("x14", "Nigdy nie piję mleka.", "Nunca tomo leche.",
      ["[yo |]nunca [tomo|bebo] leche", "[yo |]no [tomo|bebo] nunca leche", "[yo |]no [tomo|bebo] leche nunca"],
      "<b>Nunca</b> przed czasownikiem nie potrzebuje <i>no</i>. Mleko w ogóle (jak napój) stoi bez rodzajnika."),

    // ===== POZIOM 2 (16 zdań: 9 gustar, 7 inne) =====
    T("x15", "— Nie lubię szpinaku. — A ja lubię.", "— No me gustan las espinacas. — A mí sí.",
      ["[a mí |]no me gustan las espinacas a mí sí"],
      "<b>Las espinacas</b> są w l. mnogiej → <b>gustan</b>. Gdy nie zgadzasz się z przeczeniem przy gustar, mówisz <b>A mí sí</b> (nie <i>Yo sí</i>).", true),
    T("x16", "— Interesuje mnie tenis. — A mnie nie.", "— Me interesa el tenis. — A mí no.",
      ["[a mí |]me interesa el tenis a mí no"],
      "Przy czasownikach jak gustar odpowiedź zaczyna się od <b>A mí</b> (z akcentem). Zaprzeczenie twierdzeniu to <b>A mí no</b>.", true),
    T("x17", "Uwielbiam lody, a ty?", "Me encanta el helado, ¿y a ti?",
      ["[a mí |]me encanta el helado y a ti", "[a mí |]me encantan los helados y a ti"],
      "Po czasowniku typu gustar pytasz „a ty?” przez <b>¿y a ti?</b> (bez <i>tú</i> i bez akcentu nad <i>ti</i>).", true),
    T("x18", "Lucíi truskawki wydają się drogie.", "A Lucía le parecen caras las fresas.",
      ["a lucía le parecen caras las fresas", "a lucía las fresas le parecen caras", "las fresas le parecen caras a lucía"],
      "<b>Parecer</b> działa jak gustar: <b>A Lucía le…</b>. Truskawki (<b>las fresas</b>) są żeńskie i mnogie → <b>parecen caras</b>.", true),
    T("x19", "Moi przyjaciele lubią mojego trenera.", "A mis amigos les cae bien mi entrenador.",
      ["a mis amigos les cae bien mi entrenador", "mi entrenador les cae bien a mis amigos"],
      "To przyjaciele lubią trenera → <b>A mis amigos les…</b>. Podmiotem jest jeden trener (<b>mi entrenador</b>), więc <b>cae bien</b>.", true),
    T("x20", "Ana i ja mamy ochotę na ciasto.", "A Ana y a mí nos apetece una tarta.",
      ["a ana y a mí nos apetece [una|la] tarta", "a ana y a mí nos apetece [un|el] pastel", "ana y yo tenemos ganas de [comer |][una |]tarta", "ana y yo tenemos ganas de [comer |][un |]pastel"],
      "Ktoś i ja to „my” → <b>nos</b>. Przed każdą osobą stawiasz <b>a</b>: <b>A Ana y a mí</b> (mí z akcentem).", true),
    T("x21", "Czy boli Panią kolano?", "¿A usted le duele la rodilla?",
      ["[a usted |]le duele la rodilla"],
      "Pani = <b>usted</b> → zaimek <b>le</b> (nie te). Kolano (<b>la rodilla</b>) jest jedno → <b>duele</b> (o→ue).", true),
    T("x22", "Moich dziadków martwią słodycze.", "A mis abuelos les preocupan los dulces.",
      ["a mis abuelos les preocupan los dulces", "los dulces les preocupan a mis abuelos"],
      "Osoba mnoga (<b>mis abuelos</b>) → <b>A mis abuelos les…</b>. Słodycze (<b>los dulces</b>) są w l. mnogiej → <b>preocupan</b>.", true),
    T("x23", "Carlosowi wszystko jedno, czy jeść mięso, czy rybę.", "A Carlos le da igual comer carne o pescado.",
      ["a carlos le da igual comer carne o pescado", "a carlos le da igual comer pescado o carne"],
      "Przy <b>dar igual</b> osoba stoi z <b>a</b> i zaimkiem: <b>A Carlos le…</b>. Bezokolicznik <b>comer</b> zawsze daje liczbę pojedynczą: <b>da</b>.", true),

    T("x24", "Raz w tygodniu jeżdżę konno.", "Una vez a la semana monto a caballo.",
      ["una vez [a la|por] semana monto a caballo", "monto a caballo una vez [a la|por] semana"],
      "Jeździć konno = <b>montar a caballo</b> (z przyimkiem <b>a</b>, inaczej niż <i>en bici</i>). Raz w tygodniu = <b>una vez a la semana</b>."),
    T("x25", "Moja siostra zwykle je obiad o drugiej.", "Mi hermana suele almorzar a las dos.",
      ["mi hermana suele [almorzar|comer] a las dos", "mi hermana [normalmente|generalmente] [almuerza|come] a las dos", "[normalmente|generalmente] mi hermana [almuerza|come] a las dos", "mi hermana [almuerza|come] a las dos [normalmente|generalmente]"],
      "<b>Soler</b> (o→ue) w 3. osobie to <b>suele</b> + bezokolicznik. Druga godzina to liczba mnoga: <b>a las dos</b>."),
    T("x26", "Dziś nie mogę iść na siłownię.", "Hoy no puedo ir al gimnasio.",
      ["hoy no puedo ir al gimnasio", "no puedo ir al gimnasio hoy"],
      "<b>Poder</b> zmienia o→ue: <b>puedo</b>. Ruch dokądś to <b>ir a</b>, a + el = <b>al gimnasio</b>."),
    T("x27", "Zimą nosimy rękawiczki na dłoniach.", "En invierno llevamos guantes en las manos.",
      ["en invierno llevamos [los |unos |]guantes en las manos", "llevamos [los |unos |]guantes en las manos en invierno"],
      "<b>La mano</b> jest rodzaju żeńskiego mimo końcówki -o → <b>las manos</b>. Zimą = <b>en invierno</b>."),
    T("x28", "Zawsze zamawiam zupę i sałatkę.", "Siempre pido sopa y ensalada.",
      ["siempre pido [una |]sopa y [una |]ensalada", "pido siempre [una |]sopa y [una |]ensalada"],
      "<b>Pedir</b> zmienia e→i: <b>pido</b> (nie <i>pedo</i>). Gdy zamawiasz ogólnie bez konkretnej porcji, możesz pominąć rodzajnik."),
    T("x29", "Trenuję lekkoatletykę dwa razy w miesiącu.", "Hago atletismo dos veces al mes.",
      ["[hago|practico] [el |]atletismo dos veces al mes", "dos veces al mes [hago|practico] [el |]atletismo"],
      "Lekkoatletyka to nie gra, więc <b>hacer</b> albo <b>practicar</b> (bez al). W miesiącu = <b>al mes</b> (a + el mes)."),
    T("x30", "W poniedziałki budzę się o siódmej.", "Los lunes me despierto a las siete.",
      ["los lunes me despierto a las siete", "me despierto a las siete los lunes"],
      "<b>Despertarse</b> jest zwrotny i zmienia e→ie: <b>me despierto</b>. W poniedziałki (zwyczaj) = <b>los lunes</b>."),

    // ===== POZIOM 3 (10 zdań: 5 gustar, 5 inne) =====
    T("x31", "Ja lubię arbuza, ale ty lubisz melona.", "A mí me gusta la sandía, pero a ti te gusta el melón.",
      ["a mí me gusta la sandía pero a ti te gusta el melón"],
      "W kontraście „ja…, ale ty…” przed gustar dodajesz <b>A mí</b> i <b>a ti</b>. <i>Mí</i> ma akcent, <i>ti</i> nigdy nie ma akcentu.", true),
    T("x32", "Mnie smakuje ryba, ale mojemu bratu nie smakuje.", "A mí me gusta el pescado, pero a mi hermano no le gusta.",
      ["a mí me gusta el pescado pero a mi hermano no le gusta"],
      "Ryba na talerzu = <b>el pescado</b> (nie <i>el pez</i>). W drugiej części jest przeczenie: <b>no</b> stoi przed <b>le</b>.", true),
    T("x33", "— Mojej siostrze bardzo smakują mandarynki. — Mnie też.", "— A mi hermana le gustan mucho las mandarinas. — A mí también.",
      ["a mi hermana [le gustan mucho las mandarinas|le gustan las mandarinas mucho|las mandarinas le gustan mucho] a mí también"],
      "<b>Mucho</b> stoi zaraz za czasownikiem (<b>gustan mucho</b>). Zgoda z twierdzeniem przy gustar = <b>A mí también</b>.", true),
    T("x34", "Często bolą mnie nogi, bo dużo biegam.", "A menudo me duelen las piernas porque corro mucho.",
      ["[a menudo|con frecuencia|muchas veces] [a mí |]me duelen las piernas porque corro mucho", "[a mí |]me duelen las piernas [a menudo|con frecuencia|muchas veces] porque corro mucho", "[a mí |]me duelen [a menudo|con frecuencia|muchas veces] las piernas porque corro mucho"],
      "<b>Las piernas</b> (l. mnoga) → <b>duelen</b>. „Dużo” przy czasowniku to nieodmienne <b>mucho</b> (nie <i>muy</i>).", true),
    T("x35", "Mojej siostrze nie smakuje brokuł, ale bardzo lubi marchewki.", "A mi hermana no le gusta el brócoli, pero le gustan mucho las zanahorias.",
      ["a mi hermana no le gusta el brócoli pero [le gustan mucho las zanahorias|le gustan las zanahorias mucho|las zanahorias le gustan mucho]"],
      "Po hiszpańsku <b>el brócoli</b> jest w liczbie pojedynczej → <b>gusta</b>. Po <b>pero</b> znów stawiasz zaimek <b>le</b> przed <b>gustan</b>.", true),

    T("x36", "Mój kolega gra w padla w każdy wtorek, a w czwartki pływa na basenie.", "Mi amigo juega al pádel los martes y los jueves nada en la piscina.",
      ["mi [amigo|compañero] juega al pádel [los martes|cada martes|todos los martes] y [los jueves|cada jueves|todos los jueves] nada en la piscina", "[los martes|cada martes|todos los martes] mi [amigo|compañero] juega al pádel y [los jueves|cada jueves|todos los jueves] nada en la piscina", "mi [amigo|compañero] juega al pádel [los martes|cada martes|todos los martes] y nada en la piscina [los jueves|cada jueves|todos los jueves]"],
      "<b>Jugar</b> (u→ue) → <b>juega al pádel</b>. Do pływania nie trzeba jugar: wystarczy czasownik <b>nadar</b> → <b>nada</b>. Miejsce bez ruchu = <b>en la piscina</b>."),
    T("x37", "— Zawsze jem owoce na śniadanie. — Ja też.", "— Siempre desayuno fruta. — Yo también.",
      ["siempre [desayuno|como|tomo] fruta yo también", "[desayuno|como|tomo] fruta siempre yo también", "siempre como fruta [en el|para el] desayuno yo también", "siempre como fruta para desayunar yo también"],
      "<b>Desayunar</b> to zwykły czasownik (nie jak gustar), więc zgoda to <b>Yo también</b> (nie <i>A mí también</i>). Owoce zbiorczo = <b>fruta</b>."),
    T("x38", "Chcę zjeść kanapkę z serem i szynką, bo jestem głodny.", "Quiero comer un bocadillo de queso y jamón porque tengo hambre.",
      ["[yo |]quiero [comer|tomar] un bocadillo de queso y [de |]jamón porque tengo hambre"],
      "Składnik kanapki wprowadza <b>de</b> (<i>bocadillo de queso</i>). Być głodnym po hiszpańsku to mieć głód: <b>tener hambre</b> → <b>tengo hambre</b> (nie <i>estoy</i>)."),
    T("x39", "Na głowie noszę czapkę z daszkiem, a na szyi szalik.", "Llevo una gorra en la cabeza y una bufanda en el cuello.",
      ["[yo |]llevo [una |la |]gorra en la cabeza y [una |la |]bufanda en el cuello", "en la cabeza llevo [una |la |]gorra y en el cuello [llevo |][una |la |]bufanda"],
      "Czapka z daszkiem = <b>la gorra</b> (zimowa bez daszka = <i>el gorro</i>). Szyja = <b>el cuello</b> (nie <i>la garganta</i>)."),
    T("x40", "Uprawiam sport trzy razy w tygodniu i jem dużo owoców, bo chcę schudnąć.", "Hago deporte tres veces a la semana y como mucha fruta porque quiero adelgazar.",
      ["[hago|practico] deporte tres veces [a la|por] semana y como mucha fruta porque quiero adelgazar", "tres veces [a la|por] semana [hago|practico] deporte y como mucha fruta porque quiero adelgazar"],
      "<b>Hacer deporte</b> bez rodzajnika. Owoce zbiorczo = <b>la fruta</b> (l. poj.) → <b>mucha fruta</b>. Po <b>quiero</b> (e→ie) stoi bezokolicznik <b>adelgazar</b>.")
  );

  Object.assign(K, {
    x01: {
      poziom: 1,
      wzor: "A Pablo + le + gusta + la natación",
      kroki: [
        { p: "Komu? „Pablo” przed gustar to…", o: ["A Pablo", "Pablo", "Para Pablo", "De Pablo"], w: "Osoba przed czasownikiem typu gustar wymaga przyimka a: A Pablo." },
        { p: "Zaimek dla Pablo (él) to…", o: ["le", "lo", "se", "les"], w: "On → le. Zaimek le zostaje nawet wtedy, gdy Pablo już padło na początku." },
        { p: "Co i w jakiej formie? „Lubi pływanie” to…", o: ["gusta la natación", "gustan la natación", "gusta natación", "gusto la natación"], w: "La natación to jedna rzecz i podmiot zdania → gusta z rodzajnikiem la." }
      ],
      kafle: ["gustan", "lo", "les"],
      luki: ["Pablo", "le", "gusta"]
    },

    x02: {
      poziom: 1,
      wzor: "¿A usted + le + gusta + la sopa?",
      kroki: [
        { p: "Komu? „Panu” (grzecznościowo) to…", o: ["A usted", "Usted", "A ti", "Para usted"], w: "Forma grzecznościowa l. pojedynczej to usted, a przed gustar stoi z a: a usted." },
        { p: "Zaimek dla usted to…", o: ["le", "te", "les", "se"], w: "Usted odmienia się jak 3. osoba l. pojedynczej → le. Te służy tylko do tú." },
        { p: "Jedna czy kilka? „Smakuje zupa” to…", o: ["gusta la sopa", "gustan la sopa", "gusta sopa", "gustas la sopa"], w: "La sopa to jedna rzecz → gusta, z rodzajnikiem la." }
      ],
      kafle: ["te", "gustan", "les"],
      luki: ["usted", "le", "gusta"]
    },

    x03: {
      poziom: 1,
      wzor: "A mis padres + les + molesta + el ruido",
      kroki: [
        { p: "Komu? „Moim rodzicom” z przyimkiem to…", o: ["A mis padres", "Mis padres", "A mi padres", "Para mis padres"], w: "Przed molestar osoba dostaje przyimek a. Padres jest w l. mnogiej, więc mis." },
        { p: "Zaimek dla liczby mnogiej osób (ellos) to…", o: ["les", "le", "los", "os"], w: "Oni → les. Rodziców jest dwoje, więc potrzebujesz liczby mnogiej zaimka." },
        { p: "Jedna czy kilka? Forma molestar przy „hałas”:", o: ["molesta el ruido", "molestan el ruido", "molesta ruido", "molestan los ruido"], w: "Końcówka zależy od hałasu, nie od rodziców. El ruido to jedna rzecz → molesta." }
      ],
      kafle: ["le", "molestan", "los"],
      luki: ["mis", "les", "molesta"]
    },

    x04: {
      poziom: 1,
      wzor: "Me + duelen + los ojos",
      kroki: [
        { p: "Komu? „Mnie” przy doler to…", o: ["me", "mi", "mí", "yo"], w: "Doler działa jak gustar: oczy bolą mnie, więc me." },
        { p: "Co? „Oczy” po hiszpańsku to…", o: ["los ojos", "las ojos", "mis ojos", "el ojo"], w: "Ojo jest rodzaju męskiego → los ojos. Przy częściach ciała po doler dajesz rodzajnik, nie mis." },
        { p: "Jedna czy kilka? Forma doler:", o: ["duelen", "duele", "dolen", "duelo"], w: "Doler zmienia o→ue. Los ojos to l. mnoga → duelen." }
      ],
      kafle: ["duele", "mis", "las"],
      luki: ["duelen", "ojos"]
    },

    x05: {
      poziom: 1,
      wzor: "Nos + dan miedo + las arañas",
      kroki: [
        { p: "Komu? „My” przy dar miedo to…", o: ["nos", "nosotros", "os", "me"], w: "My → nos. Dar miedo działa jak gustar: pająki budzą w nas strach." },
        { p: "Jedna czy kilka? Forma dar przed las arañas:", o: ["dan", "da", "damos", "danos"], w: "Pająki są w l. mnogiej, więc dar w 3. osobie l. mnogiej → dan." },
        { p: "Co? „Pająków” to…", o: ["las arañas", "de arañas", "arañas", "los arañas"], w: "La araña jest żeńska → las arañas. Polski dopełniacz nie dodaje de." }
      ],
      kafle: ["da", "damos", "de"],
      luki: ["nos", "dan", "arañas"]
    },

    x06: {
      poziom: 1,
      wzor: "Me + aburre + el golf",
      kroki: [
        { p: "Czasownik? „Nudzić” (jak gustar) to…", o: ["aburrir", "molestar", "importar", "preocupar"], w: "Nudzić = aburrir. Działa dokładnie tak samo jak gustar." },
        { p: "Komu i jaka forma? „Nudzi mnie” to…", o: ["me aburre", "yo aburro", "me aburro", "me aburren"], w: "Mnie → me. El golf to jedna rzecz → aburre." },
        { p: "Co? „Golf” z rodzajnikiem to…", o: ["el golf", "golf", "al golf", "la golf"], w: "Sport jako podmiot przy aburrir dostaje rodzajnik: el golf." }
      ],
      kafle: ["aburren", "al", "aburro"],
      luki: ["me", "aburre"]
    },

    x07: {
      poziom: 1,
      wzor: "¿Te + cae mal + tu entrenador?",
      kroki: [
        { p: "Czasownik? „Nie lubić kogoś” to…", o: ["caer mal", "no gustar", "caer bien", "dar igual"], w: "Antypatia do osoby = caer mal. Caer bien to lubić kogoś." },
        { p: "Komu? „Ty” przy caer mal to…", o: ["te", "tú", "ti", "le"], w: "Ty → te. Tú to podmiot, a tutaj podmiotem jest trener." },
        { p: "Jedna osoba czy kilka? Forma caer:", o: ["cae", "caen", "caes", "caigo"], w: "Podmiotem jest tu entrenador, jedna osoba → cae." }
      ],
      kafle: ["caen", "caes", "gusta"],
      luki: ["te", "cae", "mal"]
    },

    x08: {
      poziom: 1,
      wzor: "A mi madre + le + encantan + las fresas",
      kroki: [
        { p: "Komu? „Moja mama” na początku to…", o: ["A mi madre", "Mi madre", "A mí madre", "Para mi madre"], w: "Przy encantar osoba stoi z a. Mi bez akcentu, bo znaczy „moja”." },
        { p: "Zaimek dla mamy to…", o: ["le", "la", "les", "me"], w: "Ona → le. Zaimek le jest obowiązkowy nawet po a mi madre." },
        { p: "Jedna czy kilka? „Uwielbia truskawki” to…", o: ["encantan las fresas", "encanta las fresas", "encantan fresas", "encantan mucho las fresas"], w: "Las fresas to l. mnoga → encantan. Z encantar nigdy nie używasz mucho." }
      ],
      kafle: ["encanta", "la", "mucho"],
      luki: ["le", "encantan"]
    },

    x09: {
      poziom: 1,
      wzor: "Prefiero + el té + con limón",
      kroki: [
        { p: "Forma? „Wolę” (preferir, e→ie, yo):", o: ["prefiero", "me prefiere", "prefero", "prefieres"], w: "Preferir to zwykły czasownik e→ie: prefiero. Bez zaimka me." },
        { p: "Co? „Herbatę” (pamiętaj o akcencie) to…", o: ["el té", "el te", "la té", "té de"], w: "Herbata = el té (rodzaj męski, z akcentem). Te bez akcentu to zaimek „ci”." },
        { p: "Z czym? „Z cytryną” to…", o: ["con limón", "con el limones", "de limón", "con la limón"], w: "Dodatek do napoju wprowadza przyimek con: con limón." }
      ],
      kafle: ["me", "prefero", "te"],
      luki: ["prefiero", "té"]
    },

    x10: {
      poziom: 1,
      wzor: "Llevo + el anillo + en el dedo",
      kroki: [
        { p: "Forma? „Noszę” (llevar, yo):", o: ["llevo", "lleva", "pongo", "llevas"], w: "Mieć coś na sobie = llevar, yo → llevo. Pongo znaczy kładę." },
        { p: "Co? „Pierścionek” to…", o: ["el anillo", "la anilla", "al anillo", "anillos"], w: "El anillo jest rodzaju męskiego. Polski biernik nie dodaje a." },
        { p: "Gdzie? „Na palcu” to…", o: ["en el dedo", "en la dedo", "a el dedo", "en dedo"], w: "Palec = el dedo (rodzaj męski). Miejsce na ciele wprowadza en." }
      ],
      kafle: ["la", "pongo", "a"],
      luki: ["llevo", "anillo", "dedo"]
    },

    x11: {
      poziom: 1,
      wzor: "Siempre + me acuesto + a las once",
      kroki: [
        { p: "Czasownik? „Kłaść się spać” to…", o: ["acostarse", "dormir", "despertarse", "madrugar"], w: "Kłaść się spać = acostarse. Dormir znaczy spać, a despertarse budzić się." },
        { p: "Forma? „Kładę się” (yo):", o: ["me acuesto", "me acosto", "acuesto", "se acuesta"], w: "Acostarse jest zwrotny i zmienia o→ue: me acuesto." },
        { p: "Kiedy? „O jedenastej” to…", o: ["a las once", "en las once", "a once", "las once"], w: "Godzina wymaga a las + liczba: a las once." }
      ],
      kafle: ["acosto", "se", "en"],
      luki: ["me", "acuesto", "once"]
    },

    x12: {
      poziom: 1,
      wzor: "Quiero + jugar + al baloncesto",
      kroki: [
        { p: "Forma? „Chcę” (querer, e→ie, yo):", o: ["quiero", "quero", "quiere", "quieres"], w: "Querer zmienia e→ie we wszystkich osobach poza nosotros i vosotros: quiero." },
        { p: "Po quiero czasownik stoi w…", o: ["jugar", "juego", "a jugar", "jugando"], w: "Po czasowniku chcieć drugi czasownik zostaje w bezokoliczniku, bez przyimka." },
        { p: "W co? „W koszykówkę” to…", o: ["al baloncesto", "el baloncesto", "a baloncesto", "en baloncesto"], w: "Jugar łączy się z a. A + el daje al: jugar al baloncesto." }
      ],
      kafle: ["quero", "juego", "el"],
      luki: ["quiero", "al"]
    },

    x13: {
      poziom: 1,
      wzor: "Llevo + las gafas + en la nariz",
      kroki: [
        { p: "Co? „Okulary” to zawsze l. mnoga:", o: ["las gafas", "la gafa", "los gafas", "el gafas"], w: "Okulary po hiszpańsku mają tylko l. mnogą i są żeńskie: las gafas." },
        { p: "Gdzie? „Na nosie” to…", o: ["en la nariz", "en el nariz", "a la nariz", "en nariz"], w: "La nariz jest rodzaju żeńskiego, mimo końcówki -z." },
        { p: "Forma? „Noszę” (llevar, yo):", o: ["llevo", "pongo", "lleva", "llevas"], w: "Mieć na sobie = llevar, yo → llevo." }
      ],
      kafle: ["el", "los", "pongo"],
      luki: ["llevo", "gafas", "nariz"]
    },

    x14: {
      poziom: 1,
      wzor: "Nunca + tomo + leche",
      kroki: [
        { p: "Szyk? „Nigdy nie piję” to…", o: ["Nunca tomo", "No nunca tomo", "Nunca no tomo", "Tomo nunca"], w: "Nunca przed czasownikiem wystarcza samo. Dopiero za czasownikiem wymaga no z przodu." },
        { p: "Czasownik? „Pić” (napój) w yo to…", o: ["tomo", "toma", "tomar", "como"], w: "Do napojów używamy tomar lub beber: yo tomo. Como znaczy jem." },
        { p: "Rodzajnik? „Mleka” w ogóle to…", o: ["leche", "la leche", "de leche", "el leche"], w: "Napoje i jedzenie w ogóle po tomar/comer stoją bez rodzajnika." }
      ],
      kafle: ["la", "de", "como"],
      luki: ["nunca", "tomo"]
    },

    // ===== POZIOM 2 (16 zdań: 9 gustar, 7 inne) =====
    x15: {
      poziom: 2,
      wzor: "No me + gustan + las espinacas · A mí + sí",
      kroki: [
        { p: "Co? „Szpinaku” to w hiszpańskim l. mnoga:", o: ["las espinacas", "la espinaca", "espinacas", "de las espinacas"], w: "Szpinak po hiszpańsku występuje w liczbie mnogiej: las espinacas, z rodzajnikiem." },
        { p: "Jedna czy kilka? Forma gustar:", o: ["gustan", "gusta", "gusto", "gustas"], w: "Las espinacas to l. mnoga → gustan." },
        { p: "Gdzie stoi no?", o: ["No me gustan", "Me no gustan", "No gustan me", "Me gustan no"], w: "No stoi przed zaimkiem me. Bloku me gustan nie rozdzielasz." },
        { p: "Reakcja: „A ja lubię” (przeciwnie do przeczenia):", o: ["A mí sí", "Yo sí", "A mí también", "A mí no"], w: "Przy gustar odpowiadasz z a mí. Zaprzeczenie przeczeniu to A mí sí." }
      ],
      kafle: ["gusta", "yo", "también"],
      luki: ["gustan", "espinacas", "sí"]
    },

    x16: {
      poziom: 2,
      wzor: "Me + interesa + el tenis · A mí + no",
      kroki: [
        { p: "Jedna czy kilka? „Interesuje mnie tenis” to…", o: ["Me interesa el tenis", "Me interesan el tenis", "Me intereso el tenis", "Me interesa tenis"], w: "El tenis to jedna rzecz → interesa, z rodzajnikiem el." },
        { p: "Reakcja: „A mnie nie” przy interesar to…", o: ["A mí no", "Yo no", "A mí tampoco", "A mi no"], w: "Przy czasownikach jak gustar używasz a mí (z akcentem). Niezgoda na twierdzenie = A mí no." },
        { p: "Które „mí” ma akcent?", o: ["a mí", "a mi", "a yo", "mí"], w: "Mí po przyimku a ma akcent, żeby odróżnić je od mi („mój”)." }
      ],
      kafle: ["yo", "tampoco", "interesan"],
      luki: ["interesa", "mí", "no"]
    },

    x17: {
      poziom: 2,
      wzor: "Me + encanta + el helado · ¿y + a ti?",
      kroki: [
        { p: "Jedna czy kilka? „Uwielbiam lody” (el helado) to…", o: ["Me encanta el helado", "Me encantan el helado", "Me encanta mucho el helado", "Yo encanto el helado"], w: "Lody w tym zwrocie to liczba pojedyncza: el helado → encanta, bez mucho." },
        { p: "Pytanie: „a ty?” przy encantar to…", o: ["¿y a ti?", "¿y tú?", "¿y te?", "¿y a tí?"], w: "Po gustar/encantar pytasz przez ¿y a ti?. Tú i te nie pasują." },
        { p: "Gdzie NIE stawiasz akcentu?", o: ["ti", "mí", "sí", "él"], w: "Słowo ti nigdy nie ma akcentu graficznego, w przeciwieństwie do mí." }
      ],
      kafle: ["tú", "mucho", "encantan"],
      luki: ["encanta", "helado", "ti"]
    },

    x18: {
      poziom: 2,
      wzor: "A Lucía + le + parecen + caras + las fresas",
      kroki: [
        { p: "Komu? „Lucíi” przy parecer to…", o: ["A Lucía le", "Lucía le", "A Lucía lo", "A Lucía les"], w: "Osoba przed parecer stoi z a i dostaje zaimek le." },
        { p: "Jedna czy kilka? Forma parecer przed las fresas:", o: ["parecen", "parece", "parezco", "pareces"], w: "Podmiotem są las fresas (l. mnoga) → parecen." },
        { p: "Przymiotnik: „drogie” przy las fresas to…", o: ["caras", "caro", "caros", "cara"], w: "Przymiotnik zgadza się rodzajem i liczbą z las fresas → caras." },
        { p: "Co? „Truskawki” z rodzajnikiem to…", o: ["las fresas", "fresas", "los fresas", "de fresas"], w: "Podmiot przy parecer potrzebuje rodzajnika: las fresas." }
      ],
      kafle: ["parece", "caros", "les"],
      luki: ["le", "parecen", "caras"]
    },

    x19: {
      poziom: 2,
      wzor: "A mis amigos + les + cae bien + mi entrenador",
      kroki: [
        { p: "Kto lubi? „Moi przyjaciele” z przyimkiem to…", o: ["A mis amigos", "Mis amigos", "A mi amigos", "Para mis amigos"], w: "Osoby lubiące przy caer bien stoją z a: A mis amigos." },
        { p: "Zaimek dla przyjaciół (ellos) to…", o: ["les", "le", "los", "nos"], w: "Liczba mnoga osób → les." },
        { p: "Jedna osoba czy kilka? Forma caer przy mi entrenador:", o: ["cae bien", "caen bien", "caigo bien", "gusta"], w: "Podmiotem jest jeden trener (mi entrenador) → cae bien. Gustar oznaczałoby zauroczenie." },
        { p: "Kogo? „Mojego trenera” to…", o: ["mi entrenador", "a mi entrenador", "el mi entrenador", "mis entrenador"], w: "Trener jest podmiotem zdania, więc bez a i bez rodzajnika przed mi." }
      ],
      kafle: ["caen", "le", "los"],
      luki: ["les", "cae", "entrenador"]
    },

    x20: {
      poziom: 2,
      wzor: "A Ana y a mí + nos + apetece + una tarta",
      kroki: [
        { p: "Komu? „Ana i ja” z przyimkiem to…", o: ["A Ana y a mí", "Ana y yo", "A Ana y yo", "A Ana y a mi"], w: "Przed każdą osobą stoi a: A Ana y a mí (mí z akcentem)." },
        { p: "Zaimek dla „Ana i ja” (my) to…", o: ["nos", "os", "les", "me"], w: "Ktoś i ja to „my” → nos." },
        { p: "Jedna czy kilka? Forma apetecer przy una tarta:", o: ["apetece", "apetecen", "apetecemos", "apetezco"], w: "Una tarta to jedna rzecz → apetece." },
        { p: "Co? „Ciasto” to…", o: ["una tarta", "un tarta", "de tarta", "unas tartas"], w: "La tarta jest rodzaju żeńskiego → una tarta." }
      ],
      kafle: ["apetecen", "os", "un"],
      luki: ["mí", "nos", "apetece"]
    },

    x21: {
      poziom: 2,
      wzor: "¿A usted + le + duele + la rodilla?",
      kroki: [
        { p: "Komu? „Pani” (grzecznościowo) to…", o: ["A usted le", "Usted le", "A usted te", "A ti te"], w: "Usted łączy się z le, nigdy z te. Przed usted przy doler stoi a." },
        { p: "Jedna czy kilka? Forma doler:", o: ["duele", "duelen", "dole", "dolen"], w: "La rodilla to jedna rzecz → duele (o→ue)." },
        { p: "Co? „Kolano” to…", o: ["la rodilla", "el rodilla", "tu rodilla", "las rodillas"], w: "La rodilla jest żeńska. Przy częściach ciała dajesz rodzajnik, nie tu." }
      ],
      kafle: ["te", "duelen", "el"],
      luki: ["usted", "duele", "rodilla"]
    },

    x22: {
      poziom: 2,
      wzor: "A mis abuelos + les + preocupan + los dulces",
      kroki: [
        { p: "Komu? „Moich dziadków” to…", o: ["A mis abuelos", "Mis abuelos", "A mi abuelos", "Los mis abuelos"], w: "Przy preocupar osoba stoi z a. Abuelos w l. mnogiej wymaga mis." },
        { p: "Zaimek dla dziadków (ellos) to…", o: ["les", "le", "los", "os"], w: "Oni → les." },
        { p: "Jedna czy kilka? Forma preocupar przed los dulces:", o: ["preocupan", "preocupa", "preocupamos", "preocupas"], w: "Los dulces są w liczbie mnogiej → preocupan." },
        { p: "Co? „Słodycze” z rodzajnikiem to…", o: ["los dulces", "dulces", "las dulces", "el dulce"], w: "Słodycze to l. mnoga rodzaju męskiego: los dulces." }
      ],
      kafle: ["preocupa", "le", "las"],
      luki: ["abuelos", "les", "preocupan"]
    },

    x23: {
      poziom: 2,
      wzor: "A Carlos + le + da igual + comer carne o pescado",
      kroki: [
        { p: "Komu? „Carlosowi” przy dar igual to…", o: ["A Carlos le", "Carlos le", "A Carlos lo", "Carlos da"], w: "Imię przed dar igual dostaje a i obowiązkowy zaimek le." },
        { p: "Jedna czy kilka? Forma dar przed bezokolicznikiem comer:", o: ["da igual", "dan igual", "doy igual", "das igual"], w: "Bezokolicznik daje liczbę pojedynczą → da igual." },
        { p: "„Jeść mięso czy rybę” to…", o: ["comer carne o pescado", "comer la carne o el pescado", "como carne o pescado", "comer carne y pescado"], w: "Jedzenie w ogóle po comer bez rodzajnika. Spójnik „czy” (albo) to o." }
      ],
      kafle: ["dan", "doy", "como"],
      luki: ["Carlos", "le", "da"]
    },

    x24: {
      poziom: 2,
      wzor: "Una vez a la semana + monto + a caballo",
      kroki: [
        { p: "Jak często? „Raz w tygodniu” to…", o: ["una vez a la semana", "un vez a la semana", "una vez en la semana", "una veces a la semana"], w: "La vez jest żeńska → una vez. Na okres przy tygodniu używasz a la semana." },
        { p: "Forma? „Jeżdżę” (montar, yo):", o: ["monto", "monta", "voy", "juego"], w: "Montar jest regularne: yo monto." },
        { p: "Przyimek? „Konno” po montar to…", o: ["a caballo", "en caballo", "el caballo", "al caballo"], w: "Wyjątek: na rowerze = en bici, ale konno = a caballo." }
      ],
      kafle: ["en", "veces", "al"],
      luki: ["vez", "monto", "caballo"]
    },

    x25: {
      poziom: 2,
      wzor: "Mi hermana + suele + almorzar + a las dos",
      kroki: [
        { p: "Czasownik? „Zwykle” (soler, o→ue, ella):", o: ["suele", "suelo", "sole", "suelen"], w: "Soler zmienia o→ue: w 3. osobie suele. Suelo to forma dla yo." },
        { p: "Po suele czasownik „jeść obiad” stoi jako…", o: ["almorzar", "almuerza", "almuerzo", "a almorzar"], w: "Po czasowniku soler drugi czasownik zawsze zostaje w bezokoliczniku." },
        { p: "Kiedy? „O drugiej” to…", o: ["a las dos", "a la dos", "en las dos", "a dos"], w: "Wszystkie godziny poza pierwszą mają rodzajnik las: a las dos." }
      ],
      kafle: ["suelo", "almuerza", "en"],
      luki: ["suele", "almorzar", "dos"]
    },

    x26: {
      poziom: 2,
      wzor: "Hoy + no + puedo + ir al gimnasio",
      kroki: [
        { p: "Forma? „Mogę” (poder, o→ue, yo):", o: ["puedo", "podo", "puede", "puedes"], w: "Poder zmienia o→ue: yo puedo." },
        { p: "Gdzie stoi no?", o: ["Hoy no puedo", "Hoy puedo no", "No hoy puedo", "Hoy me no puedo"], w: "No stoi bezpośrednio przed czasownikiem puedo." },
        { p: "Dokąd? „Iść na siłownię” to…", o: ["ir al gimnasio", "ir en el gimnasio", "ir a gimnasio", "voy al gimnasio"], w: "Po puedo stoi bezokolicznik ir. Kierunek = a + el = al gimnasio." }
      ],
      kafle: ["podo", "en", "voy"],
      luki: ["hoy", "puedo", "al"]
    },

    x27: {
      poziom: 2,
      wzor: "En invierno + llevamos + guantes + en las manos",
      kroki: [
        { p: "Kiedy? „Zimą” to…", o: ["en invierno", "el invierno", "a invierno", "en el inviernos"], w: "Pora roku z przyimkiem en, bez rodzajnika: en invierno." },
        { p: "Forma? „Nosimy” (llevar, nosotros):", o: ["llevamos", "llevo", "lleváis", "llevan"], w: "Nosotros → llevamos." },
        { p: "Co? „Rękawiczki” to…", o: ["guantes", "calcetines", "gafas", "zapatos"], w: "Los guantes = rękawiczki. Calcetines = skarpetki." },
        { p: "Gdzie? „Na dłoniach” (uwaga na rodzaj) to…", o: ["en las manos", "en los manos", "en las dedos", "a las manos"], w: "La mano jest rodzaju żeńskiego mimo -o na końcu → las manos." }
      ],
      kafle: ["llevo", "llevan", "dedos"],
      luki: ["invierno", "llevamos", "manos"]
    },

    x28: {
      poziom: 2,
      wzor: "Siempre + pido + sopa y ensalada",
      kroki: [
        { p: "Czasownik? „Zamawiać” to…", o: ["pedir", "poner", "tomar", "servir"], w: "Zamawiać lub prosić = pedir. Servir to podawać." },
        { p: "Forma? „Zamawiam” (pedir, e→i, yo):", o: ["pido", "pedo", "pide", "pides"], w: "Pedir zmienia e→i: pido." },
        { p: "Jak często? „Zawsze” przed czasownikiem:", o: ["Siempre pido", "Pido a siempre", "A siempre pido", "Siempre pide"], w: "Siempre stoi bezpośrednio przed czasownikiem, bez przyimka." }
      ],
      kafle: ["pedo", "pide", "poner"],
      luki: ["siempre", "pido", "ensalada"]
    },

    x29: {
      poziom: 2,
      wzor: "Hago + atletismo + dos veces al mes",
      kroki: [
        { p: "Czasownik? „Uprawiam” lekkoatletykę w yo:", o: ["hago", "juego", "haco", "hace"], w: "Lekkoatletyka to nie gra → hacer (yo: hago). Jugar nie pasuje." },
        { p: "Czy po hago stoi al?", o: ["atletismo", "al atletismo", "a atletismo", "en atletismo"], w: "Przyimek a/al stoi tylko po jugar. Po hago lub practico rzeczownik idzie bezpośrednio." },
        { p: "Jak często? „Dwa razy w miesiącu” to…", o: ["dos veces al mes", "dos veces a la mes", "dos vez al mes", "dos veces en el mes"], w: "El mes jest męski, więc a + el = al mes. Dwa razy = dos veces." }
      ],
      kafle: ["juego", "vez", "en"],
      luki: ["hago", "veces", "mes"]
    },

    x30: {
      poziom: 2,
      wzor: "Los lunes + me despierto + a las siete",
      kroki: [
        { p: "Kiedy? „W poniedziałki” to…", o: ["los lunes", "el lunes", "en lunes", "los lune"], w: "Zwyczaj → rodzajnik w l. mnogiej (los lunes). Lunes kończy się na -s i w l. mnogiej się nie zmienia." },
        { p: "Forma? „Budzę się” (despertarse, e→ie, yo):", o: ["me despierto", "me desperto", "despierto", "se despierta"], w: "Despertarse jest zwrotny i zmienia e→ie: me despierto." },
        { p: "Kiedy? „O siódmej” to…", o: ["a las siete", "en las siete", "a siete", "las siete"], w: "Godzina = a las + liczba: a las siete." }
      ],
      kafle: ["desperto", "se", "en"],
      luki: ["lunes", "me", "despierto"]
    },

    // ===== POZIOM 3 (10 zdań: 5 gustar, 5 inne) =====
    x31: {
      poziom: 3,
      wzor: "A mí me + gusta + la sandía · pero + a ti te + gusta + el melón",
      kroki: [
        { p: "Kontrast: „Ja lubię” (z podkreśleniem osoby) to…", o: ["A mí me gusta", "Yo me gusta", "A mi me gusta", "A mí gusto"], w: "W kontraście dajesz A mí (z akcentem) przed me gusta." },
        { p: "Co? „Arbuza” to…", o: ["la sandía", "el sandía", "sandía", "de sandía"], w: "Arbuz = la sandía (żeńska, z akcentem na í). Przy gustar rodzajnik jest obowiązkowy." },
        { p: "Druga osoba w kontraście: „ale ty lubisz” to…", o: ["pero a ti te gusta", "pero tú te gusta", "pero a tí te gusta", "pero a ti te gustas"], w: "Dla „ty” w kontraście dajesz a ti te gusta. Słowo ti nie ma akcentu." },
        { p: "Co? „Melona” to…", o: ["el melón", "la melón", "melón", "al melón"], w: "Melon = el melón (męski, z akcentem na ó)." }
      ],
      kafle: ["yo", "tú", "gustan"],
      luki: ["mí", "sandía", "ti"]
    },

    x32: {
      poziom: 3,
      wzor: "A mí me + gusta + el pescado · pero + a mi hermano + no le + gusta",
      kroki: [
        { p: "Kontrast: „Mnie smakuje” to…", o: ["A mí me gusta", "A mi me gusta", "Yo me gusta", "A mí me gustan"], w: "Podkreślenie osoby przy gustar: A mí (z akcentem) + me gusta." },
        { p: "Co? „Ryba” na talerzu to…", o: ["el pescado", "el pez", "la pescado", "pescado"], w: "Ryba do jedzenia to el pescado. El pez to żywa ryba w wodzie." },
        { p: "Komu? „Mojemu bratu” to…", o: ["a mi hermano", "a mí hermano", "mi hermano", "para mi hermano"], w: "Osoba z a, ale mi („mój”) bez akcentu." },
        { p: "Szyk przeczenia: „nie smakuje” to…", o: ["no le gusta", "le no gusta", "no gusta", "no le gustan"], w: "No stoi przed le, a le jest obowiązkowe mimo a mi hermano." }
      ],
      kafle: ["pez", "gustan", "yo"],
      luki: ["pescado", "hermano", "no"]
    },

    x33: {
      poziom: 3,
      wzor: "A mi hermana + le + gustan mucho + las mandarinas · A mí + también",
      kroki: [
        { p: "Komu? „Mojej siostrze” z zaimkiem to…", o: ["A mi hermana le", "Mi hermana le", "A mí hermana le", "A mi hermana les"], w: "Osoba z a i obowiązkowe le." },
        { p: "Gdzie stoi „bardzo” przy gustan?", o: ["gustan mucho", "muy gustan", "gusta mucho", "mucho gustan"], w: "Z czasownikiem używasz mucho zaraz po nim (nie muy)." },
        { p: "Co? „Mandarynki” to…", o: ["las mandarinas", "mandarinas", "los mandarinas", "las mandarina"], w: "La mandarina jest żeńska → las mandarinas." },
        { p: "Reakcja: „Mnie też” przy gustar to…", o: ["A mí también", "Yo también", "A mí tampoco", "A mí sí"], w: "Zgoda z twierdzeniem przy gustar = A mí también (nie Yo también)." }
      ],
      kafle: ["gusta", "muy", "yo"],
      luki: ["gustan", "mucho", "también"]
    },

    x34: {
      poziom: 3,
      wzor: "A menudo + me + duelen + las piernas · porque + corro + mucho",
      kroki: [
        { p: "Jak często? „Często” to…", o: ["a menudo", "a veces", "pocas veces", "casi siempre"], w: "A menudo = często. A veces = czasami, pocas veces = rzadko." },
        { p: "Jedna czy kilka? „Bolą mnie nogi” to…", o: ["me duelen las piernas", "me duele las piernas", "me duelen mis piernas", "me duelen los piernas"], w: "Las piernas są w l. mnogiej → duelen. Przy częściach ciała rodzajnik las." },
        { p: "Spójnik? „Bo” (ponieważ) to…", o: ["porque", "por qué", "pero", "para"], w: "Porque (razem, bez akcentu) = ponieważ/bo. Por qué to pytanie „dlaczego?”." },
        { p: "„Dużo biegam” to…", o: ["corro mucho", "corro muy", "mucho corro", "corro muchas"], w: "Z czasownikiem stoi nieodmienne mucho na końcu." }
      ],
      kafle: ["duele", "muy", "mis"],
      luki: ["duelen", "piernas", "corro"]
    },

    x35: {
      poziom: 3,
      wzor: "A mi hermana + no le + gusta + el brócoli · pero + le + gustan mucho + las zanahorias",
      kroki: [
        { p: "Komu? „Mojej siostrze” z przeczeniem to…", o: ["A mi hermana no le", "Mi hermana no le", "A mi hermana le no", "A mi hermana no"], w: "Osoba z a, potem no przed zaimkiem le." },
        { p: "Jedna czy kilka? „Brokuł” (uwaga na liczbę) to…", o: ["gusta el brócoli", "gustan los brócolis", "gusta brócoli", "gustan el brócoli"], w: "Po hiszpańsku el brócoli jest w l. pojedynczej → gusta." },
        { p: "Czy po pero znowu le?", o: ["pero le", "pero ella", "pero lo", "pero"], w: "Drugi czasownik typu gustar znowu potrzebuje zaimka le." },
        { p: "Jedna czy kilka? „Bardzo lubi” przed las zanahorias:", o: ["gustan mucho", "gusta mucho", "muy gustan", "gustan muy"], w: "Las zanahorias to l. mnoga → gustan. „Bardzo” przy czasowniku = mucho." },
        { p: "Co? „Marchewki” to…", o: ["las zanahorias", "zanahorias", "los zanahorias", "la zanahoria"], w: "La zanahoria jest żeńska → las zanahorias." }
      ],
      kafle: ["brócolis", "muy", "los"],
      luki: ["gusta", "brócoli", "gustan"]
    },

    x36: {
      poziom: 3,
      wzor: "Mi amigo + juega + al pádel + los martes · y + los jueves + nada + en la piscina",
      kroki: [
        { p: "Forma? „Gra” w padla (jugar, él):", o: ["juega al pádel", "juga al pádel", "juega el pádel", "juego al pádel"], w: "Jugar (u→ue) → juega. Po jugar stoi a + el = al pádel." },
        { p: "Kiedy? „W każdy wtorek” to…", o: ["los martes", "el martes", "en martes", "los marte"], w: "Zwyczaj w dany dzień to l. mnoga z rodzajnikiem: los martes." },
        { p: "Forma? „Pływa” (nadar, él):", o: ["nada", "nado", "nadan", "hace nadar"], w: "Nadar w 3. osobie to nada (bez jugar i hacer)." },
        { p: "Gdzie? „Na basenie” (bez ruchu dokądś) to…", o: ["en la piscina", "a la piscina", "en piscina", "al piscina"], w: "Miejsce wykonywania czynności wprowadza en: en la piscina." }
      ],
      kafle: ["juego", "juga", "a"],
      luki: ["juega", "martes", "nada"]
    },

    x37: {
      poziom: 3,
      wzor: "Siempre + desayuno + fruta · Yo + también",
      kroki: [
        { p: "Czasownik? „Jem na śniadanie” jednym słowem:", o: ["desayuno", "desayuna", "me desayuno", "desayunar"], w: "Desayunar znaczy „jeść śniadanie” i nie jest zwrotne: yo desayuno." },
        { p: "Co? „Owoce” zbiorczo po desayunar to…", o: ["fruta", "las frutas", "frutas", "el fruta"], w: "Owoce jako jedzenie w ogóle to liczba pojedyncza bez rodzajnika: fruta." },
        { p: "Reakcja: „Ja też” przy zwykłym czasowniku:", o: ["Yo también", "A mí también", "Yo tampoco", "Me también"], w: "Desayunar to zwykły czasownik, więc zgoda to Yo también (nie A mí también)." }
      ],
      kafle: ["frutas", "mí", "tampoco"],
      luki: ["desayuno", "fruta", "yo"]
    },

    x38: {
      poziom: 3,
      wzor: "Quiero + comer + un bocadillo de queso y jamón · porque + tengo hambre",
      kroki: [
        { p: "Forma? „Chcę” (querer, e→ie, yo):", o: ["quiero", "quero", "quiere", "quieres"], w: "Querer zmienia e→ie: quiero." },
        { p: "Składnik? „Kanapkę z serem i szynką” to…", o: ["un bocadillo de queso y jamón", "un bocadillo con queso y jamón", "una bocadillo de queso y jamón", "bocadillo de queso y jamón"], w: "Rodzaj lub składnik kanapki wprowadza przyimek de (nie con)." },
        { p: "Czasownik? „Jestem głodny” po hiszpańsku to…", o: ["tengo hambre", "estoy hambre", "soy hambre", "tengo sed"], w: "Po hiszpańsku „mam głód”: tener hambre (nie estar)." },
        { p: "Forma? „Mam” (tener, -go + e→ie, yo):", o: ["tengo", "tieno", "tiene", "teno"], w: "Tener w 1. osobie ma nieregularne -go: tengo." }
      ],
      kafle: ["estoy", "con", "una"],
      luki: ["quiero", "bocadillo", "tengo"]
    },

    x39: {
      poziom: 3,
      wzor: "Llevo + una gorra + en la cabeza · y + una bufanda + en el cuello",
      kroki: [
        { p: "Co? „Czapkę z daszkiem” to…", o: ["una gorra", "un gorro", "un sombrero", "una gorro"], w: "La gorra = czapka z daszkiem. El gorro to czapka zimowa, a sombrero = kapelusz." },
        { p: "Gdzie? „Na głowie” to…", o: ["en la cabeza", "en el cabeza", "a la cabeza", "en la cara"], w: "La cabeza jest żeńska, miejsce wprowadza en." },
        { p: "Co? „Szalik” to…", o: ["una bufanda", "un bufanda", "un collar", "una corbata"], w: "La bufanda jest żeńska → una bufanda." },
        { p: "Gdzie? „Na szyi” to…", o: ["en el cuello", "en la garganta", "en la cuello", "a el cuello"], w: "Szyja z zewnątrz = el cuello. La garganta to gardło w środku." }
      ],
      kafle: ["gorro", "garganta", "pongo"],
      luki: ["gorra", "bufanda", "cuello"]
    },

    x40: {
      poziom: 3,
      wzor: "Hago + deporte + tres veces a la semana · y + como mucha fruta · porque + quiero + adelgazar",
      kroki: [
        { p: "Forma? „Uprawiam” sport (hacer, yo):", o: ["hago deporte", "juego deporte", "haco deporte", "hago el deporte"], w: "Hacer w 1. osobie = hago. Sport ogólnie po hacer stoi bez rodzajnika." },
        { p: "Jak często? „Trzy razy w tygodniu” to…", o: ["tres veces a la semana", "tres vez a la semana", "tres veces en la semana", "tres veces al semana"], w: "Vez w l. mnogiej to veces. Przy tygodniu używamy a la semana." },
        { p: "Co? „Dużo owoców” zbiorczo to…", o: ["mucha fruta", "muchas frutas", "mucho fruta", "muchas fruta"], w: "La fruta jest żeńska i w l. pojedynczej → mucha fruta." },
        { p: "Forma? „Chcę” (querer, e→ie, yo):", o: ["quiero", "quero", "quiere", "querer"], w: "Querer zmienia e→ie: quiero." },
        { p: "Co? „Schudnąć” po quiero to…", o: ["adelgazar", "engordar", "adelgazo", "a adelgazar"], w: "Adelgazar = schudnąć (engordar = przytyć). Po quiero stoi bezokolicznik." }
      ],
      kafle: ["juego", "muchas", "frutas"],
      luki: ["hago", "mucha", "adelgazar"]
    }
  });
})();
