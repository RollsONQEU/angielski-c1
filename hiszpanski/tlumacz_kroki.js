// Tłumacz krok po kroku: rozbiór 40 zdań z baza.js. Ładowany po baza.js.
// KROKI[id]: poziom (1 krótkie, 2 średnie, 3 dwie części), wzor (szkielet po rozbiorze),
// kroki [{ p: pytanie, o: opcje (o[0] zawsze poprawna, apka miesza), w: wyjaśnienie }],
// kafle (złe klocki do układania), luki (słowa z es, które w trybie „uzupełnij” znikają pierwsze).
// Algorytm gustar: Komu? → Co? → Jedna czy kilka? (→ Gdzie stoi no?)
// Algorytm zwykły: Kto robi? → Czasownik? → Forma? → Jak często / kiedy? (→ Gdzie postawić?)

window.KROKI = {
  t01: {
    poziom: 3,
    wzor: "Los sábados + me apetece + el chocolate · y los domingos + me gusta + comer fresas",
    kroki: [
      { p: "Kiedy? „W każdą sobotę” to…", o: ["los sábados", "el sábado", "en sábado", "cada sábados"], w: "Zwyczaj w dany dzień tygodnia to rodzajnik w l. mnogiej: los sábados. El sábado oznacza jedną konkretną sobotę." },
      { p: "Czasownik? „Mam ochotę na” to…", o: ["me apetece", "yo apetezco", "me apetezco", "tengo apetece"], w: "Apetecer działa jak gustar. Czekolada „chce się” tobie, więc me apetece." },
      { p: "Co? „Czekoladę” po me apetece to…", o: ["el chocolate", "la chocolate", "de chocolate", "al chocolate"], w: "El chocolate jest męski. Polski biernik (czekoladę) nie dodaje przyimka." },
      { p: "Kiedy? „W niedzielę” jako zwyczaj to…", o: ["los domingos", "el domingo", "en domingo", "los domingo"], w: "Ta sama zasada co przy sobocie: los domingos. Rodzajnik i rzeczownik są w l. mnogiej." },
      { p: "Jedna czy kilka? „Lubię jeść truskawki” to…", o: ["me gusta comer fresas", "me gustan comer fresas", "me gusto comer fresas", "me gusta comer de fresas"], w: "Podmiotem jest bezokolicznik comer, a bezokolicznik zawsze daje gusta. Fresas stoi za comer i końcówki nie zmienia." }
    ],
    kafle: ["gustan", "apetezco", "te", "en"],
    luki: ["apetece", "gusta", "sábados"]
  },

  t02: {
    poziom: 1,
    wzor: "¿Te + interesa + el boxeo?",
    kroki: [
      { p: "Komu? „Interesujesz się” to…", o: ["te", "tú", "ti", "se"], w: "Interesar działa jak gustar: boks interesuje ciebie, więc te. Polskie „się” znika." },
      { p: "Co? „Boksem” to…", o: ["el boxeo", "boxeo", "al boxeo", "con el boxeo"], w: "Boks jest podmiotem, więc dostaje rodzajnik el. Polski narzędnik nie daje przyimka." },
      { p: "Jedna czy kilka? Forma interesar:", o: ["interesa", "interesas", "interesan", "intereso"], w: "Końcówka zależy od boksu. El boxeo to jedna rzecz → interesa." }
    ],
    kafle: ["interesas", "tú", "se"],
    luki: ["te", "interesa"]
  },

  t03: {
    poziom: 1,
    wzor: "¿Os + importa + la comida sana?",
    kroki: [
      { p: "Czasownik? „Być ważnym dla kogoś” to…", o: ["importar", "interesar", "preocupar", "molestar"], w: "Importar znaczy być ważnym, obchodzić. Działa jak gustar: jedzenie jest ważne dla was." },
      { p: "Komu? „Dla was” to…", o: ["os", "vosotros", "les", "nos"], w: "Wy → os. Vosotros może dojść tylko z a: a vosotros os importa." },
      { p: "Co? „Zdrowe jedzenie” to…", o: ["la comida sana", "comida sana", "la comida sano", "el comida sana"], w: "Rodzajnik przed rzeczą, przymiotnik za nią. Comida jest żeńska, więc la i sana." },
      { p: "Jedna czy kilka? Forma importar:", o: ["importa", "importáis", "importan", "importas"], w: "Końcówka zależy od jedzenia. La comida to jedna rzecz → importa." }
    ],
    kafle: ["importáis", "les", "importan"],
    luki: ["os", "importa"]
  },

  t04: {
    poziom: 2,
    wzor: "A menudo + juego + al tenis + con mi hermano",
    kroki: [
      { p: "Jak często? „Często” to…", o: ["a menudo", "a veces", "casi nunca", "siempre"], w: "A menudo znaczy często. A veces to czasami, casi nunca to rzadko." },
      { p: "Forma? „Gram” (jugar, yo):", o: ["juego", "jugo", "juega", "jugamos"], w: "Jugar zmienia u→ue: juego. Bez zmiany zostają tylko nosotros i vosotros." },
      { p: "W co? „W tenisa” to…", o: ["al tenis", "el tenis", "tenis", "en tenis"], w: "Jugar zawsze łączy się z a. A + el zlewa się w al: juego al tenis." },
      { p: "Z kim? „Z bratem” to…", o: ["con mi hermano", "con hermano", "con el hermano", "con su hermano"], w: "Hiszpański wymaga tu zaimka dzierżawczego: con mi hermano. Su hermano to jego albo jej brat." }
    ],
    kafle: ["el", "jugo", "en"],
    luki: ["juego", "al"]
  },

  t05: {
    poziom: 1,
    wzor: "Nunca + como + comida rápida",
    kroki: [
      { p: "Forma? „Jem” (comer, yo):", o: ["como", "come", "comes", "comer"], w: "Comer jest regularne: yo como." },
      { p: "Gdzie postawić? „Nigdy nie jem” to…", o: ["Nunca como", "No nunca como", "Nunca no como", "Como nunca"], w: "Nunca przed czasownikiem wystarcza samo. Gdy stoi za czasownikiem, z przodu potrzebne jest no: no como nunca." },
      { p: "Co? „Fast food” to…", o: ["comida rápida", "la comida rápida", "comida rápido", "rápida comida"], w: "Przymiotnik stoi za rzeczownikiem i zgadza się z nim: comida rápida. Bez rodzajnika, bo chodzi o takie jedzenie w ogóle." }
    ],
    kafle: ["la", "come", "rápido"],
    luki: ["nunca", "como"]
  },

  t06: {
    poziom: 3,
    wzor: "Me + duele + la espalda · porque + llevo + una mochila pesada",
    kroki: [
      { p: "Komu? „Mnie” przy doler to…", o: ["me", "mi", "yo", "mí"], w: "Doler działa jak gustar: plecy bolą mnie, więc me. Mi bez akcentu znaczy „mój”." },
      { p: "Co? „Plecy” to…", o: ["la espalda", "las espaldas", "el espalda", "los espaldas"], w: "Plecy po hiszpańsku są w l. pojedynczej: la espalda." },
      { p: "Jedna czy kilka? Forma doler:", o: ["duele", "duelen", "dole", "dolen"], w: "La espalda to jedna rzecz → duele. Doler zmienia o→ue." },
      { p: "Forma? „Noszę” (llevar, yo):", o: ["llevo", "lleva", "llevar", "pongo"], w: "Mieć coś na sobie = llevar, yo → llevo. Pongo znaczy kładę." },
      { p: "„Ciężki plecak” to…", o: ["una mochila pesada", "un mochila pesado", "una mochila pesado", "mochila pesada"], w: "La mochila jest żeńska, więc una i pesada. Przymiotnik stoi za rzeczownikiem." }
    ],
    kafle: ["duelen", "espaldas", "pesado"],
    luki: ["duele", "espalda", "llevo"]
  },

  t07: {
    poziom: 2,
    wzor: "A mi hermana + le + encantan + las naranjas y los plátanos",
    kroki: [
      { p: "Komu? „Moja siostra” na początku to…", o: ["A mi hermana", "Mi hermana", "A mí hermana", "Para mi hermana"], w: "Przy encantar osoba stoi z a. Mi bez akcentu, bo to „moja”." },
      { p: "Komu? Zaimek dla siostry to…", o: ["le", "la", "les", "se"], w: "Ona → le. Le zostaje, nawet gdy siostra już padła: a mi hermana le…" },
      { p: "Co? „Pomarańcze i banany” to…", o: ["las naranjas y los plátanos", "naranjas y plátanos", "las naranjas y las plátanos", "los naranjas y los plátanos"], w: "Każda rzecz dostaje swój rodzajnik: la naranja → las naranjas, el plátano → los plátanos." },
      { p: "Jedna czy kilka? Forma encantar:", o: ["encantan", "encanta", "encantas", "encanto"], w: "Rzeczy są dwie, każda w l. mnogiej → encantan. Siostra nie wpływa na końcówkę." }
    ],
    kafle: ["encanta", "la", "les"],
    luki: ["le", "encantan"]
  },

  t08: {
    poziom: 2,
    wzor: "No + nos + gusta + nada + la cebolla",
    kroki: [
      { p: "Komu? „My” przy gustar to…", o: ["nos", "nosotros", "os", "nuestro"], w: "My → nos. Nosotros może dojść tylko z a: a nosotros no nos gusta." },
      { p: "Co? „Cebuli” to…", o: ["la cebolla", "cebolla", "de cebolla", "de la cebolla"], w: "Przy gustar rzecz zawsze ma rodzajnik. Polski dopełniacz (cebuli) nie daje de." },
      { p: "Jedna czy kilka? Forma gustar:", o: ["gusta", "gustan", "gustamos", "gustáis"], w: "Końcówka zależy od cebuli. La cebolla to jedna rzecz → gusta." },
      { p: "Gdzie stoją no i nada?", o: ["No nos gusta nada", "Nos no gusta nada", "No nos nada gusta", "Nada no nos gusta"], w: "No stoi przed zaimkiem, nada zaraz za czasownikiem. Blok nos gusta zostaje w całości." }
    ],
    kafle: ["gustan", "os", "gustamos"],
    luki: ["nos", "gusta", "nada"]
  },

  t09: {
    poziom: 3,
    wzor: "A mi padre + no le + gustan + las verduras · pero le + encanta + la fruta",
    kroki: [
      { p: "Komu? „Mój tata” z zaimkiem to…", o: ["a mi padre + le", "mi padre + le", "a mi padre + lo", "mi padre + él"], w: "Przy gustar osoba stoi z a, a zaimek le jest obowiązkowy. Lo nie pasuje, bo gustar łączy się z le." },
      { p: "Jedna czy kilka? „Warzyw” to…", o: ["gustan las verduras", "gusta las verduras", "gustan verduras", "gustan de verduras"], w: "Las verduras to l. mnoga → gustan. Rodzajnik obowiązkowy, polski dopełniacz nie daje de." },
      { p: "Gdzie stoi no?", o: ["A mi padre no le gustan", "A mi padre le no gustan", "No a mi padre le gustan", "A mi padre le gustan no"], w: "No stoi tuż przed le. Le i czasownika nie rozdzielasz." },
      { p: "Druga część: czy po pero znowu le?", o: ["pero le encanta", "pero encanta", "pero él encanta", "pero lo encanta"], w: "Każdy czasownik typu gustar potrzebuje swojego zaimka. Po pero znowu stoi le." },
      { p: "Jedna czy kilka? „Owoce” jako jedzenie to…", o: ["encanta la fruta", "encantan la fruta", "encanta fruta", "encanta de fruta"], w: "Owoce do jedzenia to zbiorczo la fruta, w l. pojedynczej → encanta. Po polsku owoce są w mnogiej, stąd pułapka." }
    ],
    kafle: ["gusta", "lo", "les"],
    luki: ["no", "gustan", "encanta"]
  },

  t10: {
    poziom: 2,
    wzor: "A veces + vamos + a la piscina + los miércoles",
    kroki: [
      { p: "Jak często? „Czasami” to…", o: ["a veces", "a menudo", "las veces", "en veces"], w: "A veces znaczy czasami. A menudo to często." },
      { p: "Forma? „Chodzimy” (ir, nosotros):", o: ["vamos", "imos", "vais", "van"], w: "Ir jest całkiem nieregularne: voy, vas, va, vamos, vais, van." },
      { p: "Dokąd? „Na basen” to…", o: ["a la piscina", "en la piscina", "al piscina", "a piscina"], w: "Ruch dokądś = a. La piscina jest żeńska, więc a la. Al powstaje tylko z a + el." },
      { p: "Kiedy? „W środy” to…", o: ["los miércoles", "el miércoles", "en miércoles", "en los miércoles"], w: "Zwyczaj → los miércoles. Miércoles kończy się na -s, więc l. mnogą widać tylko w rodzajniku." }
    ],
    kafle: ["en", "vais", "el"],
    luki: ["vamos", "los"]
  },

  t11: {
    poziom: 2,
    wzor: "A mi hermano + le + interesan + el fútbol y el baloncesto",
    kroki: [
      { p: "Komu? „Mojego brata” to…", o: ["A mi hermano le", "Mi hermano le", "A mi hermano lo", "Mi hermano"], w: "Interesar działa jak gustar: osoba z a, potem obowiązkowe le." },
      { p: "Co? „Piłka nożna i koszykówka” to…", o: ["el fútbol y el baloncesto", "fútbol y baloncesto", "al fútbol y al baloncesto", "la fútbol y la baloncesto"], w: "Przy interesar sport ma zwykły rodzajnik el. Al pojawia się tylko po jugar." },
      { p: "Jedna czy kilka? Forma interesar:", o: ["interesan", "interesa", "interesas", "intereso"], w: "Dwa sporty połączone y to l. mnoga → interesan. Po polsku mówisz „interesuje”, stąd pułapka." }
    ],
    kafle: ["interesa", "al", "lo"],
    luki: ["le", "interesan"]
  },

  t12: {
    poziom: 2,
    wzor: "¿Qué + hacéis + los fines de semana?",
    kroki: [
      { p: "Kto robi? „Robicie” w Hiszpanii to…", o: ["vosotros", "ustedes", "ellos", "nosotros"], w: "Wy na ty w Hiszpanii to vosotros. Ustedes to forma grzecznościowa: Państwo." },
      { p: "Forma? „Robicie” (hacer, vosotros):", o: ["hacéis", "hacen", "hagáis", "hacís"], w: "Hacer jest nieregularne tylko w yo (hago). Vosotros → hacéis, z akcentem." },
      { p: "Kiedy? „W weekendy” to…", o: ["los fines de semana", "en los fines de semana", "los fin de semanas", "los fines de semanas"], w: "Zwyczaj → l. mnoga z rodzajnikiem, bez en. W l. mnogiej zmienia się tylko fin: los fines de semana." }
    ],
    kafle: ["hacen", "en", "fin"],
    luki: ["hacéis", "fines"]
  },

  t13: {
    poziom: 1,
    wzor: "Siempre + desayuno + a las ocho",
    kroki: [
      { p: "Czasownik? „Jeść śniadanie” to…", o: ["desayunar", "hacer el desayuno", "comer desayuno", "cenar"], w: "Jeść śniadanie to jeden czasownik: desayunar. Hacer el desayuno znaczy przygotować śniadanie." },
      { p: "Forma? „Jem śniadanie” (yo):", o: ["desayuno", "desayuna", "desayunas", "desayunar"], w: "Desayunar jest regularne: yo desayuno. Bez rodzajnika to czasownik, z el to rzeczownik śniadanie." },
      { p: "Kiedy? „O ósmej” to…", o: ["a las ocho", "en las ocho", "a ocho", "las ocho"], w: "Godzina = a las + liczba. Las, bo chodzi o godziny (las horas)." }
    ],
    kafle: ["en", "desayuna", "el"],
    luki: ["desayuno", "las"]
  },

  t14: {
    poziom: 1,
    wzor: "Llevo + la pulsera + en la muñeca",
    kroki: [
      { p: "Forma? „Noszę” (na sobie, yo):", o: ["llevo", "lleva", "llevar", "pongo"], w: "Mieć coś na sobie = llevar, yo → llevo. Pongo znaczy kładę." },
      { p: "Co? „Bransoletkę” to…", o: ["la pulsera", "el pulsera", "pulsera", "a la pulsera"], w: "La pulsera jest żeńska. Rzecz policzalna potrzebuje rodzajnika, a polski biernik nie daje a." },
      { p: "Gdzie? „Na nadgarstku” to…", o: ["en la muñeca", "en el muñeca", "en la mano", "a la muñeca"], w: "Nadgarstek = la muñeca. Miejsce na ciele, gdzie coś nosisz, wprowadza en." }
    ],
    kafle: ["el", "mano", "pongo"],
    luki: ["llevo", "muñeca"]
  },

  t15: {
    poziom: 1,
    wzor: "¿Te + apetece + una ensalada?",
    kroki: [
      { p: "Czasownik? „Mieć ochotę na” to…", o: ["apetecer", "gustar", "importar", "interesar"], w: "Mieć ochotę = apetecer. Działa jak gustar: sałatka „chce się” tobie." },
      { p: "Komu? „Ty” to…", o: ["te", "tú", "ti", "tu"], w: "Ty → te. Tú to podmiot, a przy apetecer podmiotem jest sałatka." },
      { p: "Jedna czy kilka? Forma apetecer:", o: ["apetece", "apeteces", "apetecen", "apetezco"], w: "Una ensalada to jedna rzecz → apetece." }
    ],
    kafle: ["apeteces", "tú", "apetecen"],
    luki: ["te", "apetece"]
  },

  t16: {
    poziom: 2,
    wzor: "Mis padres + montan en bici + todos los días",
    kroki: [
      { p: "Kto robi? „Moi rodzice” to…", o: ["mis padres", "mi padres", "los mis padres", "mis padre"], w: "Padres jest w l. mnogiej, więc zaimek też: mis. Przed mis nie stawiasz rodzajnika." },
      { p: "Czasownik? „Jeździć na rowerze” to…", o: ["montar en bici", "montar a bici", "jugar a la bici", "conducir la bici"], w: "Rower: montar en bici. A pojawia się tylko przy koniu: montar a caballo." },
      { p: "Forma? „Jeżdżą” (montar, ellos):", o: ["montan", "monta", "montamos", "montáis"], w: "Montar jest regularne. Ellos → montan." },
      { p: "Jak często? „Codziennie” to…", o: ["todos los días", "todo el día", "todos días", "cada días"], w: "Codziennie = todos los días. Todo el día znaczy przez cały dzień." }
    ],
    kafle: ["a", "monta", "todo"],
    luki: ["montan", "en", "todos"]
  },

  t17: {
    poziom: 1,
    wzor: "Me + preocupa + mi salud",
    kroki: [
      { p: "Komu? „Mnie” to…", o: ["me", "mi", "yo", "mí"], w: "Preocupar działa jak gustar: zdrowie martwi mnie, więc me. Mi bez akcentu znaczy „mój”." },
      { p: "Co? „Moje zdrowie” to…", o: ["mi salud", "la mi salud", "me salud", "mí salud"], w: "Mi zastępuje rodzajnik, więc bez la. Mi bez akcentu, bo to „moje”." },
      { p: "Jedna czy kilka? Forma preocupar:", o: ["preocupa", "preocupo", "preocupan", "preocupas"], w: "Końcówka zależy od zdrowia. Mi salud to jedna rzecz → preocupa." }
    ],
    kafle: ["la", "preocupo", "yo"],
    luki: ["me", "preocupa"]
  },

  t18: {
    poziom: 3,
    wzor: "Me + cae bien + tu hermano · es + muy simpático",
    kroki: [
      { p: "Czasownik? „Lubię” osobę (sympatia) to…", o: ["caer bien", "gustar", "encantar", "querer"], w: "Sympatia do osoby = caer bien. Me gusta tu hermano znaczy, że brat mi się podoba." },
      { p: "Komu? „Ja lubię” to…", o: ["me", "yo", "mi", "te"], w: "Caer bien działa jak gustar: brat wypada dobrze w moich oczach, więc me." },
      { p: "Jedna osoba czy kilka? Forma caer:", o: ["cae", "caen", "caigo", "caes"], w: "Podmiotem jest tu hermano, jedna osoba → cae. Caigo to forma dla yo." },
      { p: "Kto? „Twojego brata” to…", o: ["tu hermano", "a tu hermano", "tú hermano", "el tu hermano"], w: "Brat jest podmiotem, więc bez a. Tu bez akcentu = twój, tú z akcentem = ty." },
      { p: "Druga część: „jest bardzo sympatyczny” to…", o: ["es muy simpático", "está muy simpático", "es mucho simpático", "es muy simpática"], w: "Cecha charakteru → ser: es. Przed przymiotnikiem stoi muy, a końcówka -o zgadza się z bratem." }
    ],
    kafle: ["caen", "gusta", "está"],
    luki: ["cae", "bien", "es"]
  },

  t19: {
    poziom: 1,
    wzor: "Me + da igual",
    kroki: [
      { p: "Czasownik? „Wszystko mi jedno” to…", o: ["dar igual", "dar vergüenza", "caer igual", "importar igual"], w: "Wszystko jedno = dar igual. Działa jak gustar: me da igual." },
      { p: "Komu? „Mi” to…", o: ["me", "mi", "yo", "mí"], w: "Mi (mnie) → me. Mi bez akcentu znaczy „mój”." },
      { p: "Jedna czy kilka? Forma dar:", o: ["da", "doy", "dan", "das"], w: "Podmiotem jest „to”, jedna rzecz → da. Doy to forma dla yo." }
    ],
    kafle: ["doy", "mi", "es"],
    luki: ["da"]
  },

  t20: {
    poziom: 2,
    wzor: "Me + da vergüenza + cantar + delante de la gente",
    kroki: [
      { p: "Czasownik? „Wstydzę się” to…", o: ["dar vergüenza", "dar igual", "dar miedo", "caer mal"], w: "Wstydzić się = dar vergüenza. Działa jak gustar: śpiewanie budzi we mnie wstyd." },
      { p: "Jedna czy kilka? Forma dar przed cantar:", o: ["me da", "me doy", "yo doy", "me dan"], w: "Ja → me. Podmiotem jest śpiewanie, jedna czynność → da." },
      { p: "Co? „Śpiewać” to…", o: ["cantar", "canto", "a cantar", "de cantar"], w: "Po dar vergüenza idzie sam bezokolicznik, bez przyimka." },
      { p: "Gdzie? „Przy ludziach” to…", o: ["delante de la gente", "delante de las gentes", "delante la gente", "con la gente"], w: "Przy kimś = delante de. La gente jest w l. pojedynczej, choć znaczy „ludzie”." }
    ],
    kafle: ["doy", "gentes", "dan"],
    luki: ["da", "delante"]
  },

  t21: {
    poziom: 1,
    wzor: "¿Te + molesta + la música?",
    kroki: [
      { p: "Czasownik? „Przeszkadzać” to…", o: ["molestar", "preocupar", "doler", "importar"], w: "Przeszkadzać, denerwować = molestar. Działa jak gustar." },
      { p: "Komu? „Ci” to…", o: ["te", "ti", "tú", "tu"], w: "Ci → te. Ti stoi tylko po a: a ti te molesta." },
      { p: "Jedna czy kilka? Forma molestar:", o: ["molesta", "molestas", "molestan", "molesto"], w: "Podmiotem jest la música, jedna rzecz → molesta." }
    ],
    kafle: ["molestas", "tú", "molestan"],
    luki: ["te", "molesta"]
  },

  t22: {
    poziom: 2,
    wzor: "Hago + yoga + dos veces a la semana",
    kroki: [
      { p: "Czasownik? „Uprawiać jogę” to…", o: ["hacer yoga", "jugar al yoga", "hacer el yoga", "jugar yoga"], w: "Jugar dotyczy gier. Joga to ćwiczenia → hacer yoga, bez rodzajnika." },
      { p: "Forma? „Uprawiam” (hacer, yo):", o: ["hago", "hace", "haco", "hacio"], w: "Hacer ma -go w 1. osobie: hago. Pozostałe osoby są regularne." },
      { p: "Jak często? „Dwa razy w tygodniu” to…", o: ["dos veces a la semana", "dos veces en la semana", "dos vez a la semana", "dos veces de la semana"], w: "Ile razy na okres = veces a la semana, al día, al mes. Vez w l. mnogiej zmienia z na c: veces." }
    ],
    kafle: ["juego", "el", "en"],
    luki: ["hago", "veces"]
  },

  t23: {
    poziom: 2,
    wzor: "Mi amigo + juega + al balonmano + los jueves",
    kroki: [
      { p: "Forma? „Gra” (jugar, él):", o: ["juega", "juga", "juego", "jugue"], w: "Jugar zmienia u→ue we wszystkich osobach poza nosotros i vosotros: juega. Juego to forma dla yo." },
      { p: "W co? „W piłkę ręczną” to…", o: ["al balonmano", "el balonmano", "a balonmano", "en balonmano"], w: "Piłka ręczna = el balonmano. Jugar a + el = al balonmano." },
      { p: "Kiedy? „W każdy czwartek” to…", o: ["los jueves", "el jueves", "en jueves", "en los jueves"], w: "Zwyczaj → los jueves. Jueves kończy się na -s, więc l. mnogą widać tylko w rodzajniku." }
    ],
    kafle: ["juego", "el", "en"],
    luki: ["juega", "al", "los"]
  },

  t24: {
    poziom: 1,
    wzor: "Casi nunca + tomo + café",
    kroki: [
      { p: "Jak często? „Rzadko” to…", o: ["casi nunca", "casi siempre", "a menudo", "a veces"], w: "Rzadko = casi nunca (prawie nigdy), też pocas veces. Casi siempre znaczy prawie zawsze." },
      { p: "Forma? „Piję” kawę (tomar, yo):", o: ["tomo", "toma", "tomas", "tomar"], w: "Napić się kawy = tomar café. Tomar jest regularne: tomo." },
      { p: "Rodzajnik? „Kawę” to…", o: ["café", "el café", "la café", "de café"], w: "Kawa jako napój w ogóle, bez konkretnej filiżanki → bez rodzajnika." }
    ],
    kafle: ["toma", "el", "siempre"],
    luki: ["casi", "tomo"]
  },

  t25: {
    poziom: 1,
    wzor: "No + me gusta + madrugar",
    kroki: [
      { p: "Co? „Wcześnie wstawać” jednym słowem to…", o: ["madrugar", "despertar", "dormir", "acostarse"], w: "Madrugar = wstawać wcześnie. Jeden czasownik zastępuje dwa polskie słowa." },
      { p: "Jedna czy kilka? Forma przed madrugar:", o: ["gusta", "gustan", "gusto", "gustas"], w: "Bezokolicznik to zawsze l. pojedyncza → gusta." },
      { p: "Gdzie stoi no?", o: ["No me gusta", "Me no gusta", "Me gusta no", "No gusta me"], w: "No stoi przed zaimkiem. Me i gusta tworzą blok, którego nie rozdzielasz." }
    ],
    kafle: ["gusto", "yo", "gustan"],
    luki: ["madrugar", "no"]
  },

  t26: {
    poziom: 2,
    wzor: "Me + duelen + la garganta y la cabeza",
    kroki: [
      { p: "Komu? „Mnie” przy doler to…", o: ["me", "mi", "yo", "mí"], w: "Doler działa jak gustar: gardło boli mnie, więc me." },
      { p: "Co? „Gardło” to…", o: ["la garganta", "el cuello", "la boca", "el garganta"], w: "Gardło = la garganta. El cuello to szyja." },
      { p: "Jedna czy kilka? Forma doler:", o: ["duelen", "duele", "duelo", "dolen"], w: "Gardło i głowa to dwie rzeczy → duelen. Po polsku mówisz „boli”, stąd pułapka." }
    ],
    kafle: ["duele", "cuello", "mi"],
    luki: ["duelen", "garganta"]
  },

  t27: {
    poziom: 2,
    wzor: "Mi madre + desayuna + una manzana + todos los días",
    kroki: [
      { p: "Czasownik? „Zjeść coś na śniadanie” jednym słowem to…", o: ["desayunar", "almorzar", "merendar", "cenar"], w: "Desayunar + rzecz = zjeść coś na śniadanie. Almorzar to obiad, merendar podwieczorek, cenar kolacja." },
      { p: "Forma? „Je” (desayunar, ella):", o: ["desayuna", "desayuno", "desayunas", "desayunan"], w: "Desayunar jest regularne. Ella → desayuna." },
      { p: "Co? „Jabłko” to…", o: ["una manzana", "un manzana", "manzana", "la manzana"], w: "La manzana jest żeńska. Jakieś jedno jabłko → una manzana." },
      { p: "Jak często? „Codziennie” to…", o: ["todos los días", "todo el día", "todos días", "cada días"], w: "Codziennie = todos los días. Todo el día znaczy przez cały dzień." }
    ],
    kafle: ["desayunas", "un", "todo"],
    luki: ["desayuna", "todos"]
  },

  t28: {
    poziom: 2,
    wzor: "¿Te + gusta + nadar? · Sí, + mucho",
    kroki: [
      { p: "Komu? „Ty lubisz” to…", o: ["te", "tú", "ti", "tu"], w: "Ty → te. Tú to podmiot, a przy gustar podmiotem jest pływanie." },
      { p: "Jedna czy kilka? Forma przed nadar:", o: ["gusta", "gustas", "gustan", "gusto"], w: "Bezokolicznik to zawsze l. pojedyncza → gusta. Gustas znaczyłoby, że ty się komuś podobasz." },
      { p: "„Tak, bardzo” to…", o: ["Sí, mucho", "Sí, muy", "Si, mucho", "Sí, muy mucho"], w: "Samo „bardzo” = mucho. Muy stoi tylko przed przymiotnikiem albo przysłówkiem. Sí z akcentem znaczy tak." }
    ],
    kafle: ["gustas", "muy", "tú"],
    luki: ["gusta", "mucho"]
  },

  t29: {
    poziom: 3,
    wzor: "No me + gustan + las patatas · A mí + tampoco",
    kroki: [
      { p: "Co? „Ziemniaków” to…", o: ["las patatas", "patatas", "de patatas", "los patatas"], w: "Przy gustar rzecz zawsze ma rodzajnik. Polski dopełniacz (ziemniaków) nie daje de." },
      { p: "Jedna czy kilka? Forma gustar:", o: ["gustan", "gusta", "gusto", "gustamos"], w: "Las patatas to l. mnoga → gustan." },
      { p: "Gdzie stoi no?", o: ["No me gustan", "Me no gustan", "Me gustan no", "No gustan me"], w: "No stoi przed zaimkiem. Blok me gustan zostaje w całości." },
      { p: "Odpowiedź: „Ja też nie” to…", o: ["A mí tampoco", "Yo tampoco", "A mí también", "A mi tampoco"], w: "Przy gustar odpowiadasz z a mí, z akcentem. Zgoda z przeczeniem = tampoco." }
    ],
    kafle: ["gusta", "yo", "también"],
    luki: ["gustan", "mí", "tampoco"]
  },

  t30: {
    poziom: 2,
    wzor: "Los viernes + jugamos + al voleibol + en la playa",
    kroki: [
      { p: "Kiedy? „W piątki” to…", o: ["los viernes", "el viernes", "en viernes", "en los viernes"], w: "Zwyczaj → los viernes. Viernes ma już -s, więc zmienia się tylko rodzajnik." },
      { p: "Forma? „Gramy” (jugar, nosotros):", o: ["jugamos", "juegamos", "juegan", "juego"], w: "W nosotros jugar zostaje bez zmiany u→ue: jugamos." },
      { p: "W co? „W siatkówkę” to…", o: ["al voleibol", "el voleibol", "a la voleibol", "en voleibol"], w: "El voleibol jest męski, choć siatkówka jest żeńska. Jugar a + el = al voleibol." },
      { p: "Gdzie? „Na plaży” to…", o: ["en la playa", "a la playa", "en playa", "al playa"], w: "Miejsce, w którym coś robisz = en. A la playa to kierunek: idziesz na plażę." }
    ],
    kafle: ["juegamos", "el", "a"],
    luki: ["jugamos", "al", "en"]
  },

  t31: {
    poziom: 2,
    wzor: "Mi abuelo + suele + cenar + a las nueve",
    kroki: [
      { p: "Czasownik? „Zwykle coś robić” to…", o: ["soler", "saber", "tener", "poder"], w: "Soler + bezokolicznik = zwykle coś robić. Odmieniasz tylko soler." },
      { p: "Forma? „Zwykle” (soler, él):", o: ["suele", "sole", "suelo", "suelen"], w: "Soler zmienia o→ue: suele. Suelo to forma dla yo, a podmiotem jest dziadek." },
      { p: "Co dalej? „Je kolację” po suele to…", o: ["cenar", "cena", "come la cena", "a cenar"], w: "Po soler idzie sam bezokolicznik. Jeść kolację to jedno słowo: cenar." },
      { p: "Kiedy? „O dziewiątej” to…", o: ["a las nueve", "en las nueve", "a nueve", "a la nueve"], w: "Godzina = a las + liczba. Las, bo chodzi o godziny (las horas)." }
    ],
    kafle: ["suelo", "en", "suelen"],
    luki: ["suele", "cenar"]
  },

  t32: {
    poziom: 3,
    wzor: "Me + encantan + las cerezas · pero no me + gustan + las ciruelas",
    kroki: [
      { p: "Komu? „Uwielbiam” zaczyna się od…", o: ["me", "yo", "mi", "te"], w: "Encantar działa jak gustar: czereśnie zachwycają mnie, więc me." },
      { p: "Jedna czy kilka? „Czereśnie” to…", o: ["encantan las cerezas", "encanta las cerezas", "encantan cerezas", "encanto las cerezas"], w: "Las cerezas to l. mnoga → encantan. Rodzajnik przy rzeczy jest obowiązkowy." },
      { p: "Jedna czy kilka? „Śliwek” to…", o: ["gustan las ciruelas", "gusta las ciruelas", "gustan ciruelas", "gustan de ciruelas"], w: "Las ciruelas to l. mnoga → gustan. Polski dopełniacz (śliwek) nie daje de." },
      { p: "Gdzie stoi no w drugiej części?", o: ["pero no me gustan", "pero me no gustan", "no pero me gustan", "pero me gustan no"], w: "Pero otwiera drugą część. No stoi zaraz za nim, przed zaimkiem me." }
    ],
    kafle: ["encanta", "gusta", "mi"],
    luki: ["encantan", "no", "gustan"]
  },

  t33: {
    poziom: 2,
    wzor: "Llevo + el reloj + en la muñeca izquierda",
    kroki: [
      { p: "Forma? „Noszę” (llevar, yo):", o: ["llevo", "lleva", "llevar", "pongo"], w: "Mieć coś na sobie = llevar, yo → llevo." },
      { p: "Gdzie postawić? Zdanie zaczynasz od…", o: ["Llevo el reloj", "El reloj llevo", "Reloj llevo", "Llevo reloj el"], w: "Polski szyk (zegarek noszę) tu nie działa. Zdanie zaczyna się od czasownika: llevo el reloj." },
      { p: "Gdzie? „Na lewym nadgarstku” to…", o: ["en la muñeca izquierda", "en la izquierda muñeca", "en la muñeca izquierdo", "en el muñeca izquierdo"], w: "Przymiotnik stoi za rzeczownikiem. La muñeca jest żeńska → izquierda." }
    ],
    kafle: ["izquierdo", "pongo", "lleva"],
    luki: ["llevo", "izquierda"]
  },

  t34: {
    poziom: 3,
    wzor: "Como + muchas verduras · porque + son + sanas",
    kroki: [
      { p: "Forma? „Jem” (comer, yo):", o: ["como", "come", "comes", "comer"], w: "Comer jest regularne: yo como." },
      { p: "„Dużo warzyw” to…", o: ["muchas verduras", "mucho verduras", "muchas de verduras", "muchos verduras"], w: "Mucho zgadza się z rzeczownikiem: las verduras → muchas. Polski dopełniacz nie daje de." },
      { p: "„Bo” to…", o: ["porque", "por qué", "porqué", "pero"], w: "Bo = porque, razem i bez akcentu. Por qué to pytanie „dlaczego”." },
      { p: "Ser czy estar? „Są” (cecha):", o: ["son", "están", "es", "somos"], w: "Bycie zdrowym to cecha warzyw → ser. Verduras w l. mnogiej → son." },
      { p: "„Zdrowe” w zgodzie z verduras to…", o: ["sanas", "sanos", "sana", "sano"], w: "Przymiotnik zgadza się z las verduras: rodzaj żeński, l. mnoga → sanas." }
    ],
    kafle: ["mucho", "están", "sanos"],
    luki: ["muchas", "son", "sanas"]
  },

  t35: {
    poziom: 2,
    wzor: "¿A vosotros también + os + interesa + el deporte?",
    kroki: [
      { p: "Komu? „Wy” przy interesar to…", o: ["os", "vosotros", "les", "nos"], w: "Wy → os. Interesar działa jak gustar, polskie „się” znika." },
      { p: "Gdzie postawić „też”?", o: ["A vosotros también os", "Vosotros también os", "Os también", "También vosotros os"], w: "Osoba przy interesar stoi z a: a vosotros. También idzie zaraz za nią, przed os." },
      { p: "Co? „Sportem” to…", o: ["el deporte", "deporte", "del deporte", "con el deporte"], w: "Sport jest podmiotem, więc ma zwykły rodzajnik el. Polski narzędnik nie daje przyimka." },
      { p: "Jedna czy kilka? Forma interesar:", o: ["interesa", "interesáis", "interesan", "interesas"], w: "Sport ogólnie to jedna rzecz → interesa. Wy nie wpływacie na końcówkę." }
    ],
    kafle: ["interesáis", "les", "del"],
    luki: ["también", "os", "interesa"]
  },

  t36: {
    poziom: 2,
    wzor: "A mi hermano + le + apetece + ir al gimnasio",
    kroki: [
      { p: "Komu? „Mój brat” przy apetecer to…", o: ["A mi hermano le", "Mi hermano le", "A mi hermano lo", "Mi hermano"], w: "Apetecer działa jak gustar: osoba z a, potem obowiązkowe le." },
      { p: "Jedna czy kilka? Forma przed ir:", o: ["apetece", "apetecen", "apetezco", "apetecemos"], w: "Bezokolicznik ir to zawsze l. pojedyncza → apetece." },
      { p: "Dokąd? „Na siłownię” to…", o: ["al gimnasio", "a el gimnasio", "en el gimnasio", "a gimnasio"], w: "Ir a + el gimnasio = al gimnasio. En oznacza miejsce, a tu chodzi o kierunek." }
    ],
    kafle: ["apetecen", "en", "lo"],
    luki: ["le", "apetece", "al"]
  },

  t37: {
    poziom: 2,
    wzor: "De vez en cuando + tomo + zumo de naranja",
    kroki: [
      { p: "Jak często? „Od czasu do czasu” to…", o: ["de vez en cuando", "de vez a vez", "a vez en cuando", "de veces en cuando"], w: "To stałe wyrażenie: de vez en cuando. Uczysz się go w całości." },
      { p: "Forma? „Piję” (tomar, yo):", o: ["tomo", "toma", "tomas", "tomar"], w: "Pić coś = tomar. Tomar jest regularne: yo tomo." },
      { p: "„Sok pomarańczowy” to…", o: ["zumo de naranja", "zumo naranja", "naranja zumo", "zumo de la naranja"], w: "Polski przymiotnik (pomarańczowy) zamieniasz na de + rzeczownik bez rodzajnika: zumo de naranja." }
    ],
    kafle: ["toma", "veces", "a"],
    luki: ["vez", "tomo"]
  },

  t38: {
    poziom: 2,
    wzor: "Nos + caen bien + vuestros amigos",
    kroki: [
      { p: "Czasownik? „Lubić” ludzi to…", o: ["caer bien", "gustar", "encantar", "querer"], w: "Sympatia do ludzi = caer bien. Gustar przy osobach znaczy „podobać się”." },
      { p: "Komu? „My” to…", o: ["nos", "nosotros", "os", "me"], w: "My → nos. Caer bien działa jak gustar: przyjaciele wypadają dobrze w naszych oczach." },
      { p: "Jedna osoba czy kilka? Forma caer:", o: ["caen", "cae", "caemos", "caéis"], w: "Podmiotem są vuestros amigos, l. mnoga → caen. Caemos byłoby, gdyby to nas ktoś lubił." },
      { p: "Kto? „Waszych przyjaciół” to…", o: ["vuestros amigos", "a vuestros amigos", "sus amigos", "vosotros amigos"], w: "Przyjaciele są podmiotem, więc bez a. Wasz w l. mnogiej → vuestros." }
    ],
    kafle: ["caemos", "os", "vosotros"],
    luki: ["caen", "vuestros"]
  },

  t39: {
    poziom: 2,
    wzor: "No + como + carne · porque + soy + vegetariano",
    kroki: [
      { p: "Co? „Mięsa” po „nie jem” to…", o: ["carne", "la carne", "de carne", "carnes"], w: "Mięso jako jedzenie w ogóle → bez rodzajnika. Polski dopełniacz po „nie” nie daje de." },
      { p: "Ser czy estar? „Jestem wegetarianinem”:", o: ["soy", "estoy", "es", "tengo"], w: "Wegetarianizm to cecha, a nie chwilowy stan → ser: soy." },
      { p: "Rodzajnik? „Wegetarianinem” to…", o: ["vegetariano", "un vegetariano", "el vegetariano", "de vegetariano"], w: "Po ser przy diecie, zawodzie i narodowości nie ma un: soy vegetariano. Polski narzędnik też znika." }
    ],
    kafle: ["estoy", "la", "un"],
    luki: ["carne", "soy"]
  },

  t40: {
    poziom: 3,
    wzor: "Mi novia + juega + al ajedrez · y yo + practico + boxeo",
    kroki: [
      { p: "Forma? „Gra” (jugar, ella):", o: ["juega", "juga", "jugue", "juegas"], w: "Jugar zmienia u→ue: juega." },
      { p: "W co? „W szachy” to…", o: ["al ajedrez", "a los ajedreces", "el ajedrez", "en ajedrez"], w: "Szachy po hiszpańsku są w l. pojedynczej: el ajedrez. Jugar a + el = al ajedrez." },
      { p: "„A ja” to…", o: ["y yo", "a yo", "a mí", "e yo"], w: "Polskie „a” przy zestawieniu dwóch osób to y. Y zmienia się w e tylko przed i- i hi-." },
      { p: "Czasownik? „Trenuję” boks to…", o: ["practico", "juego", "práctico", "practica"], w: "Boks to nie gra, więc bez jugar. Practicar, yo → practico. Práctico z akcentem to przymiotnik „praktyczny”." },
      { p: "Przyimek? „Boks” po practico to…", o: ["boxeo", "al boxeo", "a boxeo", "de boxeo"], w: "Al stoi tylko po jugar. Practicar łączy się bezpośrednio: practico boxeo." }
    ],
    kafle: ["juego", "a", "ajedreces"],
    luki: ["juega", "al", "practico"]
  }
};

