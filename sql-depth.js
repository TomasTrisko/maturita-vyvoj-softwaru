Object.assign(window.depth, {
  "19": {
    "blocks": [
      [
        "Databáze, správce a celý systém",
        "Představ si, že škola eviduje studenty, otevřené kurzy a přihlášky. Databáze neboli DB je uspořádaný soubor těchto souvisejících dat. Patří sem například řádek, podle kterého se Eva přihlásila na kurz SQL. Systém řízení báze dat, anglicky DBMS nebo česky SŘBD, je programové vybavení, které data spravuje. Příkladem je PostgreSQL. Stejná instalace může obsluhovat více databází. Databázový systém čili DBS tvoří v užším pojetí databáze a její správce, v širším se zahrnují i obslužné aplikace, uživatelé a technické prostředky. Vysvětli rozdíl na poruše portálu. Nefunkční přihlašovací formulář ještě neznamená, že zmizela data nebo že databázový server neodpovídá. Uveď ještě vlastní příklad z e-shopu a přiřaď role."
      ],
      [
        "Kdo komunikuje s kým",
        "V jednovrstvém řešení může místní program používat vestavěnou databázi SQLite ve stejném procesu. U dvouvrstvé architektury komunikuje klientská aplikace přímo s databázovým serverem. Třívrstvý portál rozdělí práci mezi prohlížeč, aplikační server a databázi. Prohlížeč zobrazí formulář a odešle číslo kurzu. Server podle přihlášení rozpozná studenta, ověří oprávnění a předá databázi parametrizovaný příkaz. Databáze zkontroluje omezení a vrátí výsledek, který aplikace převede na zprávu pro uživatele. Rozdělení vrstev popisuje odpovědnosti, všechny tři mohou při vývoji běžet na jednom počítači. Jiný pohled nabízí rozdělení na externí pohledy uživatelů, společné logické schéma a vnitřní fyzické uložení. Přidání indexu typicky nevyžaduje změnu formuláře ani dotazu."
      ],
      [
        "Jak správce vyřídí jeden dotaz",
        "Při požadavku na seznam přihlášených správce rozpozná syntaxi SQL, přiřadí názvy ke skutečným tabulkám a sloupcům a při zpracování zkontroluje přístupová práva. Optimalizátor odhadne počet odpovídajících řádků podle statistik a porovná možné plány. Jestliže hledám jedinou přihlášku mezi milionem řádků, vyplatí se postupovat podle indexu. Když potřebuji skoro všechny řádky malé tabulky, může být levnější projít je postupně. Vykonavatel provede vybraný plán a pracuje přitom s datovými stránkami, které mohou být v paměti. Index zabírá prostor a při změnách se musí udržovat. Vysvětli, proč samotná existence indexu nezaručuje jeho použití, a ukaž v příkladu rozdíl mezi odhadem plánu a skutečným výsledkem dotazu."
      ],
      [
        "Volba datového modelu",
        "Hierarchický model organizuje záznamy jako strom, v němž má potomek jednoho rodiče. Dobře vystihuje členění dokumentu, ale student zapsaný do více kurzů se do takového stromu obtížně zařazuje. Síťový model dovoluje více vazeb mezi záznamy a pracuje s navigací po těchto vazbách. Relační model uloží studenty a kurzy odděleně a jejich spojení popíše řádky přihlášek. Dokumentový model může uložit celý popis kurzu včetně různě strukturovaných lekcí v jednom dokumentu. Grafová databáze vyjádří třeba návaznosti předmětů hranami mezi uzly. Úložiště klíč–hodnota umožní načíst obsah podle známého klíče. Volbu obhaj podle typických dotazů, požadované kontroly vazeb a četnosti změn, nikoli jen velikosti databáze."
      ],
      [
        "Poslední místo v kurzu a ACID",
        "Dva studenti současně vidí poslední místo. Kdyby oba přečetli jedničku a později ji přepsali nulou, mohly by vzniknout dvě přihlášky. V jedné transakci nejprve podmíněně sniž počet míst. Jen při změně jednoho řádku vytvoř přihlášku. Atomicita znamená, že oba kroky uspějí společně, případně se vrátí. Konzistence vyžaduje zachování pravidel včetně nezáporného počtu míst, k čemuž musí přispět také správně napsaná aplikace. Izolace určuje, jak se souběžné transakce ovlivňují. V PostgreSQL při běžné úrovni Read Committed druhá změna stejného řádku počká a po potvrzení první znovu prověří podmínku. Trvalost znamená, že řádně potvrzená změna při standardním nastavení přežije pád systému. Předveď i vrácení změny v ukázce."
      ]
    ],
    "examples": [
      [
        "Jak číst odhad plánu · PostgreSQL",
        "CREATE TEMP TABLE prihlaseni (student int PRIMARY KEY);\nINSERT INTO prihlaseni SELECT generate_series(1, 10000);\nANALYZE prihlaseni;\nEXPLAIN SELECT * FROM prihlaseni WHERE student = 501;\nSELECT * FROM prihlaseni WHERE student = 501;",
        "První dotaz s EXPLAIN jen popíše plán. Hledej název způsobu přístupu a odhad rows. Primární klíč zajišťuje nejvýše jednu shodu. Druhý dotaz skutečně načte řádek 501. Zkus podmínku student > 1 a porovnej plány."
      ],
      [
        "Rezervace s návratem zpět · PostgreSQL",
        "BEGIN;\nCREATE TEMP TABLE mista (\n  id int PRIMARY KEY,\n  volno int NOT NULL CHECK (volno >= 0)\n);\nCREATE TEMP TABLE rezervace (\n  kurz int REFERENCES mista(id), student int,\n  PRIMARY KEY (kurz, student)\n);\nINSERT INTO mista VALUES (1, 1);\nCOMMIT;\n\nBEGIN;\nWITH zmena AS (\n  UPDATE mista SET volno = volno - 1\n  WHERE id = 1 AND volno > 0 RETURNING id\n)\nINSERT INTO rezervace SELECT id, 42 FROM zmena;\nSELECT * FROM mista;\nROLLBACK;\nSELECT * FROM mista;",
        "UPDATE předává číslo kurzu dál pouze při úspěchu. V transakci vidíš nulu míst, po ROLLBACK opět jedno a rezervace také zmizí. Pro skutečné potvrzení by se použil COMMIT. Dočasné tabulky slouží k ukázce jedné relace klienta, pro souběh klientů by byly potřeba sdílené tabulky."
      ]
    ],
    "oral": [
      [
        "Jaký je rozdíl mezi schématem a stavem dat?",
        "Schéma popisuje strukturu a omezení. Stav jsou konkrétní hodnoty v daném okamžiku. Přihlášením studenta měním stav, přidáním sloupce měním schéma."
      ],
      [
        "Co je fyzická nezávislost dat?",
        "Správce může změnit fyzický přístup k datům, například přidat index, aniž musí uživatel přepisovat logický dotaz."
      ],
      [
        "Proč nestačí jeden sdílený CSV soubor?",
        "CSV popíše řádky, ale samo nezajišťuje cizí klíče, izolaci souběžných změn ani návrat celé skupiny operací při chybě. Tyto mechanismy by musela dodat aplikace."
      ],
      [
        "Nahradí transakční protokol zálohu?",
        "Samotný protokol změn nestačí při ztrátě všech datových souborů. Obnova do určitého okamžiku typicky potřebuje výchozí zálohu a navazující archiv změn."
      ],
      [
        "Co znamená zablokování dvou transakcí navzájem?",
        "Každá drží zámek potřebný druhou a obě čekají. Správce může jednu ukončit. Riziko sníží jednotné pořadí zamykání a krátké transakce."
      ],
      [
        "Může být NoSQL databáze transakční?",
        "Ano. NoSQL zahrnuje různé datové modely. Podporu transakcí a jejich rozsah, třeba přes více dokumentů, je potřeba posuzovat podle konkrétního systému."
      ]
    ]
  },
  "20": {
    "blocks": [
      [
        "Od zadání k pravidlům",
        "U návrhu školní knihovny začni větou, že potřebuješ evidovat, kdo má právě půjčený který výtisk a kdy ho má vrátit. Nejdříve se ptej knihovníka na skutečný provoz. Může mít jeden titul několik výtisků? Může si jeden čtenář stejný výtisk půjčit opakovaně? Chceme historii, nebo jen aktuální stav? Na odpovědích závisí budoucí klíče a vztahy. Sepiš také typické výstupy, například seznam nevrácených knih po termínu. Konceptuální návrh zachytí pojmy a pravidla bez vazby na konkrétní databázový produkt. Logický návrh převede pojmy do tabulek s klíči. Při fyzickém návrhu řešíš konkrétní typy, indexy a způsob uložení s ohledem na používané dotazy. Ověř přitom i předpokládaný denní počet výpůjček."
      ],
      [
        "Entity, atributy a identifikace",
        "Typ entity označuje skupinu objektů se společnými vlastnostmi. Čtenář je typ, Eva s číslem průkazu 103 je jeho konkrétní výskyt. Mezi atributy patří jméno, e-mail a datum registrace. Jméno není spolehlivým identifikátorem, protože dva lidé se mohou jmenovat stejně. U přirozeného identifikátoru ověř jedinečnost i stabilitu v čase. Jestliže se číslo průkazu při výměně mění, zvaž samostatné technické ID čtenáře. Pro knihu rozliš bibliografický záznam konkrétního vydání a jeho fyzický výtisk. Několik kusů téhož vydání může mít shodné ISBN, každý kus však musí mít vlastní inventární číslo. Datum narození může být uložené, věk se zpravidla dopočítá, aby se nemusel každý den aktualizovat."
      ],
      [
        "Kardinalita a povinnost účasti",
        "U každého vztahu polož dvě otázky pro každý směr. Jak málo a jak mnoho protějšků může připadat na jeden objekt? Vztah vydání a výtisku je 1:N. Jeden výtisk patří k právě jednomu vydání. Jedno vydání může být v katalogu ještě před nákupem, proto má nula až mnoho výtisků. Minimum vyjadřuje povinnou či nepovinnou účast, tedy parcialitu. Maximum rozlišuje jeden a mnoho. Vazbu 1:1 dostaneš, pokud čtenář smí mít maximálně jeden aktuální průkaz a každý vydaný průkaz patří jednomu čtenáři. V historii je vztah čtenářů a výtisků M:N. Jeden čtenář čte různé kusy a tentýž kus postupně vystřídá více čtenářů. Ukaž rozdíl mezi dnešním stavem a celou historií."
      ],
      [
        "Čtení a převod ER diagramu",
        "Nakresli obdélníky Čtenář, Výpůjčka, Výtisk a Vydání. Dovnitř zapiš identifikátory a důležité atributy. V běžném zápisu s intervaly umísti u konce spojnice počet výskytů na tomto konci pro jeden výskyt na konci opačném. Čtenář (1..1) — (0..N) Výpůjčka tedy znamená, že každá výpůjčka má jednoho čtenáře. Cizí klíč čtenáře ulož do Výpůjčky na straně mnoha a označ ho jako povinný. Podobně připoj výtisk. Vztah 1:1 lze vynutit jedinečností cizího klíče. Povinný odkaz na rodiče však sám nevynutí, aby každý rodič měl potomka. Pokud by každé vydání muselo mít výtisk, musí návrh řešit také okamžik jejich společného založení. Při kreslení vždy vysvětli význam zvolené značky."
      ],
      [
        "Prověř návrh na časové ose",
        "Nakresli dvě výpůjčky stejného kusu stejným čtenářem. První začala v lednu a skončila v únoru. Druhá začala v březnu a trvá. Dvojice čtenář a výtisk proto nestačí jako primární klíč. Přidej číslo výpůjčky a do tohoto záznamu ulož začátek, termín a skutečné vrácení. NULL u vrácení bude podle domluvy značit otevřenou výpůjčku. Zkus vložit další otevřenou výpůjčku téhož kusu jinému člověku. Takovou situaci zakáže jedinečný index omezený na otevřené záznamy. Vysvětli i hranici tohoto řešení. Při zpětném doplňování již uzavřených období index neodhalí jejich časový překryv. Nakonec zkontroluj, že lze založit i čtenáře bez jediné výpůjčky. Předveď nakonec výpis čtenářů včetně těch s nulovým počtem výpůjček."
      ]
    ],
    "examples": [
      [
        "Katalog a fyzické kusy · PostgreSQL",
        "CREATE TEMP TABLE vydani (\n  id int PRIMARY KEY, nazev text NOT NULL\n);\nCREATE TEMP TABLE vytisk (\n  inventar int PRIMARY KEY,\n  vydani_id int NOT NULL REFERENCES vydani(id)\n);\nINSERT INTO vydani VALUES (1, 'Linux'), (2, 'Sítě');\nINSERT INTO vytisk VALUES (101, 1), (102, 1);\nSELECT v.nazev, COUNT(t.inventar) AS kusu\nFROM vydani v LEFT JOIN vytisk t ON t.vydani_id = v.id\nGROUP BY v.id, v.nazev ORDER BY v.id;",
        "Linux má dva kusy, Sítě zatím žádný. LEFT JOIN zachová i vydání bez výtisku. Cizí klíč spolu s NOT NULL naopak nedovolí založit výtisk bez platného vydání."
      ],
      [
        "Opakované výpůjčky · PostgreSQL",
        "CREATE TEMP TABLE vypujcka (\n  id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  ctenar int NOT NULL, kus int NOT NULL,\n  zacatek date NOT NULL, termin date NOT NULL,\n  vraceno date,\n  CHECK (termin >= zacatek),\n  CHECK (vraceno >= zacatek)\n);\nCREATE UNIQUE INDEX jeden_drzi\nON vypujcka (kus) WHERE vraceno IS NULL;\nINSERT INTO vypujcka (ctenar, kus, zacatek, termin, vraceno)\nVALUES (9, 101, '2027-01-15', '2027-02-15', '2027-02-01'),\n       (9, 101, '2027-03-01', '2027-04-01', NULL);\nSELECT kus FROM vypujcka WHERE vraceno IS NULL;",
        "Výsledkem je jednou 101. První řádek už do částečného indexu nepatří. V samostatné ukázce jsou čísla čtenáře a kusu zjednodušená, v celém modelu by odkazovala na příslušné tabulky cizími klíči."
      ]
    ],
    "oral": [
      [
        "Jak bys uložil více autorů jednoho vydání?",
        "Vytvořil bych Autora a spojovací tabulku Autorství s odkazy na autora i vydání. Do Autorství mohu uložit také pořadí autorů na obálce."
      ],
      [
        "Je každá spojovací tabulka tvořena jen dvěma sloupci?",
        "Ne. Může nést i vlastnosti vztahu. Výpůjčka má vlastní datum začátku a číslo, protože se stejná dvojice účastníků může opakovat."
      ],
      [
        "Co znamená slabá entita?",
        "K její identifikaci potřebuji identifikátor vlastníka. Pokud se kusy číslují vždy od jedničky v rámci vydání, kus identifikuje až dvojice vydání a místního čísla."
      ],
      [
        "Má být dostupnost knihy uložena jako ano či ne?",
        "Pokud dostupnost závisí jen na otevřené výpůjčce, lze ji odvodit. Při opravách nebo rezervacích musím do rozhodování zahrnout další pravidla a stav kusu."
      ],
      [
        "Kdy se z vazby 1:1 stane 1:N?",
        "Když začnu uchovávat historii vyměněných průkazů. Čtenář může mít za život více průkazů, i když v jednom okamžiku smí používat pouze jediný."
      ],
      [
        "Jak návrh ověříš s knihovníkem?",
        "Nechám ho projít konkrétní příběhy od nákupu knihy po opakované půjčení. U každého kroku ukážu vzniklé záznamy a zkontroluji, že z nich sestavím potřebné výpisy."
      ]
    ]
  },
  "21": {
    "blocks": [
      [
        "Relace a její vlastnosti",
        "Představ si schéma Zápis(student, kurz, známka). Každý atribut má jméno a doménu, tedy množinu přípustných hodnot, například známky jedna až pět. Jedna n-tice přiřadí hodnotu každému atributu. Konkrétní relace je množina těchto n-tic, kterou kreslíme jako tabulku. Počet atributů se nazývá stupeň relace, počet n-tic její kardinalita. U tabulky tří sloupců se stovkou zápisů dostaneš tedy stupeň tři a kardinalitu sto. V čistém relačním modelu nemají n-tice dané pořadí a stejná n-tice se nevyskytuje dvakrát. SQL se od teorie liší. Bez omezení může tabulka obsahovat duplicitní řádky a SQL používá i zvláštní značku NULL pro chybějící údaj. Při výpisu si pořadí vyžádej klauzulí ORDER BY."
      ],
      [
        "Klíče a funkční závislosti",
        "Množina atributů X funkčně určuje Y, pokud se libovolné dva řádky shodné v X musí shodovat také v Y. Zápis kurz → název vyjadřuje pravidlo, že konkrétní číslo kurzu určuje jeho název. Opačný směr neplatí, pokud mají dva kurzy stejný název. Nadklíč určuje všechny atributy řádku, kandidátní klíč je nadklíč, z něhož již nelze žádný atribut odebrat. Jeden kandidátní klíč zvolíme jako primární. Má-li každý student jediné hodnocení za kurz, může být klíčem dvojice student a kurz. Přidání známky k této dvojici vytvoří další nadklíč, který už není minimální. Cizí klíč odkazuje na jedinečný identifikátor v cílové tabulce a hlídá platnost vazeb."
      ],
      [
        "Anomálie a první normální forma",
        "Na tabuli napiš tabulku obsahující číslo studenta, jeho jméno a seznam dvojic kurz a známka v jedné buňce. Najít všechny studenty konkrétního kurzu by vyžadovalo rozebírat seznam. V první normální formě má každý atribut jednu hodnotu podle zvolené domény. Proto vytvoř jeden řádek na zápis a odděl kurz od známky. Ani tak návrh ještě nemusí být dobrý. Když ke každému zápisu připíšeš název kurzu, přejmenování vyžaduje opravu mnoha řádků a hrozí nekonzistence. Bez studenta nelze založit samostatný kurz, protože by chyběla část klíče. Smazáním posledního zápisu by zmizel také název kurzu. Takto předveď aktualizační, vkládací a mazací anomálii. Zkus každou z nich předvést na konkrétních hodnotách."
      ],
      [
        "Od druhé ke třetí normální formě",
        "Vezmi relaci Zápis(student, kurz, jménoStudenta, názevKurzu, učitel, kabinet, známka). Předpokládej jednoho učitele na kurz a jeden kabinet na učitele. Klíčem je dvojice student a kurz. Druhá normální forma vyžaduje první formu a plnou závislost každého atributu mimo všechny kandidátní klíče na každém kandidátním klíči. Jméno určuje už student, název a učitele už kurz. Odděl tedy Studenta a Kurz, v Zápisu nech dvojici a známku. V Kurzu zbývá nepřímá závislost kurz → učitel → kabinet. Odděl Učitele s kabinetem. Pro třetí normální formu musí u každé netriviální závislosti X → A platit, že X je nadklíč, nebo A patří do některého kandidátního klíče."
      ],
      [
        "Ověření rozkladu na datech",
        "Nakresli studenty Evu a Jana, kteří chodí na stejný kurz SQL. Oba dostali jinou známku. Při rozkladu vytvoř dva řádky Studentů, jediný řádek Kurzu, jeden řádek Učitele a dva Zápisy. Ukaž, že po spojení přes správné identifikátory získáš oba původní řádky bez ztrát i bez smyšlených kombinací. Tomu se říká bezeztrátový rozklad. Při spojení jen podle nejedinečného jména by mohl vzniknout chybný výsledek. Zkontroluj také zachování závislostí. Například pravidlo jeden kabinet na učitele lze teď hlídat přímo v tabulce Učitel. Na závěr změň kabinet v jediném záznamu a vysvětli, proč nový údaj uvidíš u obou studentů. Porovnej počet nutných oprav s původním nerozděleným návrhem."
      ]
    ],
    "examples": [
      [
        "Odhalení nekonzistence · PostgreSQL",
        "WITH puvodni(student, kurz, nazev, znamka) AS (\n  VALUES (1, 7, 'SQL', 1), (2, 7, 'Databáze', 2),\n         (1, 8, 'HTML', 1)\n)\nSELECT kurz, COUNT(DISTINCT nazev) AS nazvu\nFROM puvodni\nGROUP BY kurz\nHAVING COUNT(DISTINCT nazev) > 1;",
        "Kurz 7 má dva názvy. To vyvrací požadovanou závislost kurz → název u těchto dat. Prázdný výsledek by jen ukázal, že v daném vzorku není konflikt neprázdných údajů. Obecné pravidlo musíme potvrdit ze zadání."
      ],
      [
        "Složení původního přehledu · PostgreSQL",
        "WITH student(id, jmeno) AS (VALUES (1, 'Eva'), (2, 'Jan')),\nucitel(id, kabinet) AS (VALUES (5, 'B12')),\nkurz(id, nazev, ucitel_id) AS (VALUES (7, 'SQL', 5)),\nzapis(student_id, kurz_id, znamka) AS (\n  VALUES (1, 7, 1), (2, 7, 2)\n)\nSELECT s.jmeno, k.nazev, u.kabinet, z.znamka\nFROM zapis z\nJOIN student s ON s.id = z.student_id\nJOIN kurz k ON k.id = z.kurz_id\nJOIN ucitel u ON u.id = k.ucitel_id\nORDER BY s.id;",
        "WITH připraví čtyři pojmenované vstupy pro jeden příkaz. Eva má jedničku a Jan dvojku. Změň B12 na A10 a spusť dotaz znovu. Oba řádky zobrazí nový kabinet, přestože jsi změnil jedno místo."
      ]
    ],
    "oral": [
      [
        "Co kdyby měl student více pokusů o zkoušku?",
        "Přidal bych číslo pokusu do klíče hodnocení, případně samostatnou tabulku Pokus odkazující na Zápis. Známka by potom závisela i na pokusu."
      ],
      [
        "Vyřeší přidání umělého ID všechny problémy normalizace?",
        "Ne. Původní závislosti mezi ostatními údaji nezmizí. Musím kontrolovat i další kandidátní klíče a zabránit porušení původních pravidel jedinečnosti."
      ],
      [
        "Co je triviální funkční závislost?",
        "Pravá strana je obsažena v levé. Například dvojice student a kurz vždy určuje studenta. Taková závislost neklade na data další požadavek."
      ],
      [
        "Kdy se tabulka s jedním primárním klíčem dostane automaticky do 2NF?",
        "Při splněné 1NF a pouze jednosloupcových kandidátních klíčích, pokud neuvažujeme konstantní atributy závislé na prázdné množině. Samotný jednosloupcový primární klíč nevylučuje další složený kandidátní klíč."
      ],
      [
        "Čím je přísnější Boyceova–Coddova forma?",
        "U každé netriviální funkční závislosti musí být levá strana nadklíčem. Výjimku pro pravou stranu patřící do kandidátního klíče tato forma nepřipouští."
      ],
      [
        "Kdy bys data záměrně duplikoval?",
        "Pokud měření odhalí pomalé opakované sestavování přehledu, mohu udržovat předpočítaný výsledek. Musím určit zdroj pravdy, způsob obnovy a přijatelnou dobu zastarání."
      ]
    ]
  },
  "22": {
    "blocks": [
      [
        "Čísla podle významu hodnot",
        "U každého atributu si nejdřív ujasni, jaké hodnoty smí nabývat a co s nimi budeš počítat. Počet míst je celé číslo, v PostgreSQL se často použije čtyřbajtový INTEGER s rozsahem od −2 147 483 648 do 2 147 483 647. Pro větší hodnoty můžeš zvolit BIGINT. Typ sám připustí i záporný počet míst, proto přidej omezení. Pro cenu školení použij NUMERIC(8,2). Z osmi desetinných číslic jsou dvě vyhrazeny za desetinnou čárkou, zbývá tedy šest před ní. Při ukládání se nadbytečná desetinná místa zaokrouhlí. REAL a DOUBLE PRECISION ukládají přibližná čísla s plovoucí řádovou čárkou. Hodí se třeba pro fyzikální měření s tolerancí."
      ],
      [
        "Text, čas a pravdivostní hodnoty",
        "Telefon i poštovní směrovací číslo zapisuj jako text, protože zachováváš úvodní nuly a nepočítáš s nimi. CHAR(n) má pevnou délku a doplňuje mezery, VARCHAR(n) omezuje počet znaků, TEXT v PostgreSQL nevyžaduje zadat délku. Omezení délky samo nezaručí správný formát. Datum narození ukládej jako DATE, začátek pravidelné školní hodiny například jako TIME. TIMESTAMP bez časového pásma nese místní datum a čas. Pro okamžik přihlášení z různých zemí se hodí TIMESTAMPTZ, který PostgreSQL při výpisu zobrazí podle pásma relace a neuchovává původní název pásma. Typ BOOLEAN dovoluje TRUE a FALSE. Pokud připustíš NULL, musíš se rozhodnout, jak aplikace zpracuje neznámou odpověď. Na příkladu souhlasu rozliš odmítnutí a dosud nezodpovězenou otázku."
      ],
      [
        "Identita, výchozí hodnoty a kontroly",
        "Primární klíč určuje řádek jednoznačně a všechny jeho části musí být vyplněny. Tabulka může mít jeden primární klíč složený i z více sloupců. Další identifikátory chraň pomocí UNIQUE a podle potřeby NOT NULL. Generování čísla prostřednictvím IDENTITY ušetří ruční přidělování, samotné generování ale nenahrazuje omezení jedinečnosti. DEFAULT doplní hodnotu, když sloupec vynecháš nebo výslovně použiješ klíčové slovo DEFAULT. Vložením NULL běžnou výchozí hodnotu neaktivuješ. Pomocí CHECK porovnej dvě hodnoty stejného řádku, například konec kurzu se začátkem. Kontrola odmítá nepravdu, ale při neznámém výsledku kvůli NULL řádek projde. Povinné datum proto vyžaduje ještě NOT NULL. Prázdný text se zase musí kontrolovat zvlášť."
      ],
      [
        "Cizí klíče a život závislých řádků",
        "Když zápis odkazuje na kurz číslo sedm, cílový řádek musí existovat. Odkaz obvykle vede na primární klíč, může ale vést i na vhodný jedinečný klíč. Pokud je odkaz povinný, přidej NOT NULL. Při pokusu o odstranění kurzu s existujícími zápisy záleží na nastavené akci. RESTRICT mazání odmítne. CASCADE smaže také odpovídající zápisy. SET NULL zachová závislý řádek a zruší vazbu, což je možné jen tehdy, když výsledné hodnoty vyhoví omezením. Podobná pravidla ON UPDATE se týkají změn odkazovaného klíče. U archivu známek bych zakázal odstranění používaného kurzu a místo mazání ho označil za uzavřený, abych nepřišel o historii. Při návrhu proto určím životnost dat předem."
      ],
      [
        "Navrhni tabulku a zkus hraniční vstupy",
        "Na tabuli připrav tabulku školení s kódem, cenou a dvojicí dat. Před spuštěním ukázky si u každého vstupu řekni, zda má projít. Cena nula může označovat bezplatný kurz. Částka minus jedna porušuje CHECK a chybějící cena zadaná jako NULL porušuje NOT NULL. Vynechaná cena naopak převezme výchozí nulu. Datum ukončení shodné se začátkem musí projít u jednodenního školení. Zkus také duplicitní kód a řetězec obsahující pouze mezery. Potom přidej přihlášky. Podle složeného klíče předpověz, že dvě různé osoby mohou být na stejném kurzu, ale jedna osoba nemůže mít stejnou přihlášku dvakrát. Nakonec obhaj, proč jsou kontroly užitečné i při importu mimo formulář."
      ]
    ],
    "examples": [
      [
        "Omezení na celém řádku · PostgreSQL",
        "CREATE TEMP TABLE skoleni (\n  id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  kod varchar(12) NOT NULL UNIQUE CHECK (trim(kod) <> ''),\n  cena numeric(8,2) NOT NULL DEFAULT 0 CHECK (cena >= 0),\n  zacatek date NOT NULL,\n  konec date NOT NULL,\n  CONSTRAINT spravne_poradi CHECK (konec >= zacatek)\n);\nINSERT INTO skoleni (kod, zacatek, konec)\nVALUES ('SQL1', '2027-05-01', '2027-05-01');\nSELECT kod, cena, konec - zacatek AS rozdil FROM skoleni;",
        "Dotaz vrátí SQL1, cenu 0.00 a rozdíl nula dní. Počet kalendářních dní včetně obou mezí by byl rozdíl plus jedna. Pojmenování omezení usnadní identifikaci chyby při obrácených datech."
      ],
      [
        "Složený klíč a nepovinná známka · PostgreSQL",
        "CREATE TEMP TABLE predmet (cislo int PRIMARY KEY);\nCREATE TEMP TABLE prihlaseni_predmet (\n  predmet_id int REFERENCES predmet(cislo) ON DELETE RESTRICT,\n  osoba_id int,\n  znamka smallint CHECK (znamka BETWEEN 1 AND 5),\n  PRIMARY KEY (predmet_id, osoba_id)\n);\nINSERT INTO predmet VALUES (7);\nINSERT INTO prihlaseni_predmet VALUES (7, 1, NULL), (7, 2, 1);\nSELECT COUNT(*) AS lidi, COUNT(znamka) AS hodnoceno\nFROM prihlaseni_predmet;",
        "Dva studenti, jedna známka. Primární klíč vynutí vyplnění obou identifikátorů. Zde se kontroluje existence předmětu, v plném modelu by ještě osoba_id odkazovalo do seznamu osob."
      ]
    ],
    "oral": [
      [
        "Jak se liší NULL od prázdného řetězce?",
        "NULL vyjadřuje chybějící údaj. Prázdný řetězec je v PostgreSQL známý text délky nula. NOT NULL tedy dovolí uložit prázdný řetězec."
      ],
      [
        "Mohou mít dva řádky NULL ve sloupci s UNIQUE?",
        "V PostgreSQL se při běžném UNIQUE hodnoty NULL nepovažují za stejné. Pokud údaj musí být vždy známý a unikátní, přidám NOT NULL."
      ],
      [
        "Musí mít tabulka dva primární klíče při kombinaci studenta a kurzu?",
        "Má jediný primární klíč složený ze dvou atributů. Jedinečná musí být celá dvojice, každá její část se může opakovat."
      ],
      [
        "Proč se v číslech generovaných pro ID mohou objevit mezery?",
        "Číslo sekvence se může přidělit ještě před vrácením transakce. Sekvence jeho použití nevrací zpět, takže další úspěšný řádek dostane vyšší hodnotu."
      ],
      [
        "Jak poznám, že hodnota 1 000 000,00 neprojde do NUMERIC(8,2)?",
        "Potřebuje sedm číslic před desetinnou čárkou, ale typ připouští jen šest. Nejvyšší kladná částka je 999 999,99."
      ],
      [
        "Proč nestačí ověření dat v prohlížeči?",
        "Databázi mohou měnit také importy či jiné aplikace. Omezení platí pro všechny běžné zápisy a jedinečnost zvládnou vynutit i při současných pokusech dvou klientů."
      ]
    ]
  },
  "23": {
    "blocks": [
      [
        "Úloha DML v jazyce SQL",
        "SQL je deklarativní jazyk. Při běžném dotazu určíš požadovaný výsledek nebo změnu a databázový systém vybere postup zpracování. Příkazy DML pracují s obsahem tabulek. INSERT vkládá řádky, UPDATE upravuje hodnoty a DELETE řádky odstraňuje. SELECT získává data, v některých klasifikacích patří samostatně do DQL. Oproti tomu CREATE TABLE nebo ALTER TABLE mění strukturu a řadí se do DDL. Názorně rozdíl předveď na školním seznamu. Založení tabulky studentů je změna struktury, příchod nového spolužáka znamená přidání řádku, oprava příjmení upraví existující řádek a vypsání seznamu nikoho nezmění. Důležité je množinové uvažování. Jediný příkaz může zasáhnout žádný, jeden nebo tisíce řádků. Předem si tedy určím očekávaný počet změn."
      ],
      [
        "Selekce, projekce a tříhodnotová logika",
        "V relační algebře selekce ponechá n-tice splňující podmínku. V SQL tuto práci typicky provádí WHERE. Projekce zvolí atributy, které chci zobrazit, tedy seznam výrazů za SELECT. Při výpisu příjmení čtvrťáků vybírám ročník podmínkou a příjmení projekcí. SQL obvykle ponechá opakující se výsledky, zatímco matematická projekce vrací množinu. Přidáním DISTINCT odstraním shodné výsledné řádky podle celé vybrané kombinace. Podmínka může mít hodnotu pravda, nepravda nebo neznámo. WHERE propustí pouze pravdu. Jestliže známka chybí, výraz znamka <> 5 ji nevybere. Pokud chci i nehodnocené, napíšu výslovně OR znamka IS NULL. Při kombinaci AND a OR pomohou závorky zabránit chybnému výkladu podmínky. Předveď obě varianty na dvou známkách a jednom chybějícím údaji."
      ],
      [
        "Vkládání a změny hodnot",
        "U INSERT uváděj seznam cílových sloupců, aby bylo jasné, které hodnoty k sobě patří. Jedna sekce VALUES může obsahovat více řádků. Pro hromadný přenos dat použij INSERT INTO s navazujícím SELECT, jehož výsledek má odpovídající počet a kompatibilní typy sloupců. Při UPDATE uvádíš za SET nové hodnoty. Mohou být vypočítané z původního řádku, například body = body + 2. Taková změna se při opakovaném spuštění projeví znovu, na rozdíl od nastavení pevné hodnoty. V PostgreSQL může klauzule RETURNING vrátit upravené řádky nebo nově přidělené identifikátory. Pokud podmínka nenajde žádný řádek, příkaz zpravidla proběhne bez chyby. Počet změněných řádků proto vždy porovnej s očekáváním."
      ],
      [
        "Mazání, transakce a souběh",
        "DELETE odstraní řádky odpovídající podmínce. Bez WHERE se pokusí odstranit veškerý obsah tabulky, ale tabulka a její definice zůstanou. Výsledek závisí také na cizích klíčích, které mohou operaci zastavit nebo přenést na další tabulky. Před změnou prohlédni zamýšlený výběr pomocí SELECT. Pokud další lidé zapisují souběžně, kontrolní dotaz sám nezaručí, že později uvidíš totéž. Pro kritickou změnu použij transakci a vhodnou podmínku přímo při zápisu, případně zamknutí konkrétních řádků. BEGIN otevře transakci, COMMIT ji potvrdí a ROLLBACK neuzavřené změny vrátí. Při automatickém potvrzování se samostatně provedený úspěšný příkaz obvykle potvrdí ihned. Pozdějším ROLLBACK už takovou změnu nevrátíš. Proto si způsob potvrzování ověř ještě před spuštěním."
      ],
      [
        "Oprava výsledků školního testu",
        "Představ si, že učitel uznal nejednoznačnou otázku a každému z jedné skupiny chce přidat dva body až do maxima deseti. Nehodnocení mají zůstat bez počtu bodů. Nejprve popiš vstupy pro čtyři případy. Žák s pěti body dostane sedm, s devíti deset, chybějící hodnota zůstane NULL a jiná skupina se nezmění. Potom převeď pravidlo do výrazu LEAST a doplň WHERE. V PostgreSQL funkce LEAST při porovnání ignoruje NULL, takže výslovné vyloučení nehodnocených je zásadní. Předveď RETURNING, vysvětli kontrolu změn a cvičně transakci vrať. Nakonec navrhni, jak zabránit dvojímu připsání při opakovaném importu. Pomoci může evidence oprav s jedinečným číslem akce uložená ve stejné transakci."
      ]
    ],
    "examples": [
      [
        "Čtyři operace nad jednou tabulkou · PostgreSQL",
        "CREATE TEMP TABLE skupina (\n  id int PRIMARY KEY, nazev text NOT NULL\n);\nINSERT INTO skupina (id, nazev)\nVALUES (1, 'A'), (2, 'B'), (3, 'B');\nUPDATE skupina SET nazev = 'C' WHERE id = 1;\nSELECT DISTINCT nazev FROM skupina WHERE id >= 2;\nDELETE FROM skupina WHERE id = 3 RETURNING id;\nSELECT * FROM skupina ORDER BY id;",
        "První výpis obsahuje jediné B, přestože filtru vyhoví dva řádky. DELETE vrátí číslo 3. Závěrečný výpis ukáže dvojice 1/C a 2/B. Zkus předpovědět výstup po odstranění DISTINCT."
      ],
      [
        "Kontrolovaná oprava bodů · PostgreSQL",
        "BEGIN;\nCREATE TEMP TABLE test_body (\n  id int PRIMARY KEY, skupina text,\n  body int CHECK (body BETWEEN 0 AND 10)\n);\nINSERT INTO test_body VALUES\n  (1, 'A', 5), (2, 'A', 9), (3, 'A', NULL), (4, 'B', 5);\nCOMMIT;\n\nBEGIN;\nSELECT * FROM test_body WHERE skupina = 'A' AND body IS NOT NULL;\nUPDATE test_body SET body = LEAST(body + 2, 10)\nWHERE skupina = 'A' AND body IS NOT NULL\nRETURNING id, body;\nROLLBACK;\nSELECT * FROM test_body ORDER BY id;",
        "Během transakce se vrátí nové výsledky 7 a 10 pro osoby 1 a 2. Poslední SELECT po vrácení transakce přečte původních 5, 9, NULL a 5. Založení tabulky a vložení vstupů potvrdil první COMMIT."
      ]
    ],
    "oral": [
      [
        "Jak se liší DELETE, TRUNCATE a DROP TABLE?",
        "DELETE umí vybrat řádky podmínkou. TRUNCATE vyprázdní tabulku bez řádkového filtru a má odlišné chování zámků i spouštěčů. DROP TABLE odstraní samotnou tabulku."
      ],
      [
        "Vrátí DISTINCT pouze různé hodnoty prvního sloupce?",
        "Porovnává se celá vybraná kombinace. SELECT DISTINCT jmeno, id ponechá dva stejně pojmenované studenty, pokud mají odlišné ID."
      ],
      [
        "Jak poznám při UPDATE, že někdo mezitím řádek změnil?",
        "Přidám do WHERE očekávanou verzi řádku a současně ji při úspěchu zvýším. Nula změněných řádků může znamenat konflikt nebo smazání záznamu."
      ],
      [
        "Proč se používají parametry místo spojování SQL s textem formuláře?",
        "Databázové rozhraní oddělí hodnoty od syntaxe příkazu a zajistí jejich korektní předání. Uživatelův text se tak zpracuje jako hodnota."
      ],
      [
        "Jak přeneseš všechny úspěšné žáky do připravené tabulky?",
        "Například příkazem INSERT INTO uspesni (id) SELECT id FROM test_body WHERE body >= 6. Při opakování musím vyřešit případné duplicity."
      ],
      [
        "Jak vybrat řádky, kterým chybí hodnocení?",
        "Použiji WHERE body IS NULL. Rovnost s NULL vrací neznámý výsledek a žádný takový řádek přes filtr neprojde."
      ]
    ]
  },
  "24": {
    "blocks": [
      [
        "Pořadí psaní a logika dotazu",
        "Začni jednoduchým úkolem. Potřebuji tři kurzy s největším počtem aktivních studentů. SQL zapisuji od SELECT, ale logicky začínám datovým zdrojem ve FROM a spojením tabulek přes JOIN. Podmínka WHERE odstraní jednotlivé nevyhovující řádky. GROUP BY uspořádá zbývající řádky do skupin a agregace spočítá studenty v každé z nich. HAVING filtruje skupiny. Seznam SELECT určí výsledné sloupce, případné DISTINCT odstraní duplicity, ORDER BY výsledky seřadí a LIMIT vybere začátek seřazeného výsledku. Toto pořadí usnadňuje výklad dotazu a dostupnosti názvů, skutečný plán smí optimalizátor změnit při zachování významu. Výstupní alias počtu můžeš použít v ORDER BY, v PostgreSQL ho ve WHERE téhož dotazu nepoužiješ."
      ],
      [
        "Spojování a násobení řádků",
        "INNER JOIN vrátí každou dvojici řádků, pro kterou je podmínka ON pravdivá. Má-li kurz tři přihlášky, jeho údaje se ve výsledku třikrát zopakují. LEFT JOIN navíc zachová kurz bez přihlášek a na pravou stranu doplní NULL. RIGHT JOIN zachová naopak pravou tabulku, FULL JOIN zachová nespárované řádky z obou stran. CROSS JOIN vytvoří všechny kombinace, například čtyři učebny a pět hodin dávají dvacet dvojic. Pozor na spojení více nezávislých vztahů. Spojíš-li ke kurzu tři studenty a dvě učebnice pouze přes číslo kurzu, vznikne šest kombinací. Počet přihlášek bude nadhodnocený. Pomůže předem seskupit každou větev zvlášť a teprve souhrny spojit s kurzy."
      ],
      [
        "Agregace a skupiny",
        "COUNT(*) počítá všechny vstupní řádky. COUNT(znamka) započítá jen řádky s vyplněnou známkou a COUNT(DISTINCT student) započítá různé známé identifikátory. SUM sečte hodnoty, AVG vrátí průměr, MIN a MAX určí nejmenší a největší hodnotu. Na známkách 1, 3 a NULL předveď rozdíl. Jsou tři řádky a dvě vyplněné známky, součet čtyři a průměr dvě. Pokud žádná známka není vyplněná, COUNT(znamka) vrátí nulu, zatímco AVG vrátí NULL. Bez GROUP BY se agregace běžně počítá nad celým výsledkem. Při seskupení podle kurzu vzniká samostatný souhrn pro každou přítomnou skupinu. Do přenositelného dotazu vybírej pouze seskupené sloupce a agregované výrazy, aby měl každý výstup jednoznačný význam."
      ],
      [
        "Který filtr patří kam",
        "Pokud chceš všechna školení včetně těch bez aktivních přihlášek, přidej podmínku aktivity na pravé tabulce do ON u LEFT JOIN. Ovlivní, které přihlášky se připojí. Přesun téže podmínky do WHERE odstraní i doplněné řádky s NULL, takže prázdné kurzy zmizí. Jiný požadavek je zobrazit jen kurzy z letošního roku. Omezení konkrétního kurzu může přijít do WHERE. Má-li se zobrazit jen kurz s alespoň pěti aktivními přihláškami, použij HAVING COUNT(z.id) >= 5. Tato podmínka pracuje až se skupinovým výsledkem. Na tabuli nakresli postupně řádky po spojení, po odfiltrování a po seskupení. Pomůže to vysvětlit, proč se skupinový počet běžně nefiltruje ve WHERE stejné úrovně."
      ],
      [
        "Sestav a zkontroluj žebříček",
        "Připrav čtyři kurzy. Dva mají po dvou aktivních zápisech, třetí má pouze zrušený zápis a čtvrtý zatím žádný. Před spuštěním prvního příkladu napiš odhad počtů 2, 2, 0, 0. Seřaď výsledky sestupně podle počtu, při shodě vzestupně podle čísla kurzu. LIMIT 3 má nyní jednoznačně určené tři řádky. Kdybys řadil pouze podle počtu, výběr mezi dvěma nulami by nebyl zaručený. Ukaž také, jak by dopadl COUNT(*) u posledních dvou kurzů. Nakonec změň zadání na přehled pouze hodnocených skupin a předveď druhý příklad. Při obhajobě pojmenuj, co představuje jeden řádek před seskupením a co po něm. Prober i variantu bez jediného studenta v kurzu."
      ]
    ],
    "examples": [
      [
        "Žebříček včetně prázdných kurzů · PostgreSQL",
        "WITH kurz(id, nazev) AS (\n  VALUES (1, 'SQL'), (2, 'Web'), (3, 'C'), (4, 'UML')\n), zapis(id, kurz_id, aktivni) AS (\n  VALUES (10, 1, true), (11, 1, true), (12, 2, true),\n         (13, 2, true), (14, 3, false)\n)\nSELECT k.id, k.nazev, COUNT(z.id) AS pocet\nFROM kurz k LEFT JOIN zapis z\n  ON z.kurz_id = k.id AND z.aktivni\nGROUP BY k.id, k.nazev\nORDER BY pocet DESC, k.id ASC\nLIMIT 3;",
        "Vrátí se SQL se dvěma zápisy, Web se dvěma a C s nulou. UML skončí čtvrté. Smaž LIMIT a porovnej výsledek s variantou, která přesune z.aktivni do WHERE za spojení."
      ],
      [
        "Výsledky skupin · PostgreSQL",
        "WITH test(trida, znamka, rok) AS (\n  VALUES ('A', 1, 2027), ('A', 3, 2027), ('A', NULL, 2027),\n         ('B', 2, 2027), ('B', 1, 2026)\n)\nSELECT trida, COUNT(*) AS radku, COUNT(znamka) AS hodnoceno,\n       ROUND(AVG(znamka), 2) AS prumer\nFROM test\nWHERE rok = 2027\nGROUP BY trida\nHAVING COUNT(znamka) >= 2\nORDER BY prumer, trida;",
        "Rok 2026 odpadne před seskupením. Skupina B má pak jen jednu známku a nesplní HAVING. Skupina A vykáže tři řádky, dvě známky a průměr 2.00."
      ]
    ],
    "oral": [
      [
        "Jak zjistíš, které kurzy nemají jediný zápis?",
        "Použiji LEFT JOIN přes číslo kurzu a WHERE z.id IS NULL, kde z.id je povinný identifikátor zápisu. Lze použít i NOT EXISTS s poddotazem."
      ],
      [
        "Je JOIN bez uvedení typu totéž jako LEFT JOIN?",
        "Samotný JOIN s podmínkou ON obvykle znamená INNER JOIN. Nespárované řádky tedy vynechá."
      ],
      [
        "Co se stane, když seskupím jen podle názvu kurzu?",
        "Kurzy se stejným názvem skončí v jedné skupině. Pokud požaduji samostatné kurzy, použiji při seskupení i jejich identifikátor."
      ],
      [
        "Mohu spojit tabulku samu se sebou?",
        "Ano. Dám jí dva aliasy, například zaměstnanec a vedoucí. Odkaz na vedoucího pak porovnám s identifikátorem člověka ve druhé roli."
      ],
      [
        "Jak vypíšeš druhou stránku po deseti položkách?",
        "V PostgreSQL použiji jednoznačné ORDER BY a LIMIT 10 OFFSET 10. U rychle měněných dat se hranice stránek mohou během procházení posunout."
      ],
      [
        "Co je rozdíl mezi průměrem všech známek a průměrem třídních průměrů?",
        "V prvním případě má každá známka stejnou váhu, ve druhém každá hodnocená třída. Při různých počtech známek se výsledky mohou lišit."
      ]
    ]
  },
  "25": {
    "blocks": [
      [
        "Výrazy, funkce a aliasy",
        "Při výpisu přihlášek často potřebuješ zobrazit jiné hodnoty, než jsou uložené v tabulce. Z názvu odstraníš mezery, datum převedeš na počet dnů a známku popíšeš slovně. Skalární funkce vrací jednu hodnotu pro konkrétní vstup. Ve výpisu ji tak můžeš vyhodnotit pro každý řádek zvlášť. Agregační funkce naproti tomu pracuje nad skupinou hodnot. Vypočítaný sloupec pojmenuj například AS dni_od_zapisu. Alias usnadní čtení výsledku, původní sloupec tím nepřejmenuješ. Tabulkový alias jako zapis AS z zkrátí odkazy a odliší stejně pojmenované sloupce při spojení. V PostgreSQL používej po přidělení aliasu právě tento název. Pokud potřebuješ filtrovat podle výsledného aliasu, vlož výpočet do poddotazu nebo výrazu WITH."
      ],
      [
        "Podmínky a neznámé údaje",
        "Jednoduchý CASE porovnává jeden výraz s hodnotami ve větvích WHEN. Hodí se třeba k převodu stavových kódů na názvy. Hledaný CASE testuje v jednotlivých větvích samostatné podmínky, takže umí řešit intervaly i chybějící údaje. Vyhrává první pravdivá větev. Při hodnocení bodů proto nejdřív zkontroluj chybějící údaj, potom nejvyšší hranici a až poté nižší. Bez ELSE dostaneš při neúspěchu všech testů NULL. Výsledky větví musí být převoditelné na společný datový typ. COALESCE vybírá první hodnotu odlišnou od NULL. Prázdný text však hodnotou je. NULLIF(a, b) vrací NULL při rovnosti, jinak a. Pomocí NULLIF lze proměnit prázdný popisek v chybějící údaj nebo ošetřit nulový jmenovatel."
      ],
      [
        "Zpracování řetězců",
        "Pro zápis jména z formuláře nejprve použij TRIM, který ve výchozím nastavení odstraní krajní obyčejné mezery. Vnitřní mezery mezi slovy zůstanou. LOWER a UPPER upraví velikost písmen s ohledem na jazykové nastavení. CHAR_LENGTH vrací počet znaků, OCTET_LENGTH počet bajtů, což se u české diakritiky v UTF-8 může lišit. SUBSTRING vybere část textu a první znak má v běžném použití pozici jedna. REPLACE nahradí hledaný podřetězec. Spojování operátorem || s hodnotou NULL vede v PostgreSQL k NULL, zatímco CONCAT vstupy NULL vynechává. Pro hledání podle vzoru použij LIKE, kde procento odpovídá libovolnému počtu znaků včetně nuly a podtržítko jednomu znaku. Ukaž rozdíl na jménech Eva a Evelína."
      ],
      [
        "Kalendářní data, intervaly a hranice",
        "PostgreSQL umí odečíst dvě hodnoty typu DATE a výsledkem je celočíselný rozdíl v kalendářních dnech. Odečtením dvou časových razítek získáš interval. Výraz CURRENT_DATE získá dnešní datum podle nastavení relace a začátku transakce. EXTRACT vybere složku, například rok či měsíc. Při výpočtu dokončených let použij například rok z výsledku AGE, protože samotné odečtení let ignoruje, zda již letos proběhly narozeniny. Pro všechny květnové události vyber čas od prvního května včetně do prvního června bez tohoto okamžiku. Takový polootevřený interval zachytí i zlomky poslední sekundy měsíce. U mezinárodních událostí stanov, v jakém časovém pásmu se mají hranice měsíce vyhodnotit. Datumové funkce se mezi SQL dialekty liší."
      ],
      [
        "Sestavení vysvědčení z neúplných údajů",
        "Na tabuli napiš žáka s osmi body z deseti, žáka s nulovým maximem a třetího bez výsledku. Požadovaný výpis má zobrazit čitelné jméno, procenta zaokrouhlená na jedno desetinné místo a slovní stav. Nejdříve vyčisti jméno, potom ošetři nulové maximum a teprve poté spočítej podíl. Vysvětli, proč začínáš násobením hodnotou 100.0. Celočíselné dělení osmi deseti by v PostgreSQL dalo nulu. Odděl výpočet od popisku pomocí WITH a klasifikuj podle nezaokrouhleného podílu, aby pouhé zobrazení neměnilo výsledný stav. V ukázce je cvičná hranice osmdesát procent. Nakonec si vyzkoušej přesnou hranici, prázdné jméno a nulu bodů při kladném maximu. Každý výsledek si předem odhadni bez počítače."
      ]
    ],
    "examples": [
      [
        "Čistý popisek a procenta · PostgreSQL",
        "WITH vstup(id, jmeno, body, maximum) AS (\n  VALUES (1, ' Eva ', 8, 10), (2, '  ', 0, 0),\n         (3, 'Jan', NULL, 10), (4, 'Iva', 0, 10)\n), vypocet AS (\n  SELECT id, COALESCE(NULLIF(TRIM(jmeno), ''), 'Bez jména') AS osoba,\n         100.0 * body / NULLIF(maximum, 0) AS pct\n  FROM vstup\n)\nSELECT osoba, ROUND(pct, 1) AS procenta,\n       CASE WHEN pct IS NULL THEN 'Nelze určit'\n            WHEN pct >= 80 THEN 'Splněno'\n            ELSE 'Pod hranicí' END AS stav\nFROM vypocet ORDER BY id;",
        "Eva má 80,0 % a splnila cvičnou hranici. Druhý a třetí řádek nemají vypočitatelný výsledek z různých důvodů. Iva má platných 0 %, proto patří pod hranici. Zvaž, kdy by bylo užitečné oba důvody chybějícího výsledku rozlišit."
      ],
      [
        "Květnové termíny a čas do zkoušky · PostgreSQL",
        "WITH terminy(kod, cas) AS (\n  VALUES (' sql1 ', TIMESTAMP '2027-05-17 08:00'),\n         ('web2', TIMESTAMP '2027-05-31 23:59:59.9'),\n         ('uml3', TIMESTAMP '2027-06-01 00:00')\n)\nSELECT UPPER(TRIM(kod)) AS predmet,\n       EXTRACT(YEAR FROM cas) AS rok,\n       CAST(cas AS date) - DATE '2027-05-01' AS dni_od_zacatku\nFROM terminy\nWHERE cas >= TIMESTAMP '2027-05-01 00:00'\n  AND cas < TIMESTAMP '2027-06-01 00:00'\nORDER BY cas;",
        "Zůstane SQL1 s rozdílem 16 dní a WEB2 s rozdílem 30 dní. Půlnoc prvního června už patří do dalšího měsíce. CAST v seznamu SELECT odstraní časovou část pouze pro výpočet rozdílu."
      ]
    ],
    "oral": [
      [
        "Proč větev CASE znamka WHEN NULL nezachytí chybějící známku?",
        "Jednoduchý CASE testuje rovnost. Porovnání s NULL nevrací pravdu, proto použiji CASE WHEN znamka IS NULL THEN ... END."
      ],
      [
        "Co vrátí COALESCE při samých hodnotách NULL?",
        "Výsledkem je NULL. Chci-li zaručit náhradní text, uvedu jej jako poslední argument za všemi možnými zdroji textu."
      ],
      [
        "Co udělá ROUND s uloženou cenou?",
        "V samotném SELECT zaokrouhlí pouze hodnotu ve výsledku. Trvalou změnu uložené ceny by musel provést například UPDATE."
      ],
      [
        "Jak odlišíš jednoznakový kód od libovolného pokračování?",
        "LIKE 'A_' vyžaduje právě jeden znak za A. LIKE 'A%' dovolí i samotné A nebo mnohem delší pokračování."
      ],
      [
        "Proč nestačí EXTRACT(MONTH FROM cas) = 5 pro květen 2027?",
        "Podmínka vybere květen ze všech roků. Časové hranice začátku a konce příslušného měsíce jednoznačně určují také rok a umožňují využít běžný index na čas."
      ],
      [
        "Co znamená, když od sebe odečteš stejná data?",
        "Výsledek je nula uplynulých dní. Při počítání kalendářních dnů včetně obou mezí bych u nezáporného rozsahu přičetl jedničku."
      ]
    ]
  }
});
