window.QUIZ_DATA_TEIL4 = [
  {
    "id": "M4-01",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: USt/VSt & Ergebnistabelle",
    "prompt": "Beurteile beide Aussagen zu Fall 13 (Eingangsrechnungen sonstige betriebliche Aufwendungen netto 23.480,00 €) und Fall 2 (F&B-Speisen netto 899.500,00 €, Rechtsstand 2026):",
    "statement1": "Im FiBu-Buchungssatz zu Fall 13 wird zwingend 19 % Vorsteuer (4.461,20 €) mitgebucht, während in die Ergebnistabelle ausschließlich der Nettobetrag von 23.480,00 € übernommen wird.",
    "statement2": "Bei Fall 2 (nur Speisen, Rechtsstand 2026) werden 7 % Umsatzsteuer (62.965,00 €) auf die Forderungen a. LL aufgeschlagen (Brutto 962.465,00 €), im GE und BE stehen jedoch exakt 899.500,00 €.",
    "answer": 2,
    "explanation": "Beide Aussagen sitzen perfekt! In der FiBu wird bei Eingangs-/Ausgangsrechnungen immer mit VSt/USt gebucht (2026: 7 % auf Speisen, 19 % Regelsteuersatz). In die Ergebnistabelle fließen immer nur die reinen Netto-Erfolgskonten!"
  },
  {
    "id": "M4-02",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Grundstücksverkauf (Fall 14)",
    "prompt": "Ein Grundstück (Buchwert 180.000,00 €) wird für 145.100,00 € verkauft (Aufgabe I, Nr. 14). Prüfe beide Aussagen:",
    "statement1": "Der Buchungssatz lautet: Bank (bzw. Forderungen a. LL) 145.100,00 € und Aufwendungen aus Anlagenabgang 34.900,00 € an Grundstücke 180.000,00 €.",
    "statement2": "In der Ergebnistabelle werden sowohl die 145.100,00 € als neutraler Ertrag als auch die 34.900,00 € als neutraler Aufwand eingetragen.",
    "answer": 0,
    "explanation": "Aussage I ist exakt richtig! Aussage II ist die klassische Falle: Die 145.100 € sind nur der Verkaufspreis auf dem Bestandskonto (Bank/Forderung) und KEIN Ertrag! In die Ergebnistabelle gehört ausschließlich der Buchverlust von 34.900,00 € (GE Aufwand & NE Aufwand)."
  },
  {
    "id": "M4-03",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Zinsen & Abschreibungen",
    "prompt": "Prüfe beide Aussagen zur Behandlung von Zinsen und Abschreibungen in Aufgabe I:",
    "statement1": "Die bilanzielle AfA (130.000,00 €) wird in der Ergebnistabelle über KK Aufwand neutralisiert, weil sie durch die kalkulatorische AfA (85.500,00 €) im BE ersetzt wird.",
    "statement2": "Die gezahlten Bankzinsen (4.320,00 €) bleiben als Grundkosten im BE, weil die Zusatzangabe (8.680,00 €) ausdrücklich nur kalkulatorische Eigenkapitalzinsen umfasst (zusammen 13.000,00 € Zinskosten im BE).",
    "answer": 2,
    "explanation": "Beide Aussagen sind zu 100 % korrekt! Bei der AfA ersetzt der kalkulatorische Gesamtwert den FiBu-Wert (Anderskosten); bei den Zinsen ergänzen die reinen EK-Zinsen (Zusatzkosten) die bestehenden FK-Zinsen."
  },
  {
    "id": "M4-04",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Effekt (Positiv vs. Negativ)",
    "prompt": "Analysiere beide Aussagen zum Leverage-Effekt (bezogen auf EKR, GKR, EKQ und FKQ):",
    "statement1": "Solange die Gesamtkapitalrentabilität (GKR) über dem Fremdkapitalzinssatz (i) liegt, steigert eine Erhöhung der Fremdkapitalquote (und damit des Verschuldungsgrads) die Eigenkapitalrentabilität (EKR).",
    "statement2": "Fällt die GKR in einer Krise unter den Fremdkapitalzinssatz (GKR < i), kehrt sich der Hebel um: Je niedriger die Eigenkapitalquote (EKQ), desto tiefer stürzt die EKR ab (bis ins Minus).",
    "answer": 2,
    "explanation": "Beide Aussagen beschreiben den positiven und negativen Leverage-Effekt in Reinform!",
    "formula": "EKR = GKR + (GKR – i) × (FK ÷ EK)"
  },
  {
    "id": "M4-05",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Cashflow & Umsatzrentabilität",
    "prompt": "Vergleiche Umsatzrentabilität und Cashflow-Rate anhand eines gesunden Betriebs mit planmäßigen Abschreibungen:",
    "statement1": "Die Cashflow-Rate liegt in der Praxis üblicherweise höher als die Umsatzrentabilität, weil nicht zahlungswirksame Abschreibungen zwar den Jahresgewinn drücken, im Cashflow aber wieder hinzugerechnet werden.",
    "statement2": "Direkte und indirekte Cashflow-Berechnung führen bei identischer Datengrundlage zwingend zum exakt gleichen Euro-Betrag.",
    "answer": 2,
    "explanation": "Beide Aussagen sind richtig! Beispiel aus dem Skript: 500.000 € Umsatz, 40.000 € Gewinn (Umsatzrentabilität 8,0 %), + 30.000 € AfA + 10.000 € Rückstellungen = 80.000 € Cashflow (Cashflow-Rate 16,0 %)."
  },
  {
    "id": "M4-06",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Magisches Dreieck (Rentabilität-Liquidität-Risiko)",
    "prompt": "Prüfe beide Aussagen zum magischen Dreieck der Finanzwirtschaft:",
    "statement1": "Ein extrem hoher unverzinster Kassen- und Girokontobestand stärkt die Liquidität, drückt aber gleichzeitig die Rentabilität, weil das Geld nicht produktiv im Betrieb arbeitet.",
    "statement2": "Ein Unternehmen kann kurzfristig durchaus ohne Liquidität überleben, solange seine Eigenkapitalrentabilität über 15 % liegt.",
    "answer": 0,
    "explanation": "Aussage I ist richtig (klassischer Zielkonflikt Liquidität vs. Rentabilität). Aussage II ist tödlich FALSCH: Umgekehrt! Man kann vorübergehend ohne Gewinn überleben, aber keinen Tag ohne Liquidität (Zahlungsunfähigkeit = Insolvenzgrund!)."
  },
  {
    "id": "M4-07",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Buchungssätze prüfen",
    "prompt": "Welcher der folgenden Buchungssätze zu Aufgabe I (Rechtsstand 2026) ist <strong style='color:var(--danger)'>FALSCH</strong>?",
    "options": [
      "Fall 1 (WP-Verkauf BW 10.000 € für 19.200 €): Bank 19.200 € an Wertpapiere 10.000 € und an Erträge aus WP-Verkauf 9.200 €.",
      "Fall 3 (Werbung brutto 51.040 € bei 19 %): Werbekosten 42.890,76 € + Vorsteuer 8.149,24 € an Verbindlichkeiten a. LL 51.040,00 €.",
      "Fall 11 (Warenbestand Buchf. 249.800 €, Inventur 2.800 €): Wareneinsatz 247.000,00 € an Warenbestand 247.000,00 €.",
      "Fall 4a (Bruttolohn 319.670 €, LSt 66.990 €, AN-SV 71.040 €, AG-SV 70.330 €): Löhne & Gehälter 319.670 € an Bank 111.310 €, LSt 66.990 €, AN-SV 71.040 € und AG-SV 70.330 €."
    ],
    "answer": 3,
    "explanation": "Klassische Bruttolohn-Falle in D! Der AG-Anteil zur SV (70.330 €) wird NICHT vom Bruttolohn des Mitarbeiters abgezogen, sondern separat als `Gesetzliche soziale Aufwendungen 70.330 € an Verb. i. R. d. soz. Sicherheit 70.330 €` gebucht! Der Nettolohn an Bank beträgt 319.670 – 66.990 – 71.040 = 181.640,00 €!",
    "formula": "Nettolohn = 319.670 – 66.990 – 71.040 = 181.640,00 €"
  },
  {
    "id": "M4-08",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Ergebnistabelle: Bestandskonten-Falle",
    "prompt": "Welcher Kontoname darf in Spalte 1 der Ergebnistabelle <strong style='color:var(--danger)'>NIEMALS</strong> als Überschrift einer Zeile stehen?",
    "options": [
      "Erträge aus Wertpapierverkauf (Klasse 5)",
      "Forderungen aus Lieferungen und Leistungen (Klasse 1)",
      "Aufwendungen aus Anlagenabgang (Klasse 7)",
      "Gesetzliche soziale Aufwendungen (Klasse 6)"
    ],
    "answer": 1,
    "explanation": "Forderungen a. LL (wie auch Bank, Kasse, Vorsteuer, Umsatzsteuer, Verbindlichkeiten) sind Bestandskonten (Klassen 0–4) – in die Ergebnistabelle gehören ausschließlich Erfolgskonten (Klassen 5–7)!"
  },
  {
    "id": "M4-09",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Grenzen des Leverage-Effekts",
    "prompt": "Warum verschulden sich Unternehmen in der Praxis nicht einfach zu 99 % FKQ, um den positiven Leverage-Effekt ins Unendliche zu treiben? Welche Begründung ist <strong style='color:var(--danger)'>FALSCH</strong>?",
    "options": [
      "Mit sinkender Eigenkapitalquote steigt das Ausfallrisiko für Banken, sodass der Kreditzinssatz (Risikoprämie) steigt und irgendwann die GKR übersteigt.",
      "Die Gesamtkapitalrentabilität (GKR) schwankt in der Realität stark; in Krisenjahren laufen feste Zins- und Tilgungszahlungen gnadenlos weiter.",
      "Ohne ausreichendes Eigenkapitalpolster (EKQ) drohen schon bei kleinen Verlusten Kreditkündigungen, Liquiditätsengpässe oder Überschuldung.",
      "Weil die Eigenkapitalrentabilität bei positiver Zinsdifferenz (GKR > i) durch zusätzliche Kredite rechnerisch immer weiter sinkt."
    ],
    "answer": 3,
    "explanation": "Falsch in D! Rechnerisch STEIGT die EKR bei GKR > i durch mehr Fremdkapital (positiver Hebel) – die Grenzen in der Praxis liegen in steigenden Bankzinsen, schwankender GKR und Überschuldungsgefahr (A, B, C)."
  },
  {
    "id": "M4-10",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Zahlungswirksame vs. zahlungsunwirksame Vorfälle",
    "prompt": "Welcher der folgenden Geschäftsvorfälle ist <strong style='color:var(--danger)'>NICHT</strong> zahlungsunwirksam (also tatsächlich zahlungswirksam)?",
    "options": [
      "Planmäßige Abschreibung auf Küchengeräte in Höhe von 15.000,00 €.",
      "Zuführung von 10.000,00 € zu den langfristigen Pensionsrückstellungen.",
      "Auflösung einer nicht mehr benötigten Prozessrückstellung über 6.000,00 €.",
      "Überweisung der laufenden Monatsmiete (4.000,00 €) vom Geschäftsbankkonto."
    ],
    "answer": 3,
    "explanation": "Bei der Mietüberweisung fließt echtes Geld vom Bankkonto ab → eindeutig zahlungswirksam! Abschreibungen sowie Bildung/Auflösung von Rückstellungen sind reine Buchungsvorgänge ohne Geldfluss (zahlungsunwirksam)."
  },
  {
    "id": "M4-11",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Indirekte Cashflow-Berechnung",
    "prompt": "Welche Position wird bei der <strong style='color:var(--danger)'>indirekten Cashflow-Berechnung (Praktikerformel)</strong> ausgehend vom Jahresüberschuss FALSCH (mit verkehrtem Vorzeichen) korrigiert?",
    "options": [
      "+ Abschreibungen auf Sachanlagen (addieren, da nicht zahlungswirksamer Aufwand)",
      "+ Erhöhung langfristiger Rückstellungen (addieren, da nicht zahlungswirksamer Aufwand)",
      "+ Auflösung von Rückstellungen (addieren, weil dadurch Geld auf das Bankkonto fließt)",
      "– Zuschreibungen auf Anlagevermögen (abziehen, da nicht zahlungswirksamer Ertrag)"
    ],
    "answer": 2,
    "explanation": "Falle in C! Die Auflösung von Rückstellungen ist ein ZAHLUNGSUNWIRKSAMER ERTRAG (es fließt kein einziger Euro aufs Konto, er hat nur den Gewinn künstlich erhöht) → muss beim indirekten Cashflow ABGEZOGEN (–) werden!",
    "formula": "CF = Gewinn + AfA + Erhöhung Rückst. – Zuschreibungen – Auflösung Rückst."
  },
  {
    "id": "M4-12",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe II: Zahlen- & Logikprüfung",
    "prompt": "In Aufgabe II (monatliches Betriebsergebnis) liegen folgende Salden vor. Welche Aussage ist <strong style='color:var(--danger)'>FALSCH</strong>?",
    "options": [
      "Das Gesamtergebnis (GE) beträgt +2.995,00 € (Erträge 39.845 € – Aufwendungen 36.850 €).",
      "Das Neutrale Ergebnis (NE) beträgt +2.145,00 € (Erträge 4.845 € – Aufwendungen 2.700 €).",
      "Die Kostenrechnerischen Korrekturen (KK) betragen +5.400,00 € (KK Ertrag 9.400 € – KK Aufwand 4.000 €).",
      "Das Betriebsergebnis (BE) beträgt +4.550,00 € (Betriebsgewinn)."
    ],
    "answer": 3,
    "explanation": "Vorzeichen-Falle in D! Leistungen (35.000 €) minus Kosten (39.550 €) = –4.550,00 € (BetriebsVERLUST!). Probe: NE (+2.145) + KK (+5.400) + BE (–4.550) = +2.995 € = GE ✓!"
  },
  {
    "id": "M4-13",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Rechnung (Positiv)",
    "prompt": "Ein Hotel investiert 300.000 € Gesamtkapital (100.000 € EK, 200.000 € FK → EKQ 33,3 %, FKQ 66,7 %, Verschuldungsgrad V = 2). Die GKR beträgt 10 %, der Bankzins 5 %. Wie hoch ist die Eigenkapitalrentabilität (EKR)?",
    "options": [
      "15,0 %",
      "20,0 % (EKR = 10 % + (10 % – 5 %) × 2 = 20,0 %)",
      "10,0 % (weil die Kapitalstruktur niemals Einfluss auf die EKR hat)",
      "25,0 %"
    ],
    "answer": 1,
    "explanation": "Exakt berechnet! Direkter Weg: EBIT = 300.000 × 10 % = 30.000 €; Zinsen = 200.000 × 5 % = 10.000 €; Gewinn = 20.000 € → EKR = 20.000 ÷ 100.000 = 20,0 %. Leverage-Formel: 10 % + (10 % – 5 %) × 2 = 20,0 %!",
    "formula": "EKR = 10 % + (10 % – 5 %) × (200.000 ÷ 100.000) = 20,0 %"
  },
  {
    "id": "M4-14",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Rechnung (Negativer Hebel)",
    "prompt": "Krise im Praxisbeispiel aus dem Skript: GK = 200.000 €, EK = 50.000 €, FK = 150.000 € (V = 3). Der Bankzins bleibt bei 6 %, aber die GKR stürzt auf 4 % ab. Was passiert mit der Eigenkapitalrentabilität (EKR)?",
    "options": [
      "Sie sinkt nur auf +4,0 % (identisch zur GKR).",
      "Sie stürzt durch den negativen Leverage-Effekt auf –2,0 % (Verlust von –1.000 €).",
      "Sie bleibt unverändert bei +6,0 %.",
      "Sie steigt auf +10,0 %, weil weniger Steuern gezahlt werden."
    ],
    "answer": 1,
    "explanation": "Direkter Weg: EBIT = 200.000 × 4 % = 8.000 €; Zinsen = 150.000 × 6 % = 9.000 € → Jahresverlust = –1.000 € → EKR = –1.000 ÷ 50.000 = –2,0 %. Formel: 4 % + (4 % – 6 %) × 3 = –2,0 %!",
    "formula": "EKR = 4 % + (4 % – 6 %) × 3 = 4 % – 6 % = –2,0 %"
  },
  {
    "id": "M4-15",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Indirekter Cashflow (Profi-Rechnung)",
    "prompt": "Berechne den Cashflow nach der indirekten Methode: Jahresgewinn 65.000 €, Abschreibungen 25.000 €, Erhöhung langfr. Rückstellungen 15.000 €, Auflösung von Rückstellungen 10.000 €, Zuschreibungen 5.000 €. Welcher Cashflow ergibt sich <strong style='color:var(--success)'>EXAKT</strong>?",
    "options": [
      "90.000,00 €",
      "120.000,00 €",
      "105.000,00 €",
      "75.000,00 €"
    ],
    "answer": 0,
    "explanation": "Präzise gerechnet: 65.000 (Gewinn) + 25.000 (AfA) + 15.000 (Erh. Rückst.) – 10.000 (Aufl. Rückst.) – 5.000 (Zuschreibungen) = 90.000,00 €!",
    "formula": "CF = 65.000 + 25.000 + 15.000 – 10.000 – 5.000 = 90.000,00 €"
  },
  {
    "id": "M4-16",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Gesamtauswertung & Probe",
    "prompt": "Welche der folgenden Ergebnis-Kombinationen gibt die vollständig korrigierte Ergebnistabelle von <strong style='color:var(--success)'>Aufgabe I</strong> (ohne erfolgsneutrale USt-Erstattung Nr. 5) exakt wieder?",
    "options": [
      "GE = +17.029,24 € | NE = –16.980,00 € | KK = +66.180,00 € | BE = –32.170,76 €",
      "GE = +17.029,24 € | NE = +16.980,00 € | KK = +66.180,00 € | BE = –66.130,76 €",
      "GE = +32.170,76 € | NE = –16.980,00 € | KK = +66.180,00 € | BE = –17.029,24 €",
      "GE = +17.029,24 € | NE = –16.980,00 € | KK = –66.180,00 € | BE = +100.189,24 €"
    ],
    "answer": 0,
    "explanation": "Volltreffer! Kontrollgleichung: NE (–16.980,00 €) + KK (+66.180,00 €) + BE (–32.170,76 €) = +17.029,24 € = GE ✓! (Summe kalk. Kosten = 84.000 + 8.680 + 18.000 + 85.500 = 196.180 €; minus 130.000 € bil. AfA = +66.180 € KK-Saldo).",
    "formula": "–16.980,00 + 66.180,00 – 32.170,76 = +17.029,24 € = GE ✓"
  },
  {
    "id": "M4-17",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Neutraler Leverage-Effekt",
    "prompt": "Wann hat eine Veränderung von Eigenkapitalquote (EKQ) und Fremdkapitalquote (FKQ) <strong style='color:var(--success)'>KEINERLEI</strong> Einfluss auf die Eigenkapitalrentabilität?",
    "options": [
      "Immer dann, wenn der Verschuldungsgrad genau 100 % beträgt.",
      "Exakt dann, wenn die Gesamtkapitalrentabilität genau so hoch ist wie der Fremdkapitalzinssatz (GKR = i) – dann gilt stets EKR = GKR.",
      "Immer dann, wenn die Umsatzrentabilität über 10 % liegt.",
      "Niemals – jede Veränderung der FKQ verändert zwingend die EKR."
    ],
    "answer": 1,
    "explanation": "Schau in die Leverage-Formel: EKR = GKR + (GKR – i) × (FK ÷ EK). Ist GKR = i, wird die Klammer (GKR – i) exakt 0 → der gesamte Hebelterm fällt weg → EKR = GKR!"
  },
  {
    "id": "M4-18",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Kontrollgleichung mit KK-Spalte",
    "prompt": "Wenn die Ergebnistabelle die vier Blöcke Gesamtergebnis (GE), Neutrales Ergebnis (NE), Kostenrechnerische Korrekturen (KK) und Betriebsergebnis (BE) trennt, gilt <strong style='color:var(--success)'>ZWINGEND IMMER</strong>:",
    "options": [
      "GE = NE + KK + BE",
      "BE = GE + NE + KK",
      "KK = GE – BE (unabhängig von NE)",
      "GE = BE – NE – KK"
    ],
    "answer": 0,
    "explanation": "Goldene Kontrollgleichung der 4-Spalten-Ergebnistabelle: NE + KK + BE = GE! Geht diese Probe nicht auf den Cent genau auf, steckt garantiert ein Übertrags- oder Vorzeichenfehler in der Tabelle."
  },
  {
    "id": "M4-19",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Positiver Leverage-Effekt (Logik)",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität:",
    "statement1": "Bei einem positiven Leverage-Effekt (GKR = 12 %, i = 6 %) steigt die Eigenkapitalrentabilität (EKR) durch Aufnahme eines Bankkredits massiv an, obwohl der absolute Jahresgewinn in Euro sinkt,",
    "statement2": "das geliehene Fremdkapital im Betrieb mehr Rendite erwirtschaftet (12 %), als es an Zinsen kostet (6 %), und dieser Zinsüberschuss komplett dem kleineren eingesetzten Eigenkapital zugutekommt.",
    "answer": 0,
    "explanation": "Beide Aussagen sind richtig und kausal absolut schlüssig! Im Skript-Beispiel sinkt der absolute Gewinn von 24.000 € (100 % EK) auf 15.000 € (25 % EK), aber 15.000 € bezogen auf nur 50.000 € EK sind gigantische 30,0 % EKR!"
  },
  {
    "id": "M4-20",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Fall 5 (USt-Erstattung)",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zu Fall 5 (850 € USt-Erstattung Vorjahr) vs. Fall 10 (450 € GewSt-Erstattung Vorjahr):",
    "statement1": "Die Gewerbesteuer-Erstattung für das Vorjahr (450 €) fließt als periodenfremder Ertrag in GE und NE ein, während die Umsatzsteuer-Erstattung (850 €) erfolgsneutral über Bestandskonten läuft,",
    "statement2": "die Gewerbesteuer eine betriebliche Aufwandsteuer ist (Erfolgskonto), die Umsatzsteuer für vorsteuerabzugsberechtigte Unternehmen hingegen ein durchlaufender Posten (Bestandskonto) bleibt.",
    "answer": 0,
    "explanation": "Besser kann man den Unterschied zwischen Fall 5 und Fall 10 nicht auf den Punkt bringen – beide Teile richtig und kausal zwingend!"
  },
  {
    "id": "M4-21",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Cashflow & Abschreibungen",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität:",
    "statement1": "Bei der indirekten Cashflow-Berechnung werden planmäßige Abschreibungen wieder zum Jahresüberschuss addiert,",
    "statement2": "Abschreibungen beim Verkauf von Speisen eine unmittelbare Bargeldeinzahlung in die Registrierkasse auslösen.",
    "answer": 2,
    "explanation": "Teil 1 ist richtig! Teil 2 ist FALSCH: Abschreibungen lösen keine Einzahlung aus – sie werden addiert, weil sie den Gewinn gemindert haben, OBWOHL KEIN GELD abgeflossen ist!"
  },
  {
    "id": "M4-22",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Nr. 13 (Vorsteuer)",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zu Fall 13 (Eingangsrechnungen sonstige betr. Aufwendungen netto 23.480 €):",
    "statement1": "Bei Fall 13 muss im Buchungssatz keine Vorsteuer gebucht werden,",
    "statement2": "Vorsteuer ein erfolgsneutrales Bestandskonto ist und deshalb nicht in die Ergebnistabelle (GE/BE) eingetragen wird.",
    "answer": 3,
    "explanation": "Teil 1 ist FALSCH (bei externen Eingangsrechnungen muss im FiBu-Buchungssatz zwingend 19 % Vorsteuer = 4.461,20 € gebucht werden!). Teil 2 ist richtig (genau deshalb steht in der Ergebnistabelle nur der Nettobetrag 23.480 €)."
  },
  {
    "id": "M4-23",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Cashflow-Rate vs. Umsatzrentabilität",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität:",
    "statement1": "Eine Cashflow-Rate von 16 % bedeutet, dass von jedem Euro Umsatz 16 Cent als frei verfügbare Liquidität (Innenfinanzierungskraft) im Betrieb verbleiben,",
    "statement2": "in einer Ergebnistabelle der kalkulatorische Unternehmerlohn über 6980 an 6990 neutralisiert wird.",
    "answer": 1,
    "explanation": "Beide Aussagen sind für sich gesehen absolut wahr – aber die Neutralisierung des Unternehmerlohns erklärt überhaupt nicht die Bedeutung der Cashflow-Rate! (Kausalität FALSCH → Option B)."
  },
  {
    "id": "M4-24",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe II: Wirtschaftliche Deutung",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zu Aufgabe II (GE +2.995 €, BE –4.550 €):",
    "statement1": "Trotz eines Gewinns von +2.995,00 € im Gesamtergebnis (GuV) ist das Unternehmen aus Aufgabe II operativ sanierungsbedürftig,",
    "statement2": "das echte Betriebsergebnis nach Herausrechnen der neutralen Sondereffekte (+2.145 €) sowie Ansatz von kalk. Unternehmerlohn (4.900 €) und ortsüblicher Miete (4.500 €) tief im Minus (–4.550,00 €) liegt.",
    "answer": 0,
    "explanation": "Beide Aussagen sind wahr und kausal messerscharf verknüpft! Genau diese Argumentation bringt in der Klausur volle Interpretationspunkte."
  },
  {
    "id": "M4-25",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Zahlungswirksam vs. Zahlungsunwirksam",
    "prompt": "Ordne diese 4 betrieblichen Vorfälle exakt nach ihrer Cashflow-Wirkung (indirekte Methode) zu:",
    "cols": [
      "Zahlungswirksamer Ertrag (+CF)",
      "Zahlungswirksamer Aufw. (–CF)",
      "Zahlungsunwirksamer Aufw. (+ addieren)",
      "Zahlungsunwirksamer Ertrag (– abziehen)"
    ],
    "rows": [
      "Abschreibung auf Küchengeräte (30.000,00 €)",
      "Auflösung einer nicht benötigten Prozessrückstellung (8.000,00 €)",
      "Überweisung der monatlichen Personalkosten an die Mitarbeiter (10.600,00 €)",
      "Bar- und EC-Tagesumsätze der Restaurantgäste (35.000,00 €)"
    ],
    "answer": [
      2,
      3,
      1,
      0
    ],
    "explanation": "AfA = zahlungsunwirksamer Aufwand (im indirekten CF addieren); Rückstellungsauflösung = zahlungsunwirksamer Ertrag (abziehen); Lohnüberweisung = zahlungswirksamer Aufwand; Bar-/EC-Umsatz = zahlungswirksamer Ertrag."
  },
  {
    "id": "M4-26",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Formel-Raster Finanzkennzahlen",
    "prompt": "Ordne jede Formel exakt der richtigen betriebswirtschaftlichen Kennzahl zu:",
    "cols": [
      "Umsatzrentabilität",
      "Cashflow-Rate",
      "Gesamtkapitalrentabilität (GKR)",
      "Verschuldungsgrad (V)"
    ],
    "rows": [
      "(Jahresgewinn × 100) ÷ Umsatzerlöse",
      "(Cashflow × 100) ÷ Umsatzerlöse",
      "((Jahresgewinn + FK-Zinsen) × 100) ÷ Gesamtkapital",
      "(Fremdkapital × 100) ÷ Eigenkapital  (bzw. FK ÷ EK)"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "1 = Umsatzrentabilität; 2 = Cashflow-Rate; 3 = GKR (Gewinn + FK-Zinsen im Zähler!); 4 = Verschuldungsgrad (der Hebel-Faktor in der Leverage-Formel!)."
  },
  {
    "id": "M4-27",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Spaltenzuordnung in der Ergebnistabelle",
    "prompt": "Ordne vier Schlüsselpositionen aus Aufgabe I exakt ihrer Zielspalte neben dem GE zu:",
    "cols": [
      "NE: Neutraler Aufwand",
      "KK: Verrechneter kalk. Aufwand",
      "KK: Verrechneter kalk. Ertrag + BE Kosten",
      "BE: Kosten (Grundkosten)"
    ],
    "rows": [
      "Bilanzielle Abschreibungen auf Sachanlagen (130.000,00 €)",
      "Kalkulatorische Abschreibungen (85.500,00 €)",
      "Aufwendungen aus Anlagenabgang Grundstück (34.900,00 €)",
      "Wareneinsatz (247.000,00 €)"
    ],
    "answer": [
      1,
      2,
      0,
      3
    ],
    "explanation": "Bil. AfA 130.000 € → KK Aufwand (neutralisiert); kalk. AfA 85.500 € → KK Ertrag + BE Kosten; Grundstücksverlust 34.900 € → NE Aufwand; Wareneinsatz 247.000 € → BE Kosten (Grundkosten)."
  },
  {
    "id": "M4-28",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Szenarien (GK 200k, i = 6 %)",
    "prompt": "Ordne jede Finanzierungskonstellation (bei 200.000 € GK und 6 % FK-Zins) der exakt zutreffenden Eigenkapitalrentabilität (EKR) zu:",
    "cols": [
      "EKR = +12,0 %",
      "EKR = +18,0 %",
      "EKR = +30,0 %",
      "EKR = –2,0 %"
    ],
    "rows": [
      "GKR = 12 % | EKQ = 100 % / FKQ = 0 % (V = 0)",
      "GKR = 12 % | EKQ = 50 % / FKQ = 50 % (V = 1)",
      "GKR = 12 % | EKQ = 25 % / FKQ = 75 % (V = 3)",
      "GKR = 4 % | EKQ = 25 % / FKQ = 75 % (V = 3)"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "12 + (12–6)×0 = 12 %; 12 + (12–6)×1 = 18 %; 12 + (12–6)×3 = 30 %; 4 + (4–6)×3 = –2 %! Genau die 4 Referenzwerte aus deinem Leverage-Skript."
  },
  {
    "id": "M4-29",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe II: Exakte Zuordnung",
    "prompt": "Ordne diese vier Posten aus Aufgabe II (Monatliches Betriebsergebnis) eindeutig zu:",
    "cols": [
      "NE: Neutraler Ertrag",
      "KK: Verrechneter kalk. Aufwand",
      "KK: Verrechneter kalk. Ertrag + BE Kosten",
      "BE: Kosten (Grundkosten)"
    ],
    "rows": [
      "Mietaufwand an die Tante (4.000,00 €)",
      "Ortsübliche kalkulatorische Miete (4.500,00 €)",
      "Erträge aus Anlagenverkauf (2.995,00 €)",
      "Abschreibungen (2.000,00 € — ohne abweichende kalk. AfA)"
    ],
    "answer": [
      1,
      2,
      0,
      3
    ],
    "explanation": "Miete Tante 4.000 € → KK Aufwand; ortsübliche Miete 4.500 € → KK Ertrag + BE Kosten; Erträge Anlagenverkauf 2.995 € → NE Ertrag; Abschreibungen 2.000 € → BE Grundkosten."
  },
  {
    "id": "M4-30",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Zielkonflikte im Magischen Dreieck",
    "prompt": "Ordne jede Managemententscheidung dem jeweils dominierenden Zielkonflikt zu:",
    "cols": [
      "Rentabilität vs. Liquidität",
      "Rentabilität vs. Risiko",
      "Liquidität vs. Kosten/Gewinn",
      "Kein Konflikt (Win-Win)"
    ],
    "rows": [
      "Hohe Bargeldreserven unverzinst auf dem Girokonto parken statt gewinnbringend zu investieren.",
      "FKQ auf 80 % hochfahren, um den Leverage-Effekt zu nutzen – bei hoher Insolvenzgefahr in Krisen.",
      "Eine teure ungenutzte Reserve-Kreditlinie gegen laufende Bereitstellungszinsen bei der Bank vorhalten.",
      "Warenschwund in der Küche durch bessere Portionierung senken (spart Geld UND erhöht Gewinn)."
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Unverzinstes Bargeld = Rentabilität vs. Liquidität; 80 % FKQ = Rentabilität vs. Risiko; teure Reserve-Kreditlinie = Liquidität vs. Kosten; Schwundsenkung = operativer Win-Win!"
  },
  {
    "id": "M4-31",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "5-Schritt-Berechnung Leverage-Effekt",
    "prompt": "Bringe den schulüblichen 5-Schritt-Rechenweg zum Leverage-Effekt (direkter Weg über Gewinnrechnung) in die exakte Reihenfolge:",
    "steps": [
      "1. Kapitalquoten (EKQ, FKQ) und Verschuldungsgrad (V = FK ÷ EK) bestimmen",
      "2. Gewinn vor Zinsen (EBIT) ermitteln: Gesamtkapital × GKR",
      "3. Fremdkapitalzinsen berechnen: Fremdkapital × Fremdkapitalzinssatz (i)",
      "4. Jahresgewinn (nach Zinsen) ermitteln: EBIT – Fremdkapitalzinsen",
      "5. Eigenkapitalrentabilität berechnen: (Jahresgewinn × 100) ÷ Eigenkapital (+ Probe per Leverage-Formel)"
    ],
    "explanation": "Exakt dieser 5-Schritt-Weg steht in deinem Leverage-Skript und funktioniert selbst dann fehlerfrei, wenn du unter Klausurstress kurz die Kurzformel vergisst!"
  },
  {
    "id": "M4-32",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Bruttolohnverbuchung (Aufgabe I, Nr. 4)",
    "prompt": "Bringe die Schritte zur korrekten Bruttolohnverbuchung aus Aufgabe I (Brutto 319.670 €, LSt 66.990 €, AN-SV 71.040 €, AG-SV 70.330 €) in die richtige Reihenfolge:",
    "steps": [
      "1. Bruttolohn (319.670 €) im Soll auf das Aufwandskonto „Löhne und Gehälter“ stellen",
      "2. Lohnsteuer (66.990 €) und AN-Anteil SV (71.040 €) als Verbindlichkeiten im Haben abziehen",
      "3. Verbleibenden Nettolohn (181.640 €) als Auszahlung an „Bank“ im Haben buchen",
      "4. Separaten zweiten Buchungssatz für den AG-Anteil erstellen: Ges. soz. Aufw. 70.330 € an Verb. i. R. d. soz. Sicherheit 70.330 €"
    ],
    "explanation": "So entsteht kein einziger Cent Fehler beim Nettolohn (181.640 €) und im BE landen sauber 319.670 + 70.330 = 390.000,00 € Gesamtkosten Personal!"
  },
  {
    "id": "M4-33",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Indirekter Cashflow & Cashflow-Rate",
    "prompt": "Bringe die Schritte von den GuV-Daten bis zur fertigen Cashflow-Rate in die exakte Rechenreihenfolge:",
    "steps": [
      "1. Ausgangsgröße aus der GuV ablesen: Jahresüberschuss (Gewinn nach Steuern/Zinsen)",
      "2. Zahlungsunwirksame Aufwendungen addieren (+ Abschreibungen, + Erhöhung langfristiger Rückstellungen)",
      "3. Zahlungsunwirksame Erträge abziehen (– Zuschreibungen, – Auflösung von Rückstellungen) → Cashflow in Euro",
      "4. Cashflow durch Umsatzerlöse teilen und mal 100 rechnen → Cashflow-Rate in %"
    ],
    "explanation": "Gewinn → + nicht zahlungswirks. Aufw. → – nicht zahlungswirks. Ertr. = Cashflow → ÷ Umsatz × 100 = Cashflow-Rate."
  },
  {
    "id": "M4-34",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Wareneinsatz & Netto-Umrechnung (Aufgabe I)",
    "prompt": "Bringe die vier vorbereitenden Rechenschritte vor dem Ausfüllen der Ergebnistabelle in Aufgabe I in eine saubere Reihenfolge:",
    "steps": [
      "1. Brutto-Werberechnungen (51.040 €) durch 1,19 teilen → 42.890,76 € Netto-Werbekosten (VSt 8.149,24 € bleibt draußen)",
      "2. Wareneinsatz aus Inventur berechnen: Buchbestand 249.800 € – Inventur 2.800 € = 247.000 €",
      "3. Buchgewinn WP-Verkauf (19.200 – 10.000 = +9.200 €) und Buchverlust Grundstück (145.100 – 180.000 = –34.900 €) isolieren",
      "4. Kalkulatorische Kosten summieren (84.000 + 8.680 + 18.000 + 85.500 = 196.180 €) und gegen bil. AfA (130.000 €) in KK abgleichen"
    ],
    "explanation": "Wer diese vier Vorrechnungen sauber erledigt, füllt die komplette Ergebnistabelle von Aufgabe I ohne eine einzige Falle aus!"
  },
  {
    "id": "M4-35",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Buchung eines Anlagenverkaufs unter Buchwert",
    "prompt": "Ein Grundstück (Buchwert 180.000 €) wird für 145.100 € verkauft. Ordne die 4 Buchungs- und Abgrenzungsschritte:",
    "steps": [
      "1. Anlagenkonto „Grundstücke“ in Höhe des vollen Buchwerts (180.000 €) im Haben ausbuchen",
      "2. Zahlungseingang / Kaufpreisforderung (145.100 €) im Soll auf Bank bzw. Forderungen a. LL buchen",
      "3. Differenz als Buchverlust (34.900 €) im Soll auf „Aufwendungen aus Anlagenabgang“ erfassen",
      "4. In der Ergebnistabelle NUR die 34.900 € in GE Aufwand und NE Aufwand eintragen (145.100 € & 180.000 € bleiben draußen)"
    ],
    "explanation": "Bestandskonten (Grundstücke 180k, Bank/Ford. 145,1k) tauchen in der Ergebnistabelle niemals auf – nur das Erfolgskonto (34.900 € Verlust)!"
  },
  {
    "id": "M4-36",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Effekt: Alle wahren Aussagen",
    "prompt": "Welche Aussagen rund um EKQ, FKQ, Verschuldungsgrad und Leverage-Effekt sind <strong style='color:var(--accent)'>KORREKT</strong>?",
    "options": [
      "EKQ + FKQ ergeben zusammen stets exakt 100 %.",
      "Der Verschuldungsgrad V = FK ÷ EK entspricht mathematisch exakt FKQ ÷ EKQ.",
      "Bei GKR > i bewirkt eine höhere Fremdkapitalquote eine höhere Eigenkapitalrentabilität (positiver Leverage-Effekt).",
      "Bei GKR < i bewirkt eine höhere Fremdkapitalquote einen überproportionalen Absturz der EKR (negativer Leverage-Effekt).",
      "Im positiven Leverage-Fall steigt neben der prozentualen EKR auch der absolute Euro-Jahresgewinn nach Zinsen immer an."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D sind komplett richtig! Falle in E: Durch die Kreditzinsen SINKT der absolute Euro-Jahresgewinn (im Beispiel von 24.000 € auf 15.000 €) – nur die PROZENTUALE Verzinsung des kleineren Eigenkapitals (EKR) steigt!"
  },
  {
    "id": "M4-37",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Zahlungsunwirksame Posten erkennen",
    "prompt": "Welche der folgenden Vorgänge sind <strong style='color:var(--accent)'>zahlungsunwirksam</strong> (beeinflussen den Gewinn in der GuV, ohne dass Geld über Bank oder Kasse fließt)?",
    "options": [
      "Planmäßige Abschreibungen auf Sachanlagen",
      "Bildung langfristiger Pensions- oder Prozessrückstellungen",
      "Auflösung nicht mehr benötigter Rückstellungen",
      "Zuschreibungen auf Anlagevermögen",
      "Überweisung der monatlichen Strom- und Gasrechnung"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D sind die vier klassischen zahlungsunwirksamen Korrekturposten der indirekten Cashflow-Formel! E (Strom-/Gasüberweisung) ist ein klassischer zahlungswirksamer Aufwand."
  },
  {
    "id": "M4-38",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Alle USt- & VSt-Fälle (2026)",
    "prompt": "Bei welchen Geschäftsvorfällen aus Aufgabe I muss im FiBu-Buchungssatz (Rechtsstand 2026) <strong style='color:var(--accent)'>Umsatzsteuer (7 %/19 %) oder Vorsteuer (19 %)</strong> gebucht werden?",
    "options": [
      "Fall 2: Ausgangsrechnungen F&B netto 899.500 € (nur Speisen → 7 % USt = 62.965 €)",
      "Fall 3: Eingangsrechnungen Werbung brutto 51.040 € (19 % VSt = 8.149,24 €)",
      "Fall 13: Eingangsrechnungen sonstige betriebliche Aufwendungen netto 23.480 € (19 % VSt = 4.461,20 €)",
      "Fall 8: Überweisung betrieblicher Steuern und Versicherungen 27.800 €",
      "Fall 12: Bankzinsen 4.320 €"
    ],
    "answers": [
      0,
      1,
      2
    ],
    "explanation": "Exakt A, B und C! Steuern, Versicherungen (Versicherungssteuer ≠ VSt!) und Bankzinsen sind umsatzsteuerfrei (bzw. unterliegen nicht der USt/VSt)."
  },
  {
    "id": "M4-39",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Cashflow & Umsatzrentabilität (500k-Beispiel)",
    "prompt": "Ein Betrieb erzielt 500.000 € eingezahlte Umsätze, hat 420.000 € zahlungswirksame Aufwendungen, 30.000 € Abschreibungen und 10.000 € Rückstellungszuführungen. Welche Kennzahlen sind <strong style='color:var(--accent)'>EXAKT RICHTIG</strong>?",
    "options": [
      "Jahresgewinn (GuV) = 40.000,00 €",
      "Umsatzrentabilität = 8,0 %",
      "Cashflow (direkt & indirekt) = 80.000,00 €",
      "Cashflow-Rate = 16,0 %",
      "Cashflow-Rate = 8,0 % (immer identisch zur Umsatzrentabilität)"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D stimmen alle exakt! E ist falsch: Die Cashflow-Rate liegt durch die Rückrechnung der 40.000 € nicht zahlungswirksamen Aufwendungen doppelt so hoch (16,0 % vs. 8,0 %)."
  },
  {
    "id": "M4-40",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I & II im Vergleich",
    "prompt": "Welche Aussagen zum Vergleich zwischen Aufgabe I und Aufgabe II auf dem Übungsblatt sind <strong style='color:var(--accent)'>ZUTREFFEND</strong>?",
    "options": [
      "In beiden Aufgaben ist das Gesamtergebnis (GE) positiv, während das echte Betriebsergebnis (BE) deutlich im Minus liegt.",
      "In Aufgabe I werden die Abschreibungen als Anderskosten behandelt (130.000 € FiBu vs. 85.500 € kalk. AfA), in Aufgabe II bleiben die 2.000 € Abschreibungen hingegen normale Grundkosten.",
      "In Aufgabe II ist die Miete an die Tante (4.000 € FiBu vs. 4.500 € ortsüblich) ein Anderskosten-Fall, der über KK Aufwand (4.000 €) und KK Ertrag (4.500 €) bereinigt wird.",
      "In Aufgabe I ergibt sich der kalk. Unternehmerlohn bereits als fertige Jahreszahl (84.000 €), während er in Aufgabe II erst inklusive 40 % LNK berechnet werden muss (3.500 × 1,4 = 4.900 €).",
      "In beiden Aufgaben muss die Kontrollgleichung NE + KK + BE = GE exakt aufgehen."
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "explanation": "Alle fünf Aussagen sind 100 % korrekt! Wenn du diesen direkten Quervergleich im Kopf hast, bist du für jede denkbare Kombination in der Klausur gewappnet."
  },
  {
    "id": "M4-41",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Leverage-Effekt",
    "prompt": "Entschärfe die eine falsche Aussage [A–D] zum Leverage-Effekt:",
    "segments": [
      {
        "text": "Der Leverage-Effekt beschreibt die Hebelwirkung der Kapitalstruktur auf die Eigenkapitalrentabilität (EKR). Solange ",
        "key": null
      },
      {
        "text": "die Gesamtkapitalrentabilität (GKR) höher ist als der Fremdkapitalzinssatz (i)",
        "key": 0
      },
      {
        "text": ", steigert eine höhere Fremdkapitalquote die EKR. Sinkt die GKR hingegen unter den Kreditzins, ",
        "key": null
      },
      {
        "text": "wirkt der Hebel negativ und drückt die EKR massiv nach unten",
        "key": 1
      },
      {
        "text": ". In der Praxis lässt sich die EKR durch 99 % Fremdkapital problemlos maximieren, weil ",
        "key": null
      },
      {
        "text": "Banken bei sinkender Eigenkapitalquote automatisch immer niedrigere Zinsen verlangen",
        "key": 2
      },
      {
        "text": ". Bei GKR = i bleibt die Kapitalstruktur ",
        "key": null
      },
      {
        "text": "neutral, sodass EKR exakt gleich GKR ist",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Genau das Gegenteil passiert: Je niedriger die EKQ und höher das Ausfallrisiko, desto HÖHERE Risikoprämien (Zinsen) verlangen die Banken – bis der Hebel ins Negative kippt!"
  },
  {
    "id": "M4-42",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Indirekter Cashflow",
    "prompt": "Finde das <strong style='color:var(--danger)'>EINE falsche Segment [A–D]</strong> zur Cashflow-Berechnung:",
    "segments": [
      {
        "text": "Der Cashflow misst die Innenfinanzierungskraft eines Unternehmens. Während die direkte Methode ",
        "key": null
      },
      {
        "text": "zahlungswirksame Erträge minus zahlungswirksame Aufwendungen rechnet",
        "key": 0
      },
      {
        "text": ", startet die indirekte Praktikerformel beim ",
        "key": null
      },
      {
        "text": "Jahresüberschuss (Gewinn) aus der GuV",
        "key": 1
      },
      {
        "text": ". Dazu werden ",
        "key": null
      },
      {
        "text": "Abschreibungen und die Erhöhung langfristiger Rückstellungen addiert",
        "key": 2
      },
      {
        "text": ", und anschließend werden ",
        "key": null
      },
      {
        "text": "Zuschreibungen sowie die Auflösung von Rückstellungen ebenfalls hinzuaddiert",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 3,
    "explanation": "Fehler in [D]! Zuschreibungen und Auflösungen von Rückstellungen sind zahlungsunwirksame ERTRÄGE – sie müssen ABGEZOGEN (–), nicht hinzuaddiert werden!"
  },
  {
    "id": "M4-43",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Aufgabe I Buchungssätze",
    "prompt": "Welcher Buchungsbaustein [A–D] zu Aufgabe I enthält einen echten Buchhalterfehler?",
    "segments": [
      {
        "text": "Bei der Verbuchung von Aufgabe I (Rechtsstand 2026) werden die Speisenumsätze (netto 899.500 €) ",
        "key": null
      },
      {
        "text": "mit 7 % Umsatzsteuer (62.965 €) an Umsatzerlöse und USt gebucht",
        "key": 0
      },
      {
        "text": ". Bei den Bruttolöhnen (319.670 €) werden LSt (66.990 €) und AN-SV (71.040 €) einbehalten, sodass ",
        "key": null
      },
      {
        "text": "181.640 € Nettolohn über Bank überwiesen werden",
        "key": 1
      },
      {
        "text": ". Der Grundstücksverkauf (BW 180.000 € für 145.100 €) wird in der Ergebnistabelle ",
        "key": null
      },
      {
        "text": "mit 145.100 € als neutraler Ertrag und 34.900 € als neutraler Aufwand erfasst",
        "key": 2
      },
      {
        "text": ". Und der Wareneinsatz (247.000 €) ergibt sich aus ",
        "key": null
      },
      {
        "text": "Buchbestand 249.800 € minus Inventurbestand 2.800 €",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! In der Ergebnistabelle stehen NIEMALS die 145.100 € Verkaufspreis (Bestandskonto Bank/Forderungen) – es steht ausschließlich der Verlust von 34.900 € in GE Aufwand und NE Aufwand!"
  },
  {
    "id": "M4-44",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Magisches Dreieck",
    "prompt": "Entlarve die eingebaute Fehlaussage [A–D] zum Magischen Dreieck:",
    "segments": [
      {
        "text": "Im magischen Dreieck der Finanzwirtschaft stehen Rentabilität, Liquidität und Risiko (bzw. Sicherheit) in einem permanenten Zielkonflikt. Hohe unverzinste Bargeldbestände ",
        "key": null
      },
      {
        "text": "stärken die Liquidität, mindern aber die Rentabilität",
        "key": 0
      },
      {
        "text": ". Eine aggressive Fremdfinanzierung kann zwar ",
        "key": null
      },
      {
        "text": "über den Leverage-Effekt die Eigenkapitalrentabilität steigern, erhöht jedoch das Verlustrisiko",
        "key": 1
      },
      {
        "text": ". Im Zweifel hat im Krisenfall jedoch immer ",
        "key": null
      },
      {
        "text": "die maximale Rentabilität absoluten Vorrang vor der täglichen Zahlungsfähigkeit (Liquidität)",
        "key": 2
      },
      {
        "text": ", während langfristige Kapitalpolster ",
        "key": null
      },
      {
        "text": "die Sicherheit erhöhen, aber laufende Finanzierungskosten verursachen",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Im Krisenfall hat IMMER die LIQUIDITÄT absoluten Vorrang: Ohne Gewinn überlebt man vorübergehend, ohne Zahlungsfähigkeit droht sofort die Insolvenz!"
  },
  {
    "id": "M4-45",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Aufgabe II Kontrolle",
    "prompt": "Finde die letzte Minenfeld-Falle [A–D] zur Musterlösung von Aufgabe II:",
    "segments": [
      {
        "text": "In Aufgabe II ermittelt der Einzelunternehmer sein monatliches Betriebsergebnis. Der kalkulatorische Unternehmerlohn beträgt ",
        "key": null
      },
      {
        "text": "4.900,00 € (3.500 € zzgl. 40 % Lohnnebenkosten)",
        "key": 0
      },
      {
        "text": ". Da die Räume von der Tante für 4.000 € gemietet sind, die ortsübliche Miete aber 4.500 € beträgt, ",
        "key": null
      },
      {
        "text": "werden 4.000 € in KK Aufwand neutralisiert und 4.500 € in KK Ertrag sowie BE Kosten angesetzt",
        "key": 1
      },
      {
        "text": ". Die Abschreibungen (2.000 €) und Fremdkapitalzinsen (1.500 €) ",
        "key": null
      },
      {
        "text": "werden ebenfalls ins Neutrale Ergebnis ausgesondert, da sie nicht zahlungswirksam bzw. Finanzierungskosten sind",
        "key": 2
      },
      {
        "text": ". Am Ende ergibt die Pflicht-Probe: ",
        "key": null
      },
      {
        "text": "NE (+2.145 €) + KK (+5.400 €) + BE (–4.550 €) = +2.995 € = GE",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Weil in Aufgabe II KEINE abweichenden kalkulatorischen Abschreibungen oder Gesamtkapitalzinsen vorgegeben sind, bleiben 2.000 € AfA und 1.500 € FK-Zinsen ganz regulär als Grundkosten im BE!"
  },
  {
    "id": "M4-46",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Sensitivität bei Fall 5 (USt-Erstattung)",
    "prompt": "In Aufgabe I (Fall 5) werden 850,00 € USt aus dem Vorjahr auf dem Bankkonto gutgeschrieben. Vergleiche die beiden Lehrmeinungen (erfolgsneutral vs. periodenfremder Ertrag):",
    "statement1": "Wird Fall 5 als erfolgsneutrales Bestandskonto behandelt, beträgt GE = +17.029,24 € und NE = –16.980,00 €; wird er hingegen als periodenfremder Ertrag gewertet, steigen beide um 850,00 € auf GE = +17.879,24 € und NE = –16.130,00 €.",
    "statement2": "Unabhängig davon, welche Variante man bei Fall 5 anwendet, bleiben sowohl der Saldo der Kostenrechnerischen Korrekturen (+66.180,00 €) als auch das Betriebsergebnis (–32.170,76 €) auf den Cent genau unverändert.",
    "answer": 2,
    "explanation": "Beide Aussagen sind Gold wert für die Klausur! Selbst wenn ein Prüfer die USt-Erstattung als periodenfremden Ertrag wertet, verschiebt das nur GE und NE um exakt +850 € – das operative BE (–32.170,76 €) ändert sich niemals!",
    "formula": "Mit Nr. 5: NE (–16.130) + KK (+66.180) + BE (–32.170,76) = +17.879,24 € = GE ✓"
  },
  {
    "id": "M4-47",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Typische Zahlendreher & Rechenfehler",
    "prompt": "Beim Übertragen der 15 Buchungssätze zu Aufgabe I schleichen sich unter Zeitdruck oft kleine Zahlenfehler ein. Welcher Betrag ist <strong style='color:var(--danger)'>FALSCH</strong>?",
    "options": [
      "Fall 1 (Wertpapiere BW 10.000 € verkauft für 19.200 €): Bank im Soll 19.200,00 €, Gewinn 9.200,00 €.",
      "Fall 7 (Lieferwagen Totalschaden): Außerordentliche Aufwendungen 12.180,00 € an Fuhrpark 12.180,00 €.",
      "Fall 11 (Warenbestand Buchf. 249.800 €, Inventur 2.800 €): Wareneinsatz 247.000,00 € an Warenbestand 267.000,00 €.",
      "Fall 13 (sonst. betr. Aufw. netto 23.480 €, 19 % VSt): Verbindlichkeiten a. LL im Haben 27.941,20 €."
    ],
    "answer": 2,
    "explanation": "Zahlendreher in C! Soll und Haben müssen zwingend ausgeglichen sein: 249.800 – 2.800 = 247.000,00 € auf BEIDEN Seiten (nicht 267.000 € im Haben!)."
  },
  {
    "id": "M4-48",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Umsatzrentabilität & Cashflow-Rate (Rechentest)",
    "prompt": "Ein Restaurant erzielt 800.000 € Umsatz und 48.000 € Jahresgewinn. In der GuV stecken 40.000 € planmäßige Abschreibungen sowie 8.000 € Erträge aus der Auflösung von Rückstellungen. Welche Kennzahlen-Kombination ist <strong style='color:var(--success)'>EXAKT RICHTIG</strong>?",
    "options": [
      "Umsatzrentabilität = 6,0 % | Cashflow = 80.000 € | Cashflow-Rate = 10,0 %",
      "Umsatzrentabilität = 6,0 % | Cashflow = 96.000 € | Cashflow-Rate = 12,0 %",
      "Umsatzrentabilität = 10,0 % | Cashflow = 80.000 € | Cashflow-Rate = 6,0 %",
      "Umsatzrentabilität = 6,0 % | Cashflow = 88.000 € | Cashflow-Rate = 11,0 %"
    ],
    "answer": 0,
    "explanation": "Rechne exakt: Umsatzrentabilität = 48.000 ÷ 800.000 × 100 = 6,0 %. Cashflow = 48.000 (Gewinn) + 40.000 (AfA) – 8.000 (Auflösung Rückst.!) = 80.000 €. Cashflow-Rate = 80.000 ÷ 800.000 × 100 = 10,0 % (solider Richtwert ab 8–10 %!).",
    "formula": "UR = 6,0 % | CF = 48.000 + 40.000 – 8.000 = 80.000 € | CF-Rate = 10,0 %"
  },
  {
    "id": "M4-49",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Effekt: FKQ vs. Verschuldungsgrad",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zur Kapitalstruktur (GK = 200.000 €, EK = 50.000 €, FK = 150.000 €):",
    "statement1": "Bei 50.000 € Eigenkapital und 150.000 € Fremdkapital beträgt die Fremdkapitalquote (FKQ) 75 %, der Hebelfaktor (Verschuldungsgrad V) in der Leverage-Formel jedoch 3 (bzw. 300 %),",
    "statement2": "die Fremdkapitalquote das Fremdkapital ins Verhältnis zum Gesamtkapital setzt (150.000 ÷ 200.000 = 75 %), der Verschuldungsgrad hingegen das Fremdkapital ins Verhältnis zum Eigenkapital setzt (150.000 ÷ 50.000 = 3).",
    "answer": 0,
    "explanation": "Beide Aussagen stimmen exakt und erklären die häufigste Klausurverwechslung zwischen FKQ (FK ÷ GK) und Verschuldungsgrad V (FK ÷ EK)!",
    "formula": "FKQ = 150k ÷ 200k = 75 % | V = FK ÷ EK = 150k ÷ 50k = 3 (= 75 % ÷ 25 %)"
  },
  {
    "id": "M4-50",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: 4 Original-Buchungssätze zuordnen",
    "prompt": "Ordne diese 4 Geschäftsvorfälle aus Aufgabe I ihrem exakt richtigen Buchungssatz (Soll an Haben) zu:",
    "cols": [
      "Bank an Zinserträge",
      "Außerord. Aufw. an Fuhrpark",
      "Bank an Mieterträge (betriebsfremd)",
      "Zinsaufwendungen an Bank"
    ],
    "rows": [
      "Nr. 6: Zinserträge des laufenden Jahres (13.300,00 €) werden auf dem Bankkonto gutgeschrieben.",
      "Nr. 7: Ein Lieferwagen (Buchwert 12.180,00 €) erleidet einen Totalschaden.",
      "Nr. 9: Für ein vermietetes Einfamilienhaus im Betriebsvermögen gehen 7.150,00 € Mieten auf dem Bankkonto ein.",
      "Nr. 12: Das Bankkonto wird mit Bankzinsen in Höhe von 4.320,00 € belastet."
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Nr. 6 = Bank an Zinserträge (13.300 € → NE Ertrag); Nr. 7 = Außerord. Aufw. an Fuhrpark (12.180 € → NE Aufwand); Nr. 9 = Bank an Mieterträge (7.150 € → NE Ertrag); Nr. 12 = Zinsaufwendungen an Bank (4.320 € → BE Grundkosten)."
  },
  {
    "id": "M4-51",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Cashflow-Spezialfälle (Kapitel 5 Finanzkennzahlen)",
    "prompt": "Ordne diese 4 besonders kniffligen Geschäftsvorfälle aus dem Cashflow-Skript exakt ein:",
    "cols": [
      "Zahlungswirksamer Ertrag (+CF)",
      "Zahlungswirksamer Aufwand (–CF)",
      "Zahlungsunwirksamer Aufwand (im ind. CF +)",
      "Zahlungsunwirksamer Ertrag (im ind. CF –)"
    ],
    "rows": [
      "Umsätze auf Ziel, die am 31.12. vom Kunden noch nicht bezahlt wurden (reiner Forderungsaufbau).",
      "Verbrauch von Trockenwaren vom Lager, die bereits im Vorjahr bezahlt wurden.",
      "Buchverlust beim Verkauf einer alten Maschine unter Buchwert.",
      "Steuerrückerstattung des Finanzamts als Gutschrift auf dem Geschäftsbankkonto."
    ],
    "answer": [
      3,
      2,
      2,
      0
    ],
    "explanation": "Unbezahlte Zielumsätze = zahlungsunwirksamer Ertrag (kein Geldfluss!); Verbrauch vorbezahlter Lagerware & Buchverlust aus Anlagenabgang = zahlungsunwirksame Aufwendungen; Bankgutschrift Steuererstattung = zahlungswirksamer Ertrag!"
  },
  {
    "id": "M4-52",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Cashflow-Gegenprobe (Direkt vs. Indirekt)",
    "prompt": "Du willst in der Klausur deinen Cashflow (80.000 €) durch Gegenprobe beider Methoden absichern. Ordne die 4 Schritte logisch:",
    "steps": [
      "1. Direkter Weg: Alle zahlungswirksamen Erträge (500.000 €) minus zahlungswirksame Aufwendungen (420.000 €) = 80.000 €",
      "2. Jahresgewinn für den indirekten Weg prüfen: 500.000 € – 420.000 € – 30.000 € AfA – 10.000 € Rückst. = 40.000 €",
      "3. Indirekte Praktikerformel: 40.000 € Gewinn + 30.000 € AfA + 10.000 € Rückstellungen = 80.000 €",
      "4. Plausibilitäts-Check & Cashflow-Rate: Direkt (80.000 €) = Indirekt (80.000 €) ✓ → 80.000 ÷ 500.000 × 100 = 16,0 %"
    ],
    "explanation": "Wenn direkter und indirekter Cashflow auf den Cent übereinstimmen, ist ein Rechenfehler ausgeschlossen!"
  },
  {
    "id": "M4-53",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Komplettlösung Aufgabe II (Monatliches BE)",
    "prompt": "Bringe die 4 Arbeitsschritte zur vollständigen Lösung von Aufgabe II in die richtige Prüfungs-Reihenfolge:",
    "steps": [
      "1. Neutrale Posten ins NE ausfiltern: Erträge (2.995 + 650 + 1.200 = 4.845 €) minus Aufw. (2.700 €) → NE = +2.145,00 €",
      "2. Kalk. Unternehmerlohn berechnen (3.500 × 1,40 = 4.900 €) und in KK Ertrag sowie BE Kosten eintragen",
      "3. Tanten-Miete (4.000 €) über KK Aufwand neutralisieren und ortsübliche Miete (4.500 €) in KK Ertrag + BE Kosten setzen (KK = +5.400 €)",
      "4. Betriebsergebnis saldieren (35.000 – 39.550 = –4.550 €) und Probe rechnen: +2.145 + 5.400 – 4.550 = +2.995 € = GE ✓"
    ],
    "explanation": "Dieser 4-Schritt-Plan deckt alle Fallen von Aufgabe II (40 % LNK, Tanten-Miete, Abschreibungen/Zinsen als Grundkosten) komplett ab!"
  },
  {
    "id": "M4-54",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Aufgabe I: Alle 4 KLR-Buchungen (6980 an 6990)",
    "prompt": "Welche der folgenden Buchungssätze für die vier kalkulatorischen Kostenarten aus <strong style='color:var(--accent)'>Aufgabe I</strong> sind vollständig korrekt?",
    "options": [
      "6980 Kalkulatorischer Unternehmerlohn 84.000,00 € an 6990 Verrechnete kalkulatorische Kosten 84.000,00 €",
      "6980 Kalkulatorische EK-Zinsen 8.680,00 € an 6990 Verrechnete kalkulatorische Kosten 8.680,00 €",
      "6980 Kalkulatorische Miete 18.000,00 € an 6990 Verrechnete kalkulatorische Kosten 18.000,00 €",
      "6980 Kalkulatorische Abschreibungen 85.500,00 € an 6990 Verrechnete kalkulatorische Kosten 85.500,00 €",
      "6980 Kalkulatorischer Unternehmerlohn 84.000,00 € an Bank 84.000,00 €"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D sind exakt die vier KLR-Buchungen (Summe = 196.180,00 €)! E ist falsch: Kalkulatorische Kosten werden NIEMALS gegen Bank gebucht!"
  },
  {
    "id": "M4-55",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Leverage-Komplettrechnung (GK 400k, GKR 9 %, i 5 %)",
    "prompt": "Neuer Prüfungsfall: Gesamtkapital = 400.000 € (EK = 100.000 €, FK = 300.000 €), Gesamtkapitalrentabilität GKR = 9 %, Fremdkapitalzinssatz i = 5 %. Markiere <strong style='color:var(--accent)'>ALLE</strong> exakt richtigen Werte:",
    "options": [
      "EKQ = 25 % | FKQ = 75 % | Verschuldungsgrad V = 3 (300 %)",
      "Gewinn vor Zinsen (EBIT) = 36.000,00 €",
      "Fremdkapitalzinsen = 15.000,00 € → Jahresgewinn nach Zinsen = 21.000,00 €",
      "Eigenkapitalrentabilität (EKR) = 21,0 % (Probe: 9 % + (9 % – 5 %) × 3 = 21,0 %)",
      "Es liegt ein negativer Leverage-Effekt vor, weil die FKQ über 50 % liegt."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D sind auf den Punkt gerechnet! E ist falsch: Ob der Hebel positiv oder negativ wirkt, entscheidet NICHT die Höhe der FKQ, sondern allein der Vergleich GKR (9 %) > i (5 %) → klar positiver Leverage-Effekt!",
    "formula": "EBIT = 36.000 € | Zinsen = 15.000 € | Gewinn = 21.000 € → EKR = 21,0 %"
  },
  {
    "id": "M4-56",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Direkte vs. Indirekte Cashflow-Methode",
    "prompt": "Finde die <strong style='color:var(--danger)'>EINE fachliche Unwahrheit [A–D]</strong> im Vergleich der beiden Cashflow-Methoden:",
    "segments": [
      {
        "text": "Für die Ermittlung des Cashflows stehen zwei Verfahren zur Verfügung. Die direkte Methode ",
        "key": null
      },
      {
        "text": "stellt zahlungswirksame Erträge den zahlungswirksamen Aufwendungen gegenüber und ist intern sehr anschaulich",
        "key": 0
      },
      {
        "text": ". Sie lässt sich jedoch ",
        "key": null
      },
      {
        "text": "für externe Banken aus einer normalen GuV ohne Zusatzdaten kaum direkt ablesen",
        "key": 1
      },
      {
        "text": ". Deshalb gilt die indirekte Methode (Praktikerformel) ",
        "key": null
      },
      {
        "text": "als Standard in Klausuren und bei externen Jahresabschlussanalysen",
        "key": 2
      },
      {
        "text": ". Aufgrund der unterschiedlichen Startpunkte liefert die indirekte Methode ",
        "key": null
      },
      {
        "text": "stets ein deutlich höheres Ergebnis als die direkte Methode",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 3,
    "explanation": "Fehler in [D]! Beide Verfahren führen bei identischer Datengrundlage ZWINGEND zum exakt gleichen Euro-Ergebnis!"
  },
  {
    "id": "M4-57",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Aufgabe I Komplett-Check",
    "prompt": "Finde die <strong style='color:var(--danger)'>EINE falsche Zuordnung [A–D]</strong> im Abschluss-Check zu Aufgabe I:",
    "segments": [
      {
        "text": "In Aufgabe I erwirtschaftet das Unternehmen 899.500 € Netto-Speisenumsätze (zzgl. 7 % USt im Buchungssatz). Die gesamten Personalkosten im BE ",
        "key": null
      },
      {
        "text": "betragen 390.000 € (319.670 € Bruttolöhne plus 70.330 € AG-Anteil SV)",
        "key": 0
      },
      {
        "text": ". Der ermittelte Wareneinsatz von 247.000 € ",
        "key": null
      },
      {
        "text": "wird in der Ergebnistabelle im Neutralen Aufwand (NE) erfasst",
        "key": 1
      },
      {
        "text": ". Die 4.320 € Fremdkapitalzinsen bleiben im BE und ergeben zusammen mit den 8.680 € kalk. EK-Zinsen ",
        "key": null
      },
      {
        "text": "insgesamt 13.000 € Zinskosten im Betriebsergebnis",
        "key": 2
      },
      {
        "text": ". Am Ende weist das Unternehmen trotz positivem GE (+17.029,24 €) ",
        "key": null
      },
      {
        "text": "einen operativen Betriebsverlust von –32.170,76 € aus",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 1,
    "explanation": "Fehler in [B]! Der Wareneinsatz (247.000 €) sind natürlich betriebsbedingte GRUNDKOSTEN im Betriebsergebnis (BE), niemals Neutraler Aufwand (NE)!"
  }
];
