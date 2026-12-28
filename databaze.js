Object.assign(window.notes, {
  19: [
    "Databáze (DB) je uspořádaná kolekce souvisejících dat. Systém řízení báze dat (SŘBD, anglicky DBMS) je software, který ukládání a přístup k datům zajišťuje. Databáze spolu se SŘBD tvoří jádro databázového systému (DBS).",
    "V třívrstvé architektuře zobrazuje prohlížeč formulář, aplikační server řeší pravidla zápisu a databázový server provádí dotazy. SŘBD kontroluje oprávnění a integritu dat, koordinuje souběžné změny a umožňuje obnovu po chybě.",
    "Hierarchický model řadí záznamy do stromu, síťový dovoluje více nadřazených záznamů. Relační model pracuje s tabulkami propojenými klíči. Dokumentové databáze ukládají i vnořené struktury a grafové vyjadřují vazby pomocí hran mezi uzly.",
    "Školní portál pošle požadavek na zápis do kurzu. Aplikace ověří přihlášení a požádá PostgreSQL o uložení zápisu do školní databáze.",
    "Co je v příkladu DB a co DBMS?",
    "DB tvoří uložená data o studentech, kurzech a zápisech. PostgreSQL je DBMS, který tato data spravuje."
  ],
  20: [
    "Při návrhu nejdřív zjisti, jaká pravidla platí ve skutečnosti. Entita je konkrétní rozlišitelný objekt, třeba studentka Eva. Typ entity Student má atributy jako číslo studenta a jméno. Identifikátor musí rozlišit i dva spolužáky se stejným jménem.",
    "Vztah popisuje vazbu mezi entitami. Maximální počet protějšků určuje kardinalitu 1:1, 1:N nebo M:N. Parcialita vyjadřuje, zda je účast nepovinná (minimum 0), nebo povinná (minimum 1). Obě strany posuzuj zvlášť.",
    "ER diagram zachycuje typy entit, atributy a vztahy. Při převodu do tabulek vlož u vazby 1:N cizí klíč na stranu N. Vztah M:N rozlož pomocí spojovací tabulky, která může mít i vlastní atributy.",
    "Student (1) ── (0..N) Zápis (0..N) ── (1) Kurz\nKaždý zápis patří právě jednomu studentovi a jednomu kurzu. Student i kurz mohou existovat bez zápisu.",
    "Kam uložit datum přihlášení do kurzu?",
    "Do Zápisu. Datum se týká konkrétní dvojice studenta a kurzu. Tentýž student se může do různých kurzů přihlásit v různé dny."
  ],
  21: [
    "Relace je množina n-tic, kterou znázorňujeme tabulkou. Řádek představuje jednu n-tici, sloupec odpovídá atributu a jeho doména určuje přípustné hodnoty. Na pořadí řádků v relaci nezáleží.",
    "Kandidátní klíč je minimální sada atributů, která jednoznačně určuje řádek. Jeden z kandidátních klíčů zvolíme jako primární. Složený klíč obsahuje více atributů. Cizí klíč odkazuje na jedinečný klíč v téže nebo jiné tabulce.",
    "Normalizace omezuje opakování údajů a chyby při změnách. V 1NF obsahuje každá položka jednu atomickou hodnotu. Ve 2NF navíc žádný neklíčový atribut nezávisí jen na části kandidátního klíče. Pro 3NF v běžném návrhu odstraň také nepřímé závislosti přes jiné neklíčové atributy.",
    "Zapis(student_id, kurz_id, nazev_kurzu, znamka)\nKlíčem je dvojice (student_id, kurz_id). Název závisí pouze na kurz_id, proto ho přesuneme do Kurz(kurz_id, nazev).",
    "Proč může známka v tabulce Zapis zůstat?",
    "Pokud má student za každý kurz jednu výslednou známku, k jejímu určení potřebujeme obě části klíče."
  ],
  22: [
    "Datový typ vybírej podle významu hodnoty. INT ukládá celá čísla, VARCHAR(n) text omezené délky a DATE kalendářní datum bez času. Pro přesné desetinné částky se hodí DECIMAL. Telefon ukládej jako text, aby se zachovalo i úvodní plus.",
    "PRIMARY KEY jednoznačně určuje řádek a zakazuje NULL ve všech částech klíče. UNIQUE hlídá jedinečnost hodnot, NOT NULL vyžaduje vyplnění a CHECK ověřuje podmínku. NULL vyjadřuje chybějící údaj a liší se od nuly i prázdného textu.",
    "FOREIGN KEY zajišťuje referenční integritu. Vyplněný odkaz musí mít odpovídající záznam v cílové tabulce. Při mazání rodiče může databáze operaci odmítnout nebo s ON DELETE CASCADE smazat i závislé řádky.",
    "CREATE TABLE zapis (\n  student_id INT REFERENCES student(id),\n  kurz_id INT REFERENCES kurz(id),\n  prihlasen DATE NOT NULL,\n  znamka INT CHECK (znamka BETWEEN 1 AND 5),\n  PRIMARY KEY (student_id, kurz_id)\n);",
    "Lze vložit zápis bez známky a může se student zapsat do stejného kurzu dvakrát?",
    "Známka může být NULL, protože chybí NOT NULL a podmínka CHECK při NULL není nepravdivá. Duplicitní dvojici zakáže složený primární klíč."
  ],
  23: [
    "DML označuje příkazy pro manipulaci s daty. INSERT přidává řádky, UPDATE mění hodnoty existujících řádků a DELETE řádky odstraňuje. SELECT získává data a v některých přehledech tvoří samostatnou skupinu DQL.",
    "Selekce vybírá řádky podle podmínky WHERE. Projekce vybírá atributy uvedené za SELECT. SQL běžně ponechává duplicity ve výsledku, takže pro seznam různých hodnot přidej DISTINCT. Chybějící hodnoty testuj výrazem IS NULL.",
    "Před změnou si stejnou podmínkou WHERE vyber řádky pomocí SELECT. Bez filtru ovlivní UPDATE nebo DELETE všechny řádky tabulky. Související změny můžeš v transakci potvrdit příkazem COMMIT nebo před potvrzením vrátit pomocí ROLLBACK.",
    "INSERT INTO kurz (id, nazev) VALUES (7, 'SQL');\nUPDATE kurz SET nazev = 'Základy SQL' WHERE id = 7;\nSELECT nazev FROM kurz WHERE id = 7;\nDELETE FROM kurz WHERE id = 7;",
    "Jak získáš ID všech studentů, kteří mají alespoň jeden zápis bez známky, každé ID jen jednou?",
    "SELECT DISTINCT student_id FROM zapis WHERE znamka IS NULL;"
  ],
  24: [
    "FROM určuje zdroj dat a JOIN propojuje řádky podle podmínky ON. INNER JOIN vrací odpovídající dvojice. LEFT JOIN ponechá i řádky z levé tabulky bez protějšku a sloupce pravé strany doplní hodnotami NULL.",
    "WHERE filtruje jednotlivé řádky před seskupením. GROUP BY vytvoří skupiny, nad kterými počítáme COUNT, SUM, AVG, MIN nebo MAX. HAVING filtruje výsledné skupiny. COUNT(*) počítá všechny řádky, COUNT(sloupec) vynechává NULL.",
    "ORDER BY určuje pořadí výsledku, ASC řadí vzestupně a DESC sestupně. LIMIT v PostgreSQL omezí počet vrácených řádků. Pro opakovatelné pořadí při shodě přidej jako poslední kritérium jedinečný klíč.",
    "SELECT k.id, k.nazev, COUNT(z.student_id) AS pocet\nFROM kurz AS k\nLEFT JOIN zapis AS z ON z.kurz_id = k.id\nGROUP BY k.id, k.nazev\nORDER BY pocet DESC, k.id ASC\nLIMIT 5;",
    "Jaký počet by u kurzu bez studentů vrátil COUNT(*) a proč?",
    "Vrátil by 1. LEFT JOIN zachová jeden řádek kurzu s NULL na pravé straně. Použitý COUNT(z.student_id) proto správně vrátí 0."
  ],
  25: [
    "Výraz CASE vyhodnocuje větve WHEN v pořadí a vrací výsledek první splněné podmínky. Pokud žádná neplatí, použije ELSE, případně NULL. Funkce COALESCE vrací první argument, který není NULL. Hodí se třeba pro náhradní popisek.",
    "Alias za AS dočasně pojmenuje výsledný sloupec nebo tabulku v dotazu. Funkce TRIM odstraní krajní mezery, LOWER a UPPER upraví velikost písmen a CONCAT spojí texty. Výpočty v seznamu SELECT nemění uložené hodnoty.",
    "V PostgreSQL vrací CURRENT_DATE dnešní datum, EXTRACT(YEAR FROM datum) získá rok a odečtením dvou hodnot DATE dostaneme rozdíl ve dnech. Syntaxe datumových funkcí se může mezi databázovými systémy lišit.",
    "SELECT UPPER(TRIM(k.nazev)) AS kurz,\n       CURRENT_DATE - z.prihlasen AS dni_od_zapisu,\n       CASE WHEN z.znamka IS NULL THEN 'Čeká'\n            WHEN z.znamka = 5 THEN 'Neprospěl'\n            ELSE 'Prospěl' END AS vysledek\nFROM zapis AS z\nJOIN kurz AS k ON k.id = z.kurz_id;",
    "Co se stane, když odstraníš první větev WHEN a student ještě nemá známku?",
    "Porovnání NULL = 5 není pravdivé, takže se použije ELSE. Dotaz by chybně označil studenta za úspěšného."
  ]
});
