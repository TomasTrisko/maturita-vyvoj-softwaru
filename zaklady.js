Object.assign(window.notes, {
  1: [
    "Algoritmus je přesný postup řešení celé třídy úloh. Pro každý přípustný vstup musí po konečném počtu proveditelných kroků vydat správný výsledek. U deterministického algoritmu je v každém kroku jasné, co bude následovat.",
    "Časová složitost popisuje, jak s velikostí vstupu n roste počet operací. Paměťová složitost sleduje potřebné místo. Uveď, jestli do něj počítáš i samotný vstup.",
    "Big O udává asymptotickou horní mez růstu. U výrazu 3n + 2 stačí O(n). Dva vnořené průchody přes všech n prvků dají O(n²). Rozlišuj nejlepší, průměrný a nejhorší případ.",
    "Hledání maxima v neprázdném poli [4, 9, 2] začíná hodnotou 4. Po porovnání s 9 se maximum změní na 9. Dvojka ho nezmění.",
    "Jakou složitost má tento postup pro n čísel?",
    "Provede n − 1 porovnání, tedy O(n) času. Stačí si pamatovat aktuální maximum a pozici, tedy O(1) pomocné paměti."
  ],
  2: [
    "Programovací jazyk má syntaxi, tedy pravidla zápisu, a sémantiku, která určuje význam příkazů. Chybějící závorka může porušit syntaxi. Záměna sčítání za odčítání může projít kontrolou a přesto způsobit chybný výsledek.",
    "Překladač převádí zdrojový kód do jiné podoby, například do strojového kódu nebo mezikódu. Interpret postupně vykonává instrukce. Oba přístupy se mohou kombinovat. Virtuální stroj Javy může za běhu přeložit často používané části mezikódu do strojového kódu.",
    "Vývojové prostředí spojuje editor, spouštění a ladění. V debuggeru nastavíš bod přerušení, projdeš program po krocích a prohlédneš hodnoty proměnných. Git uchovává historii změn.",
    "Python\nprint(2 + 3)  # vypíše 5\nprint('2' + '3')  # vypíše 23",
    "Proč druhý řádek nevyvolá syntaktickou chybu?",
    "Oba operandy jsou řetězce. Operátor + je v Pythonu spojí, takže zápis je platný."
  ],
  3: [
    "Datový typ určuje možné hodnoty a operace. Integer představuje celé číslo, boolean pravdu nebo nepravdu a string posloupnost znaků. Telefonní číslo obvykle uložíš jako řetězec, aby se zachovala úvodní nula i případné znaménko plus.",
    "Deklarací zavádíš jméno proměnné a ve staticky typovaném jazyce můžeš uvést i typ. Inicializace jí dává počáteční hodnotu. Další přiřazení může tuto hodnotu změnit.",
    "Pole sdružuje prvky dostupné přes index. V C# má pevnou délku a první prvek má index 0. Pro proměnlivý počet položek lze použít List<T>, pro vyhledávání podle klíče Dictionary.",
    "C#\nint[] body = { 12, 17, 9 };\nstring jmeno = \"Eva\";\nbool splneno = body[1] >= 15;",
    "Jakou hodnotu má splneno a co by udělal přístup k body[3]?",
    "Hodnota je true, protože druhý prvek je 17. Index 3 už leží mimo pole a v C# vyvolá výjimku."
  ],
  4: [
    "Příkaz if vykoná blok při splnění podmínky, else určuje náhradní větev. Při výběru z více možností podle jedné hodnoty se hodí switch. V JavaScriptu příkaz break zabrání pokračování do další větve case.",
    "Cyklus for se hodí například pro průchod indexy pole. While kontroluje podmínku před tělem, do…while až po něm. Vždy vysvětli, co zajistí ukončení cyklu.",
    "V JavaScriptu && vyjadřuje logické A, || logické NEBO a ! negaci. Při zkráceném vyhodnocování se pravá strana přeskočí, pokud už levá rozhodla o výsledku.",
    "JavaScript\nlet i = 0;\nwhile (i < data.length && data[i] !== 0) {\n  i++;\n}",
    "Co bude v i po průchodu polem [5, 8, 0, 3] a co při prázdném poli?",
    "V prvním případě 2, tedy index první nuly. Ve druhém 0, protože podmínka délky selže hned a druhá část se nevyhodnotí."
  ],
  5: [
    "Vstup může pocházet z klávesnice, sítě nebo souboru. U textu urči kódování, například UTF-8. Při zápisu rozlišuj přepsání a přidání na konec. Počítej s chybějícím souborem, nedostatkem oprávnění i chybným obsahem.",
    "JSON ukládá například objekty, pole a jednoduché hodnoty. XML používá vnořené elementy a atributy. Serializace převádí data do přenosné podoby, deserializace je načte zpět. Po načtení ověř očekávaná pole, typy a rozsahy.",
    "U uživatelských souborů omez velikost a povolené umístění. Přístupová práva určují, kdo smí soubor číst. Šifrování chrání obsah pomocí klíče. Samotné kódování Base64 důvěrnost nezajišťuje.",
    "Python\nimport json\nwith open('data.json', encoding='utf-8') as f:\n    data = json.load(f)",
    "Proč nestačí, že se JSON podaří načíst?",
    "I platný JSON může obsahovat nečekané údaje, třeba záporný počet kusů. Aplikace musí ověřit také jejich význam."
  ],
  6: [
    "Funkce pojmenuje část programu, kterou můžeš opakovaně volat a samostatně testovat. Deklarace popisuje její rozhraní, definice obsahuje tělo. V mnoha jazycích obojí zapíšeš najednou.",
    "Parametr je jméno uvedené v definici. Argument je konkrétní hodnota předaná při volání. Výchozí hodnota parametru se použije, když příslušný argument vynecháš. Lokální proměnné jsou dostupné jen ve svém rozsahu platnosti.",
    "Příkaz return ukončí aktuální volání a může předat výsledek volajícímu. Výpis do konzole je vedlejší účinek. Funkci, která pouze vrací výsledek, snadno zapojíš do dalšího výpočtu.",
    "Python\ndef cena(kusu, za_kus=20):\n    return kusu * za_kus\n\ncelkem = cena(3) + cena(2, 15)",
    "Jaká hodnota se uloží do celkem a co se vypíše?",
    "První volání vrátí 60, druhé 30. Uloží se 90. Program nic nevypíše, protože nevolá print."
  ],
  7: [
    "Webová prezentace především sděluje informace, třeba otevírací dobu. Aplikace uživateli umožňuje provádět úkony, například rezervovat termín. Jeden web může plnit obě role.",
    "Statický server vrací připravené soubory. Dynamický obsah může vzniknout na serveru podle požadavku a dat v databázi nebo v prohlížeči pomocí JavaScriptu. I staticky hostovaná stránka tak může být interaktivní.",
    "Prohlížeč jako klient odešle HTTP požadavek s metodou, adresou, hlavičkami a případně tělem. Server odpoví stavovým kódem, hlavičkami a případným obsahem, třeba HTML nebo daty JSON. Prohlížeč může následně načíst styly, skripty a obrázky.",
    "GET /api/terminy → 200 OK a seznam volných termínů\nPOST /api/rezervace → 201 Created po vytvoření rezervace",
    "Proč server musí při rezervaci znovu ověřit dostupnost termínu?",
    "Od načtení seznamu mohl stejný termín obsadit jiný klient. Server musí zajistit, aby dvě souběžné rezervace stejného místa neuspěly."
  ],
  8: [
    "HTML popisuje strukturu a význam obsahu. Dokument začíná deklarací <!doctype html>. Kořenový element html obsahuje head s metadaty a názvem stránky v title a body s obsahem stránky.",
    "Sémantické značky nav, main a article vymezují části stránky. Výstižný title, logické nadpisy a srozumitelné odkazy pomáhají orientaci lidí i vyhledávačů. Pro přístupnost nastav jazyk dokumentu, popiš významné obrázky atributem alt a propoj formulářová pole s popisky.",
    "HTML má předem definované značky a pravidla zpracování chyb. XML umožňuje vlastní názvy elementů, rozlišuje velikost písmen a vyžaduje správné vnoření a uzavření všech elementů.",
    "<label for=\"mail\">E-mail</label>\n<input id=\"mail\" name=\"email\" type=\"email\" required>",
    "Co propojuje popisek se vstupem a k čemu je name?",
    "Hodnota for odpovídá id vstupu. Čtečka díky tomu zná jeho popisek. Atribut name určuje klíč při odeslání formuláře."
  ],
  9: [
    "CSS pravidlo tvoří selektor a blok deklarací vlastností a hodnot. Selektor p vybírá odstavce, .karta třídu a #menu konkrétní ID. Při konfliktu rozhoduje kaskáda. U běžných pravidel ve stejné vrstvě rozhoduje specificita a při shodě pozdější zápis.",
    "Box model zahrnuje obsah, vnitřní odsazení padding, rámeček border a vnější okraj margin. Při box-sizing: border-box se do zadané šířky vejde i padding a rámeček.",
    "Flexbox uspořádá položky podél hlavní osy. Grid umožňuje definovat šablonu řádků a sloupců. Preprocesor Sass nabízí proměnné, vnořování a opakovaně použitelné bloky, které přeloží do CSS.",
    ".karta {\n  width: 200px;\n  padding: 10px;\n  border: 2px solid;\n  box-sizing: content-box;\n}",
    "Kolik měří karta od levého po pravý okraj rámečku?",
    "Celkem 224 px. K obsahu připočti dvakrát 10 px a dvakrát 2 px. S border-box by celek měřil 200 px."
  ],
  10: [
    "JavaScript je dynamicky typovaný jazyk. Pomocí let deklaruješ proměnnou, pomocí const vazbu, kterou nelze znovu přiřadit. Obsah objektu uloženého v const se přesto může měnit. Operátor === porovnává bez převodu typů.",
    "Prohlížeč reprezentuje dokument jako strom objektů DOM. Metoda querySelector vrátí první odpovídající prvek nebo null. Přes addEventListener zaregistruješ funkci, kterou prohlížeč zavolá při události, například kliknutí.",
    "Na klientovi může skript měnit stránku a načítat data pomocí fetch. Na serveru může JavaScript běžet například v Node.js, zpracovávat požadavky a komunikovat s databází. Server musí vstupy zkontrolovat i po kontrole v prohlížeči.",
    "const btn = document.querySelector('#pricti');\nlet pocet = 0;\nbtn.addEventListener('click', () => {\n  btn.textContent = String(++pocet);\n});",
    "Proč může skript selhat, když běží v head před načtením tlačítka?",
    "Tlačítko ještě není v DOM, takže btn je null. Externí klasický skript můžeš načíst s atributem defer."
  ],
  11: [
    "PHP typicky běží na serveru. Požadavek aktivuje skript, který zpracuje vstup a vytvoří odpověď, například HTML nebo JSON. Do prohlížeče se při správné konfiguraci dostane výsledný obsah. Proměnné začínají znakem $ a příkazy obvykle končí středníkem.",
    "HTTP přenáší požadavky a odpovědi. HTTPS přidává ochranu přenosu pomocí TLS. V PHP najdeš parametry z adresy v $_GET a běžná formulářová data odeslaná metodou POST v $_POST. Vstupy ověř podle účelu.",
    "Rozhraní PDO umožňuje pracovat s databází. V připraveném dotazu oddělíš SQL příkaz od hodnot. Při vložení dat do textu HTML použij htmlspecialchars, aby se speciální znaky zobrazily jako text.",
    "<?php\n$stmt = $pdo->prepare('SELECT jmeno FROM studenti WHERE id = ?');\n$stmt->execute([$id]);\n$jmeno = $stmt->fetchColumn();",
    "Co zastupuje otazník v dotazu?",
    "Jde o místo pro hodnotu parametru předanou při execute. Takto se předává ID studenta. Název tabulky tímto způsobem nahradit nelze."
  ]
});
