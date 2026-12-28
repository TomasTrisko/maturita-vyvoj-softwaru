Object.assign(window.depth, {
  "12": {
    "blocks": [
      [
        "Od zadání k hrubé síle",
        "U každé úlohy si nejdřív určím, co dostanu na vstupu, co má být výsledkem a jak ověřím jeho správnost. Když mám z nabízených kroužků sestavit rozvrh, mohu hledat libovolnou přípustnou kombinaci, největší počet kroužků nebo největší součet jejich bodových hodnot. Každý cíl může vést k jiné odpovědi. Hrubá síla vygeneruje všechny možnosti, vyřadí nepřípustné a porovná zbytek. U n kroužků mám pro každý dvě volby, zařadit nebo nezařadit. Celkem tedy projdu 2ⁿ podmnožin a navíc zaplatím čas za jejich kontrolu. U deseti kroužků je to 1 024 možností, u třiceti přes miliardu. Pro malé vstupy tak získám užitečný vzorový výsledek pro testování rychlejší metody."
      ],
      [
        "Rekurze a návrat z volání",
        "Při rekurzi vyjádřím výsledek pomocí stejné úlohy nad jednodušším vstupem. U součtu čísel od jedné do n platí S(n) = n + S(n − 1) a S(0) = 0. Předpokládám celé nezáporné n. Pro trojku nejprve čeká volání pro 3 na výsledek pro 2, to čeká na 1 a poslední na 0. Až při návratu vzniknou hodnoty 0, 1, 3 a 6. Každé nedokončené volání si na zásobníku drží svůj stav, proto zde potřebuju lineární paměť. Cyklus s průběžným součtem vystačí s konstantním počtem proměnných. U rekurze vždy ukážu základní případ i důvod, proč se k němu každý povolený vstup po konečném počtu kroků dostane."
      ],
      [
        "Rozděl a panuj",
        "Strategie rozděl a panuj má tři fáze. Nejprve rozdělím problém na menší podproblémy, každý vyřeším a dílčí výsledky spojím. Při řazení sléváním rozdělím [7, 2, 5, 1] na dvě dvojice a nakonec na jednotlivé prvky. Samotný prvek už je seřazený. Slitím získám [2, 7] a [1, 5]. Z čel těchto dvou seznamů postupně odebírám menší prvek, až dostanu [1, 2, 5, 7]. Správnost plyne z toho, že nejmenší dosud neodebraný prvek musí ležet na čele některého seznamu. Na každé úrovni stromu zpracovávám dohromady n prvků. Půlením vzniká přibližně log₂ n úrovní, takže čas roste jako n log n. Samotné rekurzivní volání takovou časovou složitost nezaručuje."
      ],
      [
        "Kdy se vyplatí hladová volba",
        "Hladový algoritmus vybírá v daném okamžiku nejlepší dostupnou možnost podle určitého pravidla a rozhodnutí už nemění. Musím zdůvodnit, proč si tím nezavřu cestu k optimu. Chci například obsadit jednu učebnu co nejvíce přednáškami bez překryvu. Seřadím je podle konce a přijmu každou, jejíž začátek neleží před koncem poslední přijaté. Vezmu si libovolný optimální rozvrh. Když jeho první přednášku nahradím tou, která končí nejdřív, žádná další se neposune ani nevypadne. Stejnou úvahu použiju na zbývající čas. Tím jsem zdůvodnil správnost pomocí výměny. Kdyby ale každá přednáška měla jinou hodnotu a cílem byl nejvyšší zisk, výměna by už nemusela zachovat celkovou hodnotu."
      ],
      [
        "U tabule porovnej dvě řešení vracení mincí",
        "Mám neomezeně mincí v hodnotách 1, 3 a 4 a chci vrátit 6 co nejmenším počtem kusů. Hladově vezmu 4, potom dvakrát 1. Dvě trojky jsou lepší, takže jediný protipříklad vyvrátil obecnou správnost pravidla. Nakreslím tabulku pro částky 0 až 6. Nula potřebuje nula mincí. U každé další částky vyzkouším všechny možné poslední mince a k nejlepšímu výsledku pro zbytek přičtu jedničku. Dostanu postupně 0, 1, 2, 1, 1, 2, 2. Tento postup se jmenuje dynamické programování. Shodné podproblémy počítám pouze jednou. Pro částku S a k hodnot mincí potřebuji O(S·k) času a O(S) paměti. Na závěr vysvětlím, co vrátím pro nedosažitelnou částku."
      ]
    ],
    "examples": [
      [
        "Hladový výběr přednášek · JavaScript",
        "function rozvrh(akce) {\n  const vybrane = [];\n  let konec = -Infinity;\n  for (const [od, doKdy] of [...akce].sort((a,b) => a[1]-b[1])) {\n    if (od >= konec) {\n      vybrane.push([od, doKdy]);\n      konec = doKdy;\n    }\n  }\n  return vybrane;\n}\nconsole.log(rozvrh([[8,12], [8,9], [9,11], [10,13]]));",
        "Vyberu 8–9 a 9–11. Navazující akce se smějí dotýkat. Kopie chrání původní pořadí vstupu. Po seřazení stačí jeden průchod."
      ],
      [
        "Minimum mincí · JavaScript",
        "function minimum(suma, mince) {\n  const dp = Array(suma + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let s = 1; s <= suma; s++) {\n    for (const m of mince) {\n      if (s >= m) dp[s] = Math.min(dp[s], 1 + dp[s-m]);\n    }\n  }\n  return Number.isFinite(dp[suma]) ? dp[suma] : null;\n}\nconsole.log(minimum(6, [1,3,4]), minimum(5, [2,4]));",
        "Počítám s kladnými celými hodnotami mincí a nezápornou celou částkou. Výsledky jsou 2 a null. Nekonečno uvnitř tabulky znamená, že k částce zatím neznám cestu."
      ]
    ],
    "oral": [
      [
        "Je rekurze vždy pomalá?",
        "Rozhoduje počet a velikost volání. Vyvážený strom projdu rekurzivně jednou za lineární čas vzhledem k počtu uzlů."
      ],
      [
        "Čím se liší backtracking od úplného výčtu?",
        "Když už částečný rozvrh obsahuje překryv, další přidávání jej nespraví. Celou tuto větev proto přeskočím. Nejhorší případ může stále být exponenciální."
      ],
      [
        "Jak poznáš překrývající se podproblémy?",
        "U vracení šesti mincemi dojdu ke zbytku dva odebráním čtyřky i odebráním trojky a jedničky. Výsledek pro dvojku můžu znovu použít."
      ],
      [
        "Co je memoizace?",
        "Rekurzivní funkce si pod klíčem ze vstupních parametrů uloží vypočtený výsledek. Při dalším stejném dotazu ho přečte bez opakování práce."
      ],
      [
        "Proč nestačí vybírat nejkratší přednášku?",
        "Krátká přednáška 9–11 blokuje obě navazující přednášky 7–10 a 10–13. Výběrem dvou delších získám vyšší počet."
      ],
      [
        "Jak z tabulky zjistíš konkrétní mince?",
        "U každé částky si zapamatuju minci, která vedla k nejlepšímu výsledku. Od cíle tuto minci opakovaně odečítám až k nule."
      ]
    ]
  },
  "13": {
    "blocks": [
      [
        "Co přesně znamená seřadit data",
        "Začnu seznamem výsledků závodu. Každý záznam má jméno, startovní číslo a čas. Klíčem pro řazení bude čas v milisekundách. Výsledek musí obsahovat stejné záznamy ve stejném počtu jako vstup a čas následujícího závodníka nesmí být menší než čas předchozího. Při shodě může rozhodovat další klíč, třeba startovní číslo. Jestliže mají stejně rychlí závodníci zůstat v původním pořadí, potřebuji stabilní řazení. Stabilitu názorně ukážu na dvojici různých jmen se stejným časem. Při výběru algoritmu mě vedle počtu porovnání zajímá také množství přesouvaných dat a pomocná paměť. Řazení na místě mění vstupní pole a typicky vystačí s několika pomocnými proměnnými. Při měření výkonu porovnám také velikosti vstupů a jejich počáteční uspořádání."
      ],
      [
        "Tři jednoduché třídicí algoritmy",
        "U řazení výběrem najdu minimum a prohodím ho s prvním prvkem. Na zbytku postup opakuji. Po prvním průchodu je tedy minimum na konečné pozici. Celkem udělám n(n − 1)/2 porovnání i na seřazených datech, ale nejvýše n − 1 výměn. Bublinkové řazení místo toho prochází sousední dvojice a prohazuje špatně uspořádané hodnoty. Při průchodu zleva doprava se maximum přesune na pravý okraj. Průchod bez výměny dovoluje skončit. Při řazení vkládáním udržuji seřazený začátek jako karty v ruce. Další kartu zasunu mezi ně posunem větších hodnot doprava. Všechny tři metody mají kvadratický nejhorší případ. Vkládání zvládne téměř uspořádaná data s malým počtem posunů velmi rychle."
      ],
      [
        "Jak se liší merge sort a quicksort",
        "Merge sort nejprve rozdělí pole podle polohy přesně na poloviny, případně o jeden prvek nestejné. Vlastní porovnávání přichází při slévání seřazených částí. Při shodě beru prvek z levé poloviny jako první, čímž zachovám stabilitu. U polí typicky potřebuji pomocné pole velikosti n a čas O(n log n). Quicksort nejprve zvolí hodnotu zvanou pivot. Prvky rozdělí například do tří skupin podle toho, zda jsou menší, stejné nebo větší. Menší a větší část seřadí rekurzivně. Náhodný výběr pivota vede k očekávanému času O(n log n). Pokud ale opakovaně vybírám nejmenší prvek mezi různými hodnotami, zůstává pokaždé téměř celý problém a čas vzroste na O(n²)."
      ],
      [
        "Vyhledávání a podmínka správnosti",
        "Lineární hledání postupuje od začátku seznamu, dokud nenajde shodu nebo nedojde na konec. Funguje i na neuspořádaných datech. Při binárním hledání v poli seřazeném vzestupně si vymezím oblast možných výskytů dvěma indexy. Je-li hodnota uprostřed menší než hledaná, všechno vlevo včetně středu je příliš malé. Obdobně vyloučím pravou stranu, když je prostřední hodnota větší. Po každém neúspěšném porovnání zbude nejvýše polovina předchozí oblasti. Proto stačí pro milion prvků přibližně dvacet porovnání se středy. Čas O(log n) předpokládá, že umím v konstantním čase přímo přistoupit k prostřednímu prvku. U spojového seznamu bych k němu musel postupně přejít přes předchozí uzly. Na prázdném vstupu okamžitě ohlásím neúspěch."
      ],
      [
        "U tabule najdi první výskyt",
        "Na pole [7, 2, 5, 2] použiju vkládání. Nejprve posunu sedmičku a vložím dvojku. Pak zasunu pětku před sedmičku. Nakonec posunu sedmičku i pětku a druhou dvojku nechám za první. Výsledek je [2, 2, 5, 7]. Chci najít první dvojku, takže po shodě nesmím okamžitě vrátit výsledek. Použiju interval s pravým koncem mimo prohledávané prvky. Nejprve zkoumám index 2, kde je 5, a posunu pravou mez na 2. Na indexu 1 je 2, posunu mez na 1. Totéž udělám na indexu 0. Meze se setkaly na nule. Ověřím tam shodu. Potom stejný postup předvedu pro chybějící trojku, která by se vkládala před pětku."
      ]
    ],
    "examples": [
      [
        "Stabilní vkládání · JavaScript",
        "function vlozenim(a) {\n  for (let i=1; i<a.length; i++) {\n    const x = a[i];\n    let j = i;\n    while (j > 0 && a[j-1] > x) {\n      a[j] = a[j-1];\n      j--;\n    }\n    a[j] = x;\n  }\n  return a;\n}\nconsole.log(vlozenim([7,2,5,2]));",
        "Výstup je [2, 2, 5, 7]. Proměnná x uchová vkládanou hodnotu, jejíž původní místo přepíšu. Ostrá nerovnost zabrání přeskočení stejné hodnoty."
      ],
      [
        "První výskyt · JavaScript",
        "function prvni(a, x) {\n  let l = 0, r = a.length;\n  while (l < r) {\n    const m = l + Math.floor((r-l)/2);\n    if (a[m] < x) l = m+1;\n    else r = m;\n  }\n  return l < a.length && a[l] === x ? l : -1;\n}\nconsole.log(prvni([2,2,5,7],2), prvni([],2));",
        "Vrátí 0 a −1. Vlevo od l jsou jen menší hodnoty, od r dál jen hodnoty větší nebo stejné. Po skončení je l první možná pozice hledané hodnoty."
      ]
    ],
    "oral": [
      [
        "Jak se může porušit stabilita při výběru?",
        "U [2A, 2B, 1] prohodím jedničku s 2A. Stejné klíče pak mají pořadí 2B, 2A."
      ],
      [
        "Kdy se vyplatí řadit před hledáním?",
        "Pro jeden dotaz obvykle stačí lineární průchod. Při q dotazech do neměnného pole porovnám O(qn) s O(n log n + q log n)."
      ],
      [
        "Může být řazení rychlejší než n log n?",
        "Ano, pokud využiju znalost klíčů. Pro celočíselné známky 1 až 5 spočítám četnosti v pěti přihrádkách a hodnoty vypíšu za lineární čas."
      ],
      [
        "Proč se binární hledání může zacyklit?",
        "Kdybych při a[m] < x nastavil l = m, u jediného zbývajícího prvku se levá mez nezmění. Nastavím l = m + 1."
      ],
      [
        "Co udělá JavaScript s [2, 10].sort()?",
        "Výchozí porovnání používá řetězcové reprezentace, takže dostanu [10, 2]. Pro vzestupná čísla předám funkci (a,b) => a-b."
      ],
      [
        "Kdy se u řazení vkládáním nejvíc posouvá?",
        "U přísně klesajícího vstupu musí každý nový prvek před všechny předchozí. Součet počtů posunů je n(n − 1)/2."
      ]
    ]
  },
  "14": {
    "blocks": [
      [
        "Jak převést mapu na graf",
        "Graf G = (V, E) popisuje objekty pomocí vrcholů a vztahy mezi nimi pomocí hran. Na mapě mohou vrcholy představovat křižovatky a hrany úseky silnic. Umístění vrcholů na papíře je vedlejší, podstatné je jejich propojení. Křížení dvou hran na obrázku automaticky nevytvoří vrchol, což odpovídá třeba nadjezdu. Obousměrnou silnici mohu popsat neorientovanou hranou, jednosměrku hranou orientovanou. Pokud v každém směru trvá cesta jinak dlouho, použiju dvě opačné orientované hrany s různými vahami. Váha může vyjadřovat vzdálenost, čas nebo cenu. Výběrem váhy určuji, co přesně znamená nejlepší trasa. V jednoduchém neorientovaném grafu nepřipouštím smyčky ani souběžné hrany mezi stejnými vrcholy. Izolovaná křižovatka může v modelu existovat i bez sousedů."
      ],
      [
        "Stupně, souvislost a stromy",
        "Stupeň vrcholu v neorientovaném grafu udává počet konců hran u tohoto vrcholu. Každá hrana má dva konce, proto součet stupňů všech vrcholů vyjde dvojnásobkem počtu hran. U orientovaného grafu rozlišuji vstupní a výstupní stupeň. Cesta spojuje vrcholy pomocí navazujících hran bez opakování vrcholů. Cyklus se vrací do výchozího vrcholu. Neorientovaný graf je souvislý, když se z každého vrcholu dostanu do každého dalšího. Jeho maximální souvislé části jsou komponenty. Strom je souvislý neorientovaný graf bez cyklů. Mezi libovolnými dvěma vrcholy má právě jednu cestu, protože dvě různé cesty by vytvořily cyklus. Strom o n vrcholech má n − 1 hran. Odebrání libovolné hrany jej rozdělí."
      ],
      [
        "Uložení grafu v programu",
        "Matici sousednosti nakreslím jako čtvercovou tabulku. Řádek určuje odkud jedu a sloupec kam. U neohodnoceného grafu stačí jednička pro existující hranu a nula pro chybějící. U ohodnoceného grafu může být nula platná cena, takže chybějící spojení označím například nekonečnem. U neorientovaného grafu je matice symetrická podle hlavní diagonály. Konkrétní hranu ověřím jediným přístupem, avšak pro vypsání sousedů musím projít celý řádek. Pro deset tisíc vrcholů vznikne sto milionů políček. Je-li hran málo, vyplatí se seznam sousedů. U každého vrcholu uchovává jen skutečná spojení, případně dvojice soused a váha. Paměť roste jako O(|V| + |E|). Neorientovanou hranu zapíšu do obou seznamů."
      ],
      [
        "Průchod do šířky a do hloubky",
        "BFS zpracovává vrcholy v pořadí objevení pomocí fronty. Začínám zdrojem ve vzdálenosti nula. Nejdříve objevím jeho sousedy, potom vrcholy vzdálené dvě hrany a tak dál. Při prvním vložení do fronty vrchol označím a zapíšu jeho předchůdce. Díky pořadí vrstev už k němu nenajdu cestu s méně hranami. DFS naopak sleduje jednu větev tak daleko, jak může, a potom se vrací k poslednímu rozcestí. Využívá zásobník nebo rekurzi. Hodí se pro zjišťování dosažitelnosti a hledání komponent. Při uložení seznamy sousedů projdu v obou případech celý graf za O(|V| + |E|). U nesouvislého grafu musím zahájit nový průchod z každého dosud nenavštíveného zbytku."
      ],
      [
        "U tabule najdi nejrychlejší cestu",
        "Nakreslím orientované spoje A→B za 8 minut, A→C za 2, C→B za 3, C→D za 9 a B→D za 1. Dijkstrův algoritmus nastaví zdroji nulu, ostatním nekonečno. Z nezpracovaných vrcholů vyberu ten s nejmenším známým časem. Z A zlepším odhady pro B na 8 a C na 2. Z C zlepším B na 5 a D na 11. Z B pak snížím D na 6. Tomuto zlepšování odhadů přes hranu se říká relaxace. Předchůdci dají trasu A→C→B→D. BFS by dal přednost cestě o dvou hranách. Díky nezáporným vahám už žádná zacházka přes vzdálenější vrchol nemůže snížit čas právě vybraného vrcholu."
      ]
    ],
    "examples": [
      [
        "Rekonstrukce cesty pomocí BFS · JavaScript",
        "function cesta(g, od, doKam) {\n  const fronta = [od], pred = new Map([[od, null]]);\n  for (let i=0; i<fronta.length; i++) {\n    const v = fronta[i];\n    if (v === doKam) break;\n    for (const w of g[v]) if (!pred.has(w)) {\n      pred.set(w, v);\n      fronta.push(w);\n    }\n  }\n  if (!pred.has(doKam)) return null;\n  const trasa = [];\n  for (let v=doKam; v!==null; v=pred.get(v)) trasa.push(v);\n  return trasa.reverse();\n}\nconsole.log(cesta({A:['B','C'],B:['D'],C:['B','D'],D:[]},'A','D'));",
        "Výstup je A, B, D. Mapa předchůdců zároveň označuje objevené vrcholy. Index i nahrazuje odstraňování začátku pole. U každého vrcholu očekávám seznam jeho následníků."
      ],
      [
        "Dijkstra s lineárním výběrem · JavaScript",
        "const graf = {A:[['B',8],['C',2]], B:[['D',1]],\n              C:[['B',3],['D',9]], D:[]};\nconst zbyva = new Set(Object.keys(graf));\nconst d = {A:0, B:Infinity, C:Infinity, D:Infinity};\nwhile (zbyva.size) {\n  const v = [...zbyva].reduce((a,b) => d[a]<d[b] ? a:b);\n  if (d[v] === Infinity) break;\n  zbyva.delete(v);\n  for (const [w,cena] of graf[v]) {\n    d[w] = Math.min(d[w], d[v]+cena);\n  }\n}\nconsole.log(d);",
        "Dostanu A: 0, B: 5, C: 2, D: 6. Opakované hledání minima stojí celkem O(|V|²), průchod hranami O(|E|). Pro velký řídký graf lze použít prioritní frontu."
      ]
    ],
    "oral": [
      [
        "Je graf s n − 1 hranami nutně strom?",
        "Samotný počet nestačí. Trojúhelník a jeden izolovaný vrchol mají dohromady čtyři vrcholy a tři hrany, ale graf není souvislý."
      ],
      [
        "Co je silná souvislost?",
        "V orientovaném grafu se z každého vrcholu dostanu do každého jiného po směru hran. U slabé souvislosti stačí souvislost po ignorování směrů."
      ],
      [
        "Kdy lze ukončit Dijkstrův algoritmus pro jeden cíl?",
        "Když cíl vyberu jako nejbližší nezpracovaný vrchol. Při prvním objevení je jeho vzdálenost dosud jen horní odhad."
      ],
      [
        "Co se zápornou hranou?",
        "U Dijkstrova algoritmu by se mohla zlepšit i uzavřená vzdálenost. Bellmanův–Fordův algoritmus umí záporné hrany a odhalí dosažitelný záporný cyklus."
      ],
      [
        "Jak najdeš počet komponent neorientovaného grafu?",
        "Procházím všechny vrcholy. Kdykoli potkám nenavštívený, zvýším počitadlo a pomocí DFS označím celou jeho komponentu."
      ],
      [
        "Je minimální kostra totéž co nejkratší cesty?",
        "Kostra minimalizuje celkovou cenu propojení všech vrcholů. Strom nejkratších cest minimalizuje vzdálenosti od konkrétního zdroje, což může vyžadovat dražší propojení."
      ]
    ]
  },
  "15": {
    "blocks": [
      [
        "Třída, instance a identita",
        "Objektově orientovaný program rozdělím na objekty, které mají vlastní stav a spolupracují pomocí volání metod. V třídně orientovaném jazyce třída určuje, jaké údaje její instance uchovávají a jaké operace nabízejí. U školní knihovny odliším titul od konkrétního výtisku. Dva výtisky stejného románu mají stejný název i autora, ale jiné evidenční číslo. Jeden může být vypůjčený a druhý volný. Objekt tedy může mít vlastní identitu i při shodě některých hodnot. Atributem výtisku je číslo nebo údaj o výpůjčce, metodou například půjčit nebo vrátit. Konstruktor při vzniku objektu nastaví platný počáteční stav. U nového výtisku ověří evidenční číslo a nastaví jej jako dostupný."
      ],
      [
        "Zapouzdření a abstrakce",
        "Podstatné pravidlo knihovny zní, že jeden výtisk může mít nejvýše jednoho současného čtenáře. Tuto podmínku, která musí platit po každé dokončené veřejné operaci, nazývám invariant. Kdyby mohl každý libovolně přepisovat čtenáře, mohl by druhou výpůjčkou tiše zrušit první. Zapouzdření mi dovoluje schovat údaj do soukromého atributu a povolit změnu jen přes metody s kontrolami. Veřejný dotaz na dostupnost stav pouze čte. Abstrakce znamená, že obsluha pracuje s pojmy půjčení a vrácení a nemusí znát interní uložení. Veřejné rozhraní popíšu i chováním při chybě. Pokud výtisk není dostupný, metoda například vyvolá výjimku a zachová původní výpůjčku. Prosté přidání veřejného setteru bez kontroly by pravidlo neochránilo."
      ],
      [
        "Dědičnost a zastupitelnost",
        "Dědičnost umožňuje vytvořit specializovanou třídu nad obecnější třídou. Předek poskytuje společné chování a potomek může některé metody přepsat. Abstraktní třída v jazycích jako Java může obsahovat již hotové metody i abstraktní operace, které musí konkrétní potomci doplnit. Základní kontrola návrhu zní, zda mohu potomka předat všude tam, kde program očekává předka, a zachovat slíbené chování. Pokud třída Dokument garantuje možnost úprav, dokument jen pro čtení tuto smlouvu nesplní. Lépe oddělím rozhraní pro čtení od rozhraní pro zápis. Dědit pouze kvůli několika užitečným řádkům kódu může svázat jinak nezávislé části programu a při změně předka překvapit všechny jeho potomky. Takovou změnu bych musel ověřit ve všech odvozených třídách."
      ],
      [
        "Polymorfismus a skládání objektů",
        "Polymorfismus předvedu na připomínce konce výpůjčky. Služba zná operaci odeslat, kterou nabízí e-mailový kanál i školní aplikace. Při zavolání se podle skutečného objektu vybere konkrétní implementace. V Javě mohu společnou smlouvu vyjádřit rozhraním, v JavaScriptu stačí objekt s odpovídající metodou a chováním. Odesílatel nemusí rozhodovat větvením podle názvu třídy. Když přidám další kanál, zachovám stejný způsob volání. Služba má svůj komunikační kanál a část práce na něj deleguje. Jde o skládání objektů. Oproti zděděným metodám lze spolupracující objekt snadno nahradit třeba testovací variantou, která zprávy jen ukládá do pole. Zároveň musím určit, jak se jednotlivé kanály zachovají při nedostupnosti služby."
      ],
      [
        "U tabule projdi život výtisku",
        "Nakreslím dva samostatné objekty výtisků s čísly 101 a 102. Oba jsou volné. Vytvořím druhou proměnnou odkazující na výtisk 101 a přes ni půjčím knihu Evě. Původní proměnná ukáže stejnou změnu, protože obě odkazují na jediný objekt. Dostupnost výtisku 102 se nezměnila. Pokusím se první výtisk půjčit Adamovi a předvedu odmítnutí bez přepsání Evy. Po vrácení jej lze půjčit znovu. Potom se zamyslím, co se stane, když dvě pobočky používají oddělené procesy a každá má vlastní kopii údajů. Soukromý atribut sám souběh nevyřeší. Pravidlo jediné aktivní výpůjčky musím prosadit také ve sdíleném úložišti, například atomickou podmíněnou změnou záznamu. Počet skutečně upravených řádků pak prozradí, zda se výpůjčka podařila."
      ]
    ],
    "examples": [
      [
        "Stav výtisku · JavaScript",
        "class Vytisk {\n  #ctenar = null;\n  constructor(cislo) {\n    if (!Number.isInteger(cislo) || cislo < 1) throw Error('Číslo');\n    this.cislo = cislo;\n  }\n  get volny() { return this.#ctenar === null; }\n  pujcit(jmeno) {\n    if (!this.volny || !jmeno.trim()) throw Error('Nelze půjčit');\n    this.#ctenar = jmeno;\n  }\n  vratit() { this.#ctenar = null; }\n}\nconst a = new Vytisk(101), b = a;\nb.pujcit('Eva');\nconsole.log(a.volny, a === b);",
        "Vypíše false a true. Getter čte soukromý stav bez možnosti přímého přepisu čtenáře. Zkus před vrácením přidat a.pujcit('Adam') a vysvětli, proč skončí výjimkou."
      ],
      [
        "Společná metoda, různé provedení · JavaScript",
        "class Kanal {\n  odeslat(zprava) { console.log(zprava); }\n}\nclass SkolniAplikace extends Kanal {\n  odeslat(zprava) { super.odeslat('Škola: ' + zprava); }\n}\nfunction pripomen(kanal) {\n  kanal.odeslat('Zítra vrať knihu.');\n}\nfor (const k of [new Kanal(), new SkolniAplikace()]) pripomen(k);",
        "Druhá zpráva dostane předponu Škola. Přepsaná metoda volá původní provedení pomocí super. Funkce připomenutí přijme i jiný objekt s odpovídající metodou."
      ]
    ],
    "oral": [
      [
        "Co představuje this?",
        "V běžném volání objekt.metoda() v JavaScriptu odkazuje this uvnitř metody na příjemce volání. Při předání samotné funkce jako callbacku se tato vazba může ztratit."
      ],
      [
        "Jaký je rozdíl mezi statickým a instančním členem?",
        "Statický člen patří třídě, například společná tovární metoda. Instanční člen jako čtenář výtisku patří konkrétnímu objektu."
      ],
      [
        "Co je přetížení a přepsání?",
        "V Javě mají přetížené metody stejné jméno a odlišné seznamy parametrů. Při přepsání potomek dodá nové provedení zděděné metody se stejnou signaturou."
      ],
      [
        "Co znamená protected?",
        "V řadě jazyků umožní přístup také potomkům. Přesná pravidla závisí na jazyce, například Java zahrnuje i třídy stejného balíčku."
      ],
      [
        "Proč neudělat všechny atributy veřejné?",
        "Volající by mohl vytvořit neplatný stav a závisel by na způsobu uložení. Smysluplná veřejná metoda centralizuje validaci a dovolí změnit vnitřní reprezentaci."
      ],
      [
        "Je kopie objektu totéž co další odkaz?",
        "Další odkaz ukazuje na stejnou instanci. Mělká kopie vytváří nový vnější objekt, ale jeho vnořené objekty mohou zůstat sdílené."
      ]
    ]
  },
  "16": {
    "blocks": [
      [
        "Proč vznikly vzory a jak funguje MVC",
        "Návrhový vzor pojmenovává opakující se problém, popisuje spolupráci částí řešení a upozorňuje na jeho důsledky. U objednávek začnu situací, kdy jedna dlouhá funkce čte formulář, počítá slevu a skládá HTML. Pravidla slevy se potom špatně používají z mobilní aplikace. Architektonický vzor MVC rozděluje práci mezi model, pohled a řadič. Model obsahuje data a obchodní pravidla včetně výpočtu ceny. Pohled zobrazí připravený výsledek. Řadič přijme vstup, převede ho na požadavek pro model a zajistí odpověď. V konkrétním webovém frameworku mohou některé kroky obstarat další služby. Hlavní přínos ukážu změnou vzhledu účtenky, při které nemusím zasahovat do pravidel pro výpočet ceny. Stejný model může využívat také rozhraní pro mobilní klienty."
      ],
      [
        "Factory a vkládání závislostí",
        "Představím export výsledků do CSV nebo JSON. Kdyby o konkrétním exportéru rozhodovalo každé místo, které ukládá data, přidání formátu by znamenalo mnoho úprav. Jednoduchá továrna soustředí výběr a vytvoření instance podle formátu do jedné funkce. Volající dál používá společnou operaci pro export. S pojmem Factory Method se v klasickém vzoru spojuje možnost přepsat vytvářecí metodu v potomkovi. Vkládání závislostí neboli DI zase určuje, odkud objekt získá potřebného spolupracovníka. Službě pro vydávání přehledů předám exportér jako parametr konstruktoru. Při spuštění aplikace jej může vybrat továrna, v testu předám jednoduchou náhradu. Služba tak nemusí znát konkrétní třídy ani způsob jejich vytváření a nastavení."
      ],
      [
        "Facade a Singleton",
        "Fasáda nabídne jednoduché rozhraní ke složitějšímu subsystému. Řadič předá košík operaci dokončit objednávku. Fasáda zavolá sklad, platební službu a evidenci objednávek v dohodnutém pořadí. Při zamítnutí platby musí někdo uvolnit rezervaci. Samotné zavedení fasády ještě nezaručuje správné zotavení po chybě. Singleton řeší jinou otázku, kolik instancí konkrétní třídy může vzniknout. Klasická implementace skryje konstruktor a nabízí řízený přístup k jedné instanci. Platnost omezení závisí na běhovém prostředí. Tři nezávislé serverové procesy mohou mít každý vlastní instanci. Globálně dostupný objekt s proměnlivým stavem navíc přenáší změny mezi testy. Často stačí vytvořit jednu instanci při startu a výslovně ji předat místům, která ji potřebují."
      ],
      [
        "Fluent Interface a čitelnost volání",
        "Plynulé rozhraní navrhuji tak, aby řada volání tvořila srozumitelný výraz. Při vytváření přehledu například vyberu skupinu, zadám minimální počet bodů a nakonec získám řádky. Konfigurační metoda často vrací this, takže lze nad stejným objektem ihned zavolat další metodu. Koncová operace pak vrací hotový výsledek. Pokud ale dvě proměnné ukazují na tentýž měnitelný objekt, nová volba v jedné může překvapivě ovlivnit i druhou. Alternativou je vracet při každém kroku nový objekt s upravenou konfigurací. Při návrhu promyslím, které kroky jsou povinné, co se stane při opakovaném zavolání a kde se vyhodnotí chyby. Samotný dlouhý řetězec metod ještě nezaručuje, že čtenář pochopí význam operací."
      ],
      [
        "U tabule navrhni export školních výsledků",
        "Nakreslím šipky od formuláře k řadiči, od něj ke službě pro přehledy a nakonec k exportéru. Uživatel vybere formát a školní třídu. Řadič ověří tvar vstupu a služba zkontroluje oprávnění k výsledkům. Model určí úspěšnost každého žáka. Fasáda může skrýt spolupráci úložiště, výpočtu a exportu. Továrna zvolí exportér podle povoleného formátu a služba jej obdrží argumentem. Pohled po chybě vysvětlí, co opravit. Pak přidám požadavek na nový formát. Dopíšu exportér a jeho výběr v továrně, původní výpočet úspěšnosti zůstane stejný. Na závěr vyškrtnu všechno zbytečné. Pro jeden neměnný formát a jedinou obrazovku může být přehlednější prostá funkce se dvěma parametry."
      ]
    ],
    "examples": [
      [
        "Továrna a DI · JavaScript",
        "function vytvor(format) {\n  if (format === 'json') return {pis: data => JSON.stringify(data)};\n  if (format === 'csv') return {pis: data => data.join(',')};\n  throw Error('Neznámý formát');\n}\nclass Prehled {\n  constructor(exporter) { this.exporter = exporter; }\n  priprav(body) { return this.exporter.pis(body); }\n}\nconst sluzba = new Prehled(vytvor('csv'));\nconsole.log(sluzba.priprav([18,23,42]));",
        "Vznikne řádek 18,23,42. Tato zkrácená varianta CSV počítá jen s řadou celých čísel. Pro obecné texty by bylo nutné ošetřit uvozovky, oddělovače i konce řádků."
      ],
      [
        "Plynulé rozhraní · JavaScript",
        "class Vyber {\n  constructor(radky) { this.radky = radky; }\n  alespon(n) {\n    this.radky = this.radky.filter(x => x >= n);\n    return this;\n  }\n  nejlepsi(n) {\n    return [...this.radky].sort((a,b) => b-a).slice(0,n);\n  }\n}\nconsole.log(new Vyber([9,17,13,22]).alespon(12).nejlepsi(2));",
        "Výstup je [22, 17]. Metoda alespon mění vnitřní stav a vrací objekt. Metoda nejlepsi seřadí kopii a vrací pole. Řetězení metod výběru tím končí."
      ]
    ],
    "oral": [
      [
        "Patří SQL dotaz do pohledu?",
        "Obvykle ho schovám do datové vrstvy. Pohled má zobrazovat připravená data, aby změna šablony neovlivnila načítání ani pravidla."
      ],
      [
        "Musím mít pro DI speciální framework?",
        "Stačí předat závislost parametrem. Kontejner pro DI pomáhá sestavovat rozsáhlejší graf objektů a spravovat jejich životnost."
      ],
      [
        "Může se fasáda stát problémem?",
        "Ano, pokud do ní přesunu pravidla všech služeb. Má koordinovat vymezený scénář a podrobnosti ponechat odpovědným částem."
      ],
      [
        "Jak otestuješ předání dat exportéru?",
        "Předám náhradu s metodou pis, která zaznamená přijaté hodnoty. Potom je porovnám s očekáváním bez zápisu souboru."
      ],
      [
        "Proč nedržet košík všech uživatelů v jednom Singletonu bez rozlišení?",
        "Zákazníci by sdíleli obsah a při souběhu si ho přepisovali. Stav musí být oddělený podle uživatele nebo relace a dostupný správné instanci serveru."
      ],
      [
        "Jak poznáš zbytečné použití vzoru?",
        "Pokud pro běžnou změnu musím projít více tříd bez jasného přínosu pro testování, izolaci nebo rozšiřování, vyzkouším jednodušší řešení a porovnám konkrétní dopady."
      ]
    ]
  },
  "17": {
    "blocks": [
      [
        "Od požadavku k jednotkovému testu",
        "Před psaním testu si ujasním očekávané chování. E-shop nabízí dopravu zdarma při nákupu alespoň za tisíc korun, jinak stojí doprava 79 korun. Předpokládám celé částky v korunách a zápornou hodnotu považuji za chybu. Jednotkový test připraví vstup, zavolá malou část programu a porovná skutečný výsledek s očekávaným. Tři fáze se označují Arrange, Act a Assert. Místo zkoušení každé částky rozdělím vstupy do skupin s podobným chováním. Vyberu běžný nákup pod limitem, nákup nad limitem a chybný vstup. Zvlášť prověřím hodnoty 999, 1 000 a 1 001. Právě test rovnosti odhalí častou záměnu operátorů větší než a větší než nebo rovno."
      ],
      [
        "Jak kombinovat úrovně testování",
        "Jednotkový test částky za dopravu nepotřebuje skutečnou síť ani databázi. Závislost na externí službě nahradím například objektem vracejícím dohodnutou odpověď. Taková náhrada se označuje stub. Pokud potřebuji ověřit, že metoda pro potvrzení byla zavolána právě jednou s určitou částkou, můžu sledovat uskutečněná volání. Integrační test naopak záměrně propojí části systému, třeba uložení objednávky a načtení položek ze zkušební databáze. Test end-to-end projde nákup přes uživatelské rozhraní až po potvrzení. Je nákladnější na přípravu i diagnostiku chyb. Proto mívám mnoho rychlých úzkých testů a několik širokých scénářů pro kritické operace. Když opravím chybu zákazníka, přidám regresní test, který by na původní verzi selhal."
      ],
      [
        "Hosting a virtualizace",
        "Nejdřív rozhodnu, co musí na serveru skutečně běžet. Statický web s předem připraveným HTML, CSS a JavaScriptem lze zveřejnit na statickém hostingu. Serverovou aplikaci s databází musím provozovat v prostředí podporujícím její běhový systém a síťová připojení. U sdíleného hostingu poskytovatel část správy přebírá a omezuje dostupná nastavení. Na virtuálním privátním serveru získám větší kontrolu, ale obvykle odpovídám za aktualizace a provoz služeb. Hypervizor rozděluje prostředky fyzického počítače mezi virtuální stroje. Každý má vlastní hostovaný operační systém včetně jádra. Kontejnery naproti tomu využívají společné jádro svého hostitelského prostředí. Izolují procesy a jejich pohled na soubory nebo síť, takže obvykle startují rychleji."
      ],
      [
        "Docker od předpisu po spuštěnou službu",
        "Dockerfile obsahuje instrukce pro sestavení obrazu. Pomocí FROM zvolím základní obraz, WORKDIR nastaví pracovní adresář a COPY přidá potřebné soubory. RUN provede krok při sestavení, například instalaci závislostí podle uzamčených verzí. CMD určuje výchozí příkaz při spuštění. Obraz je šablona, z níž lze spustit několik samostatných kontejnerů. Při spuštění určím konfiguraci a mapování portů. Jestliže aplikace uvnitř naslouchá na portu 80 a zveřejním ho na portu 8080 hostitele, klient přistupuje na 8080. Prosté zastavení kontejneru zapisovatelnou vrstvu nezruší, odstraněním kontejneru ji ale ztratím. Databázové soubory proto uložím do trvalého svazku. Ani svazek sám nenahradí pravidelné zálohování a zkoušku obnovy. Zálohu uchovávám i mimo původní server."
      ],
      [
        "U tabule proveď vydání nové verze",
        "Nakreslím cestu změny od commitu po běžící aplikaci. Průběžná integrace neboli CI automaticky provede kontrolu kódu a testy. Po úspěchu sestavím obraz označený identifikátorem změny. Stejný obraz nasadím nejprve do zkušebního prostředí a ověřím základní scénáře. U průběžného dodávání může produkční vydání schvalovat člověk, u průběžného nasazování pokračuje automaticky. Po vydání zkontroluji dostupnost, dobu odezvy a počet chyb. Pokud objednávky začnou selhávat, prohlédnu provozní záznamy a podle dopadu vrátím předchozí obraz. Musím přitom vědět, zda starší aplikace rozumí novému databázovému schématu. Bezpečnější je například přidat nový sloupec, převést data a starý odstranit teprve tehdy, až jej žádná nasazená verze nepotřebuje."
      ]
    ],
    "examples": [
      [
        "Hraniční případy · JavaScript pro Node.js (.cjs)",
        "const assert = require('node:assert/strict');\nfunction doprava(kc) {\n  if (!Number.isInteger(kc) || kc < 0) throw RangeError();\n  return kc >= 1000 ? 0 : 79;\n}\nfor (const [vstup, cena] of [[999,79],[1000,0],[1001,0]]) {\n  assert.equal(doprava(vstup), cena);\n}\nassert.throws(() => doprava(-1), RangeError);\nconsole.log('Testy prošly');",
        "Soubor spustím příkazem node test.cjs. Když změním >= na >, test tisícovky očekává nulu, ale dostane 79. Nezachycená chyba ukončí proces s neúspěšným návratovým kódem."
      ],
      [
        "Statická stránka · Dockerfile",
        "FROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html\nEXPOSE 80",
        "V adresáři s Dockerfile a samostatným index.html spustím docker build -t maturita . a potom docker run --rm -p 127.0.0.1:8080:80 maturita. Otevřu http://127.0.0.1:8080. EXPOSE popisuje port a zveřejní jej až přepínač -p. Výchozí příkaz přebírám z obrazu nginx. U webu s dalšími soubory musím zkopírovat také jeho ostatní zdroje."
      ]
    ],
    "oral": [
      [
        "Zaručí stoprocentní pokrytí řádků bezchybnost?",
        "Ne. Řádek může být proveden bez kontroly správného výsledku. Také může chybět celá větev, kterou zadání vyžaduje, ale programátor nenapsal."
      ],
      [
        "Co je nestálý test?",
        "Při stejném kódu střídavě prochází a selhává. Hledám vliv času, náhodnosti, sdílených dat nebo pořadí testů a snažím se vstupy řídit."
      ],
      [
        "Jak odlišíš připravenost od živosti služby?",
        "Živý proces může ještě načítat potřebná data. Kontrola připravenosti rozhoduje, zda už má přijímat běžné požadavky."
      ],
      [
        "Stačí pro databázi zálohovat obraz aplikace?",
        "Obraz neobsahuje aktuální provozní data externí databáze. Potřebuji samostatnou konzistentní zálohu dat a ověřený postup obnovy."
      ],
      [
        "Jak se liší docker build a docker run?",
        "Build sestaví obraz z instrukcí a dostupných souborů. Run z obrazu vytvoří a spustí nový kontejner s vybranými parametry."
      ],
      [
        "Proč nasazovat stejný obraz do testu i produkce?",
        "Omezím riziko, že nové sestavení stáhne odlišnou závislost. Hodnoty specifické pro prostředí dodám zvlášť až při spuštění."
      ]
    ]
  },
  "18": {
    "blocks": [
      [
        "Jakou dokumentaci kdo potřebuje",
        "Na školní knihovně ukážu tři různé čtenáře dokumentace. Žák chce vědět, jak rezervovat knihu, jak pozná úspěch a co dělat při chybě. Vývojář potřebuje požadavky na prostředí, postup spuštění projektu, strukturu kódu a příklad volání rozhraní. Správce se zajímá o nasazení, nastavení, zálohování a řešení běžných poruch. Do README proto dám stručný účel projektu, rychlý start a odkazy na podrobnější návody. Důležité návrhové rozhodnutí vysvětlím společně s alternativami a jeho následky, aby další člověk rozuměl důvodu řešení. Dokumentaci udržuji ve verzích společně s programem. Při změně chování kontroluji i ukázky a návody. Správnost návodu ke spuštění nejlépe vyzkouším v čistém prostředí."
      ],
      [
        "Komentáře a dokumentace rozhraní",
        "U veřejné funkce popíšu její účel, očekávané parametry, jednotky, dovolené rozsahy, návratovou hodnotu a chování při chybě. Důležité jsou také vedlejší účinky, například zápis do databáze nebo změna předaného pole. U rezervace přesně stanovím, zda poslední den platnosti ještě lze knihu vyzvednout. Taková informace může z názvu funkce chybět. Dokumentační komentáře mají formát srozumitelný nástroji, například JSDoc rozpoznává značky @param, @returns a @throws. Z těchto popisů dokáže vytvořit procházetelný přehled rozhraní. V těle metody raději vysvětlím neobvyklý důvod rozhodnutí, než abych slovně opakoval každý příkaz. Typ uvedený v komentáři sám nezpůsobí kontrolu při běhu JavaScriptu, takže potřebnou validaci musím také naprogramovat."
      ],
      [
        "Jak nakreslit diagram tříd",
        "UML je standardizovaný jazyk pro modelování systémů. Diagram tříd zachycuje statickou strukturu. Obdélník rozdělím na název třídy, atributy a operace. Zápis −jmeno: String označuje soukromý atribut, +zrusit(): void veřejnou operaci bez návratové hodnoty. Znak # vyjadřuje chráněnou viditelnost. Asociaci mezi třídami nakreslím čarou. Číslo u jednoho konce říká, kolik objektů na tomto konci může odpovídat jednomu objektu na opačné straně. Čtenář má nula až mnoho rezervací a každá rezervace patří právě jednomu čtenáři. K rezervaci proto napíšu 0..* a ke čtenáři 1. Generalizaci znázorním plnou čarou s prázdným trojúhelníkem směrem k obecnější třídě. Realizace rozhraní používá podobnou šipku s přerušovanou čarou."
      ],
      [
        "Diagram případů užití a hranice systému",
        "V diagramu případů užití začnu obdélníkem označeným Knihovní systém. Vně nakreslím aktéry Čtenář a Knihovník. Aktér představuje roli vůči systému, takže jeden člověk může vystupovat v obou rolích. Aktérem může být i externí služba. Dovnitř vložím ovály s cíli jako Rezervovat titul a Vydat výtisk. Spojnicí vyznačím účast aktéra. Povinně zahrnuté chování vyčlením pomocí vztahu «include», jehož přerušovaná šipka míří k zahrnutému případu. Volitelné rozšíření za určitých podmínek znázorním vztahem «extend» od rozšiřujícího případu k základnímu. Základní případ přitom musí dávat smysl sám o sobě. Pořadí jednotlivých kroků popíšu textovým scénářem, protože poloha oválů neurčuje časovou posloupnost provádění. Do scénáře patří i reakce na neplatný požadavek."
      ],
      [
        "U tabule převeď scénář do tříd a testů",
        "Začnu větou, že přihlášený čtenář chce rezervovat vybraný titul. Předpokladem je platný čtenářský účet. V hlavním scénáři systém ověří limit rezervací, založí rezervaci a zobrazí potvrzení. V alternativním scénáři už čtenář dosáhl limitu, takže systém vysvětlí důvod a žádný nový záznam nevytvoří. Do diagramu tříd přidám Čtenáře, Rezervaci a Titul. Rezervace nese datum vzniku a stav. Každá spojuje jednoho čtenáře s jedním titulem. Odliším titul od konkrétního fyzického výtisku, který lze přidělit později. Pak navrhnu test pro limit tří aktivních rezervací. Čtenáři se dvěma rezervacemi další povolím, čtenáři se třemi ji odmítnu. Historické zrušené rezervace do tohoto limitu nebudu započítávat."
      ]
    ],
    "examples": [
      [
        "Smlouva funkce v JSDoc · JavaScript",
        "/**\n * Určí, zda lze vytvořit další rezervaci při limitu tří.\n * @param {number} aktivni Počet právě aktivních rezervací.\n * @returns {boolean} True pro nula až dvě rezervace.\n * @throws {RangeError} Pokud počet není nezáporné celé číslo.\n */\nfunction lzeRezervovat(aktivni) {\n  if (!Number.isInteger(aktivni) || aktivni < 0) throw RangeError();\n  return aktivni < 3;\n}\nconsole.log(lzeRezervovat(2), lzeRezervovat(3));",
        "Výstup je true a false. Okrajové hodnoty ověřují přesný význam limitu. Komentář dokumentuje podmínky, samotná funkce odmítá neplatné počty."
      ],
      [
        "Diagram tříd z textu · PlantUML",
        "@startuml\nclass Ctenar {\n  -jmeno : String\n  +lzeRezervovat() : boolean\n}\nclass Rezervace {\n  -stav : String\n  +zrusit() : void\n}\nclass Titul\nCtenar \"1\" -- \"0..*\" Rezervace\nTitul \"1\" -- \"0..*\" Rezervace\n@enduml",
        "V PlantUML vzniknou tři třídy a dvě asociace. Násobnost 0..* připouští i historii rezervací. Omezení na tři současně aktivní rezervace vyjádřím samostatným pravidlem."
      ]
    ],
    "oral": [
      [
        "Jaký je rozdíl mezi diagramem tříd a objektů?",
        "Diagram tříd popisuje obecné typy a jejich vztahy. Diagram objektů ukáže konkrétní instance s hodnotami a vazbami v určitém okamžiku."
      ],
      [
        "Jak znázorníš kompozici?",
        "Plným kosočtvercem na straně celku. Část nemůže současně patřit více takovým celkům a při zániku celku zanikají i jeho stále připojené části."
      ],
      [
        "Kdy použiješ sekvenční diagram?",
        "Když potřebuji ukázat časové pořadí zpráv mezi účastníky, například od požadavku čtenáře přes kontrolu limitu až po potvrzení databáze."
      ],
      [
        "Co přesně znamená 0..1?",
        "Vztah je volitelný a nejvýše jeden. Rezervace může čekat bez konkrétního výtisku, později jí přidělím právě jeden."
      ],
      [
        "Uveď konkrétní příklad vztahu extend.",
        "Případ Vytisknout potvrzení může při volbě tisku rozšířit případ Vydat výtisk. Vydání lze úspěšně dokončit i bez tisku."
      ],
      [
        "Jak zabráníš zastarání ukázek?",
        "Při změně rozhraní aktualizuji zároveň dokumentaci. Spustitelné ukázky zařadím mezi automatické kontroly a při revizi ověřím i význam textu."
      ]
    ]
  }
});