// Własne zdania: od łatwych do trudnych. lista = checklista do odhaczenia po napisaniu.
window.WLASNE = [
  { id: "w01", zadanie: "Napisz, co lubisz jeść (jedna rzecz).", wzor: "Me gusta el chocolate.", lista: ["Zaimek me, bez „yo”.", "gusta, bo jedna rzecz.", "Rodzajnik przed rzeczą: el / la."] },
  { id: "w02", zadanie: "Napisz, jakich owoców nie lubisz (l. mnoga).", wzor: "No me gustan las cerezas.", lista: ["No przed me.", "gustan, bo rzecz w l. mnogiej.", "Rodzajnik las / los, bez de."] },
  { id: "w03", zadanie: "Napisz, co lubisz robić (jedna albo dwie czynności).", wzor: "Me gusta nadar y correr.", lista: ["Po gusta stoi bezokolicznik.", "Bezokolicznik daje gusta, także gdy są dwa.", "Bez rodzajnika przed bezokolicznikiem."] },
  { id: "w04", zadanie: "Napisz, co cię boli (jedna część ciała).", wzor: "Me duele la cabeza.", lista: ["doler jak gustar: me duele.", "Rodzajnik przy części ciała, bez mi: me duele la cabeza.", "Plecy = la espalda, więc też duele."] },
  { id: "w05", zadanie: "Napisz, że bolą cię dwie części ciała.", wzor: "Me duelen la garganta y la cabeza.", lista: ["duelen, bo rzeczy są dwie.", "Każda część ciała ma swój rodzajnik.", "Po polsku „boli”, po hiszpańsku i tak duelen."] },
  { id: "w06", zadanie: "Napisz, na co masz teraz ochotę.", wzor: "Me apetece un helado.", lista: ["apetecer jak gustar: me apetece.", "L. mnoga daje apetecen: me apetecen unas fresas.", "Bezokolicznik daje apetece: me apetece nadar."] },
  { id: "w07", zadanie: "Zapytaj kolegę, czy interesuje się jakimś sportem.", wzor: "¿Te interesa el baloncesto?", lista: ["te, bez „tú”.", "Polskie „się” znika.", "Sport z rodzajnikiem: el baloncesto.", "Dwa sporty → interesan."] },
  { id: "w08", zadanie: "Napisz, co uwielbia ktoś z twojej rodziny.", wzor: "A mi hermana le encantan las fresas.", lista: ["Osoba z a: a mi hermana.", "Zaimek le zostaje, choć osoba już padła.", "encanta albo encantan zależnie od rzeczy.", "Encantar bez mucho."] },
  { id: "w09", zadanie: "Napisz, jak często uprawiasz sport.", wzor: "Hago deporte tres veces a la semana.", lista: ["hacer w yo: hago.", "deporte bez rodzajnika.", "Ile razy: veces a la semana / al día / al mes."] },
  { id: "w10", zadanie: "Napisz, w co grasz i w jaki dzień tygodnia.", wzor: "Juego al pádel los sábados.", lista: ["jugar u→ue: juego.", "jugar a + el = al.", "Zwyczaj: los sábados, bez en."] },
  { id: "w11", zadanie: "Napisz, co nosisz i na jakiej części ciała.", wzor: "Llevo el reloj en la muñeca.", lista: ["llevar w yo: llevo.", "en + rodzajnik + część ciała.", "Nadgarstek = la muñeca, szyja = el cuello."] },
  { id: "w12", zadanie: "Napisz, czego nigdy nie jesz.", wzor: "Nunca como carne.", lista: ["Nunca przed czasownikiem, bez no.", "Wersja z no: No como nunca carne.", "Jedzenie w ogóle bez rodzajnika."] },
  { id: "w13", zadanie: "Napisz, o której zwykle jesz kolację.", wzor: "Suelo cenar a las nueve.", lista: ["soler o→ue: suelo.", "Po suelo bezokolicznik: cenar.", "Godzina: a las + liczba."] },
  { id: "w14", zadanie: "Napisz, co wolisz: herbatę czy kawę.", wzor: "Prefiero el té.", lista: ["preferir e→ie: prefiero.", "Zwykły czasownik, bez me.", "té z akcentem = herbata."] },
  { id: "w15", zadanie: "Zgódź się ze zdaniem „No me gusta el pescado.”", wzor: "A mí tampoco.", lista: ["Przy gustar odpowiedź z a mí.", "Przeczenie + zgoda = tampoco.", "mí z akcentem."] },
  { id: "w16", zadanie: "Zgódź się ze zdaniem „Odio el brócoli.”", wzor: "Yo también.", lista: ["Odiar to zwykły czasownik: yo odio.", "Zwykły czasownik → yo, bez a mí.", "Twierdzenie + zgoda = también."] },
  { id: "w17", zadanie: "Napisz, kogo lubisz (sympatia) i dlaczego.", wzor: "Me caen bien mis compañeros, son muy simpáticos.", lista: ["Sympatia = caer bien. Gustar przy osobie znaczy „podobać się”.", "cae albo caen zależnie od liczby osób.", "Cecha: ser → es / son.", "Przymiotnik zgodny z osobami: simpáticos."] },
  { id: "w18", zadanie: "Napisz, co uwielbiasz, a czego nie lubisz (dwie części z pero).", wzor: "Me encanta la fruta, pero no me gustan las verduras.", lista: ["Każda część ma swój zaimek me.", "No przed me w drugiej części.", "Każdy czasownik zgadza się ze swoją rzeczą."] },
  { id: "w19", zadanie: "Napisz, co robisz w weekendy (dwie czynności, jedna z częstotliwością).", wzor: "Los fines de semana salgo a correr y a veces voy al gimnasio.", lista: ["salir → salgo, ir → voy.", "Los fines de semana, bez en.", "ir a + el = al."] },
  { id: "w20", zadanie: "Opisz kogoś z rodziny: jaki sport, w jaki dzień i co go potem boli.", wzor: "Mi padre juega al fútbol los domingos y después le duelen las piernas.", lista: ["juega: u→ue w 3. osobie.", "al fútbol, los domingos.", "le = on (tata), duelen = nogi w l. mnogiej.", "W drugiej części wystarczy le."] }
];
