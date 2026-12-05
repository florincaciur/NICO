# Plan de dezvoltare editorială pentru website-ul Nicoleta Amihăesi

5 decembrie 2026

## Obiectiv și întindere

Planul acoperă 100 de întrebări despre psihoterapie, repartizate în 10 teme și 30 de destinații editoriale. Sunt propuse **25 de articole sau ghiduri noi**, extinderea a **5 pagini existente** și o **pagină centrală nouă de întrebări**. Rezultă **26 de adrese noi** și, după implementarea integrală, **38 de pagini canonice**, pornind de la cele 12 existente.

Acest document stabilește conținutul viitor. În această etapă au fost realizate optimizarea interfeței și consecvența denumirii profesionale. Articolele din plan vor fi redactate și revizuite în etapele de mai jos.

## Cum au fost selectate întrebările

Selecția pornește de la întrebările de informare pentru pacienți din sursele NIMH, NHS și NICE, de la temele recurente din FAQ-urile cabinetelor în limba română și de la serviciile reale ale acestui cabinet. Întrebările despre prima ședință, cost, durată, confidențialitate și format online apar repetat în paginile FAQ consultate. Formularea listei și prioritizarea sunt editoriale. Nu există în acest plan volume de căutare măsurate sau o ordine statistică a celor mai populare 100 de interogări. [FAQ Ioana Tonceanu](https://www.ioanatonceanu.ro/intrebari-frecvente-psihoterapie/) · [FAQ Bianca Țigău](https://biancatigau.ro/intrebarifrecvente/) · [FAQ Cristian Manea](https://cristian-manea.ro/intrebari/)

Am consultat raportul Web din Search Console pentru 4 septembrie–3 decembrie 2026. Acesta afișează 66 de clicuri, 274 de afișări și 15 interogări vizibile. Interogarea cu cele mai multe afișări dintre cele vizibile privește prețul unei ședințe în Suceava, cu 14 afișări. Mai apar solicitări despre pregătirea specialistului, contact, psihoterapie în Suceava, terapia individuală și adolescenți. Aceste semnale susțin ordinea lotului 1 și completarea ghidului pentru părinți. Eșantionul site-ului este prea mic pentru a stabili frecvența națională a celor 100 de întrebări. [Raportul consultat în Search Console](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Apsihoterapeutnicoletaamihaesi.ro)

Prima etapă include exportul acestor date și comparația cu intervalul anterior. Se urmăresc impresiile, clicurile, paginile afișate și variantele aceleiași întrebări. Lista se ajustează după date, păstrând subiectele esențiale despre siguranță și acces. Datele de piață despre volume se adaugă numai dacă există o sursă verificabilă.

## Structura site-ului

- `/intrebari-psihoterapie.html` devine pagina centrală. Conține navigare către cele 10 teme și linkuri către răspunsurile detaliate din cele 30 de destinații. Fiecare întrebare are un singur loc principal de răspuns.
- `/articole.html` devine un index de articole, cu titluri, descrieri scurte și grupare pe teme. Conținutul amplu despre panică se mută în `/atac-de-panica.html`. Ancora `/articole.html#atac-panic` se păstrează cu un rezumat și un link.
- Paginile Servicii și cele 5 pagini existente din tabel se extind în loc să primească duplicate care urmăresc aceeași intenție.
- Homepage-ul include o singură intrare discretă către întrebări și articole, după apariția primului lot de conținut.
- Antetul poate folosi o singură intrare „Articole și întrebări”. Indexul articolelor și pagina centrală se leagă reciproc. Subsolul oferă acces direct la ambele.
- Fiecare articol trimite către pagina centrală, serviciul relevant și cel mult 2–3 lecturi care continuă subiectul. Linkurile pentru programare apar în contextul potrivit.

## Ordinea de implementare

| Etapă | Livrabile | Volum |
|---|---|---|
| Pregătire | Export Search Console, confirmarea priorităților cu cabinetul, model de articol și navigare pentru index | O etapă tehnică și editorială |
| Lotul 1 | Pagina centrală și P01–P09. Înțelegere, alegere, prima ședință, confidențialitate, cost și programare | 5 articole noi, 4 pagini extinse, pagina centrală |
| Lotul 2 | P10–P18. Anxietate, panică, depresie, somn, cuplu și familie | 9 articole noi |
| Lotul 3 | P19–P24. Adolescenți, copii, părinți, doliu, traumă și boală fizică | 5 articole noi, 1 pagină extinsă |
| Lotul 4 | P25–P30. Stimă de sine, limite, emoții, CBT și continuitatea îngrijirii | 6 articole noi |
| Verificare după publicare | Inspecție URL, sitemap, afișare, legături, interogări și comportamentul accesului la programare | Fiecare lot și evaluări la 28 și 90 de zile |

Se recomandă două articole revizuite clinic pe săptămână, cu loturi publicate pe măsură ce sunt gata. Cele 25 de articole noi înseamnă aproximativ 13 săptămâni de redactare la această capacitate, plus pregătirea și extinderea paginilor existente. Calendarul final se stabilește după disponibilitatea pentru revizie.

## Pagini și articole propuse

Titlul din tabel este titlul principal propus. Prefixul `P` servește coordonării implementării și rămâne în documentația proiectului.

| Cod | Titlu principal și adresă | Stare | Întrebări | Lot | Surse |
|---|---|---|---|---|---|
| P01 | **Ce este psihoterapia și când poate fi de ajutor?**<br>`/ce-este-psihoterapia.html` | Nou | 001, 002, 003, 004 | 1 | S1 |
| P02 | **Cum alegi un psihoterapeut și cum verifici atestarea?**<br>`/cum-alegi-psihoterapeutul.html` | Nou | 005, 006, 007 | 1 | S1, S2 |
| P03 | **Psihoterapie CBT în Suceava**<br>`/psihoterapie-cbt-suceava.html` | Extindere | 008, 009, 010 | 1 | S1, S3, C |
| P04 | **Prima ședință de psihoterapie — ce discutăm și cum te pregătești**<br>`/prima-sedinta-psihoterapie.html` | Nou | 011, 012, 013, 014 | 1 | S1, S3 |
| P05 | **Confidențialitatea în psihoterapie — ce clarifici cu terapeutul**<br>`/confidentialitate-psihoterapie.html` | Nou | 015, 016, 017 | 1 | S1, S2 |
| P06 | **Cât durează psihoterapia și cum urmărești progresul?**<br>`/durata-si-progres-psihoterapie.html` | Nou | 018, 019, 020 | 1 | S1, S3 |
| P07 | **Cât costă o ședință de psihoterapie?**<br>`/tarife.html` | Extindere | 021, 022, 023, 024 | 1 | C |
| P08 | **Programare la psihoterapie**<br>`/contact.html` | Extindere | 025, 026, 027 | 1 | C |
| P09 | **Psihoterapie individuală online**<br>`/psihoterapie-online.html` | Extindere | 028, 029, 030 | 1 | S1, S3, C |
| P10 | **Anxietatea — când să ceri ajutor și ce poți discuta în psihoterapie**<br>`/anxietate-si-psihoterapie.html` | Nou | 031, 032, 033, 034 | 2 | S4, S3 |
| P11 | **Atacul de panică — simptome, evaluare și sprijin**<br>`/atac-de-panica.html` | Nou | 035, 036, 037 | 2 | S4 |
| P12 | **Anxietatea socială — frica de evaluare și evitarea**<br>`/anxietate-sociala.html` | Nou | 038, 039, 040 | 2 | S3, S4 |
| P13 | **Depresia — semne, evaluare și opțiuni de sprijin**<br>`/depresie-si-psihoterapie.html` | Nou | 041, 042, 043, 044 | 2 | S5 |
| P14 | **Stresul și epuizarea — când ai nevoie de sprijin**<br>`/stres-si-epuizare.html` | Nou | 045, 046, 047 | 2 | S6 |
| P15 | **Somnul și dificultățile emoționale — ce merită evaluat**<br>`/somn-si-psihoterapie.html` | Nou | 048, 049, 050 | 2 | S7 |
| P16 | **Psihoterapia de cuplu — cum începe și ce se poate discuta**<br>`/psihoterapie-de-cuplu.html` | Nou | 051, 052, 053, 054 | 2 | S8, C |
| P17 | **Comunicarea în cuplu — conflicte care se repetă**<br>`/comunicare-in-cuplu.html` | Nou | 055, 056, 057 | 2 | S8 |
| P18 | **Psihoterapia de familie — participare și obiective**<br>`/psihoterapie-de-familie.html` | Nou | 058, 059, 060 | 2 | S8, S9, C |
| P19 | **Psihoterapie pentru adolescenți în Suceava**<br>`/psihoterapie-adolescenti-suceava.html` | Extindere | 061, 062, 063, 064 | 3 | S9, C |
| P20 | **Psihoterapia pentru copii — prima discuție cu părintele**<br>`/terapie-pentru-copii.html` | Nou | 065, 066, 067 | 3 | S9, C |
| P21 | **Cum colaborează părintele cu psihoterapeutul copilului**<br>`/colaborarea-parinte-psihoterapeut.html` | Nou | 068, 069, 070 | 3 | S9 |
| P22 | **Doliul și pierderea — când poate ajuta sprijinul terapeutic**<br>`/doliu-si-pierdere.html` | Nou | 071, 072, 073, 074 | 3 | S10 |
| P23 | **După o experiență traumatică — evaluare și sprijin**<br>`/trauma-si-psihoterapie.html` | Nou | 075, 076, 077 | 3 | S11 |
| P24 | **Sprijin emoțional când trăiești cu o boală fizică**<br>`/sprijin-in-boala-fizica.html` | Nou | 078, 079, 080 | 3 | S1, S6, C |
| P25 | **Stima de sine — autocritică și încredere în propriile decizii**<br>`/stima-de-sine.html` | Nou | 081, 082, 083, 084 | 4 | S12 |
| P26 | **Limitele personale — cum le recunoști și le exprimi**<br>`/limite-personale.html` | Nou | 085, 086, 087 | 4 | S8, S12 |
| P27 | **Reglarea emoțiilor — furie, rușine și reacții intense**<br>`/reglarea-emotiilor.html` | Nou | 088, 089, 090 | 4 | S3, S6, S13 |
| P28 | **Cum funcționează psihoterapia cognitiv-comportamentală**<br>`/cbt-cum-functioneaza.html` | Nou | 091, 092, 093, 094 | 4 | S3 |
| P29 | **Ce poți discuta când progresul în terapie întârzie**<br>`/terapie-cand-progresul-intarzie.html` | Nou | 095, 096, 097 | 4 | S1, S3 |
| P30 | **Psihoterapia și tratamentul psihiatric — colaborare și siguranță**<br>`/psihoterapie-si-tratament-psihiatric.html` | Nou | 098, 099, 100 | 4 | S1, S5 |

## Cele 100 de întrebări și indicațiile pentru răspuns

Fiecare rând devine o secțiune cu titlu formulat ca întrebare. Indicația de redactare descrie ce trebuie acoperit. La redactare se verifică datele și sursele aplicabile cazului.

### Înțelegerea psihoterapiei și alegerea specialistului

**P01 · Ce este psihoterapia și când poate fi de ajutor?**

Destinația este `/ce-este-psihoterapia.html`. Explică procesul și rolurile profesionale, apoi orientează cititorul către alegerea unei ședințe.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 001 | Ce este psihoterapia? | Definiție scurtă, colaborarea cu terapeutul și obiectivele posibile. |
| 002 | Care este diferența dintre psihoterapeut și psihiatru? | Formare, tipul intervenției, rolul medicului în prescrierea tratamentului. |
| 003 | Cum îmi dau seama că ar fi util să merg la psihoterapie? | Impact asupra vieții cotidiene și situații în care se solicită ajutor. |
| 004 | Pot merge la psihoterapie dacă nu am un diagnostic? | Solicitări legate de adaptare, relații sau înțelegerea propriilor reacții. |

La final se leagă în context paginile `despre.html`, `servicii.html`, `cum-alegi-psihoterapeutul.html`. Surse de verificat S1.

**P02 · Cum alegi un psihoterapeut și cum verifici atestarea?**

Destinația este `/cum-alegi-psihoterapeutul.html`. Oferă pași concreți de verificare și întrebări pentru prima discuție.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 005 | Cum aleg un psihoterapeut potrivit pentru mine? | Competență relevantă, mod de lucru și potrivirea colaborării. |
| 006 | Cum verific atestarea unui psihoterapeut în România? | Registrul profesional, nume, specialitate și treapta de practică. |
| 007 | Ce înseamnă psihoterapeut practicant în supervizare? | Explicație a statutului publicat și a modului în care se pot cere lămuriri. |

La final se leagă în context paginile `despre.html`, `referinte.html#atestare`, `contact.html`. Surse de verificat S1, S2.

**P03 · Psihoterapie CBT în Suceava**

Destinația este `/psihoterapie-cbt-suceava.html`. Extinde ghidul local existent cu informații despre acces și pregătire, menținând adresa actuală.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 008 | Cum ajung la cabinetul de psihoterapie din Suceava? | Adresa aprobată și solicitarea instrucțiunilor precise după confirmare. |
| 009 | Cum aleg între ședința la cabinet și cea online? | Intimitate, acces, confort și adecvarea stabilită cu terapeutul. |
| 010 | Ce întrebări pot pune înainte să încep psihoterapia? | Obiective, abordare, costuri, frecvență, limite și comunicare. |

La final se leagă în context paginile `contact.html?format=cabinet#programare`, `tarife.html`, `despre.html`. Surse de verificat S1, S3, C.

### Prima ședință, confidențialitate și progres

**P04 · Prima ședință de psihoterapie — ce discutăm și cum te pregătești**

Destinația este `/prima-sedinta-psihoterapie.html`. Răspunde temerilor dinaintea întâlnirii. Ghidul local rămâne destinația pentru accesul în Suceava.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 011 | Ce se întâmplă la prima ședință de psihoterapie? | Cunoaștere, motivul solicitării și discutarea cadrului de lucru. |
| 012 | Ce pot spune dacă nu știu de unde să încep? | Modalități simple de a descrie ce te preocupă, fără un discurs pregătit. |
| 013 | Trebuie să povestesc totul de la prima întâlnire? | Ritm și acord pentru discutarea experiențelor dificile. |
| 014 | Este în regulă să plâng sau să tac în timpul ședinței? | Cum pot fi discutate emoțiile și momentele de tăcere. |

La final se leagă în context paginile `psihoterapie-cbt-suceava.html`, `confidentialitate-psihoterapie.html`, `contact.html`. Surse de verificat S1, S3.

**P05 · Confidențialitatea în psihoterapie — ce clarifici cu terapeutul**

Destinația este `/confidentialitate-psihoterapie.html`. Explică relația terapeutică și limitele deontologice. Politica website-ului rămâne la URL-ul juridic existent.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 015 | Ce înseamnă confidențialitatea în psihoterapie? | Secret profesional și explicații oferite înainte de colaborare. |
| 016 | În ce situații există limite ale confidențialității? | Întrebări despre obligațiile legale și siguranță, verificate în sursa românească actuală. |
| 017 | Află familia sau angajatorul că merg la psihoterapie? | Acord, comunicarea cu terți și evitarea unei promisiuni absolute. |

La final se leagă în context paginile `confidentialitate.html`, `termeni.html`, `despre.html`. Surse de verificat S1, S2.

**P06 · Cât durează psihoterapia și cum urmărești progresul?**

Destinația este `/durata-si-progres-psihoterapie.html`. Explică evaluarea progresului fără a promite un număr de ședințe.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 018 | De câte ședințe de psihoterapie am nevoie? | Obiective, reevaluare și variația duratei procesului. |
| 019 | Cât de des se fac ședințele de psihoterapie? | Frecvență discutată individual și revizuită pe parcurs. |
| 020 | Cum îmi dau seama că psihoterapia mă ajută? | Schimbări observabile în funcționare și obiective urmărite împreună. |

La final se leagă în context paginile `terapie-cand-progresul-intarzie.html`, `terapie-cand-progresul-intarzie.html`, `tarife.html`. Surse de verificat S1, S3.

### Tarife, programări și ședințe online

**P07 · Cât costă o ședință de psihoterapie?**

Destinația este `/tarife.html`. Completează pagina comercială existentă cu răspunsuri despre tarif și durată.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 021 | Cât costă o ședință de psihoterapie la acest cabinet? | Tarif de bază 250 lei, cu variație după solicitare și nevoi. |
| 022 | Cât durează o ședință? | 50 de minute pentru CBT individual, consiliere și reintegrare, celelalte formate se confirmă. |
| 023 | De ce poate varia costul unei ședințe? | Explică strict condiția aprobată și confirmarea costului înainte de întâlnire. |
| 024 | Cum îmi planific bugetul pentru psihoterapie? | Discutarea frecvenței și a costului total estimat, fără pachete sau reduceri presupuse. |

La final se leagă în context paginile `contact.html#programare`, `termeni.html`, `servicii.html`. Surse de verificat C.

**P08 · Programare la psihoterapie**

Destinația este `/contact.html`. Adaugă răspunsuri operative lângă formular, fără o pagină concurentă de programări.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 025 | Cum solicit o programare la psihoterapie? | Telefon sau propunere prin WhatsApp ori e-mail din aplicația proprie. |
| 026 | Când este confirmată ora propusă prin formular? | După confirmarea directă a psihoterapeutului. |
| 027 | Cum anulez sau reprogramez o ședință? | Contactarea psihoterapeutului cu minimum 24 de ore înainte, noua oră confirmată direct. |

La final se leagă în context paginile `tarife.html`, `termeni.html`, `confidentialitate.html`. Surse de verificat C.

**P09 · Psihoterapie individuală online**

Destinația este `/psihoterapie-online.html`. Extinde ghidul existent despre conectare, intimitate și pregătire.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 028 | Cum se desfășoară o ședință de psihoterapie online? | Confirmarea formatului, accesului și desfășurării întâlnirii. |
| 029 | De ce am nevoie pentru o ședință online? | Spațiu privat, conexiune, dispozitiv și căști când sunt utile. |
| 030 | Ce fac dacă se întrerupe conexiunea în timpul ședinței? | Stabilirea anticipată cu terapeutul a modului de reluare a contactului. |

La final se leagă în context paginile `contact.html?format=online#programare`, `tarife.html`, `prima-sedinta-psihoterapie.html`. Surse de verificat S1, S3, C.

### Anxietate, panică și situații sociale

**P10 · Anxietatea — când să ceri ajutor și ce poți discuta în psihoterapie**

Destinația este `/anxietate-si-psihoterapie.html`. Răspunde intenției generale despre anxietate și orientează către evaluare.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 031 | Ce este anxietatea și când devine o problemă? | Diferența între reacția obișnuită și dificultățile persistente. |
| 032 | Cum se poate manifesta anxietatea în corp? | Exemple de manifestări și evaluarea medicală când este necesară. |
| 033 | Poate psihoterapia să ajute în anxietate? | Opțiuni bazate pe dovezi și adaptarea la situația persoanei. |
| 034 | De ce revin mereu la aceleași griji? | Îngrijorarea repetitivă și comportamentele care o pot întreține. |

La final se leagă în context paginile `atac-de-panica.html`, `anxietate-sociala.html`, `servicii.html#psihoterapie`. Surse de verificat S4, S3.

**P11 · Atacul de panică — simptome, evaluare și sprijin**

Destinația este `/atac-de-panica.html`. Transformă articolul existent din articole.html#atac-panic într-un articol cu URL propriu și trimitere din ancora păstrată.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 035 | Cum recunosc un atac de panică? | Manifestări posibile și motivul pentru care simptomele noi se evaluează medical. |
| 036 | Ce pot face în timpul unui atac de panică? | Repere generale de siguranță și situațiile care cer ajutor imediat. |
| 037 | De ce ajung să mă tem de următorul atac de panică? | Teama anticipatorie, evitarea și discuția terapeutică despre acestea. |

La final se leagă în context paginile `anxietate-si-psihoterapie.html`, `contact.html`, `servicii.html#psihoterapie`. Surse de verificat S4.

**P12 · Anxietatea socială — frica de evaluare și evitarea**

Destinația este `/anxietate-sociala.html`. Oferă un articol distinct pentru teama de situații sociale.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 038 | Care este diferența dintre timiditate și anxietatea socială? | Context, intensitate și impact asupra vieții. |
| 039 | De ce evit întâlnirile, prezentările sau conversațiile? | Rolul fricii de evaluare și al evitării. |
| 040 | Cum se lucrează în terapie cu frica de a fi judecat? | Obiective graduale discutate cu terapeutul, fără exerciții prescrise universal. |

La final se leagă în context paginile `anxietate-si-psihoterapie.html`, `stima-de-sine.html`, `psihoterapie-cbt-suceava.html`. Surse de verificat S3, S4.

### Depresie, stres și somn

**P13 · Depresia — semne, evaluare și opțiuni de sprijin**

Destinația este `/depresie-si-psihoterapie.html`. Prezintă informații de orientare și colaborarea cu medicul când este indicată.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 041 | Care este diferența dintre tristețe și depresie? | Persistență, alte manifestări și afectarea funcționării. |
| 042 | Pot avea depresie chiar dacă încă merg la serviciu? | Funcționare aparent păstrată și evaluarea suferinței. |
| 043 | Cum poate ajuta psihoterapia în depresie? | Opțiuni discutate individual și urmărirea răspunsului. |
| 044 | Cum pot sprijini o persoană apropiată cu depresie? | Ascultare, încurajarea accesului la ajutor și limitele rolului apropiatului. |

La final se leagă în context paginile `psihoterapie-si-tratament-psihiatric.html`, `stres-si-epuizare.html`, `psihoterapie-si-tratament-psihiatric.html`. Surse de verificat S5.

**P14 · Stresul și epuizarea — când ai nevoie de sprijin**

Destinația este `/stres-si-epuizare.html`. Abordează contextul muncii și limitele personale fără diagnostic online.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 045 | Cum deosebesc stresul de epuizarea prelungită? | Durată, context și efecte asupra vieții. |
| 046 | Ce pot discuta în terapie despre stresul de la serviciu? | Solicitări, resurse, relații de muncă și obiective realiste. |
| 047 | Cum îmi dau seama că am nevoie de pauză și de ajutor? | Semne de afectare a funcționării și evaluare adecvată. |

La final se leagă în context paginile `depresie-si-psihoterapie.html`, `limite-personale.html`, `somn-si-psihoterapie.html`. Surse de verificat S6.

**P15 · Somnul și dificultățile emoționale — ce merită evaluat**

Destinația este `/somn-si-psihoterapie.html`. Leagă problemele de somn de evaluarea medicală și intervențiile potrivite.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 048 | Poate stresul sau anxietatea să îmi afecteze somnul? | Relația dintre preocupări și somn, cu variație individuală. |
| 049 | Când ar trebui să discut cu un medic despre insomnie? | Persistență, impact și posibile cauze medicale. |
| 050 | Ce înseamnă CBT pentru insomnie? | Prezentarea unei intervenții specifice, cu disponibilitatea la cabinet confirmată separat. |

La final se leagă în context paginile `stres-si-epuizare.html`, `anxietate-si-psihoterapie.html`, `contact.html`. Surse de verificat S7.

### Cuplu, familie și comunicare

**P16 · Psihoterapia de cuplu — cum începe și ce se poate discuta**

Destinația este `/psihoterapie-de-cuplu.html`. Detaliază serviciul de cuplu deja confirmat și condițiile primei discuții.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 051 | Când merită să apelăm la psihoterapie de cuplu? | Dificultăți relaționale și obiective comune de explorat. |
| 052 | Trebuie să participăm amândoi la prima ședință? | Participarea se stabilește înainte cu terapeutul. |
| 053 | Ce pot face dacă partenerul nu vrea să vină la terapie? | Discuție despre opțiuni și despre o solicitare individuală. |
| 054 | Garantează terapia de cuplu păstrarea relației? | Obiective negociate și evitarea promisiunilor privind rezultatul. |

La final se leagă în context paginile `servicii.html#cuplu`, `comunicare-in-cuplu.html`, `contact.html`. Surse de verificat S8, C.

**P17 · Comunicarea în cuplu — conflicte care se repetă**

Destinația este `/comunicare-in-cuplu.html`. Articol educativ despre tipare de comunicare și despre momentul solicitării ajutorului.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 055 | De ce ajungem mereu la aceeași ceartă? | Tipare de interacțiune și context. |
| 056 | Cum vorbesc despre nevoile mele fără să escaladez conflictul? | Repere de comunicare prezentate ca exemple generale. |
| 057 | Cum stabilim limite sănătoase în relație? | Negociere, acord și luarea în serios a siguranței. |

La final se leagă în context paginile `psihoterapie-de-cuplu.html`, `limite-personale.html`, `psihoterapie-de-familie.html`. Surse de verificat S8.

**P18 · Psihoterapia de familie — participare și obiective**

Destinația este `/psihoterapie-de-familie.html`. Explică serviciul de familie fără a transforma orice conflict în diagnostic.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 058 | În ce situații poate fi utilă psihoterapia de familie? | Schimbări, conflicte și colaborare în jurul nevoilor unui membru. |
| 059 | Cine participă la ședințele de familie? | Componența se stabilește în funcție de solicitare. |
| 060 | Cum discutăm cu familia despre începerea terapiei? | Invitație la conversație și obiective explicate accesibil. |

La final se leagă în context paginile `servicii.html#familie`, `psihoterapie-adolescenti-suceava.html`, `contact.html`. Surse de verificat S8, S9, C.

### Copii, adolescenți și părinți

**P19 · Psihoterapie pentru adolescenți în Suceava**

Destinația este `/psihoterapie-adolescenti-suceava.html`. Extinde ghidul pentru părinți deja indexabil și păstrează confirmarea individuală a cazurilor.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 061 | Cum îmi dau seama că adolescentul ar putea avea nevoie de sprijin? | Schimbări persistente și impact asupra vieții, fără etichetare. |
| 062 | Cum propun unui adolescent să discutăm cu un psihoterapeut? | Invitație respectuoasă și ascultarea perspectivei sale. |
| 063 | Ce vârste și ce cazuri sunt preluate la cabinet? | Confirmare individuală cu terapeutul, fără prag sau listă de cazuri inventate. |
| 064 | Ce află părintele din ședințele adolescentului? | Clarificarea cadrului de confidențialitate și comunicare de la început. |

La final se leagă în context paginile `contact.html`, `terapie-pentru-copii.html`, `articole.html#dbt-adolescenti`. Surse de verificat S9, C.

**P20 · Psihoterapia pentru copii — prima discuție cu părintele**

Destinația este `/terapie-pentru-copii.html`. Prezintă solicitarea pentru copii și colaborarea cu familia.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 065 | Cum se adaptează psihoterapia pentru un copil? | Vârstă, dezvoltare și comunicare adecvată copilului. |
| 066 | Trebuie să fie prezent părintele la ședința copilului? | Participarea se stabilește cu terapeutul. |
| 067 | Se poate desfășura online psihoterapia unui copil? | Adecvare stabilită individual, cu implicarea adultului când este necesară. |

La final se leagă în context paginile `servicii.html#psihoterapie`, `colaborarea-parinte-psihoterapeut.html`, `contact.html`. Surse de verificat S9, C.

**P21 · Cum colaborează părintele cu psihoterapeutul copilului**

Destinația este `/colaborarea-parinte-psihoterapeut.html`. Clarifică rolul familiei și pregătirea informațiilor relevante.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 068 | Ce informații să pregătesc înaintea primei discuții despre copil? | Motivul solicitării și observații concrete, documentele se discută prin canale adecvate. |
| 069 | Cum pot susține copilul între ședințe? | Repere agreate cu terapeutul și observarea schimbărilor. |
| 070 | Cum procedăm dacă există dificultăți și la școală? | Clarificarea colaborării cu școala, acordului și rolurilor profesionale. |

La final se leagă în context paginile `terapie-pentru-copii.html`, `psihoterapie-de-familie.html`, `confidentialitate-psihoterapie.html`. Surse de verificat S9.

### Doliu, traumă și sănătate fizică

**P22 · Doliul și pierderea — când poate ajuta sprijinul terapeutic**

Destinația este `/doliu-si-pierdere.html`. Explică diversitatea reacțiilor la pierdere și accesul la sprijin.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 071 | Este normal să trăiesc doliul diferit de cei din jur? | Variația reacțiilor și a contextelor personale. |
| 072 | Când poate fi utilă psihoterapia după pierderea cuiva? | Impact asupra vieții și alegerea de a solicita sprijin. |
| 073 | Cum vorbesc cu un copil despre moarte sau pierdere? | Limbaj adecvat vârstei și discuție cu specialistul când este necesar. |
| 074 | De ce pot reveni emoțiile puternice la mult timp după pierdere? | Reactivarea emoțiilor în contexte semnificative, fără termene universale. |

La final se leagă în context paginile `depresie-si-psihoterapie.html`, `sprijin-in-boala-fizica.html`, `contact.html`. Surse de verificat S10.

**P23 · După o experiență traumatică — evaluare și sprijin**

Destinația este `/trauma-si-psihoterapie.html`. Oferă orientare despre reacțiile la traumă și alegerea ajutorului potrivit.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 075 | Ce reacții pot apărea după un eveniment traumatic? | Exemple și importanța evaluării individuale. |
| 076 | Trebuie să povestesc în detaliu trauma pentru a primi ajutor? | Ritm, siguranță și alegerea intervenției. |
| 077 | Când ar trebui să cer evaluare pentru stres posttraumatic? | Persistența manifestărilor și afectarea funcționării. |

La final se leagă în context paginile `psihoterapie-si-tratament-psihiatric.html`, `prima-sedinta-psihoterapie.html`, `servicii.html`. Surse de verificat S11.

**P24 · Sprijin emoțional când trăiești cu o boală fizică**

Destinația este `/sprijin-in-boala-fizica.html`. Dezvoltă tema deja inclusă în consilierea generală și trimite către același serviciu.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 078 | Cum poate ajuta consilierea când primesc un diagnostic medical? | Adaptare și sprijin emoțional în contextul îngrijirii medicale. |
| 079 | Pot discuta în terapie despre frica de boală sau de investigații? | Preocupări, impact și colaborarea cu medicul. |
| 080 | Cum pot primi sprijin și aparținătorii unei persoane bolnave? | Nevoile emoționale ale familiei și solicitarea unei întâlniri. |

La final se leagă în context paginile `servicii.html#consiliere`, `tarife.html`, `contact.html`. Surse de verificat S1, S6, C.

### Stimă de sine, limite și emoții

**P25 · Stima de sine — autocritică și încredere în propriile decizii**

Destinația este `/stima-de-sine.html`. Abordează o preocupare cotidiană fără promisiuni de transformare rapidă.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 081 | Ce este stima de sine? | Definiție accesibilă și variația în contexte diferite. |
| 082 | De ce mă critic atât de des? | Tipare de autocritică și situațiile în care apar. |
| 083 | Cum poate ajuta psihoterapia când simt că nu sunt suficient de bun? | Explorarea convingerilor și a comportamentelor asociate. |
| 084 | Cum lucrez cu perfecționismul fără să renunț la obiective? | Costuri, flexibilitate și obiective discutate în terapie. |

La final se leagă în context paginile `limite-personale.html`, `anxietate-sociala.html`, `psihoterapie-cbt-suceava.html`. Surse de verificat S12.

**P26 · Limitele personale — cum le recunoști și le exprimi**

Destinația este `/limite-personale.html`. Articol practic despre alegeri și relații, cu exemple contextualizate.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 085 | De ce îmi este greu să spun nu? | Context relațional, teamă de reacții și așteptări. |
| 086 | Cum discut despre o limită fără să mă simt vinovat? | Exemple de formulare și explorarea vinovăției. |
| 087 | Cum îmi dau seama că o relație îmi afectează echilibrul? | Observarea efectelor și discutarea siguranței când este cazul. |

La final se leagă în context paginile `comunicare-in-cuplu.html`, `stima-de-sine.html`, `stres-si-epuizare.html`. Surse de verificat S8, S12.

**P27 · Reglarea emoțiilor — furie, rușine și reacții intense**

Destinația este `/reglarea-emotiilor.html`. Explică rolul emoțiilor și diferența dintre emoție și acțiune.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 088 | De ce simt uneori emoțiile foarte intens? | Factori de context și particularități individuale. |
| 089 | Cum pot discuta în terapie despre furie sau rușine? | Observarea situațiilor și a reacțiilor, fără judecată. |
| 090 | Ce pot face când reacționez impulsiv și apoi regret? | Siguranță, analiza tiparului și sprijin adecvat. |

La final se leagă în context paginile `articole.html#dbt-adolescenti`, `limite-personale.html`, `psihoterapie-si-tratament-psihiatric.html`. Surse de verificat S3, S6, S13.

### Metode, blocaje și continuitatea îngrijirii

**P28 · Cum funcționează psihoterapia cognitiv-comportamentală**

Destinația este `/cbt-cum-functioneaza.html`. Explică metoda la nivel general. Ghidul CBT în Suceava acoperă alegerea și accesul local.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 091 | Ce legătură urmărește CBT între gânduri, emoții și comportamente? | Modelul de bază cu un exemplu general. |
| 092 | Primesc exerciții între ședințele CBT? | Scop, adaptare și discutarea dificultăților de aplicare. |
| 093 | CBT înseamnă să gândesc pozitiv tot timpul? | Explicarea examinării realiste a interpretărilor. |
| 094 | Ce este DBT și cum diferă de CBT? | Răspuns comparativ scurt, cu trimitere la articolul educativ dedicat DBT. |

La final se leagă în context paginile `psihoterapie-cbt-suceava.html`, `durata-si-progres-psihoterapie.html`, `despre.html`. Surse de verificat S3.

**P29 · Ce poți discuta când progresul în terapie întârzie**

Destinația este `/terapie-cand-progresul-intarzie.html`. Ajută cititorul să vorbească despre dificultățile colaborării și despre opțiuni.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 095 | De ce mă pot simți mai tulburat după o ședință? | Disconfortul se discută, deteriorarea stării se reevaluează. |
| 096 | Ce fac dacă nu simt că progresez în terapie? | Revizuirea obiectivelor, feedback și alternative. |
| 097 | Cum decid să schimb psihoterapeutul sau să închei colaborarea? | Nevoi, progres, discuția de încheiere și continuitatea îngrijirii. |

La final se leagă în context paginile `durata-si-progres-psihoterapie.html`, `cum-alegi-psihoterapeutul.html`, `terapie-cand-progresul-intarzie.html`. Surse de verificat S1, S3.

**P30 · Psihoterapia și tratamentul psihiatric — colaborare și siguranță**

Destinația este `/psihoterapie-si-tratament-psihiatric.html`. Explică îngrijirea coordonată și trimite către informația de siguranță.

| Nr. | Întrebare | Ce trebuie să acopere răspunsul |
|---|---|---|
| 098 | Pot urma psihoterapie în timp ce iau tratament psihiatric? | Coordonarea cu medicul și acordul pentru comunicare. |
| 099 | Poate psihoterapeutul să îmi schimbe medicația? | Tratamentul medicamentos se discută cu medicul prescriptor. |
| 100 | Când cer ajutor imediat și când fac o programare la psihoterapie? | Pericol imediat, servicii de urgență și limitele unui formular de programare. |

La final se leagă în context paginile `depresie-si-psihoterapie.html`, `psihoterapie-si-tratament-psihiatric.html`, `terapie-cand-progresul-intarzie.html`. Surse de verificat S1, S5.

## Modelul fiecărui articol

1. Un titlu principal clar, o introducere cu răspunsul esențial și o descriere scurtă pentru rezultatele căutării.
2. Numele autorului real, statutul profesional actual și data ultimei revizuiri efective. Revizorul este afișat numai dacă a verificat materialul.
3. Cuprins cu ancore pentru articolele lungi. Secțiunile răspund întrebărilor atribuite în acest plan.
4. Sub fiecare întrebare, răspunsul direct ocupă întâi 2–4 propoziții, apoi urmează explicațiile și un exemplu general când clarifică ideea.
5. O secțiune despre momentul solicitării sprijinului și despre evaluarea medicală când subiectul o cere.
6. Surse primare apropiate de afirmațiile susținute și o bibliografie scurtă.
7. Un pas practic potrivit intenției. Articolele despre siguranță indică accesul adecvat la ajutor.
8. Două sau trei lecturi conexe și un link către pagina centrală de întrebări.

Lungimea urmează nevoia de răspuns. Pentru planificare, un ghid amplu poate avea 900–1.400 de cuvinte, iar un articol punctual 650–1.000. Pragul nu reprezintă un criteriu de clasare în Google. Un răspuns suficient de scurt se integrează în pagina existentă potrivită. [Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## Reguli editoriale și profesionale

- Identitatea publică folosește „Nicoleta Amihăesi, psihoterapeut cognitiv-comportamental, practicant în supervizare”. Denumirea juridică înregistrată a cabinetului și titlurile instituțiilor se transcriu exact.
- Informațiile despre evaluare și consiliere păstrează denumirile serviciilor reale. Articolele educative nu creează implicit o ofertă pentru intervenții specializate.
- Articolul despre DBT rămâne educativ. Pentru CBT-I, traumă sau alte intervenții specifice se confirmă competența și disponibilitatea înainte de a adăuga o invitație la acel tratament.
- 250 lei este tariful de bază, cu variația aprobată. 50 de minute este durata pentru ședințele confirmate. Pentru alte servicii se confirmă costul și durata.
- Preluarea cazurilor pentru minori și formatul întâlnirilor se confirmă individual.
- Anularea și reprogramarea se solicită prin contactarea psihoterapeutului cu minimum 24 de ore înainte.
- Exemplele se redactează ca situații generale. Cazurile reale și testimonialele necesită date și acorduri corespunzătoare înainte de includere.
- Se evită diagnosticul prin articol, promisiunile de vindecare, termenele universale, titlurile alarmiste și recomandările de schimbare a medicației.
- Textele despre confidențialitate se verifică în cadrul românesc actual înainte de publicare. Materialele internaționale sunt surse clinice, iar regulile de acces, vârstă sau finanțare din alte țări nu se transferă cabinetului din Suceava.

## SEO, răspunsuri directe și acces pentru asistenți AI

Fiecare destinație primește titlu și descriere unice, adresă canonică proprie, răspuns în HTML, ierarhie de titluri și legături interne descriptive. Paginile noi intră în sitemap după publicare, cu data modificării reale. Indexul articolelor și pagina centrală fac toate paginile ușor de găsit.

Datele structurate se aleg după conținutul efectiv. Articolele folosesc `Article` și `BreadcrumbList`, iar profilul autorului rămâne legat de identitatea existentă. `FAQPage` poate descrie întrebările și răspunsurile vizibile în Schema.org. Google a retras afișarea rezultatelor speciale FAQ în mai 2026. Planul urmărește accesul la răspunsurile din pagină și descoperirea articolelor. [Google Search Central — retragerea afișării FAQ](https://developers.google.com/search/updates#may-2026)

Fișierele `llms.txt` și `llms-full.txt` rămân rezumate coerente ale serviciilor și resurselor publicate. Aceste fișiere pot fi folosite de servicii care le consultă. Pentru Google Search, documentația precizează că ele nu influențează vizibilitatea sau clasarea. Conținutul factual, sursele, accesul crawlerelor și legăturile dintre pagini primesc prioritate. Google folosește cerințele generale de căutare și pentru funcțiile generative. [Google Search Central — funcții generative](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

Pentru vizibilitatea locală, paginile comerciale și ghidurile despre cabinet folosesc firesc Suceava, adresa aprobată și telefonul. Articolele generale răspund subiectului lor. Duplicarea aceluiași text pentru alte localități ar dilua utilitatea fiecărei pagini.

## Cerințe vizuale pentru paginile noi

| Conținut | Desktop | Mobil |
|---|---|---|
| Container exterior | Maximum 1.180 px pentru indexuri, liste și comparații | Margini laterale de minimum 14–20 px |
| Text de articol | Aproximativ 65–75 de caractere pe rând | O coloană, corp de minimum 16 px |
| Ghid cu informații secundare | Text până la 72ch și coloană secundară de 280–320 px | Informațiile secundare urmează textul |
| Spațiu între secțiuni | 36–64 px în funcție de conținut | 28–36 px |
| Titluri secundare | Dimensiune după lățimea coloanei, de regulă 30–46 px | 28–34 px pentru titlurile de secțiune |
| Cuprins | Înaintea textului lung, cu ancore vizibile | Listă accesibilă și cu JavaScript dezactivat |
| Linkuri și controale | Focus vizibil, etichete clare | Ținte de atingere generoase și fără dependență de hover |
| Imagistică | Fotografie relevantă sau figură explicativă când ajută înțelegerea | Variante dimensionate pentru ecran |

Se folosesc suprafețe calme, delimitări simple și o singură familie de componente pentru lectură. Etichetele decorative, ilustrațiile fără rol informativ, umbrele repetate și blocurile cu aceeași invitație la programare se elimină din modelul de articol.

## Verificarea fiecărui lot

- Revizia clinică verifică exactitatea, sursele și limitele fiecărui răspuns.
- Auditul tehnic verifică HTML, resurse, legături, ancore, canonical, metadate, date structurate și XML-ul sitemapului.
- Browserul verifică toate paginile noi la 320, 390, 768, 1024, 1440 și 1920 px, apoi navigarea din tastatură, meniul în landscape și afișarea fără JavaScript.
- Pe domeniul public se verifică răspunsul 200, conținutul publicat și accesul la fiecare articol din index.
- Search Console verifică individual adresele noi și starea sitemapului. Se consemnează separat descoperirea, solicitarea de indexare și indexarea efectivă.
- La 28 și 90 de zile se compară impresiile și clicurile pe grupuri de întrebări, paginile care răspund și accesul către programare. Articolele se ajustează în funcție de interogări și de nevoile de informare observate.

## Surse pentru redactare

Sursele au fost identificate sau consultate la 5 decembrie 2026. La redactarea fiecărui articol se citește secțiunea relevantă și se verifică versiunea curentă.

- **S1** — Proces, alegerea terapeutului, obiective și îngrijire coordonată. [NIMH — Psychotherapies](https://www.nimh.nih.gov/health/topics/psychotherapies)
- **S2** — Verificarea numelui, codului și specialității. Pentru cadrul deontologic se consultă documentele în vigoare la redactare. [Colegiul Psihologilor din România — registre](https://www.copsi.ro/index.php/registre)
- **S3** — Prezentarea CBT și desfășurarea intervenției. [NHS — Cognitive behavioural therapy](https://www.nhs.uk/tests-and-treatments/cognitive-behavioural-therapy-cbt/)
- **S4** — Orientare clinică pentru anxietate și panică. [NICE CG113 — anxietate și panică la adulți](https://www.nice.org.uk/guidance/cg113/chapter/recommendations)
- **S5** — Evaluare, opțiuni și urmărirea răspunsului. [NICE NG222 — depresie la adulți](https://www.nice.org.uk/guidance/ng222/chapter/recommendations)
- **S6** — Stres, manifestări și acces la sprijin. [NHS — Stress](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/)
- **S7** — Somn, evaluare medicală și intervenții specifice. [NHS — Insomnia](https://www.nhs.uk/conditions/insomnia/)
- **S8** — Comunicare și relații. Descrierea serviciilor cabinetului folosește confirmările titularului. [NHS — Maintaining healthy relationships](https://www.nhs.uk/every-mind-matters/lifes-challenges/maintaining-healthy-relationships-and-mental-wellbeing/)
- **S9** — Adaptarea sprijinului la copii și adolescenți. [NHS — Children and young people’s mental health services](https://www.nhs.uk/mental-health/children-and-young-adults/mental-health-support/mental-health-services/)
- **S10** — Reacții la pierdere și solicitarea sprijinului. [NHS — Grief, bereavement and loss](https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/)
- **S11** — Reacții la traumă și evaluare. [NIMH — Traumatic events and PTSD](https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd)
- **S12** — Stimă de sine și autocritică. [NHS — Raising low self-esteem](https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/)
- **S13** — Contextul clinic al reglării emoțiilor și limitele informației educative despre DBT. [NICE NG225 — Self-harm](https://www.nice.org.uk/guidance/ng225/chapter/recommendations)
- **C** — 250 lei tarif de bază variabil, 50 minute pentru formatele confirmate, minimum 24 ore pentru anulare, cazuri preluate individual. [Date confirmate de cabinet](https://psihoterapeutnicoletaamihaesi.ro/tarife.html)
