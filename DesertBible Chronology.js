/* Collection chronology. Numerical bounds are editorial sorting keys, never displayed as verified dates. */
(function(root){
"use strict";
const dateIndex=Object.freeze({
"1008/1009 CE — manuscript": [
1008,
1009
],
"1008–1009 CE": [
1008,
1009
],
"1033–1109": [
1033,
1109
],
"1044 CE": [
1044,
1044
],
"1054 CE": [
1054,
1054
],
"1225–1274": [
1225,
1274
],
"132–135 CE": [
132,
135
],
"1483–1546": [
1483,
1546
],
"14th century BCE": [
-1400,
-1301
],
"14–37 CE": [
14,
37
],
"1509–1564": [
1509,
1564
],
"1517 CE": [
1517,
1517
],
"1530 CE": [
1530,
1530
],
"1535 edition": [
1535,
1535
],
"1545–1563 CE": [
1545,
1563
],
"1560–1609": [
1560,
1609
],
"1563 CE": [
1563,
1563
],
"1580 CE": [
1580,
1580
],
"1618–1619 CE": [
1618,
1619
],
"164 BCE": [
-164,
-164
],
"1646 CE": [
1646,
1646
],
"167–164 BCE": [
-167,
-164
],
"1703–1791": [
1703,
1791
],
"1738 CE": [
1738,
1738
],
"1870 CE": [
1870,
1870
],
"1871": [
1871,
1871
],
"1878–early twentieth century": [
1878,
1901
],
"1897–1910": [
1897,
1910
],
"18th century BCE": [
-1800,
-1701
],
"1906 CE": [
1906,
1906
],
"1930–1933": [
1930,
1933
],
"196 BCE": [
-196,
-196
],
"1962–1965 CE": [
1962,
1965
],
"1st century CE": [
1,
100
],
"26–36 CE": [
26,
36
],
"26–36 CE administrative setting": [
26,
36
],
"26–36 CE — administrative setting": [
26,
36
],
"27 BCE–14 CE": [
-27,
14
],
"30 or 33 CE — leading proposals": [
30,
33
],
"301 BCE": [
-301,
-301
],
"30s CE": [
30,
39
],
"313 CE": [
313,
313
],
"325 CE": [
325,
325
],
"332 BCE": [
-332,
-332
],
"332–63 BCE": [
-332,
-63
],
"354–430": [
354,
430
],
"354–430 CE": [
354,
430
],
"367 CE": [
367,
367
],
"367 CE — composition": [
367,
367
],
"37–4 BCE": [
-37,
-4
],
"381 CE": [
381,
381
],
"431 CE": [
431,
431
],
"44 CE": [
44,
44
],
"451 CE": [
451,
451
],
"50s CE": [
50,
59
],
"520 BCE": [
-520,
-520
],
"539 BCE": [
-539,
-539
],
"539 BCE or shortly afterward": [
-539,
-539
],
"539–332 BCE in the southern Levant": [
-539,
-332
],
"539–538 BCE": [
-539,
-538
],
"539–538 BCE context": [
-539,
-538
],
"553 CE": [
553,
553
],
"586 CE": [
586,
586
],
"587 or 586 BCE": [
-587,
-586
],
"587/586 BCE": [
-587,
-586
],
"597 BCE": [
-597,
-597
],
"5th century BCE": [
-500,
-401
],
"6 CE": [
6,
6
],
"605 BCE": [
-605,
-605
],
"609 BCE": [
-609,
-609
],
"60s CE in traditional Pauline reconstruction; late first or early second century frequently proposed otherwise.": [
60,
200
],
"60s in traditional Pauline reconstruction; later dates commonly proposed otherwise.": [
60,
200
],
"612 BCE": [
-612,
-612
],
"626–539 BCE": [
-626,
-539
],
"63 BCE": [
-63,
-63
],
"63 BCE–70 CE": [
-63,
70
],
"63 BCE–second century CE": [
-63,
200
],
"64 CE": [
64,
64
],
"66–73/74 CE": [
66,
74
],
"680–669 BCE — reign": [
-680,
-669
],
"680–681 CE": [
680,
681
],
"691 BCE": [
-691,
-691
],
"691 BCE — object; describes 701 BCE campaign": [
-691,
-691
],
"6th century BCE": [
-600,
-501
],
"6th–5th centuries BCE": [
-600,
-401
],
"70 CE": [
70,
70
],
"701 BCE": [
-701,
-701
],
"701 BCE campaign": [
-701,
-701
],
"721–705 BCE — reign": [
-721,
-705
],
"722/721 BCE": [
-722,
-721
],
"722–705 BCE": [
-722,
-705
],
"734–732 BCE": [
-734,
-732
],
"744–727 BCE — reign": [
-744,
-727
],
"745–727 BCE": [
-745,
-727
],
"787 CE": [
787,
787
],
"7th century BCE copy": [
-700,
-601
],
"841 BCE": [
-841,
-841
],
"853 BCE": [
-853,
-853
],
"853 BCE campaign": [
-853,
-853
],
"853 BCE — campaign recorded": [
-853,
-853
],
"8th century BCE": [
-800,
-701
],
"911–609 BCE; strongest Levantine pressure in the eighth–seventh centuries": [
-911,
-609
],
"93/94 CE": [
93,
94
],
"93/94 CE — composition": [
93,
94
],
"9th century BCE": [
-900,
-801
],
"9th–8th centuries BCE": [
-900,
-701
],
"After 539 BCE": [
-539,
-539
],
"After 70 CE": [
70,
70
],
"After Jerusalem's destruction in 587/586 BCE.": [
-587,
-586
],
"An ancestral-style setting outside Israel; no secure absolute date for the events.": "undated",
"Ancient and later construction phases": "across",
"Ancient and Roman period phases": "across",
"Ancient Elam and Persian period": "across",
"Ancient Israelite love poetry; precise historical setting uncertain.": "undated",
"Ancient textual tradition; surviving manuscripts vary in date": "across",
"Ancient to modern": "across",
"Approximately 100–75 BCE — manuscript": [
-100,
-75
],
"Approximately 112 CE": [
112,
112
],
"Approximately 112 CE — correspondence": [
112,
112
],
"Approximately 1200–1000 BCE": [
-1200,
-1000
],
"Approximately 1200–586 BCE; 63 BCE–second century CE": "across",
"Approximately 1200–586 BCE; Approximately 332–63 BCE; 63 BCE–second century CE": "across",
"Approximately 1200–586 BCE; Approximately 586–332 BCE": "across",
"Approximately 1200–586 BCE; Approximately 586–332 BCE; Approximately 332–63 BCE; 63 BCE–second century CE": "across",
"Approximately 1208 BCE": [
-1208,
-1208
],
"Approximately 120–100 BCE — manuscript": [
-120,
-100
],
"Approximately 130–202 CE": [
130,
202
],
"Approximately 180 CE": [
180,
180
],
"Approximately 180 CE — composition": [
180,
180
],
"Approximately 185–253 CE": [
185,
253
],
"Approximately 200 CE": [
200,
200
],
"Approximately 25 BCE–50 CE — manuscript": [
-25,
50
],
"Approximately 296–373 CE": [
296,
373
],
"Approximately 30 or 33 CE": [
30,
33
],
"Approximately 30–100 CE; some writings may be later": [
30,
100
],
"Approximately 330–379 CE": [
330,
379
],
"Approximately 332–63 BCE; 63 BCE–second century CE": "across",
"Approximately 335–395 CE": [
335,
395
],
"Approximately 347–407 CE": [
347,
407
],
"Approximately 347–420 CE": [
347,
420
],
"Approximately 376–444 CE": [
376,
444
],
"Approximately 393–458 CE": [
393,
458
],
"Approximately 49–51 CE.": [
49,
51
],
"Approximately 50 BCE — manuscript": [
-50,
-50
],
"Approximately 50s–early 60s CE": [
50,
63
],
"Approximately 50s–early 60s CE.": [
50,
63
],
"Approximately 50s–early 60s CE; imprisonment location debated.": [
50,
63
],
"Approximately 50–52 CE": [
50,
52
],
"Approximately 516–515 BCE": [
-516,
-515
],
"Approximately 52 CE": [
52,
52
],
"Approximately 520 BCE": [
-520,
-520
],
"Approximately 53–55 CE.": [
53,
55
],
"Approximately 55–56 CE.": [
55,
56
],
"Approximately 56–58 CE": [
56,
58
],
"Approximately 56–58 CE.": [
56,
58
],
"Approximately 586–332 BCE; Approximately 332–63 BCE; 63 BCE–second century CE": "across",
"Approximately 691 BCE": [
-691,
-691
],
"Approximately 6–4 BCE": [
-6,
-4
],
"Approximately 722–720 BCE": [
-722,
-720
],
"Approximately 734–732 BCE": [
-734,
-732
],
"Approximately 75–79 CE": [
75,
79
],
"Approximately 75–79 CE — composition": [
75,
79
],
"Approximately 825 BCE": [
-825,
-825
],
"Approximately 93–94 CE": [
93,
94
],
"Approximately 95–100 CE": [
95,
100
],
"Approximately 95–100 CE — conventional composition date": [
95,
100
],
"Approximately eighth century BCE": [
-800,
-701
],
"Approximately eleventh–tenth centuries BCE": [
-1100,
-901
],
"Approximately fifth century CE — manuscript": [
401,
500
],
"Approximately first century BCE": [
-100,
-1
],
"Approximately first century BCE to first century CE": [
-100,
100
],
"Approximately late second or early third century CE": [
167,
233
],
"Approximately second century BCE": [
-200,
-101
],
"Approximately tenth–eighth centuries BCE": [
-1000,
-701
],
"Approximately third century BCE–first century CE": [
-300,
100
],
"Approximately third or fourth century CE": [
201,
400
],
"Around 200 CE, approximate": [
200,
200
],
"Around 200 CE; dating debated": [
200,
200
],
"Around the turn of the era — manuscript": [
-50,
50
],
"Associated with 701 BCE": [
-701,
-701
],
"Birth chronology disputed": "undated",
"Bronze Age through Byzantine period": "across",
"Bronze Age to present": "across",
"Bronze and Iron Ages": "across",
"Bronze and Iron Ages onward": "across",
"c. 1000–960 BCE": [
-1000,
-960
],
"c. 1020 BCE": [
-1020,
-1020
],
"c. 112 CE": [
112,
112
],
"c. 1208 BCE": [
-1208,
-1208
],
"c. 125–100 BCE": [
-125,
-100
],
"c. 130–c. 202": [
130,
202
],
"c. 155–after 220": [
155,
220
],
"c. 180 CE": [
180,
180
],
"c. 185–c. 253": [
185,
253
],
"c. 200–198 BCE": [
-200,
-198
],
"c. 20–18 BCE": [
-20,
-18
],
"c. 21st century BCE": [
-2100,
-2001
],
"c. 2600–2450 BCE": [
-2600,
-2450
],
"c. 28–29 CE": [
28,
29
],
"c. 296–373": [
296,
373
],
"c. 2nd century BCE": [
-200,
-101
],
"c. 329–c. 390": [
329,
390
],
"c. 330–379": [
330,
379
],
"c. 335–c. 395": [
335,
395
],
"c. 376–444": [
376,
444
],
"c. 445/444 BCE": [
-445,
-444
],
"c. 48–49 CE": [
48,
49
],
"c. 50 BCE": [
-50,
-50
],
"c. 516/515 BCE": [
-516,
-515
],
"c. 52 CE": [
52,
52
],
"c. 538 BCE": [
-538,
-538
],
"c. 580–662": [
580,
662
],
"c. 622 BCE": [
-622,
-622
],
"c. 6–4 BCE — common reconstruction": [
-6,
-4
],
"c. 800 BCE": [
-800,
-800
],
"c. 81 CE": [
81,
81
],
"c. 825 BCE": [
-825,
-825
],
"c. 925 BCE": [
-925,
-925
],
"c. 930 CE": [
930,
930
],
"c. 95–100 CE": [
95,
100
],
"c. first century BCE–first century CE": [
-100,
100
],
"Chapters 1–8 begin in 520 BCE; later material has disputed dating.": [
-520,
-520
],
"Chronology uncertain": "narrative",
"Classical to Roman periods": "across",
"Commonly assigned to the second century CE; dating debated": [
101,
200
],
"Commonly associated with late eighth century BCE": [
-733,
-701
],
"Commonly dated around 200 CE; precise date debated": [
200,
200
],
"Commonly dated around 30 or 33 CE": [
30,
33
],
"Commonly late eighth century BCE": [
-733,
-701
],
"Commonly late second or third century CE; dating debated": [
167,
300
],
"Commonly placed around the late first or early second century.": [
67,
133
],
"Commonly placed in the Persian period after temple restoration.": [
-515,
-332
],
"Composition date debated": "undated",
"Composition date debated; first millennium BCE manuscript witnesses": "across",
"Contemporary": "undated",
"Court stories set in Babylonian and Persian periods; visions closely related by many scholars to second-century BCE crises.": "across",
"Date disputed": "narrative",
"Dated prophetic activity in 520 BCE.": [
-520,
-520
],
"Early 30s CE — conventional setting": [
30,
33
],
"Early 50s CE": [
50,
53
],
"Early 50s if Pauline; later dating proposed by some scholars.": [
50,
100
],
"Early 60s CE": [
60,
63
],
"Early 60s CE if Pauline; later first-century dates commonly proposed otherwise.": [
60,
100
],
"Early 60s if Pauline; later dates proposed.": [
60,
100
],
"Early 6th century BCE": [
-600,
-568
],
"Early 7th century BCE": [
-700,
-668
],
"Early 8th century BCE": [
-800,
-768
],
"Early eighteenth century": [
1701,
1733
],
"Early eighth century CE": [
701,
733
],
"Early fourth century CE — composition and revisions": [
301,
333
],
"Early nineteenth century": [
1801,
1833
],
"Early second century": [
101,
133
],
"Early second century CE": [
101,
133
],
"Early second century CE — composition": [
101,
133
],
"Early second century CE — conventional dating": [
101,
133
],
"Early seventh century BCE": [
-700,
-668
],
"Early seventh century BCE; campaign of 701 BCE": [
-700,
-668
],
"Early sixth century BCE": [
-600,
-568
],
"Early sixth century BCE events": [
-600,
-568
],
"Early sixth-century BCE events": [
-600,
-568
],
"Early sixth-century BCE events recorded": [
-600,
-568
],
"Early sixth-century BCE exile in Babylonia.": [
-600,
-568
],
"Early third century": [
201,
233
],
"Early to mid-second century CE — composition": [
101,
166
],
"Egyptian bondage, deliverance and Sinai traditions; dating disputed.": "narrative",
"Eighteenth century": [
1701,
1800
],
"Eighteenth century BCE": [
-1800,
-1701
],
"Eighth century BCE": [
-800,
-701
],
"Eighth century BCE northern kingdom.": [
-800,
-701
],
"Eighth century BCE — commonly assigned": [
-800,
-701
],
"Eighth century BCE, during Jeroboam II and Uzziah according to Amos 1:1.": [
-800,
-701
],
"Eighth century CE": [
701,
800
],
"Eighth-century prophetic setting and material concerning exile and restoration.": "across",
"Entry into Canaan and settlement traditions; exact chronology and historical reconstruction disputed.": "narrative",
"Especially 1st millennium BCE": "across",
"Especially fifth century BCE": [
-500,
-401
],
"Especially first millennium BCE": "across",
"Especially Neo-Assyrian period": [
-911,
-609
],
"Events from approximately 30 CE to Paul's Roman residence in the early 60s.": [
30,
63
],
"Fifth century BCE": [
-500,
-401
],
"Fifth century BCE setting": [
-500,
-401
],
"Fifth century CE": [
401,
500
],
"Fifth century CE — manuscript": [
401,
500
],
"First century BCE — manuscript": [
-100,
-1
],
"First century CE": [
1,
100
],
"First century CE — dating debated": [
1,
100
],
"First century CE — manuscript": [
1,
100
],
"First half of the first century CE — composition": [
1,
50
],
"First millennium BCE surviving Nineveh witnesses; older traditions": "across",
"First-century date commonly proposed; exact date uncertain.": [
1,
100
],
"First-century dating debated; some scholars propose later composition.": [
1,
150
],
"Following the crucifixion": "relative",
"Fourteenth century BCE": [
-1400,
-1301
],
"Fourth century CE": [
301,
400
],
"Fourth century CE — manuscript": [
301,
400
],
"Fourth–fifth century CE": [
301,
500
],
"Frequently dated around 95 CE; an earlier date in the 60s is also proposed.": [
60,
100
],
"Greek and Roman periods": "across",
"Hellenistic and Roman construction": "across",
"Hellenistic and Roman periods": "across",
"Hellenistic and Roman phases": "across",
"Hellenistic period": [
-332,
-64
],
"Herodian and early Roman periods": [
-63,
100
],
"Herodian and Roman periods": "across",
"Herodian period and later modifications": "across",
"Historical chronology disputed": "narrative",
"Historical date uncertain; postexilic dating is frequently proposed.": "undated",
"Iron Age": "across",
"Iron Age onward": "across",
"Iron Age phases; chronology debated": "across",
"Iron Age remains": "across",
"Jerusalem's restoration in the fifth century BCE.": [
-500,
-401
],
"Jesus' ministry around the late 20s or early 30s CE; Gospel often dated approximately 70–90 CE.": [
70,
90
],
"Jesus' ministry; Gospel frequently dated around 65–75 CE.": [
65,
75
],
"Jesus' ministry; Gospel frequently dated around 80–90 CE, with alternatives.": [
80,
90
],
"Jesus' ministry; Gospel often dated approximately 90–100 CE, with alternatives.": [
90,
100
],
"Late 10th century BCE": [
-933,
-901
],
"Late 1st century BCE": [
-33,
-1
],
"Late 20s to early 30s CE": [
27,
33
],
"Late 40s CE": [
47,
49
],
"Late 40s or 50s CE; date depends partly on destination reconstruction.": [
47,
59
],
"Late 6th century BCE": [
-533,
-501
],
"Late 7th–early 6th century BCE": [
-633,
-568
],
"Late 8th century BCE": [
-733,
-701
],
"Late antiquity; individual dates debated": "across",
"Late Bronze Age": [
-1600,
-1200
],
"Late Bronze–Early Iron Age reconstruction disputed": [
-1600,
-1000
],
"Late eighth century BCE": [
-733,
-701
],
"Late eighth century BCE commonly proposed": [
-733,
-701
],
"Late eighth century BCE prophetic ministry during the reigns of Jotham, Ahaz and Hezekiah according to Micah 1:1.": [
-733,
-701
],
"Late eighth century BCE prophetic setting": [
-733,
-701
],
"Late eighth century BCE setting": [
-733,
-701
],
"Late eighth century BCE, conventional dating": [
-733,
-701
],
"Late first century BCE": [
-33,
-1
],
"Late first century CE commonly proposed": [
67,
100
],
"Late first century CE — commonly proposed": [
68,
100
],
"Late first century commonly proposed": [
67,
100
],
"Late first or early second century": [
67,
133
],
"Late first or early second century CE — commonly proposed": [
67,
133
],
"Late first or early second century commonly proposed": [
67,
133
],
"Late first or early second century commonly proposed.": [
67,
133
],
"Late fourth–fifth century CE": [
367,
500
],
"Late nineteenth and early twentieth centuries": [
1867,
1933
],
"Late nineteenth century": [
1868,
1900
],
"Late ninth–tenth century CE": [
867,
1000
],
"Late Roman or Byzantine period": "across",
"Late second or early first century BCE — composition": [
-133,
-68
],
"Late second or early first millennium BCE — composition dating debated": [
-1200,
-900
],
"Late second or third century CE, debated": [
167,
300
],
"Late Second Temple period": [
-150,
70
],
"Late Second Temple period — manuscript": [
-150,
70
],
"Late second-century composition traditionally proposed; dating disputed": [
167,
200
],
"Late second–early third century CE": [
167,
233
],
"Late second–fourth century CE; debated": [
167,
400
],
"Late seventh and early sixth centuries BCE.": [
-633,
-568
],
"Late seventh or early sixth century BCE": [
-633,
-568
],
"Late seventh or early sixth century BCE commonly proposed": [
-633,
-568
],
"Late seventh-century BCE events": [
-633,
-601
],
"Late tenth century BCE": [
-933,
-901
],
"Later first century CE": [
67,
100
],
"Mainly fifth century BCE": [
-500,
-401
],
"Mid-first century CE": [
34,
67
],
"Mid-second century": [
134,
167
],
"Mid-second century CE": [
134,
167
],
"Mid-second century CE — composition": [
134,
167
],
"Modern displays of ancient materials": "across",
"Modern model representing Jerusalem around 66 CE": "across",
"Modern museum reconstruction of Iron Age remains": "across",
"Multiple ancient construction phases": "across",
"Multiple ancient periods": "across",
"Multiple compositions, principally Second Temple period": "across",
"Multiple historical settings extending across monarchic and postexilic periods.": "across",
"Multiple occupation periods": "across",
"Narrative concerns Nineveh and Jonah son of Amittai; composition date and genre disputed.": "undated",
"Narrative looks back to ancestry and David from a later historical perspective.": "across",
"Narrative setting near the end of Herod's reign": [
-37,
-4
],
"Narratively set during the period of the judges; composition date uncertain.": "narrative",
"Narratively situated in Moab before entry into Canaan.": "narrative",
"Narratively situated in the early monarchy": [
-1020,
-930
],
"Narratives concerning David's reign, conventionally around the tenth century BCE.": [
-1000,
-901
],
"Neolithic period onward": "across",
"Nineteenth century": [
1801,
1900
],
"Ninth century BCE": [
-900,
-801
],
"Ninth century BCE narrative setting": [
-900,
-801
],
"Ninth century BCE through Jerusalem's destruction and subsequent exile.": [
-900,
-586
],
"Ninth century BCE; Jehu tribute associated with 841 BCE": [
-900,
-801
],
"Ninth century CE": [
801,
900
],
"Often associated with Jerusalem's destruction in 587/586 BCE; other dates proposed.": [
-587,
-586
],
"Often dated to the late Persian or Hellenistic period; exact date disputed.": [
-400,
-64
],
"Old Babylonian period": [
-2000,
-1600
],
"Persian imperial court setting under Ahasuerus, commonly identified with Xerxes I.": [
-486,
-465
],
"Pre-monarchic traditions of regional leaders and conflicts.": "narrative",
"Primeval history and ancestral traditions; absolute dates uncertain.": "narrative",
"Probably late seventh or early sixth century BCE; exact date disputed.": [
-633,
-568
],
"Records events including 597 BCE": [
-597,
-597
],
"Records events of 605–594 BCE": [
-605,
-594
],
"Records events of the 6th century BCE": [
-600,
-501
],
"Reign of Josiah according to Zephaniah 1:1.": [
-640,
-609
],
"Restoration under Persian rule, mainly sixth–fifth centuries BCE.": [
-600,
-401
],
"Roman and Byzantine periods": "across",
"Roman imperial period": "across",
"Roman Republic and Empire": "across",
"Second century BCE": [
-200,
-101
],
"Second century BCE onward": "across",
"Second century BCE — commonly proposed composition": [
-200,
-101
],
"Second century CE": [
101,
200
],
"Second century CE — composition": [
101,
200
],
"Second century CE, approximate and debated": [
101,
200
],
"Second millennium BCE manuscript tradition": [
-2000,
-1001
],
"Second millennium BCE setting; disputed chronology": [
-2000,
-1001
],
"Second Temple period": "across",
"Second Temple period installation": "across",
"Second Temple period phases": "across",
"Second Temple period — manuscript": "across",
"Second Temple period — multiple manuscripts": "across",
"Second–fifth centuries CE": [
101,
500
],
"Second–third century CE; debated": [
101,
300
],
"Seventeenth century": [
1601,
1700
],
"Seventh century BCE inscription describing the 701 BCE campaign": [
-700,
-601
],
"Seventh century BCE surviving tablet": [
-700,
-601
],
"Seventh century BCE; Nineveh fell in 612 BCE.": [
-700,
-601
],
"Shortly after 81 CE": [
81,
81
],
"Sinai setting within the narrative; priestly legislation developed in a debated historical context.": "narrative",
"Sixteenth century": [
1501,
1600
],
"Sixth century BCE": [
-600,
-501
],
"Sixth century BCE events; surviving manuscript date requires separate assessment": [
-600,
-501
],
"Sixth century CE": [
501,
600
],
"Sixth–fifth centuries BCE": [
-600,
-401
],
"Solomon and the early divided monarchy through the ninth century BCE.": [
-970,
-801
],
"Solomon through the Babylonian exile and announcement of restoration.": [
-970,
-539
],
"Tenth century BCE": [
-1000,
-901
],
"Tenth century CE": [
901,
1000
],
"Tenth century CE — manuscript": [
901,
1000
],
"Third and second millennia BCE": [
-3000,
-1001
],
"Third and second millennia BCE; Approximately 1200–586 BCE; Approximately 332–63 BCE; 63 BCE–second century CE": "across",
"Third and second millennia BCE; Approximately 1200–586 BCE; Approximately 586–332 BCE; Approximately 332–63 BCE; 63 BCE–second century CE": "across",
"Third century CE": [
201,
300
],
"Third century CE — manuscript": [
201,
300
],
"Third–fourth century CE": [
201,
400
],
"Thirteenth century CE": [
1201,
1300
],
"Traditional dating in the 60s; many scholars propose late first or early second century.": [
60,
200
],
"Traditionally early 60s; many scholars propose later first-century dating.": [
60,
100
],
"Traditionally placed near Paul's death in the 60s; later dating debated.": [
60,
200
],
"Transition from judgeship to kingship.": "narrative",
"Twelfth century CE": [
1101,
1200
],
"Undated": "narrative",
"Usually dated c. 200 CE or third century; debated": [
200,
300
],
"Usually placed in the latter first century; relationship to 70 CE debated.": [
67,
100
],
"Vision framed in Belshazzar's reign; final composition debated": "across",
"Wilderness traditions between Sinai and Moab.": "narrative",
"Wisdom traditions from multiple periods.": "across"
});
const periods = Object.freeze([
 {id:"narrative", title:"Beginnings & covenant narratives", label:"Narrative sequence · dates unresolved", description:"Creation, patriarchs, Exodus and early Israel traditions. Narrative order is not a claim of calendar dates.", art:0},
 {id:"ancient", title:"The ancient Near East", label:"Before 1000 BCE", description:"Early civilizations, inscriptions and the world preceding the monarchies.", art:0},
 {id:"kingdoms", title:"Israel & Judah's kingdoms", label:"1000–801 BCE", description:"Monarchies, neighboring peoples and early royal inscriptions.", art:1},
 {id:"empires", title:"Assyria, Babylon & the prophets", label:"800–540 BCE", description:"Imperial expansion, prophetic texts, Jerusalem and the exile.", art:2},
 {id:"return", title:"Persia & the Hellenistic world", label:"539–64 BCE", description:"Restoration, Second Temple history and the Greek-speaking world.", art:3},
 {id:"jesus", title:"The world of Jesus", label:"63 BCE–33 CE", description:"Roman Judea, the setting of the Gospels and their central events.", art:4},
 {id:"church", title:"The apostolic & early Christian world", label:"34–150 CE", description:"Early churches, Roman history and the circulation of Christian writings.", art:5},
 {id:"transmission", title:"Manuscripts & the ancient church", label:"151–500 CE", description:"Early Christian authors, surviving manuscripts and textual transmission.", art:5},
 {id:"medieval", title:"Medieval transmission", label:"501–1499 CE", description:"Medieval manuscripts, traditions and scholarship.", art:5},
 {id:"modern", title:"Modern discovery & scholarship", label:"1500 CE onward", description:"Excavations, editions and the modern study of Scripture.", art:5},
 {id:"across", title:"Across historical periods", label:"Broad, multiple or recurring periods", description:"Records whose date spans or historical settings cannot be reduced to one era.", art:3},
 {id:"undated", title:"Study across Scripture", label:"No securely assigned historical date", description:"Literary, theological, linguistic, geographic and other records organized by subject, not a fabricated date.", art:0}
]);
const refs = {};
function source(ids,title,url,scope,bounds) {
 ids.split(" ").forEach(id=>refs[id]=Object.freeze({title,url,scope,bounds,checkedOn:"2026-12-29"}));
}
source("VE023 ARC-001 HC-EVIDENCE-1 HT-013 AD-028","University of Chicago · Ancient Israel catalog","https://oi-idb-static.uchicago.edu/multimedia/82/oimp31.pdf#page=83","The monument records victories of Merneptah, around 1208/1207 BCE, and contains an early non-biblical reference to Israel as a people. It does not date the Exodus.",[-1208,-1207]);
source("VE022 ARC-003 HC-EVIDENCE-5 AD-050","Louvre · Mesha Stele, AO 5066","https://collections.louvre.fr/en/ark%3A/53355/cl010120339","The Louvre catalog assigns the monument approximately 830–805 BCE and identifies it as a Moabite royal inscription about territorial gains against Israel. This is the catalog's dating, not an exact year.",[-830,-805]);
source("VE024 ARC-004 HC-EVIDENCE-7 AD-033","British Museum · Black Obelisk","https://artsandculture.google.com/asset/the-black-obelisk-of-shalmaneser-iii/KgEVw2i89-H2Aw?hl=en","The museum dates the monument to 825 BCE and identifies a tribute scene associated with Jehu. The monument's creation is distinct from the tribute event.",[-825,-825]);
source("PF-EVIDENCE-sennacherib-s-taylor-prism VE025 ARC-006 AD-036","British Museum · Taylor Prism","https://artsandculture.google.com/asset/sennacherib-the-assyrian-lays-siege-to-jerusalem/jQGyPHzdLoU8lw?hl=en","The museum dates the prism to 691 BCE; it recounts Sennacherib's earlier campaign against Judah in 701 BCE. The artifact date is not the date of the campaign.",[-691,-691]);
function periodFor(year){
 return year < -1000 ? "ancient" : year < -800 ? "kingdoms" : year < -539 ? "empires" : year < -63 ? "return" : year <= 33 ? "jesus" : year <= 150 ? "church" : year <= 500 ? "transmission" : year <=1499 ? "medieval" : "modern";
}
function classify(item){
 const date=String(item.date||"").trim(), check=refs[item.id]||null;
 const raw=check?.bounds || (Object.prototype.hasOwnProperty.call(dateIndex,date)?dateIndex[date]:null);
 let period,start=null,end=null,kind,unknownDate=false;
 if(Array.isArray(raw)){
   [start,end]=raw;
   period=periodFor(start);
   kind=check?"Artifact / inscription date · scoped source check": /composition|written|composed|authorship|dated to|gospel dating/i.test(date)?"Text dating · see record": /narrative|setting|associated with/i.test(date)?"Setting or associated date": item.category==="Scholarly commentary"?"Author or work date · see record": /manuscript|codex|papyr/i.test(item.title)&&item.category==="Manuscripts"?"Manuscript date": "Date supplied by record";
   if(start!==end || /approximately|\bc\.|around|century|after|before|possibly|probably|commonly|disput|debate|circa|early|late/i.test(date))kind+=" · approximate, range or open-ended";
 } else if(raw==="relative"){ period="jesus";start=33;end=33;kind="Relative narrative sequence · no exact date asserted"; }
 else if(raw==="narrative"){period="narrative";kind="Undated narrative setting";}
 else if(raw==="across"){period="across";kind="Broad or multiple periods";}
 else {period="undated";kind=date?"Date unresolved or not calendar-specific":"No date supplied";unknownDate=!!date&&raw===null;}
 return {period,start,end,kind,date,check,unknownDate};
}
function narrativeOrder(item){
 const m=/^HT-(\d+)$/.exec(item.id);
 if(m && Number(m[1])<=14) return Number(m[1]);
 const title=String(item.title).toLowerCase();
 const stages=[/creation|genesis 1/,/fall|eden/,/flood|noah/,/babel/,/abraham|patriarch/,/isaac/,/jacob/,/joseph/,/exodus|moses|egypt/,/sinai|wilderness/,/joshua|canaan/,/judges/];
 const i=stages.findIndex(re=>re.test(title));return i<0?100:i+1;
}
function group(items){
 const buckets=new Map(periods.map(p=>[p.id,[]]));
 for(const item of items){const info=classify(item);buckets.get(info.period).push({item,info});}
 return periods.map(p=>{
 const records=buckets.get(p.id);
 records.sort((a,b)=>{
  if(p.id==="narrative")return narrativeOrder(a.item)-narrativeOrder(b.item)||a.item.title.localeCompare(b.item.title)||a.item.id.localeCompare(b.item.id);
  if(a.info.start!==null&&b.info.start!==null)return a.info.start-b.info.start||a.info.end-b.info.end||a.item.title.localeCompare(b.item.title)||a.item.id.localeCompare(b.item.id);
  return a.item.category.localeCompare(b.item.category)||a.item.title.localeCompare(b.item.title)||a.item.id.localeCompare(b.item.id);
 });
 return {...p,records};
 }).filter(p=>p.records.length);
}
function sections(value){
 return String(value||"").split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean).map(text=>{
  const m=/^([A-Za-z][A-Za-z &/()’'–-]{1,65}):\s*([\s\S]+)$/.exec(text);
  return m?{heading:m[1],text:m[2]}:{heading:"",text};
 });
}
function preview(item){
 const parts=sections(item.text||item.description);
 const selected=parts.find(p=>!p.heading&&p.text.length>45)||parts.find(p=>/historical context|summary|biblical description|preserved contents|semantic range|meaning|major themes|original historical|book structure|overview/i.test(p.heading))||parts.find(p=>p.text.length>50)||parts[0];
 const text=(selected?.text||"Open the full research record.").replace(/\s+/g," ").trim();
 return text.length>210?text.slice(0,207).replace(/\s+\S*$/,"")+"…":text;
}
const api=Object.freeze({periods,classify,group,sections,preview});
if(typeof module==="object"&&module.exports)module.exports=api;
else root.DesertBibleChronology=api;
})(typeof globalThis!=="undefined"?globalThis:this);
