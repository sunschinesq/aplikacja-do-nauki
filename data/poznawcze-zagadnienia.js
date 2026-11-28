// Zagadnienia do kolokwium z etyki – Diagnoza sprawności poznawczych (dr Joanna Pracka).
// Źródło pytań: Dysk „pracka / Etyka zawodu psychologa-zagadnienia do kolokwium.pdf” (z numerami stron z lektury:
// Brzeziński, Chyrowicz, Toeplitz, Toeplitz-Winiewska, Etyka zawodu psychologa, 2019).
// Wzorcowe odpowiedzi oparte na notatkach z data/poznawcze.js.
(function () {
  const subject = (window.SUBJECTS || []).find((s) => s.id === "poznawcze");
  if (!subject) return;
  const add = (topicId, list) => {
    const t = subject.topics.find((x) => x.id === topicId);
    if (!t) return;
    t.open = (t.open || []).concat(list.map(([q, a]) => ({ q, a, real: true })));
  };

  add("zawod", [
    ["Dlaczego psycholog ma się kierować zasadami etycznymi w swojej pracy?", `
- Bo **pracuje z ludźmi**, **oddziałuje na nich** i **podejmuje decyzje istotne dla ich przyszłości**.
- Dlatego psychologia jest **zawodem zaufania publicznego** – państwo przekazuje mu część uprawnień, więc ograniczenia etyczne są potrzebą, a nie przywilejem.`],
    ["Jakie są cechy zawodu zaufania publicznego? (s. 127)", `
- Pojęcie tylko polskie – **Konstytucja RP (1997), art. 17**; takie zawody mogą tworzyć **samorząd zawodowy**.
- Cechy (Hausner, Długosz): pomoc przy zagrożeniu ważnych dóbr (**życie, zdrowie, godność, wolność**), poznawanie **intymnych spraw** klienta, **obowiązek tajemnicy** i ochrona przed karą za jej niezłamanie, **skodyfikowana etyka**, **brak hierarchii urzędniczej**, **specjalistyczne wykształcenie**.`],
    ["Co reguluje ustawa o zawodzie psychologa? (s. 128)", `
- **Ustawa z 8 czerwca 2001 r.**: kto jest psychologiem, zadania, zasady pracy, nadzór i odpowiedzialność dyscyplinarna (nie została w pełni wdrożona – nie powstał samorząd).
- **Art. 4** – usługi: diagnoza, opiniowanie, orzekanie, psychoterapia, pomoc psychologiczna.
- **Art. 12** – **zgoda** klienta; **art. 13** – obowiązek **informowania**; **art. 14** – **tajemnica** (bez limitu czasu; wyjątek – zagrożenie życia lub zdrowia).
- Kary: upomnienie → nagana z ostrzeżeniem → zawieszenie (3–12 mies.) → skreślenie z listy.
- Nowa ustawa z **23 stycznia 2026 r.** – obowiązkowy samorząd i rejestr psychologów (większość przepisów od maja 2028 r.).`]
  ]);

  add("zasady", [
    ["Wymień i omów podstawowe zasady etyczne w zawodzie psychologa.", `
- **Dobro klienta i nieszkodzenie** (*primum non nocere*) – samoświadomość granic kompetencji, „psycholog pracuje sobą”.
- **Odpowiedzialność zawodowa** – relacja niesymetryczna, unikanie konfliktu ról.
- **Integralność i uczciwość zawodowa** – metody naukowo uzasadnione; nie z każdym klientem można pracować.
- **Sprawiedliwość** – jednakowe traktowanie wszystkich klientów.
- **Respektowanie praw człowieka i jego godności** – autonomia, godność, intymność, poufność.`],
    ["Na czym polega odpowiedzialność zawodowa psychologa (primum non nocere, relacja niesymetryczna, samoświadomość, konflikt ról – s. 134)?", `
- **Primum non nocere** – przede wszystkim nie szkodzić.
- **Relacja niesymetryczna** – psycholog ma przewagę wiedzy nad klientem; im większa zależność klienta, tym większa odpowiedzialność.
- **Samoświadomość granic kompetencji** – nie podejmuje się zadań poza nimi, zwłaszcza technik diagnostycznych i terapeutycznych, których nie zna i w których nie jest przeszkolony.
- **Konflikt ról** (Lazari-Pawłowska, s. 134) – np. diagnozowanie własnego dziecka lub przyjaciela; także w jednej roli: diagnosta-orzecznik nie prowadzi terapii.
- **„Psycholog pracuje sobą”** – jakość pracy zależy od jego kondycji psychicznej i fizycznej; stres, problemy osobiste czy dolegliwości mogą obniżyć lub uniemożliwić skuteczną pracę.`],
    ["Dlaczego nie z każdym klientem psycholog może pracować (integralność i uczciwość zawodowa)?", `
- Uczciwość zawodowa wymaga uwzględniania własnego **stanu fizycznego i psychicznego** (przykład z zajęć – przypadek Christophera).
- **Silne emocje** wzbudzane przez klienta (negatywne **i** pozytywne) oraz każda sytuacja ograniczająca **obiektywizm** psychologa prowadzą do niekorzystnych dla klienta skutków: **nierzetelnej diagnozy** albo **nieprawidłowo prowadzonej terapii**.`],
    ["Na czym polega zasada sprawiedliwości? (s. 135)", `
- **Jednakowe traktowanie** klientów niezależnie od pochodzenia, poglądów, wyznania, stanu zdrowia, orientacji itp.
- Wymaga **kompetencji kulturowych** (np. praca z migrantami i uchodźcami).`],
    ["Jakie prawa ma klient psychologa? (s. 137)", `
- Prawo do **autonomii i podmiotowości** (Kitchener: wolność działania + wolność wyboru własnych sądów; prawo do decyzji, błędów, informacji zwrotnej i do odmowy jej wysłuchania).
- Prawo do **godności** – bezwarunkowej; oddzielamy czyn od osoby.
- Prawo do **intymności i prywatności** – psycholog ingeruje tylko w zakresie kontraktu.
- Prawo do **poufności**, czyli zachowania **tajemnicy zawodowej**.`]
  ]);

  add("standardy", [
    ["Kiedy kontakt z psychologiem jest dobrowolny, a kiedy nie? (terapia a diagnoza; dorośli, dzieci, osadzeni)", `
- Dobrowolność ma stopnie: od **pełnej** (badanie z ciekawości, terapia z własnej inicjatywy) do **przymusu prawnego** (oskarżeni – KPK art. 74, osadzeni).
- Pomiędzy – **naciski formalne i psychologiczne**: rekrutacja, badania kierowców, dziecko przyprowadzone do poradni (decyduje opiekun), sprawy rozwodowe.
- Terapia jest zwykle dobrowolna; diagnoza częściej odbywa się na zlecenie innych (sąd, pracodawca, szkoła). Nawet przy badaniu przymusowym klient musi zaakceptować metody, a zgoda nie może być domniemana.`],
    ["Czy w trakcie diagnozy udzielamy pomocy psychologicznej? (standardy diagnozy, s. 262–263)", `
- **Nie** – ani w trakcie badania, ani po nim. Psycholog działa na rzecz dobra badanego, wykonując **maksymalnie rzetelnie** badanie w warunkach, w których klient w pełni wykorzystuje swoje możliwości.
- **Obiektywizm diagnostyczny ≠ bezduszne, aemocjonalne podejście** – łączymy obiektywizm z zaufaniem.
- **Wyjątek**: końcowa **informacja zwrotna** ma charakter oddziaływania psychologicznego i może być traktowana jako forma pomocy.`],
    ["Dlaczego psycholog nie może diagnozować osób, z którymi był w relacjach profesjonalnych lub prywatnych? Jakie są konsekwencje diagnozowania rodziny i znajomych?", `
- **Konflikt ról** – diagnoza byłaby nieobiektywna (psycholog ma dane spoza badania).
- Diagnoza bliskiej osoby **trwale zmienia relację**: zniekształca wzajemne oczekiwania, a relacja może być obarczona **silnym lękiem** osoby diagnozowanej.`],
    ["Jakie są różnice i podobieństwa między diagnozą a terapią? (tabela s. 266)", `
- **Zleceniodawca**: diagnosta – pracodawca, nauczyciel, lekarz, sąd lub sam klient; terapeuta – klient.
- **Poufność**: diagnosta – **ograniczona**; terapeuta – **całkowita**.
- **Postawa**: neutralna, obiektywna vs wspierająca, akceptująca. **Techniki**: obiektywne, testy vs terapeutyczne.
- **Hipotezy weryfikuje**: psycholog i dane obiektywne vs klient i proces terapii.
- **Antagonizm**: ocena często budzi protest vs relacja pomocy. **Cel**: ocena funkcjonowania vs pomoc. **Efekt**: decyzja właściwego organu vs dobrostan klienta.
- Podobieństwa: obie wymagają kompetencji, etyki, kontraktu i poszanowania praw klienta.`],
    ["Czy udział w badaniu jest dobrowolny? Jak badany przeżywa sytuację oceny? (s. 267)", `
- Dobrowolność bywa ograniczona (zlecenie, przymus prawny, naciski).
- Badanie wiąże się z **napięciem i lękiem przed oceną** (Rosenberg): czy sprostam zadaniom? czy skutki diagnozy będą korzystne? Badany zawsze chroni **poczucie własnej wartości**.
- Na zajęciach: doświadczenie robienia testów na samych sobie pokazuje, jak stresująca jest sytuacja bycia ocenianym.`]
  ]);

  add("kontrakt", [
    ["Jak udzielać informacji zwrotnej? (s. 281)", `
- Informacja zwrotna to **podstawowe prawo klienta**: jak najszybciej, klient poznaje ją **pierwszy**; jedyny wyjątek – sam nie chce.
- Psycholog **nie selekcjonuje**, co przekaże – pytanie brzmi **„jak?”, nie „co?”**.
- **6 zasad (dr Pracka)**: zrozumiały język, bez informacji **destrukcyjnych**, bez **wyników liczbowych**, bez **etykiet**, **kanapka** (pozytywne–negatywne–pozytywne), **odpowiadanie na pytania** klienta.`]
  ]);

  add("testy", [
    ["Czym są testy psychologiczne? (definicja s. 278)", `
- Testy psychologiczne to techniki **trafne, rzetelne, standaryzowane, obiektywne** i z **aktualną normalizacją**, **adaptowane do warunków polskich**.
- Pozostałe narzędzia (bez tych właściwości) to narzędzia jakościowe.`],
    ["Jakie są zasady dostępu do testów psychologicznych? (s. 311)", `
- Kategorie dostępu (Pracownia Testów PTP):
  - **C** – tylko **psycholodzy** (WAIS-R, WISC-R, MMPI-2, NEO-FFI, Rorschach, TAT),
  - **B1** – psycholodzy i inni profesjonaliści po szkoleniu z psychometrii z egzaminem,
  - **B2** – jak B1 + szkolenie z konkretnego testu,
  - **A** – psycholodzy i inni profesjonaliści pracujący z ludźmi.
- **Kodeks PTP, art. 12** – nie udostępnia się technik diagnostycznych osobom nieprzygotowanym; bezpieczne przechowywanie, prawa autorskie, zakaz kopiowania i „przygotowywania” do testów.`]
  ]);
})();
