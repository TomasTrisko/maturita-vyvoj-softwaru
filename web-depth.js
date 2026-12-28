Object.assign(window.depth, {
  7: {
    blocks: [
      ["Prezentace, aplikace a způsob doručení", "U školní knihovny začnu dvěma potřebami návštěvníka. Chce zjistit otevírací dobu a chce si zamluvit knihu. První úkol splní webová prezentace, druhý vyžaduje aplikační logiku a změnu uložených dat. Obě části mohou vystupovat pod stejnou adresou webu. Jiná otázka je, kdy vzniká obsah. Statickou stránku někdo připraví předem ručně nebo ji při sestavení webu vytvoří generátor ze šablony. Při požadavku server jen vrátí soubor. Dynamickou stránku může server vytvořit podle přihlášeného čtenáře a aktuálních výpůjček. I staticky doručený dokument může obsahovat JavaScript pro filtrování seznamu. Interaktivita, účel webu a způsob vzniku HTML jsou tedy tři různé vlastnosti. Na příkladu popíšu každou zvlášť."],
      ["Od zadání adresy po vykreslení", "Na adrese https://knihovna.example/knihy?q=capek#vysledky ukážu schéma HTTPS, jméno hostitele, cestu, parametry za otazníkem a fragment. Fragment používá prohlížeč k navigaci v dokumentu, serveru ho v HTTP požadavku neposílá. Pokud není adresa uložená v mezipaměti, klient pomocí DNS zjistí IP adresu hostitele. Pro typické nové spojení přes HTTP/2 naváže TCP a při navazování TLS ověří certifikát serveru. Pak může bezpečně přenést požadavek. Server vybere obsluhu cesty a vrátí HTML. Prohlížeč postupně sestavuje strom dokumentu DOM, načítá styly, skripty a obrázky. Ze stylů a struktury zjistí, které prvky zobrazit, vypočítá jejich rozměry a polohu a vykreslí stránku. Zpomalení může vzniknout při přenosu i při práci prohlížeče."],
      ["HTTP jako dohoda klienta a serveru", "Požadavek obsahuje metodu, cíl, hlavičky a případně tělo. GET slouží ke čtení, například seznamu knih. POST na kolekci rezervací může vytvořit nový záznam. PUT obvykle nahrazuje stav zdroje na dané adrese, PATCH vyjadřuje dílčí změnu a DELETE odstranění. Odpověď nese stavový kód, hlavičky a podle situace tělo. Hlavička Accept popisuje, jakým formátům klient rozumí, Content-Type označuje skutečný formát zprávy. Odpověď 200 vrací úspěšný výsledek, 201 oznamuje vytvoření a 204 úspěch bez obsahu. Kódy 3xx souvisejí například s přesměrováním a využitím mezipaměti. Chyba 404 znamená, že zdroj nebyl nalezen. U chyby 500 se nepodařilo požadavek zpracovat kvůli problému na serveru. Prázdný výsledek vyhledávání může být platné pole s kódem 200."],
      ["Kde vznikne stránka a kde se uchová stav", "Při serverovém vykreslení sestaví aplikace na serveru HTML ze šablony a dat. Návštěvník často může začít číst už před spuštěním skriptů. Při klientském vykreslení načte prohlížeč základ stránky a skript si přes API vyžádá třeba JSON se seznamem knih. Umí pak vyměnit jen výsledky bez načtení celého dokumentu, musí ale řešit stav načítání, prázdný seznam a chybu. Oba přístupy lze kombinovat. Samotné HTTP je bezstavové, server proto potřebuje způsob, jak při dalším požadavku rozpoznat čtenáře. V jednom běžném řešení po přihlášení vytvoří server relaci, její náhodný identifikátor dostane prohlížeč v cookie a za příslušných podmínek ho posílá zpět. Oprávnění musí server ověřit při každém chráněném úkonu."],
      ["Na tabuli nakresli dvě souběžné rezervace", "Nakreslím sloupce Anna, Boris, server a databáze. Anna i Boris načtou stejný volný výtisk číslo 42. Oběma odpoví server úspěšně, protože GET nic nezamyká do okamžiku jejich rozhodnutí. Oba kliknou na rezervaci. Server zjistí totožnost každého z relace a u každého ověří oprávnění. V databázi zkusí atomicky změnit stav konkrétního výtisku pouze tehdy, je-li stále volný. První změna zasáhne jeden řádek, druhá žádný. Vytvoření rezervace a obsazení výtisku patří do stejné transakce, aby se při selhání vrátily obě změny. Anna dostane 201 a adresu rezervace v hlavičce Location. Boris dostane 409 Conflict a nabídku obnovit seznam. Vysvětlím, proč vypnutí tlačítka v jednom prohlížeči nemůže zabránit kliknutí ve druhém."]
    ],
    examples: [
      ["Malé čtecí API · JavaScript v Node.js", `const http = require("node:http");
const knihy = [{ id: 42, nazev: "R.U.R." }];

http.createServer((req, res) => {
  const cesta = new URL(req.url, "http://localhost").pathname;
  const ok = req.method === "GET" && cesta === "/api/knihy";
  res.writeHead(ok ? 200 : 404, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify(ok ? knihy : { chyba: "Nenalezeno" }));
}).listen(3000, "127.0.0.1");`, "Ulož jako server.cjs a spusť node server.cjs. Server poslouchá jen místně. Z pole objektů vyrobí text ve formátu JSON. Zjednodušená ukázka má jedinou trasu. Produkční API může pro známou cestu s nepovolenou metodou vrátit 405 a hlavičku Allow."],
      ["Kontrola komunikace · příkazová řádka s curl", `curl -i http://127.0.0.1:3000/api/knihy
curl -i http://127.0.0.1:3000/api/neznama`, "Spusť v druhém terminálu při běžícím serveru. Přepínač -i vypíše také hlavičky. První požadavek vrátí 200 a pole s jednou knihou, druhý 404 a objekt s popisem chyby. Ani v jednom případě server neposílá hotové HTML."]
    ],
    oral: [
      ["Může se statický web měnit každý den?", "Ano. Generátor může každé ráno vytvořit nové soubory. Při návštěvě se pak pořád odesílá hotový výsledek."],
      ["Jak se liší doména, DNS a hosting?", "Doména je jméno, DNS poskytuje záznamy například s IP adresou a hosting poskytuje prostředky pro uložení nebo běh webu."],
      ["Kdy je bezpečné opakovat požadavek po výpadku?", "U idempotentní operace má opakování stejný zamýšlený účinek jako jedno provedení. U POST může vzniknout duplicita, proto lze použít unikátní klíč požadavku a na serveru hlídat jeho opakování."],
      ["Co je rozdíl mezi 401 a 403?", "401 značí chybějící nebo neplatné přihlašovací údaje. Při 403 server odmítne akci, například přihlášený čtenář nesmí upravovat katalog."],
      ["Proč prohlížeč někdy obdrží 304?", "Při podmíněném GET může poslat identifikátor uložené verze v If-None-Match. Pokud se verze nezměnila, 304 dovolí použít uložené tělo odpovědi."],
      ["Je HTTPS zárukou správnosti obsahu?", "TLS chrání důvěrnost a integritu přenosu a umožňuje ověřit identitu serveru pro dané jméno. Pravdivost údajů ani správnost logiky rezervací tím zaručena není."]
    ]
  },
  8: {
    blocks: [
      ["Dokument od deklarace po obsah", "HTML je značkovací jazyk, kterým autor popisuje význam a strukturu obsahu. Začnu na tabuli deklarací <!doctype html>, díky níž prohlížeč použije standardní režim vykreslování. Kořenový element html dostane atribut lang s hodnotou cs. V části head nastavím kódování UTF-8, smysluplný název stránky v title a viewport pro správnou výchozí šířku na mobilu. Připojím externí styly pomocí link. V body následuje obsah. Na odstavci vysvětlím, že počáteční značka, obsah a koncová značka společně tvoří element. Atribut v počáteční značce doplňuje vlastnost, například cíl odkazu. Prázdné elementy jako img žádný obsah nemají. Prohlížeč vytvoří strom uzlů, takže mohu ukázat rodiče, potomky i dva sousední odstavce."],
      ["Sémantika a dohledatelnost stránky", "Na stránce katalogu použiji header pro úvod, nav pro hlavní navigaci, main pro dominantní obsah a footer pro doplňující informace. Karta knihy může být samostatným článkem article, tematický oddíl s nadpisem vyjádřím pomocí section. Pro seskupení čistě kvůli vzhledu stačí div nebo řádkový span. Název katalogu zapíšu jako h1 a podřízené nadpisy odstupňuji podle hierarchie. Velikost písma vyřeší CSS. Vyhledávač potřebuje stránku objevit, načíst, zpracovat a případně zařadit do indexu. Pomáhají mu běžné odkazy s href, jedinečný title a konkrétní texty odkazů. Meta description může posloužit jako úryvek výsledku hledání. Žádná jednotlivá značka nezaručí přední pořadí. Dobře členěný obsah současně usnadní orientaci čtenářům."],
      ["Formulář od popisku po odeslání", "Formulář form určuje v action adresu zpracování a v method způsob odeslání. Hledaný výraz odešlu metodou GET, takže výslednou adresu lze uložit do záložek. Změnu rezervace odešlu pomocí POST. U pole vysvětlím tři odlišné role. Atribut id jednoznačně identifikuje prvek v dokumentu, for popisku label na něj odkazuje a name určuje jméno odesílané hodnoty. Pole bez name se běžně do odeslaných dat nezařadí. Pro datum zvolím typ date a pro povinný údaj required. Prohlížeč může odhalit chybějící hodnotu, server musí sám posoudit i to, zda knihovna vybraný den otevře. Tlačítku uvnitř formuláře výslovně nastavím typ submit pro odeslání nebo button pro jinou akci."],
      ["Přístupnost a srovnání s XML", "Web zkusím ovládat bez myši. Klávesou Tab procházím ovládací prvky, sleduji viditelný ukazatel zaměření a ověřím jejich pořadí. Odkaz slouží k přechodu na adresu, tlačítko spouští akci. Nativní prvky poskytují význam i ovládání z klávesnice. Pro čtečku obrazovky má důležitý obrázek textovou alternativu podle účelu, dekorativní obrázek prázdný alt. XML má jinou úlohu, dovoluje definovat vlastní slovník pro strukturovaná data, například export katalogu. Záleží v něm na velikosti písmen, správném vnoření, uzavření každého elementu a jednom kořeni dokumentu. HTML při zpracování jako text/html používá definovaná pravidla oprav chyb. U špatně utvořeného XML parser hlásí fatální chybu. Samotné vlastní značky XML čtečce nevysvětlí, co má fungovat jako tlačítko."],
      ["Navrhni a zkontroluj katalog knih", "Předvedu stránku s vyhledáváním a tabulkou výsledků. Nejprve vymyslím výstižný název karty v prohlížeči a nadpis stránky. Doplním odkaz pro přeskočení dlouhé navigace k hlavnímu obsahu. U hledání ukážu, že kliknutí na popisek přesune zaměření do pole. Po zadání textu Karel Čapek předpovím, jak se v adrese zakóduje mezera a diakritika. V tabulce rozliším popis caption, záhlaví thead, tělo tbody, řádky tr, záhlaví sloupců th a datové buňky td. Atribut scope určí, pro které buňky záhlaví platí. Pak v nástrojích prohlížeče porovnám původní zdroj a výsledný strom DOM. Nakonec stránku projdu klávesnicí, zvětším text a ověřím, že dostupnost knihy vyjadřuje i slovní údaj."]
    ],
    examples: [
      ["Vyhledávání s popiskem · HTML", `<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hledání knih | Školní knihovna</title>
</head>
<body>
  <main>
    <h1>Katalog knih</h1>
    <form method="get">
      <label for="dotaz">Autor nebo název</label>
      <input id="dotaz" name="q" type="search" required>
      <button type="submit">Hledat</button>
    </form>
  </main>
</body>
</html>`, "Ulož jako katalog.html a otevři přes webový server. Při chybějícím action se formulář odešle na aktuální adresu. Pro výraz Karel Čapek vznikne ?q=Karel+%C4%8Capek. Samotné HTML formulář odešle, k filtrování dat je potřeba další logika."],
      ["Srozumitelný výsledek · HTML", `<table>
  <caption>Výsledky hledání pro autora Karel Čapek</caption>
  <thead>
    <tr>
      <th scope="col">Dílo</th>
      <th scope="col">Stav</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">R.U.R.</th>
      <td>Volné</td>
    </tr>
  </tbody>
</table>`, "Vlož do main za formulář. U buňky Volné lze ze struktury zjistit název sloupce Stav i odpovídající dílo R.U.R. Tabulku volím kvůli vztahům mezi daty. Rozložení celé stránky řeším pomocí CSS."]
    ],
    oral: [
      ["Je title totéž co h1?", "Title v head pojmenovává dokument například na kartě prohlížeče. H1 je nadpis nejvyšší úrovně v obsahu stránky."],
      ["Proč není placeholder dobrá náhrada popisku?", "Po začátku psaní zmizí a uživatel může zapomenout, co má vyplnit. Viditelný propojený label pole trvale pojmenovává."],
      ["Jak popíšeš obrázek, který je jediným obsahem odkazu?", "Textová alternativa má sdělit cíl odkazu. U loga vedoucího domů například „Školní knihovna – úvod“."],
      ["Jak se liší atributy disabled a readonly?", "Zakázané pole disabled se při běžném odeslání vynechá. Textové pole readonly nelze běžně upravovat, ale jeho hodnota se při vyplněném name odešle."],
      ["Proč může DOM obsahovat tbody, i když ve zdroji chybí?", "Při zpracování HTML může parser vytvořit implicitní elementy. Řádky zapsané přímo do tabulky tak může obalit do tbody."],
      ["Je každý správně utvořený XML dokument také platný vůči schématu?", "Ne. Správné vnoření a uzavření splní syntaxi XML. Schéma může navíc vyžadovat například povinný název knihy a číselný rok vydání."]
    ]
  },
  9: {
    blocks: [
      ["Pravidlo, selektor a dědičnost", "CSS určuje vzhled a rozložení dokumentu. Sestavím pravidlo .karta p { color: navy; } a vysvětlím jednotlivé části. Selektor vybere všechny odstavce uvnitř prvku s třídou karta. Ve složených závorkách je deklarace vlastnosti color s hodnotou navy. Mezera mezi selektory dovoluje libovolnou hloubku, zatímco znak > vyžaduje přímého potomka. Třídu mohu použít opakovaně, identifikátor má být v dokumentu jedinečný. Pseudotřída :hover reaguje na stav prvku a pseudoelement ::first-letter dovolí upravit první písmeno. Styly připojím externím souborem, blokem style nebo atributem style. Některé vlastnosti jako barva textu se běžně dědí po rodiči, jiné jako rámeček nikoli. Rámeček kolem karty proto nevytvoří samostatný rámeček kolem každého odstavce."],
      ["Kaskáda na konkrétním konfliktu", "Představím tlačítko s třídou akce uvnitř prvku s ID katalog. Tři různá pravidla nastavují jeho pozadí. Prohlížeč nejprve zohlední, která pravidla vůbec platí, například podle šířky okna. Dále záleží na původu deklarace, důležitosti a pořadí vrstev. U běžných pravidel autora ve stejné vrstvě porovnám specificitu. Počítám zvlášť identifikátory, třídy včetně atributových selektorů a pseudotříd a nakonec typy prvků včetně pseudoelementů. Selektor #katalog button má skóre (1,0,1), kdežto .akce:hover má (0,2,0). První vyhraje díky identifikátoru, i když je druhé pravidlo zapsané později. Při stejné specificitě a stejných dalších podmínkách rozhodne pozdější deklarace. V praxi proto pro opakovaně použitelné komponenty volím jednoduché třídy a kontroluji přepsaná pravidla v inspektoru."],
      ["Box model a výpočet skutečné šířky", "Každý běžný blok si nakreslím jako čtyři soustředné obdélníky. Uvnitř leží obsah, kolem něj padding, následně border a vně margin oddělující sousedy. Na kartě nastavím šířku 300 px, vnitřní odsazení 16 px na obou stranách a dvoupixelový rámeček. Při content-box má samotný obsah 300 px a celková šířka s rámečkem vyjde 336 px. Při border-box se do 300 px vejde i odsazení s rámečkem, takže na obsah zbude 264 px. Vodorovné vnější okraje po 12 px v obou případech zaberou dalších 24 px. Tím vysvětlím častou chybu, kdy dvě položky se šířkou 50 % a vnitřním odsazením přesahují rodiče. I po změně box modelu musím počítat s případnou mezerou gap."],
      ["Responzivní šablona pomocí Gridu a Flexboxu", "Při návrhu katalogu odliším rozložení celé stránky od obsahu jedné karty. Pro stejné sloupce napříč několika řádky se hodí Grid. Vlastnost grid-template-columns popíše sloupce a jednotka fr udává podíl z dostupného prostoru po započtení ostatních rozměrů a mezer. Pomocí grid-template-areas lze oblasti šablony pojmenovat a na mobilu je sestavit pod sebe. Na řádek tlačítek použiji Flexbox. Směr hlavní osy určuje flex-direction, podél ní rozděluji prostor přes justify-content, v příčném směru zarovnávám pomocí align-items. Zalamování zapnu přes flex-wrap. Začnu jednoduchým rozložením pro úzké okno a media query přidám ve chvíli, kdy obsah získá dost prostoru. Pořadí v HTML ponechám logické i pro průchod klávesnicí."],
      ["Od šablony v Sassu k ověření v prohlížeči", "Navrhnu opakovaně použitelnou kartu knihy a připravím pro ni styl v syntaxi SCSS preprocesoru Sass. Do proměnné s dolarem uložím jednotné odsazení. Pomocí mixinu vytvořím znovupoužitelný blok pro zvýraznění ovládacího prvku při ovládání klávesnicí. Znak & ve vnořeném pravidle odkazuje na rodičovský selektor. Překladač vytvoří běžné CSS, které už může prohlížeč použít. Srovnám to s vlastní vlastností CSS začínající dvěma pomlčkami. Její hodnotu lze přes kaskádu změnit například pro tmavý motiv i za běhu stránky. Nakonec v inspektoru postupně změním šířku okna, zapnu zobrazení mřížky, zkontroluji vypočtený padding a vyzkouším velmi dlouhý název knihy. Podle výsledku upravím minimální šířku sloupců nebo zalamování textu."]
    ],
    examples: [
      ["Katalog bez pevného počtu sloupců · CSS", `* { box-sizing: border-box; }
.katalog {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
.karta {
  padding: 1rem;
  border: 2px solid currentColor;
  overflow-wrap: anywhere;
}
.akce {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  justify-content: space-between;
}`, "Na kontejner dej třídu katalog, na jeho přímé potomky karta a na řádek jejich tlačítek akce. Při 1rem = 16 px a šířce kontejneru 800 px se přesně vejdou tři karty po 256 px a dvě mezery po 16 px. Na užší obrazovce min() dovolí sloupci klesnout i pod 16rem."],
      ["Zvýraznění tlačítka · Sass v syntaxi SCSS", `$mezera: 0.75rem;
@mixin zamer($barva) {
  outline: 3px solid $barva;
  outline-offset: 3px;
}
:root { --akcent: #1860bb; }
.tmavy { --akcent: #75fcda; }
.karta {
  padding: $mezera;
  button {
    &:focus-visible {
      @include zamer(var(--akcent));
    }
  }
}`, "S nainstalovaným překladačem spusť sass karta.scss karta.css. Ve výsledku najdeš selektor .karta button:focus-visible. Hodnota $mezera se nahradí při překladu, zatímco var(--akcent) se vyhodnotí až v prohlížeči podle aktuálního motivu."]
    ],
    oral: [
      ["Kdy se vyplatí externí soubor CSS?", "Když více stránek sdílí vzhled. Pravidla se udržují na jednom místě a prohlížeč může soubor opakovaně použít z mezipaměti."],
      ["Jak se liší rem a em?", "Rem se vztahuje k velikosti písma kořenového prvku. Em při určení font-size vychází z velikosti písma rodiče, u paddingu z velikosti písma daného prvku."],
      ["Jaký je rozdíl mezi display: none a visibility: hidden?", "Při display: none se pro prvek nevytvoří box. Při visibility: hidden zůstane jeho místo v rozložení zachované, ale prvek není vidět."],
      ["Co dělá position: absolute?", "Vyjme prvek z běžného toku. Souřadnice se často počítají vůči nejbližšímu předkovi s position: relative, obecně vůči příslušnému obsahujícímu bloku."],
      ["Proč nestačí změnit barvu rodiče přes ID?", "Vlastní deklarace potomka má přednost před zděděnou barvou. Specificita rodičova selektoru se nepřenáší na potomka."],
      ["Jak se liší Sass a SCSS?", "Sass je preprocesor se dvěma syntaxemi. Soubory .sass používají odsazení, .scss používají složené závorky a středníky podobně jako CSS."]
    ]
  },
  10: {
    blocks: [
      ["Jazyk a jeho běhové prostředí", "JavaScript je programovací jazyk popsaný standardem ECMAScript. Prohlížeč k němu přidává rozhraní pro práci s dokumentem, událostmi a sítí. Node.js umožňuje stejným jazykem napsat server nebo skript pracující se soubory. Vysvětlím, proč v běžném programu pro Node nemám automaticky k dispozici document. Proměnnou deklaruji pomocí let, pro vazbu bez nového přiřazení používám const. Obě respektují rozsah bloku. Typ patří aktuální hodnotě, takže do proměnné let lze postupně uložit číslo a text. U výrazu 2 + '3' vznikne řetězec '23', zatímco 2 + Number('3') dá 5. Při porovnávání pomocí === neprobíhá převod typů. Pro logické podmínky používám například && pro současné splnění dvou podmínek."],
      ["Funkce, objekty a pole na datech knihovny", "Jednu knihu popíšu objektem s vlastnostmi id, nazev a volna. Seznam knih uložím do pole. Možnost měnit vlastnosti objektu uloženého v const ukazuje rozdíl mezi stálou vazbou a neměnností dat. Při přiřazení objektu další proměnné obě ukazují na stejný objekt. Funkce může přijmout pole jako parametr a vrátit odvozený výsledek. Ukažu metodu filter, která podle návratové hodnoty předané funkce vybere knihy do nového pole. Metoda map zase převede každou knihu na její název. Nové pole po filter stále obsahuje odkazy na původní objekty. Funkci lze uložit do proměnné, předat jako argument nebo vrátit. To využiji při registraci obsluhy události, kterou má prohlížeč zavolat až později."],
      ["DOM a cesta události dokumentem", "DOM představuje dokument jako strom objektů. Pomocí querySelector najdu první prvek odpovídající CSS selektoru, při neúspěchu dostanu null. Externí klasický skript s defer se spustí po zpracování HTML, takže prvky už mohou být dostupné. Vytvořím nový uzel přes createElement, nastavím textContent a připojím jej pomocí append. Přes addEventListener přihlásím funkci ke konkrétní události. U kliknutí lze sledovat cestu od předků k cíli, samotný cíl a následné probublávání zpět. Díky tomu může jeden společný posluchač obsloužit více tlačítek v seznamu včetně nově přidaných. Vlastnost target ukazuje původní cíl, currentTarget prvek s právě vykonávaným posluchačem. Při zpracování submit lze přes preventDefault zabránit běžnému odeslání formuláře."],
      ["Asynchronní běh, Promise a načítání dat", "JavaScript v jednom hlavním vlákně prohlížeče provádí vždy jeden úsek kódu. Dlouhý synchronní výpočet proto může zablokovat reakce na kliknutí. Při volání fetch zahájí prostředí síťovou operaci a vrátí Promise představující budoucí výsledek. Příslib je nejdřív čekající a následně se splní nebo odmítne. Funkce označená async vrací Promise a pomocí await může pozastavit vlastní pokračování, zatímco prohlížeč obsluhuje další práci. Po dokončení aktuálního úseku přijde na řadu fronta mikroúloh, do které patří pokračování splněných příslibů. Poté může přijít další úloha, například časovač. Chyby zachytím pomocí try a catch. U fetch navíc kontroluji response.ok, protože i HTTP odpověď s kódem 404 obvykle splní příslib."],
      ["Živé filtrování knih a rozdělení odpovědnosti", "Na tabuli rozdělím řešení na data, stav filtru a vykreslení. Nejdříve v prohlížeči načtu malý seznam knih. Uživatel píše do pole a událost input spouští přepočet výsledků. Hledaný text oříznu, převedu na malá písmena a porovnám se stejně upravenými názvy. Z původního seznamu nic nemažu, aby se po vymazání dotazu vrátily všechny položky. Výsledky vypíšu jako text a oznámím počet nálezů. U velkého katalogu by bylo nehospodárné přenášet všechna data. Vyhledávání přesunu na server, dotaz odešlu až po krátké pauze v psaní a při dalším vstupu zruším starý požadavek nebo zahodím zastaralou odpověď. Server rozhoduje, které záznamy uživatel smí vidět. Nakonec vyzkouším prázdný dotaz, žádnou shodu, pomalé připojení a výpadek serveru."]
    ],
    examples: [
      ["Živý filtr bez knihovny · HTML a JavaScript", `<label for="q">Název knihy</label>
<input id="q" type="search">
<p role="status" id="stav"></p>
<ul id="seznam"></ul>
<script>
  const knihy = ["R.U.R.", "Bílá nemoc", "Matka"];
  const pole = document.querySelector("#q");
  const seznam = document.querySelector("#seznam");
  function vykresli() {
    const q = pole.value.trim().toLowerCase();
    const shody = knihy.filter(k => k.toLowerCase().includes(q));
    seznam.replaceChildren();
    for (const nazev of shody) {
      const li = document.createElement("li");
      li.textContent = nazev;
      seznam.append(li);
    }
    document.querySelector("#stav").textContent =
      "Počet knih: " + shody.length;
  }
  pole.addEventListener("input", vykresli);
  vykresli();
</script>`, "Vlož do body stránky. Při otevření se vypíšou tři knihy. Zadej MAT a zůstane Matka. Při smazání filtru se objeví všechny knihy, protože každý řetězec obsahuje prázdný řetězec. Všimni si rozdílu mezi předáním funkce vykresli a jejím okamžitým voláním vykresli()."],
      ["Čtení knih z API · JavaScript v Node.js 18+", `async function nazvy() {
  const odpoved = await fetch("http://127.0.0.1:3000/api/knihy");
  if (!odpoved.ok) throw new Error("HTTP " + odpoved.status);
  const knihy = await odpoved.json();
  if (!Array.isArray(knihy)) throw new Error("Očekávám pole");
  return knihy.map(k => k.nazev);
}
nazvy()
  .then(vysledek => console.log(vysledek))
  .catch(chyba => console.error(chyba.message));`, "Spusť nejprve server z otázky 7 a pak tento soubor pomocí node. První await čeká na odpověď včetně hlaviček, druhý na načtení těla a zpracování JSON. Při změně cesty na /api/neznama se vypíše HTTP 404. Vypnutý server vyvolá síťovou chybu."]
    ],
    oral: [
      ["Jak se liší null a undefined?", "Undefined bývá výsledkem čtení chybějící vlastnosti nebo volání funkce bez vrácené hodnoty. Null se používá pro výslovnou nepřítomnost hodnoty, například při neúspěšném querySelector."],
      ["Proč není [] === [] pravda?", "Vytvořila se dvě různá pole. U objektů operátor === porovnává identitu, nikoliv shodu jejich obsahu."],
      ["Co je uzávěr neboli closure?", "Funkce má přístup k vazbám okolního lexikálního prostředí i po skončení vnější funkce. Posluchač tak může dál používat lokální počítadlo vytvořené při registraci."],
      ["Co vypíše synchronní kód, splněný Promise a setTimeout s nulou?", "V rámci jedné úlohy nejprve doběhnou synchronní výpisy. Následuje mikroúloha z then splněného Promise a až pak může nastat úloha časovače."],
      ["Zastaví preventDefault probublávání?", "Ne. Ruší zrušitelnou výchozí akci události. Pro zastavení šíření mezi prvky slouží stopPropagation."],
      ["Proč vypisovat název knihy přes textContent?", "Vloží řetězec jako text. InnerHTML by jej interpretovalo jako značky a mohlo by změnit strukturu stránky. Pro samotný název knihy zpracování HTML nepotřebuji."]
    ]
  },
  11: {
    blocks: [
      ["Životní cyklus PHP skriptu", "PHP je skriptovací jazyk často používaný pro webové aplikace na serveru. Prohlížeč požádá o detail knihy, webový server předá požadavek ke zpracování PHP například přes PHP-FPM a aplikace sestaví odpověď. Skript může získat data z databáze, vložit je do HTML šablony nebo vrátit JSON. Při správné konfiguraci prohlížeč obdrží výsledný obsah a hlavičky, samotný zdroj PHP zůstane na serveru. V souboru lze střídat HTML s bloky otevřenými značkou <?php. U souboru obsahujícího pouze PHP závěrečnou značku běžně vynechávám, aby za ní nezačal nechtěný výstup. Proměnné typického požadavku po jeho skončení zaniknou. Údaje potřebné při další návštěvě proto ukládám například do databáze nebo do relace."],
      ["Syntaxe, pole a práce s funkcemi", "Proměnná v PHP začíná dolarem a u jejího jména záleží na velikosti písmen. Hodnotou může být celé číslo int, desetinné číslo float, text string, logická hodnota bool nebo null. Řetězce spojuji tečkou, sčítání čísel zapisuji znakem plus. Pole v PHP funguje jako uspořádaná mapa, takže stejný datový typ poslouží pro číslovaný seznam knih i záznam s klíči nazev a rok. Cyklus foreach umí projít hodnoty nebo dvojice klíč a hodnota. Podmínka if vybere větev programu. Přes === kontroluji hodnotu i typ, což pomůže odlišit číslo nula od false. Opakované zpracování zapouzdřím do funkce s parametry a návratovou hodnotou. Typové deklarace pomáhají zachytit chyby při předávání dat mezi funkcemi."],
      ["Přenos přes HTTP, formuláře a relace", "Parametry adresy za otazníkem najdu v poli $_GET i tehdy, když samotná metoda požadavku je POST. Běžně zakódovaná formulářová data zaslaná přes POST čtu z $_POST. Pro tělo ve formátu JSON přečtu php://input a použiji json_decode. Všechny tyto údaje pocházejí od klienta, proto ověřím jejich typ, rozsah i význam. Samotné přesunutí hodnot z adresy do těla neposkytuje šifrování. U HTTPS zajišťuje ochranu přenosu TLS. Pro rozpoznání přihlášeného uživatele lze zavolat session_start před výstupem a číst údaje z $_SESSION. Při změně dat přes formulář používající přihlášení pomocí cookie je třeba ověřit oprávnění i ochranu proti nechtěnému odeslání z cizí stránky, například pomocí tokenu svázaného s relací."],
      ["Databáze přes PDO a správné sestavení odpovědi", "PDO poskytuje společné rozhraní pro práci s několika databázovými systémy. Při vytvoření spojení určím ovladač a parametry databáze. Přístupové údaje do produkční databáze patří do chráněné konfigurace. Metodou prepare připravím příkaz SQL obsahující zástupná místa pro hodnoty, metodě execute předám konkrétní parametry a metodou fetch načtu řádek. Při režimu PDO::FETCH_ASSOC dostanu pole pojmenované podle sloupců. Při nenalezení řádku vrací fetch hodnotu false. Je nutné rozlišit chybějící záznam od selhání spojení. Pro text v HTML použiji htmlspecialchars, protože i název knihy může obsahovat znaky se zvláštním významem. Při tvorbě JSON naopak použiji json_encode a nastavím odpovídající Content-Type. Každý formát má vlastní pravidla zápisu hodnot."],
      ["Detail knihy od validace po testování", "Navrhnu cestu detail.php?id=42 a vyjmenuji možné výsledky před psaním kódu. Pokud parametr chybí, je polem, záporným číslem nebo nečitelným textem, vrátím 400. Prosté přetypování na int by mohlo chybný vstup změnit na jiné číslo, proto použiji validační filtr s minimální hodnotou jedna. Ověřený parametr předám dotazu, který vybírá jen potřebné sloupce. Pro existující knihu vytvořím stránku s názvem a stavem 200. Platné ID bez odpovídajícího řádku znamená 404. Při výjimce databáze nastavím 500 a návštěvníkovi sdělím obecnou chybu, podrobnosti patří do chráněného protokolu serveru. V příkladu vyzkouším hodnoty 42, 43 a abc. Nakonec přidám do názvu knihy ampersand a vysvětlím rozdíl mezi uloženou hodnotou, zdrojovým HTML a zobrazeným textem."]
    ],
    examples: [
      ["Knihy dostupné k výpůjčce · PHP 8", `<?php
declare(strict_types=1);

function vypisVolne(array $knihy): array {
    $nazvy = [];
    foreach ($knihy as $kniha) {
        if ($kniha['volna'] === true) {
            $nazvy[] = $kniha['nazev'];
        }
    }
    return $nazvy;
}

$knihy = [
    ['nazev' => 'R.U.R.', 'volna' => true],
    ['nazev' => 'Matka', 'volna' => false],
];
echo 'Volné knihy: ' . implode(', ', vypisVolne($knihy));`, "Ulož jako knihy.php a spusť php knihy.php. Funkce sestaví nové pole s jedním názvem a implode ho převede na text. Očekávej výpis Volné knihy: R.U.R. Změň druhou hodnotu na true a vysvětli, kde se ve výsledku vzala čárka."],
      ["Samostatný detail knihy · PHP 8 s PDO SQLite", `<?php
header('Content-Type: text/html; charset=utf-8');
$id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT,
    ['options' => ['min_range' => 1]]);
if ($id === false) {
    http_response_code(400);
    exit('Chybné ID');
}

try {
    $db = new PDO('sqlite::memory:');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec('CREATE TABLE knihy (id INTEGER PRIMARY KEY, nazev TEXT)');
    $db->exec("INSERT INTO knihy VALUES (42, 'Romeo & Julie')");
    $dotaz = $db->prepare('SELECT nazev FROM knihy WHERE id = ?');
    $dotaz->execute([$id]);
    $kniha = $dotaz->fetch(PDO::FETCH_ASSOC);
    if ($kniha === false) {
        http_response_code(404);
        exit('Kniha nenalezena');
    }
    echo '<h1>', htmlspecialchars($kniha['nazev'],
        ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'), '</h1>';
} catch (PDOException $e) {
    http_response_code(500);
    echo 'Databáze není dostupná.';
}`, "Ulož jako detail.php do samostatné složky a v ní spusť php -S 127.0.0.1:8000. Otevři http://127.0.0.1:8000/detail.php?id=42. Zobrazí se Romeo & Julie, zatímco v HTML bude &amp;. Ukázka používá dočasnou databázi v paměti. Ve skutečné aplikaci by se tabulka a data připravily samostatně a přetrvaly mezi požadavky."]
    ],
    oral: [
      ["Jak se liší echo a return?", "Echo odešle obsah do výstupu skriptu. Return ukončí provádění funkce a může předat hodnotu volajícímu, který s ní dál pracuje."],
      ["Kdy se uplatní operátor ??", "Vrátí levou hodnotu, pokud existuje a není null. Jinak použije pravou. Na rozdíl od testu pravdivosti zachová i 0 nebo prázdný řetězec."],
      ["Proč volat header před prvním výpisem?", "Jakmile se tělo odešle klientovi, nelze už měnit odeslané hlavičky. I mezera před značkou PHP může zahájit výstup, pokud se nepoužívá vyrovnávací paměť."],
      ["Mohu parametrem PDO předat název sloupce pro řazení?", "Parametr zastupuje hodnotu. Pro volbu sloupce přeložím požadavek uživatele na jednu z předem povolených variant SQL."],
      ["Potřebuji htmlspecialchars i po připraveném dotazu?", "Ano, pokud hodnotu vkládám do běžného textu HTML. Připravený dotaz řeší oddělení příkazu SQL od dat. Při výstupu řeším pravidla jiného jazyka."],
      ["Jak zabráníš opětovnému odeslání formuláře při obnovení stránky?", "Po úspěšném POST vrátím přesměrování 303 na stránku výsledku. Prohlížeč ji načte metodou GET. Proti duplicitě při dvojím kliknutí navíc potřebuji kontrolu na serveru."]
    ]
  }
});
