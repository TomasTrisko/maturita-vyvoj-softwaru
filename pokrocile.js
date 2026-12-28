Object.assign(window.notes, {
  12: [
    "Hrubá síla systematicky zkouší všechny přípustné možnosti. U úlohy obchodního cestujícího můžeš vypsat všechna pořadí zastávek a vybrat nejkratší trasu. Získáš optimum, ale počet pořadí roste faktoriálně.",
    "Při rekurzi funkce volá sama sebe s menším problémem. Potřebuje základní případ, který už další volání nevyžaduje. Strategie rozděl a panuj řeší několik menších částí a jejich výsledky spojí. Merge sort například rozdělí pole na poloviny, rekurzivně je seřadí a slije.",
    "Hladový algoritmus v každém kroku vybere aktuálně nejvýhodnější možnost a už se k volbě nevrací. Chceš-li v jedné učebně uspořádat co nejvíc nepřekrývajících se přednášek, vybírej z dostupných vždy tu, která skončí nejdřív. Zbude tak co nejvíc času pro další.",
    "Vrať 6 Kč mincemi 1, 3 a 4 Kč. Hladová volba největší možné mince dá 4 + 1 + 1. Optimální řešení je 3 + 3.",
    "Proč při výběru přednášek můžeš bezpečně zvolit tu s nejčasnějším koncem?",
    "První přednášku optimálního rozvrhu jí můžeš nahradit. Skončí stejně brzy nebo dřív, takže všechny následující přednášky se stále vejdou."
  ],
  13: [
    "Při řazení vkládáním (insertion sort) udržuješ seřazený začátek pole. Další prvek zasuneš na správné místo posunem větších prvků. V nejhorším případě potřebuješ O(n²) času, ale už seřazené pole projdeš v O(n).",
    "Merge sort při každém slévání porovnává první nezpracované prvky dvou seřazených částí. Má O(log n) úrovní po O(n) práce, tedy O(n log n) času. U polí běžně využívá O(n) pomocné paměti. Quicksort rozděluje prvky podle pivota. V průměru zabere O(n log n), při opakovaně nevyváženém dělení až O(n²).",
    "Lineární hledání prochází prvky postupně a v nejhorším případě zkontroluje všech n. Binární hledání v seřazeném poli porovná hledanou hodnotu s prostředkem a pokaždé vyřadí přibližně polovinu zbývajícího úseku. Potřebuje O(log n) času.",
    "Hledám 13 v [2, 5, 8, 11, 13, 17, 20]. Prostřední 11 je menší, pokračuji v [13, 17, 20]. Hodnota 17 je větší, zbývá 13.",
    "Vyplatí se kvůli jedinému hledání seřadit neuspořádané pole pomocí merge sortu?",
    "Obvykle ne. Jeden průchod stojí O(n), zatímco samotné řazení stojí O(n log n). Při mnoha dotazech se čas investovaný do řazení může vrátit."
  ],
  14: [
    "Graf G = (V, E) tvoří množina vrcholů V a hran E. Hrana může mít směr, například u jednosměrky, a váhu, třeba délku silnice. Stupeň vrcholu v neorientovaném grafu udává počet konců hran u vrcholu. Souvislý neorientovaný graf bez cyklů je strom.",
    "Seznam sousedů ukládá u každého vrcholu jeho sousedy a zabere O(|V| + |E|) paměti. Hodí se pro řídké grafy. Matice sousednosti potřebuje O(|V|²) paměti, ale existenci konkrétní hrany ověříš v konstantním čase.",
    "Prohledávání do šířky (BFS) používá frontu a nachází cesty s nejmenším počtem hran. Prohledávání do hloubky (DFS) používá zásobník nebo rekurzi. V obou případech označuj navštívené vrcholy, aby ses v cyklu nezacyklil. Pro nejkratší cesty s nezápornými vahami se hodí Dijkstrův algoritmus.",
    "Ze školy vede domů přímá cesta dlouhá 8 km. Přes park jsou to dvě hrany o délkách 2 a 3 km. BFS najde přímou cestu, Dijkstrův algoritmus cestu přes park.",
    "Jak se u BFS dozvíš celou trasu od startu do cíle?",
    "U každého nově objeveného vrcholu ulož jeho předchůdce. Z cíle pak sleduj předchůdce až ke startu a získané pořadí obrať."
  ],
  15: [
    "Třída popisuje společné vlastnosti a chování objektů. Objekt je konkrétní instance s vlastní identitou a stavem. U bankovního účtu může být atributem zůstatek a metodou výběr. Konstruktor při vzniku objektu nastaví jeho počáteční stav.",
    "Zapouzdření umožňuje řídit přístup ke stavu. Soukromý zůstatek může měnit metoda, která ověří částku a dostupné prostředky. Abstrakce ukazuje uživateli objektu podstatné operace a skrývá detaily jejich provedení.",
    "Dědičností může specializovaná třída převzít a upravit chování předka. Polymorfismus umožňuje volat stejnou operaci nad objekty různých tříd. Konkrétní provedení závisí na objektu. Společný způsob volání může určit také rozhraní, které každá třída implementuje po svém.",
    "Košík dostane objekt s metodou zaplatit(částka). Při volání platba.zaplatit(500) karta požádá platební bránu o stržení peněz, zatímco dárkový poukaz odečte kredit. Kód košíku zůstává stejný.",
    "Je vhodné, aby třída Auto dědila ze třídy Motor?",
    "Auto obsahuje motor, takže se hodí kompozice. Objekt auta má atribut odkazující na motor a může mu předat požadavek na nastartování."
  ],
  16: [
    "Návrhový vzor popisuje osvědčený způsob řešení opakujícího se problému. Architektonický vzor MVC rozděluje odpovědnosti. Model spravuje data a pravidla, pohled (View) zobrazuje výsledek a řadič (Controller) zpracovává vstup a volá model.",
    "Factory soustředí vytváření objektů na jedno místo. Podle požadovaného formátu může vrátit exportér pro PDF nebo CSV. Facade nabídne jednoduchou operaci nad několika službami. Singleton zajišťuje jedinou instanci třídy v daném kontextu, ale sdílený měnitelný stav komplikuje izolaci testů.",
    "Fluent Interface umožňuje číst posloupnost volání jako souvislý výraz, například dotaz.od('knihy').limit(5). Při vkládání závislostí (DI) dostane objekt potřebnou službu zvenčí, třeba parametrem konstruktoru. Díky tomu můžeš při testování předat náhradu skutečné služby.",
    "Řadič e-shopu předá požadavek metodě objednavky.dokoncit(kosik). Tato fasáda zajistí rezervaci zboží, platbu a potvrzení. Platební službu obdrží v konstruktoru. Pohled pak zobrazí číslo objednávky.",
    "Jak se při práci s platební službou liší Factory a DI?",
    "Factory řeší, jak konkrétní službu vytvořit. DI řeší, jak ji předat objektu, který ji potřebuje. Oba postupy lze použít společně."
  ],
  17: [
    "Jednotkový test ověřuje malou část programu izolovaně. Připrav vstupy, zavolej testovanou funkci a porovnej výsledek s očekáváním. Vedle běžných hodnot zkus hraniční stavy i neplatné vstupy. Integrační test prověří spolupráci částí, například aplikace s databází. Test typu end-to-end projde celý uživatelský scénář.",
    "Hosting poskytuje prostředí pro provoz aplikace. U virtuálního serveru spravuješ vlastní operační systém. Hypervizor umožňuje běh několika virtuálních strojů na jednom fyzickém počítači. Kontejnery naopak sdílejí jádro hostitelského systému a izolují procesy.",
    "Dockerfile popisuje sestavení obrazu aplikace včetně závislostí. Z obrazu spouštíš kontejnery. Trvalá data ulož mimo zapisovatelnou vrstvu kontejneru, například do svazku. Automatizované nasazení může po úspěšných testech sestavit obraz, nasadit ho a ověřit dostupnost služby.",
    "Doprava je zdarma od 1 000 Kč včetně. Otestuj objednávky za 999, 1 000 a 1 001 Kč. Prostřední případ odhalí záměnu operátorů > a >=.",
    "Proč po nasazení kontrolovat dostupnost služby, když prošly všechny jednotkové testy?",
    "V cílovém prostředí může chybět konfigurace nebo připojení k databázi. Jednotkové testy tyto provozní podmínky obvykle neověřují."
  ],
  18: [
    "Dokumentaci přizpůsob čtenáři. Uživatel potřebuje postup práce, vývojář návod ke spuštění projektu a popis rozhraní. Dokumentační komentář u funkce vysvětluje účel, význam parametrů, návratovou hodnotu a možné chyby. Nástroje jako JSDoc z komentářů vytvářejí přehled API.",
    "UML je jazyk pro vizuální modelování systémů. Diagram tříd (Class Diagram) ukazuje statickou strukturu. Obdélník třídy obvykle dělíš na název, atributy a operace. Znak + označuje veřejný člen, − soukromý. U spojnic vyznač násobnosti. Dědičnost znázorni plnou čarou s prázdným trojúhelníkem směrem k předkovi.",
    "Diagram případů užití (Use Case Diagram) popisuje cíle aktérů při práci se systémem. Aktér představuje roli člověka nebo jiného systému. Aktéry kresli vně hranice systému a případy užití jako ovály uvnitř. Spojnice vyjadřuje účast aktéra.",
    "V knihovně se aktér Čtenář účastní případu užití Rezervovat knihu. V diagramu tříd může mít jeden čtenář 0..* rezervací a každá rezervace patří právě jednomu čtenáři.",
    "Co znamená násobnost 0..1 u konce asociace?",
    "K jednomu objektu na opačné straně může být přiřazen nejvýše jeden objekt na tomto konci. Přiřazení je volitelné."
  ]
});
