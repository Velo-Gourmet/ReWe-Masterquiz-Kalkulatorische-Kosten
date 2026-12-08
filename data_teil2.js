window.QUIZ_DATA_TEIL2 = [
  {
    "id": "M2-01",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Zeitliche vs. Sachliche Abgrenzung",
    "prompt": "Beurteile die beiden Aussagen zum Unterschied zwischen zeitlicher und sachlicher Abgrenzung:",
    "statement1": "Die zeitliche Abgrenzung findet ausschließlich innerhalb der Finanzbuchhaltung (Jahresabschluss) statt und ordnet Aufwendungen und Erträge nach dem Prinzip der Periodengerechtigkeit dem richtigen Geschäftsjahr zu.",
    "statement2": "Die sachliche Abgrenzung trennt innerhalb derselben Abrechnungsperiode betriebsbedingte Vorgänge (BE) von neutralen Vorgängen (NE) und schlägt die Brücke von der FiBu zur KLR.",
    "answer": 2,
    "explanation": "Beide Aussagen sind exakt richtig! Zeitlich = WANN (welches Geschäftsjahr? → innerhalb FiBu/GuV/Bilanz); Sachlich = WAS (gehört es zum Betriebszweck? → zwischen FiBu und KLR)."
  },
  {
    "id": "M2-02",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "ARAP vs. Anzahlungen (Klausurfalle!)",
    "prompt": "Prüfe diese beiden Aussagen zur zeitlichen Abgrenzung beim Jahresabschluss (31.12.):",
    "statement1": "Ein aktiver Rechnungsabgrenzungsposten (ARAP) setzt zwingend eine Ausgabe vor dem Abschlussstichtag voraus, die Aufwand für eine bestimmte Zeit nach dem Stichtag darstellt (z. B. im Dezember bezahlte Kfz-Versicherung für das Folgejahr).",
    "statement2": "Bestellt ein Restaurant im Dezember Wein für 2.500,00 € und zahlt vorab, während die Lieferung erst am 17.01. erfolgt, handelt es sich streng genommen um eine geleistete Anzahlung und nicht um einen klassischen zeitraumbezogenen ARAP.",
    "answer": 2,
    "explanation": "Beide Aussagen sind Gold wert für die Klausur! Ein ARAP nach § 250 HGB erfordert einen bestimmten ZEITRAUM (Miete, Versicherung, Zinsen). Warenvorauszahlungen ohne Zeitraumbindung laufen über geleistete/erhaltene Anzahlungen."
  },
  {
    "id": "M2-03",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Rückstellungen vs. sonst. Verb.",
    "prompt": "Vergleiche sonstige Verbindlichkeiten und Rückstellungen im Rahmen der zeitlichen Abgrenzung (AB 7):",
    "statement1": "Bei beiden Posten liegt der Aufwand wirtschaftlich bereits im alten Geschäftsjahr (Jahr 01), während die zugehörige Auszahlung/Ausgabe erst im neuen Jahr (Jahr 02) erfolgt.",
    "statement2": "Der entscheidende Unterschied liegt darin, dass bei einer Rückstellung Höhe und/oder Fälligkeit der künftigen Zahlung am Bilanzstichtag noch ungewiss sind (z. B. laufender Arbeitsgerichtsprozess), während sie bei sonstigen Verbindlichkeiten feststehen.",
    "answer": 2,
    "explanation": "Beide Aussagen sind perfekt zutreffend! Aufwand Jahr 01 / Ausgabe Jahr 02: Betrag & Fälligkeit sicher → Sonstige Verbindlichkeiten; Betrag und/oder Fälligkeit ungewiss → Rückstellungen."
  },
  {
    "id": "M2-04",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Kriterien von BE und NE",
    "prompt": "Beurteile die logischen Verknüpfungen (UND vs. ODER) bei Betriebsergebnis und Neutralem Ergebnis:",
    "statement1": "Damit ein Wertfluss ins Betriebsergebnis (BE) einfließt, müssen alle drei Kriterien KUMULATIV erfüllt sein: betriebsbedingt UND periodengerecht UND ordentlich.",
    "statement2": "Damit ein Posten im Neutralen Ergebnis (NE) abgegrenzt wird, müssen ebenfalls alle drei Gegenmerkmale (betriebsfremd, periodenfremd UND außerordentlich) gleichzeitig vorliegen.",
    "answer": 0,
    "explanation": "Aussage I ist richtig (alle 3 Kriterien müssen zusammen erfüllt sein!). Aussage II ist FALSCH: Für das Neutrale Ergebnis reicht bereits EIN einziges der drei Kriterien („1 von 3 reicht!“)."
  },
  {
    "id": "M2-05",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 1a: Hotel A vs. Hotel B",
    "prompt": "Auf AB 1a stehen Hotel A (GE –30.420 €) und Hotel B (GE +21.200 €) zur Betriebsübernahme. Beurteile beide Analyse-Aussagen:",
    "statement1": "Obwohl Hotel A laut GuV einen Verlust von –30.420 € ausweist, erwirtschaftet es nach Bereinigung der Einmaleffekte (GewSt-Nachzahlung 27.100 €, Verlust Anlagenverkauf 31.200 €, Gewinn Anlagenverkauf 2.300 €) ein höheres Betriebsergebnis (+25.580 €) als Hotel B (+20.500 €).",
    "statement2": "Die Abschreibungen (22.100 €) und Fremdkapitalzinsen (17.500 €) von Hotel A werden in AB 1a als neutrale Aufwendungen abgegrenzt, weil sie nicht durch Barzahlung entstehen.",
    "answer": 0,
    "explanation": "Aussage I ist exakt richtig! Hotel A: NE = +2.300 – 27.100 – 31.200 = –56.000 € → BE = –30.420 – (–56.000) = +25.580 €. Hotel B: NE = +700 € (Finanzanlagen) → BE = 21.200 – 700 = +20.500 €. Aussage II ist falsch: Planmäßige AfA und FK-Zinsen sind (ohne abweichende kalk. Angaben) normale betriebsbedingte Grundkosten!",
    "formula": "Hotel A: BE = 1.054.800 – 1.029.220 = +25.580 € | Hotel B: BE = 1.002.100 – 981.600 = +20.500 €"
  },
  {
    "id": "M2-06",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 7: Richtig/Falsch-Fallen",
    "prompt": "Prüfe diese beiden klassischen Klausurfallen direkt aus AB 7 (Aufgabe 6):",
    "statement1": "Ein Wareneinkauf hat nicht in jedem Fall sofort Einfluss auf GE und BE, da eingekaufte Lagerware erst bei ihrem Verbrauch (Wareneinsatz) erfolgswirksam wird.",
    "statement2": "Außerplanmäßige Abschreibungen (z. B. wegen Totalschaden) beeinflussen zwar das Gesamtergebnis (GE), nicht jedoch das Betriebsergebnis (BE).",
    "answer": 2,
    "explanation": "Beide Aussagen sind richtig! Wareneinkauf auf Lager = Aktivtausch (`Warenbestand an Bank/Verb.`), erst der Wareneinsatz wirkt auf GE & BE. Außerplanmäßige Abschreibungen sind außerordentlich → NE und GE, niemals BE."
  },
  {
    "id": "M2-07",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "5 Arten der zeitlichen Abgrenzung",
    "prompt": "Welcher der folgenden Posten gehört <strong style='color:var(--danger)'>NICHT</strong> zu den fünf klassischen Arten der zeitlichen Abgrenzung (AB 7)?",
    "options": [
      "Aktiver Rechnungsabgrenzungsposten (ARAP)",
      "Passiver Rechnungsabgrenzungsposten (PRAP)",
      "Kalkulatorische Abschreibungen (Wiederbeschaffungswert)",
      "Rückstellungen (Aufwand Jahr 01, Ausgabe Jahr 02 in Höhe/Fälligkeit ungewiss)"
    ],
    "answer": 2,
    "explanation": "Kalkulatorische Abschreibungen gehören zur SACHLICHEN Abgrenzung (kostenrechnerische Korrekturen in der KLR), nicht zur zeitlichen Abgrenzung im Jahresabschluss! Die 5 zeitlichen Abgrenzungen sind: ARAP, PRAP, sonst. Forderungen, sonst. Verbindlichkeiten, Rückstellungen."
  },
  {
    "id": "M2-08",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 7: Aufgabe 6 Fallen",
    "prompt": "Welche der folgenden Aussagen aus AB 7 (Aufgabe 6) ist <strong style='color:var(--danger)'>FALSCH</strong>?",
    "options": [
      "Das Gesamtergebnis (GE) kann auch als „Gewinn“ oder „Verlust“ (Jahresüberschuss/-fehlbetrag) bezeichnet werden.",
      "Planmäßige Abschreibungen haben (ohne abweichende kalkulatorische AfA) Einfluss auf das Betriebsergebnis (BE).",
      "Leasingaufwand für betrieblich genutzte Fahrzeuge hat Einfluss auf das GE und das BE.",
      "Erhaltene Anzahlungen von Kunden haben sofort Einfluss auf das GE und das BE."
    ],
    "answer": 3,
    "explanation": "Falsch! Erhaltene Anzahlungen sind ein passives Bestandskonto (Verbindlichkeit gegenüber Kunden) und damit absolut erfolgsneutral – kein Einfluss auf GE oder BE!"
  },
  {
    "id": "M2-09",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 3: Ergebnistabelle",
    "prompt": "In AB 3 (Ergebnistabelle) stehen folgende Positionen. Welcher Posten gehört <strong style='color:var(--danger)'>NICHT</strong> ins Neutrale Ergebnis (NE), sondern als Grundkosten ins Betriebsergebnis (BE)?",
    "options": [
      "Erträge aus der Auflösung von Rückstellungen (12.000,00 €)",
      "Laufende Gewerbesteuer (18.700,00 €)",
      "Aufwand aus Feuerschaden (34.200,00 €)",
      "Verlust aus Wertpapierverkauf (4.200,00 €)"
    ],
    "answer": 1,
    "explanation": "Treffer! Die laufende Gewerbesteuer (18.700 €) ist eine reguläre betriebliche Steuer → Grundkosten im BE! (Nur Gewerbesteuer-Nachzahlungen oder -Erstattungen für VORJAHRE sind periodenfremd und neutral!). Auflösung von Rückstellungen ist periodenfremd, Feuerschaden außerordentlich, Wertpapierverlust betriebsfremd."
  },
  {
    "id": "M2-10",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 7: Aufgabe 6 Fallen",
    "prompt": "Welche der folgenden Behauptungen über neutrale Vorgänge und Zinserträge ist <strong style='color:var(--danger)'>UNZUTREFFEND</strong>?",
    "options": [
      "Gewerbesteuer-Erstattungen für das Vorjahr beeinflussen das GE und das NE, aber nicht das BE.",
      "Gewinne aus dem Verkauf gebrauchter Sachanlagen beeinflussen das GE und das NE, aber nicht das BE.",
      "Zinserträge der Bank in einem Hotelbetrieb beeinflussen das NE und das BE.",
      "Neutrale Vorgänge werden in der Abgrenzungsrechnung (NE) sachlich vom Betriebsergebnis getrennt."
    ],
    "answer": 2,
    "explanation": "Falsch! Zinserträge aus Geldanlagen sind in einem Hotel-/Gastrobetrieb betriebsfremd → sie beeinflussen das GE und das NE, aber NIEMALS das BE!"
  },
  {
    "id": "M2-11",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "Zweck der zeitlichen Abgrenzung",
    "prompt": "Welche Aussage zum Zweck der zeitlichen Abgrenzung in Bezug auf Bilanz und GuV ist <strong style='color:var(--danger)'>FALSCH</strong>?",
    "options": [
      "Sie sichert die periodengerechte Erfolgsermittlung in der GuV gemäß den Grundsätzen ordnungsmäßiger Buchführung (GoB).",
      "Sie stellt sicher, dass Vermögens- und Schuldpositionen (z. B. sonstige Forderungen, PRAP, Rückstellungen) zum Bilanzstichtag vollständig ausgewiesen werden.",
      "Ohne zeitliche Abgrenzung würden bloße Zahlungstermine (Banküberweisungen im Dezember/Januar) den Jahresgewinn willkürlich verzerren.",
      "Sie ersetzt die sachliche Abgrenzung, sodass nach der zeitlichen Abgrenzung automatisch das reine Betriebsergebnis in der GuV steht."
    ],
    "answer": 3,
    "explanation": "Falsch! Auch nach perfekter zeitlicher Abgrenzung enthält die GuV weiterhin betriebsfremde und außerordentliche Posten (z. B. Spenden, Unfallschäden) – fürs Betriebsergebnis bleibt die sachliche Abgrenzung zwingend nötig."
  },
  {
    "id": "M2-12",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Geschäftsvorfälle",
    "prompt": "In AB 5 (Sachliche Abgrenzung) werden 10 Geschäftsvorfälle gebucht und in einer Ergebnistabelle ausgewertet. Welcher Wert in dieser Liste ist <strong style='color:var(--danger)'>FALSCH</strong> berechnet?",
    "options": [
      "Nr. 1: Barzahlung Kfz-Reparatur 357,00 € brutto → 300,00 € Aufwand/Kosten (BE) + 57,00 € Vorsteuer.",
      "Nr. 6: Bruttolohn 13.000,00 € + AG-Anteil SV 2.600,00 € → 15.600,00 € Personalaufwand/Kosten (BE).",
      "Nr. 9: Ausgangsrechnungen F&B 44.434,60 € brutto (bei 19 %) → 37.340,00 € Netto-Umsatzerlöse (BE).",
      "Nr. 10: Warenbestand Buchführung 14.280,00 €, Inventur 1.915,00 € → 16.195,00 € Wareneinsatz (BE)."
    ],
    "answer": 3,
    "explanation": "Rechenfalle in D! Der Wareneinsatz ist Buchbestand MINUS Inventurbestand (nicht plus!): 14.280,00 € – 1.915,00 € = 12.365,00 €!",
    "formula": "Wareneinsatz = 14.280,00 € – 1.915,00 € = 12.365,00 €"
  },
  {
    "id": "M2-13",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "Kontrollgleichung GE / NE / BE",
    "prompt": "Welche Aussage zur mathematischen Beziehung zwischen Gesamtergebnis (GE), Neutralem Ergebnis (NE) und Betriebsergebnis (BE) gilt <strong style='color:var(--success)'>AUSNAHMSLOS IMMER</strong> (ohne separate KK-Spalte)?",
    "options": [
      "Das Gesamtergebnis ist stets höher als das Betriebsergebnis.",
      "Es gilt immer exakt: GE = BE + NE (bzw. BE = GE – NE).",
      "Ein positives Gesamtergebnis garantiert immer ein positives Betriebsergebnis.",
      "Wenn das Neutrale Ergebnis negativ ist, muss das Gesamtergebnis zwingend ein Verlust sein."
    ],
    "answer": 1,
    "explanation": "Nur B gilt ausnahmslos! Gegenbeispiel zu A/C: In AB 3 und AB 1a (Hotel A) ist das GE negativ, das BE aber stark positiv! Gegenbeispiel zu D: In AB 4 Monat 2 ist NE = –12.000 €, BE = +25.700 € → GE = +13.700 € (Gewinn!).",
    "formula": "GE = BE + NE  ⇔  BE = GE – NE  ⇔  NE = GE – BE"
  },
  {
    "id": "M2-14",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "AB 7: Funktion des BE",
    "prompt": "Warum ist die Aussage aus AB 7 (6e) „Das Betriebsergebnis erfüllt u. a. auch eine interne Funktion“ <strong style='color:var(--success)'>FALSCH</strong>?",
    "options": [
      "Weil das Betriebsergebnis gar keine interne Funktion hat, sondern nur dem Finanzamt dient.",
      "Weil das Betriebsergebnis AUSSCHLIESSLICH interne Funktionen erfüllt (die Formulierung „u. a. auch“ impliziert fälschlich zusätzliche externe Pflichtfunktionen).",
      "Weil das Betriebsergebnis nur einmal alle fünf Jahre berechnet wird.",
      "Weil das Betriebsergebnis stets identisch mit dem steuerlichen Gewinn ist."
    ],
    "answer": 1,
    "explanation": "Genau so wurde es auf AB 7 geprüft! Das GE (FiBu) erfüllt externe (und interne) Funktionen; das BE (KLR) erfüllt AUSSCHLIESSLICH interne Funktionen."
  },
  {
    "id": "M2-15",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "AB 3: Gesamtauswertung",
    "prompt": "In AB 3 beträgt das Gesamtergebnis –3.600,00 € (Aufw. 422.600 € vs. Ertr. 419.000 €). Nach sachlicher Abgrenzung (NE-Ertr.: Aufl. Rückst. 12.000 €; NE-Aufw.: Spenden 3.200 €, Verlust Anlagenverkauf 16.100 €, Feuerschaden 34.200 €, Verlust Wertpapierverkauf 4.200 €) gilt <strong style='color:var(--success)'>EXAKT</strong>:",
    "options": [
      "NE = –45.700,00 € und BE = +42.100,00 € (operativ kerngesund, Verlust im GE nur durch Sondereffekte).",
      "NE = –64.400,00 € und BE = +60.800,00 €, weil auch die laufende Gewerbesteuer (18.700 €) immer neutral ist.",
      "NE = +45.700,00 € und BE = –49.300,00 € (schwere operative Krise).",
      "NE = –57.700,00 € und BE = +54.100,00 €, weil die Auflösung von Rückstellungen immer zum BE zählt."
    ],
    "answer": 0,
    "explanation": "Exakt gerechnet! NE = 12.000 – (3.200 + 16.100 + 34.200 + 4.200) = 12.000 – 57.700 = –45.700 €. BE = 407.000 – (31.500 + 89.100 + 10.600 + 18.700 + 215.000) = 407.000 – 364.900 = +42.100 €. Probe: +42.100 + (–45.700) = –3.600 € = GE ✓!",
    "formula": "NE = 12.000 – 57.700 = –45.700 € | BE = 407.000 – 364.900 = +42.100 €"
  },
  {
    "id": "M2-16",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Bruttolohn-Rechnung",
    "prompt": "In AB 5 (Nr. 6) beträgt der Bruttolohn 13.000,00 €. Im Folgemonat werden 2.480,00 € LSt an das Finanzamt und 5.470,00 € gesamte SV-Beiträge an die Krankenkasse überwiesen; der AG-Anteil SV beträgt 2.600,00 €. Welcher Nettolohn wird an die Mitarbeiter ausgezahlt?",
    "options": [
      "5.050,00 € (13.000 – 2.480 – 5.470)",
      "7.650,00 € (weil vom Bruttolohn nur LSt 2.480 € und AN-Anteil SV 2.870 € abgezogen werden)",
      "10.520,00 € (weil SV-Beiträge stets komplett vom Arbeitgeber getragen werden)",
      "7.920,00 € (13.000 – 2.480 – 2.600)"
    ],
    "answer": 1,
    "explanation": "Klassische Bruttolohn-Falle! Die 5.470,00 € an die Krankenkasse enthalten AG-Anteil (2.600 €) UND AN-Anteil → AN-Anteil = 5.470 – 2.600 = 2.870 €. Vom Bruttolohn (13.000 €) gehen ab: LSt (2.480 €) + AN-SV (2.870 €) = 5.350 € → Nettolohn = 7.650,00 €!",
    "formula": "AN-SV = 5.470 – 2.600 = 2.870 € → Nettolohn = 13.000 – 2.480 – 2.870 = 7.650,00 €"
  },
  {
    "id": "M2-17",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "AB 6: Rückwärtsrechnen Nr. 1",
    "prompt": "AB 6, Aufgabe 1: Gegeben sind Kosten 52.300 €, Erträge 80.630 €, neutrale Aufwendungen 9.990 € und Leistungen 69.700 € (keine kalk. Kosten). Welche Werte für GE und NE ergeben sich <strong style='color:var(--success)'>ZWINGEND</strong>?",
    "options": [
      "GE = +18.340,00 € und NE = +940,00 €",
      "GE = +28.330,00 € und NE = –9.990,00 €",
      "GE = +18.340,00 € und NE = –940,00 €",
      "GE = +38.320,00 € und NE = +20.920,00 €"
    ],
    "answer": 0,
    "explanation": "Schritt für Schritt: Gesamtaufwendungen = Kosten (52.300) + neutr. Aufw. (9.990) = 62.290 €. GE = Erträge (80.630) – Aufwendungen (62.290) = +18.340 €. Neutrale Erträge = Erträge (80.630) – Leistungen (69.700) = 10.930 €. NE = 10.930 – 9.990 = +940 €. Probe: BE (69.700 – 52.300 = 17.400) + NE (940) = 18.340 € = GE ✓!",
    "formula": "Aufw = 52.300 + 9.990 = 62.290 → GE = 18.340 € | NE-Ertr = 10.930 → NE = +940 €"
  },
  {
    "id": "M2-18",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "AB 6: Rückwärtsrechnen Nr. 3",
    "prompt": "AB 6, Aufgabe 3: Gegeben sind neutrale Erträge 11.850 €, Aufwendungen 91.250 €, Leistungen 70.600 € und neutrale Aufwendungen 150 €. Welche Kombination für BE und GE ist <strong style='color:var(--success)'>EXAKT RICHTIG</strong>?",
    "options": [
      "BE = –20.500,00 € und GE = –8.800,00 €",
      "BE = –20.650,00 € und GE = –8.950,00 €",
      "BE = –8.800,00 € und GE = –20.500,00 €",
      "BE = +20.500,00 € und GE = +8.800,00 €"
    ],
    "answer": 0,
    "explanation": "Kosten = Aufwendungen (91.250) – neutr. Aufw. (150) = 91.100 €. BE = Leistungen (70.600) – Kosten (91.100) = –20.500 €. Gesamterträge = Leistungen (70.600) + neutr. Ertr. (11.850) = 82.450 €. GE = 82.450 – 91.250 = –8.800 €. Probe: BE (–20.500) + NE (11.850 – 150 = +11.700) = –8.800 € ✓!",
    "formula": "Kosten = 91.100 → BE = –20.500 € | Erträge = 82.450 → GE = –8.800 €"
  },
  {
    "id": "M2-19",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 1a: Übernahmeentscheidung",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zur Betriebsübernahme in AB 1a:",
    "statement1": "Aus rein kostenrechnerischer Sicht ist Hotel A (GE –30.420 €) gegenüber Hotel B (GE +21.200 €) operativ attraktiver,",
    "statement2": "Hotel A nach Abzug der einmaligen Sondereffekte ein höheres Betriebsergebnis (+25.580 €) erzielt als Hotel B (+20.500 €).",
    "answer": 0,
    "explanation": "Beide Aussagen sind richtig und kausal exakt verknüpft! Genau das ist die Kernbotschaft von AB 1a: Wer nur auf die GuV (GE) schaut, trifft eine Fehlentscheidung."
  },
  {
    "id": "M2-20",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Zeitliche Abgrenzung (PRAP)",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität:",
    "statement1": "Überweist ein Mieter am 20.12.2026 die Geschäftsmiete für Januar 2027 (800,00 €), muss der Vermieter zum 31.12.2026 einen Passiven Rechnungsabgrenzungsposten (PRAP) bilden,",
    "statement2": "die Einnahme bereits im alten Jahr (2026) erfolgt, der zugehörige Ertrag wirtschaftlich aber erst ins neue Geschäftsjahr (2027) gehört.",
    "answer": 0,
    "explanation": "Perfekt! Einnahme im alten Jahr, Ertrag im neuen Jahr (zeitraumbezogen) = Lehrbuchfall für den Passiven Rechnungsabgrenzungsposten (PRAP)."
  },
  {
    "id": "M2-21",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Rückstellungen (AB 7)",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität:",
    "statement1": "Wenn sich ein arbeitsgerichtlicher Prozess mit einem ehemaligen Mitarbeiter von November 2026 bis April 2027 hinzieht, bildet das Unternehmen zum 31.12.2026 eine Rückstellung,",
    "statement2": "bereits am 31.12.2026 sowohl der genaue Euro-Betrag des Urteils als auch der exakte Zahlungstag verbindlich feststehen.",
    "answer": 2,
    "explanation": "Teil 1 ist richtig (Rückstellung wird gebildet, weil der Grund im alten Jahr liegt). Teil 2 ist FALSCH: Gerade WEIL Höhe und/oder Fälligkeit noch UNGEWISS sind, wird eine Rückstellung gebildet (stünden sie fest, wäre es eine sonstige Verbindlichkeit)."
  },
  {
    "id": "M2-22",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Ergebnisinterpretation",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zum Ergebnis von AB 5 (GE +5.525 €, NE +10.350 €, BE –4.825 €):",
    "statement1": "In AB 5 täuscht das positive Gesamtergebnis (+5.525,00 €) über ein tiefrotes operatives Kerngeschäft (BE –4.825,00 €) hinweg,",
    "statement2": "der einmalige Verkauf eines voll abgeschriebenen Oldtimers (+22.800,00 €) als außerordentlicher neutraler Ertrag den Totalschaden (–12.500,00 €) und den Betriebsverlust (–4.825,00 €) überkompensiert.",
    "answer": 0,
    "explanation": "Beide Aussagen sind richtig und kausal absolut treffend! Ohne den Oldtimer-Verkauf wäre das Unternehmen massiv in den roten Zahlen.",
    "formula": "NE = (22.800 + 150) – (100 + 12.500) = +10.350 € | BE = 37.340 – 42.165 = –4.825 € → GE = +5.525 €"
  },
  {
    "id": "M2-23",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Neutrale Vorgänge & GE",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität:",
    "statement1": "Neutrale Vorgänge (wie Spenden oder Brandschäden) haben keinerlei Einfluss auf das Gesamtergebnis (GE),",
    "statement2": "neutrale Vorgänge aus der Kosten- und Leistungsrechnung herausgefiltert werden, um das reine Betriebsergebnis (BE) nicht zu verfälschen.",
    "answer": 3,
    "explanation": "Teil 1 ist FALSCH! Neutrale Vorgänge haben SEHR WOHL Einfluss auf das Gesamtergebnis (GE / GuV) – sie haben nur keinen Einfluss auf das Betriebsergebnis (BE). Teil 2 ist richtig."
  },
  {
    "id": "M2-24",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Mitarbeiterdarlehenszinsen",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zu AB 5, Nr. 7 (150 € Zinsen für ein Mitarbeiterdarlehen):",
    "statement1": "Die berechneten 150,00 € Zinsen für ein gewährtes Mitarbeiterdarlehen werden im Neutralen Ergebnis (NE) als neutraler Ertrag erfasst,",
    "statement2": "das Unternehmen zum 31.12. für noch nicht bezahlte Dezember-Stromrechnungen sonstige Verbindlichkeiten passiviert.",
    "answer": 1,
    "explanation": "Klassische „Beide wahr, Verknüpfung FALSCH“-Falle! Aussage 1 stimmt (Kreditvergabe/Zinsertrag ist im Gastronomiebetrieb betriebsfremd → NE), Aussage 2 stimmt ebenfalls – aber die Stromrechnung hat logisch null Zusammenhang mit dem Mitarbeiterdarlehen!"
  },
  {
    "id": "M2-25",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 7: Die 5 zeitlichen Abgrenzungen",
    "prompt": "Ordne die 4 klassischen Jahr-01/Jahr-02-Muster aus AB 7 (Aufgabe 2) der exakten zeitlichen Abgrenzungsart zu:",
    "cols": [
      "ARAP",
      "PRAP",
      "sonst. Forderung",
      "sonst. Verbindlichkeit"
    ],
    "rows": [
      "Jahr 01: Aufwand | Jahr 02: Ausgabe (Betrag & Fälligkeit sicher, z. B. Dez.-Stromrechnung)",
      "Jahr 01: Einnahme | Jahr 02: Ertrag (z. B. im Dez. erhaltene Januarmiete)",
      "Jahr 01: Ertrag | Jahr 02: Einnahme (z. B. im Dez. verdiente Zinsen, Gutschrift im Jan.)",
      "Jahr 01: Ausgabe | Jahr 02: Aufwand (z. B. im Dez. bezahlte Kfz-Versicherung fürs Folgejahr)"
    ],
    "answer": [
      3,
      1,
      2,
      0
    ],
    "explanation": "Aufwand 01 / Ausgabe 02 = sonst. Verbindlichkeit; Einnahme 01 / Ertrag 02 = PRAP; Ertrag 01 / Einnahme 02 = sonst. Forderung; Ausgabe 01 / Aufwand 02 = ARAP. (Ist bei Aufwand 01 / Ausgabe 02 die Höhe/Fälligkeit ungewiss → Rückstellung!)"
  },
  {
    "id": "M2-26",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 4: Lückentabelle GE / NE / BE",
    "prompt": "Berechne aus AB 4 jeweils die fehlende Zahl (Formel: GE = NE + BE) und ordne jeder Zeile das richtige Ergebnis zu:",
    "cols": [
      "+24.080,00 €",
      "+7.400,00 €",
      "+18.270,00 €",
      "+6.700,00 €"
    ],
    "rows": [
      "Monat 1: NE = +1.000,00 €, BE = +23.080,00 € → Gesucht: GE",
      "Monat 3: GE = +4.580,00 €, BE = –2.820,00 € → Gesucht: NE",
      "Monat 4: GE = +10.200,00 €, NE = –8.070,00 € → Gesucht: BE",
      "Monat 5: GE = –20.800,00 €, NE = –27.500,00 € → Gesucht: BE"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "M1: 1.000 + 23.080 = +24.080 €; M3: 4.580 – (–2.820) = +7.400 €; M4: 10.200 – (–8.070) = +18.270 €; M5: –20.800 – (–27.500) = +6.700 € (Minus mal Minus = Plus!).",
    "formula": "Vorzeichen-Falle: GE – (–NE) = GE + NE!"
  },
  {
    "id": "M2-27",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Die 3 Kategorien neutraler Vorgänge",
    "prompt": "Ordne jeden neutralen Vorgang exakt seiner treffendsten Kategorie im Abgrenzungsbereich zu:",
    "cols": [
      "Betriebsfremd",
      "Periodenfremd",
      "Außerordentlich",
      "Betriebsbedingt (kein NE!)"
    ],
    "rows": [
      "Gewerbesteuer-Nachzahlung für vergangene Geschäftsjahre aufgrund einer Betriebsprüfung (27.100 €).",
      "Unversicherter Feuerschaden im Lager (34.200 €) bzw. Totalschaden am Lieferwagen (12.500 €).",
      "Spende an Unicef (100 €) oder Kursverlust aus dem Verkauf von Wertpapieren (4.200 €).",
      "Laufende planmäßige Abschreibung auf betrieblich genutzte Küchengeräte (ohne kalk. AfA)."
    ],
    "answer": [
      1,
      2,
      0,
      3
    ],
    "explanation": "GewSt-Nachzahlung Vorjahre = periodenfremd; Feuer-/Totalschaden = außerordentlich; Spende/Wertpapiere = betriebsfremd; laufende planmäßige AfA = betriebsbedingt (Grundkosten)."
  },
  {
    "id": "M2-28",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 3: Zuordnung in der Ergebnistabelle",
    "prompt": "Ordne diese vier Konten aus AB 3 der exakt richtigen Zielspalte neben dem GE zu:",
    "cols": [
      "NE: Neutrale Aufwendungen",
      "NE: Neutrale Erträge",
      "BE: Kosten",
      "BE: Leistungen"
    ],
    "rows": [
      "Erträge aus der Auflösung von Rückstellungen (12.000,00 €)",
      "Verlust aus Anlagenverkauf (16.100,00 €)",
      "Laufende Gewerbesteuer (18.700,00 €)",
      "Umsatzerlöse (407.000,00 €)"
    ],
    "answer": [
      1,
      0,
      2,
      3
    ],
    "explanation": "Auflösung von Rückstellungen = periodenfremder neutraler Ertrag; Verlust Anlagenverkauf = außerordentlicher neutraler Aufwand; laufende GewSt = BE Kosten; Umsatzerlöse = BE Leistungen."
  },
  {
    "id": "M2-29",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Ergebnistabelle prüfen",
    "prompt": "Ordne vier Positionen aus AB 5 exakt ihrer Spalte (NE vs. BE) zu:",
    "cols": [
      "NE: Neutrale Aufwendungen",
      "NE: Neutrale Erträge",
      "BE: Kosten",
      "BE: Leistungen"
    ],
    "rows": [
      "Verkauf des abgeschriebenen Oldtimers für 22.800,00 € netto",
      "Kfz-Reparatur für den betrieblichen Lieferwagen (300,00 € netto)",
      "Totalschaden am Lieferwagen mit Buchwert 12.500,00 €",
      "Ausgangsrechnungen F&B (37.340,00 € netto)"
    ],
    "answer": [
      1,
      2,
      0,
      3
    ],
    "explanation": "Oldtimer-Verkauf = NE Ertrag (a.o./betriebsfremd); laufende Kfz-Reparatur = BE Kosten; Totalschaden = NE Aufwand (a.o.); F&B-Umsätze = BE Leistungen."
  },
  {
    "id": "M2-30",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 7: Richtig/Falsch-Blitzcheck",
    "prompt": "Bewerte diese vier Klausuraussagen (AB 7, Aufgabe 6) eindeutig als RICHTIG oder FALSCH:",
    "cols": [
      "Aussage ist RICHTIG",
      "Aussage ist FALSCH"
    ],
    "rows": [
      "Neutrale Vorgänge werden im GE (Gesamtergebnis) sachlich abgegrenzt.",
      "F&B-Umsätze haben Einfluss auf das GE und das BE.",
      "Gewinne aus Anlagenverkäufen haben Einfluss auf das GE und das BE.",
      "Leasingaufwand für betriebliche Anlagen hat Einfluss auf das GE und das BE."
    ],
    "answer": [
      1,
      0,
      1,
      0
    ],
    "explanation": "1 FALSCH (sachliche Abgrenzung findet im Abgrenzungsbereich/NE statt, nicht im GE); 2 RICHTIG; 3 FALSCH (nur GE & NE, nicht BE); 4 RICHTIG."
  },
  {
    "id": "M2-31",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Sachliche Abgrenzung durchführen",
    "prompt": "Bringe die 4 Arbeitsschritte zur Erstellung einer Ergebnistabelle (ohne kalk. Kosten) in die exakte Reihenfolge:",
    "steps": [
      "1. Übernahme aller Erfolgskonten (Klassen 5–7, netto, keine Bestandskonten!) in die Spalten des Gesamtergebnisses (GE)",
      "2. Prüfung jedes Postens auf die 3 Kriterien (betriebsbedingt, periodengerecht, ordentlich) und Aussortierung neutraler Posten ins NE",
      "3. Übertrag der verbleibenden betriebstypischen Aufwendungen und Erträge als Kosten und Leistungen ins Betriebsergebnis (BE)",
      "4. Summen- und Saldenbildung aller Spalten sowie Pflicht-Kontrollrechnung: BE + NE = GE"
    ],
    "explanation": "Immer erst Erfolgskonten ins GE → dann sachlich filtern (NE vs. BE) → Summen/Salden ziehen → zwingend die Probe BE + NE = GE rechnen!"
  },
  {
    "id": "M2-32",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Zeitliche Abgrenzung eines ARAP",
    "prompt": "Am 01.12.2026 überweist ein Hotel 2.400,00 € Kfz-Versicherung für das komplette Jahr 2027. Ordne die 4 Buchungsschritte über den Jahreswechsel chronologisch:",
    "steps": [
      "01.12.2026 (Zahlung): Buchung des Zahlungsabgangs (z. B. Versicherungsaufwand 2.400 € an Bank 2.400 €)",
      "31.12.2026 (Abschlussbuchung): Ausbuchung des 2027-Aufwands auf ARAP (ARAP 2.400 € an Versicherungsaufwand 2.400 €)",
      "31.12.2026 (Jahresabschluss): Ausweis des ARAP auf der Aktivseite der Bilanz; GuV 2026 bleibt mit 0 € unberührt",
      "01.01.2027 (Auflösung im neuen Jahr): Umwandlung in Aufwand des neuen Jahres (Versicherungsaufwand 2.400 € an ARAP 2.400 €)"
    ],
    "explanation": "So funktioniert die periodengerechte ARAP-Abgrenzung über den Jahreswechsel nach § 250 Abs. 1 HGB."
  },
  {
    "id": "M2-33",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "AB 6: Rückwärtsrechnung Aufgabe 2",
    "prompt": "AB 6, Aufgabe 2: Gegeben sind Aufwendungen (91.250 €), neutrale Erträge (3.100 €), Kosten (78.980 €) und Erträge (113.450 €). Bringe die Rechenschritte zu BE (+31.370 €) und NE (–9.170 €) in die logische Reihenfolge:",
    "steps": [
      "Betriebliche Leistungen berechnen: Gesamterträge (113.450 €) – neutrale Erträge (3.100 €) = 110.350 €",
      "Neutrale Aufwendungen berechnen: Gesamtaufwendungen (91.250 €) – Kosten (78.980 €) = 12.270 €",
      "Betriebsergebnis (BE) und Neutrales Ergebnis (NE) saldieren: BE = 110.350 – 78.980 = +31.370 €; NE = 3.100 – 12.270 = –9.170 €",
      "Kontrollprobe gegen das GE: BE (+31.370 €) + NE (–9.170 €) = +22.200 € = GE (113.450 – 91.250 €) ✓"
    ],
    "explanation": "Mit dieser 4-Schritt-Methode löst du jede Rückwärtsaufgabe vom Typ AB 6 in unter 60 Sekunden absolut fehlerfrei!",
    "formula": "BE = +31.370 € | NE = –9.170 € | GE = +22.200 €"
  },
  {
    "id": "M2-34",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Rückstellung über den Jahreswechsel",
    "prompt": "Ein Rechtsstreit beginnt im November 2026 und endet im April 2027 mit einer Zahlung. Ordne die 4 bilanziellen Phasen chronologisch:",
    "steps": [
      "Nov. 2026: Klageerhebung (wirtschaftliche Verursachung des Risikos im alten Geschäftsjahr, Höhe noch ungewiss)",
      "31.12.2026: Bildung einer Prozessrückstellung (Aufwand an Rückstellungen) → mindert den Gewinn 2026",
      "Apr. 2027: Rechtskräftiges Urteil und Überweisung vom Bankkonto → Verbrauch/Auflösung der Rückstellung",
      "Falls das Urteil günstiger ausfällt als zurückgestellt: Buchung der Differenz als periodenfremder Ertrag (Auflösung von Rückstellungen → NE)"
    ],
    "explanation": "Genau deshalb stehen „Erträge aus der Auflösung von Rückstellungen“ (wie 12.000 € in AB 3) im nächsten Jahr als periodenfremder Ertrag im Neutralen Ergebnis!"
  },
  {
    "id": "M2-35",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "Hotel-Übernahmeprüfung (AB 1a)",
    "prompt": "Du berätst einen Investor bei der Auswahl zwischen Hotel A und Hotel B (AB 1a). Bringe deine Prüfungslogik in die professionelle Reihenfolge:",
    "steps": [
      "Ausgangs-GuV vergleichen: Hotel A weist einen Verlust (GE –30.420 €) aus, Hotel B einen Gewinn (GE +21.200 €)",
      "Neutrale Posten je Betrieb identifizieren und saldieren (Hotel A: NE –56.000 €; Hotel B: NE +700 €)",
      "Betriebsergebnisse bereinigt ermitteln (Hotel A: BE +25.580 €; Hotel B: BE +20.500 €)",
      "Kostenrechnerische Empfehlung ableiten: Operativ arbeitet Hotel A profitabler, da sein GuV-Verlust nur auf einmaligen Sondereffekten beruht"
    ],
    "explanation": "Strukturierte Management-Analyse: Erst GE sichten → NE isolieren → echtes BE berechnen → fundierte Übernahmeempfehlung begründen."
  },
  {
    "id": "M2-36",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Zeitliche Abgrenzung (AB 7)",
    "prompt": "Welche der folgenden Aussagen zu den fünf Arten der zeitlichen Abgrenzung sind <strong style='color:var(--accent)'>KORREKT</strong>?",
    "options": [
      "ARAP und sonstige Forderungen stehen auf der Aktivseite der Bilanz.",
      "PRAP, sonstige Verbindlichkeiten und Rückstellungen stehen auf der Passivseite der Bilanz.",
      "Bei sonstigen Forderungen entsteht der Ertrag im alten Jahr (Jahr 01), die Einnahme folgt im neuen Jahr (Jahr 02).",
      "Bei einem PRAP entsteht der Aufwand im alten Jahr (Jahr 01) und die Ausgabe im neuen Jahr (Jahr 02).",
      "Ein Verstoß gegen die zeitliche Abgrenzung verletzt die Grundsätze ordnungsmäßiger Buchführung (GoB)."
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "explanation": "A, B, C und E sind richtig! D ist falsch: Ein PRAP betrifft Einnahme Jahr 01 / Ertrag Jahr 02 (nicht Aufwand/Ausgabe – das wären sonstige Verbindlichkeiten oder Rückstellungen)."
  },
  {
    "id": "M2-37",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "AB 3: Neutrale Posten filtern",
    "prompt": "Welche Positionen aus der GuV von AB 3 müssen in der Spalte <strong style='color:var(--accent)'>Neutrale Aufwendungen</strong> (NE) eingetragen werden?",
    "options": [
      "Spenden (3.200,00 €)",
      "Verlust aus Anlagenverkauf (16.100,00 €)",
      "Aufwand aus Feuerschaden (34.200,00 €)",
      "Laufende Gewerbesteuer (18.700,00 €)",
      "Verlust aus Wertpapierverkauf (4.200,00 €)"
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "explanation": "Spenden (betriebsfremd), Verlust Anlagenverkauf (a.o.), Feuerschaden (a.o.) und Verlust Wertpapierverkauf (betriebsfremd) ergeben zusammen exakt 57.700,00 € neutrale Aufwendungen. Die laufende Gewerbesteuer (18.700 €) bleibt im BE!"
  },
  {
    "id": "M2-38",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "AB 4: Vorzeichen-Härtetest",
    "prompt": "Prüfe alle fünf Monate aus AB 4! Welche der folgenden vollständigen Zeilen (GE = NE + BE) sind mathematisch <strong style='color:var(--accent)'>EXAKT RICHTIG</strong>?",
    "options": [
      "Monat 1: GE = +24.080 € | NE = +1.000 € | BE = +23.080 €",
      "Monat 2: GE = +13.700 € | NE = –12.000 € | BE = +25.700 €",
      "Monat 3: GE = +4.580 € | NE = +1.760 € | BE = –2.820 €",
      "Monat 4: GE = +10.200 € | NE = –8.070 € | BE = +18.270 €",
      "Monat 5: GE = –20.800 € | NE = –27.500 € | BE = +6.700 €"
    ],
    "answers": [
      0,
      1,
      3,
      4
    ],
    "explanation": "A, B, D und E stimmen exakt! Falle in C (Monat 3): +1.760 + (–2.820) wäre –1.060 €, nicht +4.580 €! Richtig ist NE = +7.400 € (+7.400 – 2.820 = +4.580 €)."
  },
  {
    "id": "M2-39",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Buchungssätze & Erfolgsrelevanz",
    "prompt": "Welche Aussagen zu den 10 Geschäftsvorfällen aus AB 5 sind <strong style='color:var(--accent)'>ZUTREFFEND</strong>?",
    "options": [
      "Die gezahlte Vorsteuer aus der Kfz-Reparatur (57,00 €) fließt als neutraler Aufwand in die Ergebnistabelle ein.",
      "Die Spende an Unicef (100,00 €) mindert das GE und das NE, aber nicht das BE.",
      "Der Wareneinsatz beträgt 12.365,00 € (Buchbestand 14.280 € minus Inventurbestand 1.915 €) und gehört ins BE.",
      "Im Personalaufwand (15.600,00 €) sind sowohl der Bruttolohn (13.000 €) als auch der Arbeitgeberanteil zur SV (2.600 €) enthalten.",
      "Die Zinsen für das Mitarbeiterdarlehen (150,00 €) erhöhen das NE und das GE."
    ],
    "answers": [
      1,
      2,
      3,
      4
    ],
    "explanation": "B, C, D und E sind vollständig korrekt! A ist falsch: Vorsteuer ist ein durchlaufendes Bestandskonto und taucht in keiner Spalte der Ergebnistabelle auf."
  },
  {
    "id": "M2-40",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "Wirtschaftliche Aussage von GE vs. BE",
    "prompt": "Welche betriebswirtschaftlichen Schlüsse darfst du in einer Klausur aus einem Vergleich von GE und BE ziehen?",
    "options": [
      "Ist BE deutlich positiv, aber GE negativ (wie in AB 3 und AB 1a Hotel A), arbeitet das Kerngeschäft profitabel; der GuV-Verlust stammt aus neutralen Einmaleffekten.",
      "Ist GE positiv, aber BE deutlich negativ (wie in AB 5), droht langfristig Gefahr, weil das operative Kerngeschäft Verluste schreibt und nur durch Einmaleffekte kaschiert wird.",
      "Sind alle neutralen Aufwendungen und Erträge genau 0 € (und es gibt keine kalk. Kosten), sind GE und BE exakt gleich hoch.",
      "Das Betriebsergebnis ersetzt gegenüber dem Finanzamt das Gesamtergebnis als Steuerbemessungsgrundlage.",
      "Durch die sachliche Abgrenzung erkennt die Geschäftsführung gezielt, ob Maßnahmen im operativen Geschäft (z. B. Preiskalkulation/Wareneinsatz) nötig sind."
    ],
    "answers": [
      0,
      1,
      2,
      4
    ],
    "explanation": "A, B, C und E treffen exakt den Kern der Abgrenzungsrechnung! D ist falsch: Das Finanzamt besteuert auf Basis des externen steuerlichen Gewinns (FiBu/GuV), niemals auf Basis des internen BE."
  },
  {
    "id": "M2-41",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Zeitliche Abgrenzung",
    "prompt": "Finde das <strong style='color:var(--danger)'>EINE falsche Segment [A–D]</strong> zur zeitlichen Abgrenzung:",
    "segments": [
      {
        "text": "Die zeitliche Abgrenzung dient im Jahresabschluss der periodengerechten Erfolgsermittlung gemäß GoB. Wird im Dezember die Miete für das kommende Quartal überwiesen, bildet der Mieter ",
        "key": null
      },
      {
        "text": "einen Aktiven Rechnungsabgrenzungsposten (ARAP)",
        "key": 0
      },
      {
        "text": ". Erhält der Vermieter im Dezember bereits Miete für Januar, passiviert er ",
        "key": null
      },
      {
        "text": "einen Passiven Rechnungsabgrenzungsposten (PRAP)",
        "key": 1
      },
      {
        "text": ". Steht eine Dezember-Stromrechnung erst im Januar zur Zahlung an (Betrag bekannt), entsteht ",
        "key": null
      },
      {
        "text": "eine sonstige Forderung auf der Aktivseite",
        "key": 2
      },
      {
        "text": ". Ist hingegen bei einem laufenden Prozess die genaue Höhe noch ungewiss, muss ",
        "key": null
      },
      {
        "text": "eine Rückstellung auf der Passivseite gebildet werden",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Eine noch nicht bezahlte Stromrechnung für Dezember ist Aufwand Jahr 01 / Ausgabe Jahr 02 → das ist eine SONSTIGE VERBINDLICHKEIT auf der Passivseite (keine Forderung!)."
  },
  {
    "id": "M2-42",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: AB 1a Analyse",
    "prompt": "Entlarve die eingebaute Rechen- bzw. Zuordnungsfalle zu AB 1a [A–D]:",
    "segments": [
      {
        "text": "Beim Vergleich von Hotel A und Hotel B (AB 1a) zeigt Hotel A zunächst ein Gesamtergebnis von –30.420 €. Im Neutralen Ergebnis von Hotel A werden ",
        "key": null
      },
      {
        "text": "die Gewerbesteuer-Nachzahlung für Vorjahre (–27.100 €) und der Verlust aus Anlagenverkäufen (–31.200 €)",
        "key": 0
      },
      {
        "text": " als neutrale Aufwendungen sowie ",
        "key": null
      },
      {
        "text": "die Gewinne aus Anlagenverkäufen (+2.300 €)",
        "key": 1
      },
      {
        "text": " als neutraler Ertrag erfasst. Zusätzlich werden ",
        "key": null
      },
      {
        "text": "die planmäßigen Abschreibungen (–22.100 €) als neutraler Aufwand ausgesondert",
        "key": 2
      },
      {
        "text": ". Im Ergebnis übertrifft das bereinigte Betriebsergebnis von Hotel A ",
        "key": null
      },
      {
        "text": "das Betriebsergebnis von Hotel B (+20.500 €)",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Die planmäßigen Abschreibungen (22.100 €) sind in AB 1a betriebsbedingte Grundkosten im BE – sie werden NICHT ins NE ausgesondert!"
  },
  {
    "id": "M2-43",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: AB 7 Prüfungsfallen",
    "prompt": "Welches der vier Segmente [A–D] verstößt gegen die Regeln der sachlichen Abgrenzung?",
    "segments": [
      {
        "text": "In der Ergebnistabelle werden nur Erfolgskonten verarbeitet. Während ",
        "key": null
      },
      {
        "text": "F&B-Umsätze sowohl das GE als auch das BE erhöhen",
        "key": 0
      },
      {
        "text": ", wirken sich ",
        "key": null
      },
      {
        "text": "Gewerbesteuer-Erstattungen für Vorjahre ausschließlich auf GE und NE aus",
        "key": 1
      },
      {
        "text": ". Dagegen beeinflussen ",
        "key": null
      },
      {
        "text": "erhaltene Kundenanzahlungen sowie bloße Wareneinkäufe aufs Lager sofort das Betriebsergebnis",
        "key": 2
      },
      {
        "text": ". Außerplanmäßige Abschreibungen wegen eines Unfallschadens ",
        "key": null
      },
      {
        "text": "werden über das Neutrale Ergebnis abgegrenzt und lassen das BE unberührt",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Sowohl erhaltene Anzahlungen (Verbindlichkeit) als auch bloße Wareneinkäufe aufs Lager (Bestandskonto) sind erfolgsneutral und beeinflussen weder GE noch BE."
  },
  {
    "id": "M2-44",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: AB 5 Auswertung",
    "prompt": "Finde die versteckte Fehlaussage in der Zusammenfassung zu AB 5 [A–D]:",
    "segments": [
      {
        "text": "In AB 5 betragen die Gesamterträge 60.290 € und die Gesamtaufwendungen 54.765 €, sodass ",
        "key": null
      },
      {
        "text": "ein positives Gesamtergebnis (GE) von +5.525 € entsteht",
        "key": 0
      },
      {
        "text": ". Im neutralen Bereich stehen den neutralen Erträgen von 22.950 € (Oldtimer + Zinsen) ",
        "key": null
      },
      {
        "text": "neutrale Aufwendungen von 12.600 € (Spende + Totalschaden)",
        "key": 1
      },
      {
        "text": " gegenüber, was ein Neutrales Ergebnis von +10.350 € ergibt. Das Betriebsergebnis beträgt folglich ",
        "key": null
      },
      {
        "text": "+4.825 € (Betriebsgewinn)",
        "key": 2
      },
      {
        "text": ", und die Kontrollgleichung ",
        "key": null
      },
      {
        "text": "BE + NE = GE muss am Ende zwingend aufgehen",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Vorzeichen-Falle in [C]! Leistungen (37.340 €) minus Kosten (42.165 €) = –4.825 € (BetriebsVERLUST, nicht +4.825 €!). Probe: –4.825 + 10.350 = +5.525 € = GE ✓."
  },
  {
    "id": "M2-45",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Kriterien GE/NE/BE",
    "prompt": "Welcher Baustein [A–D] in dieser Prüfungsdefinition ist FALSCH?",
    "segments": [
      {
        "text": "Die sachliche Abgrenzung trennt strikt zwischen neutralem und betrieblichem Bereich. Ein Posten gehört nur dann ins Betriebsergebnis, wenn er ",
        "key": null
      },
      {
        "text": "betriebsbedingt, periodengerecht und ordentlich zugleich ist",
        "key": 0
      },
      {
        "text": ". Für die Zuordnung ins Neutrale Ergebnis genügt bereits ",
        "key": null
      },
      {
        "text": "eines der drei Merkmale betriebsfremd, periodenfremd oder außerordentlich",
        "key": 1
      },
      {
        "text": ". So wird die laufende Gewerbesteuer ",
        "key": null
      },
      {
        "text": "als betriebsbedingter Aufwand im BE erfasst",
        "key": 2
      },
      {
        "text": ", während die Auflösung von Rückstellungen aus dem Vorjahr ",
        "key": null
      },
      {
        "text": "als betriebstypische Leistung das BE erhöht",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 3,
    "explanation": "Fehler in [D]! Die Auflösung von Rückstellungen aus dem Vorjahr ist ein PERIODENFREMDER neutraler Ertrag – sie erhöht das NE und das GE, aber niemals das BE!"
  },
  {
    "id": "M2-46",
    "type": "twin_matrix",
    "difficulty": "HARDCORE",
    "topic": "Zweckaufwand & Zweckertrag (Leitsätze)",
    "prompt": "Prüfe diese beiden prüfungsrelevanten Leitsätze aus dem Skript „Ergebnisermittlung“ (reine sachliche Abgrenzung ohne Zusatzkosten):",
    "statement1": "Jeder betriebsbedingte, periodengerechte und ordentliche Aufwand der FiBu wird als Zweckaufwand bezeichnet und fließt 1:1 als Grundkosten ins Betriebsergebnis ein.",
    "statement2": "Sobald ein Ertrag oder Aufwand auch nur eines der Merkmale betriebsfremd, periodenfremd oder außerordentlich erfüllt, wird er neutralisiert und fließt niemals als Leistung oder Kosten in die KLR ein.",
    "answer": 2,
    "explanation": "Beide Leitsätze sind 100 % prüfungssicher! Zweckaufwand/Zweckertrag = alle 3 positiven Kriterien zusammen; neutral = mindestens 1 der 3 negativen Kriterien („1 von 3 reicht!“)."
  },
  {
    "id": "M2-47",
    "type": "negative_trap",
    "difficulty": "HARDCORE",
    "topic": "AB 1a: Hotel A & Hotel B Detailprüfung",
    "prompt": "Auf AB 1a stehen in den GuV-Tabellen von Hotel A und Hotel B zahlreiche Posten. Welcher dieser Posten gehört <strong style='color:var(--danger)'>NICHT</strong> ins Betriebsergebnis (BE), sondern ins Neutrale Ergebnis (NE)?",
    "options": [
      "Leasingaufwand (Hotel A: 9.300,00 €)",
      "Instandhaltungskosten (Hotel A: 34.900,00 € / Hotel B: 14.800,00 €)",
      "Erträge aus Finanzanlagen (Hotel B: 700,00 €)",
      "Mieten (Hotel A: 166.400,00 € / Hotel B: 155.800,00 €)"
    ],
    "answer": 2,
    "explanation": "Erträge aus Finanzanlagen (700 € bei Hotel B) sind in einem Hotelbetrieb betriebsfremd → Neutraler Ertrag (NE)! Leasing, Instandhaltung und Geschäftsmieten sind laufende betriebstypische Grundkosten."
  },
  {
    "id": "M2-48",
    "type": "all_quantor",
    "difficulty": "HARDCORE",
    "topic": "AB 4: Vorzeichen-Doppelfalle",
    "prompt": "In einem Monat meldet ein Hotel ein Gesamtergebnis (GE) von –20.800,00 € und ein Neutrales Ergebnis (NE) von –27.500,00 € (AB 4, Monat 5). Welche Aussage stimmt <strong style='color:var(--success)'>EXAKT</strong>?",
    "options": [
      "Das Betriebsergebnis (BE) beträgt –48.300,00 € (schwerer Betriebsverlust).",
      "Das Betriebsergebnis (BE) beträgt +6.700,00 € (operativer Gewinn – der Gesamtverlust rührt allein vom hohen neutralen Verlust her).",
      "Das Betriebsergebnis (BE) beträgt –6.700,00 €, weil bei negativem GE das BE niemals positiv sein darf.",
      "Ein negatives NE kleiner als ein negatives GE ist mathematisch unmöglich."
    ],
    "answer": 1,
    "explanation": "Rechne mit sauberer Klammer: BE = GE – NE = –20.800 – (–27.500) = –20.800 + 27.500 = +6.700,00 €! Probe: +6.700 + (–27.500) = –20.800 € = GE ✓!",
    "formula": "BE = –20.800 – (–27.500) = –20.800 + 27.500 = +6.700,00 €"
  },
  {
    "id": "M2-49",
    "type": "weil_trap",
    "difficulty": "HARDCORE",
    "topic": "Sonstige Forderungen (antizipativ)",
    "prompt": "Prüfe Behauptung, Begründung und Kausalität zur zeitlichen Abgrenzung am 31.12.:",
    "statement1": "Hat ein Hotel am 15.12.2026 ein Weihnachtsessen geliefert oder Zinsen für das 4. Quartal verdient, deren Zahlung erst im Januar 2027 eingeht, muss zum 31.12.2026 eine sonstige Forderung (bzw. Forderung a. LL) aktiviert werden,",
    "statement2": "der Ertrag wirtschaftlich bereits im alten Geschäftsjahr 2026 erwirtschaftet wurde, die zugehörige Einnahme/Zahlung aber erst im neuen Jahr 2027 folgt.",
    "answer": 0,
    "explanation": "Beide Aussagen sind richtig und kausal exakt verknüpft! Ertrag Jahr 01 + Einnahme Jahr 02 = antizipativer Aktivposten (sonstige Forderung bzw. Forderung a. LL)."
  },
  {
    "id": "M2-50",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "Jahreswechsel-Praxisfälle (31.12.)",
    "prompt": "Ordne diese 4 konkreten Praxisfälle zum Bilanzstichtag 31.12.2026 der exakt passenden Bilanzposition zu:",
    "cols": [
      "ARAP (Aktiva)",
      "PRAP (Passiva)",
      "Sonstige Verbindlichkeit",
      "Rückstellung"
    ],
    "rows": [
      "Am 15.12.2026 bezahlte Kfz-Haftpflichtversicherung für das volle Kalenderjahr 2027 (1.800 €).",
      "Handwerker haben im Dezember die Küche repariert; Rechnung über exakt 1.450 € wird im Januar bezahlt.",
      "Ein Mieter überweist am 28.12.2026 vorab die Ladenmiete für das 1. Quartal 2027 (3.600 €).",
      "Laufender Kündigungsschutzprozess (Nov. 2026 – Apr. 2027), erwartete Kosten ungewiss (ca. 6.000–9.000 €)."
    ],
    "answer": [
      0,
      2,
      1,
      3
    ],
    "explanation": "Versicherung 2027 vorab bezahlt = ARAP; Handwerkerleistung Dez. mit festem Betrag = sonst. Verbindlichkeit; Miete Q1/2027 vorab erhalten = PRAP; laufender Prozess mit ungewisser Höhe = Rückstellung."
  },
  {
    "id": "M2-51",
    "type": "grid_matrix",
    "difficulty": "HARDCORE",
    "topic": "AB 1a: Vollständige Spaltenzuordnung",
    "prompt": "Ordne vier Original-Positionen aus AB 1a (Hotel A & Hotel B) eindeutig ihrer Ergebniskategorie zu:",
    "cols": [
      "BE: Leistung",
      "BE: Kosten",
      "NE: Neutraler Ertrag",
      "NE: Neutraler Aufwand"
    ],
    "rows": [
      "Umsätze Logis (Hotel A: 551.600,00 €)",
      "Gewerbesteuer-Nachzahlung Vorjahre aufgrund Betriebsprüfung (Hotel A: 27.100,00 €)",
      "Erträge aus Finanzanlagen (Hotel B: 700,00 €)",
      "Leasingaufwand für Hotelausstattung (Hotel A: 9.300,00 €)"
    ],
    "answer": [
      0,
      3,
      2,
      1
    ],
    "explanation": "Logis-Umsätze = BE Leistung; GewSt-NZ Vorjahre = periodenfremder NE Aufwand; Erträge Finanzanlagen = betriebsfremder NE Ertrag; Leasing = laufende BE Kosten."
  },
  {
    "id": "M2-52",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "PRAP-Buchung über den Jahreswechsel",
    "prompt": "Ein Hotel vermietet eine Ladenfläche im Erdgeschoss; der Mieter überweist am 22.12.2026 die Januarmiete 2027 (1.200 €). Ordne die 4 Buchungsschritte chronologisch:",
    "steps": [
      "22.12.2026 (Zahlungseingang): Buchung der Überweisung (`Bank 1.200 € an Mieterträge 1.200 €`)",
      "31.12.2026 (Abschlussbuchung): Neutralisierung für 2026 durch Passivierung (`Mieterträge 1.200 € an PRAP 1.200 €`)",
      "31.12.2026 (Jahresabschluss): Ausweis des PRAP auf der Passivseite der Bilanz; GuV 2026 enthält 0 € Januarmiete",
      "01.01.2027 (Auflösung im neuen Jahr): Periodengerechte Ertragsbuchung (`PRAP 1.200 € an Mieterträge 1.200 €`)"
    ],
    "explanation": "Spiegelbild zum ARAP! So landet der Ertrag genau in dem Jahr (2027), in dem die Räume tatsächlich überlassen werden."
  },
  {
    "id": "M2-53",
    "type": "order_chain",
    "difficulty": "HARDCORE",
    "topic": "AB 5: Bruttolohn & Mitarbeiterdarlehen richtig verbuchen",
    "prompt": "Bringe die 4 Prüfungs- und Buchungsschritte für Fall 6 (Bruttolohn) und Fall 7 (Zinsen Mitarbeiterdarlehen 150 €) aus AB 5 in die richtige Reihenfolge:",
    "steps": [
      "1. AN-Anteil SV aus den gesamten Krankenkassenbeiträgen herausrechnen: 5.470 € – 2.600 € AG-Anteil = 2.870 €",
      "2. Bruttolohn (13.000 €) abzgl. LSt (2.480 €) und AN-SV (2.870 €) → Nettolohn 7.650 € + separater AG-Anteil 2.600 € buchen",
      "3. Zinsen fürs Mitarbeiterdarlehen (150 €) erfolgswirksam als Zinsertrag gegen Forderungen ggü. Mitarbeitern erfassen",
      "4. Übertrag in die Ergebnistabelle: 15.600 € Personalaufwand ins BE (Kosten) und 150 € Zinsertrag ins NE (neutraler Ertrag)"
    ],
    "explanation": "Präzise Schrittfolge für die beiden anspruchsvollsten Geschäftsvorfälle aus AB 5!"
  },
  {
    "id": "M2-54",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "AB 6: Komplettcheck aller 3 Aufgaben",
    "prompt": "Welche der folgenden Ergebnisse zu den drei Rückwärts-Aufgaben auf <strong style='color:var(--accent)'>AB 6</strong> sind mathematisch exakt korrekt?",
    "options": [
      "Aufgabe 1: Gesamtergebnis (GE) = +18.340,00 € und Neutrales Ergebnis (NE) = +940,00 €.",
      "Aufgabe 1 (Kontrolle): Betriebsergebnis (BE) = +17.400,00 € (Leistungen 69.700 € – Kosten 52.300 €).",
      "Aufgabe 2: Betriebsergebnis (BE) = +31.370,00 € und Neutrales Ergebnis (NE) = –9.170,00 €.",
      "Aufgabe 3: Betriebsergebnis (BE) = –20.500,00 € und Gesamtergebnis (GE) = –8.800,00 €.",
      "Aufgabe 3: Neutrales Ergebnis (NE) = –11.700,00 €."
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D stimmen alle bis auf den Cent! Falle in E: In Aufgabe 3 ist NE = neutr. Erträge (11.850 €) – neutr. Aufw. (150 €) = +11.700,00 € (positiv, nicht negativ!)."
  },
  {
    "id": "M2-55",
    "type": "multi_select",
    "difficulty": "HARDCORE",
    "topic": "AB 7 (Aufgabe 6): Alle FALSCHEN Aussagen entlarven!",
    "prompt": "Achtung Umkehr-Frage! Markiere <strong style='color:var(--danger)'>ALLE FALSCHEN</strong> Aussagen direkt aus AB 7 (Aufgabe 6):",
    "options": [
      "„GewSt-Erstattungen für Vorjahre haben Einfluss auf das BE.“",
      "„Neutrale Vorgänge haben keinen Einfluss auf das GE.“",
      "„Wareneinkauf hat in jedem Fall Einfluss auf das GE und BE.“",
      "„Erhaltene Anzahlungen haben Einfluss auf das GE und BE.“",
      "„Planmäßige Abschreibungen haben (ohne kalk. AfA) Einfluss auf das BE.“"
    ],
    "answers": [
      0,
      1,
      2,
      3
    ],
    "explanation": "A, B, C und D sind sämtlich FALSCH (und mussten daher alle markiert werden)! Nur E ist eine wahre Aussage aus AB 7."
  },
  {
    "id": "M2-56",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: AB 3 Ergebnistabelle",
    "prompt": "Finde die <strong style='color:var(--danger)'>EINE fachliche Falle [A–D]</strong> in der Auswertung von AB 3:",
    "segments": [
      {
        "text": "In AB 3 stehen Gesamterträgen von 419.000 € Gesamtaufwendungen von 422.600 € gegenüber, was ",
        "key": null
      },
      {
        "text": "ein negatives Gesamtergebnis (GE) von –3.600 € ergibt",
        "key": 0
      },
      {
        "text": ". Im Abgrenzungsbereich (NE) werden ",
        "key": null
      },
      {
        "text": "Spenden (3.200 €), Anlagenverlust (16.100 €), Feuerschaden (34.200 €) und Wertpapierverlust (4.200 €)",
        "key": 1
      },
      {
        "text": " als neutrale Aufwendungen erfasst. Die Erträge aus der Auflösung von Rückstellungen (12.000 €) ",
        "key": null
      },
      {
        "text": "erhöhen als betriebliche Leistung das Betriebsergebnis (BE)",
        "key": 2
      },
      {
        "text": ", während die laufende Gewerbesteuer (18.700 €) ",
        "key": null
      },
      {
        "text": "als normale Grundkosten im BE verbleibt",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 2,
    "explanation": "Fehler in [C]! Erträge aus der Auflösung von Rückstellungen (12.000 €) sind periodenfremd → sie gehören ins NE (neutrale Erträge), NICHT ins BE!"
  },
  {
    "id": "M2-57",
    "type": "text_minefield",
    "difficulty": "HARDCORE",
    "topic": "Text-Minenfeld: Transitorisch vs. Antizipativ",
    "prompt": "Welches der vier markierten Segmente [A–D] zur Systematik der zeitlichen Abgrenzung ist FALSCH?",
    "segments": [
      {
        "text": "Bei der zeitlichen Abgrenzung unterscheidet man zwei Grundrichtungen. Erfolgt die Zahlung bereits im alten Jahr, während Aufwand oder Ertrag erst ins neue Jahr gehören, bildet man ",
        "key": null
      },
      {
        "text": "einen ARAP (bei Vorauszahlung) oder PRAP (bei Vorauseinnahme)",
        "key": 0
      },
      {
        "text": ". Erfolgen Aufwand oder Ertrag hingegen schon im alten Jahr und die Zahlung erst im neuen Jahr, bildet man ",
        "key": null
      },
      {
        "text": "sonstige Forderungen (bei Ertrag) oder sonstige Verbindlichkeiten / Rückstellungen (bei Aufwand)",
        "key": 1
      },
      {
        "text": ". Ein ARAP setzt dabei zwingend ",
        "key": null
      },
      {
        "text": "einen bestimmten Zeitraum nach dem Abschlussstichtag voraus (z. B. Miete/Versicherung)",
        "key": 2
      },
      {
        "text": ". Eine Rückstellung wird immer dann gebildet, wenn ",
        "key": null
      },
      {
        "text": "sowohl Betrag als auch Zahlungstermin auf den Cent und Tag genau feststehen",
        "key": 3
      },
      {
        "text": ".",
        "key": null
      }
    ],
    "answer": 3,
    "explanation": "Fehler in [D]! Stehen Betrag und Fälligkeit genau fest, ist es eine SONSTIGE VERBINDLICHKEIT – Rückstellungen greifen genau dann, wenn Höhe und/oder Fälligkeit UNGEWISS sind!"
  }
];
