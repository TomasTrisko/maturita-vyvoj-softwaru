Object.assign(window.depth, {
  "1": {
    "blocks": [
      [
        "Od zadání k přesné úloze",
        "Začal bych příkladem ze školního systému. Učitel chce najít nejlepší výsledek písemky. Musím zjistit, jestli má dostat počet bodů, jméno jednoho žáka, nebo všechny žáky se shodným maximem. Každá varianta má jiný výstup a může potřebovat jiné množství paměti. Domluvme se na poli konečných čísel a jediném výsledku, největším čísle. Prázdné pole ohlásím zvlášť. Tím jsem určil vstup, předpoklady i požadovaný výsledek. Algoritmizace znamená převést takto formulovanou úlohu na sled proveditelných kroků. Algoritmus můžu popsat slovy, pseudokódem nebo vývojovým diagramem. Program je konkrétní zápis pro určité prostředí. Na tabuli napiš vstupy [5, 2, 8, 8], [-7, -3] a [] a řekni předem očekávané výsledky."
      ],
      [
        "Co zaručuje správnost",
        "Postup musí být dost přesný, aby vykonavatel věděl, kterou operaci provést. U deterministického algoritmu stejný stav vede ke stejnému dalšímu kroku. Existují i algoritmy využívající náhodu, které přesně určují pravidla volby. Hromadnost znamená, že řeším celou třídu povolených vstupů. Konečnost vyžaduje, aby výpočet pro každý takový vstup skončil. Při hledání maxima si po každém kroku držím tvrzení, kterému říkáme invariant. V proměnné je největší prvek dosud přečtené části. Po prvním prvku to platí. Další číslo buď maximum překoná a nahradí ho, nebo původní maximum zůstane správné. Po zpracování celého pole proto dostanu požadovaný výsledek. Konec doložím tím, že počet nepřečtených prvků klesá v každém kroku o jeden."
      ],
      [
        "Jak počítám práci",
        "Nejdřív řeknu, co je velikost vstupu n a kterou operaci počítám. U maxima jde o počet čísel a jejich vzájemná porovnání. Pro n větší než nula udělám přesně n − 1 porovnání, ať je největší číslo kdekoli. Naproti tomu při hledání konkrétní hodnoty můžu skončit hned u prvního prvku. V nejhorším projdu všechny. Průměr musím vztáhnout k předpokladům. Pokud se cíl vyskytuje právě jednou a každá pozice je stejně pravděpodobná, vyjde (n + 1) / 2 porovnání. Pro čtyři prvky ukaž průměr z 1, 2, 3 a 4. Čas v milisekundách ovlivní stroj i implementace. Počet operací umožňuje porovnat růst práce se zvětšováním vstupu."
      ],
      [
        "Big O a místo v paměti",
        "Zápis O(g(n)) říká, že od určité velikosti je náročnost shora omezená konstantním násobkem g(n). Například 3n + 2 je pro n alespoň jedna nejvýše 5n. Θ označuje těsnou mez z obou stran a Ω dolní mez. Lineární průchod je také O(n²), ale Θ(n) ho vystihuje přesněji. Pro milion prvků si porovnej zhruba dvacet půlení u logaritmického postupu s milionem kroků lineárního a bilionem u všech uspořádaných dvojic. Dva průchody za sebou dávají pořád lineární růst. U paměti rozliším vstup, pomocné místo a výstup. Maximum držím v jedné proměnné, takže další místo je O(1). Kopie pole potřebuje O(n). I rekurzivní volání spotřebovávají místo na zásobníku."
      ],
      [
        "Na tabuli porovnej dva postupy",
        "Změním zadání. Zajímá mě, jestli se některý bodový výsledek opakuje. První možnost porovná každou dvojici různých pozic právě jednou. Pro čtyři různé hodnoty napíšu tři porovnání od první, dvě od druhé a jedno od třetí. Součet n(n − 1) / 2 dává kvadratický nejhorší případ. Druhá možnost ukládá už viděné hodnoty do množiny. U běžné hašovací implementace s očekávaně konstantní cenou operací získám očekávaný lineární čas za cenu až lineární pomocné paměti. Přejdi na kartu Kód a projdi oba příklady. U množiny zakresli její obsah před každým testem. Vysvětli, proč nejdřív testuješ a až potom vkládáš. Nakonec navrhni test s duplicitou jen na poslední pozici a test bez duplicity."
      ]
    ],
    "examples": [
      [
        "Maximum bez třídění · JavaScript",
        "function maximum(a) {\n  if (a.length === 0) return null;\n  let best = a[0];\n  for (let i = 1; i < a.length; i++) {\n    if (a[i] > best) best = a[i];\n  }\n  return best;\n}\nconsole.log(maximum([-7, -3, -9])); // -3",
        "Sleduj best od −7 přes −3 do konce. Inicializace nulou by vrátila číslo, které ve vstupu vůbec není. Při jednom prvku se cyklus přeskočí."
      ],
      [
        "Opakovaná hodnota · JavaScript",
        "function repeats(a) {\n  const seen = new Set();\n  for (const x of a) {\n    if (seen.has(x)) return true;\n    seen.add(x);\n  }\n  return false;\n}\nconsole.log(repeats([5, 2, 8, 8])); // true",
        "Před posledním krokem množina obsahuje 5, 2 a 8. Druhá osmička ukončí průchod. Kdybychom vkládali před testem, hned první číslo by se jevilo jako duplicitní."
      ]
    ],
    "oral": [
      [
        "Musí být každý algoritmus deterministický?",
        "Ne. Randomizovaný postup může například vybrat náhodný pivot pro quicksort. Výběr ovlivní průběh a počet porovnání, správně seřazený výstup musí pořád splnit zadání."
      ],
      [
        "Proč nestačí několik úspěšných testů?",
        "Test potvrzuje chování pro konkrétní vstup. Invariant a důkaz ukončení dokážou pokrýt i libovolně dlouhé vstupy, které jsme nikdy nespustili."
      ],
      [
        "Je Big O totéž co nejhorší případ?",
        "Big O je druh horní meze. Lze jím popsat i průměrnou cenu. Nejprve určím, kterou funkci nákladů vlastně omezuji."
      ],
      [
        "Jsou dva vnořené cykly vždy kvadratické?",
        "Když vnější běží n-krát a vnitřní vždy jen třikrát, udělám 3n kroků. Rozhodují skutečné počty iterací."
      ],
      [
        "Lze maximum najít rychleji v seřazených datech?",
        "Ve vzestupném poli s přímým přístupem přečtu poslední prvek v O(1). Pokud musím pořadí nejprve ověřit, stojí kontrola lineární čas."
      ],
      [
        "Co když musím vypsat všechny vítěze?",
        "Nejprve najdu nejvyšší skóre a pak při druhém průchodu vypíšu všechny shody. Čas zůstane lineární. Při ukládání k vítězů do seznamu potřebuji místo pro k výsledků."
      ]
    ]
  },
  "2": {
    "blocks": [
      [
        "Co programovací jazyk určuje",
        "Programovací jazyk dává pravidla pro zápis dat, výpočtů a řízení programu. Na příkazu let cena = 120 ukážu klíčové slovo, identifikátor, operátor přiřazení a číselný literál. Lexikální pravidla určují, jak se znaky seskupí do těchto jednotek. Syntaxe říká, v jakém pořadí mohou být. Sémantika popisuje význam. Zápis může být syntakticky správný a přitom spočítat špatnou cenu, například když místo patnáctiprocentní slevy odečte patnáct korun. Jazyky vyšší úrovně dovolují pracovat s funkcemi a objekty bez ručního popisu jednotlivých instrukcí procesoru. Na druhém konci stojí strojový kód konkrétní architektury a jeho symbolický zápis v assembleru."
      ],
      [
        "Co dělá překladač",
        "Představím cestu jednoduchého výrazu 2 + 3 * 4. Lexikální analýza rozpozná čísla a operátory. Syntaktická analýza vytvoří strom, jehož kořen je sčítání a pravá větev je násobení. Tím je zachycena priorita operátorů. Sémantická kontrola může ověřovat deklarace a typy. Překladač může vytvořit mezireprezentaci, optimalizovat konstantní výraz na číslo 14 a vygenerovat cílový kód. Při běžném překladu více souborů v C vzniknou objektové soubory. Linker propojí odkazy mezi nimi a knihovnami. Když funkci pouze deklaruji a zapomenu dodat její implementaci, překlad jednoho souboru může projít a spojování skončí chybou. Na tabuli nakresli cestu od zdroje přes objektové soubory ke spustitelnému programu."
      ],
      [
        "Interpretace, bytecode a JIT",
        "Interpret vykonává instrukce nějaké reprezentace programu za běhu. Nemusí číst zdrojový text řádek po řádku. Například běžný CPython nejprve přeloží zdroj do bajtkódu, který vykonává jeho virtuální stroj. U Javy překladač javac vytváří soubory class pro JVM. Ta může často prováděné části za běhu přeložit do strojového kódu. Tomu se říká just-in-time kompilace. Může při optimalizaci využít informace o skutečném provozu, ale samotný překlad má režii. Při překladu před spuštěním se velká část práce provede už při sestavení. Porovnej spuštění krátkého skriptu s dlouho běžícím serverem. U prvního může být důležitější rychlý start, u druhého výkon po zahřátí. Vždy uváděj konkrétní implementaci jazyka."
      ],
      [
        "Jak vybírat jazyk a nástroje",
        "U webové stránky potřebuji přístup k DOM, takže se nabízí JavaScript. U nástroje na zpracování tabulek můžu dát přednost Pythonu kvůli knihovnám. U mikrokontroléru rozhoduje velikost paměti, dostupný překladač a podpora konkrétní desky. Volbu ovlivní také zkušenost týmu, typová kontrola a údržba. Procedurální styl vyjadřuje postup příkazy, objektový spojuje stav s chováním a funkcionální skládá výpočty z funkcí. Jeden jazyk často podporuje více stylů. IDE propojuje editor, navigaci v projektu, sestavení a ladění. Formátovač sjednotí zápis, linter upozorní na podezřelé konstrukce, správce balíčků obstará závislosti a Git zachytí historii změn. U každého nástroje řekni, kterou chybu odhalit neumí."
      ],
      [
        "Ladění chybné účtenky",
        "Pokladna pro ceny 120 a 30 vypisuje 12030. Nejprve si připravím nejmenší vstup, na kterém chybu zopakuji. Očekávám číslo 150. Dám breakpoint těsně před sčítání a v debuggeru zkontroluji hodnoty i jejich typy. Vstupy z formuláře jsou řetězce. Operátor plus je spojí, takže nenastala syntaktická chyba ani výjimka. Krokováním ověřím, kde se typ změnil, a zásobník volání ukáže, odkud přišla data. Opravím převod na hranici programu, ošetřím prázdný vstup a neplatné číslo. Pak vytvořím regresní test, který by na původní verzi neprošel. Na kartě Kód předveď rozdíl mezi chybným výsledkem a řízenou výjimkou. Vysvětli, proč samotný běh bez chyby neprokazuje správnost."
      ]
    ],
    "examples": [
      [
        "Pozorování typů · JavaScript",
        "const a = \"120\";\nconst b = \"30\";\nconsole.log(typeof a, a + b);     // string 12030\nconsole.log(Number(a) + Number(b)); // 150\nconsole.log(2 + 3 * 4, (2 + 3) * 4); // 14 20",
        "U prvního výrazu rozhodují datové typy. U posledního se změnila struktura výrazu díky závorkám. Nakresli oba syntaktické stromy."
      ],
      [
        "Oprava a test · JavaScript",
        "function price(text) {\n  const x = Number(text);\n  if (!text.trim() || !Number.isFinite(x) || x < 0)\n    throw new Error(\"Neplatná cena\");\n  return x;\n}\nconsole.assert(price(\"120\") + price(\"30\") === 150);\ntry {\n  price(\" \");\n} catch (error) {\n  console.log(error.message);\n}",
        "Vstupem je text s cenou v celých korunách nebo s desetinnou tečkou. Number by mezery převedl na nulu. Proto zvlášť kontroluji prázdný text. U účetnictví bych navíc určil přesný formát a pravidla zaokrouhlení."
      ]
    ],
    "oral": [
      [
        "Co je běhová chyba?",
        "Vznikne během vykonávání, například při volání neexistující metody. Program může být syntakticky zcela platný. Výjimku může volající zachytit a zpracovat."
      ],
      [
        "Proč nelze běžně spustit stejný nativní soubor všude?",
        "Záleží na instrukční sadě procesoru, formátu programu i rozhraní operačního systému a dostupných knihovnách. Přenositelný zdroj se často sestavuje pro každou platformu zvlášť."
      ],
      [
        "Co odlišuje statické a dynamické typování?",
        "Statická kontrola odhaluje typové neshody před spuštěním. Dynamický jazyk kontroluje konkrétní operace nad hodnotami za běhu. Obojí lze kombinovat s kompilací."
      ],
      [
        "Co uvidím v zásobníku volání?",
        "Aktivní funkce a místa, odkud byly zavolány. U chyby ve výpočtu ceny tak dohledám třeba obsluhu formuláře, která poslala špatný vstup."
      ],
      [
        "Jak se liší knihovna a framework?",
        "Knihovní funkce obvykle volám ze svého programu. Framework často řídí běh a volá mnou dodané části, třeba obsluhu konkrétní webové cesty."
      ],
      [
        "Je rychlejší vždy kompilovaný program?",
        "Záleží na algoritmu, datech, implementaci i době měření. Pokud program čeká na síť, zrychlení výpočtu může mít na celkový čas malý vliv."
      ]
    ]
  },
  "3": {
    "blocks": [
      [
        "Typ jako dohoda o hodnotách",
        "Datový typ určuje množinu možných hodnot a dostupné operace. U žáka si zvolím jméno jako řetězec, počet bodů jako celé číslo a příznak účasti jako boolean. Telefonní číslo obsahuje číslice, přesto je vhodný řetězec. Může začínat nulou, obsahovat předvolbu a nepotřebuji ho sčítat. Deklarací zavádím jméno proměnné, inicializací jí dávám počáteční hodnotu a přiřazením ji později měním. V JavaScriptu má po provedení let body bez inicializátoru proměnná hodnotu undefined. V jiných jazycích mohou být pravidla jiná. U výsledků rozliším nula bodů, neúčast a zatím neopravenou práci. Pokud vše uložím jako nulu, nedokážu správně spočítat průměr."
      ],
      [
        "Čísla, přesnost a převody",
        "Jeden bajt má osm bitů a pojme 256 různých kombinací. Neznaménkové celé číslo v osmi bitech má rozsah 0 až 255, znaménkové ve dvojkovém doplňku −128 až 127. Při překročení rozsahu záleží na typu a jazyku. JavaScript pro běžná čísla používá Number s plovoucí řádovou čárkou. Bezpečné celé hodnoty sahají v kladném směru do 2⁵³ − 1. Pro větší celá čísla existuje BigInt. Zlomky jako 0,1 nemají konečný binární rozvoj, proto 0,1 + 0,2 nemusí vyjít přesně jako 0,3. Pro peníze často ukládám celé haléře a jasně určuji zaokrouhlení. U měření můžu porovnávat s tolerancí vybranou podle přesnosti přístroje a velikosti hodnot."
      ],
      [
        "Řetězce, pravdivost a prázdné hodnoty",
        "Text je posloupnost znaků, ale počet bajtů v souboru, počet kódových jednotek a počet znaků viditelných uživatelem se mohou lišit. V JavaScriptu délka řetězce počítá jednotky UTF-16. Některé emoji proto mají délku dvě, i když je vidím jako jeden symbol. Řetězce jsou zde neměnné. Metoda trim vrátí nový řetězec bez krajních mezer. Boolean má hodnoty true a false. Při implicitním vyhodnocení podmínky je neprázdný text „false“ pravdivý. Při načítání raději explicitně porovnám povolené hodnoty. Null může označit záměrnou absenci výsledku. Pokud přípustná data zahrnují i nulu, použiji pro náhradní hodnotu operátor ?? místo logického OR."
      ],
      [
        "Jak vybrat datovou strukturu",
        "Pole vyhovuje očíslovaným hodnotám, ke kterým přistupuji indexem od nuly. V klasickém souvislém poli se adresa vypočítá z počátku a velikosti prvku. Vložení doprostřed vyžaduje přesun následujících prvků. Dynamické pole si může rezervovat kapacitu navíc a po jejím vyčerpání data přemístit. Spojový seznam propojuje uzly odkazy a pro nalezení i-tého prvku obvykle prochází předchozí uzly. Zásobník odebírá poslední vložený prvek, což využiji pro zpět v editoru. Fronta odbavuje nejstarší požadavek jako první. Množina hlídá jedinečnost a mapa přiřazuje ke klíči hodnotu. Na tabuli vyber pro třídní seznam pole záznamů a pro rychlé dohledávání podle školního ID mapu."
      ],
      [
        "Rozbor třídního průměru",
        "Mám čtyři práce s výsledky 0, 12, null a 18. Chci započítat všechny opravené práce. Nejdřív sečtu 0 + 12 + 18 a dělím třemi, takže vyjde 10. Pokud bych použil jednoduchou kontrolu pravdivosti, vynechám i nulu a chybně dojdu k 15. Když není opravená žádná práce, vrátím null. Ukaž první program z karty Kód a postupně zapisuj součet a počet. Pak přejdi ke druhému. Nakresli dvě proměnné odkazující na stejný objekt a odhadni, co se změní po přiřazení do jeho vlastnosti. Vysvětli rozdíl mezi změnou obsahu objektu a přesměrováním proměnné. Nakonec popiš, jak bys uložil dva žáky se stejným jménem a odlišnými identifikátory."
      ]
    ],
    "examples": [
      [
        "Průměr bez chybějících prací · JavaScript",
        "function average(points) {\n  let sum = 0, count = 0;\n  for (const x of points) {\n    if (x === null) continue;\n    sum += x;\n    count++;\n  }\n  return count ? sum / count : null;\n}\nconsole.log(average([0, 12, null, 18])); // 10\nconsole.log(average([null])); // null",
        "Funkce předpokládá pole čísel a null. Kdyby body přicházely jako text, musel bych je před sčítáním převést a ověřit."
      ],
      [
        "Odkaz a kopie · JavaScript",
        "const pupil = { id: 8, points: 12 };\nconst alias = pupil;\nconst copy = { ...pupil };\nalias.points = 17;\nconst byId = new Map([[pupil.id, pupil]]);\nconsole.log(byId.get(8).points); // 17\nconsole.log(copy.points); // 12",
        "Kopie vznikla před změnou. Rozbalení objektu kopíruje jen první úroveň. Pokud by vlastnost obsahovala pole poznámek, obě verze by pořád sdílely toto pole."
      ]
    ],
    "oral": [
      [
        "Proč poslední index není délka pole?",
        "První index je nula. Pole délky tři tedy používá indexy 0, 1, 2. U prázdného pole není platný žádný index."
      ],
      [
        "Zaručí const neměnnost pole?",
        "Zabrání přidělení jiného pole téže proměnné. Do existujícího pole pořád můžu vložit nový prvek, pokud samotný objekt změnu dovolí."
      ],
      [
        "Kdy se vyplatí mapa oproti poli?",
        "Při opakovaném hledání podle jedinečného klíče. Za vytvoření indexu a paměť navíc získám u běžné hašovací mapy očekávaně konstantní cenu vyhledání."
      ],
      [
        "Proč 00123 nemám převádět na číslo?",
        "Pokud jde o identifikátor, úvodní nuly mohou být součástí identity. Převodem na číslo z nich zbude 123 a původní formát se ztratí."
      ],
      [
        "Je NaN stejné jako null?",
        "NaN je speciální číselná hodnota pro neplatný číselný výsledek. Null obvykle výslovně označuje absenci hodnoty. Pro test NaN použiji Number.isNaN."
      ],
      [
        "Jak reprezentovat tabulku bodů?",
        "Pole řádků s poli bodů dovolí přístup body[žák][úloha]. Při nestejně dlouhých řádcích musím hlídat rozsah každého řádku zvlášť."
      ]
    ]
  },
  "4": {
    "blocks": [
      [
        "Řízení toku programu",
        "Program obvykle vykonává příkazy postupně, větvení vybírá cestu a cyklus vybranou část opakuje. Za příklad vezmu vyhodnocení školního testu s maximem 20 bodů. Výsledek smí být celé číslo od nuly do dvaceti. Od 16 bodů označím výkon jako výborný, od 10 jako splněný, jinak je potřeba oprava. Nejdřív ověřím vstup, potom zkouším hranice od nejvyšší. V řetězci if, else if, else se provede první vyhovující větev. Kdybych začal podmínkou alespoň 10, šestnáctibodový výsledek by skončil ve špatné skupině. Dvě samostatná if naopak mohou spustit dvě akce. To je užitečné, když nezávisle uděluji odměnu za body a za docházku."
      ],
      [
        "Logické operátory na příkladu",
        "Do učebny může učitel nebo žák s rezervací. Pro žáka tedy potřebuji současně dvě podmínky, pro spojení s učitelem stačí jedna z alternativ. AND je pravdivé jen při obou pravdivých vstupech, OR stačí alespoň jeden a NOT hodnotu obrací. Nakresli čtyři kombinace dvou vstupů a doplň sloupce AND a OR. Podle De Morganova pravidla znamená negace „má čip a má rezervaci“ totéž co „nemá čip nebo nemá rezervaci“. V JavaScriptu se && vyhodnotí před ||. Závorky ukážou záměr. Operátory vyhodnocují zkráceně, takže při nepravdivém levém výrazu u && se pravý přeskočí. Tím můžu před čtením vlastnosti zkontrolovat existenci objektu."
      ],
      [
        "Switch, porovnání a čitelnost",
        "Když podle jedné hodnoty vybírám z několika konkrétních stavů, například čeká, hotovo a zrušeno, použiji switch. V JavaScriptu se hodnota porovnává s jednotlivými case bez implicitního převodu typu. Textová dvojka tedy neodpovídá číselné dvojce. Break ukončí switch. Pokud chybí a větev nevrací výsledek, provádění pokračuje do následujících příkazů. To využiji při společné reakci na několik stavů. Default zpracuje neznámou hodnotu. Na intervaly bodů bude obvykle přehlednější if. Vysvětli rozdíl mezi přiřazením = a porovnáním ===. Podmínka s přiřazením může projít překladem, změnit hodnotu a podle výsledku přiřazení navíc vybrat nesprávnou větev. Jednoduché dvě možnosti lze vyjádřit ternárním operátorem."
      ],
      [
        "Jak zvolit cyklus",
        "U klasického for ukážu inicializaci, test před každou iterací a aktualizaci po těle cyklu. Přes indexy pole půjdu od nuly, dokud i zůstává menší než délka. Když potřebuji jen hodnoty, for…of ušetří práci s indexem. While použiji například při čtení do prvního ukončovacího symbolu. Podmínku testuje předem, takže tělo může proběhnout i nulakrát. Do…while testuje až na konci, hodí se pro první zobrazení nabídky. Break ukončí nejbližší cyklus, continue přeskočí zbytek iterace. U while může continue nechtěně přeskočit i zvýšení počitadla. Správnost proto dokládám tím, co se mění směrem k ukončení, a projdu také prázdný vstup a jeden prvek."
      ],
      [
        "Simulace se stop značkou",
        "Na tabuli napiš sled hodnot 16, null, 9, 0, STOP, 20. Domluvme se, že null je chybějící práce a STOP uzavírá dávku. Navrhni sloupce aktuální hodnota, zvolená větev, počet hodnocených a počet splněných. Po šestnáctce budou počitadla 1 a 1. Null přeskočím. Devítka a nula zvýší pouze počet hodnocených. U STOP skončím a dvacítka se vůbec nezpracuje. Výsledek je jedna splněná práce ze tří. Na kartě Kód projdi funkci pro zařazení bodů a pak druhou ukázku se smyčkou. Otestuj přesné hranice 9, 10, 15, 16, maximum 20, chybných 21 a řetězec „10“. Nakonec předveď, jak by se změnil výstup po záměně break za continue."
      ]
    ],
    "examples": [
      [
        "Hranice výsledků · JavaScript",
        "function grade(x) {\n  if (!Number.isInteger(x) || x < 0 || x > 20)\n    return \"neplatné\";\n  if (x >= 16) return \"výborné\";\n  if (x >= 10) return \"splněno\";\n  return \"oprava\";\n}\nconsole.log([9, 10, 15, 16, \"10\"].map(grade));",
        "Výsledkem je oprava, splněno, splněno, výborné a neplatné. Každý return ukončí funkci, takže po první splněné podmínce nemůže dojít k přepsání výsledku."
      ],
      [
        "Průchod dávkou · JavaScript",
        "let total = 0, passed = 0;\nfor (const x of [16, null, 9, 0, \"STOP\", 20]) {\n  if (x === \"STOP\") break;\n  if (x === null) continue;\n  if (!Number.isInteger(x) || x < 0 || x > 20)\n    throw new Error(\"Chybná dávka\");\n  total++;\n  if (x >= 10) passed++;\n}\nconsole.log(passed, total); // 1 3",
        "STOP kontroluji před číselnou validací. Při záměně break za continue by se započítala i poslední dvacítka a výsledek by byl 2 ze 4."
      ]
    ],
    "oral": [
      [
        "Jak zapíšeš 0 ≤ x ≤ 20 v JavaScriptu?",
        "Jako x >= 0 && x <= 20. Zřetězené porovnání by nejprve vytvořilo boolean a ten by se při druhém porovnání mohl převést na číslo."
      ],
      [
        "Vrací && vždy boolean?",
        "V JavaScriptu vrací první nepravdivý operand, případně poslední operand. Například 0 && 7 vrátí číslo 0. Pro skutečný boolean můžu použít Boolean."
      ],
      [
        "Co je výlučné nebo?",
        "XOR platí právě při jednom pravdivém vstupu. Pro dvě skutečné logické hodnoty ho lze vyjádřit pomocí a !== b."
      ],
      [
        "Jak odhalíš chybu o jedničku?",
        "Zkontroluji první a poslední iteraci. U pole délky jedna musí být jediný použitý index 0. Test i <= délka by zkusil ještě index 1."
      ],
      [
        "Co udělá break ve switch uvnitř cyklu?",
        "Ukončí nejbližší switch. Cyklus pokračuje příkazem za ním. Pro ukončení celé funkce je možné podle záměru použít return."
      ],
      [
        "Kdy se hodí předčasný návrat?",
        "Například při neplatném vstupu. Funkce hned skončí s chybou a hlavní výpočet nemusím vnořovat do několika dalších větví."
      ]
    ]
  },
  "5": {
    "blocks": [
      [
        "Co putuje mezi programem a souborem",
        "Program získává vstupy například z terminálu, souboru nebo sítě. Výsledek může vrátit na obrazovku nebo uložit. Standardní vstup, standardní výstup a chybový výstup jsou oddělené proudy. Díky tomu můžu přesměrovat čistá data do souboru a diagnostiku vidět na obrazovce. Soubor obsahuje bajty. U textu potřebuji znát kódování, například UTF-8. Jestliže české jméno přečtu v jiném kódování, může se poškodit, i když bajty zůstaly stejné. Obrázek nebo archiv zpracovávám jako binární data podle jeho formátu. Absolutní cesta určuje místo od kořene, relativní vychází z určité základní složky. Při chybějícím souboru proto zkontroluji také pracovní adresář procesu."
      ],
      [
        "Životní cyklus souboru",
        "Při otevření volím režim. Čtení obvykle vyžaduje existující soubor, zápis může původní obsah zkrátit na nulu a připojení přidává data na konec. Po práci uvolním prostředky i v případě výjimky. Pomůže konstrukce with v Pythonu nebo blok finally. Knihovny používají vyrovnávací paměti, aby nesahaly na disk kvůli každému znaku. Malý konfigurační soubor lze načíst celý. U mnohagigabajtového záznamu zpracuji po řádcích nebo blocích jen část dat a držím si průběžný výsledek. Počítám s tím, že čtení může selhat, adresář nemusí existovat a disk může být plný. U důležitého exportu nejprve vytvořím dočasný soubor a po dokončení ho na podporovaném souborovém systému přejmenuji na cílový."
      ],
      [
        "JSON, XML a význam dat",
        "Serializace převádí data programu do podoby vhodné pro přenos nebo uložení. Deserializace z ní sestavuje hodnoty. JSON má objekty s textovými klíči, pole, řetězce, čísla, logické hodnoty a null. Řetězce vyžadují dvojité uvozovky. Datum se obvykle přenáší jako domluvený text. XML je strom elementů s jediným kořenovým prvkem, atributy a textovým obsahem. Zápis <zak id=\"7\"><body>12</body></zak> nese údaje, které lze v JSON vyjádřit objektem. V XML musím speciální znaky v textu vhodně escapovat, například ampersand jako &amp;. Syntakticky správný dokument může stále obsahovat nesmyslné body. Schéma pomůže hlídat strukturu a datové typy, aplikační pravidla mohou navíc ověřit, že žák skutečně patří do dané třídy."
      ],
      [
        "Důvěra ke vstupu a ochrana dat",
        "Před importem omezím velikost souboru, vyžádám očekávaný formát a po načtení zkontroluji typy, rozsahy a povinná pole. Název dodaný uživatelem nepoužiji přímo jako libovolnou cestu k zápisu. Uložiště má vyhrazenou složku a jména generuje aplikace. Oprávnění určují, kdo smí soubor číst nebo měnit. Šifrování chrání čitelnost obsahu před lidmi bez klíče. Symetrický postup používá sdílený tajný klíč, asymetrický pracuje s veřejným a soukromým klíčem. Použil bych ověřenou knihovnu a autentizované šifrování, které při čtení pozná také změnu chráněných dat. Klíče spravuji odděleně. Samotné kódování Base64 umí každý obrátit. Záloha zase řeší ztrátu dat, takže potřebuji ověřit i možnost obnovy."
      ],
      [
        "Návrh importu výsledků",
        "Nakresli tok soubor → čtení textu → parser → validace → uložení výsledků. Pro každou šipku jmenuj jeden možný problém. Soubor chybí, obsah má špatné kódování, v JSON chybí závorka, body jsou záporné nebo selže zápis. Rozhodnu se, že jedna chybná položka zastaví celý import. Nejprve proto ověřím všechny řádky a teprve poté změním uložené výsledky. U chyby uvedu číslo záznamu a pravidlo, které porušil. Na kartě Kód projdi převod objektu na text a zpátky. Pak porovnej malý ukázkový soubor s případem velkého seznamu. Pro průběžné zpracování můžu domluvit formát s jedním samostatným JSON objektem na každém řádku. Běžné víceřádkové JSON pole tímto způsobem rozdělit nemůžu."
      ]
    ],
    "examples": [
      [
        "Kontrola importu · JavaScript",
        "function readScores(text) {\n  const rows = JSON.parse(text);\n  if (!Array.isArray(rows)) throw Error(\"Očekávám pole\");\n  rows.forEach((row, i) => {\n    const x = row?.body;\n    if (!Number.isInteger(x) || x < 0 || x > 20)\n      throw Error(\"Neplatné body, záznam \" + (i + 1));\n  });\n  return rows;\n}\nconst text = JSON.stringify([{ body: 0 }, { body: 16 }]);\nconsole.log(readScores(text).length); // 2",
        "Nula je platný počet bodů. Změň 16 na textový řetězec a porovnej chybu kontroly s chybou parseru při vynechané závorce."
      ],
      [
        "Zápis a čtení v dočasné složce · Node.js (.cjs)",
        "const fs = require(\"node:fs\");\nconst path = require(\"node:path\");\nconst os = require(\"node:os\");\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), \"skola-\"));\nconst file = path.join(dir, \"ukazka.json\");\ntry {\n  fs.writeFileSync(file, JSON.stringify({ jmeno: \"Jiří\" }), \"utf8\");\n  const text = fs.readFileSync(file, \"utf8\");\n  console.log(JSON.parse(text).jmeno); // Jiří\n} finally {\n  if (fs.existsSync(file)) fs.unlinkSync(file);\n  fs.rmdirSync(dir);\n}",
        "Program vytvoří vlastní dočasný adresář a po sobě uklidí. Synchronní operace blokují běh, což je u krátké ukázky přijatelné. U serveru bych použil asynchronní rozhraní."
      ]
    ],
    "oral": [
      [
        "Co se stane při otevření v režimu přepsání?",
        "Existující obsah se může ztratit už při otevření. Proto předem zkontroluji cíl a u důležitých dat zapisuji do nového souboru."
      ],
      [
        "Je validní JSON automaticky platný import?",
        "Ne. Samotné číslo 42 je platný JSON, zatímco naše aplikace očekává pole objektů s body. Tyto požadavky kontroluje zvlášť."
      ],
      [
        "Jak se liší CSV a JSON?",
        "CSV přirozeně popisuje tabulkové řádky a vyžaduje dohodu o oddělovači, uvozování a typech. JSON snáze vyjádří vnořené seznamy a objekty."
      ],
      [
        "Proč nestačí přípona souboru?",
        "Jméno lze změnit bez změny obsahu. Použiji omezení velikosti, odpovídající parser a kontrolu skutečné struktury dat."
      ],
      [
        "Jak se liší hash a šifrování?",
        "Šifrovaná data lze se správným klíčem dešifrovat. Hash je jednosměrný otisk. Pro ukládání hesel používám specializovanou funkci pro hesla se solí."
      ],
      [
        "Proč číst po blocích?",
        "Nemusím držet celý soubor v paměti. Hranice bloků ale může rozdělit řádek nebo vícebajtový znak, takže používám proudový dekodér a nedokončený zbytek uchovám."
      ]
    ]
  },
  "6": {
    "blocks": [
      [
        "Funkce jako pojmenovaná část řešení",
        "Funkce sdružuje příkazy, které mají společný účel. U objednávky rozdělím problém na kontrolu položek, výpočet ceny, aplikaci slevy a zobrazení výsledku. Každou část lze vysvětlit a otestovat zvlášť. Než napíšu tělo funkce, určím její smlouvu. Jaké hodnoty přijímá, co přesně vrátí, v jakých jednotkách a co udělá při chybném vstupu? U výpočtu ceny může být vstupem počet kusů a jednotková cena v haléřích, výstupem celkový počet haléřů. Deklarace představí funkci pod jménem, definice obsahuje její implementaci a volání ji použije s konkrétními daty. V JavaScriptu deklarace funkce obvykle zahrnuje i tělo, zatímco například v C lze uvést samostatný prototyp."
      ],
      [
        "Parametry, argumenty a lokální stav",
        "Parametr je jméno uvedené u definice. Argument je skutečná hodnota, kterou předám při volání. Ve volání linePrice(2500, 3) dostane první parametr cenu 2500 haléřů a druhý počet tři. Záměna pořadí nemusí být vidět u násobení, ale u výpočtu slevy už význam změní. Výchozí parametr umožní vynechat běžnou hodnotu. V JavaScriptu se použije při vynechání nebo při undefined. Null je samostatná hodnota. Parametry se předávají hodnotou. U objektu se kopíruje hodnota odkazu, takže dvě proměnné mohou ukazovat na stejný objekt. Změnu vlastnosti uvidí i volající. Přiřazení zcela nového objektu lokálnímu parametru nezmění původní proměnnou volajícího. Nakresli oba odkazy před změnou a po ní."
      ],
      [
        "Návrat, rozsah platnosti a vedlejší účinky",
        "Příkaz return ukončí aktuální volání a předá výsledek místu, odkud byla funkce zavolána. Console.log vypíše informaci na konzoli. Když funkce cenu jen vypíše, nemám číselný výsledek pro další výpočet. Běžná funkce JavaScriptu bez explicitního návratu vrátí undefined. Proměnné let a const mají blokový rozsah platnosti. Uvnitř funkce můžu číst také proměnné z okolního lexikálního prostředí. Skrytá závislost na měnitelné globální sazbě ale komplikuje testování. Čistá funkce se stejnými vstupy dává stejný výsledek bez pozorovatelných vedlejších účinků. Uložení na disk nebo změna stránky jsou potřebné účinky, které se vyplatí oddělit od výpočtu. Chybný vstup lze podle smlouvy signalizovat výjimkou nebo zvláštní návratovou hodnotou."
      ],
      [
        "Co se děje při volání",
        "Když hlavní program požádá o celkovou cenu a ta zavolá výpočet jedné položky, musí si běhové prostředí pamatovat, kam se po dokončení vrátit. Vysvětlím to pomocí zásobníku volání. Každé aktivní volání má svůj rámec s informacemi o průběhu, parametrech a lokálních hodnotách. Po návratu nejvnitřnějšího volání pokračuje jeho volající. U rekurze volá funkce samu sebe s menší úlohou. Potřebuji základní případ a krok, který se k němu přibližuje. U součtu od 1 do n ukážu součet(3) jako 3 + součet(2), až se dostanu k nule. Při návratu vzniknou výsledky 0, 1, 3 a 6. Pro dlouhé posloupnosti bývá cyklus úspornější na zásobník."
      ],
      [
        "Praktická obhajoba návrhu",
        "Na kartě Kód začni funkcí pro cenu položky. Tři kusy po 2500 haléřích dají 7500 haléřů. Řekni, zda nula kusů má být platný vstup a proč by záporné množství mohlo být samostatná operace vrácení zboží. Navrhni testy pro jeden kus, chybějící argument, záporné číslo a desetinný počet. Potom ukaž funkci vracející jinou funkci. Obchod má více zákaznických skupin a pro každou si chce připravit výpočet jiné slevy. Vnitřní funkce si zachovává přístup k parametru vnější funkce i po jejím návratu. Tomu říkáme uzávěr. Ukaž, že dva vytvořené výpočty mají různá prostředí. Nakonec vysvětli, proč může nastat rozdíl mezi zaokrouhlením každé položky a zaokrouhlením celé objednávky."
      ]
    ],
    "examples": [
      [
        "Cena v haléřích · JavaScript",
        "function linePrice(unit, count = 1) {\n  if (!Number.isSafeInteger(unit) || unit < 0 ||\n      !Number.isSafeInteger(count) || count < 0)\n    throw Error(\"Neplatná položka\");\n  const total = unit * count;\n  if (!Number.isSafeInteger(total)) throw Error(\"Mimo rozsah\");\n  return total;\n}\nconsole.log(linePrice(2500, 3)); // 7500\nconsole.log(linePrice(2500));    // 2500",
        "Výchozí počet je jeden. Zkus předat nulu, která musí vrátit nulu, a potom undefined, které aktivuje výchozí hodnotu. Výsledek součinu ověřuji kvůli omezené přesnosti."
      ],
      [
        "Uzávěr nad procentem slevy · JavaScript",
        "function discount(percent) {\n  if (!Number.isInteger(percent) || percent < 0 || percent > 100)\n    throw Error(\"Neplatná sleva\");\n  return price => Math.round(price * (100 - percent) / 100);\n}\nconst student = discount(10);\nconst staff = discount(20);\nconsole.log(student(7500), staff(7500)); // 6750 6000\nconsole.log([1000, 2000].map(student)); // [900, 1800]",
        "Vnitřní funkce očekává nezápornou cenu v haléřích v běžném rozsahu. Map dostává funkci jako hodnotu a volá ji pro každou položku. Zaokrouhlujeme výslednou cenu na celé haléře."
      ]
    ],
    "oral": [
      [
        "Jak se liší procedura od funkce?",
        "Tradičně procedura provádí akci bez výsledné hodnoty a funkce hodnotu vrací. Některé jazyky používají pro obojí stejnou konstrukci, třeba funkci s návratovým typem void."
      ],
      [
        "Co je callback?",
        "Funkce předaná jiné části programu, která ji může zavolat. U map se zavolá pro každý prvek hned při zpracování, u události může přijít na řadu později."
      ],
      [
        "Lze vrátit více údajů?",
        "Ano, například jedním objektem se jmény cena, daň a celkem. Volající může potřebné vlastnosti vybrat a nemusí si pamatovat pořadí."
      ],
      [
        "Co je přetěžování funkcí?",
        "Některé jazyky dovolují více funkcí stejného jména s různými parametry. V běžném JavaScriptu se podle deklarovaných typů parametrů automaticky nevybírá mezi více těly."
      ],
      [
        "Co se stane bez základního případu rekurze?",
        "Jestliže se volání opakují bez ukončení, typicky dojde místo na zásobníku. Samotná existence základního případu nestačí, pokud se k němu argument nepřibližuje."
      ],
      [
        "Kdy se vyplatí objekt místo mnoha parametrů?",
        "Když je argumentů hodně, některé jsou volitelné nebo mají stejný typ. Pojmenované vlastnosti jako unit a count usnadní čtení i kontrolu volání."
      ]
    ]
  }
});
