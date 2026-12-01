function openCultureDailyLife(workspace) {
  "use strict";

  const periods = [
    ["ancient","Ancient Near Eastern background",
     "Third and second millennia BCE",
     "Mesopotamian and Egyptian civilizations provide comparative evidence for ancient households, agriculture, administration and law. Such parallels do not independently establish the dates of biblical patriarchal narratives."],

    ["iron","Israel and Judah",
     "Approximately 1200–586 BCE",
     "Iron Age settlements, pottery, agricultural installations, inscriptions and household remains provide evidence for Israelite and Judahite society."],

    ["exile","Exile and Persian period",
     "Approximately 586–332 BCE",
     "Babylonian and Persian administration shaped taxation, settlement, community identity and the restoration of Jerusalem."],

    ["greek","Hellenistic period",
     "Approximately 332–63 BCE",
     "Greek political and cultural influence interacted with existing Jewish languages, customs and religious institutions."],

    ["roman","Roman and early Christian period",
     "63 BCE–second century CE",
     "Roman administration, provincial economies, Jewish religious institutions and Mediterranean urban communities form important contexts for New Testament research."]
  ];

  const sources = {
    borowski:{
      author:"Oded Borowski",
      title:"What Was Life like in Biblical Times?",
      type:"Academic archaeological synthesis",
      url:"https://thetorah.com/article/what-was-life-like-in-biblical-times",
      note:"Research on material culture and the reconstruction of ancient Israelite households."
    },

    borowskiBook:{
      author:"Oded Borowski",
      title:"Daily Life in Biblical Times",
      type:"Scholarly monograph, Society of Biblical Literature, 2003",
      url:"https://books.google.com/books/about/Daily_Life_in_Biblical_Times.html?id=cIOjVnRo41wC",
      note:"Academic study of rural life, households, economy, administration and cultural activities. Full access may require purchase or library access."
    },

    miller:{
      author:"Robert D. Miller II; BAS Staff summary",
      title:"Daily Life in Ancient Israel",
      type:"Archaeological research summary",
      url:"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-israel/daily-life-in-ancient-israel/",
      note:"Early Iron Age villages, housing and agriculture."
    },

    met:{
      author:"Metropolitan Museum of Art",
      title:"Roman Art: A Resource for Educators",
      type:"Museum educational publication",
      url:"https://resources.metmuseum.org/resources/metpublications/pdf/Roman_Art_A_Resource_for_Educators.pdf",
      note:"Roman material culture and daily life. Includes discussion of evidence limitations."
    },

    abs:{
      author:"American Bible Society",
      title:"How People Made a Living in the Time of Jesus",
      type:"Biblical cultural introduction",
      url:"https://www.americanbible.org/engage/bible-resources/articles/how-people-made-a-living-in-the-time-of-jesus/",
      note:"Introductory information on occupations. Compare with primary evidence and specialist scholarship."
    },

    bas:{
      author:"Biblical Archaeology Society",
      title:"Life in the Ancient World",
      type:"Archaeological reading collection",
      url:"https://www.biblicalarchaeology.org/free-ebooks/life-in-the-ancient-world/",
      note:"Households, crafts and Mediterranean material culture. Registration may be required."
    },

    oracc:{
      author:"Open Richly Annotated Cuneiform Corpus",
      title:"ORACC",
      type:"Primary text research corpus",
      url:"https://oracc.museum.upenn.edu/",
      note:"Ancient Mesopotamian texts, including administrative and royal documents."
    },

    cdli:{
      author:"Cuneiform Digital Library Initiative",
      title:"Cuneiform Digital Library",
      type:"Primary document catalogue",
      url:"https://cdli.earth/",
      note:"Digitized cuneiform documents and catalogue records."
    },

    british:{
      author:"British Museum",
      title:"Collection Online",
      type:"Museum artifact catalogue",
      url:"https://www.britishmuseum.org/collection",
      note:"Research artifacts by date, material, provenance and object type."
    },

    metObjects:{
      author:"Metropolitan Museum of Art",
      title:"Museum Collection",
      type:"Museum artifact catalogue",
      url:"https://www.metmuseum.org/art/collection",
      note:"Ancient Near Eastern, Egyptian, Greek and Roman material culture."
    },

    odyssey:{
      author:"Society of Biblical Literature",
      title:"Bible Odyssey",
      type:"Academic educational resource",
      url:"https://www.bibleodyssey.org/",
      note:"Articles by biblical scholars on historical, social and literary contexts."
    },

    perseus:{
      author:"Perseus Digital Library",
      title:"Greek and Roman Texts",
      type:"Primary literary texts",
      url:"https://www.perseus.tufts.edu/",
      note:"Classical texts and language resources."
    },

    papyri:{
      author:"Papyri.info",
      title:"Documentary Papyri",
      type:"Primary document research database",
      url:"https://papyri.info/",
      note:"Ancient letters, contracts, receipts and administrative documents, especially from Egypt."
    },

    sefaria:{
      author:"Sefaria",
      title:"Jewish Textual Library",
      type:"Primary and traditional Jewish literature",
      url:"https://www.sefaria.org/texts",
      note:"Includes biblical and rabbinic literature. Later rabbinic traditions must not automatically be projected into earlier periods."
    },

    step:{
      author:"Tyndale House, Cambridge",
      title:"STEP Bible",
      type:"Biblical language research",
      url:"https://www.stepbible.org/",
      note:"Hebrew and Greek vocabulary, textual comparison and contextual research."
    },

    dss:{
      author:"Israel Museum",
      title:"Digital Dead Sea Scrolls",
      type:"Primary manuscript evidence",
      url:"https://dss.collections.imj.org.il/",
      note:"Selected ancient Jewish manuscripts and sectarian writings."
    },

    yale:{
      author:"Christine Hayes, Yale University",
      title:"Introduction to the Old Testament",
      type:"University lecture series",
      url:"https://oyc.yale.edu/religious-studies/rlst-145",
      note:"Historical, literary and religious contexts of the Hebrew Bible."
    },

    yaleNT:{
      author:"Dale B. Martin, Yale University",
      title:"Introduction to New Testament History and Literature",
      type:"University lecture series",
      url:"https://oyc.yale.edu/religious-studies/rlst-152",
      note:"New Testament literature and early Christian historical contexts."
    },

    coins:{
      author:"Roman Provincial Coinage project",
      title:"Roman Provincial Coinage Online",
      type:"Numismatic research database",
      url:"https://rpc.ashmus.ox.ac.uk/",
      note:"Provincial coinage, rulers, inscriptions, chronology and issuing authorities."
    },

    rrc:{
      author:"American Numismatic Society",
      title:"Online Coins of the Roman Empire",
      type:"Numismatic research database",
      url:"https://numismatics.org/ocre/",
      note:"Imperial coin types and associated numismatic evidence."
    }
  };

  /*
    Entry structure:
    ID, topic, category, relevant periods,
    biblical description, historical context,
    evidence to examine, limitations,
    Scripture references, research source IDs.

    Historical summaries are editorial synthesis,
    not direct quotations from listed sources.

    Corpus links are research starting points,
    not citations to individually verified objects.
  */

  const records = [

    [
      "housing",
      "Houses and domestic architecture",
      "Household",
      ["iron","roman"],
      "Biblical texts mention houses, rooftops, upper rooms, doors and domestic courtyards.",
      "Iron Age settlements include pillared domestic buildings often described as four-room houses. Domestic space could accommodate food storage, processing and animals. Roman-period housing varied greatly between villages, urban apartments and wealthy residences.",
      "Building foundations, pillars, hearths, storage jars, roof materials and settlement plans.",
      "The four-room house was not universal, and building design alone cannot establish the ethnicity of its occupants.",
      ["Deuteronomy 22:8","Joshua 2:15","1 Kings 17:19","Mark 2:1-4","Acts 20:7-9"],
      ["miller","borowskiBook","met","bas"]
    ],

    [
      "family",
      "Family and extended households",
      "Household",
      ["ancient","iron","exile","greek","roman"],
      "Genealogies, inheritance narratives and household instructions emphasize family relationships and obligations.",
      "Ancient households could combine kinship, production, property ownership, dependents and enslaved persons. Household structures differed by wealth, region and historical period.",
      "Genealogies, domestic architecture, marriage contracts, inheritance documents and household inventories.",
      "Biblical genealogies can serve literary and theological purposes in addition to recording ancestry.",
      ["Genesis 46:8-27","Joshua 7:14","Ruth 4:13-22","Ephesians 6:1-9","1 Timothy 5:8"],
      ["borowskiBook","papyri","met","odyssey"]
    ],

    [
      "marriage",
      "Marriage and betrothal",
      "Household",
      ["ancient","iron","exile","greek","roman"],
      "Marriage narratives describe negotiations, gifts, family involvement and obligations.",
      "Marriage could establish alliances between families and organize property, inheritance and household responsibilities. Jewish, Greek and Roman legal arrangements were not identical.",
      "Marriage contracts, dowry records, legal texts and family correspondence.",
      "Do not treat every marriage narrative as a universal legal requirement or assume that later wedding traditions existed unchanged in earlier centuries.",
      ["Genesis 24","Genesis 29:15-30","Deuteronomy 24:1-4","Matthew 1:18-25","John 2:1-11"],
      ["cdli","papyri","sefaria","odyssey"]
    ],

    [
      "women",
      "Women, work and property",
      "Household",
      ["ancient","iron","exile","greek","roman"],
      "Scripture portrays women as agricultural workers, household managers, merchants, patrons, prophets and participants in religious communities.",
      "Women's social and legal opportunities varied with wealth, family position, citizenship, local law and historical circumstances. Documentary records attest to women's participation in economic transactions.",
      "Property documents, commercial correspondence, inscriptions, domestic production tools and burial evidence.",
      "Elite literary sources do not necessarily describe the experiences of all women.",
      ["Judges 4:4-9","Ruth 2","Proverbs 31:10-31","Luke 8:1-3","Acts 16:14-15","Romans 16:1-2"],
      ["papyri","borowskiBook","met","odyssey"]
    ],

    [
      "children",
      "Children and upbringing",
      "Household",
      ["iron","exile","greek","roman"],
      "Biblical literature addresses parental teaching, childhood, discipline and family responsibilities.",
      "Children participated in household activities and learned skills through family and community life. Access to formal education varied significantly.",
      "Educational texts, toys, inscriptions, household evidence and ancient biographies.",
      "Evidence does not support assuming universal literacy or a standardized school system across biblical society.",
      ["Deuteronomy 6:4-9","Proverbs 1:8-9","Luke 2:41-52","Ephesians 6:1-4"],
      ["borowskiBook","met","odyssey"]
    ],

    [
      "agriculture",
      "Agriculture and seasonal life",
      "Food and agriculture",
      ["ancient","iron","exile","greek","roman"],
      "Grain, vineyards, orchards, sowing, reaping and harvest imagery appear throughout Scripture.",
      "Wheat and barley were important crops in the southern Levant. Agriculture depended on local rainfall, soils, labor and access to water. Farming conditions differed substantially from irrigated regions of Egypt and Mesopotamia.",
      "Carbonized seeds, pollen, agricultural terraces, sickle blades, storage facilities and ancient agricultural texts.",
      "Modern agricultural calendars cannot be applied uniformly to every ancient region or historical period.",
      ["Genesis 26:12","Deuteronomy 8:7-9","Ruth 1:22","Amos 9:13","Matthew 13:3-9","James 5:7"],
      ["borowski","miller","abs","oracc"]
    ],

    [
      "gleaning",
      "Gleaning and poverty relief",
      "Food and agriculture",
      ["iron","exile"],
      "Israelite legal texts instruct landholders to leave certain agricultural produce for vulnerable persons, including foreigners, orphans and widows.",
      "Gleaning involves gathering produce remaining after harvesting. The book of Ruth presents this practice within a narrative of poverty, kinship and social protection.",
      "Agricultural tools, landholding records, legal traditions and harvest accounts.",
      "A prescribed legal obligation is not proof that every landowner consistently followed it.",
      ["Leviticus 19:9-10","Deuteronomy 24:19-22","Ruth 2"],
      ["borowskiBook","yale","odyssey"]
    ],

    [
      "shepherding",
      "Shepherds and livestock",
      "Food and agriculture",
      ["ancient","iron","exile","greek","roman"],
      "Sheep, goats, cattle and shepherding appear in agricultural accounts, sacrifices and metaphors for leadership.",
      "Livestock supplied food, fibers, hides and other resources. Herding practices depended on seasonal pasture, geography and household organization.",
      "Animal bones, sheepfolds, pastoral settlements, wool-processing tools and administrative records.",
      "Shepherd imagery often serves moral or theological purposes and does not necessarily describe literal pastoral techniques.",
      ["Genesis 30:25-43","1 Samuel 17:34-36","Psalm 23","Ezekiel 34","John 10:1-18"],
      ["borowski","borowskiBook","abs","oracc"]
    ],

    [
      "bread",
      "Bread, grain and milling",
      "Food and agriculture",
      ["ancient","iron","exile","greek","roman"],
      "Bread appears as ordinary food, sacrificial material, hospitality and religious symbolism.",
      "Grain processing required substantial labor. Milling stones, ovens and cooking installations provide evidence for food preparation in domestic and commercial settings.",
      "Grinding stones, ovens, grain remains, baking installations and ancient representations of food preparation.",
      "The shape, ingredients and preparation of ancient bread differed by region and available resources.",
      ["Genesis 18:6","Leviticus 2:1-7","Judges 7:13","Matthew 6:11","John 6:35"],
      ["borowski","borowskiBook","metObjects"]
    ],

    [
      "oil",
      "Olive cultivation and oil",
      "Food and agriculture",
      ["iron","exile","greek","roman"],
      "Olive oil appears in cooking, lighting, anointing and religious offerings.",
      "Olive processing produced oil through crushing and pressing. Archaeological installations reveal production at household and larger economic scales.",
      "Olive pits, crushing stones, pressing installations, storage vessels and commercial records.",
      "The function of a particular installation must be established through archaeological context rather than visual resemblance alone.",
      ["Exodus 27:20","Deuteronomy 8:8","2 Kings 4:1-7","Luke 10:34","James 5:14"],
      ["borowskiBook","british","metObjects"]
    ],

    [
      "wine",
      "Vineyards and wine production",
      "Food and agriculture",
      ["ancient","iron","exile","greek","roman"],
      "Wine and vineyards occur in agricultural descriptions, celebrations, prophetic imagery and religious observance.",
      "Grape cultivation and fermentation formed part of Mediterranean agriculture. Production and distribution involved pressing installations and storage containers.",
      "Grape remains, winepresses, jars, amphorae and commercial inscriptions.",
      "Not every rock-cut basin was a winepress, and archaeological evidence does not establish the symbolic meaning of an individual passage.",
      ["Genesis 9:20-21","Isaiah 5:1-7","Amos 9:14","John 2:1-11","1 Corinthians 11:20-26"],
      ["borowskiBook","metObjects","british"]
    ],

    [
      "water",
      "Water, wells and cisterns",
      "Food and agriculture",
      ["ancient","iron","exile","greek","roman"],
      "Wells, springs, cisterns and water collection feature in narratives and prophetic imagery.",
      "Communities used water-storage installations and natural sources according to local environmental conditions. Reliable water access affected settlement and agriculture.",
      "Rock-cut cisterns, channels, reservoirs, wells and hydraulic installations.",
      "Different water systems belong to different periods; later Roman infrastructure should not automatically be attributed to Iron Age settlements.",
      ["Genesis 24:11-20","2 Kings 20:20","Jeremiah 2:13","John 4:5-26"],
      ["borowskiBook","miller","metObjects"]
    ],

    [
      "fishing",
      "Fishing and maritime livelihoods",
      "Occupations",
      ["iron","greek","roman"],
      "Fishing is an important occupation and metaphor in the Gospels.",
      "Fishing supported communities near major lakes, rivers and coastal waters. Equipment, processing methods and trading arrangements varied by location.",
      "Fish remains, hooks, net weights, boat remains and harbour installations.",
      "A boat or fishing object cannot be assigned to a named biblical individual without specific identifying evidence.",
      ["Ezekiel 47:10","Matthew 4:18-22","Luke 5:1-11","John 21:1-14"],
      ["abs","british","metObjects"]
    ],

    [
      "textiles",
      "Textiles, weaving and clothing",
      "Occupations",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts mention wool, linen, garments, weaving and dyed fabrics.",
      "Textile production involved acquiring fibers, spinning, weaving and sometimes dyeing. Clothing could communicate occupation, status and cultural identity.",
      "Spindle whorls, loom weights, preserved textiles, dye residues and visual representations.",
      "Organic materials often decay, making complete reconstructions uncertain.",
      ["Exodus 28:1-43","Proverbs 31:13-24","Ezekiel 27:7","Acts 16:14","John 19:23-24"],
      ["borowskiBook","metObjects","british","bas"]
    ],

    [
      "pottery",
      "Pottery and ceramic production",
      "Occupations",
      ["ancient","iron","exile","greek","roman"],
      "Clay vessels appear in food storage, cooking, ritual imagery and prophetic demonstrations.",
      "Pottery is particularly important to archaeological chronology because ceramic forms and production techniques changed over time.",
      "Kilns, pottery fragments, vessel forms, petrographic analyses and sealed archaeological deposits.",
      "A pottery type generally provides a date range, not an exact year or identification of its owner.",
      ["Jeremiah 18:1-6","Jeremiah 19:1-11","Lamentations 4:2","2 Corinthians 4:7"],
      ["borowskiBook","british","metObjects"]
    ],

    [
      "metalwork",
      "Metalworking and technology",
      "Occupations",
      ["ancient","iron","exile","greek","roman"],
      "Scripture describes metal tools, weapons, jewelry and religious objects.",
      "Copper alloys and iron were important materials. Production involved specialized knowledge of smelting, refining, casting or forging, depending on the metal.",
      "Slag, furnaces, molds, crucibles, tools and metallurgical analyses.",
      "The transition between archaeological metal-age classifications was gradual and regionally variable.",
      ["Genesis 4:22","Exodus 31:1-5","1 Samuel 13:19-22","Isaiah 44:12","Acts 19:24"],
      ["british","metObjects","borowskiBook"]
    ],

    [
      "builders",
      "Builders, artisans and carpentry",
      "Occupations",
      ["ancient","iron","exile","greek","roman"],
      "Biblical narratives describe construction workers, skilled craftsmen and artisans.",
      "Building could involve stoneworking, timber preparation, plastering and other specialized crafts. The Greek word tekton can denote a craftsman or builder and should not always be restricted to modern carpentry.",
      "Tools, unfinished building materials, construction traces, workshop remains and occupational inscriptions.",
      "The Gospel descriptions do not establish precisely which materials Jesus or Joseph worked with.",
      ["Exodus 35:30-35","1 Kings 5:13-18","Nehemiah 3","Matthew 13:55","Mark 6:3"],
      ["abs","step","bas","metObjects"]
    ],

    [
      "trade",
      "Trade, merchants and markets",
      "Economics",
      ["ancient","iron","exile","greek","roman"],
      "Biblical writings describe merchants, imported goods, markets and economic misconduct.",
      "Long-distance trade connected communities through land and maritime networks. Local markets distributed food, manufactured goods and other resources.",
      "Commercial documents, imported ceramics, seals, cargo remains and standardized weights.",
      "Imported goods demonstrate exchange networks but do not always identify the precise route or merchant involved.",
      ["Genesis 37:25-28","Ezekiel 27","Amos 8:4-6","Matthew 21:12-13","Revelation 18:11-19"],
      ["oracc","papyri","met","british"]
    ],

    [
      "weights",
      "Weights, measures and silver",
      "Economics",
      ["ancient","iron","exile","greek","roman"],
      "Shekels, talents, ephahs and other units appear in commercial, legal and religious contexts.",
      "Precious metal could be weighed for transactions before widespread coin use. Weight and capacity systems differed by place and period.",
      "Inscribed weights, balances, metal hoards, measuring vessels and transaction documents.",
      "A shekel was originally a weight designation, not necessarily a minted coin. Exact modern conversions depend on the historical standard being used.",
      ["Genesis 23:16","Leviticus 19:35-36","Proverbs 11:1","Amos 8:5"],
      ["british","cdli","borowskiBook","step"]
    ],

    [
      "coins",
      "Coins and monetary systems",
      "Economics",
      ["exile","greek","roman"],
      "New Testament passages mention denarii, drachmas and other monetary denominations.",
      "Coinage circulated under Persian, Hellenistic, Jewish and Roman authorities. Coins may carry portraits, symbols, inscriptions and political messages.",
      "Coin hoards, excavated coins, minting records, legends and numismatic catalogues.",
      "Ancient coin values cannot be reliably converted into a single modern dollar amount. Purchasing power varied.",
      ["Matthew 20:1-16","Matthew 22:15-22","Mark 12:41-44","Luke 15:8-10"],
      ["coins","rrc","british"]
    ],

    [
      "taxation",
      "Taxes, tribute and administration",
      "Economics",
      ["ancient","iron","exile","greek","roman"],
      "Scripture describes tribute, royal levies, taxation and tax collectors.",
      "Ancient governments extracted resources through labor obligations, agricultural levies, tribute and monetary payments. Systems differed among kingdoms and empires.",
      "Tax receipts, royal inscriptions, administrative tablets, ostraca and official correspondence.",
      "A biblical reference to taxation does not establish the precise tax rate or complete administrative system.",
      ["1 Kings 12:1-19","2 Kings 23:35","Nehemiah 5:1-5","Matthew 9:9","Luke 19:1-10","Romans 13:6-7"],
      ["oracc","cdli","papyri","met"]
    ],

    [
      "debt",
      "Debt, loans and economic hardship",
      "Economics",
      ["ancient","iron","exile","greek","roman"],
      "Biblical laws and narratives address borrowing, debt release, poverty and exploitation.",
      "Credit could support agricultural production and trade but also expose households to land loss, dependency and servitude.",
      "Loan contracts, interest agreements, debt records and ancient legal collections.",
      "Legal prescriptions concerning debt release do not demonstrate that such releases were consistently practiced.",
      ["Exodus 22:25-27","Deuteronomy 15:1-11","2 Kings 4:1","Nehemiah 5:1-13","Matthew 18:23-35"],
      ["cdli","oracc","papyri","yale"]
    ],

    [
      "slavery",
      "Slavery and dependent labor",
      "Law and society",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts describe slavery, debt-related servitude, captive labor and relationships between enslaved persons and owners.",
      "Ancient slavery involved profound inequality and restricted freedom. Conditions varied by legal system, status and occupation. Enslavement could result from warfare, birth, sale or other circumstances.",
      "Slave-sale documents, manumission inscriptions, legal texts, household records and correspondence.",
      "Ancient slavery must not be reduced to voluntary employment. Differences between historical systems do not remove coercion or exploitation.",
      ["Exodus 21:2-11","Leviticus 25:39-46","Deuteronomy 23:15-16","Ephesians 6:5-9","Philemon 8-21"],
      ["papyri","cdli","met","yaleNT"]
    ],

    [
      "land",
      "Land ownership and inheritance",
      "Law and society",
      ["ancient","iron","exile","greek","roman"],
      "Land allotments, inheritance, redemption and disputes over property appear throughout Scripture.",
      "Land was an economic resource and a foundation of household security. Ownership, tenancy and transfer operated within differing customary and legal arrangements.",
      "Land-sale tablets, boundary descriptions, property contracts and administrative records.",
      "Biblical land laws and narrative ideals must be distinguished from demonstrated historical practice.",
      ["Leviticus 25:23-34","Numbers 27:1-11","Ruth 4:1-12","1 Kings 21","Jeremiah 32:6-15"],
      ["cdli","papyri","borowskiBook","yale"]
    ],

    [
      "courts",
      "Courts, witnesses and justice",
      "Law and society",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts describe elders, judges, witnesses and judicial proceedings.",
      "Ancient justice could involve local authorities, royal officials or imperial institutions. City gates were significant public spaces in some Israelite narratives.",
      "Court documents, legal collections, administrative correspondence and public architecture.",
      "Do not equate ancient judicial institutions with modern independent court systems or constitutional rights.",
      ["Deuteronomy 16:18-20","Deuteronomy 19:15-21","Ruth 4:1-12","Amos 5:10-15","Acts 25:1-12"],
      ["oracc","cdli","papyri","yale"]
    ],

    [
      "hospitality",
      "Hospitality and social obligations",
      "Law and society",
      ["ancient","iron","exile","greek","roman"],
      "Biblical narratives portray the reception of travelers, the provision of food and lodging, and obligations toward guests.",
      "Hospitality could create reciprocal relationships and provide protection in environments where travel and accommodation were uncertain.",
      "Travel correspondence, ancient literary accounts, domestic architecture and guest-host traditions.",
      "Narrative portrayals of hospitality may communicate moral ideals rather than document universal social behavior.",
      ["Genesis 18:1-8","Judges 19:16-21","Luke 10:30-37","Romans 12:13","Hebrews 13:2"],
      ["odyssey","perseus","met"]
    ],

    [
      "honor",
      "Honor, shame and social status",
      "Law and society",
      ["iron","exile","greek","roman"],
      "Biblical writings refer to reputation, public disgrace, social rank and concern for one's name.",
      "Reputation and social standing were important in many ancient Mediterranean societies. Family relationships, wealth, citizenship and public recognition could influence status.",
      "Honorific inscriptions, biographies, legal texts and public monuments.",
      "Honor-shame models are interpretive frameworks, not universal explanations of every ancient person's motivation.",
      ["Proverbs 22:1","Luke 14:7-11","Romans 12:10","Philippians 2:3-11","James 2:1-7"],
      ["met","perseus","yaleNT"]
    ],

    [
      "patronage",
      "Patronage and benefaction",
      "Law and society",
      ["greek","roman"],
      "New Testament texts describe benefactors, hospitality, financial support and social obligations.",
      "Patronage linked people through unequal exchanges of assistance, resources, influence and loyalty. Public benefactions could also confer civic prestige.",
      "Honorific inscriptions, civic decrees, financial records and literary descriptions.",
      "Not every gift or relationship of support in the New Testament should be classified automatically as formal Roman patronage.",
      ["Luke 7:1-5","Luke 22:24-27","Romans 16:1-2","Philippians 4:10-18"],
      ["met","papyri","perseus","yaleNT"]
    ],

    [
      "literacy",
      "Literacy, scribes and education",
      "Language and education",
      ["ancient","iron","exile","greek","roman"],
      "Biblical writings describe scribes, letters, written law and the public reading of texts.",
      "Writing supported administration, commerce, religious traditions and communication. Literacy levels and the ability to compose documents differed across society.",
      "Ostraca, inscriptions, writing exercises, papyri, tablets and manuscript remains.",
      "The survival of writing establishes the existence of literate individuals, not universal population literacy.",
      ["Deuteronomy 31:9-13","Jeremiah 36","Ezra 7:6","Nehemiah 8:1-8","Luke 4:16-21"],
      ["borowskiBook","cdli","papyri","dss"]
    ],

    [
      "languages",
      "Languages of the biblical world",
      "Language and education",
      ["ancient","iron","exile","greek","roman"],
      "The biblical corpus includes Hebrew, Aramaic and Greek. Certain passages explicitly identify linguistic differences.",
      "Language use changed through migration, imperial administration and cultural contact. Aramaic became widely used across parts of the Near East, while Greek was prominent in the Hellenistic and Roman eastern Mediterranean.",
      "Multilingual inscriptions, manuscripts, administrative texts and documentary papyri.",
      "The language of a surviving written Gospel does not prove the precise spoken language of every recorded conversation.",
      ["2 Kings 18:26","Ezra 4:8","Daniel 2:4","Acts 21:37-40","John 19:20"],
      ["step","dss","oracc","papyri"]
    ],

    [
      "temple",
      "Temples, sanctuaries and worship",
      "Religion and ritual",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts describe altars, sanctuaries, priesthoods and temple worship.",
      "Temples could function as religious, administrative and economic institutions. Their architecture and practices varied between societies.",
      "Sanctuary remains, ritual objects, inscriptions, architectural plans and religious texts.",
      "The existence of an ancient sanctuary does not establish that every biblical ritual associated with it occurred as described.",
      ["Exodus 25:8","1 Kings 6","2 Kings 23","Ezra 6:13-18","John 2:13-22"],
      ["yale","oracc","british","odyssey"]
    ],

    [
      "sacrifice",
      "Sacrifices and offerings",
      "Religion and ritual",
      ["ancient","iron","exile","greek","roman"],
      "Levitical texts distinguish several kinds of offerings with differing ritual purposes.",
      "Animal and agricultural offerings formed part of numerous ancient religious systems. Israelite and Jewish practices must be interpreted within their specific textual and historical settings.",
      "Altars, faunal remains, ritual installations and liturgical or administrative documents.",
      "Similar sacrificial practices in neighboring societies do not necessarily imply identical theology or direct literary dependence.",
      ["Leviticus 1","Leviticus 2","Leviticus 16","1 Samuel 15:22","Hebrews 10:1-18"],
      ["yale","oracc","borowskiBook","odyssey"]
    ],

    [
      "sabbath",
      "Sabbath and sacred time",
      "Religion and ritual",
      ["iron","exile","greek","roman"],
      "Biblical laws prescribe Sabbath rest, and later texts discuss its observance and interpretation.",
      "Sabbath observance became a significant feature of Jewish religious life. Interpretations of appropriate conduct developed within different communities.",
      "Biblical legal texts, Second Temple Jewish writings and later rabbinic discussions.",
      "Later rabbinic regulations cannot automatically establish first-century or Iron Age practice.",
      ["Exodus 20:8-11","Deuteronomy 5:12-15","Nehemiah 13:15-22","Mark 2:23-28","Luke 13:10-17"],
      ["sefaria","dss","yale","yaleNT"]
    ],

    [
      "festivals",
      "Festivals and religious calendars",
      "Religion and ritual",
      ["iron","exile","greek","roman"],
      "Scripture describes Passover, Unleavened Bread, Weeks, Booths and other sacred occasions.",
      "Agricultural seasons, communal memory and religious observance shaped festival calendars. Historical developments affected how festivals were celebrated.",
      "Biblical calendars, pilgrimage traditions, ancient Jewish writings and calendar documents.",
      "Different Jewish groups could disagree about calendar calculations. Modern dates vary annually for lunar-based observances.",
      ["Exodus 12","Leviticus 23","Deuteronomy 16","John 7:2","Acts 2:1"],
      ["yale","dss","sefaria","odyssey"]
    ],

    [
      "purity",
      "Ritual purity and cleansing",
      "Religion and ritual",
      ["iron","exile","greek","roman"],
      "Biblical laws address ritual impurity associated with bodily conditions, death and other circumstances.",
      "Ritual purity concerned participation in sacred life. Archaeological evidence from the Second Temple period includes stepped pools commonly identified as ritual baths.",
      "Ritual installations, stone vessels, legal texts and ancient Jewish writings.",
      "Ritual impurity is not necessarily moral wrongdoing, physical dirt or infectious disease. Individual installations require contextual interpretation.",
      ["Leviticus 11","Leviticus 15","Numbers 19","Mark 7:1-23","John 2:6"],
      ["yale","dss","sefaria","odyssey"]
    ],

    [
      "synagogue",
      "Synagogues and communal gatherings",
      "Religion and ritual",
      ["greek","roman"],
      "The Gospels and Acts describe synagogues as settings for reading, teaching and communal activity.",
      "Ancient synagogues served Jewish communal functions. Their architectural forms and precise institutional development varied.",
      "Synagogue inscriptions, assembly buildings, architectural remains and literary testimony.",
      "Later synagogue layouts, leadership structures and liturgies should not be projected unchanged into the first century.",
      ["Luke 4:16-30","Mark 1:21-28","Acts 13:14-16","Acts 17:1-3"],
      ["odyssey","british","yaleNT"]
    ],

    [
      "church",
      "Early Christian gatherings",
      "Religion and ritual",
      ["roman"],
      "New Testament letters describe communal meals, teaching, prayer, worship and gatherings associated with households.",
      "Early Christian communities operated within Roman urban and domestic environments. Surviving literary evidence indicates considerable diversity in community organization.",
      "Early Christian writings, household architecture, inscriptions and later meeting-space archaeology.",
      "Later purpose-built churches and developed liturgical institutions cannot automatically be assigned to first-century communities.",
      ["Acts 2:42-47","Romans 16:3-5","1 Corinthians 11:17-34","Colossians 4:15"],
      ["yaleNT","met","odyssey"]
    ],

    [
      "lamps",
      "Lighting and oil lamps",
      "Material culture",
      ["ancient","iron","exile","greek","roman"],
      "Lamps appear in domestic descriptions, worship and parables.",
      "Ceramic oil lamps were common lighting devices. Their shapes, styles and manufacturing methods changed over time.",
      "Excavated lamps, residues, manufacturing molds and archaeological contexts.",
      "The symbolic meaning of a lamp in a passage must be established through literary context, not solely through artifact comparison.",
      ["Exodus 27:20-21","1 Samuel 3:3","Psalm 119:105","Matthew 5:15","Matthew 25:1-13"],
      ["british","metObjects","borowskiBook"]
    ],

    [
      "seals",
      "Seals and administrative identity",
      "Material culture",
      ["ancient","iron","exile","greek","roman"],
      "Seals and signet rings appear in biblical accounts of authority, transactions and document authentication.",
      "Seals could identify individuals, institutions or ownership and could secure containers and documents.",
      "Cylinder seals, stamp seals, clay seal impressions and associated inscriptions.",
      "A name on an artifact does not automatically identify its owner as a biblical person with the same name.",
      ["Genesis 38:18","1 Kings 21:8","Esther 8:8","Jeremiah 32:10-14"],
      ["british","metObjects","cdli"]
    ],

    [
      "music",
      "Music and musical instruments",
      "Material culture",
      ["ancient","iron","exile","greek","roman"],
      "Scripture refers to singing, stringed instruments, horns, percussion and worship music.",
      "Music accompanied religious observances, public celebrations, mourning and entertainment.",
      "Instrument remains, figurines, reliefs, inscriptions and ancient literary descriptions.",
      "The exact sounds, tuning systems and meanings of some ancient instrument names remain uncertain.",
      ["Genesis 4:21","1 Samuel 16:23","Psalm 150","Daniel 3:5","Ephesians 5:19"],
      ["borowskiBook","metObjects","british","step"]
    ],

    [
      "meals",
      "Meals, dining and banquets",
      "Food and agriculture",
      ["ancient","iron","exile","greek","roman"],
      "Meals serve as settings for hospitality, covenant relationships, celebration and religious teaching.",
      "Dining arrangements could express social hierarchy. Some Greco-Roman banquets used reclining arrangements, particularly in wealthier settings.",
      "Dining rooms, ceramic vessels, food remains, paintings and literary accounts.",
      "Elite banquet customs cannot be generalized to all ordinary meals or households.",
      ["Genesis 43:31-34","Esther 1:3-8","Luke 14:7-24","John 13:23-26","1 Corinthians 11:17-34"],
      ["met","bas","perseus"]
    ],

    [
      "roads",
      "Roads, travel and transportation",
      "Travel and communication",
      ["ancient","iron","exile","greek","roman"],
      "Journeys, roads, pack animals and travel difficulties feature throughout biblical narratives.",
      "Travel depended on terrain, weather, political conditions, available transport and access to supplies. Roman roads supported military movement, administration and commerce.",
      "Road remains, milestones, bridges, travel documents and geographical descriptions.",
      "A modern road or traditional pilgrimage route does not establish the precise route of a biblical journey.",
      ["Genesis 24:10","Isaiah 40:3-4","Luke 10:30","Acts 8:26-39","Acts 28:13-16"],
      ["met","perseus","british"]
    ],

    [
      "shipping",
      "Ships and maritime travel",
      "Travel and communication",
      ["ancient","iron","greek","roman"],
      "Scripture describes maritime commerce, journeys and the dangers of seafaring.",
      "Mediterranean shipping connected ports and transported grain, manufactured goods and passengers. Weather and seasonal conditions strongly affected voyages.",
      "Shipwrecks, anchors, amphorae, harbor facilities and maritime literary accounts.",
      "Ancient nautical terminology can be difficult to translate precisely. Archaeological parallels do not identify a particular biblical vessel.",
      ["1 Kings 9:26-28","Jonah 1","Ezekiel 27","Acts 27"],
      ["met","british","perseus"]
    ],

    [
      "letters",
      "Letters and messengers",
      "Travel and communication",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts preserve letters, royal communications and instructions carried by messengers.",
      "Correspondence could use clay tablets, ostraca, papyrus or other materials. Delivery relied on messengers, official systems and private travelers.",
      "Documentary letters, writing materials, seals and administrative archives.",
      "Literary reproductions of letters are not necessarily surviving original documents.",
      ["2 Samuel 11:14-15","2 Kings 19:14","Ezra 4:11-16","Acts 15:22-31","Colossians 4:16"],
      ["cdli","oracc","papyri","borowskiBook"]
    ],

    [
      "medicine",
      "Medicine, disease and healing",
      "Health and life cycle",
      ["ancient","iron","exile","greek","roman"],
      "Biblical passages describe illness, physicians, treatments, healing and care for vulnerable persons.",
      "Ancient healing combined practical treatment with diverse religious and medical understandings. Access to care depended on location and resources.",
      "Medical texts, instruments, skeletal pathology, botanical evidence and literary accounts.",
      "Ancient disease terms may not correspond directly to modern diagnoses. Biblical descriptions are not modern medical advice.",
      ["2 Kings 20:7","2 Chronicles 16:12","Isaiah 38:21","Mark 5:25-34","Luke 10:34","Colossians 4:14"],
      ["metObjects","british","perseus","odyssey"]
    ],

    [
      "burial",
      "Death, burial and tombs",
      "Health and life cycle",
      ["ancient","iron","exile","greek","roman"],
      "Burial narratives describe family tombs, mourning and the preparation of bodies.",
      "Burial practices differed across communities. Rock-cut tombs, individual graves and collective family burial are documented in different periods. Ossuaries occur in particular late Second Temple Jewish burial contexts.",
      "Tomb architecture, human remains, ossuaries, grave goods and funerary inscriptions.",
      "A burial form does not by itself identify an individual or establish that all members of a community followed the same practice.",
      ["Genesis 23","Genesis 50:24-26","2 Kings 23:16-18","John 11:38-44","John 19:38-42"],
      ["british","metObjects","odyssey","borowskiBook"]
    ],

    [
      "mourning",
      "Mourning and lamentation",
      "Health and life cycle",
      ["ancient","iron","exile","greek","roman"],
      "Biblical portrayals of mourning include weeping, torn garments, fasting and lament.",
      "Ancient mourning expressed grief through culturally recognizable actions and communal observances. These practices could also appear in public responses to collective disaster.",
      "Lament texts, funerary representations, inscriptions and ancient literary descriptions.",
      "Poetic and narrative portrayals may intensify ritual imagery for literary purposes.",
      ["Genesis 37:34-35","2 Samuel 1:17-27","Job 1:20","Lamentations 1","John 11:31-35"],
      ["oracc","perseus","odyssey"]
    ],

    [
      "warfare",
      "Warfare and military society",
      "Government and military",
      ["ancient","iron","exile","greek","roman"],
      "Biblical narratives and prophetic texts describe armies, fortifications, sieges and the consequences of war.",
      "Military institutions affected taxation, settlement, displacement and political authority. Imperial representations often promoted the power and legitimacy of rulers.",
      "Fortifications, destruction deposits, military inscriptions, reliefs and administrative documents.",
      "Royal victory accounts can contain propaganda. Archaeological destruction layers require independent dating and causal evaluation.",
      ["Joshua 6","2 Kings 18:13-17","Isaiah 36","Nehemiah 4","Luke 21:20-24"],
      ["oracc","british","borowskiBook","met"]
    ],

    [
      "kingship",
      "Kingship and royal administration",
      "Government and military",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts portray kings, royal households, officials, tribute and disputes over political authority.",
      "Ancient rulers governed through institutions involving administration, resource extraction, diplomacy and military power.",
      "Royal inscriptions, seals, administrative archives, palaces and official correspondence.",
      "Royal titles and claims must be evaluated according to their historical political and literary contexts.",
      ["1 Samuel 8:10-18","1 Kings 4:1-28","2 Kings 18","Esther 1","Luke 2:1-3"],
      ["oracc","cdli","british","yale"]
    ],

    [
      "empire",
      "Empire, citizenship and provincial government",
      "Government and military",
      ["exile","greek","roman"],
      "Biblical texts describe imperial decrees, governors, provincial authorities and Roman citizenship.",
      "Imperial rule involved different administrative arrangements across territories. Roman citizenship conveyed specific legal privileges, but inhabitants of Roman-controlled lands did not all possess citizenship.",
      "Decrees, inscriptions, coins, legal documents and administrative correspondence.",
      "The legal status of an individual or province must be established for the relevant historical date.",
      ["Ezra 1:1-4","Nehemiah 2:7-9","Luke 3:1-2","Acts 16:35-39","Acts 22:25-29"],
      ["papyri","coins","met","perseus"]
    ],

    [
      "games",
      "Athletics and public entertainment",
      "Material culture",
      ["greek","roman"],
      "New Testament authors employ imagery related to athletic competition, discipline and prizes.",
      "Athletic competitions formed part of Greek and Roman public culture. Events differed in religious associations, sponsorship and local significance.",
      "Stadium remains, athletic inscriptions, victory monuments and literary accounts.",
      "Athletic metaphors do not prove that the author personally attended a particular sporting event.",
      ["1 Corinthians 9:24-27","Philippians 3:13-14","2 Timothy 2:5","Hebrews 12:1"],
      ["met","perseus","metObjects"]
    ],

    [
      "foreigners",
      "Foreigners, migrants and social identity",
      "Law and society",
      ["ancient","iron","exile","greek","roman"],
      "Biblical texts describe migration, resident foreigners, exile and obligations toward outsiders.",
      "Movement between territories occurred through trade, displacement, migration, imperial resettlement and family relationships. Legal and social classifications differed across societies.",
      "Migration records, administrative texts, personal names, inscriptions and settlement evidence.",
      "Ancient terms for foreigners and resident aliens should not be equated automatically with modern immigration categories.",
      ["Genesis 12:10","Exodus 22:21","Leviticus 19:33-34","Ruth 1","Ezra 1","Ephesians 2:11-22"],
      ["oracc","papyri","yale","odyssey"]
    ]

  ].map(([id,title,category,era,text,context,evidence,limits,refs,sourceIds]) => ({
    id,title,category,era,text,context,evidence,limits,refs,sourceIds
  }));

  // DESERTBIBLE — Unified Culture & Daily Life database

  const database = window.DesertBibleDatabase;

  if (database) {
    records.forEach(record => {

      const id = `CL-${record.id}`;

      if (database.get(id)) return;

      const historicalPeriods = periods
        .filter(period =>
          record.era.includes(period[0])
        );

      const citations = record.sourceIds
        .map(key => sources[key])
        .filter(Boolean)
        .map(source => ({
          title: `${source.author} — ${source.title}`,
          url: source.url
        }));

      database.register({
        id,
        title: record.title,
        category: "Culture & daily life",

        description: [
          `Cultural classification: ${record.category}`,
          `Biblical description: ${record.text}`,
          `Historical context: ${record.context}`,
          `Evidence to examine: ${record.evidence}`
        ].join("\n\n"),

        date: historicalPeriods
          .map(period => period[2])
          .join("; "),

        provenance: historicalPeriods
          .map(period => period[1])
          .join("; "),

        significance: record.context,

        limitations: [
          record.limits,
          "Historical summaries are editorial syntheses. General collection links are research starting points rather than verified citations to individual artifacts."
        ].join("\n\n"),

        evidenceType:
          "Historical and cultural synthesis",

        passages: record.refs,

        citations
      });
    });
  }

  // END — Unified Culture & Daily Life database

  
  const books = "Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther|Job|Psalms|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation".split("|");

  const chapterCounts = [
    50,40,27,36,34,24,21,4,31,24,
    22,25,29,36,10,13,10,42,150,31,
    12,8,66,52,5,48,12,14,3,9,
    1,4,7,3,9-6,3,2,14,4,28,
    16,24,21,28,16,16,13,6,6,4,
    4,5,3,6,4,3,1,13,5,5,
    3,5,1,1,1,22
  ];

  if (workspace === null) return;
  const root = document.createElement("div");

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>
      .dbcl {
        color:var(--text,#f1efe7);
        line-height:1.75;
      }

      .dbcl .cl-panel {
        margin:18px 0;
        padding:20px;
        border:1px solid var(--line,#34352e);
        border-radius:12px;
        background:var(--panel2,#20211d);
      }

      .dbcl .cl-grid {
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
        gap:12px;
      }

      .dbcl .cl-card {
        margin:12px 0;
        padding:18px;
        border:1px solid var(--line,#34352e);
        border-radius:9px;
        background:var(--panel,#191a17);
      }

      .dbcl .cl-gold {
        color:var(--gold,#c9aa70);
      }

      .dbcl .cl-muted {
        color:var(--muted,#aaa99e);
        font-size:13px;
      }

      .dbcl .cl-stat {
        font-size:28px;
        font-weight:bold;
        color:var(--gold,#c9aa70);
      }

      .dbcl .cl-note {
        padding:12px;
        margin:12px 0;
        border-left:3px solid var(--gold,#c9aa70);
        background:var(--bg,#10110f);
      }

      .dbcl .cl-actions {
        display:flex;
        flex-wrap:wrap;
        gap:8px;
        margin:12px 0;
      }

      .dbcl input,
      .dbcl select,
      .dbcl textarea {
        box-sizing:border-box;
        width:100%;
        padding:11px;
        border:1px solid var(--line,#34352e);
        border-radius:7px;
        background:var(--bg,#10110f);
        color:var(--text,#f1efe7);
        font:inherit;
      }

      .dbcl textarea {
        min-height:160px;
        resize:vertical;
      }

      .dbcl label {
        display:block;
        margin:6px 0;
        font-size:13px;
      }

      .dbcl summary {
        cursor:pointer;
        color:var(--gold,#c9aa70);
        font-weight:600;
      }

      .dbcl details {
        padding:12px 0;
        border-bottom:1px solid var(--line,#34352e);
      }

      .dbcl a {
        color:var(--gold,#c9aa70);
        overflow-wrap:anywhere;
      }

      .dbcl button[aria-pressed="true"] {
        border-color:var(--gold,#c9aa70);
        color:var(--gold,#c9aa70);
      }

      .dbcl .cl-era {
        padding:15px;
        margin:12px 0;
        border-left:2px solid var(--gold,#c9aa70);
      }

      .dbcl .cl-scripture {
        white-space:pre-wrap;
        padding:15px;
        background:var(--bg,#10110f);
        border-radius:8px;
      }

      @media(max-width:600px) {
        .dbcl .cl-panel,
        .dbcl .cl-card {
          padding:12px;
        }
      }
    </style>

    <div class="dbcl">

      <div class="eyebrow">
        DESERTBIBLE · SOCIAL HISTORY
      </div>

      <h2>Culture &amp; Daily Life</h2>

      <p>
        Explore the households, occupations,
        customs, institutions and material culture
        of the biblical world.
      </p>

      <section class="cl-panel">

        <div class="cl-grid">

          <div>
            <div class="cl-stat" id="clTopics"></div>
            Cultural studies
          </div>

          <div>
            <div class="cl-stat" id="clCategories"></div>
            Research categories
          </div>

          <div>
            <div class="cl-stat" id="clSources"></div>
            Research resources
          </div>

          <div>
            <div class="cl-stat" id="clReferences"></div>
            Passage references
          </div>

        </div>

        <div class="cl-note">
          <strong>Historical research standard</strong>

          <p>
            Biblical descriptions, archaeological
            findings, comparative ancient evidence
            and modern reconstructions are distinct
            categories of information.
          </p>

          <p>
            A practice documented in one region
            or century must not automatically be
            attributed to another.
          </p>
        </div>

      </section>

      <section class="cl-panel">

        <h3>01 · Historical Periods</h3>

        <p>
          Select a period to investigate its
          associated cultural studies.
        </p>

        <div id="clTimeline"></div>

        <p class="cl-muted">
          Dates are approximate historical frameworks,
          not dates assigned to every biblical narrative.
        </p>

      </section>

      <section class="cl-panel">

        <h3>02 · Cultural Research Explorer</h3>

        <div class="cl-grid">

          <div>
            <label for="clSearch">Search cultural topics</label>
            <input id="clSearch"
              type="search"
              placeholder="Marriage, bread, taxes, burial...">
          </div>

          <div>
            <label for="clCategory">Cultural category</label>
            <select id="clCategory">
              <option value="all">All categories</option>
            </select>
          </div>

          <div>
            <label for="clPeriod">Historical period</label>
            <select id="clPeriod">
              <option value="all">All periods</option>
            </select>
          </div>

          <div>
            <label for="clBook">Biblical book</label>
            <select id="clBook">
              <option value="all">All biblical books</option>
            </select>
          </div>

          <div>
            <label for="clChapter">Biblical chapter</label>
            <select id="clChapter">
              <option value="all">All chapters</option>
            </select>
          </div>

          <div>
            <label for="clSort">Sort results</label>
            <select id="clSort">
              <option value="category">Category order</option>
              <option value="az">Alphabetical</option>
              <option value="saved">Bookmarked studies</option>
            </select>
          </div>

        </div>

        <div class="cl-actions">

          <button type="button" id="clReset">
            Reset filters
          </button>

          <button type="button" id="clExportResults">
            Export matching studies
          </button>

        </div>

        <p id="clCount" role="status"
           aria-live="polite"></p>

        <div id="clResults"></div>

        <div class="cl-actions">

          <button type="button" id="clPrev">
            Previous results
          </button>

          <span id="clPage"></span>

          <button type="button" id="clNext">
            Next results
          </button>

        </div>

      </section>

      <section class="cl-panel" id="clProfile" hidden>

        <div class="eyebrow">
          CULTURAL RESEARCH PROFILE
        </div>

        <h3 id="clTitle"></h3>

        <div id="clDetails"></div>

        <h4>Scripture Investigation</h4>

        <div class="cl-grid">

          <div>
            <label for="clReference">Related passage</label>
            <select id="clReference"></select>
          </div>

          <div>
            <label for="clTranslation">Translation</label>
            <select id="clTranslation">
              <option value="web">World English Bible</option>
              <option value="kjv">King James Version</option>
              <option value="asv">American Standard Version</option>
            </select>
          </div>

        </div>

        <div class="cl-actions">

          <button type="button" id="clLoad">
            Read passage
          </button>

        </div>

        <p id="clStatus" role="status"
           aria-live="polite"></p>

        <div class="cl-scripture" id="clScripture"></div>

        <h4>Research Notes</h4>

        <textarea id="clNotes"
          aria-label="Personal cultural research notes"
          placeholder="Record observations, artifact IDs, publications, pages and unresolved questions."></textarea>

        <div class="cl-actions">

          <button type="button" id="clSaveNotes">
            Save notes
          </button>

          <button type="button" id="clBookmark">
            Bookmark study
          </button>

          <button type="button" id="clCopy">
            Copy study
          </button>

          <button type="button" id="clDownload">
            Download study
          </button>

        </div>

        <p id="clMessage" role="status"
           aria-live="polite"></p>

      </section>

      <section class="cl-panel">

        <h3>03 · Seasonal Agricultural Cycle</h3>

        <p>
          Generalized seasonal framework for
          Mediterranean agriculture in the southern Levant.
        </p>

        <div id="clSeasons"></div>

        <p class="cl-muted">
          Actual planting and harvest dates varied
          according to rainfall, altitude, crop,
          location and historical conditions.
        </p>

      </section>

      <section class="cl-panel">

        <h3>04 · Biblical Festival Calendar</h3>

        <p>
          Scriptural festival dates and their
          approximate modern seasonal placement.
        </p>

        <div id="clFestivals"></div>

        <p class="cl-muted">
          Month names follow conventional Jewish
          calendar terminology. Fixed Gregorian
          dates are deliberately not assigned.
        </p>

      </section>

      <section class="cl-panel">

        <h3>05 · Biblical Units and Currency</h3>

        <div id="clUnits"></div>

        <p class="cl-muted">
          These are historical unit descriptions,
          not universal modern conversions.
        </p>

      </section>

      <section class="cl-panel">

        <h3>06 · Archaeological Evidence Guide</h3>

        <div id="clEvidenceGuide"></div>

      </section>

      <section class="cl-panel">

        <h3>07 · Research Sources and Bibliography</h3>

        <label for="clSourceSearch">
          Search publications, institutions and collections
        </label>

        <input id="clSourceSearch"
          type="search"
          placeholder="Borowski, coins, papyri...">

        <div id="clLibrary"></div>

      </section>

      <section class="cl-panel">

        <h3>08 · Saved Cultural Studies</h3>

        <div id="clSaved"></div>

      </section>

      <section class="cl-panel">

        <h3>09 · Historical Interpretation Standards</h3>

        <div id="clStandards"></div>

      </section>

      <button type="button" id="clClose">
        Return to research categories
      </button>

    </div>
  `;

  const $ = id => root.querySelector("#" + id);

  function make(tag,text,parent) {
    const element = document.createElement(tag);

    if (text !== undefined) {
      element.textContent = text;
    }

    if (parent) parent.appendChild(element);

    return element;
  }

  function link(parent,title,url) {
    const element = make("a",title,parent);
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    return element;
  }

  function button(parent,title,action) {
    const element = make("button",title,parent);
    element.type = "button";
    element.addEventListener("click",action);
    return element;
  }

  function option(parent,value,title) {
    const element = make("option",title,parent);
    element.value = value;
    return element;
  }

  function readStorage(key,fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key,value) {
    try {
      localStorage.setItem(key,JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  const notesKey = "DesertBible.culture.notes.v1";
  const bookmarkKey = "DesertBible.culture.bookmarks.v1";

  let notes = readStorage(notesKey,{});

  if (!notes || typeof notes !== "object" || Array.isArray(notes)) {
    notes = {};
  }

  let saved = readStorage(bookmarkKey,[]);

  if (!Array.isArray(saved)) saved = [];

  let active = null;
  let page = 0;
  let requestNumber = 0;

  const pageSize = 8;
  const cache = new Map();

  const categoryNames = [
    ...new Set(records.map(record => record.category))
  ].sort();

  $("clTopics").textContent = records.length;
  $("clCategories").textContent = categoryNames.length;
  $("clSources").textContent = Object.keys(sources).length;

  $("clReferences").textContent =
    new Set(records.flatMap(record => record.refs)).size;

  categoryNames.forEach(category => {
    option($("clCategory"),category,category);
  });

  periods.forEach(period => {
    option($("clPeriod"),period[0],period[1]);
  });

  books.forEach(book => {
    option($("clBook"),book,book);
  });

  function updateChapters() {
    $("clChapter").replaceChildren();
    option($("clChapter"),"all","All chapters");

    const index = books.indexOf($("clBook").value);

    $("clChapter").disabled = index < 0;

    if (index < 0) return;

    for (let i=1;i<=chapterCounts[index];i++) {
      option($("clChapter"),String(i),"Chapter " + i);
    }
  }

  function parseReference(reference) {
    const match = reference.match(
      /^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/
    );

    if (!match) return null;

    return {
      book:match[1],
      chapter:Number(match[2]),
      verse:match[3] ? Number(match[3]) : null,
      endVerse:match[4] ? Number(match[4]) : null
    };
  }

  function filteredRecords() {
    const search = $("clSearch").value.toLowerCase().trim();
    const category = $("clCategory").value;
    const period = $("clPeriod").value;
    const book = $("clBook").value;
    const chapter = $("clChapter").value;
    const sort = $("clSort").value;

    const results = records.filter(record => {

      if (category !== "all" &&
          record.category !== category) return false;

      if (period !== "all" &&
          !record.era.includes(period)) return false;

      if (sort === "saved" &&
          !saved.includes(record.id)) return false;

      if (book !== "all") {

        const matches = record.refs.some(reference => {
          const parsed = parseReference(reference);

          if (!parsed || parsed.book !== book) return false;

          return chapter === "all" ||
            parsed.chapter === Number(chapter);
        });

        if (!matches) return false;
      }

      const searchable = [
        record.title,
        record.category,
        record.text,
        record.context,
        record.evidence,
        record.limits,
        ...record.refs,
        ...record.sourceIds.map(id =>
          sources[id].author + " " + sources[id].title
        )
      ].join(" ").toLowerCase();

      return search.split(/\s+/).every(term =>
        searchable.includes(term)
      );
    });

    return results.sort((a,b) => {
      if (sort === "az") return a.title.localeCompare(b.title);

      return a.category.localeCompare(b.category) ||
        a.title.localeCompare(b.title);
    });
  }

  function renderResults() {
    const results = filteredRecords();

    const pages = Math.max(1,Math.ceil(results.length/pageSize));

    page = Math.max(0,Math.min(page,pages-1));

    $("clResults").replaceChildren();

    $("clCount").textContent =
      results.length + " matching cultural studies.";

    $("clPage").textContent =
      "Page " + (page+1) + " of " + pages;

    $("clPrev").disabled = page === 0;
    $("clNext").disabled = page >= pages-1;

    if (!results.length) {
      make(
        "p",
        "No indexed cultural study matches this selection. This does not mean the passage has no cultural background. Try a topic search or consult the research library below.",
        $("clResults")
      );
      return;
    }

    results.slice(page*pageSize,(page+1)*pageSize)
      .forEach(record => {

        const card = make("article",undefined,$("clResults"));

        card.className = "cl-card";

        make("p",record.category,card).className = "cl-gold";

        make("h3",record.title,card);

        make("p",record.context,card);

        make(
          "p",
          record.refs.slice(0,3).join(" · "),
          card
        ).className = "cl-muted";

        const actions = make("div",undefined,card);

        actions.className = "cl-actions";

        button(actions,"Open research study",() => {
          openRecord(record);
        });

        if (saved.includes(record.id)) {
          make("span","Bookmarked",actions).className = "cl-gold";
        }

      });
  }

  function persistNotes() {
    if (!active) return true;

    notes[active.id] = $("clNotes").value;

    return writeStorage(notesKey,notes);
  }

  function addSection(parent,title,content) {
    make("h4",title,parent);
    make("p",content,parent);
  }

  function sourceEntry(parent,source) {
    const item = make("details",undefined,parent);

    make("summary",source.title,item);

    make("p",source.author,item);

    make("p",source.type,item).className = "cl-gold";

    make("p",source.note,item);

    link(item,"Open research source",source.url);

    return item;
  }

  function openRecord(record) {
    persistNotes();

    active = record;

    $("clProfile").hidden = false;
    $("clTitle").textContent = record.title;

    const details = $("clDetails");

    details.replaceChildren();

    make(
      "p",
      record.category,
      details
    ).className = "cl-gold";

    addSection(
      details,
      "Relevant historical periods",
      periods
        .filter(period => record.era.includes(period[0]))
        .map(period => period[1])
        .join(" · ")
    );

    addSection(details,"Biblical description",record.text);

    addSection(details,"Historical context",record.context);

    addSection(details,"Evidence to investigate",record.evidence);

    const caution = make("div",undefined,details);

    caution.className = "cl-note";

    addSection(caution,"Evidence limitations",record.limits);

    addSection(
      details,
      "Evidence classification",
      "Editorial historical synthesis with biblical references and research starting points. Individual archaeological objects and claims must be verified in their original publications."
    );

    make("h4","Related biblical passages",details);

    const referenceActions = make("div",undefined,details);

    referenceActions.className = "cl-actions";

    record.refs.forEach(reference => {
      button(referenceActions,reference,() => {
        $("clReference").value = reference;
        loadScripture();
      });
    });

    make("h4","Bibliography and research collections",details);

    record.sourceIds.forEach(id => {
      sourceEntry(details,sources[id]);
    });

    $("clReference").replaceChildren();

    record.refs.forEach(reference => {
      option($("clReference"),reference,reference);
    });

    // Prioritize a reference matching the selected book.
    const selectedBook = $("clBook").value;
    const selectedChapter = $("clChapter").value;

    const preferred = record.refs.find(reference => {
      const parsed = parseReference(reference);

      return parsed &&
        parsed.book === selectedBook &&
        (
          selectedChapter === "all" ||
          parsed.chapter === Number(selectedChapter)
        );
    });

    if (preferred) $("clReference").value = preferred;

    $("clNotes").value = notes[record.id] || "";
    $("clMessage").textContent = "";

    updateBookmarkButton();

    loadScripture();

    $("clProfile").scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }

  async function loadScripture() {
    const reference = $("clReference").value;

    if (!reference) return;

    const translation = $("clTranslation").value;

    const version = ++requestNumber;

    const url = "https://bible-api.com/" +
      encodeURIComponent(reference) +
      "?translation=" + translation;

    $("clStatus").textContent =
      "Retrieving " + reference + "...";

    $("clScripture").replaceChildren();

    try {
      let data = cache.get(url);

      if (!data) {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }

        data = await response.json();

        if (!Array.isArray(data.verses) ||
            !data.verses.length) {
          throw new Error("No verses returned");
        }

        cache.set(url,data);
      }

      if (version !== requestNumber || !root.isConnected) return;

      $("clStatus").replaceChildren();

      make(
        "span",
        reference + " · " +
        (data.translation_name || translation.toUpperCase()) +
        " · ",
        $("clStatus")
      );

      link($("clStatus"),"Verify Scripture source",url);

      data.verses.forEach(verse => {
        const line = make("p",undefined,$("clScripture"));

        make(
          "strong",
          String(verse.chapter) + ":" + String(verse.verse) + " ",
          line
        ).className = "cl-gold";

        line.appendChild(
          document.createTextNode(
            String(verse.text || "").trim()
          )
        );
      });

    } catch(error) {

      if (version !== requestNumber || !root.isConnected) return;

      $("clStatus").textContent =
        "Scripture preview unavailable. Cultural research remains accessible.";

      link(
        $("clScripture"),
        "Read the passage using STEP Bible",
        "https://www.stepbible.org/"
      );
    }
  }

  function updateBookmarkButton() {
    if (!active) return;

    const exists = saved.includes(active.id);

    $("clBookmark").textContent = exists ?
      "Remove bookmark" : "Bookmark study";

    $("clBookmark").setAttribute(
      "aria-pressed",
      String(exists)
    );
  }

  function toggleBookmark() {
    if (!active) return;

    if (saved.includes(active.id)) {

      saved = saved.filter(id => id !== active.id);

    } else {

      saved.push(active.id);

    }

    const stored = writeStorage(bookmarkKey,saved);

    $("clMessage").textContent = stored ?
      "Bookmarks updated." :
      "Bookmarks updated for this session only.";

    updateBookmarkButton();
    renderSaved();
    renderResults();
  }

  function renderSaved() {

    $("clSaved").replaceChildren();

    const items = records.filter(record =>
      saved.includes(record.id)
    );

    if (!items.length) {
      make(
        "p",
        "No cultural studies bookmarked in this browser.",
        $("clSaved")
      );
      return;
    }

    items.forEach(record => {
      const actions = make("div",undefined,$("clSaved"));

      actions.className = "cl-actions";

      button(actions,record.title,() => {
        openRecord(record);
      });

      button(actions,"Remove",() => {
        saved = saved.filter(id => id !== record.id);

        writeStorage(bookmarkKey,saved);

        updateBookmarkButton();
        renderSaved();
        renderResults();
      });
    });
  }

  function renderTimeline() {

    periods.forEach(period => {
      const item = make("article",undefined,$("clTimeline"));

      item.className = "cl-era";

      make("h4",period[1],item);

      make("p",period[2],item).className = "cl-gold";

      make("p",period[3],item);

      button(item,"Explore this period",() => {
        $("clPeriod").value = period[0];

        $("clCategory").value = "all";

        $("clBook").value = "all";

        $("clSearch").value = "";

        $("clSort").value = "category";

        updateChapters();

        page = 0;

        renderResults();

        $("clResults").scrollIntoView({
          behavior:"smooth",
          block:"start"
        });
      });
    });
  }

  const seasons = [
    [
      "Autumn · approximately September–November",
      "Grape harvesting could extend into early autumn. Olive harvesting generally followed later in the year. The arrival of rains made plowing and grain sowing possible in many areas.",
      "Deuteronomy 11:14"
    ],
    [
      "Winter · approximately December–February",
      "The main rainy season supported cereal growth. Field maintenance and other agricultural work depended on local rainfall and soil conditions.",
      "Ezra 10:9-13"
    ],
    [
      "Spring · approximately March–May",
      "Barley generally ripened before wheat. Harvest timing varied across elevation and climate.",
      "Ruth 1:22; Ruth 2:23"
    ],
    [
      "Summer · approximately June–August",
      "Dry conditions supported grain processing, storage and the maturation of various fruits. Water availability remained important.",
      "Proverbs 10:5; Amos 8:1-2"
    ]
  ];

  const festivals = [
    [
      "Passover",
      "14th day of the first month (Nisan)",
      "Usually March or April",
      "Commemoration of deliverance from Egypt.",
      "Exodus 12; Leviticus 23:5"
    ],
    [
      "Unleavened Bread",
      "15th–21st days of the first month",
      "Usually March or April",
      "Seven-day observance associated with the exodus.",
      "Exodus 12:15-20; Leviticus 23:6-8"
    ],
    [
      "Weeks / Shavuot",
      "Fifty-day counting framework",
      "Usually May or June",
      "Harvest celebration associated with firstfruits. Calendar calculations differed among historical Jewish groups.",
      "Leviticus 23:15-21; Deuteronomy 16:9-12"
    ],
    [
      "Day of Trumpet Blasts",
      "First day of the seventh month",
      "Usually September or October",
      "Sacred assembly associated with trumpet blasts; later known in Jewish tradition as Rosh Hashanah.",
      "Leviticus 23:23-25; Numbers 29:1-6"
    ],
    [
      "Day of Atonement",
      "Tenth day of the seventh month",
      "Usually September or October",
      "Ritual atonement, self-denial and sacred observance.",
      "Leviticus 16; Leviticus 23:26-32"
    ],
    [
      "Booths / Sukkot",
      "Begins on the fifteenth day of the seventh month",
      "Usually September or October",
      "Seven-day festival associated with dwelling in booths, followed by an eighth-day assembly.",
      "Leviticus 23:33-43; John 7:2"
    ],
    [
      "Dedication / Hanukkah",
      "Begins on Kislev 25",
      "Usually November or December",
      "Commemorates the rededication of the Jerusalem temple in the second century BCE.",
      "John 10:22; 1 Maccabees 4:36-59"
    ],
    [
      "Purim",
      "Adar 14 or 15",
      "Usually February or March",
      "Commemoration of deliverance described in Esther.",
      "Esther 9:20-32"
    ]
  ];

  const units = [
    [
      "Shekel",
      "Weight and later monetary designation",
      "A weight-based unit used in transactions involving precious metals. Later coinage could also bear shekel denominations.",
      "Genesis 23:16"
    ],
    [
      "Talent",
      "Large weight or accounting unit",
      "Used for substantial quantities of metal or large monetary obligations. Standards varied.",
      "Exodus 38:24; Matthew 18:24"
    ],
    [
      "Mina",
      "Weight or monetary accounting unit",
      "Its relationship to other units depended on the historical system.",
      "Ezekiel 45:12; Luke 19:13"
    ],
    [
      "Ephah",
      "Dry capacity measure",
      "Used for grain and other dry goods.",
      "Ruth 2:17; Ezekiel 45:11"
    ],
    [
      "Bath",
      "Liquid capacity measure",
      "Used for liquids such as oil.",
      "1 Kings 7:26; Ezekiel 45:11"
    ],
    [
      "Homer",
      "Large capacity measure",
      "Ezekiel 45:11 relates the ephah and bath to one tenth of a homer.",
      "Ezekiel 45:11"
    ],
    [
      "Cubit",
      "Length measure",
      "An anthropometric unit associated with the forearm. Historical cubit standards varied.",
      "Genesis 6:15; Ezekiel 40:5"
    ],
    [
      "Denarius",
      "Roman coin denomination",
      "Matthew 20 uses one denarius as the agreed payment for a day's vineyard work within the parable. This is not proof of a universal daily wage.",
      "Matthew 20:2; Matthew 22:19"
    ],
    [
      "Drachma",
      "Greek monetary denomination",
      "A coin denomination used in the Greek monetary world.",
      "Luke 15:8-9"
    ],
    [
      "Lepton",
      "Small coin denomination",
      "Mark 12:42 describes two lepta using a Roman quadrans as an explanatory equivalent.",
      "Mark 12:42"
    ],
    [
      "Stadion",
      "Distance measure",
      "A Greek distance unit whose precise historical length was not universal.",
      "Luke 24:13; John 6:19"
    ]
  ];

  const evidenceGuide = [
    [
      "Pottery and stratigraphy",
      "Ceramic styles and archaeological layers help establish relative chronology. Objects found outside secure contexts provide weaker chronological evidence."
    ],
    [
      "Radiocarbon dating",
      "Radiocarbon analysis estimates the age of suitable organic samples. Interpret calibrated date ranges alongside sample context and possible contamination."
    ],
    [
      "Archaeobotany",
      "Seeds, pollen and other plant remains provide evidence about crops, processing, environment and food consumption."
    ],
    [
      "Zooarchaeology",
      "Animal remains help investigate diet, livestock management, butchery and environmental adaptation."
    ],
    [
      "Epigraphy",
      "Inscriptions can preserve names, titles, dedications and administrative information. Their readings, dates and provenance require scrutiny."
    ],
    [
      "Numismatics",
      "Coins provide evidence about issuing authorities, imagery, monetary systems and chronology. Their circulation may continue long after minting."
    ],
    [
      "Architecture",
      "Buildings reveal patterns of construction, settlement and possible activities. Their precise functions may remain contested."
    ],
    [
      "Residue analysis",
      "Chemical residues can help identify substances formerly contained in vessels or processed using installations."
    ],
    [
      "Administrative archives",
      "Receipts, contracts and inventories reveal economic and bureaucratic practices, though surviving archives are incomplete and unevenly distributed."
    ],
    [
      "Comparative ethnography",
      "Documented practices from other communities may suggest interpretations of ancient evidence but cannot independently prove an ancient practice."
    ],
    [
      "Literary and legal evidence",
      "Texts preserve traditions, ideals, descriptions and regulations. Genre, authorship, date and rhetorical purpose affect historical interpretation."
    ]
  ];

  const standards = [
    [
      "Distinguish description from prescription",
      "A law requiring a practice establishes the existence of a prescription within the text, not necessarily universal observance."
    ],
    [
      "Maintain chronological control",
      "Do not use a practice documented centuries later as direct proof of an earlier custom without supporting evidence."
    ],
    [
      "Maintain geographical control",
      "Egyptian, Mesopotamian, Israelite, Greek and Roman customs were not interchangeable."
    ],
    [
      "Distinguish social classes",
      "Royal palaces, elite banquets and monumental architecture do not represent every household."
    ],
    [
      "Identify evidence provenance",
      "Record an artifact's excavation site, context, museum accession number, publication and date whenever available."
    ],
    [
      "Avoid arguments from silence",
      "The absence of surviving evidence is not always evidence that a practice never existed."
    ],
    [
      "Identify scholarly disagreement",
      "Evaluate competing interpretations and distinguish secure observations from uncertain reconstructions."
    ],
    [
      "Distinguish cultural context from theology",
      "Historical background can clarify a passage without independently determining its theological meaning."
    ],
    [
      "Avoid anachronism",
      "Modern institutions, economic values, religious customs and social categories must not automatically be projected onto ancient societies."
    ],
    [
      "Cite specific claims",
      "A museum catalogue or general bibliography is a starting point. A finished academic citation identifies the specific object, text, page or scholarly argument."
    ]
  ];

  function renderStaticSections() {

    seasons.forEach(([title,description,refs]) => {
      const item = make("details",undefined,$("clSeasons"));

      make("summary",title,item);
      make("p",description,item);
      make("p",refs,item).className = "cl-gold";
    });

    festivals.forEach(([title,date,season,description,refs]) => {
      const item = make("details",undefined,$("clFestivals"));

      make("summary",title,item);
      make("p",date,item).className = "cl-gold";
      make("p",season,item);
      make("p",description,item);
      make("p",refs,item).className = "cl-muted";
    });

    units.forEach(([title,type,description,refs]) => {
      const item = make("details",undefined,$("clUnits"));

      make("summary",title,item);
      make("p",type,item).className = "cl-gold";
      make("p",description,item);
      make("p",refs,item).className = "cl-muted";
    });

    evidenceGuide.forEach(([title,description]) => {
      const item = make("details",undefined,$("clEvidenceGuide"));

      make("summary",title,item);
      make("p",description,item);
    });

    standards.forEach(([title,description]) => {
      const item = make("details",undefined,$("clStandards"));

      make("summary",title,item);
      make("p",description,item);
    });

    const seasonalSource = make("p",undefined,$("clSeasons"));

    link(
      seasonalSource,
      "Agricultural background: Oded Borowski",
      sources.borowski.url
    );

    const calendarSource = make("p",undefined,$("clFestivals"));

    link(
      calendarSource,
      "Explore Jewish textual traditions",
      sources.sefaria.url
    );

    const coinSource = make("p",undefined,$("clUnits"));

    link(
      coinSource,
      "Examine Roman provincial coinage",
      sources.coins.url
    );
  }

  function renderLibrary() {

    $("clLibrary").replaceChildren();

    const query = $("clSourceSearch").value
      .toLowerCase().trim();

    const matches = Object.values(sources)
      .filter(source => {

        const text = [
          source.author,
          source.title,
          source.type,
          source.note
        ].join(" ").toLowerCase();

        return query.split(/\s+/).every(term =>
          text.includes(term)
        );

      });

    if (!matches.length) {
      make("p","No matching research resources.",$("clLibrary"));
      return;
    }

    matches.forEach(source => {
      sourceEntry($("clLibrary"),source);
    });
  }

  function recordReport(record) {

    return [
      "DESERTBIBLE — CULTURE & DAILY LIFE",
      "",
      "Topic: " + record.title,
      "Category: " + record.category,
      "Exported: " + new Date().toISOString(),
      "",
      "HISTORICAL PERIODS",
      ...periods
        .filter(period => record.era.includes(period[0]))
        .map(period => period[1] + " — " + period[2]),
      "",
      "BIBLICAL DESCRIPTION",
      record.text,
      "",
      "HISTORICAL CONTEXT",
      record.context,
      "",
      "EVIDENCE TO INVESTIGATE",
      record.evidence,
      "",
      "EVIDENCE LIMITATIONS",
      record.limits,
      "",
      "RELATED SCRIPTURE",
      ...record.refs,
      "",
      "BIBLIOGRAPHY AND RESEARCH STARTING POINTS",
      ...record.sourceIds.map(id => {
        const source = sources[id];

        return [
          source.author,
          source.title,
          source.type,
          source.url,
          source.note,
          ""
        ].join("\n");
      }),
      "PERSONAL RESEARCH NOTES",
      notes[record.id] || "",
      "",
      "RESEARCH INTEGRITY",
      "Descriptions are editorial historical syntheses.",
      "Repository links are research starting points.",
      "Verify individual claims in their original sources."
    ].join("\n");
  }

  function downloadText(text,filename) {

    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = filename;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url),1000);
  }

  function resetFilters() {
    $("clSearch").value = "";
    $("clCategory").value = "all";
    $("clPeriod").value = "all";
    $("clBook").value = "all";
    $("clSort").value = "category";

    updateChapters();

    page = 0;

    renderResults();
  }

  $("clSearch").addEventListener("input",() => {
    page = 0;
    renderResults();
  });

  ["clCategory","clPeriod","clChapter","clSort"]
    .forEach(id => {

      $(id).addEventListener("change",() => {
        page = 0;
        renderResults();
      });

    });

  $("clBook").addEventListener("change",() => {
    updateChapters();
    page = 0;
    renderResults();
  });

  $("clPrev").addEventListener("click",() => {
    page--;
    renderResults();
  });

  $("clNext").addEventListener("click",() => {
    page++;
    renderResults();
  });

  $("clReset").addEventListener("click",resetFilters);

  $("clReference").addEventListener("change",loadScripture);

  $("clTranslation").addEventListener("change",loadScripture);

  $("clLoad").addEventListener("click",loadScripture);

  $("clNotes").addEventListener("input",persistNotes);

  $("clSaveNotes").addEventListener("click",() => {

    const stored = persistNotes();

    $("clMessage").textContent = stored ?
      "Research notes saved in this browser." :
      "Research notes retained for this session only.";
  });

  $("clBookmark").addEventListener("click",toggleBookmark);

  $("clCopy").addEventListener("click",async () => {

    if (!active) return;

    persistNotes();

    try {
      await navigator.clipboard.writeText(recordReport(active));

      $("clMessage").textContent = "Research study copied.";

    } catch {

      $("clMessage").textContent =
        "Clipboard unavailable. Use Download study.";
    }
  });

  $("clDownload").addEventListener("click",() => {

    if (!active) return;

    persistNotes();

    downloadText(
      recordReport(active),
      "DesertBible-Culture-" + active.id + ".txt"
    );

    $("clMessage").textContent = "Research report prepared.";
  });

  $("clExportResults").addEventListener("click",() => {

    persistNotes();

    const results = filteredRecords();

    if (!results.length) {
      $("clCount").textContent =
        "No matching studies to export.";
      return;
    }

    downloadText(
      results.map(recordReport).join(
        "\n\n========================================\n\n"
      ),
      "DesertBible-Cultural-Research.txt"
    );
  });

  $("clSourceSearch").addEventListener("input",renderLibrary);

  $("clClose").addEventListener("click",() => {

    persistNotes();

    requestNumber++;

    workspace.remove();
  });

  updateChapters();

  renderTimeline();

  renderResults();

  renderStaticSections();

  renderLibrary();

  renderSaved();

  workspace.scrollIntoView({
    behavior:"smooth",
    block:"start"
  });

}

function openProphecyFulfillment(workspace) {
  "use strict";

  const sources = {
    prophets: [
      "USCCB — Introduction to the Prophetic Books",
      "https://bible.usccb.org/bible/propheticbooks/0",
      "Catholic scholarly introduction"
    ],
    isaiah7: [
      "USCCB — Isaiah 7 and textual notes",
      "https://bible.usccb.org/bible/isaiah/7",
      "Biblical text and commentary"
    ],
    isaiah53: [
      "USCCB — Isaiah 53 and textual notes",
      "https://bible.usccb.org/bible/isaiah/53",
      "Biblical text and commentary"
    ],
    yaleMessiah: [
      "Yale Bible Study — Isaiah 9 and 11: Messianic Prophecy",
      "https://yalebiblestudy.org/wp-content/uploads/2020/07/Isaiah-Messianic-Prophecy.pdf",
      "Academic interpretation"
    ],
    daniel9: [
      "USCCB — Daniel 9 and textual notes",
      "https://bible.usccb.org/bible/daniel/9",
      "Historical-critical interpretation"
    ],
    matthew2: [
      "USCCB — Matthew 2 and textual notes",
      "https://bible.usccb.org/bible/matthew/2",
      "Biblical interpretation and quotations"
    ],
    yaleOT: [
      "Christine Hayes — Introduction to the Old Testament",
      "https://oyc.yale.edu/religious-studies/rlst-145",
      "Yale University lecture series"
    ],
    yaleNT: [
      "Dale B. Martin — New Testament History and Literature",
      "https://oyc.yale.edu/religious-studies/rlst-152",
      "Yale University lecture series"
    ],
    odyssey: [
      "Society of Biblical Literature — Bible Odyssey",
      "https://www.bibleodyssey.org/",
      "Academic research collection"
    ],
    step: [
      "Tyndale House — STEP Bible",
      "https://www.stepbible.org/",
      "Hebrew and Greek textual research"
    ],
    sefaria: [
      "Sefaria — Jewish textual library",
      "https://www.sefaria.org/texts",
      "Jewish Scripture and interpretive traditions"
    ],
    scrolls: [
      "Israel Museum — Digital Dead Sea Scrolls",
      "https://dss.collections.imj.org.il/",
      "Ancient manuscript collection"
    ],
    greatIsaiah: [
      "Israel Museum — Great Isaiah Scroll",
      "https://dss.collections.imj.org.il/isaiah",
      "Pre-Christian manuscript evidence"
    ],
    dss: [
      "Israel Antiquities Authority — Dead Sea Scrolls",
      "https://www.deadseascrolls.org.il/",
      "Manuscript archive"
    ],
    oracc: [
      "ORACC — Royal Inscriptions of the Neo-Assyrian Period",
      "https://oracc.museum.upenn.edu/rinap/",
      "Primary Assyrian inscriptions"
    ],
    museum: [
      "British Museum — Collection Online",
      "https://www.britishmuseum.org/collection",
      "Primary artifact research catalogue"
    ],
    cyrus: [
      "Muhammad A. Dandamayev — The Cyrus Cylinder",
      "https://www.iranicaonline.org/articles/cyrus-iv/",
      "Encyclopaedia Iranica historical study"
    ],
    gettyCyrus: [
      "Getty Museum — The Cyrus Cylinder",
      "https://www.getty.edu/education/teachers/classroom_resources/curricula/cyrus_cylinder/documents/cyrus_teacher.pdf",
      "Museum contextual publication"
    ],
    cdli: [
      "Cuneiform Digital Library Initiative",
      "https://cdli.earth/",
      "Primary document catalogue"
    ],
    perseus: [
      "Perseus Digital Library",
      "https://www.perseus.tufts.edu/",
      "Ancient Greek and Roman literature"
    ],
    ntvmr: [
      "New Testament Virtual Manuscript Room",
      "https://ntvmr.uni-muenster.de/",
      "New Testament manuscript research"
    ],
    fathers: [
      "New Advent — Early Church Fathers",
      "https://www.newadvent.org/fathers/",
      "Historical Christian interpretation"
    ],
    ccel: [
      "Christian Classics Ethereal Library",
      "https://www.ccel.org/",
      "Historical Christian theological literature"
    ],
    craig: [
      "William Lane Craig — Reasonable Faith",
      "https://www.reasonablefaith.org/",
      "Christian philosophy and apologetics"
    ],
    lennox: [
      "John Lennox — Official research and publications",
      "https://www.johnlennox.org/",
      "Science, philosophy and Christian apologetics"
    ],
    huff: [
      "Wesley Huff — Official resources",
      "https://www.wesleyhuff.com/",
      "Biblical manuscripts and apologetics"
    ],
    knechtle: [
      "Cliffe and Stuart Knechtle — Give Me an Answer",
      "https://givemeananswer.org/",
      "Public Christian apologetics"
    ]
  };

  const classifications = {
    narrative:
      "Fulfillment reported within biblical literature",
    historical:
      "Historically contextualized fulfillment claim",
    messianic:
      "Explicit New Testament messianic application",
    typology:
      "Typological or retrospective application",
    traditional:
      "Traditional messianic interpretation",
    conditional:
      "Conditional prophetic warning",
    disputed:
      "Disputed interpretation or chronology",
    future:
      "Eschatological or anticipated fulfillment"
  };

  /*
    Research record format:

    ID
    Title
    Classification
    Prophetic reference
    Related passages
    Original literary context
    Fulfillment claim
    Historical or textual evidence
    Alternative interpretations
    Evidence limitations
    Research source IDs

    All descriptions are editorial summaries.
    No statement is attributed to a named scholar
    without identifying the relevant publication.

    General collection links are research gateways,
    not individually verified artifact citations.
  */

  const records = [

    [
      "PF001",
      "The offspring of the woman",
      "traditional",
      "Genesis 3:15",
      ["Romans 16:20","Hebrews 2:14","Revelation 12:9"],
      "The judgment pronounced against the serpent describes hostility between the serpent and the woman and their offspring.",
      "Christian tradition often identifies this passage as the protoevangelium, an early anticipation of Christ's victory over evil.",
      "The later biblical texts develop related imagery of defeating Satan, death and the serpent.",
      "The immediate narrative concerns the serpent and human descendants. Jewish and historical-critical interpretations need not identify an individual Messiah here.",
      "Genesis does not explicitly name Jesus or describe crucifixion and resurrection in this verse.",
      ["yaleOT","sefaria","fathers","step"]
    ],

    [
      "PF002",
      "Blessing through Abraham",
      "messianic",
      "Genesis 12:1-3",
      ["Genesis 22:15-18","Galatians 3:8-16"],
      "God promises Abraham descendants, blessing and a relationship with the nations.",
      "Paul interprets the Abrahamic promise through Christ and the inclusion of Gentile believers.",
      "Galatians explicitly develops the Abrahamic promise in its theological argument.",
      "Jewish interpretations emphasize Abraham, Israel and the continuing significance of the covenant.",
      "Paul's interpretation establishes an early Christian reading, not independent proof of supernatural fulfillment.",
      ["yaleOT","yaleNT","sefaria","step"]
    ],

    [
      "PF003",
      "The promised birth of Isaac",
      "narrative",
      "Genesis 18:9-14",
      ["Genesis 21:1-7","Romans 9:7-9"],
      "The narrative promises a son to Abraham and Sarah despite their advanced age.",
      "Genesis describes Isaac's birth as the realization of that promise.",
      "The fulfillment is presented within the biblical narrative.",
      "Readers differ regarding the historical reconstruction and literary development of the patriarchal accounts.",
      "No independent contemporary record securely identifies this specific birth.",
      ["yaleOT","step","sefaria"]
    ],

    [
      "PF004",
      "The scepter of Judah",
      "traditional",
      "Genesis 49:8-12",
      ["2 Samuel 7:12-16","Hebrews 7:14","Revelation 5:5"],
      "Jacob's blessing associates Judah with royal authority and leadership.",
      "Christian interpretation connects Judah's royal imagery with Jesus and Davidic kingship.",
      "Later biblical writings associate the Messiah with Judah and David.",
      "The difficult Hebrew wording in Genesis 49:10 permits several translation and historical interpretations.",
      "The exact Hebrew expression traditionally rendered Shiloh remains debated.",
      ["step","sefaria","fathers","yaleOT"]
    ],

    [
      "PF005",
      "A star from Jacob",
      "traditional",
      "Numbers 24:15-19",
      ["Matthew 2:1-12","Revelation 22:16"],
      "Balaam's oracle anticipates a ruler associated with Israel's victory over neighboring peoples.",
      "Christian reception connects the star and ruler imagery with Jesus.",
      "Matthew includes star imagery in the infancy narrative, although it does not explicitly quote Numbers 24:17.",
      "Historical readings associate the oracle with Israelite kingship. Jewish messianic readings also developed.",
      "The passage does not provide astronomical coordinates or a date for Jesus' birth.",
      ["matthew2","sefaria","step"]
    ],

    [
      "PF006",
      "A prophet like Moses",
      "messianic",
      "Deuteronomy 18:15-19",
      ["Acts 3:19-26","Acts 7:37","John 6:14"],
      "Deuteronomy discusses legitimate prophetic authority within Israel.",
      "Acts explicitly applies the promise of a prophet like Moses to Jesus.",
      "Acts preserves the Christian application of the Deuteronomic passage.",
      "The original context can be understood as the continuing institution of prophecy rather than only one distant individual.",
      "The identification of Jesus as the ultimate prophet is an interpretive and theological conclusion.",
      ["yaleOT","yaleNT","step","sefaria"]
    ],

    [
      "PF007",
      "Rebuilding Jericho",
      "narrative",
      "Joshua 6:26",
      ["1 Kings 16:34"],
      "Joshua pronounces a curse concerning rebuilding Jericho.",
      "Kings associates the rebuilding by Hiel with the fulfillment of Joshua's pronouncement.",
      "The connection is explicitly made within Kings.",
      "Interpretation depends on the literary and historical relationship between Joshua and Kings.",
      "The deaths of Hiel's sons are not independently documented by contemporary evidence.",
      ["yaleOT","step"]
    ],

    [
      "PF008",
      "The judgment on Eli's household",
      "narrative",
      "1 Samuel 2:27-36",
      ["1 Samuel 4:10-18","1 Kings 2:26-27"],
      "A prophetic declaration announces judgment upon Eli's priestly household.",
      "Samuel and Kings connect subsequent losses and priestly changes with this judgment.",
      "The biblical narrative supplies the fulfillment relationship.",
      "Historical reconstruction of early Israelite priestly institutions remains incomplete.",
      "No external document securely verifies the specific prophetic announcement.",
      ["yaleOT","step"]
    ],

    [
      "PF009",
      "The enduring Davidic dynasty",
      "messianic",
      "2 Samuel 7:12-16",
      ["Psalm 89:19-37","Luke 1:30-33","Acts 13:22-23"],
      "Nathan's oracle promises continuity for David's royal house.",
      "Luke identifies Jesus with the enduring Davidic throne.",
      "The Tel Dan inscription is widely interpreted as referring to the House of David, providing historical context for the dynasty.",
      "The promise initially concerns David's successors. Jewish and Christian expectations concerning its ultimate realization differ.",
      "Evidence for the Davidic dynasty does not independently prove Jesus' genealogy or eternal kingship.",
      ["museum","yaleOT","yaleNT","step"]
    ],

    [
      "PF010",
      "Division of Solomon's kingdom",
      "narrative",
      "1 Kings 11:29-39",
      ["1 Kings 12:15-24"],
      "Ahijah announces that Jeroboam will receive authority over most of Israel's tribes.",
      "Kings presents the political division following Solomon as the fulfillment of Ahijah's announcement.",
      "External historical evidence establishes the later existence of separate kingdoms of Israel and Judah.",
      "The precise circumstances and chronology of the initial division are debated.",
      "Later evidence for separate kingdoms does not independently verify Ahijah's speech.",
      ["yaleOT","oracc","step"]
    ],

    [
      "PF011",
      "Josiah and the altar at Bethel",
      "narrative",
      "1 Kings 13:1-3",
      ["2 Kings 23:15-18"],
      "An unnamed man of God announces judgment against the altar at Bethel and names Josiah.",
      "Kings describes Josiah's later destruction of the altar.",
      "The literary fulfillment is explicit.",
      "Traditional readings understand this as long-range predictive prophecy. Critical scholarship investigates the editorial history of Kings.",
      "The date when this prophetic wording was first recorded cannot be established simply from the narrative chronology.",
      ["yaleOT","step","odyssey"]
    ],

    [
      "PF012",
      "Elijah and the drought",
      "narrative",
      "1 Kings 17:1",
      ["1 Kings 18:41-46","James 5:17-18"],
      "Elijah announces drought in the reign of Ahab.",
      "Kings describes the return of rain following Elijah's confrontation with the prophets of Baal.",
      "The fulfillment relationship is contained in Kings and recalled in James.",
      "Historical and theological readings assign different significance to the account.",
      "No securely identified contemporary climate record independently verifies this particular event and its prophetic causation.",
      ["yaleOT","step"]
    ],

    [
      "PF013",
      "Judgment on Ahab's dynasty",
      "narrative",
      "1 Kings 21:17-24",
      ["1 Kings 22:37-38","2 Kings 9:30-37","2 Kings 10:10-11"],
      "Elijah announces judgment after the seizure of Naboth's vineyard.",
      "Kings relates the deaths of Ahab, Jezebel and members of the dynasty to prophetic judgment.",
      "Assyrian records provide historical context for Ahab and Jehu, although not these specific prophetic details.",
      "The narrative combines political change with theological interpretation.",
      "External attestations of rulers do not verify every reported circumstance of death.",
      ["oracc","museum","yaleOT"]
    ],

    [
      "PF014",
      "Immanuel and the promised child",
      "messianic",
      "Isaiah 7:10-17",
      ["Matthew 1:18-25"],
      "Isaiah addresses King Ahaz during the Syro-Ephraimite crisis in the eighth century BCE.",
      "Matthew applies Isaiah 7:14 to Jesus' conception and birth.",
      "The Hebrew text uses almah, meaning a young woman. The ancient Greek translation uses parthenos, commonly meaning virgin.",
      "Historical readings emphasize a sign relevant to Ahaz. Christian readings understand Matthew's application as messianic or a fuller realization.",
      "The ancient wording can be studied independently, but the virginal conception is not independently established by the manuscript evidence.",
      ["isaiah7","step","greatIsaiah","sefaria"]
    ],

    [
      "PF015",
      "Light in Galilee",
      "messianic",
      "Isaiah 9:1-2",
      ["Matthew 4:12-17"],
      "Isaiah speaks of northern territories affected by oppression and political upheaval.",
      "Matthew associates Jesus' Galilean ministry with Isaiah's imagery of light.",
      "The Gospel explicitly quotes the prophetic passage.",
      "Historical interpretations emphasize the Assyrian-era circumstances and hopes of the original audience.",
      "The existence of ancient Galilean settlements does not independently establish the theological fulfillment.",
      ["yaleMessiah","oracc","step"]
    ],

    [
      "PF016",
      "The royal child and Davidic throne",
      "traditional",
      "Isaiah 9:6-7",
      ["Luke 1:32-33","Luke 2:10-11"],
      "Isaiah announces a royal child and a reign characterized by justice and peace.",
      "Christian tradition understands the passage as anticipating Christ's kingship.",
      "The royal language belongs to ancient Israelite traditions concerning kingship and divine authority.",
      "Historical readings may associate the oracle with an ancient king or coronation; Christian readings extend it to Jesus.",
      "The original royal setting and later messianic reception must be distinguished.",
      ["yaleMessiah","greatIsaiah","sefaria"]
    ],

    [
      "PF017",
      "The shoot from Jesse",
      "messianic",
      "Isaiah 11:1-10",
      ["Romans 15:12","Revelation 22:16"],
      "Isaiah describes an ideal ruler emerging from Jesse's family.",
      "Paul explicitly cites the root of Jesse in connection with Gentile hope.",
      "The passage's royal imagery connects it to Davidic traditions.",
      "Jewish and Christian traditions differ over the Messiah's identity and the realization of the promised peace.",
      "The complete realization of the passage's peaceful conditions is interpreted differently.",
      ["yaleMessiah","greatIsaiah","sefaria","step"]
    ],

    [
      "PF018",
      "Judgment against Babylon",
      "historical",
      "Isaiah 13:17-22",
      ["Isaiah 14:22-23","Daniel 5"],
      "The oracle depicts judgment against Babylon and names the Medes.",
      "Interpreters associate the oracle with Babylon's eventual defeat and decline.",
      "Babylon was captured by Cyrus in 539 BCE. Cuneiform evidence documents the transition to Persian rule.",
      "The relationship between the oracle's destruction imagery, Persian conquest and Babylon's later decline is debated.",
      "Babylon continued to be inhabited after 539 BCE; its capture was not the immediate total destruction portrayed by a strictly literal reading.",
      ["cyrus","cdli","museum","yaleOT"]
    ],

    [
      "PF019",
      "Samaria's judgment",
      "historical",
      "Micah 1:5-7",
      ["2 Kings 17:1-6","Hosea 13:16"],
      "Micah announces judgment against the northern kingdom's capital.",
      "The passage is associated with the Assyrian destruction of the northern kingdom in approximately 722–720 BCE.",
      "Assyrian royal inscriptions and biblical accounts attest to the conquest and incorporation of Samaria.",
      "The roles of Shalmaneser V and Sargon II in the final stages of the conquest remain subjects of historical discussion.",
      "Historical confirmation of the conquest does not establish the precise date of every prophetic verse.",
      ["oracc","museum","yaleOT"]
    ],

    [
      "PF020",
      "Jerusalem and the Assyrian crisis",
      "historical",
      "Isaiah 37:33-35",
      ["2 Kings 19:32-37","2 Chronicles 32:20-23"],
      "Isaiah promises Jerusalem's preservation during Sennacherib's campaign.",
      "The biblical narratives describe Jerusalem surviving the Assyrian threat.",
      "Sennacherib's inscriptions attest to his campaign against Judah in 701 BCE and his confinement of Hezekiah in Jerusalem without claiming Jerusalem's capture.",
      "Biblical and Assyrian texts interpret the campaign through different theological and political frameworks.",
      "Assyrian records do not independently establish the biblical explanation of divine intervention.",
      ["oracc","museum","yaleOT"]
    ],

    [
      "PF021",
      "Cyrus and restoration",
      "historical",
      "Isaiah 44:24-28",
      ["Isaiah 45:1-7","Ezra 1:1-4","Ezra 6:3-5"],
      "Isaiah names Cyrus in connection with restoration and the rebuilding of Jerusalem.",
      "Ezra associates Cyrus with authorization for rebuilding the Jerusalem temple.",
      "The Cyrus Cylinder, British Museum object 90920, records Cyrus' conquest of Babylon and restoration policies.",
      "Traditional interpretation emphasizes advance prediction by Isaiah. Much modern scholarship places Isaiah 40–55 in the sixth-century exilic setting.",
      "The Cyrus Cylinder does not explicitly mention Judah, Jerusalem or Ezra's decree. Authorship and dating affect the predictive argument.",
      ["cyrus","gettyCyrus","greatIsaiah","yaleOT"]
    ],

    [
      "PF022",
      "The voice preparing the way",
      "messianic",
      "Isaiah 40:3-5",
      ["Matthew 3:1-3","Mark 1:2-4","Luke 3:3-6","John 1:23"],
      "The opening of Isaiah 40 announces consolation and a way associated with God's coming and restoration.",
      "The Gospels apply the prophetic voice to John the Baptist.",
      "The connection is explicit in the Gospel texts.",
      "Historical readings emphasize restoration from exile; Christian readings understand John as preparing for Jesus.",
      "The Gospel application is distinct from the original historical setting.",
      ["greatIsaiah","step","yaleOT","yaleNT"]
    ],

    [
      "PF023",
      "The servant and the nations",
      "messianic",
      "Isaiah 42:1-4",
      ["Matthew 12:15-21"],
      "Isaiah describes God's servant bringing justice to the nations.",
      "Matthew quotes the servant passage in connection with Jesus' ministry.",
      "The textual relationship is explicit.",
      "Interpretations identify the servant variously with Israel, an individual representative or a messianic figure.",
      "The text's original servant identity cannot be settled solely by citing its later Christian application.",
      ["greatIsaiah","sefaria","step"]
    ],

    [
      "PF024",
      "The suffering servant",
      "messianic",
      "Isaiah 52:13-15",
      ["Isaiah 53","Matthew 8:17","Luke 22:37","Acts 8:26-35","1 Peter 2:21-25"],
      "The servant poem describes suffering, humiliation, vindication and the bearing of others' wrongdoing.",
      "New Testament writers identify aspects of Jesus' suffering and death with this servant imagery.",
      "The Great Isaiah Scroll preserves the passage in a manuscript dating to the pre-Christian period.",
      "Christian readings identify the servant with Christ. Jewish interpretations often identify the servant with Israel or a righteous representative.",
      "Pre-Christian manuscript evidence establishes the passage's prior existence, not independently the identity of the servant or divine fulfillment.",
      ["isaiah53","greatIsaiah","sefaria","step","fathers"]
    ],

    [
      "PF025",
      "Good news to the poor",
      "messianic",
      "Isaiah 61:1-2",
      ["Luke 4:16-21"],
      "The prophetic speaker announces good news, release and restoration for afflicted people.",
      "Luke portrays Jesus reading this passage and declaring its fulfillment.",
      "Luke explicitly connects the passage to Jesus' mission.",
      "Historical readings emphasize restoration and communal renewal. Christian interpretations emphasize Jesus' redemptive ministry.",
      "The report establishes Luke's presentation of Jesus, not an independent transcript of the synagogue event.",
      ["greatIsaiah","step","yaleNT"]
    ],

    [
      "PF026",
      "The seventy years of Babylon",
      "historical",
      "Jeremiah 25:8-12",
      ["Jeremiah 29:10","2 Chronicles 36:20-23","Daniel 9:2"],
      "Jeremiah announces an extended period of Babylonian domination.",
      "Later biblical texts associate the seventy years with exile, restoration and the end of Babylonian power.",
      "Babylon fell in 539 BCE. Jerusalem's temple was destroyed in 587 or 586 BCE and the rebuilt temple was completed around 516 or 515 BCE.",
      "Different starting and ending points produce different chronological calculations; seventy may represent a rounded period.",
      "There is no universally agreed exact seventy-year interval applicable to every version of the claim.",
      ["daniel9","cdli","cyrus","yaleOT"]
    ],

    [
      "PF027",
      "Jerusalem's destruction",
      "historical",
      "Jeremiah 21:3-10",
      ["2 Kings 25:1-21","Jeremiah 39:1-10","Jeremiah 52"],
      "Jeremiah warns Jerusalem of judgment through Babylonian conquest.",
      "The biblical accounts connect the city's destruction with these warnings.",
      "Babylonian sources establish regional campaigns, including Jerusalem's capture in 597 BCE. Archaeological evidence supports the later destruction of the city.",
      "The historical event and the biblical explanation of its causes are separate levels of analysis.",
      "The Babylonian Chronicle's account of 597 BCE should not be misidentified as a direct account of the final destruction in 587 or 586 BCE.",
      ["cdli","museum","yaleOT"]
    ],

    [
      "PF028",
      "Rachel weeping for her children",
      "typology",
      "Jeremiah 31:15-17",
      ["Matthew 2:16-18"],
      "Jeremiah depicts Rachel mourning in the context of exile and anticipated restoration.",
      "Matthew applies the lament to the killing of children in Bethlehem.",
      "The literary relationship is explicit in Matthew.",
      "The original passage concerns Israel's suffering and contains a promise of return.",
      "No surviving independent contemporary account securely corroborates Matthew's Bethlehem incident.",
      ["matthew2","step","yaleOT"]
    ],

    [
      "PF029",
      "The new covenant",
      "messianic",
      "Jeremiah 31:31-34",
      ["Luke 22:20","1 Corinthians 11:25","Hebrews 8:6-13","Hebrews 10:15-18"],
      "Jeremiah promises a renewed covenant with Israel and Judah, emphasizing internalized instruction and forgiveness.",
      "Christian texts associate the new covenant with Jesus' death and priestly work.",
      "Hebrews explicitly quotes the covenant passage.",
      "Jewish and Christian interpretations differ concerning the covenant's relationship to Torah, Israel and the Messiah.",
      "The identification of an ultimate covenant fulfillment is primarily theological.",
      ["sefaria","step","yaleOT","yaleNT"]
    ],

    [
      "PF030",
      "The downfall of Tyre",
      "disputed",
      "Ezekiel 26:1-21",
      ["Ezekiel 29:17-20"],
      "Ezekiel announces judgment against Tyre and names Nebuchadnezzar in the oracle.",
      "Interpreters relate the passage to Babylonian pressure on Tyre, Alexander's conquest in 332 BCE and subsequent historical changes.",
      "Tyre's lengthy history includes sieges, political transitions and repeated rebuilding.",
      "Some readings distinguish multiple attackers and historical stages. Others emphasize tensions between the oracle's details and the city's continued existence.",
      "Ezekiel 29 acknowledges the lack of expected spoil from Nebuchadnezzar's campaign. Tyre was not permanently eliminated as an inhabited city.",
      ["perseus","museum","yaleOT","step"]
    ],

    [
      "PF031",
      "The valley of dry bones",
      "future",
      "Ezekiel 37:1-14",
      ["Ezekiel 37:15-28","Romans 11:25-27"],
      "Ezekiel interprets the bones as the house of Israel and describes restoration from national despair.",
      "Interpretations include restoration from exile, spiritual renewal, national restoration and broader resurrection imagery.",
      "The passage itself explains the vision in relation to Israel's condition.",
      "Some modern Christians connect it to the establishment of Israel in 1948; other readers emphasize ancient restoration or future theological expectations.",
      "Modern political events cannot be identified as definitive fulfillment without defending the interpretive assumptions involved.",
      ["yaleOT","sefaria","step"]
    ],

    [
      "PF032",
      "The four kingdoms",
      "disputed",
      "Daniel 2:31-45",
      ["Daniel 7:1-14"],
      "Daniel interprets successive kingdoms through the image of a statue and its destruction.",
      "Different traditions associate the kingdoms with ancient empires and God's ultimate kingdom.",
      "Babylonian, Persian, Hellenistic and Roman imperial histories provide historical comparison.",
      "A common historical-critical sequence distinguishes Babylon, Media, Persia and Greece. A traditional Christian sequence identifies Babylon, Medo-Persia, Greece and Rome.",
      "The final kingdom sequence depends on interpretive and compositional assumptions.",
      ["yaleOT","step","sefaria"]
    ],

    [
      "PF033",
      "The Son of Man",
      "messianic",
      "Daniel 7:13-14",
      ["Daniel 7:18-27","Mark 14:61-62","Matthew 26:63-64"],
      "Daniel's vision depicts a humanlike figure receiving dominion following the judgment of oppressive kingdoms.",
      "Jesus' trial sayings invoke language associated with Daniel's figure.",
      "The relationship between Daniel and the Gospel imagery is textually recognizable.",
      "Interpretations include a collective representation of the holy ones, an angelic figure and an individual messianic figure.",
      "The figure's identity and the timing of the kingdom's realization remain debated.",
      ["yaleOT","yaleNT","sefaria","step"]
    ],

    [
      "PF034",
      "The ram and the goat",
      "historical",
      "Daniel 8:3-14",
      ["Daniel 8:20-25"],
      "Daniel describes symbolic animals and horns representing political powers.",
      "The interpretation within Daniel identifies the ram with Media and Persia and the goat with Greece.",
      "Alexander's conquest of Persia and the later Hellenistic kingdoms provide strong historical parallels.",
      "The smaller horn is commonly identified with Antiochus IV, though some traditions extend the imagery to later figures.",
      "Historical parallels do not independently settle the date of the vision's composition or whether prediction preceded the events.",
      ["yaleOT","perseus","step"]
    ],

    [
      "PF035",
      "The seventy weeks of Daniel",
      "disputed",
      "Daniel 9:24-27",
      ["Jeremiah 29:10","Daniel 9:2","Matthew 24:15"],
      "Daniel expands Jeremiah's restoration framework into seventy periods of seven.",
      "Interpretations relate the passage to temple restoration, messianic chronology, Jesus' death or future events.",
      "Persian and Hellenistic chronology supplies relevant historical reference points.",
      "Historical-critical readings commonly connect the passage to Antiochus IV and Onias III. Christian messianic readings employ different starting decrees and chronological schemes.",
      "No universally accepted calculation proves a precise date for Jesus' crucifixion or a future end-time event.",
      ["daniel9","yaleOT","step","sefaria"]
    ],

    [
      "PF036",
      "The kings of north and south",
      "disputed",
      "Daniel 11:2-35",
      ["Daniel 11:36-45","Daniel 12:1-4"],
      "Daniel describes political conflict, alliances and persecution.",
      "Many details correspond to conflicts between Hellenistic kingdoms and the reign of Antiochus IV.",
      "Greek historical sources and Second Temple Jewish literature provide comparative evidence.",
      "Traditional interpretations may understand the account as earlier supernatural prediction. Historical-critical scholarship commonly places the final composition during the second century BCE.",
      "Scholars debate the transition between recognizable historical events and the concluding predictions.",
      ["yaleOT","perseus","sefaria"]
    ],

    [
      "PF037",
      "Out of Egypt I called my son",
      "typology",
      "Hosea 11:1-4",
      ["Matthew 2:13-15"],
      "Hosea recalls Israel's earlier deliverance from Egypt.",
      "Matthew applies Israel's exodus pattern to Jesus' return from Egypt.",
      "The original reference is retrospective, while Matthew presents a renewed application.",
      "Christian typological interpretation sees Jesus recapitulating Israel's story.",
      "Hosea 11:1 is not simply a direct future prediction in its original literary context.",
      ["matthew2","step","sefaria"]
    ],

    [
      "PF038",
      "The outpouring of the Spirit",
      "messianic",
      "Joel 2:28-32",
      ["Acts 2:14-21","Romans 10:13"],
      "Joel describes God's Spirit being poured out and signs associated with the day of the Lord.",
      "Peter's Pentecost sermon identifies the experienced events with Joel's prophecy.",
      "Acts explicitly quotes Joel.",
      "Some Christians understand the entire prophecy as inaugurated at Pentecost; others anticipate further future realization.",
      "The theological interpretation of Pentecost and its cosmic imagery cannot be established by archaeology alone.",
      ["yaleNT","step","fathers"]
    ],

    [
      "PF039",
      "The restoration of David's fallen tent",
      "messianic",
      "Amos 9:11-15",
      ["Acts 15:13-18"],
      "Amos concludes with imagery of restoration following judgment.",
      "James cites Amos in connection with Gentile inclusion.",
      "The wording in Acts is related to the Greek textual tradition of Amos.",
      "Interpretations differ regarding national restoration, Gentile inclusion and messianic fulfillment.",
      "Comparison of Hebrew and Greek forms is necessary before drawing conclusions about individual wording.",
      ["step","sefaria","yaleNT"]
    ],

    [
      "PF040",
      "Nineveh and conditional judgment",
      "conditional",
      "Jonah 3:1-10",
      ["Jonah 4:1-2","Jeremiah 18:7-10"],
      "Jonah announces impending judgment, but Nineveh responds with repentance.",
      "The narrative reports that the announced calamity is withheld.",
      "The passage demonstrates conditionality within the book's prophetic theology.",
      "Interpretations of Jonah's genre and historical setting differ.",
      "There is no securely identified Assyrian record corroborating this particular citywide repentance.",
      ["yaleOT","prophets","step"]
    ],

    [
      "PF041",
      "Bethlehem and the coming ruler",
      "messianic",
      "Micah 5:2-5",
      ["Matthew 2:1-6","John 7:42"],
      "Micah associates a future ruler with Bethlehem and Israel's deliverance.",
      "Matthew identifies Jesus' birthplace with the Bethlehem oracle.",
      "Bethlehem is historically associated with Davidic traditions in biblical literature.",
      "Jewish and Christian readers differ regarding the ruler's identity and the implications of his ancient origins.",
      "The Hebrew and English verse numbering differ in some editions. Matthew's claim does not independently verify Jesus' birthplace.",
      ["matthew2","step","sefaria"]
    ],

    [
      "PF042",
      "Jerusalem becoming a ruin",
      "historical",
      "Micah 3:9-12",
      ["Jeremiah 26:17-19","2 Kings 25:8-10"],
      "Micah condemns corrupt leadership and warns of Jerusalem's destruction.",
      "Jeremiah recalls Micah's warning in connection with Hezekiah, while the later Babylonian destruction provides a historical comparison.",
      "Jerusalem was destroyed by Babylon in 587 or 586 BCE.",
      "Jeremiah's account emphasizes that repentance can affect prophetic judgment.",
      "The passage should not be treated as an uncomplicated prediction of one precisely dated event.",
      ["yaleOT","museum","prophets"]
    ],

    [
      "PF043",
      "The fall of Nineveh",
      "historical",
      "Nahum 2",
      ["Nahum 3","Zephaniah 2:13-15"],
      "Nahum celebrates the anticipated overthrow of the Assyrian capital.",
      "Nineveh's fall in 612 BCE is associated with the oracle.",
      "The Babylonian Fall of Nineveh Chronicle, British Museum object 21901, records the defeat of Nineveh.",
      "The oracle's political, poetic and theological dimensions require separate evaluation.",
      "The historical event is well attested, but the precise date of each poetic unit is not independently established.",
      ["museum","cdli","prophets"]
    ],

    [
      "PF044",
      "The righteous shall live by faith",
      "typology",
      "Habakkuk 2:2-4",
      ["Romans 1:17","Galatians 3:11","Hebrews 10:37-38"],
      "Habakkuk contrasts an arrogant figure with the endurance or faithfulness of the righteous amid judgment.",
      "New Testament authors employ the passage in theological discussions of faith and endurance.",
      "The Habakkuk Pesher from Qumran demonstrates another ancient interpretive application.",
      "Translation and theological emphasis vary across Hebrew, Greek and later interpretations.",
      "This is reception of a prophetic statement rather than straightforward prediction of a single historical event.",
      ["scrolls","step","yaleNT"]
    ],

    [
      "PF045",
      "The glory of the restored temple",
      "disputed",
      "Haggai 2:6-9",
      ["Ezra 6:14-15","Hebrews 12:26-27"],
      "Haggai encourages the rebuilding community with promises concerning the temple's future glory.",
      "Interpretations associate the passage with the Second Temple, later messianic expectations and an ultimate divine kingdom.",
      "The rebuilt temple belongs to the Persian-period restoration.",
      "The Hebrew wording concerning the treasures or desired things of the nations has received diverse translations.",
      "The traditional translation desire of all nations should not automatically be treated as an unambiguous personal messianic title.",
      ["step","yaleOT","sefaria"]
    ],

    [
      "PF046",
      "The humble king on a donkey",
      "messianic",
      "Zechariah 9:9-10",
      ["Matthew 21:1-11","John 12:12-16"],
      "Zechariah describes a humble king and a reign associated with peace.",
      "The Gospels explicitly associate Jesus' entry into Jerusalem with this oracle.",
      "The Gospel accounts establish the literary application.",
      "The surrounding promises of international peace receive differing present and future interpretations.",
      "An action can intentionally evoke an existing prophecy; correspondence alone does not establish supernatural prediction.",
      ["step","sefaria","yaleNT"]
    ],

    [
      "PF047",
      "The thirty pieces of silver",
      "typology",
      "Zechariah 11:12-13",
      ["Matthew 26:14-16","Matthew 27:3-10"],
      "Zechariah describes a symbolic shepherding episode and a payment of thirty pieces of silver.",
      "Matthew connects Judas' payment and the subsequent field purchase with prophetic language.",
      "Matthew's account resembles Zechariah while attributing the fulfillment citation to Jeremiah.",
      "Explanations include combined prophetic themes, literary allusion and differing citation conventions.",
      "The textual attribution and exact relationship require investigation rather than being silently harmonized.",
      ["step","yaleNT","sefaria"]
    ],

    [
      "PF048",
      "The pierced one",
      "messianic",
      "Zechariah 12:10",
      ["John 19:34-37","Revelation 1:7"],
      "Zechariah portrays mourning in Jerusalem associated with a pierced figure.",
      "John applies piercing imagery to Jesus' death.",
      "John explicitly invokes Scripture in describing the event.",
      "Hebrew pronouns, textual witnesses and the original identity of the figure are debated.",
      "Independent evidence for crucifixion does not establish every specific narrative detail.",
      ["step","ntvmr","sefaria"]
    ],

    [
      "PF049",
      "Strike the shepherd",
      "messianic",
      "Zechariah 13:7",
      ["Matthew 26:31","Mark 14:27"],
      "Zechariah describes the striking of a shepherd and the scattering of sheep.",
      "Jesus applies this imagery to the disciples' impending desertion.",
      "The Gospel texts explicitly cite the prophetic passage.",
      "Interpretations differ concerning the shepherd's role in Zechariah's original context.",
      "The documented literary connection is not independent historical corroboration of every associated event.",
      ["step","yaleNT","sefaria"]
    ],

    [
      "PF050",
      "The messenger preparing the way",
      "messianic",
      "Malachi 3:1-3",
      ["Matthew 11:7-10","Mark 1:2-4","Luke 7:27"],
      "Malachi announces a messenger preceding divine visitation and purification.",
      "The Gospels associate the preparatory messenger with John the Baptist.",
      "The Gospel application is explicit.",
      "Jewish and Christian interpretations differ regarding the visitation and the identities of its figures.",
      "Identifying the messenger does not establish that every aspect of the oracle has been historically realized.",
      ["step","sefaria","yaleNT"]
    ],

    [
      "PF051",
      "Elijah before the day of the Lord",
      "messianic",
      "Malachi 4:5-6",
      ["Matthew 11:14","Matthew 17:10-13","Luke 1:17","John 1:21"],
      "Malachi anticipates Elijah's coming before the day of the Lord.",
      "Matthew and Luke associate John with Elijah's preparatory role.",
      "Luke describes continuity in spirit and power, while John denies being Elijah in John 1:21.",
      "Interpretations distinguish literal return, prophetic role and possible future fulfillment.",
      "The different Gospel formulations must be examined without assuming they use identical categories.",
      ["step","sefaria","yaleNT"]
    ],

    [
      "PF052",
      "The rejected stone",
      "messianic",
      "Psalm 118:22-23",
      ["Matthew 21:42","Acts 4:11","1 Peter 2:4-7"],
      "Psalm 118 expresses thanksgiving and reversal of rejection.",
      "New Testament authors apply the rejected stone imagery to Jesus.",
      "Multiple New Testament texts explicitly invoke the psalm.",
      "The psalm's original setting may involve communal worship or royal thanksgiving.",
      "Its genre and earlier historical significance differ from a direct predictive oracle.",
      ["step","sefaria","yaleNT"]
    ],

    [
      "PF053",
      "The suffering righteous figure",
      "typology",
      "Psalm 22",
      ["Matthew 27:35-46","Mark 15:24-34","John 19:23-24"],
      "The psalm begins as a lament and develops toward thanksgiving and praise.",
      "The Gospel passion narratives employ several expressions associated with Psalm 22.",
      "The psalm belongs to the pre-Christian scriptural tradition.",
      "Christian tradition reads it in relation to Jesus' suffering. Jewish readings generally approach it within the lament tradition.",
      "Psalm 22:16 has important Hebrew and Greek textual differences; disputed wording must not be presented as uncontested.",
      ["step","sefaria","dss","ntvmr"]
    ],

    [
      "PF054",
      "The holy one and corruption",
      "messianic",
      "Psalm 16:8-11",
      ["Acts 2:25-32","Acts 13:35-37"],
      "The psalm expresses confidence in God's preservation from death or the realm of the dead.",
      "Acts interprets the passage in relation to Jesus' resurrection.",
      "The speeches explicitly cite the psalm and interpret it beyond David's own death.",
      "Historical readings emphasize the psalmist's confidence in divine preservation.",
      "The textual connection does not itself independently establish a supernatural resurrection.",
      ["step","yaleNT","sefaria"]
    ],

    [
      "PF055",
      "The priest according to Melchizedek",
      "messianic",
      "Psalm 110:1-4",
      ["Mark 12:35-37","Hebrews 5:5-10","Hebrews 7"],
      "Psalm 110 combines royal authority with priestly language.",
      "Hebrews develops the passage as a foundation for Christ's priesthood.",
      "The New Testament explicitly cites the psalm.",
      "Historical interpretations frequently consider royal institutions and enthronement imagery.",
      "The theological identification of the eternal priest depends on the interpretive framework.",
      ["step","sefaria","yaleNT","fathers"]
    ],

    [
      "PF056",
      "The betrayal of Jesus",
      "narrative",
      "Mark 14:17-21",
      ["Mark 14:43-46","John 13:18-30","Psalm 41:9"],
      "Jesus predicts betrayal during the meal with his disciples.",
      "The Gospel narratives identify Judas as the immediate betrayer.",
      "The prediction and reported outcome are preserved in related Gospel traditions.",
      "The writers also associate betrayal with scriptural patterns.",
      "The prediction is not preserved in an independently dated document written before the reported event.",
      ["yaleNT","step","ntvmr"]
    ],

    [
      "PF057",
      "Peter's denial",
      "narrative",
      "Mark 14:27-31",
      ["Mark 14:66-72","Matthew 26:69-75","Luke 22:54-62","John 18:15-27"],
      "Jesus warns Peter that he will deny association with him.",
      "The Gospels describe Peter's subsequent denials.",
      "Related traditions preserve the central account across the four Gospels.",
      "Differences in narrative details require source-sensitive interpretation.",
      "The surviving accounts were written after the events they describe.",
      ["step","yaleNT","ntvmr"]
    ],

    [
      "PF058",
      "Jesus' suffering and resurrection",
      "narrative",
      "Mark 8:31",
      ["Mark 9:31","Mark 10:33-34","Mark 15","Mark 16:1-8","1 Corinthians 15:3-8"],
      "The Gospel traditions describe Jesus predicting suffering, death and resurrection.",
      "Christian proclamation identifies his death and resurrection as the realization of these predictions.",
      "Jesus' crucifixion is widely accepted historically. Paul's letters preserve early testimony to resurrection belief.",
      "Christian apologetics argues for the resurrection as a historical divine act. Other historical approaches assess the origins of the belief without affirming a supernatural explanation.",
      "The surviving prediction accounts postdate the crucifixion. Historical evidence for death and resurrection belief must be distinguished from proof of divine resurrection.",
      ["craig","yaleNT","ntvmr","step"]
    ],

    [
      "PF059",
      "The sign of Jonah",
      "typology",
      "Jonah 1:17",
      ["Matthew 12:38-42","Luke 11:29-32"],
      "Jonah's story describes deliverance following time in the great fish.",
      "Matthew connects the sign with the Son of Man's time in the earth.",
      "Matthew explicitly establishes the typological relationship.",
      "Luke places a different emphasis on Jonah's role as a sign to Nineveh.",
      "The accounts should be compared individually before assuming identical chronological implications.",
      ["step","yaleNT","prophets"]
    ],

    [
      "PF060",
      "The destruction of the Second Temple",
      "historical",
      "Mark 13:1-2",
      ["Matthew 24:1-2","Luke 19:41-44","Luke 21:5-6"],
      "Jesus announces destruction concerning Jerusalem's temple complex.",
      "The oracle is associated with the Roman destruction of Jerusalem and the temple in 70 CE.",
      "Josephus, Jewish War book 6, and archaeological evidence establish the destruction.",
      "Scholars debate the dates of the Gospel traditions and final compositions relative to 70 CE.",
      "Historical confirmation of the destruction does not independently establish the exact date when the prediction was first spoken. Surviving retaining walls should be distinguished from the temple buildings.",
      ["perseus","museum","yaleNT"]
    ],

    [
      "PF061",
      "The famine in the reign of Claudius",
      "historical",
      "Acts 11:27-30",
      ["Acts 12:25"],
      "Acts reports Agabus predicting a severe famine during Claudius' reign.",
      "Acts connects the warning with relief provided to Judea.",
      "Josephus, Antiquities book 20, describes famine in Judea during the mid-first century.",
      "The extent and precise chronology of regional food shortages remain relevant to interpretation.",
      "Historical famine evidence does not independently corroborate Agabus' prediction.",
      ["perseus","yaleNT","step"]
    ],

    [
      "PF062",
      "Agabus and Paul's imprisonment",
      "narrative",
      "Acts 21:10-14",
      ["Acts 21:27-36","Acts 22:24-29"],
      "Agabus uses a symbolic action to warn Paul of captivity in Jerusalem.",
      "Acts narrates Paul's seizure and Roman detention.",
      "Both the warning and the resulting events are recorded within Acts.",
      "Interpreters examine how the symbolic warning corresponds to the precise roles of Jewish opponents and Roman authorities.",
      "No independent surviving record verifies this particular prophetic action.",
      ["yaleNT","step"]
    ],

    [
      "PF063",
      "The coming of the Son of Man",
      "future",
      "Matthew 24:29-36",
      ["Mark 13:24-32","Luke 21:25-28","Acts 1:6-11"],
      "The discourse includes cosmic imagery, tribulation and the coming of the Son of Man.",
      "Christian traditions anticipate Christ's return while differing over how much of the discourse concerns first-century events.",
      "The related Gospel accounts can be compared with Jewish apocalyptic literature.",
      "Preterist, futurist and mixed interpretations differ concerning Jerusalem, final judgment and the meaning of this generation.",
      "The passage does not authorize a verified modern calendar date for Christ's return.",
      ["yaleNT","step","fathers","ccel"]
    ],

    [
      "PF064",
      "The resurrection of the dead",
      "future",
      "Daniel 12:1-3",
      ["John 5:28-29","1 Corinthians 15:50-58","1 Thessalonians 4:13-18"],
      "Daniel anticipates deliverance and the awakening of the dead.",
      "Christian teaching connects bodily resurrection with Christ and the anticipated consummation.",
      "The passages provide textual evidence for developing Jewish and Christian resurrection beliefs.",
      "Traditions differ concerning the timing, nature and sequence of resurrection and judgment.",
      "Future resurrection is a theological expectation, not an event presently established through historical investigation.",
      ["yaleOT","yaleNT","sefaria","step"]
    ],

    [
      "PF065",
      "The man of lawlessness",
      "future",
      "2 Thessalonians 2:1-12",
      ["Daniel 7:25","Daniel 11:36","1 John 2:18"],
      "The letter discusses rebellion and a lawless figure in relation to the day of the Lord.",
      "Interpretations associate the passage with historical opponents, institutions or an anticipated end-time figure.",
      "The text can be situated within Jewish and Christian apocalyptic traditions.",
      "Futurist, historicist and other readings disagree about the figure's identity and the restraining power.",
      "No contemporary individual should be declared the definitive fulfillment based on superficial resemblance.",
      ["yaleNT","step","ccel"]
    ],

    [
      "PF066",
      "The seven churches",
      "historical",
      "Revelation 2",
      ["Revelation 3","Revelation 1:4"],
      "Revelation addresses seven congregations in Roman Asia with warnings and promises.",
      "The messages concern historical Christian communities and provide patterns later interpreted by other churches.",
      "Archaeology and inscriptions document the ancient cities addressed by Revelation.",
      "Some interpreters also read the churches as successive historical eras, although the text does not explicitly supply such a chronology.",
      "Present-day conditions at the ancient sites do not independently prove that every warning was realized exactly as proposed.",
      ["museum","yaleNT","step"]
    ],

    [
      "PF067",
      "The beast and the number 666",
      "disputed",
      "Revelation 13:11-18",
      ["Revelation 17:9-14"],
      "Revelation presents symbolic imagery concerning oppressive authority, allegiance and a numerical name.",
      "One prominent historical interpretation connects the number with Nero Caesar through Hebrew letter values.",
      "Ancient manuscript witnesses include the variant 616, which is relevant to the Nero interpretation.",
      "Other traditions identify broader imperial systems, recurring opposition or a future individual.",
      "Numerical coincidences do not establish the identity of a contemporary person, government or technology.",
      ["ntvmr","yaleNT","step"]
    ],

    [
      "PF068",
      "Babylon the Great",
      "disputed",
      "Revelation 17",
      ["Revelation 18","Revelation 19:1-3"],
      "Revelation portrays Babylon as a symbolic city associated with wealth, corruption and persecution.",
      "Many historical readings associate the imagery with imperial Rome.",
      "Roman political and economic structures provide relevant first-century context.",
      "Other readings treat Babylon as a recurring oppressive system or a future manifestation.",
      "The symbol does not provide an uncontested identification with a particular modern city or institution.",
      ["yaleNT","perseus","step"]
    ],

    [
      "PF069",
      "The thousand-year reign",
      "future",
      "Revelation 20:1-10",
      ["Revelation 19:11-21","Revelation 20:11-15"],
      "Revelation describes a thousand-year period, restraint of Satan and subsequent conflict.",
      "Christian traditions understand this passage through several millennial frameworks.",
      "Early and later Christian writings document substantial diversity in interpretation.",
      "Premillennial, amillennial and postmillennial positions differ concerning sequence and the meaning of the thousand years.",
      "The symbolic or literal nature and chronological placement of the millennium remain theological disputes.",
      ["fathers","ccel","yaleNT"]
    ],

    [
      "PF070",
      "New heavens and new earth",
      "future",
      "Isaiah 65:17-25",
      ["Isaiah 66:22","2 Peter 3:13","Revelation 21:1-5","Revelation 22:1-5"],
      "Isaiah portrays renewed creation and restored communal life.",
      "Revelation develops renewed creation imagery into its vision of God's presence and final restoration.",
      "The textual connections establish continuity between prophetic and apocalyptic imagery.",
      "Traditions differ concerning earthly restoration, cosmic transformation and symbolic interpretation.",
      "The ultimate realization remains a theological expectation rather than an independently verified future event.",
      ["greatIsaiah","yaleNT","step","fathers"]
    ]

  ].map(([
    id,title,category,prophecy,related,context,
    fulfillment,evidence,alternatives,limits,sourceIds
  ]) => ({
    id,title,category,prophecy,related,context,
    fulfillment,evidence,alternatives,limits,sourceIds
  }));

   // DESERTBIBLE — Unified Prophecy & Fulfillment database

  const database = window.DesertBibleDatabase;

  if (database) {

    records.forEach(record => {

      if (database.get(record.id)) return;

      const citations = record.sourceIds
        .map(key => sources[key])
        .filter(Boolean)
        .map(source => ({
          title: source[0],
          url: source[1]
        }));

      database.register({
        id: record.id,
        title: record.title,
        category: "Prophecy & fulfillment",

        description: [
          `Prophetic passage: ${record.prophecy}`,

          `Original historical and literary context:\n${record.context}`,

          `Fulfillment claim or later application:\n${record.fulfillment}`,

          `Historical and textual evidence:\n${record.evidence}`,

          `Alternative interpretations:\n${record.alternatives}`
        ].join("\n\n"),

        significance: record.fulfillment,

        limitations: record.limits,

        evidenceType:
          classifications[record.category],

        passages: [
          ...new Set([
            record.prophecy,
            ...record.related
          ])
        ],

        citations
      });

    });

  }

  // END — Unified Prophecy & Fulfillment database


  const historicalTimeline = [
    [
      "Approximately 734–732 BCE",
      "Syro-Ephraimite crisis",
      "Isaiah 7",
      "Historical setting of the sign addressed to Ahaz."
    ],
    [
      "Approximately 722–720 BCE",
      "Fall of Samaria",
      "Micah 1:5-7",
      "Assyrian conquest and absorption of the northern kingdom."
    ],
    [
      "701 BCE",
      "Sennacherib's campaign against Judah",
      "Isaiah 37",
      "Assyrian inscriptions and biblical accounts provide overlapping historical evidence."
    ],
    [
      "612 BCE",
      "Fall of Nineveh",
      "Nahum 2–3",
      "Babylonian chronicle evidence documents the city's defeat."
    ],
    [
      "597 BCE",
      "Babylonian capture of Jerusalem",
      "2 Kings 24",
      "Recorded in Babylonian chronicle evidence."
    ],
    [
      "587 or 586 BCE",
      "Destruction of Jerusalem and the First Temple",
      "Jeremiah 21; Micah 3",
      "Historically established catastrophe, with chronological variation."
    ],
    [
      "539 BCE",
      "Cyrus captures Babylon",
      "Isaiah 44–45",
      "The Cyrus Cylinder and cuneiform evidence document the Persian takeover."
    ],
    [
      "Approximately 516–515 BCE",
      "Completion of the Second Temple",
      "Haggai 2; Ezra 6",
      "Persian-period restoration framework."
    ],
    [
      "332 BCE",
      "Alexander conquers Tyre",
      "Ezekiel 26",
      "Relevant to interpretations of the Tyre oracle."
    ],
    [
      "167–164 BCE",
      "Desecration and rededication of the temple",
      "Daniel 8–11",
      "Central to historical readings of the Antiochene crisis."
    ],
    [
      "Approximately 6–4 BCE",
      "Commonly proposed range for Jesus' birth",
      "Matthew 1–2",
      "Approximate reconstruction; infancy chronology is debated."
    ],
    [
      "Approximately 30 or 33 CE",
      "Crucifixion of Jesus",
      "Psalm 22; Isaiah 53; Gospel passion narratives",
      "The crucifixion is historically accepted; its precise year remains debated."
    ],
    [
      "Mid-first century CE",
      "Famine in Judea",
      "Acts 11:27-30",
      "Josephus provides relevant historical evidence."
    ],
    [
      "70 CE",
      "Roman destruction of Jerusalem",
      "Mark 13; Luke 21",
      "Established historical event with literary and archaeological evidence."
    ]
  ];

  const evidenceDocuments = [
    {
      title:"Great Isaiah Scroll — 1QIsaᵃ",
      date:"Approximately second century BCE",
      type:"Manuscript",
      detail:"Preserves the book of Isaiah in a pre-Christian manuscript, including passages later interpreted in relation to Jesus.",
      limit:"Establishes prior textual existence, not the truth of a particular fulfillment interpretation.",
      source:"greatIsaiah"
    },
    {
      title:"Habakkuk Pesher — 1QpHab",
      date:"Approximately first century BCE",
      type:"Manuscript and reception history",
      detail:"Demonstrates how an ancient Jewish community applied prophetic passages to its own historical circumstances.",
      limit:"Represents a particular ancient interpretation rather than the only meaning of Habakkuk.",
      source:"scrolls"
    },
    {
      title:"Sargon II royal inscriptions",
      date:"Late eighth century BCE",
      type:"Royal inscriptions",
      detail:"Provide historical evidence relating to Assyrian conquest and administration, including Samaria.",
      limit:"Royal inscriptions employ imperial ideology and may present selective accounts.",
      source:"oracc"
    },
    {
      title:"Sennacherib's Taylor Prism",
      date:"Seventh century BCE inscription describing the 701 BCE campaign",
      type:"Royal inscription — British Museum 91032",
      detail:"Records Sennacherib's campaign against Judah and his treatment of Hezekiah.",
      limit:"Does not independently verify the biblical account of supernatural intervention.",
      source:"museum"
    },
    {
      title:"Lachish reliefs",
      date:"Early seventh century BCE",
      type:"Assyrian palace reliefs",
      detail:"Depict Sennacherib's conquest of Lachish and provide material context for the campaign against Judah.",
      limit:"These are royal representations, not neutral photographic records of the campaign.",
      source:"museum"
    },
    {
      title:"Fall of Nineveh Chronicle",
      date:"Late seventh-century BCE events",
      type:"Cuneiform chronicle — British Museum 21901",
      detail:"Documents the defeat of Nineveh in 612 BCE.",
      limit:"Establishes the historical event, not the prior composition date of Nahum.",
      source:"museum"
    },
    {
      title:"Babylonian Jerusalem Chronicle",
      date:"Early sixth-century BCE events",
      type:"Cuneiform chronicle — British Museum 21946",
      detail:"Records the Babylonian capture of Jerusalem in 597 BCE.",
      limit:"Does not directly document the final temple destruction of 587 or 586 BCE.",
      source:"museum"
    },
    {
      title:"Cyrus Cylinder",
      date:"539–538 BCE context",
      type:"Royal inscription — British Museum 90920",
      detail:"Documents Cyrus' rise to power in Babylon and policies associated with restoring sanctuaries and communities.",
      limit:"Does not explicitly identify Jerusalem, the Jewish exiles or Ezra's recorded decree.",
      source:"cyrus"
    },
    {
      title:"Josephus — Jewish Antiquities",
      date:"Approximately 93–94 CE",
      type:"Ancient historical literature",
      detail:"Book 20 provides relevant evidence about famine in Judea.",
      limit:"Josephus wrote decades after the famine and does not independently verify Agabus' prophecy.",
      source:"perseus"
    },
    {
      title:"Josephus — Jewish War",
      date:"Approximately 75–79 CE",
      type:"Ancient historical literature",
      detail:"Book 6 describes the Roman destruction of Jerusalem and the temple.",
      limit:"Josephus' account reflects his position, audience and literary purposes.",
      source:"perseus"
    },
    {
      title:"Papyrus 115",
      date:"Approximately third or fourth century CE",
      type:"New Testament manuscript — P.Oxy. 4499",
      detail:"Preserves a reading of 616 in Revelation 13:18, relevant to interpretations of the beast's number.",
      limit:"The variant does not uniquely establish one interpretation of Revelation.",
      source:"ntvmr"
    }
  ];

  const frameworks = [
    [
      "Direct predictive prophecy",
      "A declaration understood as anticipating a later event. Evaluation requires examining wording, date, specificity and evidence for the proposed outcome."
    ],
    [
      "Conditional prophecy",
      "A warning or promise whose realization may depend on repentance or other conditions. Jeremiah 18:7-10 and Jonah 3 are important examples."
    ],
    [
      "Typological fulfillment",
      "An earlier person, event or institution is understood as a pattern realized in a later context. Matthew's use of Hosea 11:1 illustrates this method."
    ],
    [
      "Messianic interpretation",
      "A passage is understood in relation to the Messiah. Jewish and Christian traditions can disagree about the identity, role and actions of this figure."
    ],
    [
      "Inaugurated fulfillment",
      "A theological interpretation in which a promise begins to be realized but awaits further consummation."
    ],
    [
      "Fuller meaning",
      "An interpretive approach often called sensus plenior, in which a later revelation is understood to disclose significance beyond the earlier author's immediate awareness."
    ],
    [
      "Historical-critical interpretation",
      "Examines authorship, composition, genre, historical setting, literary development and the original audience before evaluating later applications."
    ],
    [
      "Jewish interpretive traditions",
      "Examine prophetic passages within the Hebrew Bible, Jewish historical experience and diverse rabbinic or messianic expectations."
    ],
    [
      "Preterism",
      "Interprets many apocalyptic prophecies in relation to events in the ancient past, particularly the first century. Partial and full preterism differ significantly."
    ],
    [
      "Futurism",
      "Understands substantial portions of biblical eschatological prophecy as awaiting future realization."
    ],
    [
      "Historicism",
      "Reads apocalyptic imagery as corresponding to successive periods or institutions in the history of the church and world."
    ],
    [
      "Idealism",
      "Emphasizes recurring symbolic patterns of divine sovereignty, opposition, judgment and hope rather than a fixed historical sequence."
    ],
    [
      "Premillennialism",
      "Understands Christ's return as preceding the millennial reign described in Revelation 20."
    ],
    [
      "Amillennialism",
      "Commonly interprets the millennium symbolically in relation to Christ's present reign rather than a separate future earthly thousand-year kingdom."
    ],
    [
      "Postmillennialism",
      "Generally anticipates an extended era of gospel influence or righteousness before Christ's return."
    ]
  ];

    // DESERTBIBLE — Supplementary prophetic research

  if (database) {

    function pfSlug(value) {
      return String(value)
        .normalize("NFKD")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    function pfRegister(record) {
      if (!database.get(record.id)) {
        database.register({
          category: "Prophecy & fulfillment",
          ...record
        });
      }
    }

    // Historical timeline

    historicalTimeline.forEach(event => {
      pfRegister({
        id: `PF-TIMELINE-${pfSlug(event[1])}`,
        title: event[1],
        date: event[0],
        description: event[3],
        passages: [event[2]],
        evidenceType: "Prophetic historical context",
        limitations:
          "Historical context alone does not establish supernatural fulfillment.",
        citations: []
      });
    });

    // Supporting ancient documents

    evidenceDocuments.forEach(document => {

      const source = sources[document.source];

      pfRegister({
        id: `PF-EVIDENCE-${pfSlug(document.title)}`,
        title: document.title,
        date: document.date,
        description: document.detail,
        significance: document.detail,
        limitations: document.limit,
        evidenceType: document.type,
        passages: [],
        citations: source
          ? [{
              title: source[0],
              url: source[1]
            }]
          : []
      });

    });

    // Interpretive frameworks

    frameworks.forEach(framework => {
      pfRegister({
        id: `PF-FRAMEWORK-${pfSlug(framework[0])}`,
        title: framework[0],
        description: framework[1],
        evidenceType: "Prophetic interpretive framework",
        limitations:
          "An interpretive framework is not independent evidence that a prophecy has been fulfilled.",
        passages: [],
        citations: []
      });
    });

  }

  // END — Supplementary prophetic research


  const verificationQuestions = [
    "What does the passage actually say in its literary context?",
    "What historical circumstances confronted its original audience?",
    "Can the prophetic text be securely dated before the proposed event?",
    "What Hebrew, Aramaic or Greek textual variants affect interpretation?",
    "Is the declaration predictive, conditional, symbolic or retrospective?",
    "How specific is the proposed correspondence?",
    "Does independent contemporary evidence establish the event?",
    "Does the fulfillment account explicitly quote the prophetic text?",
    "Could the later account intentionally imitate the earlier passage?",
    "Are there unresolved details or competing historical explanations?",
    "Have alternative Jewish and Christian interpretations been examined?",
    "Are historical observations clearly distinguished from theological conclusions?"
  ];

  const books = (
    "Genesis|Exodus|Leviticus|Numbers|Deuteronomy|" +
    "Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|" +
    "2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|" +
    "Esther|Job|Psalms|Proverbs|Ecclesiastes|" +
    "Song of Solomon|Isaiah|Jeremiah|Lamentations|" +
    "Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|" +
    "Micah|Nahum|Habakkuk|Zephaniah|Haggai|" +
    "Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|" +
    "Romans|1 Corinthians|2 Corinthians|Galatians|" +
    "Ephesians|Philippians|Colossians|1 Thessalonians|" +
    "2 Thessalonians|1 Timothy|2 Timothy|Titus|" +
    "Philemon|Hebrews|James|1 Peter|2 Peter|" +
    "1 John|2 John|3 John|Jude|Revelation"
  ).split("|");

  if (workspace === null) return;
  const root = document.createElement("div");

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>
      .dbpf {
        color:var(--text,#f1efe7);
        line-height:1.75;
      }

      .dbpf .pf-panel {
        padding:20px;
        margin:18px 0;
        background:var(--panel2,#20211d);
        border:1px solid var(--line,#34352e);
        border-radius:12px;
      }

      .dbpf .pf-card {
        padding:16px;
        margin:12px 0;
        background:var(--panel,#191a17);
        border:1px solid var(--line,#34352e);
        border-radius:9px;
      }

      .dbpf .pf-grid {
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(180px,1fr));
        gap:12px;
      }

      .dbpf .pf-gold {
        color:var(--gold,#c9aa70);
      }

      .dbpf .pf-muted {
        color:var(--muted,#aaa99e);
        font-size:13px;
      }

      .dbpf .pf-stat {
        color:var(--gold,#c9aa70);
        font-size:28px;
        font-weight:bold;
      }

      .dbpf .pf-note {
        padding:14px;
        margin:12px 0;
        border-left:3px solid var(--gold,#c9aa70);
        background:var(--bg,#10110f);
      }

      .dbpf .pf-actions {
        display:flex;
        flex-wrap:wrap;
        align-items:center;
        gap:8px;
        margin:12px 0;
      }

      .dbpf input:not([type="checkbox"]),
      .dbpf select,
      .dbpf textarea {
        box-sizing:border-box;
        width:100%;
        padding:11px;
        border:1px solid var(--line,#34352e);
        background:var(--bg,#10110f);
        color:var(--text,#f1efe7);
        border-radius:7px;
        font:inherit;
      }

      .dbpf textarea {
        min-height:150px;
        resize:vertical;
      }

      .dbpf label {
        display:block;
        margin:6px 0;
        font-size:13px;
      }

      .dbpf .pf-check {
        display:flex;
        align-items:flex-start;
        gap:10px;
        padding:8px 0;
        font-size:14px;
      }

      .dbpf input[type="checkbox"] {
        width:auto;
        flex-shrink:0;
        margin-top:5px;
        accent-color:var(--gold,#c9aa70);
      }

      .dbpf summary {
        cursor:pointer;
        color:var(--gold,#c9aa70);
        font-weight:600;
      }

      .dbpf details {
        padding:12px 0;
        border-bottom:1px solid var(--line,#34352e);
      }

      .dbpf a {
        color:var(--gold,#c9aa70);
        overflow-wrap:anywhere;
      }

      .dbpf .pf-text {
        padding:15px;
        margin:12px 0;
        background:var(--bg,#10110f);
        border-radius:8px;
        white-space:pre-wrap;
        overflow-wrap:anywhere;
      }

      .dbpf .pf-timeline {
        border-left:2px solid var(--gold,#c9aa70);
        padding:12px 16px;
        margin:12px 0;
      }

      .dbpf button[aria-pressed="true"] {
        border-color:var(--gold,#c9aa70);
        color:var(--gold,#c9aa70);
      }

      .dbpf [hidden] {
        display:none !important;
      }

      @media(max-width:600px) {
        .dbpf .pf-panel,
        .dbpf .pf-card {
          padding:12px;
        }

        .dbpf .pf-grid {
          grid-template-columns:1fr;
        }
      }
    </style>

    <div class="dbpf">

      <div class="eyebrow">
        DESERTBIBLE · PROPHETIC RESEARCH
      </div>

      <h2>Prophecy &amp; Fulfillment</h2>

      <p>
        Investigate prophetic declarations,
        messianic interpretations, historical events,
        textual evidence and anticipated fulfillment.
      </p>

      <section class="pf-panel">

        <div class="pf-grid">

          <div>
            <div class="pf-stat" id="pfTotal"></div>
            Research studies
          </div>

          <div>
            <div class="pf-stat" id="pfTypes"></div>
            Classification types
          </div>

          <div>
            <div class="pf-stat" id="pfSourceTotal"></div>
            Research resources
          </div>

          <div>
            <div class="pf-stat" id="pfDocumentTotal"></div>
            Evidence profiles
          </div>

        </div>

        <div class="pf-note">

          <strong>Research integrity</strong>

          <p>
            Historical confirmation of an event,
            pre-event existence of a text,
            literary correspondence and theological
            fulfillment are distinct claims.
          </p>

          <p>
            DesertBible does not assign mathematical
            probabilities to fulfilled prophecies
            without defensible statistical evidence.
            Interpretive disagreements are identified
            rather than concealed.
          </p>

        </div>

      </section>

      <section class="pf-panel">

        <h3>01 · Prophecy Research Explorer</h3>

        <div class="pf-grid">

          <div>
            <label for="pfSearch">Search studies</label>

            <input id="pfSearch"
              type="search"
              placeholder="Messiah, Cyrus, Daniel, Micah...">
          </div>

          <div>
            <label for="pfCategory">Classification</label>

            <select id="pfCategory">
              <option value="all">
                All classifications
              </option>
            </select>
          </div>

          <div>
            <label for="pfBook">Biblical book</label>

            <select id="pfBook">
              <option value="all">
                All biblical books
              </option>
            </select>
          </div>

          <div>
            <label for="pfSort">Display order</label>

            <select id="pfSort">
              <option value="canonical">
                Biblical source order
              </option>
              <option value="az">
                Alphabetical
              </option>
              <option value="category">
                Classification
              </option>
              <option value="saved">
                Bookmarked studies
              </option>
            </select>
          </div>

        </div>

        <div class="pf-actions">

          <button type="button" id="pfReset">
            Reset filters
          </button>

          <button type="button" id="pfExportAll">
            Export matching studies
          </button>

        </div>

        <p id="pfCount" role="status"
           aria-live="polite"></p>

        <div id="pfResults"></div>

        <div class="pf-actions">

          <button type="button" id="pfPrev">
            Previous
          </button>

          <span id="pfPage"></span>

          <button type="button" id="pfNext">
            Next
          </button>

        </div>

      </section>

      <section class="pf-panel" id="pfProfile" hidden>

        <div class="eyebrow">
          PROPHECY RESEARCH DOSSIER
        </div>

        <h3 id="pfTitle"></h3>

        <div id="pfDetails"></div>

        <h4>Compare Prophecy and Related Passages</h4>

        <div class="pf-grid">

          <div>
            <label for="pfOriginal">
              Original passage
            </label>

            <select id="pfOriginal"></select>
          </div>

          <div>
            <label for="pfRelated">
              Related or fulfillment passage
            </label>

            <select id="pfRelated"></select>
          </div>

          <div>
            <label for="pfTranslation">
              Translation
            </label>

            <select id="pfTranslation">
              <option value="web">
                World English Bible
              </option>
              <option value="kjv">
                King James Version
              </option>
              <option value="asv">
                American Standard Version
              </option>
            </select>
          </div>

        </div>

        <div class="pf-actions">

          <button type="button" id="pfCompare">
            Compare passages
          </button>

        </div>

        <div class="pf-grid">

          <div>
            <h4 id="pfOriginalTitle"></h4>

            <div id="pfOriginalText"
              class="pf-text"
              aria-live="polite"></div>
          </div>

          <div>
            <h4 id="pfRelatedTitle"></h4>

            <div id="pfRelatedText"
              class="pf-text"
              aria-live="polite"></div>
          </div>

        </div>

        <h4>Evidence Verification Checklist</h4>

        <p class="pf-muted">
          Checked items record your research progress.
          They do not represent a probability of
          prophetic fulfillment.
        </p>

        <div id="pfChecklist"></div>

        <p id="pfProgress"></p>

        <h4>Research Assessment</h4>

        <select id="pfAssessment">
          <option value="">
            Not yet assessed
          </option>
          <option value="additional">
            Additional evidence required
          </option>
          <option value="textual">
            Textual relationship established
          </option>
          <option value="historical">
            Historical event corroborated
          </option>
          <option value="theological">
            Theological interpretation
          </option>
          <option value="disputed">
            Competing interpretations unresolved
          </option>
        </select>

        <h4>Personal Research Notes</h4>

        <textarea id="pfNotes"
          aria-label="Prophecy research notes"
          placeholder="Record citations, textual variants, arguments, objections and conclusions."></textarea>

        <div class="pf-actions">

          <button type="button" id="pfSave">
            Save research
          </button>

          <button type="button" id="pfBookmark">
            Bookmark study
          </button>

          <button type="button" id="pfCopy">
            Copy dossier
          </button>

          <button type="button" id="pfDownload">
            Download dossier
          </button>

        </div>

        <p id="pfMessage" role="status"
           aria-live="polite"></p>

      </section>

      <section class="pf-panel">
        <h3>02 · Historical Fulfillment Timeline</h3>

        <p>
          Historical events relevant to selected
          prophetic interpretations.
        </p>

        <div id="pfTimeline"></div>
      </section>

      <section class="pf-panel">

        <h3>03 · Manuscripts and External Evidence</h3>

        <p>
          Investigate the surviving evidence,
          its historical significance and limitations.
        </p>

        <div id="pfEvidence"></div>

      </section>

      <section class="pf-panel">

        <h3>04 · Interpretive Frameworks</h3>

        <div id="pfFrameworks"></div>

      </section>

      <section class="pf-panel">

        <h3>05 · Research Sources and Bibliography</h3>

        <label for="pfSourceSearch">
          Search research resources
        </label>

        <input id="pfSourceSearch"
          type="search"
          placeholder="Isaiah, manuscripts, Yale...">

        <div id="pfLibrary"></div>

      </section>

      <section class="pf-panel">

        <h3>06 · Christian Scholars and Apologists</h3>

        <p>
          Explore contemporary Christian arguments,
          manuscript discussions and theological
          perspectives. Individual prophetic claims
          require a specific publication or recording
          before attribution.
        </p>

        <div id="pfScholars"></div>

      </section>

      <section class="pf-panel">

        <h3>07 · Saved Prophecy Studies</h3>

        <div id="pfSaved"></div>

      </section>

      <button type="button" id="pfClose">
        Return to research categories
      </button>

    </div>
  `;

  const $ = id => root.querySelector("#" + id);

  function make(tag,text,parent) {
    const element = document.createElement(tag);

    if (text !== undefined) {
      element.textContent = text;
    }

    if (parent) parent.appendChild(element);

    return element;
  }

  function link(parent,title,url) {
    const element = make("a",title,parent);

    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";

    return element;
  }

  function button(parent,title,callback) {
    const element = make("button",title,parent);

    element.type = "button";
    element.addEventListener("click",callback);

    return element;
  }

  function option(parent,value,title) {
    const element = make("option",title,parent);

    element.value = value;

    return element;
  }

  function section(parent,title,description) {
    make("h4",title,parent);
    make("p",description,parent);
  }

  function readStorage(key,fallback) {
    try {
      const value = localStorage.getItem(key);

      return value ? JSON.parse(value) : fallback;

    } catch {
      return fallback;
    }
  }

  function writeStorage(key,value) {
    try {
      localStorage.setItem(key,JSON.stringify(value));

      return true;

    } catch {
      return false;
    }
  }

  const storageKey = "DesertBible.prophecy.research.v1";
  const bookmarkKey = "DesertBible.prophecy.bookmarks.v1";

  let research = readStorage(storageKey,{});
  let saved = readStorage(bookmarkKey,[]);

  if (!research ||
      typeof research !== "object" ||
      Array.isArray(research)) {
    research = {};
  }

  if (!Array.isArray(saved)) saved = [];

  let active = null;
  let page = 0;
  let requestNumber = 0;

  const pageSize = 8;
  const cache = new Map();

  $("pfTotal").textContent = records.length;

  $("pfTypes").textContent =
    Object.keys(classifications).length;

  $("pfSourceTotal").textContent =
    Object.keys(sources).length;

  $("pfDocumentTotal").textContent =
    evidenceDocuments.length;

  Object.entries(classifications)
    .forEach(([id,title]) => {
      option($("pfCategory"),id,title);
    });

  books.forEach(book => {
    option($("pfBook"),book,book);
  });

  function referenceBook(reference) {
    const match = reference.match(
      /^(.+?)\s+\d+(?::|$)/
    );

    return match ? match[1] : "";
  }

  function filteredRecords() {

    const query = $("pfSearch").value
      .toLowerCase().trim();

    const category = $("pfCategory").value;
    const book = $("pfBook").value;
    const sort = $("pfSort").value;

    const results = records.filter(record => {

      if (category !== "all" &&
          record.category !== category) {
        return false;
      }

      if (sort === "saved" &&
          !saved.includes(record.id)) {
        return false;
      }

      if (book !== "all") {

        const refs = [
          record.prophecy,
          ...record.related
        ];

        if (!refs.some(ref =>
          referenceBook(ref) === book
        )) return false;
      }

      const text = [
        record.id,
        record.title,
        classifications[record.category],
        record.prophecy,
        ...record.related,
        record.context,
        record.fulfillment,
        record.evidence,
        record.alternatives,
        record.limits
      ].join(" ").toLowerCase();

      return query.split(/\s+/)
        .every(word => text.includes(word));

    });

    if (sort === "az") {

      results.sort((a,b) =>
        a.title.localeCompare(b.title)
      );

    } else if (sort === "category") {

      results.sort((a,b) =>
        classifications[a.category]
          .localeCompare(classifications[b.category])
      );

    } else {

      results.sort((a,b) => {

        const difference =
          books.indexOf(referenceBook(a.prophecy)) -
          books.indexOf(referenceBook(b.prophecy));

        if (difference) return difference;

        const chapterA = Number(
          (a.prophecy.match(/\s(\d+)(?::|$)/) || [0,0])[1]
        );

        const chapterB = Number(
          (b.prophecy.match(/\s(\d+)(?::|$)/) || [0,0])[1]
        );

        return chapterA - chapterB ||
          a.id.localeCompare(b.id);
      });
    }

    return results;
  }

  function renderResults() {

    const results = filteredRecords();

    const pages = Math.max(
      1,
      Math.ceil(results.length/pageSize)
    );

    page = Math.max(0,Math.min(page,pages-1));

    $("pfResults").replaceChildren();

    $("pfCount").textContent =
      results.length + " matching research studies.";

    $("pfPage").textContent =
      "Page " + (page+1) + " of " + pages;

    $("pfPrev").disabled = page === 0;
    $("pfNext").disabled = page >= pages-1;

    if (!results.length) {

      make(
        "p",
        "No indexed prophecy study matches this selection. This does not establish the absence of prophetic material in the selected book.",
        $("pfResults")
      );

      return;
    }

    results.slice(
      page*pageSize,
      (page+1)*pageSize
    ).forEach(record => {

      const card = make(
        "article",
        undefined,
        $("pfResults")
      );

      card.className = "pf-card";

      make(
        "p",
        record.id + " · " +
        classifications[record.category],
        card
      ).className = "pf-gold";

      make("h3",record.title,card);

      make("p",record.prophecy,card)
        .className = "pf-gold";

      make("p",record.fulfillment,card);

      const actions = make("div",undefined,card);

      actions.className = "pf-actions";

      button(actions,"Open research dossier",() => {
        openRecord(record);
      });

      if (saved.includes(record.id)) {

        make("span","Bookmarked",actions)
          .className = "pf-gold";
      }

    });
  }

  function sourceEntry(parent,id) {

    const source = sources[id];

    if (!source) return;

    const item = make("details",undefined,parent);

    make("summary",source[0],item);

    make("p",source[2],item)
      .className = "pf-muted";

    link(item,"Open research resource",source[1]);
  }

  function persistResearch() {

    if (!active) return true;

    const checks = Array.from(
      $("pfChecklist")
        .querySelectorAll('input[type="checkbox"]')
    ).map(input => input.checked);

    research[active.id] = {
      notes:$("pfNotes").value,
      assessment:$("pfAssessment").value,
      checks
    };

    $("pfProgress").textContent =
      checks.filter(Boolean).length + " of " +
      verificationQuestions.length +
      " research questions reviewed.";

    return writeStorage(storageKey,research);
  }

  function renderChecklist(record) {

    $("pfChecklist").replaceChildren();

    const previous = research[record.id] || {};

    verificationQuestions.forEach((question,index) => {

      const label = make(
        "label",
        undefined,
        $("pfChecklist")
      );

      label.className = "pf-check";

      const input = make("input",undefined,label);

      input.type = "checkbox";

      input.checked = Boolean(
        Array.isArray(previous.checks) &&
        previous.checks[index]
      );

      make("span",question,label);

      input.addEventListener(
        "change",
        persistResearch
      );

    });
  }

  function openRecord(record) {

    persistResearch();

    active = record;

    $("pfProfile").hidden = false;

    $("pfTitle").textContent =
      record.id + " — " + record.title;

    const details = $("pfDetails");

    details.replaceChildren();

    make(
      "p",
      classifications[record.category],
      details
    ).className = "pf-gold";

    section(
      details,
      "Prophetic or source passage",
      record.prophecy
    );

    section(
      details,
      "Original historical and literary context",
      record.context
    );

    section(
      details,
      "Fulfillment claim or later application",
      record.fulfillment
    );

    section(
      details,
      "Historical and textual evidence",
      record.evidence
    );

    section(
      details,
      "Alternative interpretations",
      record.alternatives
    );

    const caution = make("div",undefined,details);

    caution.className = "pf-note";

    section(
      caution,
      "Evidence limitations",
      record.limits
    );

    make(
      "h4",
      "Related biblical passages",
      details
    );

    record.related.forEach(reference => {

      const p = make("p",undefined,details);

      make("span",reference + " · ",p);

      link(
        p,
        "Read passage",
        "https://bible-api.com/" +
        encodeURIComponent(reference) +
        "?translation=web"
      );
    });

    make(
      "h4",
      "Bibliography and research gateways",
      details
    );

    record.sourceIds.forEach(id => {
      sourceEntry(details,id);
    });

    $("pfOriginal").replaceChildren();
    $("pfRelated").replaceChildren();

    option(
      $("pfOriginal"),
      record.prophecy,
      record.prophecy
    );

    record.related.forEach(reference => {

      option(
        $("pfRelated"),
        reference,
        reference
      );
    });

    const previous = research[record.id] || {};

    $("pfNotes").value = previous.notes || "";

    $("pfAssessment").value =
      previous.assessment || "";

    $("pfMessage").textContent = "";

    renderChecklist(record);

    persistResearch();

    updateBookmarkButton();

    comparePassages();

    $("pfProfile").scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }

  async function fetchPassage(reference,translation) {

    const url = "https://bible-api.com/" +
      encodeURIComponent(reference) +
      "?translation=" + translation;

    if (cache.has(url)) {
      return cache.get(url);
    }

    const response = await fetch(url);

    if (!response.ok) {

      throw new Error(
        "Scripture API HTTP " + response.status
      );
    }

    const data = await response.json();

    if (!Array.isArray(data.verses) ||
        !data.verses.length) {

      throw new Error("Passage not returned");
    }

    const result = {data,url};

    cache.set(url,result);

    return result;
  }

  async function showPassage(
    reference,
    translation,
    titleId,
    textId,
    request
  ) {

    const title = $(titleId);
    const target = $(textId);

    title.textContent = reference;

    target.textContent = "Retrieving passage...";

    try {

      const result = await fetchPassage(
        reference,
        translation
      );

      if (request !== requestNumber ||
          !root.isConnected) return;

      target.replaceChildren();

      make(
        "p",
        result.data.translation_name ||
        translation.toUpperCase(),
        target
      ).className = "pf-gold";

      result.data.verses.forEach(verse => {

        const line = make("p",undefined,target);

        make(
          "strong",
          verse.chapter + ":" +
          verse.verse + " ",
          line
        ).className = "pf-gold";

        line.appendChild(
          document.createTextNode(
            String(verse.text || "").trim()
          )
        );
      });

      link(
        target,
        "Verify Scripture text",
        result.url
      );

    } catch {

      if (request !== requestNumber ||
          !root.isConnected) return;

      target.replaceChildren();

      make(
        "p",
        "Scripture preview is currently unavailable. The research dossier remains accessible.",
        target
      );

      link(
        target,
        "Investigate the passage in STEP Bible",
        sources.step[1]
      );
    }
  }

  async function comparePassages() {

    if (!active) return;

    const request = ++requestNumber;

    const translation =
      $("pfTranslation").value;

    await Promise.all([

      showPassage(
        $("pfOriginal").value,
        translation,
        "pfOriginalTitle",
        "pfOriginalText",
        request
      ),

      showPassage(
        $("pfRelated").value,
        translation,
        "pfRelatedTitle",
        "pfRelatedText",
        request
      )

    ]);
  }

  function updateBookmarkButton() {

    if (!active) return;

    const exists = saved.includes(active.id);

    $("pfBookmark").textContent = exists ?
      "Remove bookmark" :
      "Bookmark study";

    $("pfBookmark").setAttribute(
      "aria-pressed",
      String(exists)
    );
  }

  function toggleBookmark() {

    if (!active) return;

    if (saved.includes(active.id)) {

      saved = saved.filter(
        id => id !== active.id
      );

    } else {

      saved.push(active.id);
    }

    const stored = writeStorage(
      bookmarkKey,
      saved
    );

    $("pfMessage").textContent = stored ?
      "Bookmarks updated." :
      "Bookmarks updated for this session only.";

    updateBookmarkButton();

    renderSaved();

    renderResults();
  }

  function renderSaved() {

    $("pfSaved").replaceChildren();

    const matches = records.filter(record =>
      saved.includes(record.id)
    );

    if (!matches.length) {

      make(
        "p",
        "No prophecy studies bookmarked in this browser.",
        $("pfSaved")
      );

      return;
    }

    matches.forEach(record => {

      const row = make(
        "div",
        undefined,
        $("pfSaved")
      );

      row.className = "pf-actions";

      button(row,record.title,() => {
        openRecord(record);
      });

      button(row,"Remove",() => {

        saved = saved.filter(
          id => id !== record.id
        );

        writeStorage(bookmarkKey,saved);

        updateBookmarkButton();

        renderSaved();

        renderResults();
      });

    });
  }

  function renderTimeline() {

    historicalTimeline.forEach(([
      date,title,reference,description
    ]) => {

      const item = make(
        "article",
        undefined,
        $("pfTimeline")
      );

      item.className = "pf-timeline";

      make("p",date,item)
        .className = "pf-gold";

      make("h4",title,item);

      make("p",reference,item)
        .className = "pf-muted";

      make("p",description,item);

    });
  }

  function renderEvidence() {

    evidenceDocuments.forEach(document => {

      const item = make(
        "details",
        undefined,
        $("pfEvidence")
      );

      make("summary",document.title,item);

      make("p",document.date,item)
        .className = "pf-gold";

      make("p",document.type,item);

      section(
        item,
        "Historical significance",
        document.detail
      );

      section(
        item,
        "Research limitations",
        document.limit
      );

      sourceEntry(item,document.source);

    });
  }

  function renderFrameworks() {

    frameworks.forEach(([title,description]) => {

      const item = make(
        "details",
        undefined,
        $("pfFrameworks")
      );

      make("summary",title,item);

      make("p",description,item);
    });
  }

  function renderLibrary() {

    $("pfLibrary").replaceChildren();

    const query = $("pfSourceSearch").value
      .toLowerCase().trim();

    const matches = Object.entries(sources)
      .filter(([id,source]) => {

        const text = source.join(" ")
          .toLowerCase();

        return query.split(/\s+/)
          .every(word => text.includes(word));

      });

    if (!matches.length) {

      make(
        "p",
        "No matching research resources.",
        $("pfLibrary")
      );

      return;
    }

    matches.forEach(([id]) => {

      sourceEntry($("pfLibrary"),id);
    });
  }

  const scholars = [
    [
      "William Lane Craig",
      "Philosophy of religion, historical apologetics and arguments concerning Jesus' resurrection.",
      "Investigate his published arguments alongside historical scholarship and competing explanations.",
      "craig"
    ],
    [
      "Cliffe Knechtle",
      "Public Christian apologetics and discussions concerning biblical reliability and the identity of Jesus.",
      "Identify specific recorded statements and timestamps before using them as evidence for prophetic claims.",
      "knechtle"
    ],
    [
      "Stuart Knechtle",
      "Public Christian apologetics and theological discussions.",
      "Distinguish his individual statements from those of other speakers in shared ministry recordings.",
      "knechtle"
    ],
    [
      "Wesley Huff",
      "Biblical manuscript transmission, ancient texts and Christian apologetics.",
      "Compare manuscript claims with manuscript images, catalogue entries and relevant critical editions.",
      "huff"
    ],
    [
      "John Lennox",
      "Christian philosophy, science and theological interpretation.",
      "Examine the distinction between scientific observations, philosophical arguments and theological claims.",
      "lennox"
    ]
  ];

  function renderScholars() {

    scholars.forEach(([
      name,scope,method,source
    ]) => {

      const item = make(
        "details",
        undefined,
        $("pfScholars")
      );

      make("summary",name,item);

      section(item,"Research relevance",scope);

      section(item,"Verification standard",method);

      link(
        item,
        "Official resource",
        sources[source][1]
      );

    });
  }

  function recordReport(record) {

    const personal = research[record.id] || {};

    const checks = Array.isArray(personal.checks) ?
      personal.checks : [];

    return [

      "DESERTBIBLE — PROPHECY & FULFILLMENT",

      "",

      "Research ID: " + record.id,

      "Title: " + record.title,

      "Classification: " +
        classifications[record.category],

      "Export date: " + new Date().toISOString(),

      "",

      "SOURCE PASSAGE",

      record.prophecy,

      "",

      "RELATED PASSAGES",

      ...record.related,

      "",

      "ORIGINAL CONTEXT",

      record.context,

      "",

      "FULFILLMENT CLAIM OR APPLICATION",

      record.fulfillment,

      "",

      "HISTORICAL AND TEXTUAL EVIDENCE",

      record.evidence,

      "",

      "ALTERNATIVE INTERPRETATIONS",

      record.alternatives,

      "",

      "LIMITATIONS",

      record.limits,

      "",

      "BIBLIOGRAPHY AND RESEARCH GATEWAYS",

      ...record.sourceIds.map(id => {

        const source = sources[id];

        return source[0] + "\n" +
          source[2] + "\n" +
          source[1] + "\n";
      }),

      "PERSONAL RESEARCH CHECKLIST",

      ...verificationQuestions.map(
        (question,index) =>
          (checks[index] ? "[x] " : "[ ] ") +
          question
      ),

      "",

      "PERSONAL ASSESSMENT",

      personal.assessment || "Not yet assessed",

      "",

      "PERSONAL RESEARCH NOTES",

      personal.notes || "",

      "",

      "RESEARCH INTEGRITY",

      "Historical corroboration and theological fulfillment are distinct claims.",

      "The dossier contains editorial summaries rather than individually attributed scholarly quotations.",

      "Research collection links require further investigation of individual records."

    ].join("\n");
  }

  function downloadText(text,filename) {

    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = filename;

    document.body.appendChild(anchor);

    anchor.click();

    anchor.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    },1000);
  }

  function resetFilters() {

    $("pfSearch").value = "";

    $("pfCategory").value = "all";

    $("pfBook").value = "all";

    $("pfSort").value = "canonical";

    page = 0;

    renderResults();
  }

  $("pfSearch").addEventListener("input",() => {

    page = 0;

    renderResults();
  });

  ["pfCategory","pfBook","pfSort"]
    .forEach(id => {

      $(id).addEventListener("change",() => {

        page = 0;

        renderResults();
      });

    });

  $("pfPrev").addEventListener("click",() => {

    page--;

    renderResults();
  });

  $("pfNext").addEventListener("click",() => {

    page++;

    renderResults();
  });

  $("pfReset").addEventListener(
    "click",
    resetFilters
  );

  $("pfCompare").addEventListener(
    "click",
    comparePassages
  );

  ["pfOriginal","pfRelated","pfTranslation"]
    .forEach(id => {

      $(id).addEventListener(
        "change",
        comparePassages
      );

    });

  $("pfNotes").addEventListener(
    "input",
    persistResearch
  );

  $("pfAssessment").addEventListener(
    "change",
    persistResearch
  );

  $("pfSave").addEventListener("click",() => {

    const stored = persistResearch();

    $("pfMessage").textContent = stored ?
      "Research saved in this browser." :
      "Research retained for this session only.";

  });

  $("pfBookmark").addEventListener(
    "click",
    toggleBookmark
  );

  $("pfCopy").addEventListener("click",async () => {

    if (!active) return;

    persistResearch();

    try {

      await navigator.clipboard.writeText(
        recordReport(active)
      );

      $("pfMessage").textContent =
        "Research dossier copied.";

    } catch {

      $("pfMessage").textContent =
        "Clipboard unavailable. Use Download dossier.";
    }
  });

  $("pfDownload").addEventListener("click",() => {

    if (!active) return;

    persistResearch();

    downloadText(
      recordReport(active),
      "DesertBible-Prophecy-" +
      active.id + ".txt"
    );

    $("pfMessage").textContent =
      "Research dossier prepared.";
  });

  $("pfExportAll").addEventListener("click",() => {

    persistResearch();

    const results = filteredRecords();

    if (!results.length) {

      $("pfCount").textContent =
        "No matching studies to export.";

      return;
    }

    downloadText(

      results.map(recordReport).join(
        "\n\n========================================\n\n"
      ),

      "DesertBible-Prophecy-Research.txt"
    );

  });

  $("pfSourceSearch").addEventListener(
    "input",
    renderLibrary
  );

  $("pfClose").addEventListener("click",() => {

    persistResearch();

    requestNumber++;

    workspace.remove();
  });

  renderResults();

  renderTimeline();

  renderEvidence();

  renderFrameworks();

  renderLibrary();

  renderScholars();

  renderSaved();

  workspace.scrollIntoView({
    behavior:"smooth",
    block:"start"
  });

}

function openVisualExploration(workspace) {
  "use strict";

  const sources = {
    british: {
      name: "British Museum",
      url: "https://www.britishmuseum.org/collection"
    },
    israel: {
      name: "Israel Museum",
      url: "https://www.imj.org.il/en"
    },
    louvre: {
      name: "Louvre Collections",
      url: "https://collections.louvre.fr/"
    },
    dss: {
      name: "Leon Levy Dead Sea Scrolls Digital Library",
      url: "https://www.deadseascrolls.org.il/"
    },
    scrolls: {
      name: "Israel Museum Digital Dead Sea Scrolls",
      url: "https://dss.collections.imj.org.il/"
    },
    sinaiticus: {
      name: "Codex Sinaiticus Project",
      url: "https://www.codexsinaiticus.org/"
    },
    vatican: {
      name: "Vatican Apostolic Library",
      url: "https://digi.vatlib.it/"
    },
    csntm: {
      name: "Center for the Study of New Testament Manuscripts",
      url: "https://www.csntm.org/"
    },
    ntvmr: {
      name: "New Testament Virtual Manuscript Room",
      url: "https://ntvmr.uni-muenster.de/"
    },
    pleiades: {
      name: "Pleiades Ancient World Gazetteer",
      url: "https://pleiades.stoa.org/"
    },
    unesco: {
      name: "UNESCO World Heritage Centre",
      url: "https://whc.unesco.org/en/list/"
    },
    oracc: {
      name: "Open Richly Annotated Cuneiform Corpus",
      url: "https://oracc.museum.upenn.edu/"
    },
    met: {
      name: "Metropolitan Museum of Art",
      url: "https://www.metmuseum.org/art/collection"
    },
    isac: {
      name: "Institute for the Study of Ancient Cultures",
      url: "https://isac.uchicago.edu/"
    },
    yale: {
      name: "Yale University Library — Early Manuscripts",
      url: "https://guides.library.yale.edu/history_bible/early-manuscripts"
    },
    bas: {
      name: "Biblical Archaeology Society — Virtual Museum Tours",
      url: "https://www.biblicalarchaeology.org/exhibits-events/virtual-museum-tours/"
    },
    chester: {
      name: "Chester Beatty",
      url: "https://www.cbl.ie/"
    },
    cdli: {
      name: "Cuneiform Digital Library Initiative",
      url: "https://cdli.earth/"
    }
  };

  const types = [
    "Ancient cities",
    "Artifacts",
    "Inscriptions",
    "Manuscripts",
    "Architecture",
    "Daily life",
    "Geography",
    "Reconstructions"
  ];

  const records = [];

  function add(
    id, title, type, date, region, scripture,
    description, significance, limitation,
    source, lat = null, lon = null, direct = ""
  ) {
    records.push({
      id, title, type, date, region, scripture,
      description, significance, limitation,
      source, lat, lon, direct
    });
  }

  // ANCIENT CITIES

  add(
    "VE001", "Jerusalem", "Ancient cities",
    "Bronze Age to present", "Judah / Judea",
    "2 Samuel 5; 1 Kings 6; Matthew 21; Acts 2",
    "A major ancient city with remains from numerous historical periods.",
    "Central to the biblical monarchy, temple worship, the ministry of Jesus and early Christianity.",
    "Archaeological remains belong to different periods. Modern Jerusalem cannot be treated as an unchanged ancient city.",
    "pleiades", 31.778, 35.235
  );

  add(
    "VE002", "Samaria", "Ancient cities",
    "Iron Age onward", "Northern Kingdom of Israel",
    "1 Kings 16:24; 2 Kings 17; Micah 1:6",
    "The ancient royal capital established under Omri, located at modern Sebastia.",
    "Material remains illuminate the political and economic history of the northern kingdom.",
    "Later Roman remains must be distinguished from the Iron Age capital.",
    "pleiades", 32.276, 35.190
  );

  add(
    "VE003", "Lachish", "Ancient cities",
    "Bronze and Iron Ages", "Judah",
    "Joshua 10; 2 Kings 18:14; Micah 1:13",
    "A fortified settlement identified with Tell ed-Duweir.",
    "Excavations and Assyrian reliefs provide complementary evidence for the importance of Lachish and the 701 BCE campaign.",
    "Individual destruction layers require independent dating and interpretation.",
    "bas", 31.565, 34.848
  );

  add(
    "VE004", "Jericho", "Ancient cities",
    "Neolithic period onward", "Jordan Valley",
    "Joshua 2–6; Luke 19:1–10",
    "Tell es-Sultan preserves successive settlement phases and ancient fortifications.",
    "Important for understanding the long settlement history of the Jordan Valley.",
    "The chronology and relationship between excavated destruction levels and Joshua remain disputed.",
    "unesco", 31.871, 35.444,
    "https://whc.unesco.org/en/list/1687/"
  );

  add(
    "VE005", "Megiddo", "Ancient cities",
    "Bronze and Iron Ages", "Northern Levant",
    "Judges 5:19; 1 Kings 9:15; 2 Kings 23:29",
    "A strategic ancient settlement overlooking the Jezreel Valley.",
    "Provides evidence of urban development, fortifications and regional trade.",
    "The attribution of particular architectural phases to biblical kings remains debated.",
    "unesco", 32.585, 35.183,
    "https://whc.unesco.org/en/list/1108/"
  );

  add(
    "VE006", "Hazor", "Ancient cities",
    "Bronze and Iron Ages", "Upper Galilee",
    "Joshua 11; Judges 4; 1 Kings 9:15",
    "A major Canaanite urban center and later Iron Age settlement.",
    "Its buildings, inscriptions and destruction layers illuminate northern Israel's history.",
    "Archaeological destruction does not independently identify the responsible individuals.",
    "unesco", 33.018, 35.568,
    "https://whc.unesco.org/en/list/1108/"
  );

  add(
    "VE007", "Tel Dan", "Ancient cities",
    "Bronze and Iron Ages", "Upper Jordan Valley",
    "Judges 18; 1 Kings 12:29",
    "An archaeological site containing fortifications, settlement remains and a cultic precinct.",
    "Relevant to northern Israelite religious and political history.",
    "The precise relationship of individual structures to Jeroboam requires interpretation.",
    "pleiades", 33.249, 35.652
  );

  add(
    "VE008", "Beersheba", "Ancient cities",
    "Iron Age remains", "Negev",
    "Genesis 21:31; Genesis 26:33; Amos 5:5",
    "Tel Beersheba preserves a planned ancient settlement.",
    "Its streets, storage buildings and water installations illustrate urban organization.",
    "Iron Age remains do not directly establish the historicity of patriarchal narratives.",
    "unesco", 31.245, 34.841,
    "https://whc.unesco.org/en/list/1108/"
  );

  add(
    "VE009", "Nineveh", "Ancient cities",
    "Especially Neo-Assyrian period", "Mesopotamia",
    "Jonah 1–4; Nahum 1–3; Zephaniah 2:13",
    "An Assyrian imperial capital near modern Mosul.",
    "Palace reliefs and cuneiform archives illuminate Assyrian administration and ideology.",
    "Imperial records express royal perspectives rather than neutral historical reporting.",
    "british", 36.359, 43.154
  );

  add(
    "VE010", "Babylon", "Ancient cities",
    "Especially first millennium BCE", "Babylonia",
    "2 Kings 24–25; Daniel 1–5; Jeremiah 50–51",
    "A major Mesopotamian city with monumental religious and royal architecture.",
    "Relevant to the Babylonian exile and ancient imperial culture.",
    "Babylon in Revelation should not automatically be identified with the archaeological city.",
    "unesco", 32.543, 44.421,
    "https://whc.unesco.org/en/list/278/"
  );

  add(
    "VE011", "Ur", "Ancient cities",
    "Third and second millennia BCE", "Southern Mesopotamia",
    "Genesis 11:28–31",
    "An ancient Mesopotamian city known for its ziggurat and royal cemetery.",
    "Provides background for ancient Mesopotamian urban and religious life.",
    "The identification of Abraham's Ur with this particular city is traditional and debated.",
    "british", 30.963, 46.103
  );

  add(
    "VE012", "Susa", "Ancient cities",
    "Ancient Elam and Persian period", "Iran",
    "Esther 1:2; Nehemiah 1:1; Daniel 8:2",
    "A major ancient administrative and royal center.",
    "Its palace remains illuminate Achaemenid imperial culture.",
    "Persian palace archaeology does not independently verify every event in Esther.",
    "unesco", 32.190, 48.257,
    "https://whc.unesco.org/en/list/1455/"
  );

  add(
    "VE013", "Ephesus", "Ancient cities",
    "Hellenistic and Roman periods", "Asia Minor",
    "Acts 19; Ephesians; Revelation 2:1–7",
    "A major ancient city containing theaters, streets and monumental public buildings.",
    "Provides regional context for early Christian communities and Paul's ministry.",
    "Some prominent surviving structures postdate Paul's lifetime.",
    "unesco", 37.941, 27.342,
    "https://whc.unesco.org/en/list/1018/"
  );

  add(
    "VE014", "Corinth", "Ancient cities",
    "Greek and Roman periods", "Greece",
    "Acts 18; 1 Corinthians; 2 Corinthians",
    "An ancient city rebuilt as a Roman colony in 44 BCE.",
    "Its civic and commercial environment illuminates the Corinthian letters.",
    "Greek and Roman settlement phases must be distinguished.",
    "pleiades", 37.906, 22.879
  );

  add(
    "VE015", "Athens", "Ancient cities",
    "Classical to Roman periods", "Greece",
    "Acts 17:15–34",
    "An ancient intellectual, civic and religious center.",
    "Provides background for Paul's engagement with Greek religious and philosophical traditions.",
    "The surviving monuments represent different historical periods.",
    "unesco", 37.972, 23.726,
    "https://whc.unesco.org/en/list/404/"
  );

  add(
    "VE016", "Rome", "Ancient cities",
    "Roman Republic and Empire", "Italy",
    "Acts 28; Romans; Philippians 4:22",
    "The political center of the Roman Empire.",
    "Illuminates the imperial setting of early Christianity.",
    "Individual monuments cannot all be assigned to the first-century Christian community.",
    "pleiades", 41.892, 12.486
  );

  add(
    "VE017", "Caesarea Maritima", "Ancient cities",
    "Herodian and Roman periods", "Mediterranean coast",
    "Acts 10; Acts 23–26",
    "A harbor city developed under Herod the Great.",
    "Its theater, harbor and inscriptions illuminate Roman administration in Judea.",
    "Present remains include Roman, Byzantine and later construction.",
    "pleiades", 32.501, 34.892
  );

  add(
    "VE018", "Capernaum", "Ancient cities",
    "Roman and Byzantine periods", "Galilee",
    "Matthew 4:13; Mark 1:21; John 6:59",
    "An ancient lakeside settlement associated with Jesus' ministry.",
    "Settlement remains illuminate village life around the Sea of Galilee.",
    "The visible monumental synagogue is generally dated later than Jesus' lifetime.",
    "pleiades", 32.881, 35.575
  );

  add(
    "VE019", "Qumran", "Ancient cities",
    "Second Temple period", "Dead Sea region",
    "Background to Second Temple Judaism",
    "An archaeological settlement near caves containing ancient Jewish manuscripts.",
    "Provides context for the religious and literary world of the late Second Temple period.",
    "The settlement's precise function and relationship to the scrolls remain debated.",
    "dss", 31.741, 35.459
  );

  add(
    "VE020", "Masada", "Ancient cities",
    "Herodian and Roman periods", "Judean Desert",
    "Background to first-century Judea",
    "A fortified desert site containing Herodian palace complexes.",
    "Important for studying Herodian architecture and the First Jewish Revolt.",
    "Masada is not directly named in the canonical Bible.",
    "unesco", 31.315, 35.353,
    "https://whc.unesco.org/en/list/1040/"
  );

  // INSCRIPTIONS AND ARTIFACTS

  add(
    "VE021", "Tel Dan Stele", "Inscriptions",
    "Ninth century BCE", "Ancient Israel / Aram",
    "2 Samuel 7; 1 Kings 12; 2 Kings 8–9",
    "Fragments of an Aramaic royal victory inscription.",
    "The widely accepted reading 'House of David' provides evidence for a Davidic dynastic designation.",
    "The fragments do not verify the complete biblical biography of David.",
    "israel"
  );

  add(
    "VE022", "Mesha Stele", "Inscriptions",
    "Ninth century BCE", "Moab",
    "2 Kings 3",
    "A Moabite royal inscription describing Mesha's achievements.",
    "Provides an independent Moabite perspective on conflict involving Israel.",
    "Its royal and religious rhetoric must be considered when comparing it with Kings.",
    "louvre"
  );

  add(
    "VE023", "Merneptah Stele", "Inscriptions",
    "Approximately 1208 BCE", "Egypt / Canaan",
    "Background to early Israel",
    "An Egyptian victory inscription containing an early reference to Israel.",
    "Documents a group designated Israel in late Bronze Age Canaan.",
    "It does not identify the origins of Israel or establish the Exodus chronology.",
    "bas"
  );

  add(
    "VE024", "Black Obelisk", "Artifacts",
    "Approximately 825 BCE", "Assyria",
    "2 Kings 9–10",
    "A monument of Shalmaneser III depicting tribute from several rulers.",
    "An inscription identifies tribute associated with Jehu of the House of Omri.",
    "The depicted individual may be Jehu or his representative.",
    "british"
  );

  add(
    "VE025", "Taylor Prism", "Inscriptions",
    "Approximately 691 BCE", "Assyria",
    "2 Kings 18–19; Isaiah 36–37",
    "A clay prism recording campaigns of Sennacherib.",
    "Provides Assyrian evidence of the 701 BCE campaign and pressure on Hezekiah.",
    "It does not claim that Sennacherib captured Jerusalem and does not establish supernatural explanations.",
    "oracc", null, null,
    "https://oracc.museum.upenn.edu/rinap/"
  );

  add(
    "VE026", "Lachish Reliefs", "Artifacts",
    "Early seventh century BCE", "Assyria / Judah",
    "2 Kings 18; Micah 1:13",
    "Carved palace panels depicting the Assyrian conquest of Lachish.",
    "Visual evidence of Assyrian military activity and the representation of conquered communities.",
    "The reliefs were commissioned by the victorious empire and express royal propaganda.",
    "british", null, null,
    "https://www.britishmuseum.org/collection/object/W_1856-0909-14_7"
  );

  add(
    "VE027", "Siloam Inscription", "Inscriptions",
    "Late eighth century BCE, conventional dating", "Jerusalem",
    "2 Kings 20:20; 2 Chronicles 32:30",
    "A Hebrew inscription describing the meeting of tunnel excavation teams.",
    "Important evidence for ancient engineering and Hebrew epigraphy.",
    "The inscription itself does not name Hezekiah.",
    "bas"
  );

  add(
    "VE028", "Ketef Hinnom Silver Amulets", "Inscriptions",
    "Late seventh or early sixth century BCE", "Jerusalem",
    "Numbers 6:24–26",
    "Small rolled silver amulets preserving Hebrew blessing formulas.",
    "Contain language closely parallel to the priestly blessing.",
    "The inscriptions do not establish when the complete Pentateuch reached its final form.",
    "israel"
  );

  add(
    "VE029", "Lachish Letters", "Inscriptions",
    "Early sixth century BCE", "Judah",
    "Jeremiah 34:7; 2 Kings 24–25",
    "Hebrew letters written on pottery fragments.",
    "Illuminate administration and communication during Judah's final years.",
    "Proposed connections with particular biblical individuals require caution.",
    "bas"
  );

  add(
    "VE030", "Babylonian Chronicle", "Inscriptions",
    "Early sixth century BCE events", "Babylonia",
    "2 Kings 24:8–17",
    "A cuneiform chronicle recording events including Nebuchadnezzar's campaign against Jerusalem.",
    "Provides independent chronological evidence for the 597 BCE capture of Jerusalem.",
    "The surviving chronicle does not cover every event of the later destruction.",
    "british"
  );

  add(
    "VE031", "Cyrus Cylinder", "Inscriptions",
    "539 BCE or shortly afterward", "Persian Empire",
    "Ezra 1:1–4; Isaiah 45:1",
    "A Babylonian foundation inscription issued in the name of Cyrus.",
    "Illustrates Persian royal restoration rhetoric and policies.",
    "The inscription does not explicitly mention Jerusalem or the Judean exiles.",
    "british"
  );

  add(
    "VE032", "Pilate Inscription", "Inscriptions",
    "26–36 CE", "Caesarea Maritima",
    "Matthew 27; Mark 15; Luke 23; John 18–19",
    "A damaged Latin inscription naming Pontius Pilate.",
    "Supports the historical existence and prefectural office of Pilate.",
    "It contains no account of Jesus' trial or crucifixion.",
    "israel"
  );

  add(
    "VE033", "Gallio Inscription", "Inscriptions",
    "Mid-first century CE", "Delphi, Greece",
    "Acts 18:12–17",
    "Fragments of an imperial letter referring to Gallio as proconsul.",
    "Provides an important chronological anchor for Paul's Corinthian ministry.",
    "The inscription does not mention Paul.",
    "pleiades"
  );

  add(
    "VE034", "Flood Tablet — Gilgamesh", "Artifacts",
    "Seventh century BCE surviving tablet", "Mesopotamia",
    "Genesis 6–9",
    "A cuneiform tablet preserving a Mesopotamian flood narrative.",
    "Provides comparative literary evidence for ancient Near Eastern flood traditions.",
    "Literary parallels do not independently establish a worldwide flood or a particular direction of borrowing.",
    "british"
  );

  add(
    "VE035", "Law Stele of Hammurabi", "Artifacts",
    "Eighteenth century BCE", "Babylonia",
    "Exodus 21–23; Deuteronomy",
    "A royal monument containing ancient Babylonian legal provisions.",
    "Provides comparative evidence for ancient Near Eastern law.",
    "Similar legal provisions do not necessarily establish direct literary dependence.",
    "louvre"
  );

  add(
    "VE036", "Amarna Letters", "Inscriptions",
    "Fourteenth century BCE", "Egypt / Canaan",
    "Background to Late Bronze Age Canaan",
    "Diplomatic correspondence written primarily in Akkadian cuneiform.",
    "Documents relations between Egypt and regional rulers.",
    "The term Habiru should not automatically be equated with biblical Hebrews.",
    "cdli"
  );

  add(
    "VE037", "Sea of Galilee Ancient Boat", "Artifacts",
    "Approximately first century BCE to first century CE", "Galilee",
    "Mark 4:35–41; Luke 5:1–11",
    "Remains of an ancient wooden vessel recovered near Ginosar.",
    "Illustrates the type of maritime technology available around the Sea of Galilee.",
    "There is no evidence that Jesus or his disciples personally used this boat.",
    "bas"
  );

  add(
    "VE038", "Rosetta Stone", "Inscriptions",
    "196 BCE", "Ptolemaic Egypt",
    "Background to Hellenistic Egypt",
    "A priestly decree written using hieroglyphic, Demotic and Greek scripts.",
    "Important to the decipherment of Egyptian writing.",
    "It is not direct evidence for a biblical event.",
    "british"
  );

  add(
    "VE039", "Jehoiachin Ration Tablets", "Inscriptions",
    "Sixth century BCE", "Babylon",
    "2 Kings 25:27–30",
    "Babylonian administrative records associated with provisions for Jehoiachin and his household.",
    "Illuminate the presence of a former Judean king in Babylon.",
    "They do not directly establish every detail of the biblical release narrative.",
    "cdli"
  );

  add(
    "VE040", "Samaria Ostraca", "Inscriptions",
    "Eighth century BCE", "Northern Israel",
    "Amos 6; 1 Kings 16",
    "Inscribed pottery fragments recording deliveries.",
    "Illuminate administration, personal names and agricultural production.",
    "The quantities and institutional functions require specialist interpretation.",
    "isac"
  );

  // MANUSCRIPTS

  add(
    "VE041", "Great Isaiah Scroll — 1QIsaᵃ", "Manuscripts",
    "Approximately second century BCE", "Qumran",
    "Isaiah 1–66",
    "A substantially complete ancient Hebrew manuscript of Isaiah.",
    "Enables comparison with later Hebrew textual traditions.",
    "Its antiquity does not mean every reading is necessarily original.",
    "scrolls", null, null,
    "https://dss.collections.imj.org.il/isaiah"
  );

  add(
    "VE042", "Pesher Habakkuk — 1QpHab", "Manuscripts",
    "Late Second Temple period", "Qumran",
    "Habakkuk 1–2",
    "A manuscript interpreting passages of Habakkuk in relation to the community's circumstances.",
    "Documents an ancient Jewish practice of prophetic interpretation.",
    "Its interpretations represent a particular community rather than all ancient Judaism.",
    "scrolls", null, null,
    "https://dss.collections.imj.org.il/habakkuk"
  );

  add(
    "VE043", "Community Rule — 1QS", "Manuscripts",
    "Late Second Temple period", "Qumran",
    "Background to Second Temple Jewish communities",
    "An ancient Jewish document concerning community organization and discipline.",
    "Provides evidence of religious organization and covenantal practices.",
    "It is not a canonical biblical manuscript.",
    "scrolls"
  );

  add(
    "VE044", "Temple Scroll — 11Q19", "Manuscripts",
    "Late Second Temple period", "Qumran",
    "Exodus; Leviticus; Deuteronomy",
    "An extensive ancient Jewish composition concerning temple and legal arrangements.",
    "Illustrates interpretation and development of biblical legislation.",
    "Its architectural descriptions should not be mistaken for an excavated temple.",
    "scrolls"
  );

  add(
    "VE045", "Codex Sinaiticus", "Manuscripts",
    "Fourth century CE", "Eastern Mediterranean",
    "Greek Old and New Testaments",
    "An early Greek biblical codex containing the complete New Testament.",
    "An important witness to early Christian textual transmission.",
    "The codex contains corrections and textual differences requiring specialist analysis.",
    "sinaiticus"
  );

  add(
    "VE046", "Codex Vaticanus — Vat.gr.1209", "Manuscripts",
    "Fourth century CE", "Eastern Mediterranean",
    "Greek Old Testament and most of the New Testament",
    "An early biblical manuscript preserved in the Vatican Library.",
    "A major textual witness for biblical scholarship.",
    "Its surviving contents are incomplete and its readings must be compared with other witnesses.",
    "vatican", null, null,
    "https://digi.vatlib.it/view/MSS_Vat.gr.1209"
  );

  add(
    "VE047", "Papyrus 52 — P52", "Manuscripts",
    "Second century CE, approximate and debated", "Egyptian provenance",
    "John 18:31–33; John 18:37–38",
    "A small fragment of a Greek manuscript of John.",
    "Provides early manuscript evidence for the circulation of John's Gospel.",
    "Palaeographic dating cannot establish an exact year of production.",
    "ntvmr"
  );

  add(
    "VE048", "Papyrus 46 — P46", "Manuscripts",
    "Approximately 200 CE", "Egyptian provenance",
    "Pauline letters",
    "An early manuscript containing a substantial collection of Pauline epistles.",
    "Important for studying the circulation and transmission of Paul's letters.",
    "The surviving manuscript is incomplete and its dating is approximate.",
    "chester"
  );

  add(
    "VE049", "Papyrus 66 — P66", "Manuscripts",
    "Around 200 CE, approximate", "Egyptian provenance",
    "Gospel of John",
    "An extensive early Greek manuscript of John's Gospel.",
    "Provides evidence of early textual readings and scribal corrections.",
    "The date is estimated and the manuscript contains copying variations.",
    "ntvmr"
  );

  add(
    "VE050", "Papyrus 75 — P75", "Manuscripts",
    "Late second or third century CE, debated", "Egyptian provenance",
    "Luke; John",
    "A papyrus codex containing substantial portions of Luke and John.",
    "Important for comparing early Gospel textual traditions.",
    "Textual agreement with another manuscript does not automatically establish originality.",
    "ntvmr"
  );

  // ARCHITECTURE

  add(
    "VE051", "Hezekiah's Tunnel", "Architecture",
    "Commonly associated with late eighth century BCE", "Jerusalem",
    "2 Kings 20:20; 2 Chronicles 32:30",
    "An ancient water channel connecting the Gihon Spring area to the Siloam area.",
    "Illustrates water engineering in ancient Jerusalem.",
    "Its precise construction history and royal attribution involve archaeological interpretation.",
    "bas", 31.772, 35.235
  );

  add(
    "VE052", "Pool of Siloam", "Architecture",
    "Second Temple period installation", "Jerusalem",
    "John 9:1–11",
    "A monumental ancient pool with excavated stone steps.",
    "Provides historical geographical context for John's narrative.",
    "The structure does not independently verify the healing described in John.",
    "israel", 31.770, 35.235
  );

  add(
    "VE053", "Pool of Bethesda", "Architecture",
    "Ancient and later construction phases", "Jerusalem",
    "John 5:1–15",
    "A reservoir complex near the traditional location of the Sheep Gate.",
    "Provides archaeological context for the geographical setting of John 5.",
    "The remains do not independently verify the miracle narrative.",
    "pleiades", 31.781, 35.236
  );

  add(
    "VE054", "Ephesus Great Theatre", "Architecture",
    "Hellenistic and Roman construction", "Asia Minor",
    "Acts 19:29–41",
    "A monumental theater built into the hillside at Ephesus.",
    "Illustrates the civic setting of the disturbance described in Acts.",
    "The surviving theater includes construction and enlargement from different periods.",
    "unesco", 37.941, 27.341,
    "https://whc.unesco.org/en/list/1018/"
  );

  add(
    "VE055", "Arad Sanctuary", "Architecture",
    "Iron Age", "Judah / Negev",
    "Deuteronomy 12; 2 Kings 23",
    "An excavated Judahite sanctuary within a fortress.",
    "Provides evidence of religious architecture and worship outside Jerusalem.",
    "Its abandonment and relationship to royal religious reforms remain debated.",
    "bas", 31.280, 35.125
  );

  add(
    "VE056", "Arch of Titus", "Architecture",
    "Shortly after 81 CE", "Rome",
    "Historical background to the destruction of Jerusalem in 70 CE",
    "A Roman triumphal monument depicting spoils from Jerusalem.",
    "Its relief preserves Roman representations of temple objects including a menorah.",
    "The monument expresses Roman imperial victory ideology.",
    "met", 41.890, 12.489
  );

  add(
    "VE057", "Western Wall and Temple Platform", "Architecture",
    "Herodian period and later modifications", "Jerusalem",
    "Matthew 24:1–2; Mark 13:1–2",
    "Surviving retaining-wall structures associated with the enlarged temple platform.",
    "Illustrates monumental construction in the Second Temple period.",
    "The Western Wall is not a surviving wall of the temple sanctuary itself.",
    "israel", 31.777, 35.234
  );

  // GEOGRAPHY

  add(
    "VE058", "Sea of Galilee", "Geography",
    "Ancient to modern", "Northern Israel",
    "Matthew 4:18; Mark 4; John 6",
    "A freshwater lake central to several Gospel narratives.",
    "Provides geographic context for fishing, travel and settlement.",
    "Modern shorelines and water levels vary from ancient conditions.",
    "pleiades", 32.820, 35.588
  );

  add(
    "VE059", "Dead Sea", "Geography",
    "Ancient to modern", "Jordan Rift Valley",
    "Genesis 14:3; Ezekiel 47:8",
    "A hypersaline lake bordered by desert landscapes.",
    "Important for understanding regional geography and the preservation environment of nearby manuscripts.",
    "Modern water levels differ substantially from historical conditions.",
    "pleiades", 31.500, 35.470
  );

  add(
    "VE060", "Jordan River", "Geography",
    "Ancient to modern", "Jordan Valley",
    "Joshua 3; Matthew 3:13–17",
    "A river connecting the northern lake region with the Dead Sea.",
    "Central to multiple biblical geographic and religious traditions.",
    "The map marks a representative river location, not an exact biblical event location.",
    "pleiades", 31.840, 35.545
  );

  add(
    "VE061", "Mount of Olives", "Geography",
    "Ancient to modern", "Jerusalem",
    "Zechariah 14:4; Matthew 24:3; Acts 1:12",
    "A ridge east of Jerusalem's Old City.",
    "Provides geographic context for biblical narratives and religious traditions.",
    "Individual traditional event locations may not be archaeologically demonstrable.",
    "pleiades", 31.778, 35.245
  );

  add(
    "VE062", "Mount Carmel", "Geography",
    "Ancient to modern", "Northern Israel",
    "1 Kings 18; Amos 9:3",
    "A mountain range extending toward the Mediterranean.",
    "Provides the regional setting for traditions concerning Elijah.",
    "The exact location of Elijah's confrontation cannot be established archaeologically.",
    "pleiades", 32.730, 35.050
  );

  // DAILY LIFE

  add(
    "VE063", "Ancient Oil Lamps", "Daily life",
    "Bronze Age through Byzantine period", "Ancient Mediterranean",
    "Psalm 119:105; Matthew 25:1–13",
    "Ceramic and other vessels designed to burn oil using a wick.",
    "Illustrate domestic lighting and biblical lamp imagery.",
    "Lamp shapes changed considerably across historical periods.",
    "met"
  );

  add(
    "VE064", "Ancient Storage Jars", "Daily life",
    "Bronze and Iron Ages onward", "Ancient Near East",
    "1 Kings 17:12–16; Jeremiah 32:14",
    "Ceramic containers used for storing and transporting provisions.",
    "Illuminate household economics, agriculture and trade.",
    "A vessel's exact contents require contextual or residue evidence.",
    "isac"
  );

  add(
    "VE065", "Ancient Seals and Seal Impressions", "Daily life",
    "Bronze and Iron Ages onward", "Ancient Near East",
    "Jeremiah 32:10; Esther 8:8",
    "Engraved objects and impressions used in administrative and personal transactions.",
    "Illuminate ancient systems of authentication, ownership and authority.",
    "Objects without secure archaeological provenance require heightened authenticity scrutiny.",
    "met"
  );

  add(
    "VE066", "Roman Coins", "Daily life",
    "Roman Republic and Empire", "Roman Mediterranean",
    "Matthew 22:19–21; Mark 12:42",
    "Coins carrying portraits, inscriptions and official symbols.",
    "Illustrate ancient monetary systems and imperial political imagery.",
    "The precise coin used in an individual Gospel narrative is generally unknown.",
    "british"
  );

  add(
    "VE067", "Ancient Agricultural Implements", "Daily life",
    "Multiple ancient periods", "Ancient Near East",
    "Isaiah 2:4; Amos 9:13; Matthew 13",
    "Tools associated with cultivation and harvesting.",
    "Provide material context for agricultural language and parables.",
    "Tools should be compared using regional and chronological context.",
    "isac"
  );

  add(
    "VE068", "Ancient Weights and Measures", "Daily life",
    "Bronze and Iron Ages onward", "Ancient Near East",
    "Leviticus 19:35–36; Proverbs 11:1; Micah 6:11",
    "Physical weights used in economic exchanges.",
    "Provide context for biblical concerns about commercial honesty.",
    "Weight standards differed by place and historical period.",
    "british"
  );

  add(
    "VE069", "Ancient Writing Materials", "Daily life",
    "Multiple ancient periods", "Ancient Near East",
    "Jeremiah 36; Ezekiel 4:1; 2 John 12",
    "Examples include clay tablets, inscribed pottery, papyrus and parchment.",
    "Illustrate the technologies that supported ancient literary transmission.",
    "Survival rates differ substantially between materials and environments.",
    "cdli"
  );

  // RECONSTRUCTIONS

  add(
    "VE070", "Second Temple Jerusalem Model", "Reconstructions",
    "Modern model representing Jerusalem around 66 CE", "Jerusalem",
    "Matthew 24; John 2:13–22; Acts 2",
    "A modern architectural reconstruction presented at the Israel Museum.",
    "Helps visualize the urban environment of late Second Temple Jerusalem.",
    "The model incorporates scholarly interpretation and is not an ancient surviving structure.",
    "israel"
  );

  add(
    "VE071", "Reconstructed Arad Sanctuary", "Reconstructions",
    "Modern museum reconstruction of Iron Age remains", "Judah",
    "Deuteronomy 12; 2 Kings 23",
    "A museum presentation illustrating the arrangement of the excavated sanctuary.",
    "Helps visitors understand the organization of ancient religious space.",
    "Reconstructed arrangements must be distinguished from surviving original architecture.",
    "bas"
  );

  add(
    "VE072", "Mesopotamian Palace and Temple Galleries", "Reconstructions",
    "Modern displays of ancient materials", "Mesopotamia",
    "2 Kings 17–25; Isaiah; Daniel",
    "Museum presentations of architecture, sculpture and material culture.",
    "Enable comparison of ancient imperial environments.",
    "Museum installation choices do not reproduce ancient settings with complete certainty.",
    "isac"
  );

   // DESERTBIBLE — Unified Visual Exploration database

  const database = window.DesertBibleDatabase;

  if (database) {
    records.forEach(record => {

      if (database.get(record.id)) return;

      const source = sources[record.source];
      const citations = [];

      if (record.direct) {
        citations.push({
          title: `${record.title} — Direct resource`,
          url: record.direct
        });
      }

      if (source) {
        citations.push({
          title: `${source.name} — Research collection`,
          url: source.url
        });
      }

      const coordinates =
        Number.isFinite(record.lat) &&
        Number.isFinite(record.lon)
          ? `Representative coordinates: ${record.lat}, ${record.lon}`
          : "";

      database.register({
        id: record.id,
        title: record.title,
        category: "Visual exploration",

        description: [
          record.description,
          `Visual classification: ${record.type}`,
          `Historical region: ${record.region}`,
          coordinates
        ].filter(Boolean).join("\n\n"),

        date: record.date,
        provenance: record.region,
        significance: record.significance,

        limitations: [
          record.limitation,
          record.type === "Reconstructions"
            ? "Modern reconstructions must not be confused with surviving ancient evidence."
            : "",
          "Collection links are research resources and do not necessarily identify a specific artifact or image."
        ].filter(Boolean).join("\n\n"),

        evidenceType:
          record.type === "Reconstructions"
            ? "Modern historical reconstruction"
            : `Visual research — ${record.type}`,

        passages: record.scripture
          .split(";")
          .map(reference => reference.trim())
          .filter(Boolean),

        citations
      });

    });
  }

  // END — Unified Visual Exploration database


  const root = document.createElement("div");
  if (workspace === null) return;
  root.className = "dbve";

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>
      .dbve {
        color: #f1efe7;
        line-height: 1.65;
      }

      .dbve * {
        box-sizing: border-box;
      }

      .dbve h2, .dbve h3, .dbve h4 {
        color: #e0c38a;
        margin-top: 0;
      }

      .dbve .veHero {
        padding: 30px 22px;
        border: 1px solid #494133;
        border-radius: 18px;
        background:
          radial-gradient(
            ellipse at top right,
            #55442b55,
            transparent 65%
          ),
          #171814;
      }

      .dbve .veEyebrow {
        color: #c9aa70;
        font-size: 11px;
        letter-spacing: 3px;
      }

      .dbve .veMuted {
        color: #aaa99e;
      }

      .dbve .veStats {
        display: grid;
        grid-template-columns:
          repeat(auto-fit, minmax(110px, 1fr));
        gap: 12px;
        margin-top: 22px;
      }

      .dbve .veStat {
        padding: 15px;
        border: 1px solid #34352e;
        background: #20211d;
        border-radius: 12px;
      }

      .dbve .veStat strong {
        display: block;
        font-size: 27px;
        color: #e0c38a;
      }

      .dbve .vePanel {
        background: #191a17;
        border: 1px solid #34352e;
        border-radius: 14px;
        padding: 18px;
        margin-top: 18px;
      }

      .dbve .veControls {
        display: grid;
        grid-template-columns:
          repeat(auto-fit, minmax(170px, 1fr));
        gap: 12px;
      }

      .dbve input,
      .dbve select,
      .dbve textarea,
      .dbve button {
        background: #24251f;
        color: #f1efe7;
        border: 1px solid #45443a;
        padding: 12px;
        border-radius: 8px;
        font: inherit;
      }

      .dbve input,
      .dbve select,
      .dbve textarea {
        width: 100%;
      }

      .dbve button {
        cursor: pointer;
      }

      .dbve button:hover,
      .dbve button:focus-visible {
        border-color: #d9b778;
        background: #383426;
      }

      .dbve button:disabled {
        opacity: .4;
        cursor: default;
      }

      .dbve a {
        color: #e0c38a;
        overflow-wrap: anywhere;
      }

      .dbve .veTabs,
      .dbve .veActions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 12px;
      }

      .dbve .veActive {
        background: #59482f;
        border-color: #c9aa70;
      }

      .dbve .veGrid {
        display: grid;
        grid-template-columns:
          repeat(auto-fit, minmax(240px, 1fr));
        gap: 14px;
        margin-top: 16px;
      }

      .dbve .veCard {
        padding: 16px;
        border: 1px solid #393a31;
        border-radius: 14px;
        background: #20211d;
        min-width: 0;
      }

      .dbve .veVisual {
        min-height: 180px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        background:
          radial-gradient(
            ellipse,
            #524329,
            #191a17
          );
        border: 1px solid #484131;
        border-radius: 10px;
        margin-bottom: 15px;
        text-align: center;
        padding: 20px;
      }

      .dbve .veSymbol {
        font-size: 54px;
        line-height: 1.2;
      }

      .dbve .veTag {
        display: inline-block;
        padding: 4px 9px;
        border: 1px solid #62543b;
        border-radius: 20px;
        color: #d7bd89;
        font-size: 12px;
        margin-bottom: 8px;
      }

      .dbve .veLimit {
        background: #302b21;
        border-left: 3px solid #c9aa70;
        padding: 12px;
        border-radius: 5px;
        color: #d8cbb2;
      }

      .dbve iframe {
        width: 100%;
        height: 380px;
        border: 1px solid #45443a;
        border-radius: 10px;
        background: #24251f;
      }

      .dbve .veSource {
        padding: 13px 0;
        border-bottom: 1px solid #34352e;
      }

      .dbve .veMapLayout {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 14px;
      }

      .dbve textarea {
        min-height: 150px;
        resize: vertical;
      }

      .dbve .veImage {
        display: block;
        width: 100%;
        max-height: 360px;
        object-fit: contain;
        border-radius: 8px;
        background: #111;
      }

      @media(max-width: 700px) {
        .dbve .veMapLayout {
          grid-template-columns: 1fr;
        }

        .dbve iframe {
          height: 300px;
        }

        .dbve .veHero {
          padding: 20px 14px;
        }

        .dbve .veGrid {
          grid-template-columns: 1fr;
        }
      }
    </style>

    <section class="veHero">
      <div class="veEyebrow">
        DESERTBIBLE • VISUAL RESEARCH
      </div>

      <h2>Visual Exploration</h2>

      <p>
        Explore the material world of Scripture
        through ancient geography, manuscripts,
        archaeological discoveries, inscriptions,
        architecture and historical collections.
      </p>

      <div class="veStats">
        <div class="veStat">
          <strong id="veTotal"></strong>
          Research records
        </div>

        <div class="veStat">
          <strong id="veTypes"></strong>
          Visual categories
        </div>

        <div class="veStat">
          <strong id="veSources"></strong>
          Research resources
        </div>

        <div class="veStat">
          <strong id="vePlaces"></strong>
          Mapped locations
        </div>
      </div>
    </section>

    <section class="vePanel">
      <h3>Explore the ancient world</h3>

      <div class="veTabs">
        <button data-view="gallery">
          Visual gallery
        </button>

        <button data-view="map">
          Geographic explorer
        </button>

        <button data-view="sources">
          Digital collections
        </button>

        <button data-view="saved">
          Saved discoveries
        </button>

        <button data-view="notes">
          Research notebook
        </button>
      </div>

      <div class="veControls" style="margin-top:18px">

        <label>
          Search
          <input id="veSearch"
            placeholder="Micah, Lachish, Isaiah, Rome...">
        </label>

        <label>
          Category
          <select id="veCategory"></select>
        </label>

        <label>
          Biblical reference
          <input id="veScripture"
            placeholder="Genesis, John, Micah...">
        </label>

      </div>

      <div class="veActions">

        <button id="veReset">
          Reset filters
        </button>

        <button id="veExport">
          Download research index
        </button>

      </div>
    </section>

    <section class="vePanel" id="veOutput"></section>

    <section class="vePanel">

      <h3>Visual evidence standards</h3>

      <p>
        Archaeological photographs, manuscript
        facsimiles, modern maps and historical
        reconstructions are different forms of
        evidence and must not be confused.
      </p>

      <p class="veLimit">
        A site's existence does not establish every
        biblical event associated with it.
        Reconstructions contain interpretation.
        Modern map markers represent approximate
        locations rather than ancient boundaries
        or confirmed event locations.
      </p>

      <p class="veMuted">
        Images remain subject to the rights and
        permitted uses specified by their
        respective institutions.
      </p>

      <button id="veClose">
        Close Visual Exploration
      </button>

    </section>
  `;

  const $ = id => root.querySelector("#" + id);

  const output = $("veOutput");

  const storageKey =
    "DesertBible.visualExploration.v1";

  let state = {
    saved: [],
    notes: ""
  };

  try {
    const existing = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    state.saved = Array.isArray(existing.saved)
      ? existing.saved
      : [];

    state.notes =
      typeof existing.notes === "string"
        ? existing.notes
        : "";
  } catch (error) {
    console.warn("Visual exploration storage:", error);
  }

  let activeView = "gallery";
  let page = 0;
  let selectedPlace = null;

  const pageSize = 9;

  const symbols = {
    "Ancient cities": "🏛",
    "Artifacts": "🏺",
    "Inscriptions": "𒀀",
    "Manuscripts": "📜",
    "Architecture": "🏛",
    "Daily life": "⚖",
    "Geography": "🗺",
    "Reconstructions": "🏗"
  };

  function element(tag, text = "", className = "") {
    const node = document.createElement(tag);

    node.textContent = text;

    if (className) {
      node.className = className;
    }

    return node;
  }

  function link(text, url) {
    const node = element("a", text);

    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";

    return node;
  }

  function button(text, handler) {
    const node = element("button", text);

    node.type = "button";

    node.addEventListener("click", handler);

    return node;
  }

  function saveState() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(state)
      );

      return true;
    } catch (error) {
      return false;
    }
  }

  function field(parent, title, value) {
    const p = element("p");

    p.append(
      element("strong", title + ": "),
      document.createTextNode(value)
    );

    parent.appendChild(p);
  }

  function filtered() {
    const search =
      $("veSearch").value.trim().toLowerCase();

    const scripture =
      $("veScripture").value.trim().toLowerCase();

    const category = $("veCategory").value;

    return records.filter(record => {

      const text = [
        record.title,
        record.type,
        record.region,
        record.date,
        record.scripture,
        record.description,
        record.significance,
        record.limitation
      ].join(" ").toLowerCase();

      return (
        (!search || text.includes(search)) &&
        (!scripture ||
          record.scripture
            .toLowerCase()
            .includes(scripture)) &&
        (!category || record.type === category)
      );
    });
  }

  function mapURL(record) {
    const delta = 0.05;

    const bounds = [
      record.lon - delta,
      record.lat - delta,
      record.lon + delta,
      record.lat + delta
    ].join(",");

    return (
      "https://www.openstreetmap.org/export/embed.html?" +
      "bbox=" + encodeURIComponent(bounds) +
      "&layer=mapnik" +
      "&marker=" +
      encodeURIComponent(
        record.lat + "," + record.lon
      )
    );
  }

  function fullMapURL(record) {
    return (
      "https://www.openstreetmap.org/" +
      "?mlat=" + record.lat +
      "&mlon=" + record.lon +
      "#map=13/" +
      record.lat + "/" + record.lon
    );
  }

  function toggleSaved(record) {
    if (state.saved.includes(record.id)) {
      state.saved = state.saved.filter(
        id => id !== record.id
      );
    } else {
      state.saved.push(record.id);
    }

    if (!saveState()) {
      alert(
        "Browser storage is unavailable. " +
        "This selection is saved only for this session."
      );
    }

    render();
  }

  function makeCitation(record) {
    const source = sources[record.source];

    return [
      "DesertBible Visual Exploration",
      "Record: " + record.id,
      "Title: " + record.title,
      "Date: " + record.date,
      "Region: " + record.region,
      "Biblical references: " + record.scripture,
      "Description: " + record.description,
      "Research significance: " + record.significance,
      "Evidence limitations: " + record.limitation,
      "Resource: " + source.name,
      "URL: " + (record.direct || source.url),
      "Access date: " +
        new Date().toISOString().slice(0, 10)
    ].join("\n");
  }

  function download(text, filename) {
    const blob = new Blob(
      [text],
      { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = filename;

    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  }

  async function copyCitation(record) {
    try {
      await navigator.clipboard.writeText(
        makeCitation(record)
      );

      alert("Research record copied.");
    } catch (error) {
      download(
        makeCitation(record),
        record.id + "-citation.txt"
      );
    }
  }

  function imageSearch(record) {
    const url =
      "https://commons.wikimedia.org/w/index.php" +
      "?search=" +
      encodeURIComponent(record.title) +
      "&title=Special:MediaSearch&type=image";

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  }

  function createCard(record) {
    const card = element("article", "", "veCard");

    const visual =
      element("div", "", "veVisual");

    visual.append(
      element(
        "div",
        symbols[record.type] || "◈",
        "veSymbol"
      ),
      element(
        "small",
        "Category illustration — not an artifact photograph",
        "veMuted"
      )
    );

    card.appendChild(visual);

    card.append(
      element("span", record.type, "veTag"),
      element("h3", record.title),
      element(
        "p",
        record.date + " • " + record.region,
        "veMuted"
      )
    );

    field(card, "Scripture", record.scripture);

    card.appendChild(
      element("p", record.description)
    );

    const detail = element("details");

    detail.appendChild(
      element("summary", "Evidence and research significance")
    );

    field(
      detail,
      "Historical significance",
      record.significance
    );

    detail.appendChild(
      element(
        "p",
        record.limitation,
        "veLimit"
      )
    );

    field(
      detail,
      "Research record",
      record.id
    );

    card.appendChild(detail);

    const source = sources[record.source];

    const sourceLine = element("p");

    sourceLine.append(
      element("strong", "Institution / resource: "),
      link(
        source.name,
        record.direct || source.url
      )
    );

    card.appendChild(sourceLine);

    const actions =
      element("div", "", "veActions");

    actions.append(
      button(
        record.direct
          ? "Open source record"
          : "Browse collection",
        () => window.open(
          record.direct || source.url,
          "_blank",
          "noopener,noreferrer"
        )
      ),

      button(
        "Find images",
        () => imageSearch(record)
      ),

      button(
        state.saved.includes(record.id)
          ? "Remove saved"
          : "Save discovery",
        () => toggleSaved(record)
      ),

      button(
        "Copy citation",
        () => copyCitation(record)
      )
    );

    if (
      Number.isFinite(record.lat) &&
      Number.isFinite(record.lon)
    ) {
      actions.appendChild(
        button("Explore map", () => {
          selectedPlace = record.id;
          activeView = "map";
          render();
        })
      );
    }

    card.appendChild(actions);

    return card;
  }

  function renderGallery(list, heading) {
    output.append(
      element("h3", heading),
      element(
        "p",
        list.length + " matching research records",
        "veMuted"
      )
    );

    if (!list.length) {
      output.appendChild(
        element(
          "p",
          "No matching records. Adjust your filters."
        )
      );

      return;
    }

    const pages = Math.ceil(
      list.length / pageSize
    );

    page = Math.min(
      Math.max(page, 0),
      pages - 1
    );

    const gallery =
      element("div", "", "veGrid");

    list.slice(
      page * pageSize,
      (page + 1) * pageSize
    ).forEach(record => {
      gallery.appendChild(createCard(record));
    });

    output.appendChild(gallery);

    const actions =
      element("div", "", "veActions");

    const previous = button(
      "Previous",
      () => {
        page--;
        render();
        output.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    );

    previous.disabled = page === 0;

    const next = button(
      "Next",
      () => {
        page++;
        render();
        output.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    );

    next.disabled = page >= pages - 1;

    actions.append(
      previous,
      element(
        "span",
        "Page " + (page + 1) + " of " + pages
      ),
      next
    );

    output.appendChild(actions);
  }

  function renderMap() {
    output.append(
      element("h3", "Geographic Explorer"),
      element(
        "p",
        "Select a historical location to explore its modern geographical setting.",
        "veMuted"
      )
    );

    const places = filtered().filter(
      record =>
        Number.isFinite(record.lat) &&
        Number.isFinite(record.lon)
    );

    if (!places.length) {
      output.appendChild(
        element(
          "p",
          "No mapped locations match these filters."
        )
      );

      return;
    }

    let current = places.find(
      record => record.id === selectedPlace
    );

    if (!current) {
      current = places[0];
    }

    selectedPlace = current.id;

    const selector = element("select");

    selector.setAttribute(
      "aria-label",
      "Choose historical location"
    );

    places.forEach(record => {
      const option = element(
        "option",
        record.title + " — " + record.region
      );

      option.value = record.id;

      selector.appendChild(option);
    });

    selector.value = current.id;

    selector.addEventListener("change", () => {
      selectedPlace = selector.value;
      render();
    });

    output.appendChild(selector);

    const layout =
      element("div", "", "veMapLayout");

    layout.style.marginTop = "15px";

    const map = document.createElement("iframe");

    map.src = mapURL(current);
    map.loading = "lazy";
    map.title = "Map of " + current.title;
    map.referrerPolicy = "no-referrer";

    const info = element("div");

    info.append(
      element("h3", current.title),
      element("p", current.description)
    );

    field(info, "Region", current.region);
    field(info, "Scripture", current.scripture);

    field(
      info,
      "Approximate coordinates",
      current.lat + ", " + current.lon
    );

    info.append(
      link(
        "Open full interactive map",
        fullMapURL(current)
      ),

      element("p"),

      link(
        "Explore ancient geography in Pleiades",
        sources.pleiades.url
      )
    );

    layout.append(map, info);

    output.appendChild(layout);

    output.append(
      element(
        "p",
        "Map data © OpenStreetMap contributors. Modern geography; not reconstructed ancient borders.",
        "veMuted"
      ),
      element(
        "p",
        current.limitation,
        "veLimit"
      )
    );
  }

  function renderSources() {
    output.append(
      element("h3", "Digital Collections"),
      element(
        "p",
        "Explore institutional archives, photographs, digitized manuscripts, museum records and archaeological research."
      )
    );

    Object.entries(sources).forEach(([key, source]) => {

      const row = element("div", "", "veSource");

      row.append(
        element("h4", source.name),
        link("Open digital collection", source.url)
      );

      const related = records.filter(
        record => record.source === key
      );

      if (related.length) {
        row.appendChild(
          element(
            "p",
            "Related records: " +
              related.map(record => record.title).join("; "),
            "veMuted"
          )
        );
      }

      output.appendChild(row);
    });
  }

  function renderNotes() {
    output.append(
      element("h3", "Research Notebook"),
      element(
        "p",
        "Record observations, manuscript comparisons, questions and evidence assessments."
      )
    );

    const textarea =
      document.createElement("textarea");

    textarea.value = state.notes;

    textarea.placeholder =
      "Record your visual evidence observations...";

    textarea.setAttribute(
      "aria-label",
      "Visual exploration research notes"
    );

    textarea.addEventListener("input", () => {
      state.notes = textarea.value;
    });

    output.appendChild(textarea);

    const status =
      element("p", "", "veMuted");

    const actions =
      element("div", "", "veActions");

    actions.append(
      button("Save notes", () => {

        state.notes = textarea.value;

        status.textContent = saveState()
          ? "Research notes saved on this device."
          : "Unable to save in browser storage. Download a copy instead.";
      }),

      button("Download notes", () => {
        download(
          textarea.value,
          "DesertBible-visual-research-notes.txt"
        );
      }),

      button("Download saved discoveries", () => {

        const saved = records.filter(
          record => state.saved.includes(record.id)
        );

        download(
          saved.map(makeCitation).join(
            "\n\n====================\n\n"
          ),
          "DesertBible-saved-discoveries.txt"
        );
      })
    );

    output.append(actions, status);

    output.appendChild(
      element(
        "p",
        "Notes and bookmarks are stored locally in this browser, not synchronized between devices.",
        "veMuted"
      )
    );
  }

  function render() {
    output.replaceChildren();

    root.querySelectorAll(
      "[data-view]"
    ).forEach(node => {
      const active =
        node.dataset.view === activeView;

      node.classList.toggle("veActive", active);

      node.setAttribute(
        "aria-pressed",
        String(active)
      );
    });

    if (activeView === "map") {
      renderMap();
      return;
    }

    if (activeView === "sources") {
      renderSources();
      return;
    }

    if (activeView === "notes") {
      renderNotes();
      return;
    }

    if (activeView === "saved") {
      renderGallery(
        filtered().filter(
          record => state.saved.includes(record.id)
        ),
        "Saved Discoveries"
      );

      return;
    }

    renderGallery(
      filtered(),
      "Visual Research Gallery"
    );
  }

  $("veTotal").textContent = records.length;
  $("veTypes").textContent = types.length;

  $("veSources").textContent =
    Object.keys(sources).length;

  $("vePlaces").textContent =
    records.filter(record =>
      Number.isFinite(record.lat) &&
      Number.isFinite(record.lon)
    ).length;

  const all = element(
    "option",
    "All visual categories"
  );

  all.value = "";

  $("veCategory").appendChild(all);

  types.forEach(type => {

    const option = element("option", type);

    option.value = type;

    $("veCategory").appendChild(option);
  });

  root.querySelectorAll(
    "[data-view]"
  ).forEach(node => {

    node.addEventListener("click", () => {

      activeView = node.dataset.view;
      page = 0;

      render();
    });
  });

  ["veSearch", "veScripture"].forEach(id => {

    $(id).addEventListener("input", () => {
      page = 0;
      render();
    });
  });

  $("veCategory").addEventListener(
    "change",
    () => {
      page = 0;
      render();
    }
  );

  $("veReset").addEventListener("click", () => {

    $("veSearch").value = "";
    $("veScripture").value = "";
    $("veCategory").value = "";

    selectedPlace = null;
    page = 0;

    render();
  });

  $("veExport").addEventListener("click", () => {

    download(
      filtered().map(makeCitation).join(
        "\n\n====================\n\n"
      ),
      "DesertBible-visual-research-index.txt"
    );
  });

  $("veClose").addEventListener("click", () => {
    workspace.remove();
  });

  render();

  workspace.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function openOriginalLanguages(workspace) {
  "use strict";

  const books = [
    ["Genesis","Gen",50],
    ["Exodus","Exo",40],
    ["Leviticus","Lev",27],
    ["Numbers","Num",36],
    ["Deuteronomy","Deu",34],
    ["Joshua","Jos",24],
    ["Judges","Jdg",21],
    ["Ruth","Rut",4],
    ["1 Samuel","1Sa",31],
    ["2 Samuel","2Sa",24],
    ["1 Kings","1Ki",22],
    ["2 Kings","2Ki",25],
    ["1 Chronicles","1Ch",29],
    ["2 Chronicles","2Ch",36],
    ["Ezra","Ezr",10],
    ["Nehemiah","Neh",13],
    ["Esther","Est",10],
    ["Job","Job",42],
    ["Psalms","Psa",150],
    ["Proverbs","Pro",31],
    ["Ecclesiastes","Ecc",12],
    ["Song of Solomon","Sng",8],
    ["Isaiah","Isa",66],
    ["Jeremiah","Jer",52],
    ["Lamentations","Lam",5],
    ["Ezekiel","Ezk",48],
    ["Daniel","Dan",12],
    ["Hosea","Hos",14],
    ["Joel","Jol",3],
    ["Amos","Amo",9],
    ["Obadiah","Oba",1],
    ["Jonah","Jon",4],
    ["Micah","Mic",7],
    ["Nahum","Nam",3],
    ["Habakkuk","Hab",3],
    ["Zephaniah","Zep",3],
    ["Haggai","Hag",2],
    ["Zechariah","Zec",14],
    ["Malachi","Mal",4],
    ["Matthew","Mat",28],
    ["Mark","Mrk",16],
    ["Luke","Luk",24],
    ["John","Jhn",21],
    ["Acts","Act",28],
    ["Romans","Rom",16],
    ["1 Corinthians","1Co",16],
    ["2 Corinthians","2Co",13],
    ["Galatians","Gal",6],
    ["Ephesians","Eph",6],
    ["Philippians","Php",4],
    ["Colossians","Col",4],
    ["1 Thessalonians","1Th",5],
    ["2 Thessalonians","2Th",3],
    ["1 Timothy","1Ti",6],
    ["2 Timothy","2Ti",4],
    ["Titus","Tit",3],
    ["Philemon","Phm",1],
    ["Hebrews","Heb",13],
    ["James","Jas",5],
    ["1 Peter","1Pe",5],
    ["2 Peter","2Pe",3],
    ["1 John","1Jn",5],
    ["2 John","2Jn",1],
    ["3 John","3Jn",1],
    ["Jude","Jud",1],
    ["Revelation","Rev",22]
  ];

  const resources = [
    {
      name:"STEP Bible",
      type:"Interlinear and lexical research",
      description:"Original-language Bible study, grammatical analysis, word searches and translation comparison.",
      url:"https://www.stepbible.org/"
    },
    {
      name:"STEP Bible Data Repository",
      type:"Research datasets",
      description:"Tagged biblical texts, expanded morphology definitions, lexicons and versification documentation.",
      url:"https://github.com/STEPBible/STEPBible-Data"
    },
    {
      name:"Open Scriptures Hebrew Bible",
      type:"Hebrew text and morphology",
      description:"Westminster Leningrad Codex text with lexical and morphological annotations.",
      url:"https://github.com/openscriptures/morphhb"
    },
    {
      name:"MorphGNT",
      type:"Greek morphology",
      description:"Digitally tagged Greek New Testament data and grammatical analysis.",
      url:"https://github.com/morphgnt"
    },
    {
      name:"SBL Greek New Testament",
      type:"Critical Greek edition",
      description:"A scholarly Greek New Testament edition edited by Michael W. Holmes.",
      url:"https://sblgnt.com/"
    },
    {
      name:"New Testament Virtual Manuscript Room",
      type:"Textual criticism",
      description:"Manuscript discovery and textual research maintained by the Institute for New Testament Textual Research.",
      url:"https://ntvmr.uni-muenster.de/"
    },
    {
      name:"Center for the Study of New Testament Manuscripts",
      type:"Manuscript photography",
      description:"Digital preservation and study of Greek New Testament manuscripts.",
      url:"https://www.csntm.org/"
    },
    {
      name:"Codex Sinaiticus Project",
      type:"Greek manuscript",
      description:"Digitized manuscript images and transcriptions of Codex Sinaiticus.",
      url:"https://www.codexsinaiticus.org/"
    },
    {
      name:"Dead Sea Scrolls Digital Library",
      type:"Hebrew and Aramaic manuscripts",
      description:"Digital images of ancient Jewish manuscripts and fragments.",
      url:"https://www.deadseascrolls.org.il/"
    },
    {
      name:"Israel Museum Digital Dead Sea Scrolls",
      type:"Manuscript facsimiles",
      description:"Digital access to selected major Dead Sea Scrolls.",
      url:"https://dss.collections.imj.org.il/"
    },
    {
      name:"Logeion",
      type:"Greek lexicography",
      description:"University of Chicago dictionary platform providing access to historical Greek and Latin lexical resources.",
      url:"https://logeion.uchicago.edu/"
    },
    {
      name:"Perseus Digital Library",
      type:"Classical language research",
      description:"Greek and Latin texts, dictionaries and linguistic tools.",
      url:"https://www.perseus.tufts.edu/"
    },
    {
      name:"Comprehensive Aramaic Lexicon",
      type:"Aramaic lexicography",
      description:"Research database for historical Aramaic dialects, texts and vocabulary.",
      url:"https://cal.huc.edu/"
    },
    {
      name:"Sefaria",
      type:"Hebrew texts and Jewish interpretation",
      description:"Hebrew Bible, Jewish textual traditions and related literature.",
      url:"https://www.sefaria.org/"
    },
    {
      name:"Aleppo Codex",
      type:"Masoretic textual tradition",
      description:"Resources concerning the medieval Hebrew manuscript associated with the Ben Asher tradition.",
      url:"https://www.aleppocodex.org/"
    },
    {
      name:"Vatican Library",
      type:"Digitized manuscripts",
      description:"Historical manuscript collections including Codex Vaticanus.",
      url:"https://digi.vatlib.it/"
    },
    {
      name:"Bible Online Learner",
      type:"Biblical language education",
      description:"Exercises and linguistic learning resources for biblical languages.",
      url:"https://bibleol.3bmoodle.dk/"
    },
    {
      name:"Bible Odyssey",
      type:"Academic biblical research",
      description:"Accessible biblical scholarship associated with the Society of Biblical Literature.",
      url:"https://www.bibleodyssey.org/"
    }
  ];

  const grammar = [
    ["Hebrew","Consonantal roots",
    "Many Hebrew words are organized around consonantal roots. Related forms may share historical relationships without having identical meanings.",
    "כתב — associated with writing.",
    "Do not determine a word's contextual meaning solely from its root."],

    ["Hebrew","Qal",
    "The basic Hebrew verbal stem, commonly expressing simple actions or states.",
    "כָּתַב — he wrote.",
    "Qal verbs may be active, stative or otherwise contextually nuanced."],

    ["Hebrew","Niphal",
    "A verbal stem frequently expressing passive, middle or reflexive relationships.",
    "נִכְתַּב — was written.",
    "Niphal is not automatically passive in every occurrence."],

    ["Hebrew","Piel",
    "A derived verbal stem that can express factitive, denominative or other lexical functions.",
    "דִּבֵּר — he spoke.",
    "Describing Piel simply as intensive is insufficient."],

    ["Hebrew","Pual",
    "A verbal stem often functioning as the passive counterpart of Piel.",
    "דֻּבַּר — was spoken.",
    "The meaning must be established from actual usage."],

    ["Hebrew","Hiphil",
    "A verbal stem frequently expressing causative or related functions.",
    "הִכְתִּיב — caused to write.",
    "Not every Hiphil verb is translated with an explicit causative construction."],

    ["Hebrew","Hophal",
    "A verbal stem frequently serving as the passive counterpart of Hiphil.",
    "הֻכְתַּב — was dictated.",
    "Individual lexical meanings may differ from a mechanically derived translation."],

    ["Hebrew","Hithpael",
    "A derived stem often expressing reflexive, reciprocal or related meanings.",
    "הִתְהַלֵּךְ — walked about.",
    "The stem is not universally reflexive."],

    ["Hebrew","Qatal",
    "A suffix-conjugation verbal form often associated with completed situations or past reference.",
    "כָּתַב — he wrote.",
    "Its interpretation depends on discourse, syntax and context."],

    ["Hebrew","Yiqtol",
    "A prefix-conjugation verbal form used with several temporal, aspectual and modal functions.",
    "יִכְתֹּב — he will or may write.",
    "It should not be treated as an exclusively future tense."],

    ["Hebrew","Wayyiqtol",
    "A verbal construction frequently used in past narrative sequences.",
    "וַיֹּאמֶר — and he said.",
    "Its function is determined by discourse and verbal syntax."],

    ["Hebrew","Construct state",
    "A nominal construction establishing a close grammatical relationship between nouns.",
    "בֵּית דָּוִד — house of David.",
    "The relationship between the nouns must be interpreted contextually."],

    ["Hebrew","Ketiv and Qere",
    "Masoretic notation distinguishing the written consonantal form from a traditional reading.",
    "Ketiv: written; Qere: read.",
    "The written form and reading tradition must not be silently conflated."],

    ["Hebrew","Masoretic accents",
    "Traditional signs marking accentuation, cantillation and relationships within biblical Hebrew clauses.",
    "Disjunctive and conjunctive accents.",
    "The accent system reflects a received reading tradition and does not settle every syntactic dispute."],

    ["Aramaic","Biblical Aramaic",
    "Aramaic is a Northwest Semitic language related to Hebrew. Substantial biblical passages occur in Ezra and Daniel.",
    "Ezra 4:8–6:18; 7:12–26; Daniel 2:4b–7:28; Jeremiah 10:11.",
    "Language identification must follow the actual textual boundaries."],

    ["Aramaic","Nominal states",
    "Aramaic nouns can occur in absolute, construct and emphatic states.",
    "מַלְכָּא — king, emphatic state.",
    "The emphatic state does not always correspond mechanically to English definiteness."],

    ["Aramaic","Verbal stems",
    "Aramaic has derived verbal stems conventionally designated with forms such as Peal, Pael and Aphel.",
    "Peal — basic verbal stem.",
    "Hebrew stem labels should not be imposed directly onto Aramaic morphology."],

    ["Greek","Nominative case",
    "Frequently marks a grammatical subject or predicate nominative.",
    "λόγος — word.",
    "Case functions depend on syntax and construction."],

    ["Greek","Genitive case",
    "Expresses a range of relationships including possession, source, description and separation.",
    "λόγου — of a word.",
    "A genitive must not automatically be translated as possession."],

    ["Greek","Dative case",
    "Can express recipient, means, location, reference or other relationships.",
    "λόγῳ — to, by or with a word.",
    "The appropriate function depends on context."],

    ["Greek","Accusative case",
    "Frequently marks a direct object, but also has other syntactic functions.",
    "λόγον — word, accusative singular.",
    "An accusative is not necessarily a direct object."],

    ["Greek","Vocative case",
    "Used in direct address.",
    "κύριε — Lord.",
    "Grammatical address alone does not determine theological interpretation."],

    ["Greek","Present aspect",
    "Present-stem forms generally present situations with imperfective aspect.",
    "γράφω — I write.",
    "A present form does not automatically indicate continuous or habitual action."],

    ["Greek","Aorist aspect",
    "The aorist generally presents an event from a perfective viewpoint.",
    "ἔγραψα — I wrote.",
    "The aorist does not inherently mean once-for-all action."],

    ["Greek","Perfect forms",
    "Greek perfect forms frequently involve a resulting state associated with a prior situation.",
    "γέγραφα — I have written.",
    "The precise semantic analysis of the Greek perfect is debated."],

    ["Greek","Imperfect",
    "Frequently expresses imperfective situations within past temporal reference.",
    "ἔγραφον — I was writing, or I used to write.",
    "The form does not require an identical English rendering in every context."],

    ["Greek","Indicative mood",
    "Generally presents an assertion or situation within the grammatical structure of a clause.",
    "γράφει — he or she writes.",
    "An indicative form is not independent proof that a historical claim is true."],

    ["Greek","Subjunctive mood",
    "Used in various constructions involving purpose, possibility, expectation and related functions.",
    "ἵνα γράψῃ — so that he or she may write.",
    "The governing construction determines its function."],

    ["Greek","Imperative mood",
    "Communicates commands, requests, instructions or related functions.",
    "γράφε — write.",
    "Verbal aspect alone cannot settle whether an instruction is repeated or singular."],

    ["Greek","Participles",
    "Verbal adjectives that may function substantivally, adjectivally or adverbially.",
    "γράφων — writing.",
    "Participial relationships require syntactic analysis."],

    ["Greek","Infinitives",
    "Non-finite verbal forms used in several nominal and verbal constructions.",
    "γράφειν — to write.",
    "The infinitive's function depends on its governing syntax."],

    ["Greek","Active voice",
    "A grammatical voice often presenting the subject as performing an action.",
    "γράφω — I write.",
    "Grammatical subject and semantic agent are not always equivalent."],

    ["Greek","Middle voice",
    "A voice commonly expressing particular involvement of the subject in a situation.",
    "ἔρχομαι — I come or go.",
    "Middle morphology does not automatically imply reflexive meaning."],

    ["Greek","Passive voice",
    "Frequently presents the grammatical subject as affected by an action.",
    "γράφεται — is written.",
    "Some forms are morphologically shared with the middle voice."],

    ["Greek","Definite article",
    "A grammatical element with identifying, substantivizing and discourse functions.",
    "ὁ λόγος — the word.",
    "The presence or absence of an article cannot alone settle definiteness or theological meaning."]
  ];

  const hebrewAlphabet = [
    ["א","Aleph","ʾ"],
    ["ב","Bet","b"],
    ["ג","Gimel","g"],
    ["ד","Dalet","d"],
    ["ה","He","h"],
    ["ו","Waw","w"],
    ["ז","Zayin","z"],
    ["ח","Het","ḥ"],
    ["ט","Tet","ṭ"],
    ["י","Yod","y"],
    ["כ ך","Kaph","k"],
    ["ל","Lamed","l"],
    ["מ ם","Mem","m"],
    ["נ ן","Nun","n"],
    ["ס","Samekh","s"],
    ["ע","Ayin","ʿ"],
    ["פ ף","Pe","p"],
    ["צ ץ","Tsade","ṣ"],
    ["ק","Qoph","q"],
    ["ר","Resh","r"],
    ["שׁ שׂ","Shin / Sin","š / ś"],
    ["ת","Taw","t"]
  ];

  const greekAlphabet = [
    ["Α α","Alpha","a"],
    ["Β β","Beta","b"],
    ["Γ γ","Gamma","g"],
    ["Δ δ","Delta","d"],
    ["Ε ε","Epsilon","e"],
    ["Ζ ζ","Zeta","z"],
    ["Η η","Eta","ē"],
    ["Θ θ","Theta","th"],
    ["Ι ι","Iota","i"],
    ["Κ κ","Kappa","k"],
    ["Λ λ","Lambda","l"],
    ["Μ μ","Mu","m"],
    ["Ν ν","Nu","n"],
    ["Ξ ξ","Xi","x"],
    ["Ο ο","Omicron","o"],
    ["Π π","Pi","p"],
    ["Ρ ρ","Rho","r"],
    ["Σ σ ς","Sigma","s"],
    ["Τ τ","Tau","t"],
    ["Υ υ","Upsilon","y / u"],
    ["Φ φ","Phi","ph"],
    ["Χ χ","Chi","ch"],
    ["Ψ ψ","Psi","ps"],
    ["Ω ω","Omega","ō"]
  ];

  const vocabulary = [
    ["H0430","Hebrew","אֱלֹהִים","ʾĕlōhîm",
    "God, gods, divine beings depending on context.",
    "Genesis 1:1; Psalm 82:1",
    "Plural morphology does not alone establish the intended referent."],

    ["H3068","Hebrew","יהוה","YHWH",
    "The personal divine name represented by the Tetragrammaton.",
    "Exodus 3:15",
    "Its ancient pronunciation is reconstructed rather than directly preserved with certainty."],

    ["H2617","Hebrew","חֶסֶד","ḥesed",
    "Kindness, loyalty, steadfast love or mercy.",
    "Exodus 34:6; Micah 6:8",
    "No single English equivalent captures every contextual use."],

    ["H7965","Hebrew","שָׁלוֹם","šālôm",
    "Peace, welfare, soundness or well-being.",
    "Numbers 6:26; Isaiah 9:6",
    "The meaning may be personal, communal or political."],

    ["H7307","Hebrew","רוּחַ","rûaḥ",
    "Wind, breath or spirit.",
    "Genesis 1:2; Ezekiel 37",
    "The immediate context governs the appropriate sense."],

    ["H5315","Hebrew","נֶפֶשׁ","nefeš",
    "Life, person, living being, self or appetite.",
    "Genesis 2:7; Psalm 42:1–2",
    "It must not automatically be equated with a philosophical concept of an immaterial soul."],

    ["H1285","Hebrew","בְּרִית","bərît",
    "Covenant or binding agreement.",
    "Genesis 15:18; Jeremiah 31:31",
    "Different covenants have different participants and obligations."],

    ["H8451","Hebrew","תּוֹרָה","tôrâ",
    "Instruction, teaching or law.",
    "Psalm 1:2; Proverbs 1:8",
    "The term is not limited to statutory legal material."],

    ["H4941","Hebrew","מִשְׁפָּט","mišpāṭ",
    "Judgment, justice, legal decision or ordinance.",
    "Micah 6:8; Exodus 21:1",
    "Legal, ethical and administrative senses must be distinguished."],

    ["H6666","Hebrew","צְדָקָה","ṣədāqâ",
    "Righteousness, justice or right conduct.",
    "Genesis 15:6; Amos 5:24",
    "Its social and relational dimensions depend on context."],

    ["H1697","Hebrew","דָּבָר","dābār",
    "Word, matter, event or thing.",
    "Micah 1:1; Genesis 15:1",
    "It is not exclusively a term for spoken language."],

    ["H4899","Hebrew","מָשִׁיחַ","māšîaḥ",
    "Anointed person.",
    "1 Samuel 24:6; Isaiah 45:1",
    "The term is applied to different historical individuals."],

    ["H1254","Hebrew","בָּרָא","bārāʾ",
    "Create, in its principal biblical Qal usage.",
    "Genesis 1:1; Isaiah 45:7",
    "Creation from nothing cannot be established from this verb alone."],

    ["G3056","Greek","λόγος","logos",
    "Word, speech, statement, account or message.",
    "John 1:1; Acts 6:7",
    "The specialized significance in John's prologue must be established from its literary context."],

    ["G26","Greek","ἀγάπη","agapē",
    "Love or affection.",
    "John 13:35; 1 Corinthians 13",
    "The noun does not inherently mean unconditional divine love in every occurrence."],

    ["G4102","Greek","πίστις","pistis",
    "Faith, trust, faithfulness or reliability.",
    "Romans 3:22; Galatians 5:22",
    "Grammatical and contextual questions affect how particular occurrences are translated."],

    ["G5485","Greek","χάρις","charis",
    "Grace, favor, kindness or thanks.",
    "Ephesians 2:8; Luke 1:30",
    "Theological meanings must be distinguished from the word's broader usage."],

    ["G1343","Greek","δικαιοσύνη","dikaiosynē",
    "Righteousness or justice.",
    "Romans 1:17; Matthew 5:6",
    "The precise theological implications are contextually and interpretively debated."],

    ["G3341","Greek","μετάνοια","metanoia",
    "Repentance or change of mind.",
    "Mark 1:4; Acts 20:21",
    "Its meaning cannot be reduced to the components of its etymology."],

    ["G1577","Greek","ἐκκλησία","ekklēsia",
    "Assembly, congregation or church.",
    "Matthew 16:18; Acts 19:32",
    "The word does not inherently mean a church building or exclusively a Christian assembly."],

    ["G4151","Greek","πνεῦμα","pneuma",
    "Spirit, wind or breath.",
    "John 3:8; Acts 2:4",
    "Each occurrence requires contextual identification of its referent."],

    ["G5590","Greek","ψυχή","psychē",
    "Life, self, person or soul.",
    "Matthew 16:25–26",
    "The word alone does not establish a complete doctrine of human nature."],

    ["G5547","Greek","Χριστός","Christos",
    "Anointed, Christ or Messiah.",
    "Matthew 1:16; John 1:41",
    "Its application and theological significance depend on context."],

    ["G2962","Greek","κύριος","kyrios",
    "Lord, master, owner or sir.",
    "John 20:28; Matthew 25:11",
    "The title is used for human and divine referents."],

    ["G2316","Greek","θεός","theos",
    "God or deity.",
    "John 1:1; Acts 14:11",
    "Syntax, context and referent are essential to interpretation."],

    ["G4991","Greek","σωτηρία","sōtēria",
    "Salvation, deliverance or preservation.",
    "Romans 1:16; Philippians 1:19",
    "Physical and theological senses must be distinguished."],

    ["G932","Greek","βασιλεία","basileia",
    "Kingship, reign, royal rule or kingdom.",
    "Matthew 6:10; Luke 17:20–21",
    "The term can emphasize royal authority rather than territory alone."],

    ["G1344","Greek","δικαιόω","dikaioō",
    "Justify, declare righteous or vindicate.",
    "Romans 3:24; James 2:24",
    "Specific theological formulations require analysis beyond dictionary definitions."]
  ];

    // DESERTBIBLE — Unified Original Languages database

  const database = window.DesertBibleDatabase;

  if (database) {

    function olRegister(record) {
      if (!database.get(record.id)) {
        database.register({
          category: "Original languages",
          ...record
        });
      }
    }

    function olSlug(value) {
      return String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    // Hebrew and Greek vocabulary

    vocabulary.forEach(entry => {

      olRegister({
        id: `OL-VOCAB-${entry[0]}`,
        title: `${entry[2]} — ${entry[3]}`,

        description: [
          `Strong's identifier: ${entry[0]}`,
          `Language: ${entry[1]}`,
          `Original word: ${entry[2]}`,
          `Transliteration: ${entry[3]}`,
          `Semantic range: ${entry[4]}`
        ].join("\n\n"),

        significance: entry[4],
        limitations: entry[6],

        evidenceType:
          `${entry[1]} lexical research`,

        passages: entry[5]
          .split(";")
          .map(reference => reference.trim())
          .filter(Boolean),

        citations: []
      });

    });

    // Hebrew and Greek grammatical research

    grammar.forEach(entry => {

      olRegister({
        id: `OL-GRAMMAR-${olSlug(entry[0])}-${olSlug(entry[1])}`,
        title: `${entry[0]} — ${entry[1]}`,

        description: [
          entry[2],
          `Example: ${entry[3]}`
        ].join("\n\n"),

        significance: entry[2],
        limitations: entry[4],
        evidenceType: "Grammatical explanation",
        passages: [],
        citations: []
      });

    });

    // Original-language research resources

    resources.forEach(resource => {

      olRegister({
        id: `OL-RESOURCE-${olSlug(resource.name)}`,
        title: resource.name,
        description: resource.description,
        evidenceType: resource.type,

        limitations:
          "Research resource. Consult the original edition, documentation and licensing terms before reproducing or interpreting its data.",

        passages: [],

        citations: [{
          title: resource.name,
          url: resource.url
        }]
      });

    });

  }

  // END — Unified Original Languages database


  const root = document.createElement("div");
if (workspace === null) return;
  root.className = "dbol";

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>
      .dbol{
        color:#f1efe7;
        line-height:1.65;
      }

      .dbol *{
        box-sizing:border-box;
      }

      .dbol h2,.dbol h3,.dbol h4{
        color:#e0c38a;
        margin-top:0;
      }

      .dbol .olHero{
        padding:28px;
        border:1px solid #574b36;
        border-radius:18px;
        background:
          radial-gradient(
            ellipse at top right,
            #75603a50,
            transparent 70%
          ),
          #191a17;
      }

      .dbol .olAncient{
        font-family:
          "Noto Serif Hebrew",
          "Noto Serif",
          "Times New Roman",
          serif;
      }

      .dbol .olHeroWord{
        color:#e0c38a;
        font-size:clamp(28px,6vw,52px);
        margin-bottom:15px;
      }

      .dbol .olEyebrow{
        font-size:11px;
        color:#c9aa70;
        letter-spacing:3px;
      }

      .dbol .olMuted{
        color:#aaa99e;
      }

      .dbol .olPanel{
        background:#191a17;
        border:1px solid #34352e;
        border-radius:14px;
        padding:18px;
        margin-top:18px;
      }

      .dbol .olGrid{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(230px,1fr));
        gap:14px;
      }

      .dbol .olStats{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(110px,1fr));
        gap:10px;
        margin-top:20px;
      }

      .dbol .olStat{
        background:#20211d;
        border:1px solid #34352e;
        padding:15px;
        border-radius:10px;
      }

      .dbol .olStat strong{
        display:block;
        font-size:27px;
        color:#e0c38a;
      }

      .dbol .olCard{
        background:#20211d;
        border:1px solid #3b3c33;
        border-radius:12px;
        padding:16px;
        min-width:0;
      }

      .dbol input,.dbol select,
      .dbol textarea,.dbol button{
        font:inherit;
        color:#f1efe7;
        background:#24251f;
        border:1px solid #49483d;
        border-radius:8px;
        padding:11px;
      }

      .dbol input,.dbol select,
      .dbol textarea{
        width:100%;
      }

      .dbol button{
        cursor:pointer;
      }

      .dbol button:hover,
      .dbol button:focus-visible{
        background:#393426;
        border-color:#c9aa70;
      }

      .dbol button:disabled{
        opacity:.4;
        cursor:default;
      }

      .dbol a{
        color:#e0c38a;
        overflow-wrap:anywhere;
      }

      .dbol .olTabs,.dbol .olActions{
        display:flex;
        flex-wrap:wrap;
        gap:8px;
        margin-top:12px;
      }

      .dbol .olActive{
        background:#58482f;
        border-color:#d4b77d;
      }

      .dbol .olControls{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(135px,1fr));
        gap:12px;
        margin:15px 0;
      }

      .dbol .olWord{
        font-size:38px;
        line-height:1.6;
        color:#e0c38a;
        overflow-wrap:anywhere;
      }

      .dbol .olTag{
        display:inline-block;
        padding:4px 9px;
        border:1px solid #65563b;
        border-radius:20px;
        color:#d8bb83;
        font-size:12px;
      }

      .dbol .olLimit{
        border-left:3px solid #c9aa70;
        background:#302a20;
        padding:12px;
        border-radius:5px;
        color:#dacdb4;
      }

      .dbol .olVerse{
        padding:12px 0;
        border-bottom:1px solid #34352e;
      }

      .dbol .olAlphabet{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(100px,1fr));
        gap:10px;
      }

      .dbol .olLetter{
        text-align:center;
        padding:12px;
        background:#20211d;
        border:1px solid #34352e;
        border-radius:9px;
      }

      .dbol .olLetter strong{
        display:block;
        font-size:31px;
        color:#e0c38a;
      }

      .dbol .olEntry{
        padding:14px 0;
        border-bottom:1px solid #34352e;
      }

      .dbol textarea{
        min-height:170px;
        resize:vertical;
      }

      .dbol .olTable{
        width:100%;
        border-collapse:collapse;
      }

      .dbol .olTable td,
      .dbol .olTable th{
        text-align:left;
        padding:9px;
        border-bottom:1px solid #34352e;
        overflow-wrap:anywhere;
      }

      @media(max-width:650px){
        .dbol .olGrid{
          grid-template-columns:1fr;
        }

        .dbol .olHero{
          padding:20px 14px;
        }
      }
    </style>

    <section class="olHero">

      <div class="olEyebrow">
        DESERTBIBLE • LANGUAGE RESEARCH
      </div>

      <div class="olHeroWord olAncient">
        דָּבָר &nbsp; • &nbsp; λόγος
      </div>

      <h2>Original Languages</h2>

      <p>
        Investigate Scripture through Biblical
        Hebrew, Aramaic and Koine Greek.
        Explore lexical meaning, grammatical
        structure, textual transmission and
        scholarly language resources.
      </p>

      <div class="olStats">

        <div class="olStat">
          <strong>66</strong>
          Biblical books
        </div>

        <div class="olStat">
          <strong>1,189</strong>
          Chapter selections
        </div>

        <div class="olStat">
          <strong>3</strong>
          Biblical languages
        </div>

        <div class="olStat">
          <strong id="olResourceCount"></strong>
          Research resources
        </div>

      </div>

    </section>

    <section class="olPanel">

      <h3>Language Research Workspace</h3>

      <div class="olTabs">

        <button data-tab="passage">
          Passage study
        </button>

        <button data-tab="lexicon">
          Lexicon
        </button>

        <button data-tab="grammar">
          Grammar and morphology
        </button>

        <button data-tab="alphabet">
          Alphabets
        </button>

        <button data-tab="texts">
          Textual traditions
        </button>

        <button data-tab="library">
          Research library
        </button>

        <button data-tab="saved">
          Saved studies
        </button>

        <button data-tab="notes">
          Notebook
        </button>

      </div>

      <div id="olOutput"></div>

    </section>

    <section class="olPanel">

      <h3>Language Research Standards</h3>

      <div class="olGrid">

        <div class="olCard">
          <h4>Context before etymology</h4>
          <p>
            A word's historical root does not
            necessarily determine its meaning
            in a particular passage.
          </p>
        </div>

        <div class="olCard">
          <h4>Grammar before interpretation</h4>
          <p>
            Grammatical forms must be examined
            within their clauses, sentences
            and literary contexts.
          </p>
        </div>

        <div class="olCard">
          <h4>Textual transparency</h4>
          <p>
            Identify the original-language
            edition and distinguish manuscript
            readings from editorial decisions.
          </p>
        </div>

        <div class="olCard">
          <h4>Lexical identifiers</h4>
          <p>
            Strong's numbers identify lexical
            entries. They are not independent
            translations or complete definitions.
          </p>
        </div>

      </div>

      <p class="olLimit">
        Original-language research can clarify
        a passage, but grammar or dictionary
        definitions alone cannot settle every
        theological or historical disagreement.
      </p>

      <p>
        External linguistic research:
        <a href="https://www.stepbible.org/"
          target="_blank"
          rel="noopener noreferrer">
          STEP Bible
        </a>
        and its
        <a href="https://github.com/STEPBible/STEPBible-Data"
          target="_blank"
          rel="noopener noreferrer">
          dataset documentation
        </a>.
      </p>

      <button id="olClose">
        Close Original Languages
      </button>

    </section>
  `;

  const $ = id => root.querySelector("#" + id);

  const output = $("olOutput");

  const storageKey =
    "DesertBible.originalLanguages.v1";

  let saved = [];
  let notes = "";
  let bookIndex = 0;
  let chapter = 1;
  let verse = "";
  let view = "passage";

  let englishVerses = [];
  let originalWords = [];
  let passageStatus = "";
  let originalStatus = "";

  let loadCounter = 0;

  const cache = new Map();

  try {
    const stored = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    saved = Array.isArray(stored.saved)
      ? stored.saved : [];

    notes = typeof stored.notes === "string"
      ? stored.notes : "";

    if (
      Number.isInteger(stored.bookIndex) &&
      stored.bookIndex >= 0 &&
      stored.bookIndex < books.length
    ) {
      bookIndex = stored.bookIndex;
    }

    chapter = Math.min(
      books[bookIndex][2],
      Math.max(1, Number(stored.chapter) || 1)
    );

    verse = String(stored.verse || "");

  } catch(error) {
    console.warn(
      "Original Languages storage:",error
    );
  }

  function make(tag,text="",className="") {
    const el = document.createElement(tag);

    el.textContent = text;

    if(className) {
      el.className = className;
    }

    return el;
  }

  function button(text,handler) {
    const el = make("button",text);

    el.type = "button";

    el.addEventListener("click",handler);

    return el;
  }

  function link(text,url) {
    const el = make("a",text);

    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";

    return el;
  }

  function field(parent,label,value) {
    const p = make("p");

    p.append(
      make("strong",label + ": "),
      document.createTextNode(String(value))
    );

    parent.appendChild(p);
  }

  function actions(parent,items) {
    const row = make("div","","olActions");

    row.append(...items);

    parent.appendChild(row);

    return row;
  }

  function saveStorage() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          saved,notes,bookIndex,chapter,verse
        })
      );

      return true;

    } catch(error) {
      return false;
    }
  }

  function currentBook() {
    return books[bookIndex];
  }

  function chapterReference() {
    return currentBook()[0] + " " + chapter;
  }

  function reference() {
    return chapterReference() +
      (verse ? ":" + verse : "");
  }

  function testament() {
    return bookIndex < 39 ? "OT" : "NT";
  }

  function language() {
    if(testament() === "NT") {
      return "Koine Greek";
    }

    const name = currentBook()[0];

    if(name === "Daniel") {
      if(chapter >= 3 && chapter <= 7) {
        return "Biblical Aramaic";
      }

      if(chapter === 2) {
        if(verse && Number(verse) < 4) {
          return "Biblical Hebrew";
        }

        if(verse && Number(verse) > 4) {
          return "Biblical Aramaic";
        }

        return "Hebrew / Aramaic transition";
      }
    }

    if(name === "Ezra") {
      if(chapter === 5) {
        return "Biblical Aramaic";
      }

      if(chapter >= 4 && chapter <= 7) {
        return "Hebrew and/or Aramaic; check verse";
      }
    }

    if(
      name === "Jeremiah" &&
      chapter === 10
    ) {
      if(verse === "11") {
        return "Biblical Aramaic";
      }

      if(!verse) {
        return "Hebrew with Aramaic at verse 11";
      }
    }

    if(name === "Genesis" && chapter === 31) {
      return "Hebrew with an Aramaic expression at 31:47";
    }

    return "Biblical Hebrew";
  }

  function normalizeStrong(value) {
    const match =
      String(value).trim().match(/^([HG])0*(\d+)$/i);

    if(!match) {
      return null;
    }

    const prefix = match[1].toUpperCase();
    const number = Number(match[2]);

    if(!Number.isInteger(number) || number < 1) {
      return null;
    }

    if(
      (prefix === "H" && number > 8674) ||
      (prefix === "G" && number > 5624)
    ) {
      return null;
    }

    return prefix + number;
  }

  function strongURL(value) {
    const normalized = normalizeStrong(value);

    if(!normalized) {
      return "https://www.stepbible.org/";
    }

    const lang =
      normalized[0] === "H" ? "hebrew" : "greek";

    return "https://biblehub.com/" +
      lang + "/" +
      normalized.slice(1) + ".htm";
  }

  function stepURL() {
    return "https://www.stepbible.org/?q=" +
      encodeURIComponent("reference=" + reference());
  }

  function download(text,name) {
    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = name;

    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);

      alert("Research record copied.");

    } catch(error) {
      download(
        text,
        "DesertBible-language-research.txt"
      );
    }
  }

  function saveItem(item) {
    const existing = saved.findIndex(
      row => row.id === item.id
    );

    if(existing >= 0) {
      saved.splice(existing,1);
    } else {
      saved.push(item);
    }

    if(!saveStorage()) {
      alert(
        "Browser storage unavailable. " +
        "Download your studies before leaving."
      );
    }

    render();
  }

  function isSaved(id) {
    return saved.some(row => row.id === id);
  }

  async function fetchText(url) {
    if(cache.has(url)) {
      return cache.get(url);
    }

    const response = await fetch(url);

    if(!response.ok) {
      throw new Error(
        "Source returned HTTP " + response.status
      );
    }

    const text = await response.text();

    cache.set(url,text);

    return text;
  }

  const hebrewFiles = [
    "Gen","Exod","Lev","Num","Deut",
    "Josh","Judg","Ruth","1Sam","2Sam",
    "1Kgs","2Kgs","1Chr","2Chr","Ezra",
    "Neh","Esth","Job","Ps","Prov",
    "Eccl","Song","Isa","Jer","Lam",
    "Ezek","Dan","Hos","Joel","Amos",
    "Obad","Jonah","Mic","Nah","Hab",
    "Zeph","Hag","Zech","Mal"
  ];

  async function loadHebrew() {
    const file = hebrewFiles[bookIndex];

    const url =
      "https://raw.githubusercontent.com/" +
      "openscriptures/morphhb/master/wlc/" +
      file + ".xml";

    const xmlText = await fetchText(url);

    const xml = new DOMParser().parseFromString(
      xmlText,
      "application/xml"
    );

    if(xml.querySelector("parsererror")) {
      throw new Error("Invalid XML response.");
    }

    const verses = Array.from(
      xml.getElementsByTagNameNS("*","verse")
    );

    const results = [];

    verses.forEach(node => {

      const id = node.getAttribute("osisID") || "";

      const parts = id.split(".");

      if(Number(parts[1]) !== Number(chapter)) {
        return;
      }

      const verseNumber = Number(parts[2]);

      if(!Number.isFinite(verseNumber)) {
        return;
      }

      const words = Array.from(
        node.getElementsByTagNameNS("*","w")
      );

      words.forEach(word => {

        const text = word.textContent.trim();

        const lemma =
          word.getAttribute("lemma") || "";

        const morph =
          word.getAttribute("morph") || "";

        const strongs = [];

        lemma.split(/[\/\s]+/).forEach(part => {

          if(/^\d+[a-z]?$/i.test(part)) {

            const digits = part.match(/^\d+/)[0];

            const id = normalizeStrong(
              "H" + digits
            );

            if(id && !strongs.includes(id)) {
              strongs.push(id);
            }
          }
        });

        results.push({
          verse:verseNumber,
          text,
          lemma,
          morph,
          strongs,
          language:
            morph.startsWith("A")
              ? "Aramaic"
              : morph.startsWith("H")
                ? "Hebrew"
                : "Hebrew/Aramaic"
        });
      });
    });

    if(!results.length) {
      throw new Error(
        "No matching tagged words found. " +
        "Source versification may differ."
      );
    }

    return results;
  }

  const greekFiles = [
    "61-Mt","62-Mk","63-Lk","64-Jn",
    "65-Ac","66-Ro","67-1Co","68-2Co",
    "69-Ga","70-Eph","71-Php","72-Col",
    "73-1Th","74-2Th","75-1Ti","76-2Ti",
    "77-Tit","78-Phm","79-Heb","80-Jas",
    "81-1Pe","82-2Pe","83-1Jn","84-2Jn",
    "85-3Jn","86-Jud","87-Re"
  ];

  async function loadGreek() {
    const file = greekFiles[bookIndex - 39];

    const url =
      "https://raw.githubusercontent.com/" +
      "morphgnt/sblgnt/master/" +
      file + "-morphgnt.txt";

    const text = await fetchText(url);

    const results = [];

    text.split(/\r?\n/).forEach(line => {

      const parts = line.trim().split(/\s+/);

      if(
        parts.length !== 7 ||
        !/^\d{6}$/.test(parts[0])
      ) {
        return;
      }

      const ch = Number(parts[0].slice(2,4));

      const v = Number(parts[0].slice(4,6));

      if(ch !== Number(chapter)) {
        return;
      }

      results.push({
        verse:v,
        text:parts[3],
        lemma:parts[6],
        morph:parts[1] + " / " + parts[2],
        strongs:[],
        language:"Greek"
      });
    });

    if(!results.length) {
      throw new Error(
        "No matching Greek words found."
      );
    }

    return results;
  }

  async function loadEnglish() {
    const url =
      "https://bible-api.com/" +
      encodeURIComponent(chapterReference()) +
      "?translation=web";

    const text = await fetchText(url);

    const data = JSON.parse(text);

    if(!Array.isArray(data.verses)) {
      throw new Error(
        "English passage unavailable."
      );
    }

    return data.verses;
  }

  async function loadPassage() {

    const request = ++loadCounter;

    englishVerses = [];
    originalWords = [];

    passageStatus = "Loading English reference text…";
    originalStatus = "Loading tagged original-language text…";

    render();

    const results = await Promise.allSettled([
      loadEnglish(),
      testament() === "OT"
        ? loadHebrew()
        : loadGreek()
    ]);

    if(request !== loadCounter) {
      return;
    }

    if(results[0].status === "fulfilled") {
      englishVerses = results[0].value;
      passageStatus = "World English Bible";
    } else {
      passageStatus =
        "English text unavailable. " +
        results[0].reason.message;
    }

    if(results[1].status === "fulfilled") {

      originalWords = results[1].value;

      originalStatus =
        testament() === "OT"
          ? "Open Scriptures Hebrew Bible — WLC"
          : "SBL Greek New Testament — MorphGNT";

    } else {

      originalStatus =
        "Original-language source unavailable. " +
        results[1].reason.message;
    }

    if(
      verse &&
      !englishVerses.some(
        row => String(row.verse) === verse
      ) &&
      !originalWords.some(
        row => String(row.verse) === verse
      )
    ) {
      verse = "";
    }

    saveStorage();

    if(view === "passage") {
      render();
    }
  }

  function decodeGreek(code) {

    const parts = code.split(" / ");

    const pos = {
      "N-":"Noun",
      "V-":"Verb",
      "A-":"Adjective",
      "RA":"Article",
      "C-":"Conjunction",
      "P-":"Preposition",
      "D-":"Adverb",
      "I-":"Interjection",
      "RP":"Personal pronoun",
      "RR":"Relative pronoun",
      "RD":"Demonstrative pronoun",
      "RI":"Interrogative pronoun",
      "RX":"Indefinite pronoun",
      "X-":"Particle"
    };

    const morph = parts[1] || "";

    const person = {
      "1":"First person",
      "2":"Second person",
      "3":"Third person"
    };

    const tense = {
      "P":"Present",
      "I":"Imperfect",
      "F":"Future",
      "A":"Aorist",
      "X":"Perfect",
      "Y":"Pluperfect"
    };

    const voice = {
      "A":"Active",
      "M":"Middle",
      "P":"Passive"
    };

    const mood = {
      "I":"Indicative",
      "D":"Imperative",
      "S":"Subjunctive",
      "O":"Optative",
      "N":"Infinitive",
      "P":"Participle"
    };

    const cases = {
      "N":"Nominative",
      "G":"Genitive",
      "D":"Dative",
      "A":"Accusative",
      "V":"Vocative"
    };

    const number = {
      "S":"Singular",
      "P":"Plural"
    };

    const gender = {
      "M":"Masculine",
      "F":"Feminine",
      "N":"Neuter"
    };

    return [
      pos[parts[0]],
      person[morph[0]],
      tense[morph[1]],
      voice[morph[2]],
      mood[morph[3]],
      cases[morph[4]],
      number[morph[5]],
      gender[morph[6]]
    ].filter(Boolean).join(" • ");
  }

  function decodeHebrew(code) {

    const stems = {
      "q":"Qal",
      "N":"Niphal",
      "p":"Piel",
      "P":"Pual",
      "h":"Hiphil",
      "H":"Hophal",
      "t":"Hithpael"
    };

    const pos = {
      "A":"Adjective",
      "C":"Conjunction",
      "D":"Adverb",
      "N":"Noun",
      "P":"Pronoun",
      "R":"Preposition",
      "S":"Suffix",
      "T":"Particle",
      "V":"Verb"
    };

    const conjugations = {
      "p":"Perfect / qatal",
      "q":"Sequential perfect",
      "i":"Imperfect / yiqtol",
      "w":"Sequential imperfect",
      "h":"Cohortative",
      "j":"Jussive",
      "v":"Imperative",
      "r":"Active participle",
      "s":"Passive participle",
      "a":"Infinitive absolute",
      "c":"Infinitive construct"
    };

    const lang = code[0];

    if(lang !== "H" && lang !== "A") {
      return "";
    }

    return code.slice(1).split("/").map(part => {

      const result = [
        lang === "A" ? "Aramaic" : "Hebrew",
        pos[part[0]]
      ];

      if(part[0] === "V" && lang === "H") {
        result.push(
          stems[part[1]],
          conjugations[part[2]]
        );
      }

      return result.filter(Boolean).join(" • ");

    }).join(" / ");
  }

  function renderPassage() {

    output.append(
      make("h3","Passage and Interlinear Study")
    );

    const controls = make(
      "div","","olControls"
    );

    const bookSelect = make("select");

    books.forEach((book,index) => {

      const option = make("option",book[0]);

      option.value = index;

      bookSelect.appendChild(option);
    });

    bookSelect.value = bookIndex;

    const chapterSelect = make("select");

    for(let i=1;i<=currentBook()[2];i++) {

      const option = make(
        "option","Chapter " + i
      );

      option.value = i;

      chapterSelect.appendChild(option);
    }

    chapterSelect.value = chapter;

    const verseSelect = make("select");

    const all = make("option","Entire chapter");

    all.value = "";

    verseSelect.appendChild(all);

    const verseNumbers = Array.from(new Set([
      ...englishVerses.map(row => Number(row.verse)),
      ...originalWords.map(row => Number(row.verse))
    ])).sort((a,b) => a-b);

    verseNumbers.forEach(number => {

      const option = make(
        "option","Verse " + number
      );

      option.value = number;

      verseSelect.appendChild(option);
    });

    verseSelect.value = verse;

    [
      ["Book",bookSelect],
      ["Chapter",chapterSelect],
      ["Verse",verseSelect]
    ].forEach(([name,control]) => {

      const label = make("label",name);

      label.appendChild(control);

      controls.appendChild(label);
    });

    output.appendChild(controls);

    bookSelect.addEventListener("change",() => {

      bookIndex = Number(bookSelect.value);

      chapter = 1;
      verse = "";

      loadPassage();
    });

    chapterSelect.addEventListener("change",() => {

      chapter = Number(chapterSelect.value);

      verse = "";

      loadPassage();
    });

    verseSelect.addEventListener("change",() => {

      verse = verseSelect.value;

      saveStorage();
      render();
    });

    actions(output,[
      button("Load passage",loadPassage),

      button("Previous chapter",() => {

        if(chapter > 1) {
          chapter--;
        } else if(bookIndex > 0) {
          bookIndex--;
          chapter = currentBook()[2];
        }

        verse = "";

        loadPassage();
      }),

      button("Next chapter",() => {

        if(chapter < currentBook()[2]) {
          chapter++;
        } else if(bookIndex < books.length-1) {
          bookIndex++;
          chapter = 1;
        }

        verse = "";

        loadPassage();
      }),

      button(
        isSaved("passage:" + reference())
          ? "Remove saved passage"
          : "Save passage",
        () => saveItem({
          id:"passage:" + reference(),
          type:"Passage",
          title:reference(),
          text:reference() + "\n" + language(),
          bookIndex,chapter,verse
        })
      )
    ]);

    const summary = make(
      "div","","olCard"
    );

    summary.style.marginTop = "15px";

    summary.append(
      make("h3",reference()),
      make("span",language(),"olTag"),
      make("p",originalStatus,"olMuted")
    );

    summary.appendChild(
      link(
        "Open passage in STEP Bible",
        stepURL()
      )
    );

    output.appendChild(summary);

    const selectedWords = originalWords.filter(
      row => !verse ||
        String(row.verse) === verse
    );

    const selectedEnglish = englishVerses.filter(
      row => !verse ||
        String(row.verse) === verse
    );

    const preview = make(
      "div","","olPanel"
    );

    preview.append(
      make("h3","English Reference Text"),
      make("p",passageStatus,"olMuted")
    );

    selectedEnglish.forEach(row => {

      const p = make(
        "div","","olVerse"
      );

      p.append(
        make("strong",String(row.verse) + " "),
        document.createTextNode(row.text)
      );

      preview.appendChild(p);
    });

    output.appendChild(preview);

    const original = make(
      "div","","olPanel"
    );

    original.append(
      make("h3","Original-Language Text"),
      make("p",originalStatus,"olMuted")
    );

    const groups = new Map();

    selectedWords.forEach(word => {

      if(!groups.has(word.verse)) {
        groups.set(word.verse,[]);
      }

      groups.get(word.verse).push(word.text);
    });

    groups.forEach((words,number) => {

      const row = make(
        "div","","olVerse"
      );

      const text = make(
        "div",
        words.join(" "),
        "olAncient"
      );

      text.style.fontSize = "25px";

      text.dir =
        testament() === "OT" ? "rtl" : "ltr";

      row.append(
        make("small","Verse " + number),
        text
      );

      original.appendChild(row);
    });

    if(testament() === "OT") {

      original.appendChild(
        make(
          "p",
          "Hebrew/Aramaic numbering follows the source edition and may differ from English verse numbering. Slash marks can indicate morphological segmentation.",
          "olLimit"
        )
      );
    }

    output.appendChild(original);

    const wordPanel = make(
      "div","","olPanel"
    );

    wordPanel.append(
      make("h3","Word-by-Word Analysis"),
      make(
        "p",
        selectedWords.length +
        " tagged words in the selection.",
        "olMuted"
      )
    );

    const filter = make("input");

    filter.placeholder =
      "Search word, lemma, Strong's number or morphology";

    wordPanel.appendChild(filter);

    const result = make("div");

    wordPanel.appendChild(result);

    function drawWords() {

      result.replaceChildren();

      const query =
        filter.value.trim().toLowerCase();

      const matched = selectedWords.filter(
        row => [
          row.text,
          row.lemma,
          row.morph,
          row.strongs.join(" ")
        ].join(" ").toLowerCase().includes(query)
      );

      const grid = make(
        "div","","olGrid"
      );

      grid.style.marginTop = "15px";

      let rendered = 0;

      function more() {

        const end = Math.min(
          rendered + 48,
          matched.length
        );

        for(let i=rendered;i<end;i++) {

          const word = matched[i];

          const card = make(
            "article","","olCard"
          );

          const wordText = make(
            "div",
            word.text,
            "olWord olAncient"
          );

          wordText.dir =
            word.language === "Greek"
              ? "ltr" : "rtl";

          card.append(
            wordText,
            make(
              "span",
              "Verse " + word.verse,
              "olTag"
            )
          );

          field(
            card,
            word.language === "Greek"
              ? "Dictionary lemma"
              : "Source lemma code",
            word.lemma || "Not supplied"
          );

          field(
            card,
            "Language",
            word.language
          );

          field(
            card,
            "Morphology code",
            word.morph || "Not supplied"
          );

          const explanation =
            word.language === "Greek"
              ? decodeGreek(word.morph)
              : decodeHebrew(word.morph);

          if(explanation) {
            field(
              card,
              "Decoded features",
              explanation
            );
          }

          word.strongs.forEach(id => {

            const p = make("p");

            p.appendChild(
              link(
                id + " — lexical entry",
                strongURL(id)
              )
            );

            const match = vocabulary.find(
              item =>
                normalizeStrong(item[0]) === id
            );

            if(match) {
              p.appendChild(
                document.createTextNode(
                  " • " + match[4]
                )
              );
            }

            card.appendChild(p);
          });

          if(word.language === "Greek") {

            card.appendChild(
              link(
                "Research Greek lemma in Logeion",
                "https://logeion.uchicago.edu/" +
                encodeURIComponent(word.lemma)
              )
            );
          }

          const note = [
            reference(),
            "Verse " + word.verse,
            "Word: " + word.text,
            "Lemma: " + word.lemma,
            "Morphology: " + word.morph,
            "Source: " + originalStatus
          ].join("\n");

          actions(card,[
            button(
              "Copy word record",
              () => copyText(note)
            )
          ]);

          grid.appendChild(card);
        }

        rendered = end;

        moreButton.hidden =
          rendered >= matched.length;

        count.textContent =
          "Showing " + rendered +
          " of " + matched.length + " words";
      }

      const count = make(
        "p","","olMuted"
      );

      const moreButton = button(
        "Show more words",
        more
      );

      result.append(
        count,grid,moreButton
      );

      more();

      if(!matched.length) {
        result.appendChild(
          make(
            "p",
            "No matching tagged words available."
          )
        );
      }
    }

    filter.addEventListener("input",drawWords);

    drawWords();

    output.appendChild(wordPanel);

    actions(output,[
      button("Download passage analysis",() => {

        const report = [
          "DESERTBIBLE ORIGINAL LANGUAGES",
          reference(),
          language(),
          originalStatus,
          "",
          ...selectedWords.map(word =>
            [
              "Verse " + word.verse,
              word.text,
              word.lemma,
              word.morph,
              word.strongs.join(", ")
            ].join("\t")
          ),
          "",
          "Research sources:",
          "https://github.com/openscriptures/morphhb",
          "https://github.com/morphgnt/sblgnt",
          "https://www.stepbible.org/"
        ].join("\n");

        download(
          report,
          "DesertBible-original-language-study.txt"
        );
      })
    ]);

    output.appendChild(
      make(
        "p",
        "English text and tagged words are displayed by verse; they are not automatically aligned word for word. The morphology decoder expands selected common features. The original source codes remain visible for verification.",
        "olLimit"
      )
    );
  }

  function renderLexicon() {

    output.append(
      make("h3","Lexical Research"),

      make(
        "p",
        "Explore selected vocabulary and look up additional entries by Strong's number."
      )
    );

    const controls = make(
      "div","","olControls"
    );

    const search = make("input");

    search.placeholder =
      "Search love, logos, hesed, H2617...";

    const lang = make("select");

    [
      "All languages",
      "Hebrew",
      "Greek"
    ].forEach(value => {

      const option = make("option",value);

      option.value = value;

      lang.appendChild(option);
    });

    controls.append(search,lang);

    output.appendChild(controls);

    const lookup = make(
      "div","","olCard"
    );

    lookup.append(
      make("h4","Full Strong's Reference Lookup")
    );

    const strongInput = make("input");

    strongInput.placeholder =
      "Enter H3068 or G3056";

    const status = make(
      "p","","olMuted"
    );

    lookup.append(strongInput,status);

    actions(lookup,[
      button("Open lexical entry",() => {

        const id = normalizeStrong(
          strongInput.value
        );

        if(!id) {
          status.textContent =
            "Enter H or G followed by a valid Strong's number.";
          return;
        }

        status.textContent =
          "Opening reference entry " + id;

        window.open(
          strongURL(id),
          "_blank",
          "noopener,noreferrer"
        );
      }),

      button("Open STEP Bible",() => {

        window.open(
          "https://www.stepbible.org/",
          "_blank",
          "noopener,noreferrer"
        );
      })
    ]);

    output.appendChild(lookup);

    const results = make("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const query =
        search.value.trim().toLowerCase();

      const matching = vocabulary.filter(
        row =>
          (
            lang.value === "All languages" ||
            row[1] === lang.value
          ) &&
          (
            !query ||
            row.join(" ").toLowerCase().includes(query) ||
            (
              normalizeStrong(query) &&
              normalizeStrong(query) ===
                normalizeStrong(row[0])
            )
          )
      );

      results.appendChild(
        make(
          "p",
          matching.length +
          " selected vocabulary entries",
          "olMuted"
        )
      );

      const grid = make(
        "div","","olGrid"
      );

      matching.forEach(row => {

        const card = make(
          "article","","olCard"
        );

        const word = make(
          "div",
          row[2],
          "olWord olAncient"
        );

        word.dir =
          row[1] === "Hebrew"
            ? "rtl" : "ltr";

        card.append(
          make("span",row[0],"olTag"),
          word,
          make("h3",row[3]),
          make("p",row[4])
        );

        field(card,"Language",row[1]);

        field(card,"Biblical examples",row[5]);

        card.appendChild(
          make("p",row[6],"olLimit")
        );

        card.appendChild(
          link(
            "Compare external lexical entry",
            strongURL(row[0])
          )
        );

        const id = "lexicon:" + row[0];

        actions(card,[
          button(
            isSaved(id)
              ? "Remove saved word"
              : "Save word",
            () => saveItem({
              id,
              type:"Vocabulary",
              title:row[2] + " — " + row[3],
              text:row.join("\n")
            })
          ),

          button(
            "Copy lexical note",
            () => copyText(row.join("\n"))
          )
        ]);

        grid.appendChild(card);
      });

      results.appendChild(grid);

      if(!matching.length) {
        results.appendChild(
          make(
            "p",
            "No matching curated entry. Use the Strong's lookup above to investigate additional vocabulary."
          )
        );
      }
    }

    search.addEventListener("input",draw);

    lang.addEventListener("change",draw);

    draw();

    output.appendChild(
      make(
        "p",
        "These vocabulary summaries are editorial learning notes, not exhaustive dictionary articles or quotations from a particular scholar.",
        "olLimit"
      )
    );
  }

  function renderGrammar() {

    output.append(
      make("h3","Grammar and Morphology"),

      make(
        "p",
        "Explore grammatical concepts with examples and interpretive limitations."
      )
    );

    const select = make("select");

    [
      "All languages",
      "Hebrew",
      "Aramaic",
      "Greek"
    ].forEach(language => {

      const option = make("option",language);

      option.value = language;

      select.appendChild(option);
    });

    const search = make("input");

    search.placeholder =
      "Search aorist, Qal, genitive...";

    const controls = make(
      "div","","olControls"
    );

    controls.append(select,search);

    output.appendChild(controls);

    const results = make("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const query =
        search.value.toLowerCase().trim();

      const grid = make(
        "div","","olGrid"
      );

      grammar.filter(row =>
        (
          select.value === "All languages" ||
          row[0] === select.value
        ) &&
        (
          !query ||
          row.join(" ").toLowerCase().includes(query)
        )
      ).forEach(row => {

        const card = make(
          "div","","olCard"
        );

        card.append(
          make("span",row[0],"olTag"),
          make("h3",row[1]),
          make("p",row[2]),
          make("p",row[3],"olAncient"),
          make("p",row[4],"olLimit")
        );

        grid.appendChild(card);
      });

      if(!grid.childElementCount) {
        grid.appendChild(
          make("p","No matching grammar topics.")
        );
      }

      results.appendChild(grid);
    }

    select.addEventListener("change",draw);

    search.addEventListener("input",draw);

    draw();

    output.appendChild(
      link(
        "Consult full morphology code documentation",
        "https://github.com/STEPBible/STEPBible-Data"
      )
    );
  }

  function renderAlphabet() {

    output.append(
      make("h3","Biblical Language Alphabets")
    );

    const sections = [
      [
        "Hebrew and Biblical Aramaic",
        "The biblical manuscript traditions use a related square-script alphabet. Final letter forms appear at the ends of words.",
        hebrewAlphabet,
        "rtl"
      ],
      [
        "Greek",
        "The Greek alphabet contains 24 letters. Sigma has a distinct lowercase final form.",
        greekAlphabet,
        "ltr"
      ]
    ];

    sections.forEach(section => {

      const panel = make(
        "div","","olPanel"
      );

      panel.append(
        make("h3",section[0]),
        make("p",section[1])
      );

      const grid = make(
        "div","","olAlphabet"
      );

      grid.dir = section[3];

      section[2].forEach(row => {

        const card = make(
          "div","","olLetter"
        );

        card.dir = "ltr";

        card.append(
          make("strong",row[0],"olAncient"),
          make("div",row[1]),
          make("small",row[2],"olMuted")
        );

        grid.appendChild(card);
      });

      panel.appendChild(grid);

      output.appendChild(panel);
    });

    output.appendChild(
      make(
        "p",
        "The Latin-letter equivalents are simplified scholarly transliterations, not recordings of ancient pronunciation. Hebrew vowel systems and Greek pronunciation changed over time, and modern teaching traditions differ.",
        "olLimit"
      )
    );
  }

  function renderTexts() {

    const traditions = [
      [
        "Masoretic Text",
        "The received Hebrew textual tradition preserved with vowel points, accents and textual annotations by Masoretic scribes.",
        "The surviving medieval codices preserve a much older textual tradition.",
        "https://www.aleppocodex.org/"
      ],
      [
        "Westminster Leningrad Codex",
        "A digital representation of the Hebrew Bible associated with the Leningrad Codex, dated 1008/1009 CE.",
        "A manuscript-based edition, not a direct copy of the original biblical autographs.",
        "https://github.com/openscriptures/morphhb"
      ],
      [
        "Dead Sea Scrolls",
        "Ancient Jewish manuscripts preserving biblical and nonbiblical writings in Hebrew, Aramaic and Greek.",
        "The manuscripts exhibit textual diversity and vary considerably in completeness.",
        "https://www.deadseascrolls.org.il/"
      ],
      [
        "Samaritan Pentateuch",
        "A distinct textual tradition of the Torah preserved by the Samaritan community.",
        "Its differences from the Masoretic Text include both shared ancient readings and distinctive arrangements.",
        "https://www.stepbible.org/"
      ],
      [
        "Septuagint",
        "Ancient Greek translations of Jewish Scriptures produced and transmitted over an extended period.",
        "The individual books differ in translation technique and textual history.",
        "https://www.stepbible.org/"
      ],
      [
        "Aramaic Targums",
        "Aramaic translations and interpretive renderings of Jewish Scriptures.",
        "Their expansions and interpretive features must be distinguished from the Hebrew base text.",
        "https://www.sefaria.org/"
      ],
      [
        "SBL Greek New Testament",
        "A modern critical Greek New Testament edition edited by Michael W. Holmes.",
        "It is an editorially established text rather than a transcription of one manuscript.",
        "https://sblgnt.com/"
      ],
      [
        "Nestle-Aland and UBS",
        "Modern critical Greek New Testament editions based on comparison of textual witnesses.",
        "Their editorial decisions and apparatuses require specialist interpretation.",
        "https://www.die-bibel.de/"
      ],
      [
        "Byzantine Textual Tradition",
        "A major tradition represented by many Greek New Testament manuscripts.",
        "Manuscript numerical superiority alone does not determine the earliest recoverable reading.",
        "https://ntvmr.uni-muenster.de/"
      ],
      [
        "Textus Receptus",
        "A family of early printed Greek New Testament editions.",
        "The editions are not identical and should not be treated as one ancient manuscript.",
        "https://www.stepbible.org/"
      ],
      [
        "Codex Sinaiticus",
        "A fourth-century Greek biblical manuscript preserving the complete New Testament.",
        "Its corrections and textual readings are historical witnesses requiring comparison.",
        "https://www.codexsinaiticus.org/"
      ],
      [
        "Codex Vaticanus",
        "A fourth-century Greek manuscript containing much of the Christian Bible.",
        "Its surviving contents are incomplete and represent one important textual witness.",
        "https://digi.vatlib.it/view/MSS_Vat.gr.1209"
      ]
    ];

  // DESERTBIBLE — Unified Textual Traditions

    if (window.DesertBibleDatabase) {

      traditions.forEach(entry => {

        const id = "OL-TEXT-" +
          entry[0].toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");

        if (window.DesertBibleDatabase.get(id)) {
          return;
        }

        window.DesertBibleDatabase.register({
          id,
          title: entry[0],
          category: "Original languages",
          description: entry[1],
          limitations: entry[2],
          evidenceType: "Biblical textual tradition",
          passages: [],
          citations: [{
            title: `${entry[0]} — Research resource`,
            url: entry[3]
          }]
        });

      });

    }

    // END — Unified Textual Traditions


    
    output.append(
      make("h3","Textual Traditions"),

      make(
        "p",
        "Explore the distinction between manuscripts, translations, textual traditions and scholarly editions."
      )
    );

    const grid = make(
      "div","","olGrid"
    );

    traditions.forEach(row => {

      const card = make(
        "article","","olCard"
      );

      card.append(
        make("h3",row[0]),
        make("p",row[1]),
        make("p",row[2],"olLimit"),
        link("Explore research resource",row[3])
      );

      grid.appendChild(card);
    });

    output.appendChild(grid);
  }

  function renderLibrary() {

    output.append(
      make("h3","Original Languages Research Library")
    );

    const search = make("input");

    search.placeholder =
      "Search Hebrew, Greek, lexicons, manuscripts...";

    output.appendChild(search);

    const results = make("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const query =
        search.value.toLowerCase().trim();

      resources.filter(row =>
        Object.values(row).join(" ")
          .toLowerCase().includes(query)
      ).forEach(resource => {

        const entry = make(
          "div","","olEntry"
        );

        entry.append(
          make("span",resource.type,"olTag"),
          make("h3",resource.name),
          make("p",resource.description),
          link(
            "Open research resource",
            resource.url
          )
        );

        results.appendChild(entry);
      });

      if(!results.childElementCount) {
        results.appendChild(
          make("p","No matching resources.")
        );
      }
    }

    search.addEventListener("input",draw);

    draw();
  }

  function renderSaved() {

    output.append(
      make("h3","Saved Language Studies")
    );

    if(!saved.length) {

      output.appendChild(
        make(
          "p",
          "No saved studies yet. Save passages or vocabulary entries to build your research collection."
        )
      );

      return;
    }

    saved.forEach(item => {

      const card = make(
        "div","","olEntry"
      );

      card.append(
        make("span",item.type,"olTag"),
        make("h3",item.title),
        make("p",item.text)
      );

      const buttons = [
        button(
          "Remove",
          () => saveItem(item)
        ),

        button(
          "Copy",
          () => copyText(item.text)
        )
      ];

      if(
        item.type === "Passage" &&
        books[item.bookIndex]
      ) {

        buttons.unshift(
          button("Open passage",() => {

            bookIndex = item.bookIndex;
            chapter = item.chapter;
            verse = item.verse;

            view = "passage";

            loadPassage();
          })
        );
      }

      actions(card,buttons);

      output.appendChild(card);
    });

    actions(output,[
      button("Download saved studies",() => {

        download(
          saved.map(item =>
            item.title + "\n" + item.text
          ).join("\n\n================\n\n"),

          "DesertBible-saved-language-studies.txt"
        );
      })
    ]);
  }

  function renderNotes() {

    output.append(
      make("h3","Language Research Notebook"),

      make(
        "p",
        "Record lexical observations, grammatical questions, translation comparisons and manuscript research."
      )
    );

    const textarea = make("textarea");

    textarea.value = notes;

    textarea.placeholder =
      "Write your research notes...";

    textarea.addEventListener("input",() => {
      notes = textarea.value;
    });

    output.appendChild(textarea);

    const status = make(
      "p","","olMuted"
    );

    actions(output,[
      button("Save notebook",() => {

        status.textContent = saveStorage()
          ? "Notebook saved on this device."
          : "Browser storage unavailable. Download your notes.";
      }),

      button("Download notebook",() => {

        download(
          notes,
          "DesertBible-language-notebook.txt"
        );
      })
    ]);

    output.append(
      status,
      make(
        "p",
        "Saved studies and notes are stored locally in this browser.",
        "olMuted"
      )
    );
  }

  function render() {

    output.replaceChildren();

    root.querySelectorAll(
      "[data-tab]"
    ).forEach(node => {

      const active =
        node.dataset.tab === view;

      node.classList.toggle(
        "olActive",active
      );

      node.setAttribute(
        "aria-pressed",String(active)
      );
    });

    if(view === "passage") {
      renderPassage();
    }

    if(view === "lexicon") {
      renderLexicon();
    }

    if(view === "grammar") {
      renderGrammar();
    }

    if(view === "alphabet") {
      renderAlphabet();
    }

    if(view === "texts") {
      renderTexts();
    }

    if(view === "library") {
      renderLibrary();
    }

    if(view === "saved") {
      renderSaved();
    }

    if(view === "notes") {
      renderNotes();
    }
  }

  $("olResourceCount").textContent =
    resources.length;

  root.querySelectorAll(
    "[data-tab]"
  ).forEach(node => {

    node.addEventListener("click",() => {

      view = node.dataset.tab;

      render();
    });
  });

  $("olClose").addEventListener("click",() => {

    loadCounter++;

    workspace.remove();
  });

  loadPassage();

  workspace.scrollIntoView({
    behavior:"smooth",
    block:"start"
  });
}

function openArchaeology(workspace) {
  "use strict";

  const sources = {
    bm: [
      "British Museum",
      "https://www.britishmuseum.org/collection"
    ],
    louvre: [
      "Louvre Collections",
      "https://collections.louvre.fr/"
    ],
    israel: [
      "Israel Museum",
      "https://www.imj.org.il/en"
    ],
    iaa: [
      "Israel Antiquities Authority",
      "https://www.antiquities.org.il/"
    ],
    isac: [
      "Institute for the Study of Ancient Cultures",
      "https://isac.uchicago.edu/"
    ],
    oracc: [
      "Open Richly Annotated Cuneiform Corpus",
      "https://oracc.museum.upenn.edu/"
    ],
    rinap: [
      "Royal Inscriptions of the Neo-Assyrian Period",
      "https://oracc.museum.upenn.edu/rinap/"
    ],
    cdli: [
      "Cuneiform Digital Library Initiative",
      "https://cdli.earth/"
    ],
    dss: [
      "Dead Sea Scrolls Digital Library",
      "https://www.deadseascrolls.org.il/"
    ],
    imjdss: [
      "Israel Museum Digital Dead Sea Scrolls",
      "https://dss.collections.imj.org.il/"
    ],
    asor: [
      "American Society of Overseas Research",
      "https://www.asor.org/"
    ],
    bas: [
      "Biblical Archaeology Society",
      "https://www.biblicalarchaeology.org/"
    ],
    odyssey: [
      "Bible Odyssey",
      "https://www.bibleodyssey.org/"
    ],
    met: [
      "Metropolitan Museum of Art",
      "https://www.metmuseum.org/art/collection"
    ],
    penn: [
      "Penn Museum Collections",
      "https://www.penn.museum/collections/"
    ],
    unesco: [
      "UNESCO World Heritage Centre",
      "https://whc.unesco.org/"
    ],
    hadashot: [
      "Excavations and Surveys in Israel",
      "https://www.hadashot-esi.org.il/"
    ],
    jjar: [
      "Jerusalem Journal of Archaeology",
      "https://jjar.huji.ac.il/"
    ],
    telDan: [
      "Jewish Museum — Tel Dan Stele",
      "https://thejewishmuseum.org/wp-content/uploads/2025/07/JM_Collection_Tel_Dan_Section_Text_FINAL-2.pdf"
    ],
    danStudy: [
      "Michael Langlois — Tel Dan Inscription after 30 Years",
      "https://ngsba.org/wp-content/uploads/2025/03/Langlois-2024-Tel-Dan-Inscription-IEJ-74-2.pdf"
    ],
    inscriptions: [
      "BAS — Ancient Inscriptions",
      "https://library.biblicalarchaeology.org/collections/ancient-inscriptions/"
    ],
    bibleinterp: [
      "The Bible and Interpretation",
      "https://bibleinterp.arizona.edu/"
    ],
    edh: [
      "Epigraphic Database Heidelberg",
      "https://edh.ub.uni-heidelberg.de/"
    ],
    perseus: [
      "Perseus Digital Library",
      "https://www.perseus.tufts.edu/"
    ],
    pum: [
      "Papyri.info",
      "https://papyri.info/"
    ]
  };

  const evidence = {
    direct: {
      title:"Direct historical attestation",
      description:
        "An inscription or material record explicitly identifies a relevant person, population, dynasty, place or event."
    },
    material: {
      title:"Material corroboration",
      description:
        "Physical remains support a particular historical circumstance, although identification or dating may require interpretation."
    },
    context: {
      title:"Historical context",
      description:
        "Evidence illuminates the culture, institutions or environment associated with biblical literature without independently establishing its narratives."
    },
    textual: {
      title:"Textual witness",
      description:
        "A physical manuscript or inscription preserves a reading or textual tradition relevant to biblical literature."
    },
    disputed: {
      title:"Disputed identification",
      description:
        "The archaeological remains are real, but their association with a specific biblical person, event or chronology remains contested."
    }
  };

  /*
    RECORD STRUCTURE

    ID, title, date, sorting year, region,
    findspot, physical type, evidence category,
    biblical references, description,
    significance, limitations, sources,
    image search terms
  */

  const records = [

    [
      "ARC-001",
      "Merneptah Stele",
      "c. 1208 BCE",
      -1208,
      "Egypt",
      "Thebes, Egypt",
      "Royal inscription",
      "direct",
      ["Exodus","Joshua","Judges"],
      "An Egyptian royal victory monument from the reign of Pharaoh Merneptah. Its account of campaigns includes a population identified as Israel.",
      "Provides the earliest generally accepted extra-biblical reference to Israel and places a group bearing that name in Canaan by the late thirteenth century BCE.",
      "Does not establish the date, route or historical details of the Exodus or Israelite settlement narratives.",
      ["met","isac","bas"],
      "Merneptah Stele"
    ],

    [
      "ARC-002",
      "Tel Dan Stele",
      "9th century BCE",
      -850,
      "Levant",
      "Tel Dan",
      "Royal inscription",
      "direct",
      ["2 Samuel 7","1 Kings 12","2 Kings 8","2 Kings 9"],
      "Fragments of an Aramaic victory inscription recovered during excavations in 1993 and 1994. The monument is commonly associated with an Aramean ruler, probably Hazael.",
      "The widely accepted reading House of David provides important evidence for a Judahite royal dynasty associated with the name David.",
      "The monument does not establish the size of David's kingdom or verify every event in Samuel. Its account of royal deaths differs from the account in 2 Kings 9.",
      ["telDan","danStudy","israel"],
      "Tel Dan Stele"
    ],

    [
      "ARC-003",
      "Mesha Stele",
      "9th century BCE",
      -840,
      "Levant",
      "Dhiban, Jordan",
      "Royal inscription",
      "direct",
      ["2 Kings 3","1 Kings 16"],
      "A Moabite royal monument recording the achievements of King Mesha and conflict with Israel following the period of Omride rule.",
      "Independently attests Mesha, Omri and political conflict between Moab and Israel.",
      "The inscription presents Moab's royal perspective. Proposed readings of damaged passages remain debated.",
      ["louvre","inscriptions"],
      "Mesha Stele Louvre"
    ],

    [
      "ARC-004",
      "Black Obelisk of Shalmaneser III",
      "c. 825 BCE",
      -825,
      "Mesopotamia",
      "Nimrud, Iraq",
      "Royal monument",
      "direct",
      ["2 Kings 9","2 Kings 10"],
      "An Assyrian monument containing reliefs and inscriptions describing tribute from foreign rulers, including Jehu of Israel.",
      "Provides independent evidence for Jehu and Israel's relationship with Assyrian imperial power. The tribute episode is conventionally dated to 841 BCE.",
      "The kneeling figure may represent Jehu or his envoy. The title associating Jehu with Omri does not establish biological descent.",
      ["bm","oracc"],
      "Black Obelisk Shalmaneser III"
    ],

    [
      "ARC-005",
      "Kurkh Monolith of Shalmaneser III",
      "853 BCE",
      -853,
      "Mesopotamia",
      "Kurkh, southeastern Türkiye",
      "Royal inscription",
      "direct",
      ["1 Kings 16","1 Kings 20","1 Kings 22"],
      "An Assyrian royal inscription describing the Battle of Qarqar and naming Ahab of Israel among members of an opposing coalition.",
      "Provides an important chronological anchor for Ahab and the international politics of ninth-century BCE Israel.",
      "The reported military numbers may reflect royal exaggeration. The biblical narratives do not describe the battle itself.",
      ["bm","oracc"],
      "Kurkh Monolith Shalmaneser"
    ],

    [
      "ARC-006",
      "Taylor Prism of Sennacherib",
      "691 BCE",
      -691,
      "Mesopotamia",
      "Nineveh, Iraq",
      "Clay inscription",
      "direct",
      ["2 Kings 18","2 Kings 19","Isaiah 36","Isaiah 37","Micah 1"],
      "A clay prism preserving Sennacherib's annals, including his campaign against Judah in 701 BCE.",
      "Identifies Hezekiah, describes Assyrian conquest of Judahite settlements and records the containment of Hezekiah in Jerusalem.",
      "The annals do not claim the capture of Jerusalem. Their tribute figures differ from the biblical account. They cannot establish supernatural explanations.",
      ["bm","rinap"],
      "Taylor Prism Sennacherib"
    ],

    [
      "ARC-007",
      "Lachish Reliefs",
      "Early 7th century BCE",
      -690,
      "Mesopotamia",
      "Southwest Palace, Nineveh",
      "Stone relief",
      "direct",
      ["2 Kings 18","Isaiah 36","Micah 1:13"],
      "Assyrian palace reliefs depicting the siege and capture of Lachish during Sennacherib's campaign of 701 BCE.",
      "Provide visual and inscriptional evidence for the conquest of a major Judahite city.",
      "Royal victory imagery is selective and propagandistic. The reliefs do not establish Micah's precise composition date.",
      ["bm","rinap"],
      "Lachish reliefs British Museum"
    ],

    [
      "ARC-008",
      "Lachish Siege Ramp",
      "Associated with 701 BCE",
      -701,
      "Levant",
      "Tel Lachish",
      "Military architecture",
      "material",
      ["2 Kings 18","Isaiah 36","Micah 1:13"],
      "Physical remains of siege works associated with the Assyrian attack on Lachish.",
      "Complement the Assyrian reliefs and the archaeological destruction of the Judahite city.",
      "Reconstruction of the siege relies on excavation data and comparison with Assyrian evidence.",
      ["iaa","asor","bas"],
      "Lachish Assyrian siege ramp"
    ],

    [
      "ARC-009",
      "Siloam Inscription",
      "Late 8th century BCE",
      -700,
      "Levant",
      "Jerusalem",
      "Engineering inscription",
      "material",
      ["2 Kings 20:20","2 Chronicles 32:30"],
      "A Hebrew inscription discovered within the Siloam Tunnel in 1880, describing the meeting of workers excavating the tunnel.",
      "Provides evidence for ancient Judahite water engineering and literacy.",
      "The text does not identify Hezekiah by name. The attribution and precise construction chronology depend on additional evidence.",
      ["jjar","inscriptions"],
      "Siloam Inscription"
    ],

    [
      "ARC-010",
      "Ketef Hinnom Silver Amulets",
      "Late 7th–early 6th century BCE",
      -600,
      "Levant",
      "Jerusalem",
      "Inscribed amulet",
      "textual",
      ["Numbers 6:24-26","Deuteronomy 7:9"],
      "Two small inscribed silver amulets recovered from a burial complex in 1979.",
      "Preserve blessings with close parallels to biblical priestly blessing traditions and provide evidence for their antiquity.",
      "They are not complete biblical manuscripts and cannot establish the date of composition of the entire Pentateuch.",
      ["israel","jjar"],
      "Ketef Hinnom silver scrolls"
    ],

    [
      "ARC-011",
      "Lachish Letters",
      "Early 6th century BCE",
      -588,
      "Levant",
      "Tel Lachish",
      "Inscribed pottery",
      "context",
      ["Jeremiah 34","Jeremiah 37","2 Kings 25"],
      "Hebrew letters written on pottery fragments associated with the final decades of the Judahite monarchy.",
      "Illuminate military communication, literacy and political conditions before the Babylonian destruction of Judah.",
      "The letters do not directly identify every event or official described in Jeremiah.",
      ["bm","iaa"],
      "Lachish letters ostraca"
    ],

    [
      "ARC-012",
      "Samaria Ostraca",
      "8th century BCE",
      -780,
      "Levant",
      "Samaria",
      "Administrative inscription",
      "context",
      ["1 Kings 16","Amos","Hosea","Micah 1"],
      "Inscribed pottery fragments recording deliveries of commodities including wine and oil.",
      "Provide evidence for administration, personal names and economic organization in the northern kingdom.",
      "They do not independently establish the specific injustices condemned by the prophets.",
      ["isac","bas"],
      "Samaria ostraca"
    ],

    [
      "ARC-013",
      "Kuntillet Ajrud Inscriptions",
      "Early 8th century BCE",
      -790,
      "Levant",
      "Northeastern Sinai",
      "Religious inscription",
      "context",
      ["Deuteronomy 6","1 Kings 18","Hosea"],
      "Inscriptions and drawings from a desert site containing religious expressions involving Yahweh and references to asherah.",
      "Illuminate the diversity of religious practice within the broader Israelite cultural environment.",
      "The meaning of asherah and its relationship to the drawings and religious expressions remain debated.",
      ["asor","bibleinterp"],
      "Kuntillet Ajrud inscriptions"
    ],

    [
      "ARC-014",
      "Deir Alla Inscription",
      "c. 800 BCE",
      -800,
      "Levant",
      "Deir Alla, Jordan",
      "Plaster inscription",
      "direct",
      ["Numbers 22","Numbers 23","Numbers 24"],
      "A fragmentary wall inscription referring to Balaam son of Beor as a visionary figure.",
      "Demonstrates that traditions about a figure sharing Balaam's name and patronymic circulated outside biblical literature.",
      "Does not independently establish the events of Numbers or the historical identity of the two literary figures.",
      ["asor","bas"],
      "Deir Alla Balaam inscription"
    ],

    [
      "ARC-015",
      "Shoshenq I Bubastite Portal",
      "Late 10th century BCE",
      -925,
      "Egypt",
      "Karnak, Egypt",
      "Monumental inscription",
      "material",
      ["1 Kings 14:25-26","2 Chronicles 12"],
      "An Egyptian monumental record associated with Shoshenq I and a campaign into the southern Levant.",
      "Provides external evidence for Egyptian military activity during the period conventionally associated with biblical Shishak.",
      "The surviving list does not unambiguously record the plundering of Jerusalem or the temple treasures.",
      ["isac","met"],
      "Shoshenq Bubastite Portal Karnak"
    ],

    [
      "ARC-016",
      "Amarna Letters",
      "14th century BCE",
      -1350,
      "Egypt",
      "Tell el-Amarna",
      "Cuneiform tablets",
      "context",
      ["Genesis","Exodus","Joshua","Judges"],
      "Diplomatic correspondence between Egypt and rulers throughout the ancient Near East, much of it written in Akkadian.",
      "Illuminates Late Bronze Age city-states, diplomacy, political instability and Egyptian influence in Canaan.",
      "The references to Habiru cannot automatically be equated with biblical Hebrews or the Israelite conquest.",
      ["bm","louvre","cdli"],
      "Amarna letters clay tablets"
    ],

    [
      "ARC-017",
      "Code of Hammurabi",
      "18th century BCE",
      -1750,
      "Mesopotamia",
      "Susa, Iran",
      "Legal monument",
      "context",
      ["Exodus 21","Exodus 22","Deuteronomy 19"],
      "A Babylonian royal law collection inscribed on a monumental stone stele and later transported to Susa.",
      "Provides comparative evidence for legal traditions, social distinctions and judicial principles of the ancient Near East.",
      "Similar laws do not by themselves establish direct literary borrowing or Mosaic authorship.",
      ["louvre","oracc"],
      "Code of Hammurabi stele"
    ],

    [
      "ARC-018",
      "Gilgamesh Flood Tablet",
      "7th century BCE copy",
      -650,
      "Mesopotamia",
      "Nineveh, Iraq",
      "Literary tablet",
      "context",
      ["Genesis 6","Genesis 7","Genesis 8","Genesis 9"],
      "A cuneiform tablet preserving the flood narrative in Tablet XI of the Epic of Gilgamesh.",
      "Provides important comparative material for ancient Near Eastern flood literature.",
      "Literary similarities cannot establish the geographical extent or historicity of the biblical flood.",
      ["bm","oracc"],
      "Gilgamesh flood tablet"
    ],

    [
      "ARC-019",
      "Atrahasis Tablets",
      "Old Babylonian period",
      -1650,
      "Mesopotamia",
      "Mesopotamia",
      "Literary tablet",
      "context",
      ["Genesis 1","Genesis 2","Genesis 6"],
      "Cuneiform witnesses to an ancient Mesopotamian composition concerning humanity, divine conflict and a flood.",
      "Provide comparative literary evidence for ancient creation and flood traditions.",
      "Comparison must distinguish literary parallels from demonstrable historical dependence.",
      ["bm","cdli"],
      "Atrahasis cuneiform tablets"
    ],

    [
      "ARC-020",
      "Babylonian Chronicle",
      "Records events of 605–594 BCE",
      -597,
      "Mesopotamia",
      "Babylonia",
      "Historical tablet",
      "direct",
      ["2 Kings 24","Jeremiah 24","Daniel 1"],
      "A Babylonian chronicle recording events from Nebuchadnezzar II's reign, including the capture of Jerusalem in 597 BCE.",
      "Provides a major external chronological anchor for Babylonian intervention in Judah and the installation of a replacement ruler.",
      "This surviving tablet does not provide a complete account of the later destruction of Jerusalem in 586 BCE.",
      ["bm","cdli"],
      "Babylonian Chronicle Jerusalem 597"
    ],

    [
      "ARC-021",
      "Jehoiachin Ration Tablets",
      "Early 6th century BCE",
      -590,
      "Mesopotamia",
      "Babylon",
      "Administrative tablets",
      "direct",
      ["2 Kings 24","2 Kings 25:27-30","Jeremiah 52"],
      "Babylonian administrative records documenting provisions allocated to Jehoiachin, king of Judah, and members of his household.",
      "Independently attest the presence of a Judahite king and his family in Babylonian exile.",
      "They do not describe every aspect of his imprisonment, release or subsequent life.",
      ["cdli","isac","inscriptions"],
      "Jehoiachin ration tablets"
    ],

    [
      "ARC-022",
      "Cyrus Cylinder",
      "539–538 BCE",
      -539,
      "Mesopotamia",
      "Babylon",
      "Royal inscription",
      "context",
      ["Ezra 1","Isaiah 44","Isaiah 45","2 Chronicles 36"],
      "A Babylonian foundation inscription issued after Cyrus II conquered Babylon.",
      "Illuminates Persian royal restoration policies and religious legitimization in the context of the return from exile.",
      "Does not explicitly mention Judah, Jerusalem or the biblical decree concerning the Jerusalem temple.",
      ["bm","oracc"],
      "Cyrus Cylinder"
    ],

    [
      "ARC-023",
      "Nabonidus Chronicle",
      "Records events of the 6th century BCE",
      -539,
      "Mesopotamia",
      "Babylonia",
      "Historical tablet",
      "direct",
      ["Daniel 5","Ezra 1"],
      "A Babylonian chronicle describing events during the reign of Nabonidus and the Persian conquest of Babylon.",
      "Provides external historical context for the transition from Babylonian to Persian rule.",
      "Does not independently attest Daniel's banquet narrative or resolve every chronological question in Daniel.",
      ["bm","cdli"],
      "Nabonidus Chronicle"
    ],

    [
      "ARC-024",
      "Nabonidus Cylinders",
      "6th century BCE",
      -550,
      "Mesopotamia",
      "Ur and other Babylonian sites",
      "Royal inscription",
      "direct",
      ["Daniel 5"],
      "Royal inscriptions of Nabonidus, including examples naming his son Belshazzar.",
      "Establish the historical existence of Belshazzar and his relationship to the Babylonian royal household.",
      "Belshazzar's precise political status and Daniel's literary presentation require separate analysis.",
      ["bm","oracc"],
      "Nabonidus cylinder Belshazzar"
    ],

    [
      "ARC-025",
      "Al-Yahudu Tablets",
      "6th–5th centuries BCE",
      -550,
      "Mesopotamia",
      "Babylonia; exact findspots uncertain",
      "Administrative tablets",
      "material",
      ["Jeremiah 29","Ezekiel","Ezra"],
      "Cuneiform documents recording economic and legal activities involving Judean communities in Babylonia.",
      "Provide evidence for daily life, settlement and economic integration among Judean exiles and their descendants.",
      "Many tablets lack documented excavation provenance. They should not be used to identify particular biblical exiles without additional evidence.",
      ["cdli","isac"],
      "Al Yahudu cuneiform tablets"
    ],

    [
      "ARC-026",
      "Elephantine Papyri",
      "5th century BCE",
      -450,
      "Egypt",
      "Elephantine, Egypt",
      "Papyrus documents",
      "context",
      ["Ezra","Nehemiah","Deuteronomy"],
      "Aramaic documents associated with a Jewish community in Persian-period Egypt.",
      "Illuminate family arrangements, religious practice, administration and a Jewish temple outside Jerusalem.",
      "The community's practices cannot automatically be generalized to every contemporary Jewish population.",
      ["pum","bm","asor"],
      "Elephantine papyri"
    ],

    [
      "ARC-027",
      "Behistun Inscription",
      "Late 6th century BCE",
      -520,
      "Persia",
      "Bisotun, Iran",
      "Rock inscription",
      "direct",
      ["Ezra 4","Ezra 5","Ezra 6","Haggai","Zechariah"],
      "A monumental multilingual inscription of Darius I describing his accession and suppression of rebellions.",
      "Provides historical and linguistic evidence for Persian imperial rule during the period of the rebuilding of the Jerusalem temple.",
      "Does not describe the temple reconstruction itself.",
      ["unesco","oracc"],
      "Behistun inscription"
    ],

    [
      "ARC-028",
      "Great Isaiah Scroll",
      "c. 2nd century BCE",
      -125,
      "Levant",
      "Qumran Cave 1",
      "Manuscript",
      "textual",
      ["Isaiah"],
      "A nearly complete ancient Hebrew manuscript of Isaiah, conventionally designated 1QIsaᵃ.",
      "Provides exceptionally important evidence for the transmission of Isaiah before the medieval Masoretic codices.",
      "Its textual differences require comparison with other witnesses. It does not independently verify the events described in Isaiah.",
      ["imjdss","dss"],
      "Great Isaiah Scroll"
    ],

    [
      "ARC-029",
      "Habakkuk Pesher",
      "Late 1st century BCE",
      -30,
      "Levant",
      "Qumran Cave 1",
      "Manuscript",
      "textual",
      ["Habakkuk 1","Habakkuk 2"],
      "An ancient interpretive manuscript containing passages from Habakkuk accompanied by explanations applied to the community's historical circumstances.",
      "Documents Second Temple Jewish interpretation and transmission of prophetic literature.",
      "Its interpretations are not necessarily identical to the original historical references intended by Habakkuk.",
      ["imjdss","dss"],
      "Habakkuk Pesher scroll"
    ],

    [
      "ARC-030",
      "Community Rule Scroll",
      "Second Temple period",
      -100,
      "Levant",
      "Qumran Cave 1",
      "Manuscript",
      "context",
      ["Matthew 3","Luke 3","Acts"],
      "A sectarian Jewish composition concerning communal organization, ritual purity and religious discipline.",
      "Illuminates the diversity of Jewish religious life before and around the emergence of Christianity.",
      "Similarities do not establish that John the Baptist or Jesus belonged to the Qumran community.",
      ["dss","imjdss"],
      "Dead Sea Scrolls Community Rule"
    ],

    [
      "ARC-031",
      "Pontius Pilate Inscription",
      "26–36 CE",
      30,
      "Levant",
      "Caesarea Maritima",
      "Administrative inscription",
      "direct",
      ["Matthew 27","Mark 15","Luke 23","John 18","John 19"],
      "A Latin inscription discovered in 1961 identifying Pontius Pilate and his position as prefect of Judaea.",
      "Provides independent physical evidence for the historical Roman administrator named in the Gospel narratives.",
      "The inscription does not describe the trial or crucifixion of Jesus.",
      ["israel","iaa","inscriptions"],
      "Pontius Pilate stone inscription"
    ],

    [
      "ARC-032",
      "Gallio Inscription",
      "c. 52 CE",
      52,
      "Greece",
      "Delphi, Greece",
      "Imperial inscription",
      "direct",
      ["Acts 18:12-17"],
      "Fragments of an imperial letter of Claudius identifying Gallio as proconsul of Achaia.",
      "Provide an important chronological anchor for Paul's stay in Corinth as described in Acts.",
      "The inscription does not mention Paul or the judicial hearing itself.",
      ["edh","inscriptions","asor"],
      "Gallio Delphi inscription"
    ],

    [
      "ARC-033",
      "Erastus Inscription",
      "Roman imperial period",
      75,
      "Greece",
      "Corinth",
      "Pavement inscription",
      "disputed",
      ["Romans 16:23","Acts 19:22","2 Timothy 4:20"],
      "A Latin pavement inscription naming an Erastus associated with the office of aedile.",
      "Demonstrates the presence of a civic official bearing a name also found in Pauline literature.",
      "The identification of this official with Paul's Erastus is debated, as are chronological and administrative questions.",
      ["asor","edh"],
      "Erastus inscription Corinth"
    ],

    [
      "ARC-034",
      "Jerusalem Temple Warning Inscription",
      "Second Temple period",
      1,
      "Levant",
      "Jerusalem",
      "Greek inscription",
      "context",
      ["Acts 21:27-29","Ephesians 2:14"],
      "A Greek warning inscription restricting unauthorized access beyond a boundary within the Jerusalem temple precinct.",
      "Illustrates the historical system of access restrictions associated with the Second Temple.",
      "Does not directly record Paul's arrest or determine the intended metaphorical meaning of Ephesians.",
      ["inscriptions","israel"],
      "Jerusalem temple warning inscription"
    ],

    [
      "ARC-035",
      "Pool of Siloam",
      "Second Temple period phases",
      1,
      "Levant",
      "Jerusalem",
      "Water installation",
      "material",
      ["John 9"],
      "Archaeological remains of a large stepped pool in southern ancient Jerusalem.",
      "Provide physical evidence for a substantial water installation associated with the historical setting of John's account.",
      "Identification of a location does not independently establish the healing narrative.",
      ["iaa","jjar","hadashot"],
      "Pool of Siloam archaeology"
    ],

    [
      "ARC-036",
      "Pool of Bethesda",
      "Ancient and Roman period phases",
      1,
      "Levant",
      "Jerusalem",
      "Water installation",
      "material",
      ["John 5:1-9"],
      "Ancient pool structures near the traditional location of the Sheep Gate and later healing-related installations.",
      "Provide archaeological context for the pool complex mentioned in John.",
      "The precise architectural sequence requires reconstruction; the site does not establish the reported miracle.",
      ["iaa","jjar","bas"],
      "Pool of Bethesda archaeological ruins"
    ],

    [
      "ARC-037",
      "Caiaphas Ossuary",
      "1st century CE",
      40,
      "Levant",
      "Jerusalem",
      "Burial artifact",
      "disputed",
      ["Matthew 26","John 11:49","John 18"],
      "An inscribed limestone ossuary associated with a burial complex discovered in 1990 and bearing a name commonly rendered Joseph son of Caiaphas.",
      "Provides possible material evidence connected with the family of the high priest Caiaphas.",
      "Identification with the particular high priest described in the Gospels is plausible but not conclusively established by the inscription alone.",
      ["israel","iaa","inscriptions"],
      "Caiaphas ossuary"
    ],

    [
      "ARC-038",
      "Yehohanan Crucifixion Remains",
      "1st century CE",
      40,
      "Levant",
      "Givat HaMivtar, Jerusalem",
      "Human burial remains",
      "material",
      ["Matthew 27","Mark 15","Luke 23","John 19"],
      "Burial remains of a man whose heel bone preserved an iron nail associated with Roman crucifixion.",
      "Provide rare physical evidence for crucifixion practices and burial of an executed person in Roman-period Judaea.",
      "The remains are not those of Jesus and cannot establish an identical procedure in every crucifixion.",
      ["iaa","israel","bas"],
      "Yehohanan crucifixion archaeology"
    ],

    [
      "ARC-039",
      "Arch of Titus",
      "c. 81 CE",
      81,
      "Italy",
      "Rome",
      "Triumphal monument",
      "material",
      ["Matthew 24","Mark 13","Luke 21"],
      "A Roman monument commemorating Flavian victory, with reliefs depicting spoils associated with the Jerusalem temple.",
      "Provides material and visual evidence for Roman commemoration of the conquest of Jerusalem in 70 CE.",
      "The reliefs express imperial ideology and do not independently establish theological interpretations of Jesus' predictions.",
      ["unesco","met","perseus"],
      "Arch of Titus menorah relief"
    ],

    [
      "ARC-040",
      "Judaea Capta Coins",
      "After 70 CE",
      71,
      "Roman Empire",
      "Multiple Roman mints",
      "Coinage",
      "direct",
      ["Matthew 24","Luke 21"],
      "Roman coins commemorating victory over Judaea following the Jewish revolt.",
      "Provide contemporary material evidence for imperial representation of the conquest.",
      "Coin imagery is political propaganda rather than an impartial account of the war.",
      ["bm","met"],
      "Judaea Capta Roman coins"
    ],

    [
      "ARC-041",
      "Magdala Synagogue",
      "1st century CE",
      30,
      "Levant",
      "Migdal, Galilee",
      "Religious architecture",
      "context",
      ["Matthew 4:23","Mark 1:21","Luke 4:15"],
      "A synagogue complex from the Second Temple period associated with a decorated stone bearing religious imagery.",
      "Illuminates synagogue architecture and Jewish communal life in early Roman Galilee.",
      "There is no archaeological proof that Jesus personally taught within this particular building.",
      ["iaa","hadashot","bas"],
      "Magdala synagogue stone"
    ],

    [
      "ARC-042",
      "Capernaum Synagogue",
      "Late Roman or Byzantine period",
      400,
      "Levant",
      "Capernaum",
      "Religious architecture",
      "context",
      ["Mark 1:21","Luke 4:31","John 6:59"],
      "A monumental limestone synagogue built over earlier remains at ancient Capernaum.",
      "Documents the continuing religious significance and settlement history of the town.",
      "The visible limestone building is later than Jesus' lifetime. The interpretation of earlier underlying structures requires care.",
      ["iaa","asor"],
      "Capernaum synagogue archaeology"
    ],

    [
      "ARC-043",
      "Theatre of Ephesus",
      "Hellenistic and Roman phases",
      50,
      "Anatolia",
      "Ephesus, Türkiye",
      "Public architecture",
      "material",
      ["Acts 19:23-41"],
      "A large ancient theatre developed through Hellenistic and Roman construction phases.",
      "Provides physical context for the urban assembly and public disturbance described in Acts.",
      "Its existence does not independently demonstrate that the particular gathering involving Paul's associates occurred.",
      ["unesco","asor"],
      "Ephesus Great Theatre"
    ],

    [
      "ARC-044",
      "Temple of Artemis at Ephesus",
      "Multiple ancient construction phases",
      -350,
      "Anatolia",
      "Ephesus, Türkiye",
      "Religious architecture",
      "context",
      ["Acts 19:23-41"],
      "Remains and artifacts associated with the celebrated sanctuary of Artemis at Ephesus.",
      "Document the importance of the Artemis cult within the city's religious and economic environment.",
      "Archaeological evidence does not establish the historical details of the silversmiths' disturbance in Acts.",
      ["bm","unesco"],
      "Temple of Artemis Ephesus archaeology"
    ],

    [
      "ARC-045",
      "Corinth Bema",
      "Roman imperial period",
      50,
      "Greece",
      "Ancient Corinth",
      "Civic architecture",
      "context",
      ["Acts 18:12-17"],
      "A raised public platform situated within the Roman forum of Corinth.",
      "Illustrates the civic and judicial environment of Roman Corinth.",
      "Identification of this exact platform as the location of Paul's hearing cannot be independently demonstrated.",
      ["asor","bas"],
      "Corinth Bema archaeology"
    ],

    [
      "ARC-046",
      "Royal Cemetery of Ur",
      "c. 2600–2450 BCE",
      -2500,
      "Mesopotamia",
      "Ur, Iraq",
      "Burial complex",
      "context",
      ["Genesis 11:28-31","Genesis 12"],
      "Elite Mesopotamian tombs containing elaborate burial goods and evidence of royal funerary practices.",
      "Illuminate the longstanding urban civilization associated with southern Mesopotamia.",
      "The cemetery predates most proposed patriarchal chronologies and provides no direct evidence for Abraham.",
      ["penn","bm"],
      "Royal Cemetery Ur artifacts"
    ],

    [
      "ARC-047",
      "Ziggurat of Ur",
      "c. 21st century BCE",
      -2100,
      "Mesopotamia",
      "Ur, Iraq",
      "Religious architecture",
      "context",
      ["Genesis 11"],
      "A monumental stepped temple platform associated with the Third Dynasty of Ur and the cult of the moon god Nanna.",
      "Illustrates Mesopotamian monumental religious architecture.",
      "It is not identified as the biblical Tower of Babel and does not establish Abraham's presence.",
      ["penn","bm","unesco"],
      "Great Ziggurat of Ur"
    ],

    [
      "ARC-048",
      "Etemenanki Ziggurat",
      "Especially 1st millennium BCE",
      -600,
      "Mesopotamia",
      "Babylon",
      "Religious architecture",
      "context",
      ["Genesis 11:1-9"],
      "The Babylonian temple tower associated with the sanctuary of Marduk, known through texts and archaeological remains.",
      "Provides a meaningful architectural and cultural comparison for the Tower of Babel narrative.",
      "Literary comparison does not establish that Genesis describes this particular structure or a historical confusion of languages.",
      ["oracc","unesco","bm"],
      "Etemenanki Babylon archaeological remains"
    ],

    [
      "ARC-049",
      "Megiddo Six-Chambered Gate",
      "Iron Age",
      -950,
      "Levant",
      "Tel Megiddo",
      "Fortification",
      "disputed",
      ["1 Kings 9:15","2 Kings 23:29"],
      "A monumental gate complex belonging to the Iron Age occupation of Megiddo.",
      "Provides evidence for organized urban construction at an important strategic location.",
      "The gate's dating and attribution to Solomon or a later political administration are debated.",
      ["isac","asor","unesco"],
      "Megiddo six chambered gate"
    ],

    [
      "ARC-050",
      "Hazor Late Bronze Age Destruction",
      "Late Bronze Age",
      -1250,
      "Levant",
      "Tel Hazor",
      "Destruction layer",
      "disputed",
      ["Joshua 11","Judges 4"],
      "Excavations reveal substantial destruction affecting the Late Bronze Age city.",
      "Establishes that a major urban center experienced violent destruction during the transition toward the Iron Age.",
      "The identity of the destroyers and relationship to Joshua remain debated. Destruction alone does not identify its perpetrators.",
      ["asor","iaa","unesco"],
      "Hazor Bronze Age destruction archaeology"
    ],

    [
      "ARC-051",
      "Jericho Fortifications",
      "Multiple occupation periods",
      -1550,
      "Levant",
      "Tell es-Sultan",
      "Fortification",
      "disputed",
      ["Joshua 2","Joshua 6"],
      "Ancient settlement remains include fortifications and destruction deposits from different chronological periods.",
      "Document the long and complex occupation history of Jericho.",
      "Chronological disagreements and the nature of Late Bronze Age occupation prevent a simple identification of a particular destruction layer with Joshua.",
      ["unesco","asor","bibleinterp"],
      "Tell es Sultan Jericho excavations"
    ],

    [
      "ARC-052",
      "Broad Wall of Jerusalem",
      "Late 8th century BCE",
      -700,
      "Levant",
      "Jerusalem",
      "Fortification",
      "material",
      ["2 Chronicles 32:5","Isaiah 22:10"],
      "A substantial ancient wall discovered in Jerusalem's Jewish Quarter.",
      "Supports the existence of major defensive construction during the late Iron Age.",
      "The remains carry no inscription directly identifying the king who authorized their construction.",
      ["jjar","iaa"],
      "Jerusalem Broad Wall archaeology"
    ],

    [
      "ARC-053",
      "Stepped Stone Structure",
      "Iron Age phases; chronology debated",
      -1000,
      "Levant",
      "Jerusalem",
      "Monumental architecture",
      "disputed",
      ["2 Samuel 5","1 Kings 9"],
      "A prominent stepped stone construction on the eastern slope of ancient Jerusalem.",
      "Provides evidence for substantial architectural activity at the early urban site.",
      "The dating, function and association with Davidic royal construction remain contested.",
      ["jjar","iaa","bibleinterp"],
      "Stepped Stone Structure Jerusalem"
    ],

    [
      "ARC-054",
      "Masada",
      "Herodian and early Roman periods",
      50,
      "Levant",
      "Judaean Desert",
      "Fortress",
      "context",
      ["Matthew 2","Luke 1:5"],
      "A fortified desert complex extensively developed by Herod the Great and later occupied during the Jewish revolt.",
      "Illuminates Herodian architecture, Roman siege archaeology and ancient Jewish life.",
      "Its principal revolt history belongs to the post-New Testament Gospel setting, with literary and archaeological evidence requiring comparison.",
      ["unesco","iaa"],
      "Masada Herodian archaeological ruins"
    ],

    [
      "ARC-055",
      "LMLK Stamp Impressions",
      "Late 8th century BCE",
      -710,
      "Levant",
      "Judah; multiple sites",
      "Stamped pottery",
      "context",
      ["2 Kings 18","2 Chronicles 32","Micah"],
      "Storage-jar handles bearing royal stamp impressions containing the letters LMLK.",
      "Provide evidence for centralized administration and commodity distribution in Iron Age Judah.",
      "The precise administrative purpose and relationship to Assyrian campaign preparations remain subjects of investigation.",
      ["iaa","israel","jjar"],
      "LMLK stamped jar handles"
    ],

    [
      "ARC-056",
      "Samaria Capital and Palace Remains",
      "Iron Age",
      -850,
      "Levant",
      "Sebastia, Samaria",
      "Royal architecture",
      "material",
      ["1 Kings 16:24","Amos 3","Micah 1:5-7"],
      "Excavated architectural remains document the development of Samaria as a major royal center.",
      "Provide material context for the northern kingdom's capital and elite institutions.",
      "Assigning particular structures to individual kings depends on chronology and architectural interpretation.",
      ["asor","isac","bas"],
      "Ancient Samaria palace archaeology"
    ],

    [
      "ARC-057",
      "Samaria Ivories",
      "9th–8th centuries BCE",
      -800,
      "Levant",
      "Samaria",
      "Decorative artifact",
      "context",
      ["1 Kings 22:39","Amos 3:15","Amos 6:4"],
      "Carved ivory fragments associated with the elite material culture of Samaria.",
      "Illustrate luxury furnishings, artistic exchange and the wealth of royal environments.",
      "The ivory fragments cannot be assigned to particular biblical pieces of furniture or specific acts of exploitation.",
      ["israel","bm","asor"],
      "Samaria carved ivory artifacts"
    ],

    [
      "ARC-058",
      "Sargon II Royal Inscriptions",
      "722–705 BCE",
      -720,
      "Mesopotamia",
      "Khorsabad and other Assyrian sites",
      "Royal inscription",
      "direct",
      ["2 Kings 17","Isaiah 20:1","Micah 1"],
      "Assyrian royal records describing Sargon II's campaigns, including claims concerning Samaria and activity in the southern Levant.",
      "Provide evidence for Assyrian imperial domination and deportation practices associated with the northern kingdom's collapse.",
      "The exact division of responsibility for Samaria's conquest between Shalmaneser V and Sargon II requires comparison of multiple sources.",
      ["rinap","oracc","isac"],
      "Sargon II Khorsabad inscriptions"
    ],

    [
      "ARC-059",
      "Tiglath-Pileser III Annals",
      "745–727 BCE",
      -735,
      "Mesopotamia",
      "Nimrud and other Assyrian sites",
      "Royal inscription",
      "direct",
      ["2 Kings 15","2 Kings 16","Isaiah 7"],
      "Assyrian royal records documenting campaigns, tribute and political control in the Levant.",
      "Independently identify rulers and geopolitical circumstances associated with the expansion of Assyria during the biblical monarchy.",
      "The inscriptions are royal accounts and must be interpreted alongside chronological and textual evidence.",
      ["rinap","bm","oracc"],
      "Tiglath Pileser III inscriptions"
    ],

    [
      "ARC-060",
      "Beth Shean Egyptian Monuments",
      "Late Bronze Age",
      -1250,
      "Levant",
      "Beth Shean",
      "Monumental inscription",
      "context",
      ["Joshua 17:11","Judges 1:27","1 Samuel 31"],
      "Egyptian monuments and architectural remains associated with an administrative center in Canaan.",
      "Provide evidence for Egyptian influence and political control in the region during the Late Bronze Age.",
      "The Egyptian remains do not independently establish Saul's death or the events described in 1 Samuel 31.",
      ["penn","israel","iaa"],
      "Beth Shean Egyptian stelae"
    ]

  ].map(row => ({
    id:row[0],
    title:row[1],
    date:row[2],
    year:row[3],
    region:row[4],
    location:row[5],
    type:row[6],
    evidence:row[7],
    references:row[8],
    description:row[9],
    significance:row[10],
    limitations:row[11],
    sources:row[12],
    imageQuery:row[13]
  }));

   // DESERTBIBLE — Unified Archaeology database

  const database = window.DesertBibleDatabase;

  if (database) {
    records.forEach(record => {
      if (database.get(record.id)) return;

      const citations = record.sources
        .map(key => sources[key])
        .filter(Boolean)
        .map(source => ({
          title: source[0],
          url: source[1]
        }));

      database.register({
        id: record.id,
        title: record.title,
        category: "Archaeology",
        description: record.description,
        date: record.date,
        provenance: [
          record.location,
          record.region
        ].filter(Boolean).join(" — "),
        significance: record.significance,
        limitations: record.limitations,
        evidenceType:
          evidence[record.evidence]?.title ||
          record.evidence,
        passages: record.references,
        citations
      });
    });
  }

  // END — Unified Archaeology database


  const methods = [
    [
      "Stratigraphy",
      "Analyzes relationships between archaeological deposits, structures and occupation layers.",
      "Disturbed deposits, intrusive objects and later construction may complicate interpretation."
    ],
    [
      "Radiocarbon dating",
      "Estimates the age of suitable organic material through measurement of radioactive carbon.",
      "Requires calibration, suitable samples and careful association with the archaeological event being investigated."
    ],
    [
      "Ceramic typology",
      "Compares pottery forms, manufacture and decoration with established chronological sequences.",
      "Regional variation and long-lived forms limit chronological precision."
    ],
    [
      "Epigraphy",
      "Studies inscriptions, scripts, languages and their historical contexts.",
      "Damaged texts, uncertain readings and restored letters must be identified."
    ],
    [
      "Palaeography",
      "Examines the development and characteristics of historical writing systems.",
      "Script dating usually provides ranges rather than exact calendar years."
    ],
    [
      "Numismatics",
      "Studies coins, their inscriptions, imagery, production and circulation.",
      "A coin's production date does not necessarily equal the date of the deposit containing it."
    ],
    [
      "Provenance and provenience",
      "Examines an artifact's ownership history and its precise archaeological find context.",
      "Unprovenanced objects may have lost essential contextual information and present authenticity risks."
    ],
    [
      "Archaeobotany",
      "Investigates ancient plant remains to reconstruct diet, agriculture and environmental conditions.",
      "Preservation and sampling biases influence surviving evidence."
    ],
    [
      "Zooarchaeology",
      "Studies animal remains to investigate food practices, economy and environmental relationships.",
      "Animal bone assemblages do not independently establish ethnic identity."
    ],
    [
      "Historical geography",
      "Compares ancient texts, geography, settlement patterns and archaeological locations.",
      "Similar place names and changing settlement locations may complicate identification."
    ],
    [
      "Architectural analysis",
      "Studies buildings, construction techniques, modifications and spatial organization.",
      "Function and ownership cannot always be determined from architecture alone."
    ],
    [
      "Source criticism",
      "Evaluates the origin, purpose, audience and reliability of written evidence.",
      "Royal records and religious literature may express particular ideological perspectives."
    ],
    [
      "Material culture",
      "Examines artifacts and physical remains as evidence of human behavior.",
      "Artifact styles cannot automatically be equated with particular ethnic or religious identities."
    ],
    [
      "Archaeological survey",
      "Documents settlement distributions and surface remains across geographical regions.",
      "Surface visibility, sampling and chronological resolution affect the results."
    ],
    [
      "Experimental archaeology",
      "Tests possible ancient techniques through controlled reconstruction and experimentation.",
      "A successful experiment demonstrates feasibility, not necessarily the exact historical method used."
    ]
  ];

  const books = [
    ["Genesis",50],["Exodus",40],
    ["Leviticus",27],["Numbers",36],
    ["Deuteronomy",34],["Joshua",24],
    ["Judges",21],["Ruth",4],
    ["1 Samuel",31],["2 Samuel",24],
    ["1 Kings",22],["2 Kings",25],
    ["1 Chronicles",29],["2 Chronicles",36],
    ["Ezra",10],["Nehemiah",13],
    ["Esther",10],["Job",42],
    ["Psalms",150],["Proverbs",31],
    ["Ecclesiastes",12],["Song of Solomon",8],
    ["Isaiah",66],["Jeremiah",52],
    ["Lamentations",5],["Ezekiel",48],
    ["Daniel",12],["Hosea",14],
    ["Joel",3],["Amos",9],
    ["Obadiah",1],["Jonah",4],
    ["Micah",7],["Nahum",3],
    ["Habakkuk",3],["Zephaniah",3],
    ["Haggai",2],["Zechariah",14],
    ["Malachi",4],["Matthew",28],
    ["Mark",16],["Luke",24],
    ["John",21],["Acts",28],
    ["Romans",16],["1 Corinthians",16],
    ["2 Corinthians",13],["Galatians",6],
    ["Ephesians",6],["Philippians",4],
    ["Colossians",4],["1 Thessalonians",5],
    ["2 Thessalonians",3],["1 Timothy",6],
    ["2 Timothy",4],["Titus",3],
    ["Philemon",1],["Hebrews",13],
    ["James",5],["1 Peter",5],
    ["2 Peter",3],["1 John",5],
    ["2 John",1],["3 John",1],
    ["Jude",1],["Revelation",22]
  ];

  const root = document.createElement("div");
if (workspace === null) return;
  root.className = "dbar";

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>

      .dbar{
        color:#f1efe7;
        line-height:1.65;
      }

      .dbar *{
        box-sizing:border-box;
      }

      .dbar h2,.dbar h3,.dbar h4{
        color:#e0c38a;
        margin-top:0;
      }

      .dbar .arHero{
        padding:30px;
        border:1px solid #645337;
        border-radius:18px;
        background:
          radial-gradient(
            ellipse at top right,
            #ac88434d,
            transparent 65%
          ),
          linear-gradient(
            135deg,#22221c,#141511
          );
      }

      .dbar .arEyebrow{
        color:#c9aa70;
        font-size:11px;
        letter-spacing:3px;
      }

      .dbar .arHero h2{
        font-size:clamp(30px,5vw,46px);
        margin:12px 0;
      }

      .dbar .arMuted{
        color:#aaa99e;
      }

      .dbar .arPanel{
        background:#191a17;
        border:1px solid #34352e;
        border-radius:14px;
        padding:18px;
        margin-top:18px;
      }

      .dbar .arStats{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(110px,1fr));
        gap:12px;
        margin-top:22px;
      }

      .dbar .arStat{
        background:#25251f;
        border:1px solid #494335;
        border-radius:11px;
        padding:14px;
      }

      .dbar .arStat strong{
        display:block;
        font-size:28px;
        color:#e0c38a;
      }

      .dbar .arGrid{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(260px,1fr));
        gap:16px;
      }

      .dbar .arCard{
        border:1px solid #454337;
        background:#20211d;
        border-radius:13px;
        padding:18px;
        min-width:0;
        transition:border-color .2s;
      }

      .dbar .arCard:hover{
        border-color:#8b7650;
      }

      .dbar .arIcon{
        width:48px;
        height:48px;
        display:grid;
        place-items:center;
        font-size:25px;
        border:1px solid #65563a;
        border-radius:10px;
        background:#383126;
        margin-bottom:15px;
      }

      .dbar .arTabs,.dbar .arActions{
        display:flex;
        flex-wrap:wrap;
        gap:8px;
        margin:14px 0;
      }

      .dbar button,.dbar input,
      .dbar select,.dbar textarea{
        font:inherit;
        background:#25261f;
        color:#f1efe7;
        padding:10px 12px;
        border:1px solid #504b3d;
        border-radius:8px;
      }

      .dbar button{
        cursor:pointer;
      }

      .dbar button:hover,
      .dbar button:focus-visible{
        background:#403627;
        border-color:#c9aa70;
      }

      .dbar button:disabled{
        opacity:.4;
        cursor:default;
      }

      .dbar button.arActive{
        background:#59482c;
        border-color:#d1b579;
      }

      .dbar input,.dbar select,
      .dbar textarea{
        width:100%;
      }

      .dbar textarea{
        min-height:180px;
        resize:vertical;
      }

      .dbar a{
        color:#e0c38a;
        overflow-wrap:anywhere;
      }

      .dbar .arControls{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(145px,1fr));
        gap:12px;
        margin:15px 0;
      }

      .dbar .arTag{
        display:inline-block;
        border:1px solid #665638;
        border-radius:20px;
        color:#ddc18a;
        padding:4px 9px;
        font-size:12px;
        margin:3px 3px 3px 0;
      }

      .dbar .arLimit{
        border-left:3px solid #c9aa70;
        background:#302a20;
        border-radius:5px;
        padding:12px;
        color:#dfd0b5;
        margin:12px 0;
      }

      .dbar .arEvidence{
        border-left:3px solid #8ea68a;
        background:#262e24;
        border-radius:5px;
        padding:12px;
        margin:12px 0;
      }

      .dbar .arTimeline{
        border-left:2px solid #826d47;
        margin-left:12px;
        padding-left:22px;
      }

      .dbar .arEvent{
        position:relative;
        margin-bottom:16px;
        padding:15px;
        border:1px solid #454337;
        border-radius:10px;
        background:#20211d;
      }

      .dbar .arEvent:before{
        content:"";
        position:absolute;
        left:-29px;
        top:25px;
        width:11px;
        height:11px;
        border-radius:50%;
        background:#c9aa70;
        border:2px solid #191a17;
      }

      .dbar .arEntry{
        padding:16px 0;
        border-bottom:1px solid #34352e;
      }

      .dbar .arReference{
        border-bottom:1px solid #454337;
        padding:10px 0;
      }

      .dbar .arTableWrap{
        overflow-x:auto;
      }

      .dbar table{
        width:100%;
        border-collapse:collapse;
      }

      .dbar td,.dbar th{
        padding:10px;
        border-bottom:1px solid #454337;
        text-align:left;
        vertical-align:top;
      }

      @media(max-width:650px){

        .dbar .arHero{
          padding:22px 15px;
        }

        .dbar .arGrid{
          grid-template-columns:1fr;
        }

        .dbar .arPanel{
          padding:14px;
        }
      }

    </style>

    <section class="arHero">

      <div class="arEyebrow">
        DESERTBIBLE • MATERIAL EVIDENCE
      </div>

      <h2>Biblical Archaeology</h2>

      <p>
        Unearth the historical world of Scripture.
        Investigate ancient inscriptions,
        excavations, monuments, manuscripts
        and material culture through
        documented archaeological evidence.
      </p>

      <div class="arStats">

        <div class="arStat">
          <strong id="arRecordCount"></strong>
          Evidence records
        </div>

        <div class="arStat">
          <strong id="arSourceCount"></strong>
          Research resources
        </div>

        <div class="arStat">
          <strong id="arRegionCount"></strong>
          Geographic regions
        </div>

        <div class="arStat">
          <strong>66</strong>
          Book selections
        </div>

      </div>

    </section>

    <section class="arPanel">

      <h3>Archaeological Research Workspace</h3>

      <div class="arTabs">

        <button data-ar-tab="catalogue">
          Artifact catalogue
        </button>

        <button data-ar-tab="sites">
          Excavation explorer
        </button>

        <button data-ar-tab="timeline">
          Evidence timeline
        </button>

        <button data-ar-tab="scripture">
          Biblical connections
        </button>

        <button data-ar-tab="methods">
          Research methods
        </button>

        <button data-ar-tab="library">
          Museum and research library
        </button>

        <button data-ar-tab="saved">
          Saved evidence
        </button>

        <button data-ar-tab="notes">
          Research notebook
        </button>

      </div>

      <div id="arOutput"></div>

    </section>

    <section class="arPanel">

      <h3>Archaeological Evidence Standards</h3>

      <div id="arStandards" class="arGrid"></div>

      <p class="arLimit">
        Archaeology can establish material
        circumstances and independently attest
        historical people, institutions and events.
        It cannot independently establish divine
        intervention, inspiration or the theological
        truth of a passage.
      </p>

      <button id="arClose">
        Close Archaeology
      </button>

    </section>
  `;

  const $ = id => root.querySelector("#" + id);

  const output = $("arOutput");

  const storageKey =
    "DesertBible.archaeology.v1";

  const regions = Array.from(
    new Set(records.map(record => record.region))
  ).sort();

  const types = Array.from(
    new Set(records.map(record => record.type))
  ).sort();

  let saved = [];
  let notes = "";
  let view = "catalogue";
  let selected = null;

  let filters = {
    search:"",
    region:"",
    type:"",
    evidence:"",
    period:"",
    sort:"featured"
  };

  let page = 1;
  const pageSize = 12;

  let bookIndex = 32;
  let chapter = 1;

  let requestCounter = 0;

  try {

    const previous = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    saved = Array.isArray(previous.saved)
      ? previous.saved.filter(
          id => records.some(r => r.id === id)
        )
      : [];

    notes = typeof previous.notes === "string"
      ? previous.notes : "";

  } catch(error) {
    console.warn(
      "Archaeology storage:",error
    );
  }

  function make(tag,text="",className="") {

    const el = document.createElement(tag);

    el.textContent = text;

    if(className) {
      el.className = className;
    }

    return el;
  }

  function button(text,handler) {

    const el = make("button",text);

    el.type = "button";

    el.addEventListener("click",handler);

    return el;
  }

  function link(text,url) {

    const el = make("a",text);

    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";

    return el;
  }

  function field(parent,label,value) {

    const p = make("p");

    p.append(
      make("strong",label + ": "),
      document.createTextNode(String(value))
    );

    parent.appendChild(p);
  }

  function actions(parent,items) {

    const row = make(
      "div","","arActions"
    );

    row.append(...items);

    parent.appendChild(row);

    return row;
  }

  function selectControl(items,value,onChange) {

    const select = make("select");

    items.forEach(item => {

      const option = make(
        "option",item[1]
      );

      option.value = item[0];

      select.appendChild(option);
    });

    select.value = value;

    select.addEventListener(
      "change",
      () => onChange(select.value)
    );

    return select;
  }

  function control(parent,name,element) {

    const label = make("label",name);

    label.appendChild(element);

    parent.appendChild(label);
  }

  function saveStorage() {

    try {

      localStorage.setItem(
        storageKey,
        JSON.stringify({saved,notes})
      );

      return true;

    } catch(error) {
      return false;
    }
  }

  function toggleSaved(id,element) {

    if(saved.includes(id)) {
      saved = saved.filter(value => value !== id);
    } else {
      saved.push(id);
    }

    if(!saveStorage()) {
      alert(
        "Browser storage unavailable. " +
        "Download your research before leaving."
      );
    }

    if(element) {

      element.textContent = saved.includes(id)
        ? "Remove bookmark"
        : "Bookmark evidence";
    }

    if(view === "saved") {
      render();
    }
  }

  function download(text,name) {

    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = name;

    document.body.appendChild(a);

    a.click();
    a.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  }

  async function copyText(text) {

    try {

      await navigator.clipboard.writeText(text);

      alert("Research record copied.");

    } catch(error) {

      download(
        text,
        "DesertBible-archaeology-record.txt"
      );
    }
  }

  function report(record) {

    return [
      "DESERTBIBLE ARCHAEOLOGICAL RESEARCH",
      "",
      record.id + " — " + record.title,
      "Date: " + record.date,
      "Findspot: " + record.location,
      "Region: " + record.region,
      "Physical type: " + record.type,
      "Evidence classification: " +
        evidence[record.evidence].title,
      "",
      "Biblical connections:",
      record.references.join("; "),
      "",
      "Description:",
      record.description,
      "",
      "Historical significance:",
      record.significance,
      "",
      "Evidence limitations:",
      record.limitations,
      "",
      "Research resources:",
      ...record.sources.map(
        key => sources[key].join(" — ")
      ),
      "",
      "Record accessed: " +
        new Date().toISOString().slice(0,10),
      "",
      "Editorial research summary. Consult original publications before academic citation."
    ].join("\n");
  }

  function imageURL(record) {

    return "https://commons.wikimedia.org/" +
      "w/index.php?title=Special:MediaSearch" +
      "&type=image&search=" +
      encodeURIComponent(record.imageQuery);
  }

  function mapURL(location) {

    return "https://www.google.com/maps/search/" +
      "?api=1&query=" +
      encodeURIComponent(location);
  }

  function iconFor(record) {

    if(record.type.includes("inscription")) {
      return "𒀭";
    }

    if(record.type.includes("tablet")) {
      return "▤";
    }

    if(record.type.includes("Manuscript")) {
      return "📜";
    }

    if(record.type.includes("architecture") ||
       record.type.includes("Fortification")) {
      return "🏛";
    }

    if(record.type.includes("Coin")) {
      return "◉";
    }

    return "◇";
  }

  function recordCard(record) {

    const card = make(
      "article","","arCard"
    );

    card.append(
      make(
        "div",
        iconFor(record),
        "arIcon"
      ),
      make(
        "small",
        record.id,
        "arMuted"
      ),
      make("h3",record.title),
      make("span",record.date,"arTag"),
      make("span",record.region,"arTag")
    );

    field(
      card,
      "Evidence",
      evidence[record.evidence].title
    );

    field(card,"Findspot",record.location);

    card.append(
      make("p",record.description),
      make(
        "p",
        record.references.join(" • "),
        "arMuted"
      )
    );

    const saveButton = button(
      saved.includes(record.id)
        ? "Remove bookmark"
        : "Bookmark evidence",
      () => toggleSaved(record.id,saveButton)
    );

    actions(card,[
      button("Investigate evidence",() => {

        selected = record.id;

        render();
      }),
      saveButton
    ]);

    card.appendChild(
      link(
        "Explore artifact photographs",
        imageURL(record)
      )
    );

    return card;
  }

  function recordDetail(record) {

    output.appendChild(
      button("← Return to research results",() => {

        selected = null;

        render();
      })
    );

    const detail = make(
      "article","","arPanel"
    );

    detail.append(
      make(
        "small",
        record.id,
        "arMuted"
      ),
      make("h2",record.title),
      make("span",record.date,"arTag"),
      make("span",record.region,"arTag"),
      make("span",record.type,"arTag")
    );

    field(
      detail,
      "Findspot",
      record.location
    );

    field(
      detail,
      "Evidence classification",
      evidence[record.evidence].title
    );

    detail.append(
      make("h3","Artifact description"),
      make("p",record.description),
      make("h3","Historical significance"),
      make(
        "p",
        record.significance,
        "arEvidence"
      ),
      make("h3","Limitations and uncertainties"),
      make(
        "p",
        record.limitations,
        "arLimit"
      ),
      make("h3","Biblical connections")
    );

    record.references.forEach(reference => {

      const row = make(
        "div","","arReference"
      );

      row.appendChild(
        link(
          reference,
          "https://www.stepbible.org/?q=" +
          encodeURIComponent(
            "reference=" + reference
          )
        )
      );

      detail.appendChild(row);
    });

    detail.appendChild(
      make("h3","Photographs and location")
    );

    actions(detail,[
      link(
        "Find artifact photographs",
        imageURL(record)
      ),
      link(
        "Explore geographic findspot",
        mapURL(record.location)
      )
    ]);

    detail.append(
      make(
        "p",
        "Geographic links identify the named location, not necessarily an exact excavation trench.",
        "arMuted"
      ),
      make("h3","Research resources")
    );

    record.sources.forEach(key => {

      const source = sources[key];

      const p = make("p");

      p.appendChild(
        link(source[0],source[1])
      );

      detail.appendChild(p);
    });

    detail.appendChild(
      make(
        "p",
        "Resource links include institutional collections and research gateways. Search the artifact name in the relevant collection. These are not all item-level excavation citations.",
        "arMuted"
      )
    );

    detail.appendChild(
      make("h3","Research citation")
    );

    const citation = make("textarea");

    citation.value = report(record);

    citation.readOnly = true;

    detail.appendChild(citation);

    const saveButton = button(
      saved.includes(record.id)
        ? "Remove bookmark"
        : "Bookmark evidence",
      () => toggleSaved(record.id,saveButton)
    );

    actions(detail,[
      saveButton,

      button("Copy research record",() => {
        copyText(report(record));
      }),

      button("Download evidence record",() => {

        download(
          report(record),
          record.id + "-research.txt"
        );
      }),

      button("Add to notebook",() => {

        notes +=
          (notes ? "\n\n" : "") +
          report(record);

        saveStorage();

        selected = null;
        view = "notes";

        render();
      })
    ]);

    output.appendChild(detail);

    detail.scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }

  function matchesPeriod(record,period) {

    if(period === "bronze") {
      return record.year < -1200;
    }

    if(period === "iron") {
      return record.year >= -1200 &&
        record.year < -586;
    }

    if(period === "exile") {
      return record.year >= -586 &&
        record.year < -332;
    }

    if(period === "hellenistic") {
      return record.year >= -332 &&
        record.year < -63;
    }

    if(period === "roman") {
      return record.year >= -63;
    }

    return true;
  }

  function filteredRecords() {

    const query =
      filters.search.trim().toLowerCase();

    const list = records.filter(record => {

      const text = [
        record.title,
        record.location,
        record.region,
        record.date,
        record.type,
        record.description,
        record.significance,
        record.limitations,
        record.references.join(" "),
        evidence[record.evidence].title
      ].join(" ").toLowerCase();

      return (
        !query || text.includes(query)
      ) && (
        !filters.region ||
        record.region === filters.region
      ) && (
        !filters.type ||
        record.type === filters.type
      ) && (
        !filters.evidence ||
        record.evidence === filters.evidence
      ) && matchesPeriod(
        record,
        filters.period
      );
    });

    if(filters.sort === "oldest") {
      list.sort((a,b) => a.year-b.year);
    }

    if(filters.sort === "newest") {
      list.sort((a,b) => b.year-a.year);
    }

    if(filters.sort === "name") {
      list.sort((a,b) =>
        a.title.localeCompare(b.title)
      );
    }

    return list;
  }

  function renderCatalogue() {

    output.append(
      make("h3","Archaeological Evidence Catalogue"),

      make(
        "p",
        "Search discoveries by name, biblical reference, location, period or evidence classification."
      )
    );

    const search = make("input");

    search.value = filters.search;

    search.placeholder =
      "Search Micah, Lachish, Assyria, Pilate...";

    output.appendChild(search);

    const controls = make(
      "div","","arControls"
    );

    const results = make("div");

    function update(key,value) {

      filters[key] = value;

      page = 1;

      draw();
    }

    control(
      controls,
      "Region",
      selectControl(
        [["","All regions"],
        ...regions.map(x => [x,x])],
        filters.region,
        value => update("region",value)
      )
    );

    control(
      controls,
      "Artifact type",
      selectControl(
        [["","All types"],
        ...types.map(x => [x,x])],
        filters.type,
        value => update("type",value)
      )
    );

    control(
      controls,
      "Evidence type",
      selectControl(
        [["","All classifications"],
        ...Object.entries(evidence).map(
          ([key,value]) => [key,value.title]
        )],
        filters.evidence,
        value => update("evidence",value)
      )
    );

    control(
      controls,
      "Date range",
      selectControl(
        [
          ["","All periods"],
          ["bronze","Before 1200 BCE"],
          ["iron","1200–587 BCE"],
          ["exile","586–333 BCE"],
          ["hellenistic","332–64 BCE"],
          ["roman","63 BCE onward"]
        ],
        filters.period,
        value => update("period",value)
      )
    );

    control(
      controls,
      "Sort results",
      selectControl(
        [
          ["featured","Catalogue order"],
          ["oldest","Oldest first"],
          ["newest","Newest first"],
          ["name","Alphabetical"]
        ],
        filters.sort,
        value => update("sort",value)
      )
    );

    output.appendChild(controls);

    actions(output,[
      button("Reset filters",() => {

        filters = {
          search:"",
          region:"",
          type:"",
          evidence:"",
          period:"",
          sort:"featured"
        };

        page = 1;

        render();
      }),

      button("Export matching records",() => {

        download(
          filteredRecords().map(report)
            .join("\n\n================\n\n"),
          "DesertBible-archaeology-results.txt"
        );
      })
    ]);

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const list = filteredRecords();

      const totalPages = Math.max(
        1,
        Math.ceil(list.length/pageSize)
      );

      page = Math.min(page,totalPages);

      results.appendChild(
        make(
          "p",
          list.length +
          " matching evidence records",
          "arMuted"
        )
      );

      const grid = make(
        "div","","arGrid"
      );

      list.slice(
        (page-1)*pageSize,
        page*pageSize
      ).forEach(record => {

        grid.appendChild(
          recordCard(record)
        );
      });

      results.appendChild(grid);

      if(!list.length) {

        results.appendChild(
          make(
            "p",
            "No matching records in this catalogue. Try broader search terms or remove filters."
          )
        );
      }

      const previous = button(
        "Previous page",
        () => {

          page--;

          draw();
        }
      );

      previous.disabled = page <= 1;

      const next = button(
        "Next page",
        () => {

          page++;

          draw();
        }
      );

      next.disabled = page >= totalPages;

      actions(results,[
        previous,
        make(
          "span",
          "Page " + page +
          " of " + totalPages
        ),
        next
      ]);
    }

    search.addEventListener(
      "input",
      () => update("search",search.value)
    );

    draw();
  }

  function renderSites() {

    output.append(
      make("h3","Excavation and Findspot Explorer"),

      make(
        "p",
        "Explore archaeological locations and the objects associated with them."
      )
    );

    const search = make("input");

    search.placeholder =
      "Search Jerusalem, Nineveh, Corinth...";

    output.appendChild(search);

    const results = make("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const query =
        search.value.trim().toLowerCase();

      const grouped = new Map();

      records.forEach(record => {

        if(!grouped.has(record.location)) {
          grouped.set(record.location,[]);
        }

        grouped.get(record.location).push(record);
      });

      const grid = make(
        "div","","arGrid"
      );

      grid.style.marginTop = "15px";

      Array.from(grouped.entries())
        .sort((a,b) => a[0].localeCompare(b[0]))
        .forEach(([location,list]) => {

          const text = [
            location,
            ...list.map(record =>
              record.title + " " + record.region
            )
          ].join(" ").toLowerCase();

          if(query && !text.includes(query)) {
            return;
          }

          const card = make(
            "article","","arCard"
          );

          card.append(
            make("div","🏛","arIcon"),
            make("h3",location),
            make(
              "p",
              list.length +
              " related catalogue records",
              "arMuted"
            )
          );

          list.forEach(record => {

            const row = make("p");

            row.appendChild(
              button(record.title,() => {

                selected = record.id;

                render();
              })
            );

            card.appendChild(row);
          });

          card.appendChild(
            link(
              "Explore location on map",
              mapURL(location)
            )
          );

          grid.appendChild(card);
        });

      if(!grid.childElementCount) {
        grid.appendChild(
          make("p","No matching findspots.")
        );
      }

      results.appendChild(grid);
    }

    search.addEventListener("input",draw);

    draw();
  }

  function renderTimeline() {

    output.append(
      make("h3","Archaeological Evidence Timeline"),

      make(
        "p",
        "Explore the chronological development of material evidence from ancient Mesopotamia to the Roman and Byzantine periods."
      ),

      make(
        "p",
        "Dates refer to artifact production, associated events or approximate occupation periods. Representative sorting years are not exact archaeological dates.",
        "arLimit"
      )
    );

    const select = selectControl(
      [
        ["","All periods"],
        ["bronze","Before 1200 BCE"],
        ["iron","1200–587 BCE"],
        ["exile","586–333 BCE"],
        ["hellenistic","332–64 BCE"],
        ["roman","63 BCE onward"]
      ],
      "",
      draw
    );

    output.appendChild(select);

    const timeline = make(
      "div","","arTimeline"
    );

    timeline.style.marginTop = "20px";

    output.appendChild(timeline);

    function draw() {

      timeline.replaceChildren();

      records.filter(record =>
        matchesPeriod(record,select.value)
      ).sort((a,b) =>
        a.year-b.year
      ).forEach(record => {

        const event = make(
          "article","","arEvent"
        );

        event.append(
          make(
            "span",record.date,"arTag"
          ),
          make("h3",record.title),
          make(
            "p",
            record.location,
            "arMuted"
          ),
          make("p",record.significance),
          button("Study this evidence",() => {

            selected = record.id;

            render();
          })
        );

        timeline.appendChild(event);
      });
    }

    draw();
  }

  function matchPassage(record,name,ch) {

    return record.references.some(reference => {

      if(reference === name) {
        return true;
      }

      if(!reference.startsWith(name + " ")) {
        return false;
      }

      const rest =
        reference.slice(name.length).trim();

      const match = rest.match(/^(\d+)/);

      return match &&
        Number(match[1]) === Number(ch);
    });
  }

  function renderScripture() {

    output.append(
      make("h3","Biblical Archaeology Connections"),

      make(
        "p",
        "Select a biblical book and chapter to investigate relevant material evidence."
      )
    );

    const controls = make(
      "div","","arControls"
    );

    const bookSelect = selectControl(
      books.map(
        (row,index) => [String(index),row[0]]
      ),
      String(bookIndex),
      value => {

        bookIndex = Number(value);

        chapter = 1;

        render();
      }
    );

    const chapters = Array.from(
      {length:books[bookIndex][1]},
      (_,index) => [
        String(index+1),
        "Chapter " + (index+1)
      ]
    );

    const chapterSelect = selectControl(
      chapters,
      String(chapter),
      value => {

        chapter = Number(value);

        render();
      }
    );

    control(controls,"Book",bookSelect);

    control(
      controls,"Chapter",chapterSelect
    );

    output.appendChild(controls);

    const reference =
      books[bookIndex][0] + " " + chapter;

    output.appendChild(
      make("h3",reference)
    );

    const preview = make(
      "div","","arPanel"
    );

    preview.append(
      make(
        "h4",
        "Scripture reference — World English Bible"
      )
    );

    const passage = make(
      "div",
      "Select Load Scripture to read the passage."
    );

    const loadButton = button(
      "Load Scripture",
      async () => {

        const request = ++requestCounter;

        loadButton.disabled = true;

        passage.textContent =
          "Loading Scripture…";

        try {

          const response = await fetch(
            "https://bible-api.com/" +
            encodeURIComponent(reference) +
            "?translation=web"
          );

          if(!response.ok) {
            throw new Error(
              "HTTP " + response.status
            );
          }

          const data = await response.json();

          if(request !== requestCounter) {
            return;
          }

          if(!Array.isArray(data.verses)) {
            throw new Error(
              "Passage unavailable."
            );
          }

          passage.replaceChildren();

          data.verses.forEach(verse => {

            const row = make(
              "div","","arReference"
            );

            row.append(
              make(
                "strong",
                verse.verse + " "
              ),
              document.createTextNode(
                verse.text
              )
            );

            passage.appendChild(row);
          });

        } catch(error) {

          passage.textContent =
            "Scripture could not be retrieved. " +
            "Use the external Scripture link.";

        } finally {

          loadButton.disabled = false;
        }
      }
    );

    preview.append(
      loadButton,
      passage,
      link(
        "Open passage in STEP Bible",
        "https://www.stepbible.org/?q=" +
        encodeURIComponent(
          "reference=" + reference
        )
      )
    );

    output.appendChild(preview);

    const matched = records.filter(record =>
      matchPassage(
        record,
        books[bookIndex][0],
        chapter
      )
    );

    const section = make(
      "div","","arPanel"
    );

    section.append(
      make("h3","Related Archaeological Evidence"),
      make(
        "p",
        matched.length +
        " related catalogue records",
        "arMuted"
      )
    );

    if(!matched.length) {

      section.appendChild(
        make(
          "p",
          "No archaeological records are currently indexed specifically to this selection. This does not establish an absence of relevant historical evidence.",
          "arLimit"
        )
      );
    }

    const grid = make(
      "div","","arGrid"
    );

    matched.forEach(record => {

      grid.appendChild(
        recordCard(record)
      );
    });

    section.appendChild(grid);

    output.appendChild(section);

    output.appendChild(
      make(
        "p",
        "Biblical connections are editorial research associations. Book-level references provide general context and do not necessarily apply directly to every chapter.",
        "arLimit"
      )
    );
  }

  function renderMethods() {

    output.append(
      make("h3","Archaeological Research Methods"),

      make(
        "p",
        "Understand how archaeological evidence is discovered, dated, interpreted and evaluated."
      )
    );

    const grid = make(
      "div","","arGrid"
    );

    methods.forEach(row => {

      const card = make(
        "article","","arCard"
      );

      card.append(
        make("h3",row[0]),
        make("p",row[1]),
        make("p",row[2],"arLimit")
      );

      grid.appendChild(card);
    });

    output.appendChild(grid);

    const checklist = make(
      "section","","arPanel"
    );

    checklist.append(
      make("h3","Evidence Evaluation Checklist"),

      make(
        "p",
        "Use this checklist when assessing archaeological claims."
      )
    );

    [
      "Identify the original excavation or publication.",
      "Confirm the artifact's documented findspot.",
      "Check the proposed date and dating method.",
      "Distinguish surviving text from reconstructed text.",
      "Consult alternative scholarly interpretations.",
      "Determine whether the evidence directly supports the stated claim.",
      "Identify possible political or religious bias in ancient sources.",
      "Separate archaeological conclusions from theological interpretations.",
      "Record collection numbers and publication details when available.",
      "Document remaining uncertainty."
    ].forEach(text => {

      const row = make(
        "label","","arReference"
      );

      row.style.display = "flex";
      row.style.gap = "10px";

      const check = make("input");

      check.type = "checkbox";

      check.style.width = "auto";

      row.append(
        check,
        document.createTextNode(text)
      );

      checklist.appendChild(row);
    });

    output.appendChild(checklist);
  }

  function renderLibrary() {

    output.append(
      make(
        "h3",
        "Museum and Academic Research Library"
      ),

      make(
        "p",
        "Access institutional collections, archaeological publications, ancient inscriptions and manuscript archives."
      )
    );

    const search = make("input");

    search.placeholder =
      "Search museum, inscriptions, archaeology...";

    output.appendChild(search);

    const results = make("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const query =
        search.value.toLowerCase().trim();

      Object.values(sources).filter(source =>
        source.join(" ")
          .toLowerCase().includes(query)
      ).forEach(source => {

        const entry = make(
          "div","","arEntry"
        );

        entry.append(
          make("h3",source[0]),
          link(
            "Open research resource",
            source[1]
          )
        );

        results.appendChild(entry);
      });

      if(!results.childElementCount) {

        results.appendChild(
          make("p","No matching resources.")
        );
      }
    }

    search.addEventListener("input",draw);

    draw();

    const publications = make(
      "div","","arPanel"
    );

    publications.append(
      make("h3","Recommended Academic Reading"),

      make(
        "p",
        "Amihai Mazar — Archaeology of the Land of the Bible: 10,000–586 B.C.E. (1990)."
      ),

      make(
        "p",
        "Ephraim Stern — Archaeology of the Land of the Bible, Volume II: The Assyrian, Babylonian, and Persian Periods, 732–332 B.C.E. (2001)."
      ),

      make(
        "p",
        "William G. Dever — Beyond the Texts: An Archaeological Portrait of Ancient Israel and Judah (2017)."
      ),

      make(
        "p",
        "Israel Finkelstein and Neil Asher Silberman — The Bible Unearthed (2001)."
      ),

      make(
        "p",
        "Eric H. Cline — Biblical Archaeology: A Very Short Introduction (2009)."
      ),

      make(
        "p",
        "Jodi Magness — The Archaeology of the Holy Land: From the Destruction of Solomon's Temple to the Muslim Conquest (2012)."
      ),

      link(
        "Find books through WorldCat",
        "https://search.worldcat.org/"
      ),

      make(
        "p",
        "These publications represent different scholarly approaches. Their conclusions should be compared rather than treated as interchangeable.",
        "arLimit"
      )
    );

    output.appendChild(publications);
  }

  function renderSaved() {

    output.append(
      make("h3","Saved Archaeological Evidence")
    );

    const list = records.filter(record =>
      saved.includes(record.id)
    );

    if(!list.length) {

      output.appendChild(
        make(
          "p",
          "Bookmark archaeological records to build your personal evidence collection."
        )
      );

      return;
    }

    const grid = make(
      "div","","arGrid"
    );

    list.forEach(record => {

      grid.appendChild(
        recordCard(record)
      );
    });

    output.appendChild(grid);

    actions(output,[
      button("Download evidence collection",() => {

        download(
          list.map(report)
            .join("\n\n================\n\n"),
          "DesertBible-archaeology-collection.txt"
        );
      })
    ]);
  }

  function renderNotes() {

    output.append(
      make("h3","Archaeological Research Notebook"),

      make(
        "p",
        "Record observations, source comparisons, excavation questions and evidence assessments."
      )
    );

    const area = make("textarea");

    area.value = notes;

    area.placeholder =
      "Enter archaeological research notes...";

    area.addEventListener("input",() => {
      notes = area.value;
    });

    output.appendChild(area);

    const status = make(
      "p","","arMuted"
    );

    actions(output,[
      button("Save notebook",() => {

        status.textContent = saveStorage()
          ? "Notebook saved in this browser."
          : "Storage unavailable. Download your notebook.";
      }),

      button("Download notebook",() => {

        download(
          notes,
          "DesertBible-archaeology-notebook.txt"
        );
      }),

      button("Copy notebook",() => {
        copyText(notes);
      })
    ]);

    output.append(
      status,

      make(
        "p",
        "Bookmarks and notebook entries are stored locally on this device.",
        "arMuted"
      )
    );
  }

  function render() {

    requestCounter++;

    output.replaceChildren();

    root.querySelectorAll(
      "[data-ar-tab]"
    ).forEach(node => {

      const active =
        node.dataset.arTab === view;

      node.classList.toggle(
        "arActive",active
      );

      node.setAttribute(
        "aria-pressed",String(active)
      );
    });

    if(selected) {

      const record = records.find(
        item => item.id === selected
      );

      if(record) {

        recordDetail(record);

        return;
      }
    }

    if(view === "catalogue") {
      renderCatalogue();
    }

    if(view === "sites") {
      renderSites();
    }

    if(view === "timeline") {
      renderTimeline();
    }

    if(view === "scripture") {
      renderScripture();
    }

    if(view === "methods") {
      renderMethods();
    }

    if(view === "library") {
      renderLibrary();
    }

    if(view === "saved") {
      renderSaved();
    }

    if(view === "notes") {
      renderNotes();
    }
  }

  $("arRecordCount").textContent =
    records.length;

  $("arSourceCount").textContent =
    Object.keys(sources).length;

  $("arRegionCount").textContent =
    regions.length;

  Object.values(evidence).forEach(item => {

    const card = make(
      "div","","arCard"
    );

    card.append(
      make("h4",item.title),
      make("p",item.description)
    );

    $("arStandards").appendChild(card);
  });

  root.querySelectorAll(
    "[data-ar-tab]"
  ).forEach(node => {

    node.addEventListener("click",() => {

      selected = null;

      view = node.dataset.arTab;

      render();
    });
  });

  $("arClose").addEventListener("click",() => {

    requestCounter++;

    workspace.remove();
  });

  render();

  workspace.scrollIntoView({
    behavior:"smooth",
    block:"start"
  });

}

function openTheology(workspace) {
  "use strict";

  const sources = {

    saet: [
      "St Andrews Encyclopaedia of Theology",
      "Academic theological research",
      "https://www.saet.ac.uk/Christianity/ChristianTheology"
    ],

    nicaea: [
      "Rebecca Lyman — The Theology of the Council of Nicaea",
      "Academic historical theology",
      "https://www.saet.ac.uk/Christianity/TheTheologyoftheCouncilofNicaea"
    ],

    kinzig: [
      "Wolfram Kinzig — The Creed of Nicaea",
      "Peer-reviewed research, 2023",
      "https://doi.org/10.1111/erev.12782"
    ],

    catholic: [
      "Catechism of the Catholic Church",
      "Roman Catholic doctrinal source",
      "https://www.vatican.va/content/catechism/en.html"
    ],

    orthodox: [
      "Greek Orthodox Archdiocese — Sources of Orthodox Teaching",
      "Eastern Orthodox doctrinal source",
      "https://www.goarch.org/-/the-basic-sources-of-the-teachings-of-the-eastern-orthodox-church"
    ],

    orthodoxCreed: [
      "Demetrios Bathrellos — Nicene-Constantinopolitan Creed",
      "Eastern Orthodox theological explanation",
      "https://www.goarch.org/-/the-nicene-constantinopolitan-creed"
    ],

    oca: [
      "Orthodox Church in America — The Orthodox Faith",
      "Eastern Orthodox theological instruction",
      "https://www.oca.org/orthodoxy/the-orthodox-faith"
    ],

    concord: [
      "Book of Concord",
      "Lutheran confessional documents",
      "https://bookofconcord.org/"
    ],

    westminster: [
      "Westminster Confession of Faith",
      "Presbyterian and Reformed confession",
      "https://www.opc.org/wcf.html"
    ],

    crc: [
      "Christian Reformed Church — Ecumenical Creeds and Confessions",
      "Reformed doctrinal documents",
      "https://www.crcna.org/welcome/beliefs"
    ],

    anglican: [
      "Thirty-Nine Articles of Religion",
      "Historic Anglican confession",
      "https://www.anglicancommunion.org/"
    ],

    baptist: [
      "Baptist Faith and Message",
      "Southern Baptist confession",
      "https://bfm.sbc.net/"
    ],

    methodist: [
      "United Methodist Church — What We Believe",
      "Wesleyan and Methodist teaching",
      "https://www.umc.org/en/what-we-believe"
    ],

    pentecostal: [
      "Assemblies of God — Fundamental Truths",
      "Classical Trinitarian Pentecostal doctrine",
      "https://ag.org/Beliefs/Statement-of-Fundamental-Truths"
    ],

    oriental: [
      "Coptic Orthodox Diocese of the Southern United States",
      "Oriental Orthodox teaching",
      "https://www.suscopts.org/"
    ],

    fathers: [
      "Early Church Fathers",
      "Historical Christian writings",
      "https://www.newadvent.org/fathers/"
    ],

    aquinas: [
      "Thomas Aquinas — Summa Theologiae",
      "Medieval systematic theology",
      "https://www.newadvent.org/summa/"
    ],

    ccel: [
      "Christian Classics Ethereal Library",
      "Historical theological literature",
      "https://www.ccel.org/"
    ],

    ligonier: [
      "Ligonier — Creeds and Confessions",
      "Reformed theological introduction",
      "https://learn.ligonier.org/guides/creeds-and-confessions"
    ],

    odyssey: [
      "Bible Odyssey",
      "Society of Biblical Literature public scholarship",
      "https://www.bibleodyssey.org/"
    ],

    step: [
      "STEP Bible",
      "Biblical text and original-language research",
      "https://www.stepbible.org/"
    ],

    sep: [
      "Stanford Encyclopedia of Philosophy",
      "Academic philosophical research",
      "https://plato.stanford.edu/"
    ],

    craig: [
      "William Lane Craig — Reasonable Faith",
      "Philosophical theology and apologetics",
      "https://www.reasonablefaith.org/"
    ],

    lennox: [
      "John Lennox",
      "Science, Christianity and apologetics",
      "https://www.johnlennox.org/"
    ],

    huff: [
      "Wesley Huff",
      "Biblical manuscripts and apologetics",
      "https://www.wesleyhuff.com/"
    ],

    knechtle: [
      "Cliffe and Stuart Knechtle — Give Me an Answer",
      "Christian apologetics and public dialogue",
      "https://www.givemeananswer.org/"
    ],

    yale: [
      "Yale Open Courses",
      "Academic biblical and historical studies",
      "https://oyc.yale.edu/"
    ],

    atla: [
      "Atla",
      "Theological bibliography and academic research",
      "https://www.atla.com/"
    ],

    ixtheo: [
      "Index Theologicus",
      "International theological bibliography",
      "https://ixtheo.de/"
    ],

    worldcat: [
      "WorldCat",
      "Academic books and library discovery",
      "https://search.worldcat.org/"
    ]

  };

  /*
    Doctrine structure:

    Title
    Theological discipline
    Description
    Scripture references
    Theological significance
    Interpretive questions
    Research source keys
  */

  const doctrines = [

    [
      "The Existence of God",
      "Theology Proper",
      "Christian theology begins with God as the creator and sustainer of all reality, rather than as one being among other created beings.",
      ["Genesis 1:1","Exodus 3:14","Psalm 19:1-4","Romans 1:19-20","Hebrews 11:6"],
      "Provides the foundation for creation, revelation, worship and moral accountability.",
      "The relationship between philosophical arguments, natural revelation, religious experience and faith remains debated.",
      ["saet","sep","craig","aquinas"]
    ],

    [
      "Divine Attributes",
      "Theology Proper",
      "Christian theologians describe God through attributes including holiness, goodness, justice, wisdom, knowledge, power and faithfulness.",
      ["Exodus 34:6-7","Psalm 90:2","Psalm 139:1-18","Isaiah 6:3","1 John 4:8"],
      "Explores the character of God and how divine perfection relates to creation.",
      "Debates concern divine simplicity, timelessness, immutability, impassibility and the language used about God.",
      ["saet","aquinas","westminster","sep"]
    ],

    [
      "The Trinity",
      "Theology Proper",
      "Historic Nicene Christianity confesses one God in three distinct persons: Father, Son and Holy Spirit. The persons are not three separate gods or merely temporary manifestations.",
      ["Deuteronomy 6:4","Matthew 28:19","John 1:1-3","John 14:16-17","2 Corinthians 13:14"],
      "Connects biblical monotheism with the divinity of Christ and the Holy Spirit.",
      "The formal terminology developed through theological controversy. Models of divine personhood and the procession of the Spirit remain debated.",
      ["nicaea","kinzig","orthodoxCreed","catholic","concord"]
    ],

    [
      "Creation",
      "Theology Proper",
      "Scripture presents the world as dependent upon God's creative activity. Classical Christian theology developed the doctrine of creation from nothing.",
      ["Genesis 1","Genesis 2","Psalm 104","John 1:3","Colossians 1:16","Hebrews 11:3"],
      "Affirms the distinction between Creator and creation and the goodness of created existence.",
      "Christians disagree about Genesis chronology, literary genre and the relationship between creation and evolutionary science.",
      ["saet","catholic","westminster","lennox"]
    ],

    [
      "Divine Providence",
      "Theology Proper",
      "Providence concerns God's preservation and governance of creation and the unfolding of history.",
      ["Genesis 50:20","Psalm 103:19","Proverbs 16:9","Matthew 10:29-31","Romans 8:28"],
      "Examines the relationship between divine sovereignty, human action and historical events.",
      "Theological traditions differ regarding determinism, divine permission, creaturely freedom and contingency.",
      ["westminster","catholic","sep","craig"]
    ],

    [
      "General Revelation",
      "Bibliology",
      "General revelation describes knowledge of God understood to be available through creation, human experience and moral awareness.",
      ["Psalm 19:1-6","Acts 17:24-28","Romans 1:19-20","Romans 2:14-15"],
      "Provides a foundation for natural theology and discussions about knowledge of God.",
      "The extent and saving significance of such knowledge are disputed.",
      ["saet","aquinas","craig","westminster"]
    ],

    [
      "Special Revelation",
      "Bibliology",
      "Special revelation concerns God's particular self-disclosure through historical acts, prophetic communication and Jesus Christ.",
      ["Exodus 3","Deuteronomy 18:15-22","John 1:14-18","Hebrews 1:1-3"],
      "Distinguishes particular divine disclosure from general knowledge of God.",
      "Traditions differ over the relationship between Scripture, church tradition and continuing revelation.",
      ["catholic","orthodox","westminster","saet"]
    ],

    [
      "Biblical Inspiration",
      "Bibliology",
      "Christian traditions affirm the divine origin or inspiration of Scripture while recognizing its human authorship and historical settings.",
      ["2 Timothy 3:16-17","2 Peter 1:20-21","Hebrews 1:1-2"],
      "Concerns the theological basis of biblical authority.",
      "Inspiration, inerrancy, infallibility and interpretive authority are distinguished differently across traditions.",
      ["catholic","westminster","orthodox","baptist"]
    ],

    [
      "The Biblical Canon",
      "Bibliology",
      "The canon identifies writings received as authoritative Scripture within a religious community.",
      ["Luke 24:44","Romans 15:4","2 Peter 3:15-16"],
      "Examines the transmission, recognition and authority of biblical books.",
      "Protestant, Roman Catholic, Eastern Orthodox and other Christian canons differ, particularly regarding Old Testament books.",
      ["odyssey","catholic","orthodox","huff"]
    ],

    [
      "Biblical Interpretation",
      "Bibliology",
      "Hermeneutics investigates the principles by which Scripture is interpreted, including linguistic, historical, literary and theological context.",
      ["Nehemiah 8:8","Luke 24:27","Acts 17:11","2 Timothy 2:15"],
      "Connects careful textual examination with responsible theological interpretation.",
      "Historical-critical, canonical, allegorical and theological approaches may produce different readings.",
      ["step","odyssey","saet","yale"]
    ],

    [
      "The Divinity of Christ",
      "Christology",
      "Nicene Christianity identifies Jesus Christ as the eternal divine Son who shares the divine nature of the Father.",
      ["John 1:1-18","John 20:28","Philippians 2:6-11","Colossians 1:15-20","Hebrews 1:1-12"],
      "Forms a central foundation of historic Christian worship and salvation.",
      "Individual passages require examination within their literary contexts; Nicene terminology represents a developed doctrinal synthesis.",
      ["nicaea","kinzig","fathers","orthodoxCreed"]
    ],

    [
      "The Humanity of Christ",
      "Christology",
      "Christian theology affirms that Jesus possessed genuine human existence, experiencing growth, suffering and death.",
      ["Luke 2:52","John 1:14","John 11:35","Hebrews 2:14-18","Hebrews 4:15"],
      "Connects the incarnation with Christ's representative and redemptive role.",
      "The relationship between divine knowledge and genuine human experience remains a subject of theological inquiry.",
      ["fathers","catholic","concord","saet"]
    ],

    [
      "The Incarnation",
      "Christology",
      "The incarnation concerns the eternal Son assuming human nature. The Chalcedonian tradition confesses Christ as one person in two natures.",
      ["John 1:14","Philippians 2:6-8","Galatians 4:4","Hebrews 2:14"],
      "Protects the confession of Christ's full divinity and full humanity.",
      "Oriental Orthodox churches reject the Chalcedonian formulation while affirming Christ's genuine divinity and humanity through Miaphysite terminology.",
      ["catholic","oriental","oca","fathers"]
    ],

    [
      "The Virgin Birth",
      "Christology",
      "Matthew and Luke describe Jesus' conception in relation to divine activity and Mary's virginity.",
      ["Matthew 1:18-25","Luke 1:26-38"],
      "Functions within Christian theology as an affirmation of God's initiative in the incarnation.",
      "Historical arguments, the interpretation of Isaiah 7:14 and subsequent Marian doctrines require separate evaluation.",
      ["catholic","orthodox","odyssey"]
    ],

    [
      "The Atoning Death of Christ",
      "Christology",
      "The New Testament interprets Jesus' death through sacrifice, reconciliation, redemption, victory and the forgiveness of sins.",
      ["Isaiah 53","Mark 10:45","Romans 3:21-26","2 Corinthians 5:18-21","1 Peter 2:24"],
      "Addresses how Christ's death relates to reconciliation between God and humanity.",
      "Penal substitution, satisfaction, Christus Victor, recapitulation and moral influence emphasize different aspects of atonement.",
      ["saet","aquinas","westminster","fathers"]
    ],

    [
      "The Resurrection of Jesus",
      "Christology",
      "The New Testament proclaims that Jesus was raised from the dead following his crucifixion.",
      ["Matthew 28","Luke 24","John 20","Acts 2:22-36","1 Corinthians 15:3-28"],
      "The resurrection is foundational to Christian proclamation, hope and eschatology.",
      "Historical evaluation of testimony must be distinguished from theological judgments concerning divine causation.",
      ["craig","saet","odyssey","fathers"]
    ],

    [
      "Ascension and Exaltation",
      "Christology",
      "The New Testament portrays the risen Christ as exalted to divine authority and describes his ascension.",
      ["Luke 24:50-53","Acts 1:6-11","Ephesians 1:20-23","Hebrews 1:3"],
      "Connects Christ's resurrection with his reign and continuing priestly ministry.",
      "Questions concern spatial language, visionary description and theological symbolism.",
      ["catholic","oca","saet"]
    ],

    [
      "The Person of the Holy Spirit",
      "Pneumatology",
      "Nicene Christian theology confesses the Holy Spirit as divine and personally distinct from the Father and Son.",
      ["John 14:16-17","John 16:7-15","Acts 5:3-4","1 Corinthians 12:4-11"],
      "Connects divine presence with revelation, salvation, worship and the Church.",
      "Eastern and Western traditions disagree about the Filioque and the proper formulation of the Spirit's eternal procession.",
      ["orthodoxCreed","catholic","concord"]
    ],

    [
      "The Gifts of the Spirit",
      "Pneumatology",
      "The New Testament describes diverse spiritual gifts intended to serve the believing community.",
      ["Romans 12:3-8","1 Corinthians 12","1 Corinthians 14","Ephesians 4:11-16"],
      "Examines the relationship between spiritual empowerment, ministry and communal order.",
      "Continuationists and cessationists disagree regarding the continuing operation of certain revelatory and miraculous gifts.",
      ["pentecostal","westminster","saet"]
    ],

    [
      "Baptism in the Holy Spirit",
      "Pneumatology",
      "The New Testament uses language of baptism in or with the Holy Spirit in connection with Christ and the believing community.",
      ["Matthew 3:11","Acts 1:5","Acts 2","Acts 10:44-48","1 Corinthians 12:13"],
      "Concerns initiation into Christian life and spiritual empowerment.",
      "Many classical Pentecostals distinguish Spirit baptism from conversion, while other traditions understand it primarily as incorporation into Christ.",
      ["pentecostal","baptist","oca"]
    ],

    [
      "The Fruit of the Spirit",
      "Pneumatology",
      "Paul describes moral and spiritual qualities associated with life directed by the Holy Spirit.",
      ["Galatians 5:16-26","Romans 8:1-14","Ephesians 5:8-10"],
      "Connects theological belief with ethical transformation.",
      "Traditions differ over the precise relationship between divine grace, human cooperation and spiritual growth.",
      ["methodist","catholic","westminster"]
    ],

    [
      "Humanity in the Image of God",
      "Theological Anthropology",
      "Genesis identifies humanity as created in God's image and likeness.",
      ["Genesis 1:26-28","Genesis 9:6","Psalm 8","James 3:9"],
      "Provides a theological foundation for dignity, moral responsibility and human vocation.",
      "Interpretations emphasize relational, substantive, functional or representative dimensions of the divine image.",
      ["saet","catholic","oca"]
    ],

    [
      "Human Nature and the Soul",
      "Theological Anthropology",
      "Christian theology examines human existence as embodied, spiritual and dependent upon God.",
      ["Genesis 2:7","Matthew 10:28","1 Thessalonians 5:23","1 Corinthians 15:42-49"],
      "Concerns personal identity, death and resurrection.",
      "Dualist, physicalist and other accounts differ regarding the relationship between body, soul and spirit.",
      ["sep","aquinas","saet"]
    ],

    [
      "Human Freedom",
      "Theological Anthropology",
      "Theological accounts of freedom seek to explain human agency and responsibility in relation to divine sovereignty and grace.",
      ["Deuteronomy 30:19","Joshua 24:15","Romans 9","Philippians 2:12-13"],
      "Shapes understandings of moral accountability, sin and salvation.",
      "Compatibilist, libertarian and other models disagree about what freedom requires.",
      ["sep","craig","westminster","methodist"]
    ],

    [
      "Sin",
      "Hamartiology",
      "Biblical literature describes sin through disobedience, injustice, rebellion, corruption and failure to fulfill God's purposes.",
      ["Genesis 3","Psalm 51","Romans 3:23","Romans 6:23","James 4:17"],
      "Explains the need for reconciliation, forgiveness and restoration.",
      "Theological traditions differ about the inheritance of guilt, corruption and the consequences of ancestral sin.",
      ["catholic","oca","westminster"]
    ],

    [
      "Original and Ancestral Sin",
      "Hamartiology",
      "Christian traditions relate humanity's fallen condition to the disobedience associated with Adam.",
      ["Genesis 3","Romans 5:12-21","1 Corinthians 15:21-22"],
      "Connects human brokenness with the restorative work of Christ.",
      "Western and Eastern traditions formulate inherited guilt, mortality and corruption differently; substantial diversity also exists within these traditions.",
      ["catholic","westminster","oca","fathers"]
    ],

    [
      "Repentance",
      "Soteriology",
      "Repentance involves turning away from sin and toward God, including a transformation of intention and conduct.",
      ["Ezekiel 18:30-32","Mark 1:15","Acts 2:38","2 Corinthians 7:10"],
      "Connects conversion with moral and spiritual transformation.",
      "Traditions differ concerning sacramental penance and the relationship between repentance and faith.",
      ["catholic","baptist","westminster"]
    ],

    [
      "Grace",
      "Soteriology",
      "Grace describes God's freely given favor and saving activity toward humanity.",
      ["John 1:16-17","Romans 5:15-21","Ephesians 2:8-10","Titus 2:11-14"],
      "Affirms that salvation depends upon divine initiative rather than autonomous human merit.",
      "Debates concern prevenient grace, irresistible grace, cooperation and sacramental mediation.",
      ["westminster","methodist","catholic","concord"]
    ],

    [
      "Justification",
      "Soteriology",
      "Justification concerns humanity being accepted as righteous before God through divine saving activity.",
      ["Romans 3:21-28","Romans 5:1","Galatians 2:16","James 2:14-26"],
      "Addresses guilt, righteousness, faith and reconciliation.",
      "Protestant and Roman Catholic accounts differ in how they relate declaration, transformation, grace, faith and works.",
      ["concord","westminster","catholic","methodist"]
    ],

    [
      "Regeneration",
      "Soteriology",
      "Regeneration describes spiritual renewal or new birth associated with God's saving work.",
      ["John 3:3-8","Titus 3:5","1 Peter 1:23","2 Corinthians 5:17"],
      "Concerns the beginning of renewed life in Christ.",
      "Debates concern the relationship between regeneration, faith, conversion and baptism.",
      ["baptist","catholic","concord","westminster"]
    ],

    [
      "Sanctification",
      "Soteriology",
      "Sanctification concerns being set apart for God and transformed toward holiness.",
      ["Romans 6:19-22","1 Corinthians 6:11","1 Thessalonians 4:3","Hebrews 12:14"],
      "Explores ongoing spiritual and ethical transformation.",
      "Reformed, Wesleyan, Catholic and Orthodox traditions emphasize different aspects of holiness and participation in divine grace.",
      ["methodist","westminster","catholic","oca"]
    ],

    [
      "Election and Predestination",
      "Soteriology",
      "Biblical language concerning election describes God's choosing and purposes for individuals and communities.",
      ["Deuteronomy 7:6-8","Romans 8:28-30","Romans 9","Ephesians 1:3-14"],
      "Concerns salvation, divine initiative and God's purposes in history.",
      "Reformed, Arminian, Molinist and other interpretations differ regarding conditionality, foreknowledge and human freedom.",
      ["westminster","methodist","craig","sep"]
    ],

    [
      "Perseverance and Assurance",
      "Soteriology",
      "Christian theology considers how believers continue in faith and how they may understand assurance of salvation.",
      ["John 10:27-29","Romans 8:31-39","Hebrews 6:4-8","1 John 5:13"],
      "Connects faith, divine preservation and spiritual responsibility.",
      "Traditions disagree on whether genuine believers may finally abandon saving faith.",
      ["westminster","methodist","catholic"]
    ],

    [
      "Union with Christ",
      "Soteriology",
      "The New Testament depicts believers as participating in Christ's death, resurrection and renewed life.",
      ["John 15:1-8","Romans 6:1-11","Galatians 2:20","Colossians 3:1-4"],
      "Provides a framework connecting justification, sanctification and spiritual participation.",
      "The relationship between mystical participation, legal righteousness and sacramental life varies among traditions.",
      ["saet","westminster","oca","catholic"]
    ],

    [
      "Theosis",
      "Soteriology",
      "Theosis is especially prominent in Eastern Christian theology and describes participation in divine life through grace, without becoming identical to God's essence.",
      ["John 17:20-23","Romans 8:29","2 Corinthians 3:18","2 Peter 1:4"],
      "Emphasizes salvation as transformation, communion and restoration.",
      "Eastern and Western traditions differ in terminology and metaphysical explanations of divine participation.",
      ["oca","orthodox","fathers","saet"]
    ],

    [
      "The Nature of the Church",
      "Ecclesiology",
      "The New Testament describes the Church through images including Christ's body, God's household and a covenant community.",
      ["Matthew 16:18","Acts 2:42-47","1 Corinthians 12:12-27","Ephesians 2:19-22"],
      "Examines Christian identity, communal authority and worship.",
      "Traditions disagree about visible unity, apostolic succession and institutional authority.",
      ["catholic","oca","westminster","baptist"]
    ],

    [
      "Church Leadership",
      "Ecclesiology",
      "The New Testament describes apostles, elders, overseers, deacons and other forms of ministry.",
      ["Acts 14:23","Acts 20:28","1 Timothy 3","Titus 1:5-9"],
      "Addresses leadership, accountability and preservation of teaching.",
      "Episcopal, presbyterian and congregational models organize authority differently.",
      ["anglican","westminster","baptist","catholic"]
    ],

    [
      "Baptism",
      "Sacramental Theology",
      "Christian baptism is associated with discipleship, repentance, incorporation and identification with Christ.",
      ["Matthew 28:19","Acts 2:38","Romans 6:3-4","Colossians 2:12"],
      "Functions as a central Christian initiation practice.",
      "Traditions disagree regarding infant baptism, immersion, sacramental efficacy and the relationship between baptism and regeneration.",
      ["catholic","oca","concord","baptist","westminster"]
    ],

    [
      "The Lord's Supper",
      "Sacramental Theology",
      "The Eucharist or Lord's Supper commemorates and participates in Christian remembrance of Jesus' death.",
      ["Matthew 26:26-29","Luke 22:19-20","1 Corinthians 10:16-17","1 Corinthians 11:23-29"],
      "Expresses Christian communion, thanksgiving and remembrance.",
      "Catholic transubstantiation, Orthodox sacramental mystery, Lutheran sacramental union, Reformed spiritual presence and memorialist views differ.",
      ["catholic","oca","concord","westminster","baptist"]
    ],

    [
      "Prayer and Worship",
      "Practical Theology",
      "Biblical prayer and worship express dependence upon God through praise, petition, confession and thanksgiving.",
      ["Psalm 95","Matthew 6:5-13","John 4:23-24","Philippians 4:6"],
      "Connects doctrine with lived religious practice.",
      "Traditions vary in liturgical forms, spontaneous prayer, intercession and devotional practices.",
      ["oca","catholic","methodist","baptist"]
    ],

    [
      "Christian Mission",
      "Practical Theology",
      "Christian mission concerns proclamation, discipleship, service and witness to the gospel.",
      ["Matthew 28:18-20","Acts 1:8","Romans 10:14-15","2 Corinthians 5:18-20"],
      "Examines how Christian communities understand their responsibilities toward the world.",
      "Debates concern contextualization, social responsibility, evangelism and interreligious relationships.",
      ["saet","baptist","methodist"]
    ],

    [
      "Christian Ethics",
      "Moral Theology",
      "Christian ethics investigates faithful human action in relation to God's character, commandments and the teachings of Christ.",
      ["Micah 6:8","Matthew 5","Matthew 22:37-40","Romans 12"],
      "Connects theological convictions with justice, love, virtue and moral responsibility.",
      "Ethical approaches differ over natural law, divine commands, virtue ethics and contextual reasoning.",
      ["aquinas","sep","catholic","saet"]
    ],

    [
      "Justice and Mercy",
      "Moral Theology",
      "Biblical literature frequently connects covenant faithfulness with justice, compassion and protection of vulnerable people.",
      ["Isaiah 1:17","Amos 5:24","Micah 6:8","Matthew 23:23","James 2:1-9"],
      "Examines the ethical responsibilities of individuals and communities.",
      "Applying ancient prophetic and legal texts to modern political and economic structures requires historical and interpretive care.",
      ["odyssey","saet","catholic"]
    ],

    [
      "Covenant Theology",
      "Biblical Theology",
      "Biblical covenants structure relationships between God and creation, Israel, David's dynasty and the renewed community described in prophetic and Christian texts.",
      ["Genesis 9","Genesis 15","Exodus 19","2 Samuel 7","Jeremiah 31:31-34","Luke 22:20"],
      "Provides a framework for examining continuity and development across Scripture.",
      "Reformed covenant theology, dispensationalism and other frameworks differ concerning Israel, the Church and redemptive history.",
      ["westminster","saet","odyssey"]
    ],

    [
      "The Kingdom of God",
      "Biblical Theology",
      "The kingdom describes God's reign and is central to Jesus' proclamation.",
      ["Daniel 7:13-14","Matthew 6:10","Mark 1:14-15","Luke 17:20-21","Revelation 11:15"],
      "Connects divine sovereignty, salvation, justice and future hope.",
      "Debates concern present and future fulfillment and the relationship between the kingdom and political institutions.",
      ["saet","odyssey","fathers"]
    ],

    [
      "Israel and the Church",
      "Biblical Theology",
      "Christian theology examines the relationship between Israel's covenant traditions and the communities formed around Jesus Christ.",
      ["Genesis 12:1-3","Romans 9","Romans 10","Romans 11","Ephesians 2:11-22"],
      "Concerns covenant continuity, election and the interpretation of prophetic promises.",
      "Different models emphasize continuity, distinction or fulfillment. These debates must not be used to justify antisemitism.",
      ["saet","odyssey","westminster","catholic"]
    ],

    [
      "The Second Coming of Christ",
      "Eschatology",
      "The New Testament anticipates the future appearing of Christ in connection with judgment and salvation.",
      ["Matthew 24:30-36","Acts 1:11","1 Thessalonians 4:13-18","Revelation 22:20"],
      "Provides a central foundation for Christian future hope.",
      "Traditions differ concerning the sequence, symbolism and timing of end-time events.",
      ["catholic","oca","pentecostal","westminster"]
    ],

    [
      "The Resurrection of the Dead",
      "Eschatology",
      "Christian eschatology affirms resurrection rather than treating salvation solely as the survival of an immaterial soul.",
      ["Daniel 12:2","John 5:28-29","1 Corinthians 15","Philippians 3:20-21"],
      "Connects embodied human existence with ultimate restoration.",
      "The nature of resurrection bodies and the intermediate state remain subjects of theological investigation.",
      ["saet","catholic","oca","concord"]
    ],

    [
      "Final Judgment",
      "Eschatology",
      "Biblical texts portray a future divine judgment involving accountability, justice and the disclosure of human deeds.",
      ["Ecclesiastes 12:14","Matthew 25:31-46","Romans 2:6-16","Revelation 20:11-15"],
      "Expresses the ultimate seriousness of moral action and divine justice.",
      "Traditions differ about the relationship between grace, faith, works and final judgment.",
      ["catholic","westminster","concord","oca"]
    ],

    [
      "Hell and Final Destiny",
      "Eschatology",
      "Christian interpretations of final punishment draw upon biblical language of judgment, destruction, exclusion and fire.",
      ["Matthew 10:28","Matthew 25:46","Mark 9:43-48","Revelation 20:10-15"],
      "Concerns divine justice, mercy and the consequences of rejecting God.",
      "Eternal conscious punishment, conditional immortality and universal reconciliation represent competing theological interpretations.",
      ["saet","sep","catholic","westminster"]
    ],

    [
      "The Millennium",
      "Eschatology",
      "Revelation 20 describes a thousand-year reign associated with Christ and the overcoming of evil.",
      ["Revelation 20:1-10","Daniel 7:27","1 Corinthians 15:24-28"],
      "Functions within theological accounts of the consummation of history.",
      "Premillennial, amillennial and postmillennial interpretations differ over chronology and symbolism.",
      ["saet","westminster","pentecostal"]
    ],

    [
      "New Creation",
      "Eschatology",
      "Biblical visions of final restoration describe renewed creation, divine presence and the overcoming of death and suffering.",
      ["Isaiah 65:17-25","Romans 8:18-25","2 Peter 3:13","Revelation 21","Revelation 22"],
      "Expresses Christian hope as the renewal of creation and communion with God.",
      "Debates concern the relationship between the present cosmos and the promised renewed creation.",
      ["saet","oca","catholic"]
    ],

    [
      "Angels",
      "Angelology",
      "Biblical literature describes heavenly beings serving God and carrying out divine purposes.",
      ["Psalm 103:20","Isaiah 6","Luke 1:26-38","Hebrews 1:14"],
      "Concerns the relationship between visible creation and the heavenly realm.",
      "Later angelic hierarchies and classifications extend beyond the explicit detail provided by individual biblical passages.",
      ["aquinas","catholic","fathers"]
    ],

    [
      "Satan and Spiritual Evil",
      "Demonology",
      "Biblical texts describe adversarial spiritual activity through figures and imagery associated with temptation and opposition to God.",
      ["Job 1","Zechariah 3:1-2","Matthew 4:1-11","Ephesians 6:10-18","Revelation 12"],
      "Examines spiritual conflict, temptation and the reality of evil.",
      "The development of biblical concepts of Satan and the interpretation of individual passages require literary and historical attention.",
      ["odyssey","catholic","saet"]
    ],

    [
      "The Problem of Evil",
      "Philosophical Theology",
      "The problem of evil examines how suffering and wrongdoing relate to belief in a powerful, knowledgeable and perfectly good God.",
      ["Job","Psalm 73","Habakkuk 1","Romans 8:18-28"],
      "Addresses a major philosophical and existential challenge to theistic belief.",
      "Free-will defenses, soul-making approaches, skeptical theism and other responses address different aspects of the problem and remain contested.",
      ["sep","craig","lennox","saet"]
    ],

    [
      "Faith and Reason",
      "Philosophical Theology",
      "Christian thinkers investigate how rational inquiry, testimony, religious experience and revelation relate to faith.",
      ["Isaiah 1:18","Acts 17:16-34","Romans 1:20","1 Peter 3:15"],
      "Connects theology with philosophy, apologetics and intellectual responsibility.",
      "Evidentialist, foundationalist, reformed epistemological and other approaches differ regarding rational justification.",
      ["sep","aquinas","craig","lennox"]
    ],

    [
      "Miracles",
      "Philosophical Theology",
      "Biblical miracle narratives portray extraordinary events associated with divine activity and revelation.",
      ["Exodus 14","1 Kings 18","John 11","Acts 3:1-10"],
      "Concerns divine action, testimony and the relationship between nature and God.",
      "Historical assessment of reported events must be distinguished from philosophical and theological explanations of causation.",
      ["sep","craig","lennox","saet"]
    ]

  ].map((r,i) => ({

    id:"TH-" + String(i+1).padStart(3,"0"),
    title:r[0],
    discipline:r[1],
    description:r[2],
    references:r[3],
    significance:r[4],
    debate:r[5],
    sources:r[6]

  }));

  const traditions = [

    [
      "Roman Catholic",
      "Scripture and Sacred Tradition are interpreted within the teaching authority of the Church.",
      "Affirms the Trinity, sacramental life, apostolic succession and salvation through divine grace.",
      "Recognizes seven sacraments and the distinctive authority of the Bishop of Rome.",
      ["catholic","aquinas"]
    ],

    [
      "Eastern Orthodox",
      "Scripture is received within Holy Tradition, liturgical life and the Church's conciliar inheritance.",
      "Emphasizes the Trinity, incarnation, resurrection, sacramental life and theosis.",
      "Rejects universal papal jurisdiction as defined by Roman Catholicism and generally rejects the unilateral addition of the Filioque.",
      ["orthodox","oca","orthodoxCreed"]
    ],

    [
      "Oriental Orthodox",
      "Receives Scripture within ancient ecclesiastical, liturgical and patristic traditions.",
      "Affirms Christ's full divinity and humanity through Miaphysite Christological formulations.",
      "Accepts the first three ecumenical councils but does not receive Chalcedon as an ecumenical council.",
      ["oriental","fathers"]
    ],

    [
      "Lutheran",
      "Receives Scripture as the final doctrinal authority, interpreted through historic Lutheran confessions.",
      "Emphasizes justification by grace through faith and the distinction between law and gospel.",
      "Affirms Christ's true presence in the Lord's Supper and generally practices infant baptism.",
      ["concord"]
    ],

    [
      "Reformed and Presbyterian",
      "Receives Scripture as the supreme authority, with confessions serving as subordinate theological standards.",
      "Emphasizes divine sovereignty, covenant theology and justification by faith.",
      "Classical Presbyterian confessions affirm infant baptism, election and spiritual participation in the Lord's Supper.",
      ["westminster","crc"]
    ],

    [
      "Anglican",
      "Historically emphasizes scriptural authority alongside inherited catholic tradition and theological reasoning.",
      "Affirms historic creeds, liturgical worship and the centrality of Christ.",
      "Contains evangelical, Anglo-Catholic and other theological streams with differing sacramental emphases.",
      ["anglican","saet"]
    ],

    [
      "Baptist",
      "Generally emphasizes biblical authority, voluntary profession of faith and the gathered local church.",
      "Affirms believer's baptism and normally practices immersion.",
      "Baptists differ concerning election, spiritual gifts, church governance and other theological questions.",
      ["baptist"]
    ],

    [
      "Wesleyan and Methodist",
      "Receives Scripture as the primary authority while drawing upon tradition, reason and experience.",
      "Emphasizes prevenient grace, justification, sanctification and Christian holiness.",
      "Classical Wesleyan theology affirms the possibility of resisting grace and stresses spiritual transformation.",
      ["methodist"]
    ],

    [
      "Trinitarian Pentecostal",
      "Emphasizes biblical authority and the continuing activity of the Holy Spirit.",
      "Affirms conversion, spiritual empowerment, healing and continuing spiritual gifts.",
      "Many classical Pentecostal bodies distinguish Spirit baptism from conversion. Pentecostal groups differ in doctrinal details.",
      ["pentecostal"]
    ]

  ];

  const debates = [

    {
      title:"Divine sovereignty and human freedom",
      refs:["Romans 9","Ephesians 1:3-14","Deuteronomy 30:19","1 Timothy 2:4"],
      views:[
        ["Classical Reformed",
         "God's sovereign election is not conditioned upon foreseen human faith.",
         "westminster"],
        ["Wesleyan-Arminian",
         "Divine grace enables a genuinely responsive faith and can be resisted.",
         "methodist"],
        ["Molinism",
         "God's knowledge of counterfactual creaturely choices is used to explain providence and libertarian freedom.",
         "craig"]
      ],
      question:"How do divine foreknowledge, grace, election and genuine human agency relate?"
    },

    {
      title:"The meaning of justification",
      refs:["Romans 3:21-28","Galatians 2:16","James 2:14-26"],
      views:[
        ["Lutheran and Reformed",
         "Justification is distinguished from sanctification and received through faith apart from meritorious works.",
         "concord"],
        ["Roman Catholic",
         "Justification includes forgiveness and interior renewal through grace, with faith active through love.",
         "catholic"],
        ["Eastern Orthodox",
         "Salvation is commonly presented through healing, transformation and participation in divine life.",
         "oca"]
      ],
      question:"How should righteousness, faith, grace and transformed conduct be understood together?"
    },

    {
      title:"Baptism and Christian initiation",
      refs:["Acts 2:38","Romans 6:3-4","Colossians 2:12","Acts 8:36-38"],
      views:[
        ["Catholic and Orthodox",
         "Baptism is a sacramental means of initiation and regeneration, ordinarily including infants.",
         "catholic"],
        ["Reformed",
         "Baptism is a covenant sign and seal, administered to believers and their children.",
         "westminster"],
        ["Baptist",
         "Baptism follows personal profession of faith and signifies union with Christ.",
         "baptist"]
      ],
      question:"Who should receive baptism, and how does the rite relate to divine grace?"
    },

    {
      title:"Christ's presence in the Eucharist",
      refs:["Matthew 26:26-29","John 6","1 Corinthians 10:16","1 Corinthians 11:23-29"],
      views:[
        ["Roman Catholic",
         "The substance of bread and wine becomes Christ's body and blood while their sensible appearances remain.",
         "catholic"],
        ["Eastern Orthodox",
         "Affirms the real participation in Christ's body and blood within the Eucharistic mystery.",
         "oca"],
        ["Lutheran",
         "Affirms Christ's true body and blood in sacramental union with bread and wine.",
         "concord"],
        ["Reformed",
         "Classical Reformed theology emphasizes real spiritual participation through faith.",
         "westminster"],
        ["Memorialist",
         "Emphasizes remembrance, proclamation and symbolic participation.",
         "baptist"]
      ],
      question:"What kind of presence or participation is intended by Christ's words of institution?"
    },

    {
      title:"Scripture and ecclesiastical authority",
      refs:["2 Timothy 3:16-17","2 Thessalonians 2:15","Matthew 16:18-19","Acts 15"],
      views:[
        ["Protestant sola Scriptura",
         "Scripture is the final infallible doctrinal authority, without necessarily rejecting creeds or historical tradition.",
         "westminster"],
        ["Roman Catholic",
         "Scripture and Tradition form one sacred deposit interpreted authentically by the Magisterium.",
         "catholic"],
        ["Eastern Orthodox",
         "Scripture is understood within the living Holy Tradition of the Church.",
         "orthodox"]
      ],
      question:"How should biblical authority relate to historical tradition and church teaching?"
    },

    {
      title:"The continuation of spiritual gifts",
      refs:["Acts 2:17-18","1 Corinthians 12","1 Corinthians 13:8-12","1 Corinthians 14"],
      views:[
        ["Cessationism",
         "Certain extraordinary revelatory or sign gifts belonged especially to the foundational apostolic era.",
         "westminster"],
        ["Continuationism",
         "Spiritual gifts described in the New Testament remain available according to God's purposes.",
         "pentecostal"]
      ],
      question:"Does the New Testament restrict particular gifts to the apostolic period?"
    },

    {
      title:"The procession of the Holy Spirit",
      refs:["John 14:26","John 15:26","John 16:13-15"],
      views:[
        ["Eastern Orthodox",
         "Preserves the creedal confession of the Spirit proceeding from the Father.",
         "orthodoxCreed"],
        ["Roman Catholic",
         "Confesses eternal procession from the Father and the Son as one principle.",
         "catholic"]
      ],
      question:"How should eternal procession be distinguished from the Spirit's historical mission?"
    },

    {
      title:"The millennium and Christ's return",
      refs:["Daniel 7","Matthew 24","1 Thessalonians 4:13-18","Revelation 20"],
      views:[
        ["Premillennialism",
         "Christ returns before the millennial reign.",
         "pentecostal"],
        ["Amillennialism",
         "Interprets the millennium primarily through the present reign of Christ rather than a separate future earthly thousand-year kingdom.",
         "saet"],
        ["Postmillennialism",
         "Anticipates a period of extensive gospel success before Christ's return.",
         "saet"]
      ],
      question:"Should Revelation's millennial imagery be understood chronologically, symbolically or through a combination of both?"
    },

    {
      title:"The nature of final punishment",
      refs:["Matthew 10:28","Matthew 25:46","2 Thessalonians 1:9","Revelation 20"],
      views:[
        ["Eternal conscious punishment",
         "Understands final punishment as continuing conscious exclusion or suffering.",
         "westminster"],
        ["Conditional immortality",
         "Understands immortality as a divine gift and ultimate punishment as final destruction.",
         "saet"],
        ["Universal reconciliation",
         "Holds or hopes that divine judgment ultimately leads to the reconciliation of all persons.",
         "saet"]
      ],
      question:"How should biblical language of eternity, destruction, judgment and reconciliation be coordinated?"
    }

  ];

  const history = [

    [
      "325 CE",
      "First Council of Nicaea",
      "Rejected Arius's account of the Son as a created being and confessed the Son's shared divine essence with the Father.",
      ["nicaea","kinzig"]
    ],

    [
      "381 CE",
      "First Council of Constantinople",
      "Advanced the reception of Nicene theology and the confession of the Holy Spirit's divinity.",
      ["orthodoxCreed","kinzig"]
    ],

    [
      "431 CE",
      "Council of Ephesus",
      "Affirmed the unity of Christ's person and defended the title Theotokos for Mary within Christological controversy.",
      ["fathers","catholic"]
    ],

    [
      "451 CE",
      "Council of Chalcedon",
      "Confessed Christ as one person acknowledged in two natures. Its reception contributed to enduring ecclesiastical divisions.",
      ["fathers","oriental"]
    ],

    [
      "553 CE",
      "Second Council of Constantinople",
      "Addressed continuing Christological controversies and condemned the Three Chapters.",
      ["fathers","oca"]
    ],

    [
      "680–681 CE",
      "Third Council of Constantinople",
      "Affirmed two natural wills and operations in Christ, divine and human.",
      ["fathers","oca"]
    ],

    [
      "787 CE",
      "Second Council of Nicaea",
      "Defended the veneration of sacred images while distinguishing veneration from worship owed to God.",
      ["fathers","oca"]
    ],

    [
      "1054 CE",
      "Conventional date of the East-West Schism",
      "Reciprocal excommunications became a symbolic milestone within a much longer process of separation.",
      ["orthodox","saet"]
    ],

    [
      "1517 CE",
      "Protestant Reformation",
      "Luther's Ninety-Five Theses became a major milestone in controversies involving indulgences and ecclesiastical authority.",
      ["concord","ccel"]
    ],

    [
      "1530 CE",
      "Augsburg Confession",
      "An important statement of Lutheran doctrine presented to the imperial Diet of Augsburg.",
      ["concord"]
    ],

    [
      "1545–1563 CE",
      "Council of Trent",
      "Formulated Roman Catholic responses to Reformation controversies, including justification, Scripture and sacraments.",
      ["catholic"]
    ],

    [
      "1563 CE",
      "Heidelberg Catechism",
      "A formative Reformed instructional document organized around Christian comfort, redemption and gratitude.",
      ["crc"]
    ],

    [
      "1580 CE",
      "Book of Concord",
      "Collected major Lutheran confessional documents.",
      ["concord"]
    ],

    [
      "1618–1619 CE",
      "Synod of Dort",
      "Addressed disputes concerning election, grace, atonement and perseverance.",
      ["crc"]
    ],

    [
      "1646 CE",
      "Westminster Confession",
      "Established an influential systematic confession within Presbyterian and Reformed Christianity.",
      ["westminster"]
    ],

    [
      "1738 CE",
      "John Wesley's Aldersgate Experience",
      "A formative event in Wesley's religious life associated with assurance and the development of Methodism.",
      ["methodist"]
    ],

    [
      "1870 CE",
      "First Vatican Council",
      "Defined papal primacy and papal infallibility under specified conditions.",
      ["catholic"]
    ],

    [
      "1906 CE",
      "Azusa Street Revival",
      "An influential event in the international development of modern Pentecostal Christianity.",
      ["pentecostal"]
    ],

    [
      "1962–1965 CE",
      "Second Vatican Council",
      "Addressed Catholic ecclesiology, liturgy, revelation and relationships with the modern world.",
      ["catholic"]
    ]

  ];

  const thinkers = [

    [
      "Irenaeus of Lyons",
      "c. 130–c. 202",
      "Against Heresies",
      "Recapitulation, creation, incarnation and apostolic tradition.",
      "fathers"
    ],

    [
      "Tertullian",
      "c. 155–after 220",
      "Against Praxeas",
      "Latin theological terminology and early Trinitarian formulation.",
      "fathers"
    ],

    [
      "Origen",
      "c. 185–c. 253",
      "On First Principles",
      "Biblical interpretation, spiritual formation and early systematic theology.",
      "fathers"
    ],

    [
      "Athanasius of Alexandria",
      "c. 296–373",
      "On the Incarnation",
      "Nicene theology, incarnation and salvation.",
      "fathers"
    ],

    [
      "Basil of Caesarea",
      "c. 330–379",
      "On the Holy Spirit",
      "Pneumatology and Trinitarian theology.",
      "fathers"
    ],

    [
      "Gregory of Nazianzus",
      "c. 329–c. 390",
      "Theological Orations",
      "Trinitarian theology and Christology.",
      "fathers"
    ],

    [
      "Gregory of Nyssa",
      "c. 335–c. 395",
      "The Great Catechism",
      "Divine infinity, spiritual transformation and anthropology.",
      "fathers"
    ],

    [
      "Augustine of Hippo",
      "354–430",
      "On the Trinity; Confessions; City of God",
      "Grace, sin, divine knowledge, ecclesiology and history.",
      "fathers"
    ],

    [
      "Cyril of Alexandria",
      "c. 376–444",
      "Christological writings",
      "The unity of Christ and incarnation.",
      "fathers"
    ],

    [
      "Maximus the Confessor",
      "c. 580–662",
      "Ambigua",
      "Christology, human freedom and divine participation.",
      "oca"
    ],

    [
      "Anselm of Canterbury",
      "1033–1109",
      "Proslogion; Cur Deus Homo",
      "Philosophical theology and satisfaction accounts of atonement.",
      "ccel"
    ],

    [
      "Thomas Aquinas",
      "1225–1274",
      "Summa Theologiae",
      "Natural theology, metaphysics, ethics and systematic doctrine.",
      "aquinas"
    ],

    [
      "Martin Luther",
      "1483–1546",
      "Small and Large Catechisms",
      "Justification, law and gospel, Scripture and sacramental theology.",
      "concord"
    ],

    [
      "John Calvin",
      "1509–1564",
      "Institutes of the Christian Religion",
      "Providence, election, ecclesiology and systematic theology.",
      "ccel"
    ],

    [
      "Jacobus Arminius",
      "1560–1609",
      "Declaration of Sentiments",
      "Grace, election, foreknowledge and human response.",
      "ccel"
    ],

    [
      "John Wesley",
      "1703–1791",
      "Sermons and theological writings",
      "Prevenient grace, sanctification and Christian holiness.",
      "ccel"
    ],

    [
      "William Lane Craig",
      "Contemporary",
      "Reasonable Faith",
      "Philosophical theology, divine attributes, resurrection arguments and Molinism.",
      "craig"
    ],

    [
      "John Lennox",
      "Contemporary",
      "God's Undertaker; Can Science Explain Everything?",
      "Relationships between science, philosophy and Christian belief.",
      "lennox"
    ],

    [
      "Wesley Huff",
      "Contemporary",
      "Biblical manuscript and apologetics resources",
      "Textual transmission, historical apologetics and manuscript research.",
      "huff"
    ],

    [
      "Cliffe Knechtle",
      "Contemporary",
      "Give Me an Answer",
      "Christian apologetics, moral questions and public religious dialogue.",
      "knechtle"
    ],

    [
      "Stuart Knechtle",
      "Contemporary",
      "Give Me an Answer",
      "Christian apologetics, evangelism and public theological discussion.",
      "knechtle"
    ],

    [
      "Rebecca Lyman",
      "Contemporary",
      "The Theology of the Council of Nicaea",
      "Early Christian theology and the historical development of Nicene doctrine.",
      "nicaea"
    ],

    [
      "Wolfram Kinzig",
      "Contemporary",
      "The Creed of Nicaea: Old Questions, New Answers",
      "Historical research into early Christian creeds and doctrinal development.",
      "kinzig"
    ]

  ];

   // DESERTBIBLE — Unified Theology database

  const database = window.DesertBibleDatabase;

  if (database) {

    function thCitations(keys) {
      return [...new Set(keys)]
        .map(key => sources[key])
        .filter(Boolean)
        .map(source => ({
          title: source[0],
          url: source[2]
        }));
    }

    function thRegister(record) {
      if (!database.get(record.id)) {
        database.register({
          category: "Theology",
          ...record
        });
      }
    }

    function thSlug(value) {
      return String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    // Biblical doctrines

    doctrines.forEach(doctrine => {
      thRegister({
        id: doctrine.id,
        title: doctrine.title,
        description: doctrine.description,
        significance: doctrine.significance,
        limitations: doctrine.debate,
        evidenceType:
          `Theological interpretation — ${doctrine.discipline}`,
        passages: doctrine.references,
        citations: thCitations(doctrine.sources)
      });
    });

    // Christian theological traditions

    traditions.forEach(tradition => {
      thRegister({
        id: `TH-TRADITION-${thSlug(tradition[0])}`,
        title: tradition[0],

        description: [
          `Authority: ${tradition[1]}`,
          `Doctrinal emphasis: ${tradition[2]}`,
          `Distinctive teachings: ${tradition[3]}`
        ].join("\n\n"),

        evidenceType: "Denominational theology",

        limitations:
          "General tradition overview. Individual churches and theologians may differ.",

        passages: [],
        citations: thCitations(tradition[4])
      });
    });

    // Theological debates

    debates.forEach(debate => {
      thRegister({
        id: `TH-DEBATE-${thSlug(debate.title)}`,
        title: debate.title,

        description: [
          debate.question,
          ...debate.views.map(view =>
            `${view[0]}: ${view[1]}`
          )
        ].join("\n\n"),

        evidenceType: "Comparative theology",

        limitations:
          "These are competing theological interpretations, not independently established historical conclusions.",

        passages: debate.refs,

        citations: thCitations(
          debate.views.map(view => view[2])
        )
      });
    });

    // Historical theology

    history.forEach(event => {
      thRegister({
        id: `TH-HISTORY-${thSlug(event[1])}`,
        title: event[1],
        date: event[0],
        description: event[2],
        evidenceType: "Historical theology",
        passages: [],
        citations: thCitations(event[3])
      });
    });

    // Theologians and Christian scholars

    thinkers.forEach(thinker => {
      thRegister({
        id: `TH-THINKER-${thSlug(thinker[0])}`,
        title: thinker[0],
        date: thinker[1],

        description: [
          `Representative work: ${thinker[2]}`,
          `Research contributions: ${thinker[3]}`
        ].join("\n\n"),

        significance: thinker[3],
        evidenceType: "Theologian profile",

        limitations:
          "Research profile, not a direct quotation or comprehensive account of the author's theology.",

        passages: [],
        citations: thCitations([thinker[4]])
      });
    });

  }

  // END — Unified Theology database

  
  const disciplines = [...new Set(
    doctrines.map(d => d.discipline)
  )].sort();

  const root = document.createElement("div");
if (workspace === null) return;
  root.className = "dbth";

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>

      .dbth{
        color:#f1efe7;
        line-height:1.65;
        font-size:15px;
      }

      .dbth *{
        box-sizing:border-box;
      }

      .dbth h2,.dbth h3,.dbth h4{
        color:#e0c38a;
        margin-top:0;
      }

      .dbth .thHero{
        padding:32px;
        border:1px solid #75603d;
        border-radius:18px;
        background:
          radial-gradient(
            ellipse at top right,
            #ae88474d,
            transparent 65%
          ),
          linear-gradient(
            135deg,#27251e,#151613
          );
      }

      .dbth .thHero h2{
        font-size:clamp(34px,6vw,50px);
        line-height:1.15;
        margin:14px 0;
      }

      .dbth .thEyebrow{
        color:#c9aa70;
        font-size:11px;
        letter-spacing:3px;
      }

      .dbth .thMuted{
        color:#aaa99e;
      }

      .dbth .thGrid{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(250px,1fr));
        gap:15px;
      }

      .dbth .thStats{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(110px,1fr));
        gap:12px;
        margin-top:22px;
      }

      .dbth .thStat{
        background:#29271f;
        border:1px solid #514633;
        border-radius:11px;
        padding:14px;
      }

      .dbth .thStat strong{
        display:block;
        color:#e0c38a;
        font-size:30px;
      }

      .dbth .thPanel{
        background:#191a17;
        border:1px solid #34352e;
        border-radius:14px;
        padding:20px;
        margin-top:18px;
      }

      .dbth .thCard{
        padding:18px;
        border:1px solid #464338;
        border-radius:12px;
        background:#20211d;
        min-width:0;
      }

      .dbth .thCard:hover{
        border-color:#907b51;
      }

      .dbth .thTabs,
      .dbth .thActions{
        display:flex;
        align-items:center;
        flex-wrap:wrap;
        gap:9px;
        margin:14px 0;
      }

      .dbth button,
      .dbth input,
      .dbth select,
      .dbth textarea{
        font:inherit;
        color:#f1efe7;
        background:#27271f;
        border:1px solid #514b3c;
        border-radius:8px;
        padding:10px 12px;
      }

      .dbth button{
        cursor:pointer;
      }

      .dbth button:hover,
      .dbth button:focus-visible{
        border-color:#c9aa70;
        background:#403627;
      }

      .dbth button.thActive{
        background:#57462c;
        border-color:#d1b579;
      }

      .dbth button:disabled{
        opacity:.4;
        cursor:default;
      }

      .dbth input,
      .dbth select,
      .dbth textarea{
        width:100%;
      }

      .dbth textarea{
        min-height:210px;
        resize:vertical;
      }

      .dbth a{
        color:#e0c38a;
        overflow-wrap:anywhere;
      }

      .dbth .thTag{
        display:inline-block;
        padding:5px 10px;
        border:1px solid #635538;
        border-radius:20px;
        color:#ddc18a;
        font-size:12px;
        margin:4px 4px 4px 0;
      }

      .dbth .thControls{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(160px,1fr));
        gap:12px;
        margin:15px 0;
      }

      .dbth .thInterpret{
        border-left:3px solid #c9aa70;
        padding:13px;
        border-radius:5px;
        background:#302b22;
        margin:14px 0;
      }

      .dbth .thMeaning{
        border-left:3px solid #8da388;
        padding:13px;
        border-radius:5px;
        background:#272e24;
        margin:14px 0;
      }

      .dbth .thIcon{
        font-size:26px;
        color:#d1b579;
        padding:8px 0;
      }

      .dbth .thEntry{
        padding:14px 0;
        border-bottom:1px solid #34352e;
      }

      .dbth .thTimeline{
        border-left:2px solid #806d47;
        margin-left:10px;
        padding-left:22px;
      }

      .dbth .thEvent{
        position:relative;
        border:1px solid #454337;
        border-radius:10px;
        background:#20211d;
        padding:17px;
        margin:17px 0;
      }

      .dbth .thEvent:before{
        content:"";
        position:absolute;
        left:-29px;
        top:24px;
        width:11px;
        height:11px;
        border:2px solid #191a17;
        border-radius:50%;
        background:#c9aa70;
      }

      .dbth .thTable{
        overflow-x:auto;
      }

      .dbth table{
        border-collapse:collapse;
        width:100%;
        min-width:500px;
      }

      .dbth td,.dbth th{
        border-bottom:1px solid #454337;
        padding:12px;
        text-align:left;
        vertical-align:top;
      }

      @media(max-width:650px){

        .dbth .thHero{
          padding:23px 15px;
        }

        .dbth .thPanel{
          padding:14px;
        }

        .dbth .thGrid{
          grid-template-columns:1fr;
        }

      }

    </style>

    <section class="thHero">

      <div class="thEyebrow">
        DESERTBIBLE • DOCTRINE AND FAITH
      </div>

      <h2>Theology</h2>

      <p>
        Explore the nature of God, the person
        of Christ, salvation, revelation,
        Christian doctrine and the historical
        development of theological thought.
      </p>

      <p class="thMuted">
        Scripture. Interpretation.
        Historical development. Scholarly inquiry.
      </p>

      <div class="thStats">

        <div class="thStat">
          <strong id="thDoctrineCount"></strong>
          Doctrinal studies
        </div>

        <div class="thStat">
          <strong id="thDisciplineCount"></strong>
          Disciplines
        </div>

        <div class="thStat">
          <strong id="thTraditionCount"></strong>
          Christian traditions
        </div>

        <div class="thStat">
          <strong id="thThinkerCount"></strong>
          Theological contributors
        </div>

      </div>

    </section>

    <section class="thPanel">

      <h3>Theological Research Workspace</h3>

      <div class="thTabs">

        <button data-th-tab="doctrines">
          Doctrine explorer
        </button>

        <button data-th-tab="disciplines">
          Theological disciplines
        </button>

        <button data-th-tab="scripture">
          Scripture connections
        </button>

        <button data-th-tab="traditions">
          Christian traditions
        </button>

        <button data-th-tab="debates">
          Compare interpretations
        </button>

        <button data-th-tab="history">
          Historical theology
        </button>

        <button data-th-tab="thinkers">
          Theologians and apologists
        </button>

        <button data-th-tab="library">
          Research library
        </button>

        <button data-th-tab="saved">
          Saved studies
        </button>

        <button data-th-tab="notes">
          Research notebook
        </button>

      </div>

      <div id="thOutput"></div>

    </section>

    <section class="thPanel">

      <h3>Theological Research Standards</h3>

      <div class="thGrid">

        <article class="thCard">
          <h4>01 — Scripture</h4>
          Examine biblical wording, genre,
          historical context and original languages.
        </article>

        <article class="thCard">
          <h4>02 — Interpretation</h4>
          Distinguish explicit biblical statements
          from theological conclusions.
        </article>

        <article class="thCard">
          <h4>03 — Historical Development</h4>
          Identify when doctrinal terminology
          and confessional formulations developed.
        </article>

        <article class="thCard">
          <h4>04 — Intellectual Integrity</h4>
          Represent competing interpretations
          accurately and identify uncertainty.
        </article>

      </div>

      <p class="thInterpret">
        Theological summaries are educational
        editorial syntheses, not quotations or
        authoritative rulings from the linked
        scholars and institutions.
      </p>

      <button id="thClose">
        Close Theology
      </button>

    </section>
  `;

  const $ = id =>
    root.querySelector("#" + id);

  const output = $("thOutput");

  const storageKey =
    "DesertBible.theology.v1";

  let view = "doctrines";
  let selected = null;
  let searchTerm = "";
  let disciplineFilter = "";
  let page = 1;
  const pageSize = 9;

  let saved = [];
  let notes = "";

  let scriptureReference = "Micah 1";

  let requestCounter = 0;

  try {

    const previous = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    saved = Array.isArray(previous.saved)
      ? previous.saved.filter(id =>
          doctrines.some(d => d.id === id)
        )
      : [];

    notes = typeof previous.notes === "string"
      ? previous.notes : "";

  } catch(error) {

    console.warn(
      "Theology storage unavailable",error
    );
  }

  function make(tag,text="",className="") {

    const el = document.createElement(tag);

    el.textContent = text;

    if(className) {
      el.className = className;
    }

    return el;
  }

  function button(text,callback) {

    const el = make("button",text);

    el.type = "button";

    el.addEventListener("click",callback);

    return el;
  }

  function link(text,url) {

    const el = make("a",text);

    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";

    return el;
  }

  function actions(parent,items) {

    const row = make(
      "div","","thActions"
    );

    row.append(...items);

    parent.appendChild(row);

    return row;
  }

  function sourceLinks(parent,keys) {

    keys.forEach(key => {

      const source = sources[key];

      if(!source) return;

      const row = make(
        "div","","thEntry"
      );

      row.append(
        link(source[0],source[2]),
        make("div",source[1],"thMuted")
      );

      parent.appendChild(row);
    });
  }

  function saveStorage() {

    try {

      localStorage.setItem(
        storageKey,
        JSON.stringify({saved,notes})
      );

      return true;

    } catch(error) {

      return false;
    }
  }

  function toggleSaved(id,element) {

    if(saved.includes(id)) {

      saved = saved.filter(x => x !== id);

    } else {

      saved.push(id);
    }

    if(!saveStorage()) {

      alert(
        "Browser storage is unavailable. " +
        "Export your research before leaving."
      );
    }

    if(element) {

      element.textContent = saved.includes(id)
        ? "Remove bookmark"
        : "Bookmark study";
    }

    if(view === "saved") {
      render();
    }
  }

  function download(text,name) {

    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = name;

    document.body.appendChild(a);

    a.click();
    a.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  }

  async function copyText(text) {

    try {

      await navigator.clipboard.writeText(text);

      alert("Research copied.");

    } catch(error) {

      download(
        text,
        "DesertBible-theology-research.txt"
      );
    }
  }

  function report(doctrine) {

    return [

      "DESERTBIBLE THEOLOGICAL RESEARCH",

      "",

      doctrine.id + " — " + doctrine.title,

      "Discipline: " + doctrine.discipline,

      "",

      "DOCTRINAL SUMMARY",

      doctrine.description,

      "",

      "SCRIPTURE REFERENCES",

      doctrine.references.join("; "),

      "",

      "THEOLOGICAL SIGNIFICANCE",

      doctrine.significance,

      "",

      "INTERPRETIVE QUESTIONS",

      doctrine.debate,

      "",

      "FURTHER RESEARCH",

      ...doctrine.sources.map(key =>
        sources[key].join(" — ")
      ),

      "",

      "Accessed: " +
        new Date().toISOString().slice(0,10),

      "Editorial educational summary. Consult and cite original sources for academic research."

    ].join("\n");
  }

  function scriptureLink(reference) {

    return link(
      reference,
      "https://www.stepbible.org/?q=" +
      encodeURIComponent(
        "reference=" + reference
      )
    );
  }

  function openDoctrine(id) {

    selected = id;

    render();
  }

  function doctrineCard(doctrine) {

    const card = make(
      "article","","thCard"
    );

    card.append(

      make("div","✧","thIcon"),

      make("small",doctrine.id,"thMuted"),

      make("h3",doctrine.title),

      make(
        "span",
        doctrine.discipline,
        "thTag"
      ),

      make("p",doctrine.description),

      make(
        "p",
        doctrine.references.slice(0,3)
          .join(" • "),
        "thMuted"
      )
    );

    const saveButton = button(
      saved.includes(doctrine.id)
        ? "Remove bookmark"
        : "Bookmark study",
      () => toggleSaved(
        doctrine.id,saveButton
      )
    );

    actions(card,[

      button(
        "Investigate doctrine",
        () => openDoctrine(doctrine.id)
      ),

      saveButton

    ]);

    return card;
  }

  function renderDoctrineDetail(doctrine) {

    output.appendChild(
      button(
        "← Return to studies",
        () => {
          selected = null;
          render();
        }
      )
    );

    const card = make(
      "article","","thPanel"
    );

    card.append(

      make("small",doctrine.id,"thMuted"),

      make("h2",doctrine.title),

      make(
        "span",
        doctrine.discipline,
        "thTag"
      ),

      make("h3","Doctrinal overview"),

      make("p",doctrine.description),

      make("h3","Theological significance"),

      make(
        "p",
        doctrine.significance,
        "thMeaning"
      ),

      make("h3","Scriptural foundations")
    );

    const scripturePreview = make(
      "div","","thPanel"
    );

    scripturePreview.append(
      make("h4","Scripture reader"),
      make(
        "p",
        "Choose a reference below to read the World English Bible passage."
      )
    );

    doctrine.references.forEach(reference => {

      const row = make(
        "div","","thActions"
      );

      row.append(

        button(reference,() => {

          loadPassage(
            reference,
            scripturePreview
          );
        }),

        scriptureLink(reference)
      );

      card.appendChild(row);
    });

    card.appendChild(scripturePreview);

    card.append(

      make(
        "h3",
        "Interpretive differences and questions"
      ),

      make(
        "p",
        doctrine.debate,
        "thInterpret"
      ),

      make("h3","Further research and sources")
    );

    sourceLinks(
      card,
      doctrine.sources
    );

    card.appendChild(
      make(
        "p",
        "These references identify relevant doctrinal and academic resources. They do not imply that every linked author endorses the entire editorial summary.",
        "thMuted"
      )
    );

    const saveButton = button(
      saved.includes(doctrine.id)
        ? "Remove bookmark"
        : "Bookmark study",
      () => toggleSaved(
        doctrine.id,saveButton
      )
    );

    actions(card,[

      saveButton,

      button("Copy research",() => {

        copyText(report(doctrine));
      }),

      button("Download study",() => {

        download(
          report(doctrine),
          doctrine.id + "-theology.txt"
        );
      }),

      button("Add to notebook",() => {

        notes +=
          (notes ? "\n\n" : "") +
          report(doctrine);

        saveStorage();

        selected = null;
        view = "notes";

        render();
      })

    ]);

    output.appendChild(card);

    card.scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }

  async function loadPassage(reference,target) {

    const request = ++requestCounter;

    target.replaceChildren(

      make("h4",reference),

      make("p","Retrieving Scripture…")
    );

    try {

      const response = await fetch(

        "https://bible-api.com/" +

        encodeURIComponent(reference) +

        "?translation=web"
      );

      if(!response.ok) {

        throw new Error(
          "HTTP " + response.status
        );
      }

      const data = await response.json();

      if(request !== requestCounter) {
        return;
      }

      if(!Array.isArray(data.verses)) {

        throw new Error(
          "Passage unavailable"
        );
      }

      target.replaceChildren(

        make(
          "h4",
          data.reference || reference
        ),

        make(
          "small",
          "World English Bible",
          "thMuted"
        )
      );

      data.verses.forEach(verse => {

        const row = make(
          "div","","thEntry"
        );

        row.append(

          make(
            "strong",
            verse.chapter + ":" +
            verse.verse + " "
          ),

          document.createTextNode(
            verse.text
          )
        );

        target.appendChild(row);
      });

    } catch(error) {

      if(request !== requestCounter) {
        return;
      }

      target.replaceChildren(

        make(
          "p",
          "Unable to retrieve this passage. Check the reference or use the external Bible reader."
        )
      );
    }

    target.appendChild(
      scriptureLink(reference)
    );
  }

  function renderDoctrines() {

    output.append(

      make("h3","Doctrine Explorer"),

      make(
        "p",
        "Investigate Christian doctrines by topic, discipline, Scripture reference or theological question."
      )
    );

    const controls = make(
      "div","","thControls"
    );

    const search = make("input");

    search.value = searchTerm;

    search.placeholder =
      "Search Trinity, grace, Christ, covenant...";

    search.setAttribute(
      "aria-label",
      "Search theological doctrines"
    );

    const select = make("select");

    select.setAttribute(
      "aria-label",
      "Filter theological disciplines"
    );

    const all = make(
      "option","All theological disciplines"
    );

    all.value = "";

    select.appendChild(all);

    disciplines.forEach(discipline => {

      const option = make(
        "option",discipline
      );

      option.value = discipline;

      select.appendChild(option);
    });

    select.value = disciplineFilter;

    controls.append(search,select);

    output.appendChild(controls);

    const results = make("div");

    actions(output,[

      button("Reset filters",() => {

        searchTerm = "";
        disciplineFilter = "";
        page = 1;

        render();
      }),

      button("Export matching studies",() => {

        download(
          filtered().map(report)
            .join("\n\n================\n\n"),
          "DesertBible-theology-studies.txt"
        );
      })

    ]);

    output.appendChild(results);

    function filtered() {

      const query =
        searchTerm.trim().toLowerCase();

      return doctrines.filter(doctrine => {

        const text = [

          doctrine.title,
          doctrine.discipline,
          doctrine.description,
          doctrine.significance,
          doctrine.debate,
          doctrine.references.join(" ")

        ].join(" ").toLowerCase();

        return (

          !query || text.includes(query)

        ) && (

          !disciplineFilter ||

          doctrine.discipline ===
            disciplineFilter

        );
      });
    }

    function draw() {

      results.replaceChildren();

      const list = filtered();

      const totalPages = Math.max(
        1,
        Math.ceil(list.length/pageSize)
      );

      page = Math.min(page,totalPages);

      results.appendChild(

        make(
          "p",
          list.length +
          " matching theological studies",
          "thMuted"
        )
      );

      const grid = make(
        "div","","thGrid"
      );

      list.slice(

        (page-1)*pageSize,
        page*pageSize

      ).forEach(doctrine => {

        grid.appendChild(
          doctrineCard(doctrine)
        );
      });

      results.appendChild(grid);

      if(!list.length) {

        results.appendChild(

          make(
            "p",
            "No matching studies. Try broader search terms."
          )
        );
      }

      const previous = button(
        "Previous",() => {
          page--;
          draw();
        }
      );

      previous.disabled = page <= 1;

      const next = button(
        "Next",() => {
          page++;
          draw();
        }
      );

      next.disabled = page >= totalPages;

      actions(results,[

        previous,

        make(
          "span",
          "Page " + page +
          " of " + totalPages
        ),

        next

      ]);
    }

    search.addEventListener(
      "input",() => {

        searchTerm = search.value;

        page = 1;

        draw();
      }
    );

    select.addEventListener(
      "change",() => {

        disciplineFilter = select.value;

        page = 1;

        draw();
      }
    );

    draw();
  }

  const disciplineDescriptions = {

    "Theology Proper":
      "The nature, existence, attributes and works of God.",

    "Bibliology":
      "Revelation, Scripture, inspiration, canon and interpretation.",

    "Christology":
      "The person, identity, incarnation and work of Jesus Christ.",

    "Pneumatology":
      "The person and activity of the Holy Spirit.",

    "Theological Anthropology":
      "Human nature, dignity, freedom and relationship to God.",

    "Hamartiology":
      "Sin, moral corruption and humanity's fallen condition.",

    "Soteriology":
      "Grace, redemption, justification, sanctification and salvation.",

    "Ecclesiology":
      "The nature, authority, leadership and mission of the Church.",

    "Sacramental Theology":
      "Baptism, Eucharist and the theological meaning of sacred rites.",

    "Practical Theology":
      "The relationship between theological understanding and lived Christian practice.",

    "Moral Theology":
      "Moral responsibility, virtue, justice and Christian ethics.",

    "Biblical Theology":
      "The development and relationship of theological themes within biblical literature.",

    "Eschatology":
      "Death, resurrection, judgment, Christ's return and ultimate restoration.",

    "Angelology":
      "The nature and role of angels within Christian theology.",

    "Demonology":
      "Biblical and theological accounts of spiritual evil.",

    "Philosophical Theology":
      "Reason, metaphysics, divine action and philosophical analysis of theological claims."

  };

  function renderDisciplines() {

    output.append(

      make(
        "h3",
        "Theological Disciplines"
      ),

      make(
        "p",
        "Explore the major fields of Christian theological inquiry."
      )
    );

    const grid = make(
      "div","","thGrid"
    );

    disciplines.forEach(discipline => {

      const count = doctrines.filter(

        doctrine =>
          doctrine.discipline === discipline

      ).length;

      const card = make(
        "article","","thCard"
      );

      card.append(

        make("div","◇","thIcon"),

        make("h3",discipline),

        make(
          "p",
          disciplineDescriptions[discipline]
        ),

        make(
          "span",
          count + " studies",
          "thTag"
        ),

        button("Explore discipline",() => {

          disciplineFilter = discipline;
          searchTerm = "";
          page = 1;
          view = "doctrines";

          render();
        })
      );

      grid.appendChild(card);
    });

    output.appendChild(grid);

    const methods = make(
      "section","","thPanel"
    );

    methods.append(

      make("h3","Additional methods of theology"),

      make(
        "p",
        "Systematic theology organizes doctrines into a coherent account of Christian belief."
      ),

      make(
        "p",
        "Historical theology investigates the development of doctrine, controversies, institutions and traditions."
      ),

      make(
        "p",
        "Exegetical theology develops theological conclusions through close examination of biblical texts."
      ),

      make(
        "p",
        "Comparative theology investigates theological similarities and differences through careful engagement with distinct traditions."
      ),

      make(
        "p",
        "Apologetics examines arguments offered in defense of Christian beliefs and responses to objections."
      )
    );

    output.appendChild(methods);
  }

  const books = [

    ["Genesis",50],["Exodus",40],
    ["Leviticus",27],["Numbers",36],
    ["Deuteronomy",34],["Joshua",24],
    ["Judges",21],["Ruth",4],
    ["1 Samuel",31],["2 Samuel",24],
    ["1 Kings",22],["2 Kings",25],
    ["1 Chronicles",29],["2 Chronicles",36],
    ["Ezra",10],["Nehemiah",13],
    ["Esther",10],["Job",42],
    ["Psalms",150],["Proverbs",31],
    ["Ecclesiastes",12],["Song of Solomon",8],
    ["Isaiah",66],["Jeremiah",52],
    ["Lamentations",5],["Ezekiel",48],
    ["Daniel",12],["Hosea",14],
    ["Joel",3],["Amos",9],
    ["Obadiah",1],["Jonah",4],
    ["Micah",7],["Nahum",3],
    ["Habakkuk",3],["Zephaniah",3],
    ["Haggai",2],["Zechariah",14],
    ["Malachi",4],["Matthew",28],
    ["Mark",16],["Luke",24],
    ["John",21],["Acts",28],
    ["Romans",16],["1 Corinthians",16],
    ["2 Corinthians",13],["Galatians",6],
    ["Ephesians",6],["Philippians",4],
    ["Colossians",4],["1 Thessalonians",5],
    ["2 Thessalonians",3],["1 Timothy",6],
    ["2 Timothy",4],["Titus",3],
    ["Philemon",1],["Hebrews",13],
    ["James",5],["1 Peter",5],
    ["2 Peter",3],["1 John",5],
    ["2 John",1],["3 John",1],
    ["Jude",1],["Revelation",22]

  ];

  function matchesReference(reference,book,chapter) {

    const normalized =
      reference.toLowerCase();

    const name = book.toLowerCase();

    if(normalized === name) {

      return true;
    }

    if(!normalized.startsWith(name + " ")) {

      return false;
    }

    const remaining =
      normalized.slice(name.length).trim();

    const match = remaining.match(/^(\d+)/);

    return match &&
      Number(match[1]) === Number(chapter);
  }

  function renderScripture() {

    output.append(

      make(
        "h3",
        "Scripture and Theological Connections"
      ),

      make(
        "p",
        "Select a biblical chapter to identify doctrines associated with its indexed references."
      )
    );

    const controls = make(
      "div","","thControls"
    );

    const bookSelect = make("select");

    const chapterSelect = make("select");

    bookSelect.setAttribute(
      "aria-label","Biblical book"
    );

    chapterSelect.setAttribute(
      "aria-label","Biblical chapter"
    );

    books.forEach((book,index) => {

      const option = make(
        "option",book[0]
      );

      option.value = String(index);

      bookSelect.appendChild(option);
    });

    let initialBook = books.findIndex(book =>

      scriptureReference.startsWith(
        book[0] + " "
      )
    );

    if(initialBook < 0) {
      initialBook = 32;
    }

    bookSelect.value =
      String(initialBook);

    controls.append(
      bookSelect,chapterSelect
    );

    output.appendChild(controls);

    const preview = make(
      "div","","thPanel"
    );

    const results = make(
      "div","","thPanel"
    );

    actions(output,[

      button("Load Scripture",() => {

        loadPassage(
          scriptureReference,
          preview
        );
      })

    ]);

    output.append(
      preview,results
    );

    function updateChapters(chapter=1) {

      chapterSelect.replaceChildren();

      const count = books[
        Number(bookSelect.value)
      ][1];

      for(let i=1;i<=count;i++) {

        const option = make(
          "option","Chapter " + i
        );

        option.value = String(i);

        chapterSelect.appendChild(option);
      }

      chapterSelect.value =
        String(
          Math.min(
            Math.max(chapter,1),
            count
          )
        );
    }

    function draw() {

      requestCounter++;

      const book = books[
        Number(bookSelect.value)
      ][0];

      const chapter =
        Number(chapterSelect.value);

      scriptureReference =
        book + " " + chapter;

      preview.replaceChildren(

        make("h4",scriptureReference),

        make(
          "p",
          "Select Load Scripture to read this chapter."
        ),

        scriptureLink(scriptureReference)
      );

      results.replaceChildren(

        make(
          "h3",
          "Related theological studies"
        )
      );

      const matches = doctrines.filter(doctrine =>

        doctrine.references.some(reference =>

          matchesReference(
            reference,book,chapter
          )
        )
      );

      results.appendChild(

        make(
          "p",
          matches.length + " indexed studies",
          "thMuted"
        )
      );

      const grid = make(
        "div","","thGrid"
      );

      matches.forEach(doctrine => {

        grid.appendChild(
          doctrineCard(doctrine)
        );
      });

      results.appendChild(grid);

      if(!matches.length) {

        results.appendChild(

          make(
            "p",
            "No specific doctrine references are indexed to this chapter in the current catalogue. Explore related topics in the Doctrine Explorer.",
            "thInterpret"
          )
        );
      }

      results.appendChild(

        make(
          "p",
          "These associations are editorial study references, not automatic verse-by-verse theological conclusions.",
          "thMuted"
        )
      );
    }

    bookSelect.addEventListener(
      "change",() => {

        updateChapters(1);

        draw();
      }
    );

    chapterSelect.addEventListener(
      "change",draw
    );

    const chapterMatch =
      scriptureReference.match(/(\d+)$/);

    updateChapters(
      chapterMatch
        ? Number(chapterMatch[1])
        : 1
    );

    draw();
  }

  function renderTraditions() {

    output.append(

      make(
        "h3",
        "Christian Theological Traditions"
      ),

      make(
        "p",
        "Compare representative doctrinal approaches without assuming every individual member of a tradition holds identical positions."
      )
    );

    const grid = make(
      "div","","thGrid"
    );

    traditions.forEach(tradition => {

      const card = make(
        "article","","thCard"
      );

      card.append(

        make("div","✦","thIcon"),

        make("h3",tradition[0]),

        make("h4","Scripture and authority"),

        make("p",tradition[1]),

        make("h4","Theological emphases"),

        make("p",tradition[2]),

        make("h4","Distinctive approaches"),

        make("p",tradition[3])
      );

      sourceLinks(card,tradition[4]);

      grid.appendChild(card);
    });

    output.appendChild(grid);

    output.appendChild(

      make(
        "p",
        "This catalogue focuses on selected historic and contemporary Trinitarian Christian traditions. It is not an exhaustive directory of denominations.",
        "thInterpret"
      )
    );
  }

  function renderDebates() {

    output.append(

      make(
        "h3",
        "Compare Theological Interpretations"
      ),

      make(
        "p",
        "Examine competing theological formulations, their biblical reference points and representative sources."
      )
    );

    const select = make("select");

    select.setAttribute(
      "aria-label",
      "Select theological debate"
    );

    debates.forEach((debate,index) => {

      const option = make(
        "option",debate.title
      );

      option.value = String(index);

      select.appendChild(option);
    });

    output.appendChild(select);

    const result = make(
      "div","","thPanel"
    );

    output.appendChild(result);

    function draw() {

      const debate = debates[
        Number(select.value)
      ];

      result.replaceChildren(

        make("h3",debate.title),

        make(
          "p",
          debate.question,
          "thInterpret"
        ),

        make("h4","Relevant Scripture")
      );

      debate.refs.forEach(reference => {

        result.appendChild(

          make("span"," ","thMuted")
        );

        result.appendChild(
          scriptureLink(reference)
        );

        result.appendChild(
          make("span","  •  ")
        );
      });

      const grid = make(
        "div","","thGrid"
      );

      grid.style.marginTop = "20px";

      debate.views.forEach(viewpoint => {

        const card = make(
          "article","","thCard"
        );

        card.append(

          make("h4",viewpoint[0]),

          make("p",viewpoint[1])
        );

        sourceLinks(
          card,[viewpoint[2]]
        );

        grid.appendChild(card);
      });

      result.appendChild(grid);

      result.appendChild(

        make(
          "p",
          "These are concise representative descriptions. Consult complete confessional documents and specialist studies before drawing conclusions.",
          "thMuted"
        )
      );

      actions(result,[

        button(
          "Save comparison to notebook",
          () => {

            notes +=

              "\n\n" +

              debate.title + "\n" +

              debate.question + "\n" +

              debate.refs.join("; ") +

              "\n\n" +

              debate.views.map(v =>

                v[0] + "\n" + v[1] +

                "\n" + sources[v[2]][2]

              ).join("\n\n");

            saveStorage();

            view = "notes";

            render();
          }
        )
      ]);
    }

    select.addEventListener(
      "change",draw
    );

    draw();
  }

  function renderHistory() {

    output.append(

      make(
        "h3",
        "Historical Theology Timeline"
      ),

      make(
        "p",
        "Follow important councils, confessions and developments in Christian theological history."
      )
    );

    const timeline = make(
      "div","","thTimeline"
    );

    history.forEach(event => {

      const card = make(
        "article","","thEvent"
      );

      card.append(

        make(
          "span",event[0],"thTag"
        ),

        make("h3",event[1]),

        make("p",event[2])
      );

      sourceLinks(card,event[3]);

      timeline.appendChild(card);
    });

    output.appendChild(timeline);

    output.appendChild(

      make(
        "p",
        "The timeline highlights selected major developments. Dates of councils and confessions do not necessarily indicate the earliest existence of the beliefs they articulate.",
        "thInterpret"
      )
    );
  }

  function renderThinkers() {

    output.append(

      make(
        "h3",
        "Theologians, Scholars and Apologists"
      ),

      make(
        "p",
        "Discover influential contributors to Christian thought, historical scholarship and the defense of Christian belief."
      ),

      make(
        "p",
        "Theological scholars, philosophers and public apologists are included according to their particular contributions. Their academic qualifications and methods are not interchangeable.",
        "thMuted"
      )
    );

    const search = make("input");

    search.placeholder =
      "Search Augustine, Craig, Lennox, Huff...";

    search.setAttribute(
      "aria-label",
      "Search contributors"
    );

    output.appendChild(search);

    const grid = make(
      "div","","thGrid"
    );

    grid.style.marginTop = "16px";

    output.appendChild(grid);

    function draw() {

      grid.replaceChildren();

      const query =
        search.value.trim().toLowerCase();

      thinkers.filter(thinker =>

        thinker.join(" ")
          .toLowerCase().includes(query)

      ).forEach(thinker => {

        const card = make(
          "article","","thCard"
        );

        card.append(

          make("div","§","thIcon"),

          make("h3",thinker[0]),

          make(
            "span",
            thinker[1],
            "thTag"
          ),

          make("h4","Selected works or resources"),

          make("p",thinker[2]),

          make("h4","Areas of contribution"),

          make("p",thinker[3])
        );

        sourceLinks(
          card,[thinker[4]]
        );

        grid.appendChild(card);
      });

      if(!grid.childElementCount) {

        grid.appendChild(

          make(
            "p",
            "No matching contributors."
          )
        );
      }
    }

    search.addEventListener(
      "input",draw
    );

    draw();
  }

  function renderLibrary() {

    output.append(

      make(
        "h3",
        "Theological Research Library"
      ),

      make(
        "p",
        "Access primary confessional documents, historical texts, academic research and apologetics resources."
      )
    );

    const search = make("input");

    search.placeholder =
      "Search creed, university, doctrine, philosophy...";

    output.appendChild(search);

    const results = make("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const query =
        search.value.trim().toLowerCase();

      Object.values(sources).filter(source =>

        source.join(" ")
          .toLowerCase().includes(query)

      ).forEach(source => {

        const row = make(
          "div","","thEntry"
        );

        row.append(

          make("h4",source[0]),

          make("p",source[1],"thMuted"),

          link(
            "Open research resource",
            source[2]
          )
        );

        results.appendChild(row);
      });

      if(!results.childElementCount) {

        results.appendChild(

          make("p","No matching resources.")
        );
      }
    }

    search.addEventListener("input",draw);

    draw();

    const reading = make(
      "section","","thPanel"
    );

    reading.append(

      make(
        "h3",
        "Recommended Theological Bibliography"
      )
    );

    [

      "Alister E. McGrath — Christian Theology: An Introduction.",

      "J. N. D. Kelly — Early Christian Doctrines.",

      "Jaroslav Pelikan — The Christian Tradition: A History of the Development of Doctrine.",

      "Michael Horton — The Christian Faith: A Systematic Theology for Pilgrims on the Way.",

      "Gerald Bray — God Is Love: A Biblical and Systematic Theology.",

      "John Meyendorff — Byzantine Theology: Historical Trends and Doctrinal Themes.",

      "Kallistos Ware — The Orthodox Way.",

      "Thomas Aquinas — Summa Theologiae.",

      "Karl Barth — Church Dogmatics.",

      "Gustavo Gutiérrez — A Theology of Liberation.",

      "James D. G. Dunn — The Theology of Paul the Apostle.",

      "N. T. Wright — Paul and the Faithfulness of God.",

      "William Lane Craig — Reasonable Faith: Christian Truth and Apologetics.",

      "John Lennox — God's Undertaker: Has Science Buried God?"

    ].forEach(title => {

      reading.appendChild(

        make("p",title,"thEntry")
      );
    });

    reading.append(

      link(
        "Search academic books on WorldCat",
        "https://search.worldcat.org/"
      ),

      make(
        "p",
        "Bibliographic recommendations represent different theological approaches. Some works require library access or purchase.",
        "thMuted"
      )
    );

    output.appendChild(reading);
  }

  function renderSaved() {

    output.append(

      make(
        "h3",
        "Saved Theological Studies"
      )
    );

    const list = doctrines.filter(doctrine =>

      saved.includes(doctrine.id)

    );

    if(!list.length) {

      output.appendChild(

        make(
          "p",
          "Bookmark doctrines to create your personal theological research collection."
        )
      );

      return;
    }

    const grid = make(
      "div","","thGrid"
    );

    list.forEach(doctrine => {

      grid.appendChild(
        doctrineCard(doctrine)
      );
    });

    output.appendChild(grid);

    actions(output,[

      button(
        "Download saved studies",
        () => {

          download(

            list.map(report).join(
              "\n\n================\n\n"
            ),

            "DesertBible-theology-collection.txt"
          );
        }
      )

    ]);
  }

  function renderNotes() {

    output.append(

      make("h3","Theological Research Notebook"),

      make(
        "p",
        "Record theological observations, biblical arguments, scholarly disagreements and source references."
      )
    );

    const area = make("textarea");

    area.value = notes;

    area.placeholder =
      "Write your theological research notes...";

    area.addEventListener(
      "input",() => {

        notes = area.value;
      }
    );

    output.appendChild(area);

    const status = make(
      "p","","thMuted"
    );

    actions(output,[

      button("Save notebook",() => {

        status.textContent =
          saveStorage()

          ? "Notebook saved in this browser."

          : "Storage unavailable. Download your notes.";
      }),

      button("Copy notebook",() => {

        copyText(notes);
      }),

      button("Download notebook",() => {

        download(
          notes,
          "DesertBible-theology-notebook.txt"
        );
      })

    ]);

    output.append(

      status,

      make(
        "p",
        "Bookmarks and notes are stored locally on this browser and device.",
        "thMuted"
      )
    );
  }

  function render() {

    requestCounter++;

    output.replaceChildren();

    root.querySelectorAll(
      "[data-th-tab]"
    ).forEach(node => {

      const active =
        node.dataset.thTab === view;

      node.classList.toggle(
        "thActive",active
      );

      node.setAttribute(
        "aria-pressed",
        String(active)
      );
    });

    if(selected) {

      const doctrine = doctrines.find(

        item => item.id === selected

      );

      if(doctrine) {

        renderDoctrineDetail(doctrine);

        return;
      }
    }

    const views = {

      doctrines:renderDoctrines,

      disciplines:renderDisciplines,

      scripture:renderScripture,

      traditions:renderTraditions,

      debates:renderDebates,

      history:renderHistory,

      thinkers:renderThinkers,

      library:renderLibrary,

      saved:renderSaved,

      notes:renderNotes

    };

    if(views[view]) {

      views[view]();
    }
  }

  $("thDoctrineCount").textContent =
    doctrines.length;

  $("thDisciplineCount").textContent =
    disciplines.length;

  $("thTraditionCount").textContent =
    traditions.length;

  $("thThinkerCount").textContent =
    thinkers.length;

  root.querySelectorAll(
    "[data-th-tab]"
  ).forEach(node => {

    node.addEventListener(
      "click",() => {

        selected = null;

        view = node.dataset.thTab;

        render();
      }
    );
  });

  $("thClose").addEventListener(
    "click",() => {

      requestCounter++;

      workspace.remove();
    }
  );

  render();

  workspace.scrollIntoView({

    behavior:"smooth",

    block:"start"

  });

}

function openManuscripts(workspace) {
  "use strict";

  const archives = {
    dss: [
      "Leon Levy Dead Sea Scrolls Digital Library",
      "Dead Sea Scrolls photographs and fragment catalogue",
      "https://www.deadseascrolls.org.il/"
    ],
    imj: [
      "Israel Museum — Digital Dead Sea Scrolls",
      "Digitized scrolls and historical descriptions",
      "https://dss.collections.imj.org.il/"
    ],
    csntm: [
      "Center for the Study of New Testament Manuscripts",
      "Greek New Testament manuscript images and catalogue",
      "https://manuscripts.csntm.org/"
    ],
    intf: [
      "New Testament Virtual Manuscript Room",
      "Manuscript identifiers, indexing and transcription resources",
      "https://ntvmr.uni-muenster.de/"
    ],
    sinaiticus: [
      "Codex Sinaiticus Project",
      "Digital manuscript, transcription and translation",
      "https://www.codexsinaiticus.org/"
    ],
    vatican: [
      "Vatican Apostolic Library",
      "Digitized historical manuscripts",
      "https://digi.vatlib.it/"
    ],
    vaticanus: [
      "Codex Vaticanus — Digital Facsimile",
      "Vatican Library, Vat. gr. 1209",
      "https://digi.vatlib.it/view/MSS_Vat.gr.1209"
    ],
    aleppo: [
      "Aleppo Codex Project",
      "Hebrew manuscript history and research",
      "https://www.aleppocodex.org/"
    ],
    chester: [
      "Chester Beatty",
      "Ancient biblical papyri and manuscript collections",
      "https://chesterbeatty.ie/"
    ],
    bl: [
      "British Library",
      "Historical manuscript collections",
      "https://www.bl.uk/"
    ],
    manchester: [
      "University of Manchester Digital Collections",
      "John Rylands manuscript collections",
      "https://www.digitalcollections.manchester.ac.uk/"
    ],
    michigan: [
      "University of Michigan Papyrology Collection",
      "Ancient papyri and research resources",
      "https://www.lib.umich.edu/collections/collecting-areas/special-collections-and-archives/papyrology"
    ],
    papyri: [
      "Papyri.info",
      "Papyrological catalogue and textual research",
      "https://papyri.info/"
    ],
    bodmer: [
      "Fondation Martin Bodmer",
      "Historical manuscripts and papyri",
      "https://fondationbodmer.ch/"
    ],
    cambridge: [
      "Cambridge Digital Library",
      "Digitized manuscript collections",
      "https://cudl.lib.cam.ac.uk/"
    ],
    oxford: [
      "Digital Bodleian",
      "Oxford manuscript collections",
      "https://digital.bodleian.ox.ac.uk/"
    ],
    gallica: [
      "Bibliothèque nationale de France — Gallica",
      "Digitized manuscripts and historical publications",
      "https://gallica.bnf.fr/"
    ],
    duke: [
      "Duke University — Dating New Testament Manuscripts",
      "Historical introduction to manuscript dating",
      "https://library.duke.edu/papyrus/texts/manuscripts.html"
    ],
    step: [
      "STEP Bible",
      "Scripture and original-language research",
      "https://www.stepbible.org/"
    ],
    sbl: [
      "Society of Biblical Literature",
      "Academic biblical studies",
      "https://www.sbl-site.org/"
    ],
    ixtheo: [
      "Index Theologicus",
      "Academic bibliography",
      "https://ixtheo.de/"
    ],
    worldcat: [
      "WorldCat",
      "Manuscript publications and academic books",
      "https://search.worldcat.org/"
    ]
  };

  const groups = [
    "Hebrew Bible",
    "Dead Sea Scrolls",
    "Septuagint",
    "Greek NT Papyri",
    "Greek Majuscules",
    "Greek Minuscules",
    "Ancient Versions",
    "Lectionaries"
  ];

  /*
    Catalogue fields:
    Name, identifier, classification, date,
    chronological sort year, language, material,
    contents, repository, significance,
    research limitations, archive keys.

    Dates represent approximate manuscript
    production periods, not composition dates.
  */

  const manuscripts = [

    [
      "Great Isaiah Scroll",
      "1QIsaᵃ",
      1,"c. 125–100 BCE",-110,
      "Hebrew","Leather",
      "Isaiah 1–66",
      "Israel Museum, Shrine of the Book",
      "Preserves essentially the entire book of Isaiah and provides a Hebrew textual witness from the Second Temple period.",
      "Contains spelling differences, corrections and substantive variants. It is not identical in every detail to the medieval Masoretic Text.",
      ["imj","dss"]
    ],

    [
      "Second Isaiah Scroll",
      "1QIsaᵇ",
      1,"Late Second Temple period",-50,
      "Hebrew","Leather",
      "Portions of Isaiah",
      "Israel Museum",
      "Provides another ancient Hebrew witness to Isaiah, generally closer to the later Masoretic textual tradition than 1QIsaᵃ.",
      "Incomplete preservation limits continuous comparison.",
      ["dss","imj"]
    ],

    [
      "Habakkuk Commentary",
      "1QpHab",
      1,"c. 50 BCE",-50,
      "Hebrew","Leather",
      "Habakkuk 1–2 with commentary",
      "Israel Museum, Shrine of the Book",
      "Preserves biblical quotations together with interpretations reflecting a Second Temple Jewish community.",
      "A pesher commentary, not a continuous biblical copy. Its interpretation must be distinguished from the quoted biblical text.",
      ["imj","dss"]
    ],

    [
      "Great Psalms Scroll",
      "11Q5 / 11QPsᵃ",
      1,"First century CE",30,
      "Hebrew","Leather",
      "Psalms and additional compositions",
      "Israel Antiquities Authority collections",
      "Preserves a distinctive arrangement of psalms alongside other compositions.",
      "Scholars debate whether its arrangement represents a scriptural collection, liturgical anthology or another type of compilation.",
      ["dss"]
    ],

    [
      "Samuel Manuscript",
      "4Q51 / 4QSamᵃ",
      1,"Late first century BCE",-25,
      "Hebrew","Leather",
      "Portions of 1 and 2 Samuel",
      "Israel Antiquities Authority collections",
      "Provides important evidence for ancient textual forms of Samuel, including readings relevant to comparison with the Septuagint.",
      "Fragmentary preservation requires reconstruction and careful evaluation of individual readings.",
      ["dss"]
    ],

    [
      "Paleo-Hebrew Leviticus Scroll",
      "11Q1 / 11QpaleoLevᵃ",
      1,"Late Second Temple period",-50,
      "Hebrew","Leather",
      "Portions of Leviticus",
      "Israel Antiquities Authority collections",
      "Preserves Leviticus in the ancient Paleo-Hebrew script.",
      "The use of an older script does not establish that the manuscript itself originated in the First Temple period.",
      ["dss"]
    ],

    [
      "Exodus Manuscript",
      "4Q22 / 4QpaleoExodᵐ",
      1,"Late Second Temple period",-100,
      "Hebrew","Leather",
      "Portions of Exodus",
      "Israel Antiquities Authority collections",
      "Preserves readings associated with a harmonizing textual tradition relevant to Samaritan Pentateuch research.",
      "Similarities to Samaritan readings do not prove that its copyist belonged to a Samaritan community.",
      ["dss"]
    ],

    [
      "Minor Prophets Manuscript",
      "4Q76 / 4QXIIᵃ",
      1,"Second Temple period",-100,
      "Hebrew","Leather",
      "Portions of the Twelve Prophets",
      "Israel Antiquities Authority collections",
      "Provides evidence for the transmission of the Minor Prophets as a collected literary corpus.",
      "Only surviving fragments can serve as direct evidence for specific passages.",
      ["dss"]
    ],

    [
      "Greek Minor Prophets Scroll",
      "8ḤevXIIgr",
      2,"c. first century BCE–first century CE",0,
      "Greek","Leather",
      "Portions of the Twelve Prophets, including Micah",
      "Israel Antiquities Authority collections",
      "Important evidence for an ancient Greek revision toward a Hebrew textual form.",
      "The manuscript does not preserve every verse of the Twelve Prophets. Its revision history requires specialist analysis.",
      ["dss"]
    ],

    [
      "Papyrus Fouad 266",
      "Rahlfs 847, 848 and 942",
      2,"Hellenistic period",-100,
      "Greek and Hebrew","Papyrus",
      "Fragments of Genesis and Deuteronomy",
      "Cairo papyrus collections",
      "Some fragments preserve the divine name in Hebrew characters within Greek biblical text.",
      "The collection comprises distinct manuscripts. Its treatment of the divine name must not be generalized to every ancient Greek biblical copy.",
      ["papyri","worldcat"]
    ],

    [
      "Rylands Greek Deuteronomy Papyrus",
      "P. Ryl. III 458 / Rahlfs 957",
      2,"Second century BCE",-150,
      "Greek","Papyrus",
      "Portions of Deuteronomy 23–28",
      "John Rylands Research Institute and Library",
      "An early surviving witness to Greek translations of the Pentateuch.",
      "Fragmentary; it cannot establish the wording of the entire original Greek translation.",
      ["manchester","papyri"]
    ],

    [
      "Aleppo Codex",
      "A",
      0,"c. 930 CE",930,
      "Hebrew","Parchment",
      "Hebrew Bible; substantial portions now missing",
      "Israel Museum, Shrine of the Book",
      "A major Tiberian Masoretic manuscript associated with the vocalization tradition of Aaron ben Moses ben Asher.",
      "Much of the Torah and other portions are missing today. Modern reconstructions are not surviving manuscript pages.",
      ["aleppo","imj"]
    ],

    [
      "Leningrad Codex",
      "B19A / L",
      0,"1008–1009 CE",1009,
      "Hebrew","Parchment",
      "Complete Hebrew Bible",
      "National Library of Russia",
      "The principal manuscript basis of Biblia Hebraica Stuttgartensia and Biblia Hebraica Quinta.",
      "Its medieval date is not the date of composition of the biblical books.",
      ["worldcat","step"]
    ],

    [
      "Codex Sassoon 1053",
      "Sassoon 1053",
      0,"Late ninth–tenth century CE",925,
      "Hebrew","Parchment",
      "Nearly complete Hebrew Bible",
      "ANU Museum of the Jewish People",
      "An exceptionally early surviving extensive Hebrew Bible codex with Masoretic features.",
      "Not entirely complete. Its date is estimated and should not be reduced to an exact production year.",
      ["worldcat"]
    ],

    [
      "Damascus Pentateuch",
      "Damascus Crown",
      0,"Tenth century CE",950,
      "Hebrew","Parchment",
      "Pentateuch",
      "National Library of Israel",
      "A medieval Hebrew manuscript important for studying Masoretic textual and scribal traditions.",
      "Distinguish this manuscript from other codices commonly described as Damascus Crowns.",
      ["worldcat"]
    ],

    [
      "Rylands John Fragment",
      "GA P52 / P. Ryl. III 457",
      3,"Second–third century CE; debated",175,
      "Greek","Papyrus",
      "John 18:31–33, 37–38",
      "John Rylands Research Institute and Library",
      "An early surviving fragment of John's Gospel, written on both sides of a papyrus leaf.",
      "Palaeographic dating is approximate. It cannot establish an exact composition date for John's Gospel or demonstrate its complete wording.",
      ["manchester","intf","csntm"]
    ],

    [
      "Chester Beatty Biblical Papyrus I",
      "GA P45",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "Matthew, Mark, Luke, John and Acts",
      "Chester Beatty and Austrian National Library",
      "Provides early testimony to a collection containing the four Gospels and Acts.",
      "Surviving leaves contain gaps and damage. The manuscript is not a complete copy of all five books.",
      ["chester","csntm","intf"]
    ],

    [
      "Chester Beatty Biblical Papyrus II",
      "GA P46",
      3,"Late second–early third century CE",200,
      "Greek","Papyrus",
      "Romans, Hebrews, 1–2 Corinthians, Ephesians, Galatians, Philippians, Colossians and 1 Thessalonians",
      "Chester Beatty and University of Michigan",
      "An early surviving collection of Pauline letters, including Hebrews.",
      "Missing leaves limit conclusions about the original extent of the collection. Inclusion of Hebrews does not establish Pauline authorship.",
      ["chester","michigan","csntm","intf"]
    ],

    [
      "Chester Beatty Biblical Papyrus III",
      "GA P47",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "Revelation 9:10–17:2 with gaps",
      "Chester Beatty",
      "An early witness to the text of Revelation, including the reading 666 at Revelation 13:18.",
      "Only part of Revelation survives. It cannot be cited for passages outside its preserved contents.",
      ["chester","csntm","intf"]
    ],

    [
      "Papyrus Bodmer II",
      "GA P66",
      3,"Around 200 CE; dating debated",200,
      "Greek","Papyrus",
      "Substantial portions of John",
      "Fondation Martin Bodmer and other collections",
      "Preserves extensive early testimony to John's Gospel and evidence of scribal corrections.",
      "Its dating is debated. The corrections require distinction between original copying and subsequent interventions.",
      ["bodmer","csntm","intf"]
    ],

    [
      "Papyrus Bodmer XIV–XV",
      "GA P75",
      3,"Late second–fourth century CE; debated",250,
      "Greek","Papyrus",
      "Substantial portions of Luke and John",
      "Vatican Apostolic Library",
      "An important witness whose surviving text often agrees with Codex Vaticanus.",
      "Textual agreement does not establish direct copying from one manuscript to the other. Proposed dates differ.",
      ["vatican","intf","csntm","duke"]
    ],

    [
      "Bodmer Miscellaneous Codex",
      "GA P72",
      3,"Third–fourth century CE",300,
      "Greek","Papyrus",
      "1 Peter, 2 Peter and Jude",
      "Vatican Library and Fondation Martin Bodmer",
      "Provides early evidence for the Catholic Epistles alongside other Christian writings.",
      "The codex contains biblical and nonbiblical compositions, which must be distinguished.",
      ["vatican","bodmer","csntm","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 208 + 1781",
      "GA P5",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "Portions of John 1, 16 and 20",
      "British Library",
      "Provides fragmentary early testimony to John's Gospel.",
      "Its limited surviving text prevents conclusions about unpreserved chapters.",
      ["bl","papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 657",
      "GA P13",
      3,"Third–fourth century CE",300,
      "Greek","Papyrus",
      "Portions of Hebrews 2–5 and 10–12",
      "British Library and Laurentian Library collections",
      "An important early textual witness to Hebrews.",
      "Fragmentary and unsuitable for claims about the entire epistle.",
      ["papyri","intf","csntm"]
    ],

    [
      "Papyrus Oxyrhynchus 1008",
      "GA P15",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "1 Corinthians 7:18–8:4",
      "Egyptian Museum collections",
      "Provides early fragmentary evidence for 1 Corinthians.",
      "Consult the manuscript transcription before citing individual letters or reconstructed words.",
      ["papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 1229",
      "GA P23",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "James 1:10–12, 15–18",
      "University of Illinois",
      "An early surviving witness to the Epistle of James.",
      "Only a small portion of the first chapter survives.",
      ["papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 1596",
      "GA P28",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "John 6:8–12, 17–22",
      "Pacific School of Religion collection",
      "Preserves portions of the feeding narrative and its surrounding context.",
      "Fragmentary evidence should not be extended beyond the preserved text.",
      ["papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 1597",
      "GA P29",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "Acts 26:7–8, 20",
      "Oxford papyrus collections",
      "An early fragmentary witness to Acts.",
      "Very limited surviving material.",
      ["papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 1780",
      "GA P39",
      3,"Third century CE",250,
      "Greek","Papyrus",
      "John 8:14–22",
      "Consult the INTF catalogue for collection details",
      "Preserves early testimony to part of John's Gospel.",
      "Does not preserve the immediately preceding disputed passage at John 7:53–8:11.",
      ["papyri","intf"]
    ],

    [
      "Magdalen and Barcelona Matthew Fragments",
      "GA P64 / former P67",
      3,"Usually dated c. 200 CE or third century; debated",200,
      "Greek","Papyrus",
      "Portions of Matthew 3, 5 and 26",
      "Magdalen College, Oxford and Montserrat collections",
      "Small fragments belonging to an early Matthew manuscript.",
      "Proposals for first-century dating are disputed and should not be presented as established.",
      ["csntm","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 3523",
      "GA P90",
      3,"Second century CE",175,
      "Greek","Papyrus",
      "John 18:36–19:7",
      "Oxford papyrus collections",
      "An early witness to the passion narrative in John.",
      "The fragment preserves only a limited textual section and its date is approximate.",
      ["papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 4499",
      "GA P115",
      3,"Third–fourth century CE",300,
      "Greek","Papyrus",
      "Portions of Revelation",
      "Oxford papyrus collections",
      "Preserves the reading 616 at Revelation 13:18, documenting an ancient numerical variant.",
      "The existence of an alternative reading does not resolve the historical identity of the beast.",
      ["papyri","intf"]
    ],

    [
      "Papyrus Oxyrhynchus 5345",
      "GA P137",
      3,"Late second–early third century CE",200,
      "Greek","Papyrus",
      "Mark 1:7–9, 16–18",
      "Egypt Exploration Society collection",
      "A significant early surviving fragment of Mark's Gospel.",
      "Earlier public claims of first-century dating should not be confused with its published scholarly dating.",
      ["papyri","intf"]
    ],

    [
      "Codex Sinaiticus",
      "GA 01 / א",
      4,"Fourth century CE",350,
      "Greek","Parchment",
      "Substantial Greek Old Testament, complete New Testament, Barnabas and part of Shepherd of Hermas",
      "British Library, Leipzig University, National Library of Russia and St Catherine's Monastery",
      "A major surviving Christian biblical codex with extensive evidence of scribal correction and transmission.",
      "The Old Testament is incomplete. Corrections represent different stages of manuscript history.",
      ["sinaiticus","intf","bl"]
    ],

    [
      "Codex Vaticanus",
      "GA 03 / B",
      4,"Fourth century CE",350,
      "Greek","Parchment",
      "Much of the Greek Old Testament and New Testament",
      "Vatican Apostolic Library, Vat. gr. 1209",
      "A principal witness to the Septuagint and early Greek New Testament transmission.",
      "The surviving original New Testament text ends at Hebrews 9:14. Later supplementary material must be distinguished.",
      ["vaticanus","intf"]
    ],

    [
      "Codex Alexandrinus",
      "GA 02 / A",
      4,"Fifth century CE",450,
      "Greek","Parchment",
      "Greek Old Testament, extensive New Testament and Clementine writings",
      "British Library, Royal MS 1 D V–VIII",
      "A substantial biblical codex important for the study of both Testaments.",
      "Contains significant textual gaps, including much of Matthew.",
      ["bl","intf","csntm"]
    ],

    [
      "Codex Ephraemi Rescriptus",
      "GA 04 / C",
      4,"Fifth century CE",450,
      "Greek","Parchment palimpsest",
      "Fragments of the Greek Old and New Testaments",
      "Bibliothèque nationale de France, Grec 9",
      "A biblical manuscript whose parchment was reused for later writings.",
      "The erased biblical undertext is difficult to recover and readings may require specialized imaging.",
      ["gallica","intf"]
    ],

    [
      "Codex Bezae Cantabrigiensis",
      "GA 05 / D",
      4,"Fifth century CE",450,
      "Greek and Latin","Parchment",
      "Gospels and Acts with gaps",
      "Cambridge University Library, Nn.2.41",
      "A bilingual manuscript containing distinctive readings, particularly in Luke and Acts.",
      "Its unusual readings require individual evaluation rather than wholesale acceptance or rejection.",
      ["cambridge","intf","csntm"]
    ],

    [
      "Codex Claromontanus",
      "GA 06 / D",
      4,"Sixth century CE",550,
      "Greek and Latin","Parchment",
      "Pauline Epistles",
      "Bibliothèque nationale de France, Grec 107",
      "A major bilingual witness to the transmission of Pauline literature.",
      "The Greek and Latin columns may preserve differing textual traditions.",
      ["gallica","intf"]
    ],

    [
      "Codex Washingtonianus",
      "GA 032 / W",
      4,"Late fourth–fifth century CE",425,
      "Greek","Parchment",
      "Four Gospels",
      "Smithsonian Institution, Freer collection",
      "Contains distinctive Gospel readings, including the Freer Logion in Mark's longer ending.",
      "Its textual characteristics vary across different sections of the Gospels.",
      ["intf","csntm"]
    ],

    [
      "Codex Regius",
      "GA 019 / L",
      4,"Eighth century CE",750,
      "Greek","Parchment",
      "Four Gospels with gaps",
      "Bibliothèque nationale de France, Grec 62",
      "A significant Gospel witness containing both the shorter and longer endings of Mark.",
      "Its preservation of multiple endings illustrates transmission history rather than proving their original authorship.",
      ["gallica","intf"]
    ],

    [
      "Codex Koridethi",
      "GA 038 / Θ",
      4,"Ninth century CE",850,
      "Greek","Parchment",
      "Four Gospels",
      "Georgian National Centre of Manuscripts",
      "Important for research into distinctive Gospel textual relationships.",
      "Traditional text-type labels do not adequately describe every reading or section.",
      ["intf","csntm"]
    ],

    [
      "Codex Sangallensis",
      "GA 037 / Δ",
      4,"Ninth century CE",850,
      "Greek and Latin","Parchment",
      "Four Gospels",
      "Abbey Library of St Gall, Cod. Sang. 48",
      "Contains Greek Gospel text with an interlinear Latin rendering.",
      "Interlinear translation and textual copying are separate processes that require distinction.",
      ["intf","csntm"]
    ],

    [
      "Codex 33",
      "GA 33",
      5,"Ninth century CE",850,
      "Greek","Parchment",
      "New Testament excluding Revelation",
      "Bibliothèque nationale de France, Grec 14",
      "An important minuscule preserving numerous readings associated with earlier textual witnesses.",
      "A late manuscript can preserve early readings. Age alone does not determine textual quality.",
      ["gallica","intf"]
    ],

    [
      "Codex 1739",
      "GA 1739",
      5,"Tenth century CE",950,
      "Greek","Parchment",
      "Acts, Catholic Epistles and Pauline Epistles",
      "Great Lavra Monastery, Mount Athos",
      "Important for studying earlier textual traditions transmitted through medieval copies.",
      "Marginal notes and main-text readings must be evaluated separately.",
      ["intf","csntm"]
    ],

    [
      "Codex 81",
      "GA 81",
      5,"1044 CE",1044,
      "Greek","Parchment",
      "Acts and Epistles",
      "British Library, Add MS 20003",
      "A dated minuscule relevant to the study of New Testament textual transmission.",
      "A dated manuscript records copying history, not necessarily the age of its individual readings.",
      ["bl","intf"]
    ],

    [
      "Codex 1",
      "GA 1",
      5,"Twelfth century CE",1150,
      "Greek","Parchment",
      "New Testament excluding Revelation",
      "University Library Basel",
      "Associated with the manuscript group conventionally called Family 1 and relevant to early printed Greek editions.",
      "Family relationships do not imply identical readings throughout the manuscript.",
      ["intf","csntm"]
    ],

    [
      "Codex 13",
      "GA 13",
      5,"Thirteenth century CE",1250,
      "Greek","Parchment",
      "Four Gospels",
      "Bibliothèque nationale de France, Grec 50",
      "Associated with Family 13, noted for distinctive Gospel textual arrangements.",
      "The family is a group of related witnesses, not a single manuscript.",
      ["gallica","intf"]
    ],

    [
      "Codex Amiatinus",
      "Amiatinus",
      6,"Early eighth century CE",710,
      "Latin","Parchment",
      "Latin Vulgate Bible",
      "Biblioteca Medicea Laurenziana",
      "The oldest surviving complete manuscript of the Latin Vulgate Bible.",
      "A Latin translation witness must not be treated as a direct copy of the original Hebrew or Greek wording.",
      ["worldcat"]
    ],

    [
      "Codex Vercellensis",
      "Vetus Latina 3 / a",
      6,"Fourth century CE",350,
      "Latin","Parchment",
      "Four Gospels with gaps",
      "Vercelli Cathedral Library",
      "An early Old Latin Gospel manuscript predating the widespread dominance of the Vulgate.",
      "Latin vocabulary and grammar may obscure distinctions in the underlying Greek text.",
      ["worldcat"]
    ],

    [
      "Codex Bobiensis",
      "Vetus Latina 1 / k",
      6,"Fourth–fifth century CE",400,
      "Latin","Parchment",
      "Portions of Matthew and Mark",
      "Biblioteca Nazionale Universitaria, Turin",
      "An important Old Latin manuscript preserving the shorter ending of Mark.",
      "It is fragmentary and represents a particular Latin transmission tradition.",
      ["worldcat"]
    ],

    [
      "Sinaitic Syriac Palimpsest",
      "syrˢ",
      6,"Late fourth–fifth century CE",425,
      "Syriac","Parchment palimpsest",
      "Old Syriac Gospels",
      "St Catherine's Monastery",
      "Preserves an early Syriac Gospel translation beneath a later text.",
      "Recovering erased readings requires specialist analysis, and translation evidence is indirect.",
      ["worldcat","ixtheo"]
    ],

    [
      "Curetonian Syriac Gospels",
      "syrᶜ",
      6,"Fifth century CE",450,
      "Syriac","Parchment",
      "Fragmentary Old Syriac Gospels",
      "British Library",
      "A major witness to the Old Syriac Gospel translation tradition.",
      "Its surviving contents are incomplete and differ from the later standard Peshitta tradition.",
      ["bl","worldcat"]
    ],

    [
      "Rabbula Gospels",
      "Laur. Plut. 1.56",
      6,"586 CE",586,
      "Syriac","Parchment",
      "Four Gospels in Syriac",
      "Biblioteca Medicea Laurenziana",
      "A dated Syriac Gospel manuscript renowned for its illustrations and historical importance.",
      "Questions regarding the relationship of some illustrations to the original copying history require specialist study.",
      ["worldcat","ixtheo"]
    ],

    [
      "Garima Gospels",
      "Garima Gospel manuscripts",
      6,"Late antiquity; individual dates debated",500,
      "Geʽez","Parchment",
      "Four Gospels",
      "Abba Garima Monastery, Ethiopia",
      "Among the earliest surviving illuminated Ethiopian Gospel manuscripts.",
      "Radiocarbon dates concern sampled materials; individual manuscripts and production phases must be distinguished.",
      ["worldcat","ixtheo"]
    ],

    [
      "Glazier Codex",
      "G.67",
      6,"Fourth–fifth century CE",425,
      "Coptic","Parchment",
      "Acts 1–15 with gaps",
      "Morgan Library and Museum",
      "An early Coptic witness to Acts, important for studying ancient Egyptian Christianity and translation history.",
      "Its Coptic readings provide indirect evidence for the underlying Greek textual tradition.",
      ["worldcat"]
    ],

    [
      "Codex Argenteus",
      "Silver Bible",
      6,"Sixth century CE",550,
      "Gothic","Purple-dyed parchment",
      "Portions of the four Gospels",
      "Uppsala University Library",
      "A principal surviving witness to the Gothic biblical translation traditionally associated with Ulfilas.",
      "The sixth-century manuscript is later than the translation itself and is not a complete Gothic Bible.",
      ["worldcat"]
    ],

    [
      "Greek Gospel Lectionary",
      "GA ℓ 1",
      7,"Tenth century CE",950,
      "Greek","Parchment",
      "Selected Gospel readings",
      "Consult the INTF catalogue by identifier",
      "Illustrates biblical transmission through scheduled readings used in Christian worship.",
      "Lectionaries arrange selected passages liturgically rather than preserving continuous Gospel text.",
      ["intf","csntm"]
    ]

  ].map((r,i) => ({
    id:"MS-" + String(i+1).padStart(3,"0"),
    name:r[0],
    identifier:r[1],
    group:groups[r[2]],
    date:r[3],
    year:r[4],
    language:r[5],
    material:r[6],
    contents:r[7],
    repository:r[8],
    significance:r[9],
    limitation:r[10],
    archives:r[11]
  }));

  // DESERTBIBLE — Unified Manuscripts database

  const database = window.DesertBibleDatabase;

  if (database) {
    manuscripts.forEach(manuscript => {
      if (database.get(manuscript.id)) return;

      const citations = manuscript.archives
        .map(key => archives[key])
        .filter(Boolean)
        .map(source => ({
          title: source[0],
          url: source[2]
        }));

      database.register({
        id: manuscript.id,
        title: manuscript.name,
        category: "Manuscripts",

        description: [
          `Manuscript identifier: ${manuscript.identifier}`,
          `Classification: ${manuscript.group}`,
          `Language: ${manuscript.language}`,
          `Material: ${manuscript.material}`,
          `Preserved contents: ${manuscript.contents}`,
          `Repository: ${manuscript.repository}`,
          manuscript.significance
        ].join("\n\n"),

        date: manuscript.date,
        provenance: manuscript.repository,
        significance: manuscript.significance,
        limitations: manuscript.limitation,
        evidenceType: manuscript.group,
        passages: [manuscript.contents],
        citations
      });
    });
  }

  // END — Unified Manuscripts database


  const variants = [

    {
      reference:"Genesis 4:8",
      title:"Cain's invitation to Abel",
      readingA:"The Masoretic Text introduces Cain speaking but does not preserve the words of an invitation before describing the attack.",
      readingB:"The Samaritan Pentateuch and several ancient versions preserve an invitation to go into the field.",
      evidence:"Masoretic Hebrew tradition, Samaritan Pentateuch, Septuagint and other ancient versions.",
      assessment:"The longer reading may preserve words lost in one transmission tradition, but the history of the reading requires comparison of Hebrew and translated witnesses.",
      sources:["step","dss","worldcat"]
    },

    {
      reference:"Deuteronomy 32:8",
      title:"Sons of Israel or divine beings",
      readingA:"The Masoretic Text reads sons of Israel.",
      readingB:"Dead Sea Scroll and Greek evidence supports readings referring to divine beings, expressed differently among witnesses.",
      evidence:"Masoretic Text, Qumran Deuteronomy fragments and Septuagint.",
      assessment:"An important variant for investigating the Hebrew textual history of the Song of Moses. Translation wording must be distinguished from the reconstructed Hebrew source.",
      sources:["dss","step","worldcat"]
    },

    {
      reference:"1 Samuel 10:27–11:1",
      title:"The account of Nahash",
      readingA:"The Masoretic tradition proceeds without the extended introductory episode found in another ancient witness.",
      readingB:"4QSamᵃ preserves additional material concerning Nahash and the oppression of Israelites.",
      evidence:"4Q51, Masoretic Text and related historical evidence in Josephus.",
      assessment:"The longer text may preserve early narrative material. Its relationship to the composition and transmission of Samuel remains a scholarly question.",
      sources:["dss","worldcat"]
    },

    {
      reference:"Psalm 22:16",
      title:"The hands and feet reading",
      readingA:"The Masoretic consonantal and vocalized tradition contains a reading commonly rendered like a lion, involving hands and feet.",
      readingB:"The Greek Septuagint contains a verb commonly rendered dug or pierced. A Hebrew fragment from Nahal Hever is relevant to the debate.",
      evidence:"Masoretic Text, Septuagint and the fragment commonly designated 5/6ḤevPs.",
      assessment:"The Hebrew spelling, grammar, manuscript preservation and ancient Greek translation require separate examination. The textual question must not be resolved solely through theological preference.",
      sources:["dss","step","worldcat"]
    },

    {
      reference:"Isaiah 53:11",
      title:"Seeing light",
      readingA:"The Masoretic Text does not include the noun light in the relevant clause.",
      readingB:"The Great Isaiah Scroll and other ancient evidence include a reading referring to seeing light.",
      evidence:"1QIsaᵃ, Masoretic Text and Septuagint.",
      assessment:"A significant substantive variant illustrating diversity among ancient witnesses to Isaiah.",
      sources:["imj","dss","step"]
    },

    {
      reference:"Jeremiah",
      title:"Shorter and longer textual editions",
      readingA:"The Masoretic edition is longer and orders some material differently.",
      readingB:"The Greek Jeremiah is substantially shorter and arranges certain sections differently.",
      evidence:"Masoretic Text, Septuagint and fragmentary Hebrew Jeremiah manuscripts from Qumran.",
      assessment:"Evidence suggests that different Hebrew literary editions contributed to the textual history. Differences cannot all be explained as ordinary translation choices.",
      sources:["dss","step","worldcat"]
    },

    {
      reference:"Mark 1:1",
      title:"Son of God",
      readingA:"Many manuscripts include the designation Son of God.",
      readingB:"Some witnesses, including the original hand of Codex Sinaiticus, lack the designation.",
      evidence:"Codex Sinaiticus and other Greek manuscript witnesses.",
      assessment:"Scholars evaluate both accidental omission and intentional expansion as possible explanations. The variant should be examined using a critical apparatus.",
      sources:["sinaiticus","intf","csntm"]
    },

    {
      reference:"Mark 16:9–20",
      title:"The endings of Mark",
      readingA:"Codices Sinaiticus and Vaticanus end Mark's surviving text at 16:8.",
      readingB:"Many other manuscripts transmit verses 9–20. Some witnesses preserve an additional shorter ending.",
      evidence:"GA 01, 03, 02, 019 and other Greek and ancient-version witnesses.",
      assessment:"Most modern critical editions distinguish the longer ending from the preceding text. Whether an original ending was lost or Mark intentionally ended at 16:8 remains debated.",
      sources:["sinaiticus","vaticanus","intf","csntm"]
    },

    {
      reference:"Luke 22:43–44",
      title:"The angel and sweat like blood",
      readingA:"Some witnesses omit the verses describing the angel and Jesus' intense anguish.",
      readingB:"Other witnesses include these verses, sometimes with distinctive placement or markings.",
      evidence:"Greek manuscripts and early Christian citations; P75 and Vaticanus omit the passage.",
      assessment:"The variant has a complex transmission history. Both external testimony and possible scribal motivations require evaluation.",
      sources:["intf","csntm","vaticanus"]
    },

    {
      reference:"Luke 23:34",
      title:"Father, forgive them",
      readingA:"Many manuscripts include Jesus' prayer for forgiveness.",
      readingB:"Several significant early witnesses omit the prayer.",
      evidence:"P75, Codex Vaticanus and other manuscript witnesses.",
      assessment:"The originality of the prayer at this location in Luke remains disputed. Historical authenticity and original literary placement are separate questions.",
      sources:["intf","csntm","vaticanus"]
    },

    {
      reference:"John 1:18",
      title:"Only-begotten God or Son",
      readingA:"Early Greek witnesses preserve forms of the reading μονογενὴς θεός.",
      readingB:"Other witnesses preserve forms of the reading ὁ μονογενὴς υἱός.",
      evidence:"P66, P75 and the wider Greek manuscript tradition.",
      assessment:"The variants involve different nouns and grammatical forms. The meaning of μονογενής should also be evaluated independently of the textual decision.",
      sources:["intf","csntm","step"]
    },

    {
      reference:"John 7:53–8:11",
      title:"The woman accused of adultery",
      readingA:"Early witnesses such as P66, P75, Sinaiticus and Vaticanus do not contain this passage at its familiar location.",
      readingB:"Later witnesses include the narrative, sometimes at different positions within John or Luke.",
      evidence:"Greek manuscript transmission, ancient versions and historical citations.",
      assessment:"The evidence strongly challenges its originality at this location in John. That question is distinct from whether the narrative preserves an earlier historical tradition.",
      sources:["intf","csntm","sinaiticus","vaticanus"]
    },

    {
      reference:"Acts 8:37",
      title:"The Ethiopian's confession",
      readingA:"Many early Greek witnesses lack the verse containing the confession of faith.",
      readingB:"Some manuscripts and early Christian evidence preserve a confession associated with the narrative.",
      evidence:"Greek and Latin witnesses and patristic citations.",
      assessment:"Most modern critical editions do not include this verse in the main text. The confession nevertheless has an early history in Christian transmission.",
      sources:["intf","csntm","step"]
    },

    {
      reference:"Romans 5:1",
      title:"We have peace or let us have peace",
      readingA:"ἔχομεν — we have.",
      readingB:"ἔχωμεν — let us have.",
      evidence:"Competing Greek manuscript readings involving indicative and subjunctive verbal forms.",
      assessment:"The readings differ by one vowel. Both grammar and manuscript relationships matter when evaluating the variant.",
      sources:["intf","csntm","step"]
    },

    {
      reference:"1 Timothy 3:16",
      title:"God or who was manifested",
      readingA:"ὃς — who.",
      readingB:"θεός — God.",
      evidence:"Greek manuscript traditions also include a neuter relative-pronoun reading.",
      assessment:"The visual similarity of abbreviated sacred names and relative-pronoun forms is relevant to possible scribal changes. The variant requires examination of manuscript hands and corrections.",
      sources:["intf","csntm","step"]
    },

    {
      reference:"1 John 5:7–8",
      title:"The Comma Johanneum",
      readingA:"The early Greek tradition contains the testimony of the Spirit, water and blood.",
      readingB:"A later expanded form includes heavenly witnesses identified as the Father, Word and Holy Spirit.",
      evidence:"Greek manuscript transmission, Latin textual history and early printed editions.",
      assessment:"The expanded Trinitarian wording has very weak early Greek manuscript support and is excluded from the main text of modern critical editions.",
      sources:["intf","csntm","worldcat"]
    },

    {
      reference:"Revelation 13:18",
      title:"666 or 616",
      readingA:"666 — preserved in witnesses including P47.",
      readingB:"616 — preserved in witnesses including P115 and Codex Ephraemi Rescriptus.",
      evidence:"Greek papyri, majuscule manuscripts and early Christian discussion.",
      assessment:"Both numerical readings have ancient testimony. Determining the earlier reading and identifying its historical referent are distinct research questions.",
      sources:["intf","csntm","papyri"]
    },

    {
      reference:"Revelation 22:19",
      title:"Tree of life or book of life",
      readingA:"The principal Greek manuscript tradition reads tree of life.",
      readingB:"The Textus Receptus tradition underlying the King James Version reads book of life.",
      evidence:"Greek manuscript tradition, Latin transmission and early printed Greek editions.",
      assessment:"The variant illustrates how the history of printed editions can differ from the surviving Greek manuscript tradition.",
      sources:["intf","csntm","worldcat"]
    }

  ];

  const glossary = [
    [
      "Autograph",
      "The original written form of a document. In biblical studies, no surviving manuscript has been demonstrably identified as the original autograph of a biblical book."
    ],
    [
      "Manuscript",
      "A handwritten textual witness, distinct from a modern printed edition."
    ],
    [
      "Papyrus",
      "Writing material manufactured from the papyrus plant."
    ],
    [
      "Parchment",
      "Writing material produced from prepared animal skin."
    ],
    [
      "Codex",
      "A book composed of leaves bound or gathered together."
    ],
    [
      "Scroll",
      "A continuous writing surface designed to be rolled."
    ],
    [
      "Recto and verso",
      "Terms identifying opposite surfaces of a manuscript leaf or writing material."
    ],
    [
      "Folio",
      "A manuscript leaf possessing two sides, rather than a single numbered page."
    ],
    [
      "Majuscule",
      "A script convention using letterforms generally corresponding to ancient capital-style writing."
    ],
    [
      "Minuscule",
      "A smaller script tradition that became dominant in medieval Greek book production."
    ],
    [
      "Lectionary",
      "A manuscript arranging selected biblical passages for liturgical reading."
    ],
    [
      "Palimpsest",
      "A writing surface reused after an earlier text was erased or otherwise removed."
    ],
    [
      "Palaeography",
      "The study of historical handwriting, including its classification and approximate dating."
    ],
    [
      "Codicology",
      "The study of the physical structure, production and history of manuscript books."
    ],
    [
      "Radiocarbon dating",
      "A scientific method estimating the age of organic material. It dates sampled material, not directly the moment words were written."
    ],
    [
      "Terminus post quem",
      "The earliest possible date after which an event or object could have originated."
    ],
    [
      "Terminus ante quem",
      "The latest possible boundary before which an event or object must have originated."
    ],
    [
      "Textual variant",
      "A difference in wording, spelling, arrangement or other textual features among witnesses."
    ],
    [
      "Textual criticism",
      "The disciplined evaluation of textual witnesses and their relationships to reconstruct earlier recoverable forms of a text."
    ],
    [
      "Critical apparatus",
      "An organized record of selected variant readings and their supporting textual witnesses."
    ],
    [
      "Siglum",
      "A letter, number or symbol identifying a manuscript or another textual witness."
    ],
    [
      "Gregory-Aland number",
      "A standard identifier used in cataloguing Greek New Testament manuscripts."
    ],
    [
      "Nomina sacra",
      "Conventional abbreviated forms of certain sacred names and terms in Christian manuscripts."
    ],
    [
      "Masoretic Text",
      "The Hebrew textual tradition transmitted with vocalization, accents and associated Masoretic annotation."
    ],
    [
      "Septuagint",
      "A conventional designation for ancient Greek translations of Jewish Scriptures and their diverse transmission."
    ],
    [
      "Samaritan Pentateuch",
      "The Pentateuchal textual tradition preserved by the Samaritan community."
    ],
    [
      "Vulgate",
      "An influential Latin biblical tradition incorporating Jerome's translations and revisions alongside other Latin biblical material."
    ],
    [
      "Peshitta",
      "A major Syriac biblical translation tradition."
    ],
    [
      "External evidence",
      "Evidence derived from manuscripts, ancient translations, citations, dates and textual relationships."
    ],
    [
      "Internal evidence",
      "Evidence concerning authorial language, literary context and the likelihood of particular scribal changes."
    ],
    [
      "Harmonization",
      "A textual change making one passage agree more closely with another passage."
    ],
    [
      "Dittography",
      "Accidental duplication of letters, words or other textual material."
    ],
    [
      "Haplography",
      "Accidental omission caused by copying once material that should appear more than once."
    ],
    [
      "Homoeoteleuton",
      "A copying omission associated with similar endings of nearby words or phrases."
    ],
    [
      "Conflation",
      "A reading that combines elements found separately in other textual forms."
    ],
    [
      "Patristic citation",
      "A biblical quotation or allusion preserved in an early Christian author's writings."
    ],
    [
      "Initial text",
      "A reconstructed textual form standing at the beginning of a recoverable transmission history, not automatically identical with an original autograph."
    ],
    [
      "CBGM",
      "Coherence-Based Genealogical Method: a scholarly method investigating relationships between textual readings and witnesses."
    ]
  ];

  const historicalPeriods = [
    [
      "Third–first centuries BCE",
      "Second Temple textual transmission",
      "Hebrew manuscripts and ancient Greek translations document diverse textual forms before the medieval Masoretic codices."
    ],
    [
      "First century CE",
      "Early Christian literary production",
      "The writings later collected in the New Testament originated within early Christian communities. Surviving copies are generally later."
    ],
    [
      "Second–third centuries CE",
      "Early Christian papyri",
      "Fragmentary manuscripts and larger codices preserve early Gospel, Pauline and other New Testament texts."
    ],
    [
      "Fourth–fifth centuries CE",
      "Major biblical codices",
      "Large parchment codices such as Sinaiticus, Vaticanus and Alexandrinus preserve extensive biblical collections."
    ],
    [
      "Fourth–eighth centuries CE",
      "Ancient translation traditions",
      "Latin, Syriac, Coptic, Armenian, Georgian, Gothic and Ethiopic traditions contribute evidence for biblical transmission."
    ],
    [
      "Ninth–eleventh centuries CE",
      "Medieval scribal traditions",
      "Greek minuscule copying and major Tiberian Masoretic manuscripts preserve extensive biblical textual evidence."
    ],
    [
      "1450s CE",
      "Gutenberg Bible",
      "Movable-type printing transformed the reproduction of biblical texts in Western Europe."
    ],
    [
      "1516 CE",
      "Erasmus' Greek New Testament",
      "An influential early published Greek New Testament edition appeared alongside a Latin text."
    ],
    [
      "1881 CE",
      "Westcott and Hort",
      "Publication of their Greek New Testament represented a major development in modern textual criticism."
    ],
    [
      "1947 onward",
      "Dead Sea Scroll discoveries",
      "Discoveries near the Dead Sea transformed the study of ancient Jewish literature and Hebrew biblical transmission."
    ],
    [
      "Twenty-first century",
      "Digital manuscript research",
      "High-resolution imaging, digital catalogues, multispectral photography and computational methods expand access to historical witnesses."
    ]
  ];

  const bibliography = [
    [
      "Emanuel Tov",
      "Textual Criticism of the Hebrew Bible",
      "Hebrew textual criticism, Qumran manuscripts and ancient textual traditions."
    ],
    [
      "Ernst Würthwein and Alexander Achilles Fischer",
      "The Text of the Old Testament",
      "Introduction to Hebrew manuscripts and textual transmission."
    ],
    [
      "Bruce M. Metzger and Bart D. Ehrman",
      "The Text of the New Testament: Its Transmission, Corruption, and Restoration",
      "New Testament manuscript history and textual criticism."
    ],
    [
      "Bruce M. Metzger",
      "A Textual Commentary on the Greek New Testament",
      "Discussion of selected New Testament textual decisions."
    ],
    [
      "David C. Parker",
      "An Introduction to the New Testament Manuscripts and Their Texts",
      "Manuscript studies and New Testament transmission."
    ],
    [
      "Brent Nongbri",
      "God's Library: The Archaeology of the Earliest Christian Manuscripts",
      "Dating, archaeological contexts and material evidence."
    ],
    [
      "Larry W. Hurtado",
      "The Earliest Christian Artifacts",
      "Early Christian manuscript practices and material culture."
    ],
    [
      "Peter J. Gurry and Tommy Wasserman",
      "A New Approach to Textual Criticism",
      "Introduction to the Coherence-Based Genealogical Method."
    ],
    [
      "Sidnie White Crawford",
      "Scribes and Scrolls at Qumran",
      "Scribal activity and manuscript production."
    ],
    [
      "Karen H. Jobes and Moisés Silva",
      "Invitation to the Septuagint",
      "Greek Old Testament transmission and interpretation."
    ]
  ];

  const books = [
    "Genesis","Exodus","Leviticus","Numbers",
    "Deuteronomy","Joshua","Judges","Ruth",
    "1 Samuel","2 Samuel","1 Kings","2 Kings",
    "1 Chronicles","2 Chronicles","Ezra",
    "Nehemiah","Esther","Job","Psalms",
    "Proverbs","Ecclesiastes","Song of Solomon",
    "Isaiah","Jeremiah","Lamentations","Ezekiel",
    "Daniel","Hosea","Joel","Amos","Obadiah",
    "Jonah","Micah","Nahum","Habakkuk",
    "Zephaniah","Haggai","Zechariah","Malachi",
    "Matthew","Mark","Luke","John","Acts",
    "Romans","1 Corinthians","2 Corinthians",
    "Galatians","Ephesians","Philippians",
    "Colossians","1 Thessalonians","2 Thessalonians",
    "1 Timothy","2 Timothy","Titus","Philemon",
    "Hebrews","James","1 Peter","2 Peter",
    "1 John","2 John","3 John","Jude","Revelation"
  ];

  const root = document.createElement("div");
  if (workspace === null) return;
  root.className = "dbms";
  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>

      .dbms{
        color:#f1efe7;
        font-size:15px;
        line-height:1.65;
      }

      .dbms *{
        box-sizing:border-box;
      }

      .dbms h2,.dbms h3,.dbms h4{
        color:#e0c38a;
        margin-top:0;
      }

      .dbms .msHero{
        border:1px solid #806944;
        border-radius:18px;
        padding:32px;
        background:
          radial-gradient(
            ellipse at top right,
            #aa85434d,
            transparent 65%
          ),
          linear-gradient(
            135deg,#29261e,#141512
          );
      }

      .dbms .msHero h2{
        font-family:Georgia,serif;
        font-size:clamp(36px,6vw,54px);
        line-height:1.1;
        margin:16px 0;
      }

      .dbms .msEyebrow{
        text-transform:uppercase;
        letter-spacing:3px;
        color:#c9aa70;
        font-size:11px;
      }

      .dbms .msMuted{
        color:#aaa99e;
      }

      .dbms .msStats{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(115px,1fr));
        gap:12px;
        margin-top:22px;
      }

      .dbms .msStat{
        padding:14px;
        border:1px solid #584b36;
        border-radius:10px;
        background:#2b281f;
      }

      .dbms .msStat strong{
        display:block;
        font-size:30px;
        color:#e0c38a;
      }

      .dbms .msPanel{
        padding:20px;
        margin-top:18px;
        border:1px solid #34352e;
        border-radius:14px;
        background:#191a17;
      }

      .dbms .msGrid{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(270px,1fr));
        gap:15px;
      }

      .dbms .msCard{
        border:1px solid #484438;
        border-radius:12px;
        padding:18px;
        background:#20211d;
        min-width:0;
        overflow-wrap:anywhere;
      }

      .dbms .msCard:hover{
        border-color:#a78d5d;
      }

      .dbms .msSymbol{
        font-family:Georgia,serif;
        font-size:35px;
        color:#c9aa70;
        margin-bottom:10px;
      }

      .dbms .msTabs,
      .dbms .msActions{
        display:flex;
        flex-wrap:wrap;
        gap:9px;
        align-items:center;
        margin:14px 0;
      }

      .dbms button,
      .dbms input,
      .dbms select,
      .dbms textarea{
        font:inherit;
        color:#f1efe7;
        background:#27271f;
        border:1px solid #514b3c;
        border-radius:8px;
        padding:10px 12px;
      }

      .dbms button{
        cursor:pointer;
      }

      .dbms button:hover,
      .dbms button:focus-visible{
        background:#403627;
        border-color:#c9aa70;
      }

      .dbms button.msActive{
        background:#57462c;
        border-color:#d1b579;
      }

      .dbms button:disabled{
        opacity:.4;
        cursor:default;
      }

      .dbms input,
      .dbms select,
      .dbms textarea{
        width:100%;
      }

      .dbms textarea{
        min-height:240px;
        resize:vertical;
      }

      .dbms a{
        color:#e0c38a;
        overflow-wrap:anywhere;
      }

      .dbms .msTag{
        display:inline-block;
        color:#e0c38a;
        background:#30291e;
        border:1px solid #68583a;
        border-radius:20px;
        padding:4px 10px;
        margin:3px 4px 3px 0;
        font-size:12px;
      }

      .dbms .msWarning{
        background:#332b20;
        border-left:3px solid #c9aa70;
        border-radius:6px;
        padding:14px;
        margin:15px 0;
      }

      .dbms .msEvidence{
        background:#252c24;
        border-left:3px solid #91a58c;
        border-radius:6px;
        padding:14px;
        margin:15px 0;
      }

      .dbms .msControls{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(155px,1fr));
        gap:12px;
        margin:16px 0;
      }

      .dbms .msEntry{
        padding:14px 0;
        border-bottom:1px solid #34352e;
      }

      .dbms dl{
        margin:14px 0;
      }

      .dbms dt{
        color:#c9aa70;
        font-size:12px;
        text-transform:uppercase;
        letter-spacing:.7px;
        margin-top:12px;
      }

      .dbms dd{
        margin:3px 0 10px;
      }

      .dbms .msTimeline{
        border-left:2px solid #806d47;
        padding-left:20px;
        margin-left:10px;
      }

      .dbms .msEvent{
        position:relative;
        padding:18px;
        margin:18px 0;
        border:1px solid #484438;
        border-radius:10px;
        background:#20211d;
      }

      .dbms .msEvent:before{
        content:"";
        position:absolute;
        left:-27px;
        top:24px;
        width:10px;
        height:10px;
        border:2px solid #191a17;
        border-radius:50%;
        background:#c9aa70;
      }

      .dbms .msTable{
        overflow-x:auto;
      }

      .dbms table{
        width:100%;
        min-width:560px;
        border-collapse:collapse;
      }

      .dbms th,.dbms td{
        padding:12px;
        border-bottom:1px solid #454337;
        text-align:left;
        vertical-align:top;
      }

      .dbms th{
        color:#e0c38a;
      }

      @media(max-width:650px){

        .dbms .msHero{
          padding:23px 16px;
        }

        .dbms .msPanel{
          padding:14px;
        }

        .dbms .msGrid{
          grid-template-columns:1fr;
        }
      }

    </style>

    <section class="msHero">

      <div class="msEyebrow">
        DesertBible • Textual Heritage
      </div>

      <h2>Manuscripts</h2>

      <p>
        Investigate the surviving witnesses to
        Scripture through ancient manuscripts,
        textual variants, scribal traditions
        and digital archives.
      </p>

      <div class="msMuted">
        Ancient evidence. Original witnesses.
        Careful textual investigation.
      </div>

      <div class="msStats">

        <div class="msStat">
          <strong id="msCount"></strong>
          Catalogue records
        </div>

        <div class="msStat">
          <strong id="msGroups"></strong>
          Classifications
        </div>

        <div class="msStat">
          <strong id="msVariants"></strong>
          Variant studies
        </div>

        <div class="msStat">
          <strong id="msArchives"></strong>
          Research resources
        </div>

      </div>

    </section>

    <section class="msPanel">

      <h3>Manuscript Research Workspace</h3>

      <div class="msTabs">

        <button data-ms-tab="catalogue">
          Manuscript catalogue
        </button>

        <button data-ms-tab="scripture">
          Scripture connections
        </button>

        <button data-ms-tab="compare">
          Compare manuscripts
        </button>

        <button data-ms-tab="variants">
          Textual variants
        </button>

        <button data-ms-tab="timeline">
          Manuscript chronology
        </button>

        <button data-ms-tab="method">
          Textual criticism
        </button>

        <button data-ms-tab="glossary">
          Research glossary
        </button>

        <button data-ms-tab="archives">
          Digital archives
        </button>

        <button data-ms-tab="library">
          Academic bibliography
        </button>

        <button data-ms-tab="saved">
          Saved manuscripts
        </button>

        <button data-ms-tab="notes">
          Research notebook
        </button>

      </div>

      <div id="msOutput"></div>

    </section>

    <section class="msPanel">

      <h3>Evidence and Research Standards</h3>

      <div class="msGrid">

        <article class="msCard">
          <h4>01 — Physical evidence</h4>
          Identify the actual manuscript,
          material, date and preserved contents.
        </article>

        <article class="msCard">
          <h4>02 — Textual evidence</h4>
          Examine the surviving wording and
          distinguish readings from reconstructions.
        </article>

        <article class="msCard">
          <h4>03 — Historical context</h4>
          Investigate scribal practices,
          transmission and manuscript relationships.
        </article>

        <article class="msCard">
          <h4>04 — Responsible conclusions</h4>
          Distinguish manuscript evidence,
          scholarly interpretation and
          theological conclusions.
        </article>

      </div>

      <p class="msWarning">
        A manuscript's copying date is not
        necessarily the date of its textual
        tradition or the composition of the
        biblical book it preserves.
        Catalogue descriptions do not replace
        critical editions or original facsimiles.
      </p>

      <button id="msClose">
        Close Manuscripts
      </button>

    </section>
  `;

  const $ = id =>
    root.querySelector("#" + id);

  const output = $("msOutput");

  const storageKey =
    "DesertBible.manuscripts.v1";

  let view = "catalogue";
  let selected = null;
  let query = "";
  let group = "";
  let language = "";
  let sort = "date";
  let page = 1;
  const pageSize = 9;

  let bookmarks = [];
  let notes = "";
  let comparison = [];
  let selectedBook = "Micah";

  try {

    const previous = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    bookmarks = Array.isArray(previous.bookmarks)
      ? previous.bookmarks.filter(id =>
          manuscripts.some(m => m.id === id)
        )
      : [];

    notes = typeof previous.notes === "string"
      ? previous.notes : "";

  } catch(error) {

    console.warn(
      "Manuscript storage unavailable",error
    );
  }

  function el(tag,text="",className="") {

    const node = document.createElement(tag);

    node.textContent = text;

    if(className) {
      node.className = className;
    }

    return node;
  }

  function btn(text,callback) {

    const node = el("button",text);

    node.type = "button";

    node.addEventListener(
      "click",callback
    );

    return node;
  }

  function link(text,url) {

    const node = el("a",text);

    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";

    return node;
  }

  function row(parent,children) {

    const box = el(
      "div","","msActions"
    );

    box.append(...children);

    parent.appendChild(box);

    return box;
  }

  function option(value,label) {

    const node = el("option",label);

    node.value = value;

    return node;
  }

  function field(parent,label,value) {

    parent.append(
      el("dt",label),
      el("dd",value)
    );
  }

  function resourceLinks(parent,keys) {

    keys.forEach(key => {

      const source = archives[key];

      if(!source) return;

      const box = el(
        "div","","msEntry"
      );

      box.append(

        link(source[0],source[2]),

        el(
          "div",
          source[1],
          "msMuted"
        )
      );

      parent.appendChild(box);
    });
  }

  function save() {

    try {

      localStorage.setItem(
        storageKey,
        JSON.stringify({
          bookmarks,
          notes
        })
      );

      return true;

    } catch(error) {

      return false;
    }
  }

  function toggleBookmark(id,button) {

    if(bookmarks.includes(id)) {

      bookmarks = bookmarks.filter(
        item => item !== id
      );

    } else {

      bookmarks.push(id);
    }

    if(!save()) {

      alert(
        "Local storage is unavailable. " +
        "Export your research before leaving."
      );
    }

    if(button) {

      button.textContent =
        bookmarks.includes(id)

          ? "Remove bookmark"

          : "Bookmark";
    }

    if(view === "saved") {
      render();
    }
  }

  function download(text,name) {

    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = name;

    document.body.appendChild(a);

    a.click();
    a.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  }

  async function copy(text) {

    try {

      await navigator.clipboard.writeText(text);

      alert("Research copied.");

    } catch(error) {

      download(
        text,
        "DesertBible-manuscript-research.txt"
      );
    }
  }

  function report(m) {

    return [

      "DESERTBIBLE — MANUSCRIPT RESEARCH",

      "",

      m.id + " | " + m.name,

      "Identifier: " + m.identifier,

      "Classification: " + m.group,

      "Estimated date: " + m.date,

      "Language: " + m.language,

      "Material: " + m.material,

      "Contents: " + m.contents,

      "Repository: " + m.repository,

      "",

      "HISTORICAL SIGNIFICANCE",

      m.significance,

      "",

      "RESEARCH LIMITATIONS",

      m.limitation,

      "",

      "RESEARCH RESOURCES",

      ...m.archives.map(key =>
        archives[key].join(" — ")
      ),

      "",

      "Research exported: " +
        new Date().toISOString().slice(0,10),

      "Editorial catalogue record. Verify specific readings and folios against the original manuscript or a scholarly critical edition."

    ].join("\n");
  }

  function addComparison(id) {

    if(comparison.includes(id)) {

      comparison = comparison.filter(
        item => item !== id
      );

    } else {

      if(comparison.length >= 3) {

        alert(
          "You may compare up to three manuscripts. " +
          "Remove one before adding another."
        );

        return;
      }

      comparison.push(id);
    }

    render();
  }

  function openRecord(id) {

    selected = id;

    render();
  }

  function symbolFor(m) {

    if(
      m.group === "Hebrew Bible" ||
      m.group === "Dead Sea Scrolls"
    ) return "א";

    if(
      m.group === "Septuagint" ||
      m.group.startsWith("Greek")
    ) return "Α Ω";

    return "❧";
  }

  function manuscriptCard(m) {

    const card = el(
      "article","","msCard"
    );

    card.append(

      el(
        "div",
        symbolFor(m),
        "msSymbol"
      ),

      el("small",m.id,"msMuted"),

      el("h3",m.name),

      el("strong",m.identifier),

      el("div",m.group,"msTag"),

      el("div",m.date,"msTag")
    );

    const details = el("dl");

    field(details,"Language",m.language);

    field(details,"Contents",m.contents);

    card.append(

      details,

      el("p",m.significance)
    );

    const bookmark = btn(

      bookmarks.includes(m.id)
        ? "Remove bookmark"
        : "Bookmark",

      () => toggleBookmark(
        m.id,bookmark
      )
    );

    row(card,[

      btn(
        "Investigate manuscript",
        () => openRecord(m.id)
      ),

      bookmark,

      btn(

        comparison.includes(m.id)

          ? "Remove comparison"

          : "Add to comparison",

        () => addComparison(m.id)
      )

    ]);

    return card;
  }

  function renderDetail(m) {

    output.appendChild(

      btn("← Return to results",() => {

        selected = null;

        render();
      })
    );

    const card = el(
      "article","","msPanel"
    );

    card.append(

      el("div",symbolFor(m),"msSymbol"),

      el("small",m.id,"msMuted"),

      el("h2",m.name),

      el("strong",m.identifier),

      el("div",m.group,"msTag")
    );

    const data = el("dl");

    field(data,"Manuscript identifier",m.identifier);
    field(data,"Estimated copying date",m.date);
    field(data,"Language",m.language);
    field(data,"Writing material",m.material);
    field(data,"Surviving contents — overview",m.contents);
    field(data,"Repository",m.repository);

    card.append(

      data,

      el("h3","Historical and textual significance"),

      el("p",m.significance,"msEvidence"),

      el("h3","Evidence limitations"),

      el("p",m.limitation,"msWarning"),

      el("h3","Digital archives and research access"),

      el(
        "p",
        "Use the manuscript identifier or shelfmark above when searching the linked collections. Some links open a collection catalogue rather than an individual facsimile.",
        "msMuted"
      )
    );

    resourceLinks(card,m.archives);

    const access = el(
      "section","","msPanel"
    );

    access.append(

      el("h3","Investigate related publications"),

      link(

        "Search publications by manuscript identifier",

        "https://search.worldcat.org/search?q=" +

        encodeURIComponent(
          m.name + " manuscript"
        )
      ),

      el(
        "p",
        "Library availability and access restrictions vary.",
        "msMuted"
      )
    );

    card.appendChild(access);

    const bookmark = btn(

      bookmarks.includes(m.id)

        ? "Remove bookmark"

        : "Bookmark",

      () => toggleBookmark(
        m.id,bookmark
      )
    );

    row(card,[

      bookmark,

      btn("Copy research",() => {
        copy(report(m));
      }),

      btn("Download record",() => {

        download(
          report(m),
          m.id + "-manuscript.txt"
        );
      }),

      btn("Add to notebook",() => {

        notes +=

          (notes ? "\n\n" : "") +

          report(m);

        save();

        selected = null;
        view = "notes";

        render();
      })

    ]);

    output.appendChild(card);

    card.scrollIntoView({
      behavior:"smooth",
      block:"start"
    });
  }

  function renderCatalogue() {

    output.append(

      el("h3","Biblical Manuscript Catalogue"),

      el(
        "p",
        "Search manuscript names, identifiers, biblical books, languages, materials and repositories."
      )
    );

    const controls = el(
      "div","","msControls"
    );

    const search = el("input");

    search.value = query;

    search.placeholder =
      "Search P52, Micah, Vaticanus...";

    search.setAttribute(
      "aria-label",
      "Search manuscripts"
    );

    const groupSelect = el("select");

    groupSelect.setAttribute(
      "aria-label",
      "Manuscript classification"
    );

    groupSelect.appendChild(
      option("","All classifications")
    );

    groups.forEach(value => {

      groupSelect.appendChild(
        option(value,value)
      );
    });

    groupSelect.value = group;

    const languageSelect = el("select");

    languageSelect.setAttribute(
      "aria-label",
      "Manuscript language"
    );

    languageSelect.appendChild(
      option("","All languages")
    );

    const languages = [

      ...new Set(

        manuscripts.map(
          m => m.language
        )
      )

    ].sort();

    languages.forEach(value => {

      languageSelect.appendChild(
        option(value,value)
      );
    });

    languageSelect.value = language;

    const sortSelect = el("select");

    sortSelect.setAttribute(
      "aria-label",
      "Sort manuscripts"
    );

    sortSelect.append(

      option("date","Earliest date first"),

      option("recent","Latest date first"),

      option("name","Manuscript name")
    );

    sortSelect.value = sort;

    controls.append(
      search,
      groupSelect,
      languageSelect,
      sortSelect
    );

    output.appendChild(controls);

    const results = el("div");

    function filtered() {

      const term =
        query.trim().toLowerCase();

      const records = manuscripts.filter(m => {

        const data = Object.values(m)
          .join(" ")
          .toLowerCase();

        return (

          !term || data.includes(term)

        ) && (

          !group || m.group === group

        ) && (

          !language ||

          m.language === language
        );
      });

      records.sort((a,b) => {

        if(sort === "name") {

          return a.name.localeCompare(
            b.name
          );
        }

        return sort === "recent"

          ? b.year - a.year

          : a.year - b.year;
      });

      return records;
    }

    row(output,[

      btn("Reset filters",() => {

        query = "";
        group = "";
        language = "";
        sort = "date";
        page = 1;

        render();
      }),

      btn(
        "Compare selected (" +
          comparison.length + ")",

        () => {

          view = "compare";

          render();
        }
      ),

      btn("Export matching records",() => {

        download(

          filtered().map(report).join(
            "\n\n================\n\n"
          ),

          "DesertBible-manuscript-catalogue.txt"
        );
      })

    ]);

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const records = filtered();

      const total = Math.max(

        1,

        Math.ceil(
          records.length/pageSize
        )
      );

      page = Math.max(
        1,Math.min(page,total)
      );

      results.appendChild(

        el(
          "p",
          records.length +
            " matching catalogue records",
          "msMuted"
        )
      );

      const grid = el(
        "div","","msGrid"
      );

      records.slice(

        (page-1)*pageSize,

        page*pageSize

      ).forEach(m => {

        grid.appendChild(
          manuscriptCard(m)
        );
      });

      results.appendChild(grid);

      if(!records.length) {

        results.appendChild(

          el(
            "p",
            "No matching records. Try a different identifier or remove filters."
          )
        );
      }

      const previous = btn(
        "Previous",() => {

          page--;

          draw();
        }
      );

      const next = btn(
        "Next",() => {

          page++;

          draw();
        }
      );

      previous.disabled = page <= 1;

      next.disabled = page >= total;

      row(results,[

        previous,

        el(
          "span",
          "Page " + page +
          " of " + total
        ),

        next

      ]);
    }

    search.addEventListener(
      "input",() => {

        query = search.value;
        page = 1;

        draw();
      }
    );

    groupSelect.addEventListener(
      "change",() => {

        group = groupSelect.value;
        page = 1;

        draw();
      }
    );

    languageSelect.addEventListener(
      "change",() => {

        language = languageSelect.value;
        page = 1;

        draw();
      }
    );

    sortSelect.addEventListener(
      "change",() => {

        sort = sortSelect.value;
        page = 1;

        draw();
      }
    );

    draw();
  }

  function escapeRegExp(text) {

    return text.replace(
      /[.*+?^$(){}|[\]\\]/g,
      "\\$&"
    );
  }

  function bookMatches(text,book) {

    const searchBook = book === "Psalms"

      ? "Psalms?"

      : escapeRegExp(book);

    return new RegExp(

      "(^|[^A-Za-z0-9])" +

      searchBook +

      "(?=$|[^A-Za-z])",

      "i"

    ).test(text);
  }

  function renderScripture() {

    output.append(

      el(
        "h3",
        "Scripture and Manuscript Connections"
      ),

      el(
        "p",
        "Select any of the 66 biblical books to discover explicitly indexed manuscript records and textual variant studies."
      )
    );

    const select = el("select");

    select.setAttribute(
      "aria-label",
      "Select biblical book"
    );

    books.forEach(book => {

      select.appendChild(
        option(book,book)
      );
    });

    select.value = selectedBook;

    output.appendChild(select);

    const results = el(
      "div","","msPanel"
    );

    output.appendChild(results);

    function draw() {

      selectedBook = select.value;

      results.replaceChildren(

        el("h2",selectedBook),

        link(

          "Open biblical text in STEP Bible",

          "https://www.stepbible.org/?q=" +

          encodeURIComponent(
            "reference=" + selectedBook + " 1"
          )
        )
      );

      const associated = manuscripts.filter(m =>

        bookMatches(
          m.contents,selectedBook
        )
      );

      results.appendChild(

        el(
          "h3",
          "Explicitly indexed witnesses"
        )
      );

      results.appendChild(

        el(

          "p",

          associated.length +
            " catalogue matches",

          "msMuted"
        )
      );

      const grid = el(
        "div","","msGrid"
      );

      associated.forEach(m => {

        grid.appendChild(
          manuscriptCard(m)
        );
      });

      results.appendChild(grid);

      if(!associated.length) {

        results.appendChild(

          el(

            "p",

            "No records contain an explicit index entry for this book in the local catalogue. Further witnesses may be found in institutional catalogues.",

            "msWarning"
          )
        );
      }

      const related = variants.filter(v =>

        bookMatches(
          v.reference,selectedBook
        )
      );

      results.appendChild(

        el("h3","Textual variant studies")
      );

      related.forEach(v => {

        const card = el(
          "article","","msCard"
        );

        card.append(

          el("h4",v.reference),

          el("p",v.title),

          el("p",v.assessment),

          btn("Open variant study",() => {

            activeVariant = variants.indexOf(v);

            view = "variants";

            render();
          })
        );

        results.appendChild(card);
      });

      if(!related.length) {

        results.appendChild(

          el(
            "p",
            "No curated variant case studies are indexed for this book.",
            "msMuted"
          )
        );
      }

      results.append(

        el("h3","Search wider manuscript collections"),

        el(
          "p",
          "Major codices and manuscripts with broadly described contents may not appear in the explicit book matches. Search the full institutional catalogues for additional evidence."
        )
      );

      resourceLinks(

        results,

        books.indexOf(selectedBook) < 39

          ? ["dss","imj","vaticanus","sinaiticus"]

          : ["intf","csntm","sinaiticus"]
      );

      results.appendChild(

        el(

          "p",

          "Book-level associations do not establish that a manuscript preserves every chapter or verse of that book. Confirm exact coverage before citing a passage.",

          "msWarning"
        )
      );
    }

    select.addEventListener(
      "change",draw
    );

    draw();
  }

  function renderCompare() {

    output.append(

      el("h3","Compare Manuscripts"),

      el(
        "p",
        "Select up to three witnesses to compare their dates, physical materials, textual contents and research significance."
      )
    );

    const controls = el(
      "div","","msControls"
    );

    for(let i=0;i<3;i++) {

      const select = el("select");

      select.setAttribute(
        "aria-label",
        "Comparison manuscript " + (i+1)
      );

      select.appendChild(
        option("","Choose manuscript")
      );

      manuscripts.forEach(m => {

        select.appendChild(

          option(

            m.id,

            m.identifier + " — " + m.name
          )
        );
      });

      select.value = comparison[i] || "";

      select.addEventListener(
        "change",() => {

          const values = [

            ...controls.querySelectorAll("select")

          ].map(node => node.value)
            .filter(Boolean);

          comparison = [...new Set(values)];

          render();
        }
      );

      controls.appendChild(select);
    }

    output.appendChild(controls);

    const records = comparison.map(id =>

      manuscripts.find(m => m.id === id)

    ).filter(Boolean);

    if(!records.length) {

      output.appendChild(

        el(
          "p",
          "Choose manuscripts above to begin your comparison."
        )
      );

      return;
    }

    const container = el(
      "div","","msTable"
    );

    const table = el("table");

    const header = el("thead");

    const titleRow = el("tr");

    titleRow.appendChild(
      el("th","Research field")
    );

    records.forEach(m => {

      titleRow.appendChild(
        el("th",m.name)
      );
    });

    header.appendChild(titleRow);

    table.appendChild(header);

    const body = el("tbody");

    const fields = [

      ["Identifier","identifier"],

      ["Date","date"],

      ["Classification","group"],

      ["Language","language"],

      ["Material","material"],

      ["Contents","contents"],

      ["Repository","repository"],

      ["Significance","significance"],

      ["Limitations","limitation"]

    ];

    fields.forEach(([label,key]) => {

      const tr = el("tr");

      tr.appendChild(
        el("th",label)
      );

      records.forEach(m => {

        tr.appendChild(
          el("td",m[key])
        );
      });

      body.appendChild(tr);
    });

    const sourcesRow = el("tr");

    sourcesRow.appendChild(
      el("th","Research access")
    );

    records.forEach(m => {

      const td = el("td");

      resourceLinks(td,m.archives);

      sourcesRow.appendChild(td);
    });

    body.appendChild(sourcesRow);

    table.appendChild(body);

    container.appendChild(table);

    output.appendChild(container);

    output.appendChild(

      el(
        "p",
        "This compares catalogue evidence, not aligned manuscript transcriptions. Use the linked archives and critical apparatus for word-level comparison.",
        "msWarning"
      )
    );

    row(output,[

      btn("Clear comparison",() => {

        comparison = [];

        render();
      }),

      btn("Download comparison",() => {

        download(

          records.map(report).join(
            "\n\n================\n\n"
          ),

          "DesertBible-manuscript-comparison.txt"
        );
      })

    ]);
  }

  let activeVariant = 0;

  function variantReport(v) {

    return [

      "DESERTBIBLE — TEXTUAL VARIANT STUDY",

      v.reference + " | " + v.title,

      "",

      "READING A",

      v.readingA,

      "",

      "READING B",

      v.readingB,

      "",

      "EVIDENCE",

      v.evidence,

      "",

      "ASSESSMENT",

      v.assessment,

      "",

      "FURTHER RESEARCH",

      ...v.sources.map(key =>
        archives[key].join(" — ")
      ),

      "",

      "Selected educational case study; not an exhaustive critical apparatus."

    ].join("\n");
  }

  function renderVariants() {

    output.append(

      el("h3","Textual Variant Investigation"),

      el(
        "p",
        "Examine documented differences among biblical textual traditions and investigate the evidence behind competing readings."
      )
    );

    const select = el("select");

    select.setAttribute(
      "aria-label",
      "Select textual variant"
    );

    variants.forEach((v,index) => {

      select.appendChild(

        option(

          String(index),

          v.reference + " — " + v.title
        )
      );
    });

    select.value = String(activeVariant);

    output.appendChild(select);

    const result = el(
      "div","","msPanel"
    );

    output.appendChild(result);

    function draw() {

      activeVariant = Number(
        select.value
      );

      const v = variants[activeVariant];

      result.replaceChildren(

        el("h2",v.reference),

        el("h3",v.title),

        link(

          "Open reference in STEP Bible",

          "https://www.stepbible.org/?q=" +

          encodeURIComponent(

            "reference=" + v.reference
          )
        )
      );

      const columns = el(
        "div","","msGrid"
      );

      [
        ["Reading / tradition A",v.readingA],

        ["Reading / tradition B",v.readingB]

      ].forEach(([title,text]) => {

        const card = el(
          "article","","msCard"
        );

        card.append(
          el("h4",title),
          el("p",text)
        );

        columns.appendChild(card);
      });

      columns.style.marginTop = "18px";

      result.append(

        columns,

        el("h3","Manuscript evidence"),

        el("p",v.evidence,"msEvidence"),

        el("h3","Textual assessment"),

        el("p",v.assessment),

        el("h3","Research resources")
      );

      resourceLinks(result,v.sources);

      result.appendChild(

        el(

          "p",

          "The displayed readings are selected summaries, not complete diplomatic transcriptions. Witness lists are illustrative rather than exhaustive.",

          "msWarning"
        )
      );

      row(result,[

        btn("Copy study",() => {

          copy(variantReport(v));
        }),

        btn("Download study",() => {

          download(

            variantReport(v),

            "DesertBible-textual-variant-" +

            (activeVariant+1) + ".txt"
          );
        }),

        btn("Add to notebook",() => {

          notes +=

            (notes ? "\n\n" : "") +

            variantReport(v);

          save();

          view = "notes";

          render();
        })

      ]);
    }

    select.addEventListener(
      "change",draw
    );

    draw();
  }

  function renderTimeline() {

    output.append(

      el("h3","History of Biblical Transmission"),

      el(
        "p",
        "Explore important stages in the preservation, copying, translation and scholarly investigation of Scripture."
      )
    );

    const timeline = el(
      "div","","msTimeline"
    );

    historicalPeriods.forEach(event => {

      const card = el(
        "article","","msEvent"
      );

      card.append(

        el("span",event[0],"msTag"),

        el("h3",event[1]),

        el("p",event[2])
      );

      timeline.appendChild(card);
    });

    output.appendChild(timeline);

    output.appendChild(

      el("h3","Catalogue chronology")
    );

    const sorted = [...manuscripts].sort(

      (a,b) => a.year-b.year
    );

    sorted.forEach(m => {

      const item = el(
        "div","","msEntry"
      );

      item.append(

        el("span",m.date,"msTag"),

        el("h4",m.name),

        el("div",m.identifier,"msMuted"),

        btn(

          "Investigate witness",

          () => openRecord(m.id)
        )
      );

      output.appendChild(item);
    });

    output.appendChild(

      el(

        "p",

        "Approximate chronological sorting uses representative years for broad date ranges. It must not be interpreted as an exact ordering of manuscript production.",

        "msWarning"
      )
    );
  }

  function renderMethod() {

    output.append(

      el("h3","Textual Criticism Research Method"),

      el(

        "p",

        "Textual criticism investigates how texts were transmitted and seeks to reconstruct earlier recoverable readings by evaluating surviving witnesses."
      )
    );

    const stages = [

      [
        "Identify the research passage",

        "Record the exact book, chapter and verse. Numbering differences between Hebrew, Greek and modern editions must be considered."
      ],

      [
        "Identify the physical witness",

        "Record the manuscript identifier, shelfmark, repository, estimated date, language and writing material."
      ],

      [
        "Verify surviving coverage",

        "Determine whether the relevant manuscript actually preserves the passage. A missing or damaged leaf is not evidence that its original text omitted a passage."
      ],

      [
        "Inspect the original image",

        "Examine the photograph or facsimile. Distinguish visible letters, damaged text, additions, erased writing and uncertain reconstruction."
      ],

      [
        "Consult a transcription",

        "Identify the transcription method and distinguish the first hand from later corrections."
      ],

      [
        "Consult the critical apparatus",

        "Compare the readings and witness assignments provided by specialist editions. Apparatuses differ in their selection and presentation of evidence."
      ],

      [
        "Evaluate external evidence",

        "Compare witness dates, geographical context where established, textual relationships and the distribution of competing readings."
      ],

      [
        "Evaluate internal evidence",

        "Examine grammar, authorial language, literary context and plausible directions of scribal change."
      ],

      [
        "Assess ancient translations",

        "Distinguish the wording of a translation from a hypothetical reconstruction of its underlying Hebrew or Greek source."
      ],

      [
        "State a reasoned conclusion",

        "Identify the preferred reading where justified, acknowledge alternatives and state the degree of uncertainty."
      ],

      [
        "Document the evidence",

        "Provide manuscript identifiers, exact textual locations, edition details, page or folio numbers and relevant scholarly publications."
      ]

    ];

    stages.forEach((stage,index) => {

      const block = el(
        "article","","msEntry"
      );

      block.append(

        el(
          "span",
          String(index+1).padStart(2,"0"),
          "msTag"
        ),

        el("h4",stage[0]),

        el("p",stage[1])
      );

      output.appendChild(block);
    });

    const panel = el(
      "section","","msPanel"
    );

    panel.append(

      el("h3","Common research errors"),

      el(
        "p",
        "• Assuming the oldest surviving manuscript must always preserve the earliest reading."
      ),

      el(
        "p",
        "• Counting manuscripts without considering their textual relationships."
      ),

      el(
        "p",
        "• Treating fragmentary manuscripts as complete biblical copies."
      ),

      el(
        "p",
        "• Confusing manuscript copying dates with the composition dates of biblical writings."
      ),

      el(
        "p",
        "• Treating every variant as deliberate corruption."
      ),

      el(
        "p",
        "• Treating editorial reconstruction as directly visible manuscript evidence."
      ),

      el(
        "p",
        "• Choosing a reading solely because it supports a preferred theological interpretation."
      )
    );

    output.appendChild(panel);

    const editions = el(
      "section","","msPanel"
    );

    editions.append(

      el("h3","Major critical editions"),

      el(
        "p",
        "Biblia Hebraica Stuttgartensia (BHS): Hebrew Bible edition based on the Leningrad Codex with a critical apparatus."
      ),

      el(
        "p",
        "Biblia Hebraica Quinta (BHQ): a developing scholarly Hebrew Bible edition with detailed textual commentary and apparatus."
      ),

      el(
        "p",
        "Göttingen Septuagint: specialist critical editions of individual Greek Old Testament books."
      ),

      el(
        "p",
        "Rahlfs-Hanhart Septuaginta: a widely used compact critical edition of the Greek Old Testament."
      ),

      el(
        "p",
        "Nestle-Aland Novum Testamentum Graece: a scholarly Greek New Testament edition with textual apparatus."
      ),

      el(
        "p",
        "United Bible Societies Greek New Testament: a critical edition designed particularly with translation needs in mind."
      ),

      el(
        "p",
        "Editio Critica Maior (ECM): extensive critical editions documenting New Testament textual transmission."
      )
    );

    resourceLinks(

      editions,

      ["intf","sbl","ixtheo","worldcat"]
    );

    output.appendChild(editions);
  }

  function renderGlossary() {

    output.append(

      el("h3","Manuscript Research Glossary"),

      el(
        "p",
        "Search technical terminology used in palaeography, codicology and biblical textual criticism."
      )
    );

    const input = el("input");

    input.placeholder =
      "Search papyrus, variant, codex...";

    input.setAttribute(
      "aria-label",
      "Search manuscript terminology"
    );

    output.appendChild(input);

    const results = el("div");

    output.appendChild(results);

    function draw() {

      results.replaceChildren();

      const term =
        input.value.trim().toLowerCase();

      glossary.filter(entry =>

        entry.join(" ")
          .toLowerCase()
          .includes(term)

      ).forEach(entry => {

        const block = el(
          "div","","msEntry"
        );

        block.append(

          el("h4",entry[0]),

          el("p",entry[1])
        );

        results.appendChild(block);
      });

      if(!results.childElementCount) {

        results.appendChild(

          el(
            "p",
            "No matching glossary entries."
          )
        );
      }
    }

    input.addEventListener(
      "input",draw
    );

    draw();
  }

  function renderArchives() {

    output.append(

      el("h3","Digital Manuscript Archives"),

      el(
        "p",
        "Access manuscript photographs, institutional catalogues, scholarly transcriptions and related academic research."
      )
    );

    const input = el("input");

    input.placeholder =
      "Search Dead Sea Scrolls, Vatican, papyri...";

    input.setAttribute(
      "aria-label",
      "Search manuscript archives"
    );

    output.appendChild(input);

    const grid = el(
      "div","","msGrid"
    );

    grid.style.marginTop = "16px";

    output.appendChild(grid);

    function draw() {

      grid.replaceChildren();

      const term =
        input.value.trim().toLowerCase();

      Object.values(archives).filter(source =>

        source.join(" ")
          .toLowerCase()
          .includes(term)

      ).forEach(source => {

        const card = el(
          "article","","msCard"
        );

        card.append(

          el("div","▤","msSymbol"),

          el("h3",source[0]),

          el("p",source[1]),

          link(
            "Open digital resource",
            source[2]
          )
        );

        grid.appendChild(card);
      });

      if(!grid.childElementCount) {

        grid.appendChild(

          el("p","No matching resources.")
        );
      }
    }

    input.addEventListener(
      "input",draw
    );

    draw();

    output.appendChild(

      el(

        "p",

        "Photographs remain hosted by their respective institutions. Public viewing does not automatically authorize republication. Some resources require registration, library access or permission.",

        "msWarning"
      )
    );
  }

  function renderLibrary() {

    output.append(

      el("h3","Academic Manuscript Bibliography"),

      el(
        "p",
        "Research publications addressing biblical textual criticism, manuscript history and ancient translation traditions."
      )
    );

    bibliography.forEach(entry => {

      const card = el(
        "article","","msEntry"
      );

      card.append(

        el("h3",entry[1]),

        el("strong",entry[0]),

        el("p",entry[2]),

        link(

          "Find publication in WorldCat",

          "https://search.worldcat.org/search?q=" +

          encodeURIComponent(

            entry[0] + " " + entry[1]
          )
        )
      );

      output.appendChild(card);
    });

    output.appendChild(

      el(

        "p",

        "These links locate bibliographic records rather than guaranteeing free access to copyrighted publications.",

        "msMuted"
      )
    );
  }

  function renderSaved() {

    output.appendChild(

      el("h3","Saved Manuscripts")
    );

    const records = manuscripts.filter(m =>

      bookmarks.includes(m.id)
    );

    if(!records.length) {

      output.appendChild(

        el(
          "p",
          "Bookmark manuscripts in the catalogue to build your personal research collection."
        )
      );

      return;
    }

    const grid = el(
      "div","","msGrid"
    );

    records.forEach(m => {

      grid.appendChild(
        manuscriptCard(m)
      );
    });

    output.appendChild(grid);

    row(output,[

      btn("Export saved manuscripts",() => {

        download(

          records.map(report).join(
            "\n\n================\n\n"
          ),

          "DesertBible-saved-manuscripts.txt"
        );
      })

    ]);
  }

  function renderNotes() {

    output.append(

      el("h3","Manuscript Research Notebook"),

      el(

        "p",

        "Record manuscript observations, variant readings, folio references, source citations and research conclusions."
      )
    );

    const area = el("textarea");

    area.value = notes;

    area.placeholder =
      "Enter manuscript research notes...";

    area.setAttribute(
      "aria-label",
      "Manuscript research notebook"
    );

    const status = el(
      "p","","msMuted"
    );

    area.addEventListener(
      "input",() => {

        notes = area.value;

        status.textContent =
          save()

            ? "Changes saved locally."

            : "Storage unavailable. Export your notes.";
      }
    );

    output.appendChild(area);

    row(output,[

      btn("Save notebook",() => {

        status.textContent =
          save()

            ? "Notebook saved."

            : "Unable to save locally.";
      }),

      btn("Copy notebook",() => {

        copy(notes);
      }),

      btn("Download notebook",() => {

        download(

          notes,

          "DesertBible-manuscript-notebook.txt"
        );
      })

    ]);

    output.append(

      status,

      el(

        "p",

        "Notes and bookmarks are stored on this browser and device. Download them for permanent backup.",

        "msMuted"
      )
    );
  }

  function render() {

    output.replaceChildren();

    root.querySelectorAll(
      "[data-ms-tab]"
    ).forEach(node => {

      const active =
        node.dataset.msTab === view;

      node.classList.toggle(
        "msActive",active
      );

      node.setAttribute(
        "aria-pressed",
        String(active)
      );
    });

    if(selected) {

      const record = manuscripts.find(

        m => m.id === selected
      );

      if(record) {

        renderDetail(record);

        return;
      }
    }

    const views = {

      catalogue:renderCatalogue,

      scripture:renderScripture,

      compare:renderCompare,

      variants:renderVariants,

      timeline:renderTimeline,

      method:renderMethod,

      glossary:renderGlossary,

      archives:renderArchives,

      library:renderLibrary,

      saved:renderSaved,

      notes:renderNotes
    };

    if(views[view]) {

      views[view]();
    }
  }

  $("msCount").textContent =
    manuscripts.length;

  $("msGroups").textContent =
    groups.length;

  $("msVariants").textContent =
    variants.length;

  $("msArchives").textContent =
    Object.keys(archives).length;

  root.querySelectorAll(
    "[data-ms-tab]"
  ).forEach(node => {

    node.addEventListener("click",() => {

      selected = null;

      view = node.dataset.msTab;

      render();
    });
  });

  $("msClose").addEventListener(
    "click",() => {

      workspace.remove();
    }
  );

  render();

  workspace.scrollIntoView({

    behavior:"smooth",

    block:"start"
  });

}

async function openPlacesGeography(workspace) {
  "use strict";

  const repository =
    "https://github.com/openbibleinfo/Bible-Geocoding-Data";

  const raw =
    "https://raw.githubusercontent.com/openbibleinfo/Bible-Geocoding-Data/main/";

  const resources = [
    [
      "OpenBible Biblical Geography",
      "Biblical places, competing identifications, references and source documentation.",
      "https://www.openbible.info/geo/"
    ],
    [
      "Pleiades",
      "Research gazetteer of ancient geographical locations.",
      "https://pleiades.stoa.org/"
    ],
    [
      "Digital Atlas of the Roman Empire",
      "Geographical research into the ancient Roman world.",
      "https://imperium.ahlfeldt.se/"
    ],
    [
      "Ancient World Mapping Center",
      "Historical cartography and ancient geographical research.",
      "https://awmc.unc.edu/"
    ],
    [
      "ORACC",
      "Ancient Mesopotamian texts and historical documentation.",
      "https://oracc.museum.upenn.edu/"
    ],
    [
      "British Museum",
      "Archaeological objects and ancient Near Eastern collections.",
      "https://www.britishmuseum.org/collection"
    ],
    [
      "UNESCO World Heritage",
      "Documentation of archaeological and historical sites.",
      "https://whc.unesco.org/en/list/"
    ],
    [
      "Israel Antiquities Authority",
      "Archaeological research and heritage documentation.",
      "https://www.antiquities.org.il/"
    ],
    [
      "Bible Mapper",
      "Historical biblical cartography.",
      "https://biblemapper.com/"
    ],
    [
      "STEP Bible",
      "Biblical passages and original-language research.",
      "https://www.stepbible.org/"
    ],
    [
      "OpenStreetMap",
      "Modern geographical mapping.",
      "https://www.openstreetmap.org/"
    ],
    [
      "OpenTopoMap",
      "Modern topographic mapping.",
      "https://opentopomap.org/"
    ]
  ];

  const books = [
    "Genesis","Exodus","Leviticus","Numbers",
    "Deuteronomy","Joshua","Judges","Ruth",
    "1 Samuel","2 Samuel","1 Kings","2 Kings",
    "1 Chronicles","2 Chronicles","Ezra",
    "Nehemiah","Esther","Job","Psalms",
    "Proverbs","Ecclesiastes","Song of Solomon",
    "Isaiah","Jeremiah","Lamentations","Ezekiel",
    "Daniel","Hosea","Joel","Amos","Obadiah",
    "Jonah","Micah","Nahum","Habakkuk",
    "Zephaniah","Haggai","Zechariah","Malachi",
    "Matthew","Mark","Luke","John","Acts",
    "Romans","1 Corinthians","2 Corinthians",
    "Galatians","Ephesians","Philippians",
    "Colossians","1 Thessalonians","2 Thessalonians",
    "1 Timothy","2 Timothy","Titus","Philemon",
    "Hebrews","James","1 Peter","2 Peter",
    "1 John","2 John","3 John","Jude","Revelation"
  ];

  /*
    Editorial research profiles.
    Coordinates identify modern locations or
    approximate representative points.

    They do not establish exact ancient boundaries.
  */

  const profiles = [

    [
      "Jerusalem",
      "Southern Levant",
      "Ancient city",
      31.778,35.235,
      "Established",
      "Jerusalem",
      "2 Samuel 5:6–10; 1 Kings 6; Micah 1:1; Luke 19:28–44",
      "Political and religious center of Judah. Associated with the Davidic monarchy, First and Second Temple periods, and major events in the New Testament.",
      "The precise locations and historical extent of some ancient structures remain debated."
    ],

    [
      "Samaria",
      "Southern Levant",
      "Ancient city",
      32.276,35.190,
      "Established",
      "Sebastia archaeological site",
      "1 Kings 16:24; 2 Kings 17; Micah 1:1–7",
      "Founded as a royal capital by Omri according to Kings. The site contains remains associated with Israelite and later periods.",
      "The ancient city must be distinguished from the wider region also called Samaria."
    ],

    [
      "Bethlehem",
      "Southern Levant",
      "Ancient city",
      31.704,35.207,
      "Established",
      "Bethlehem",
      "Ruth 1:1–2; 1 Samuel 16; Micah 5:2; Matthew 2",
      "Associated with Ruth, David and the birth narratives of Jesus.",
      "Identification of the city does not independently establish the precise location of every event described."
    ],

    [
      "Jericho",
      "Jordan Valley",
      "Archaeological site",
      31.871,35.444,
      "Established",
      "Tell es-Sultan",
      "Joshua 2–6; Luke 19:1–10",
      "An ancient settlement near the Jordan Valley with a long archaeological history.",
      "The chronology and archaeological interpretation of the destruction described in Joshua remain disputed. New Testament Jericho also occupied areas beyond the ancient tell."
    ],

    [
      "Lachish",
      "Shephelah",
      "Archaeological site",
      31.565,34.848,
      "Established",
      "Tel Lachish",
      "Joshua 10; 2 Kings 18:14; Micah 1:13",
      "A fortified Judean city documented through excavation and Assyrian reliefs depicting Sennacherib's conquest in 701 BCE.",
      "Archaeological evidence for the Assyrian campaign must be distinguished from earlier destruction levels."
    ],

    [
      "Megiddo",
      "Jezreel Valley",
      "Archaeological site",
      32.584,35.184,
      "Established",
      "Tel Megiddo",
      "Joshua 12:21; 1 Kings 9:15; 2 Kings 23:29",
      "A strategic settlement controlling important routes through the region.",
      "The dating and attribution of particular monumental structures remain subjects of scholarly discussion."
    ],

    [
      "Hazor",
      "Northern Levant",
      "Archaeological site",
      33.017,35.570,
      "Established",
      "Tel Hazor",
      "Joshua 11; Judges 4; 1 Kings 9:15",
      "A major Bronze Age urban center and later Iron Age settlement.",
      "The historical attribution of destruction layers should not be assumed without examining their chronology."
    ],

    [
      "Dan",
      "Northern Levant",
      "Archaeological site",
      33.249,35.652,
      "Established",
      "Tel Dan",
      "Judges 18; 1 Kings 12:29; 2 Kings 10:29",
      "An important northern settlement associated with Israelite worship and the discovery of the Tel Dan inscription.",
      "The inscription is fragmentary and must be interpreted independently from later historical reconstructions."
    ],

    [
      "Beersheba",
      "Negev",
      "Archaeological site",
      31.245,34.840,
      "Established",
      "Tel Be'er Sheva",
      "Genesis 21:31; Genesis 26:23; Amos 5:5",
      "Associated with patriarchal narratives and the southern extent of Israelite settlement.",
      "The excavated Iron Age town and locations associated with earlier narratives are not necessarily identical."
    ],

    [
      "Hebron",
      "Southern Levant",
      "Ancient city",
      31.535,35.095,
      "Established",
      "Hebron",
      "Genesis 23; Joshua 14:13; 2 Samuel 2:1–4",
      "Associated with patriarchal traditions and David's early reign.",
      "Traditional associations with specific burial locations do not constitute independent verification of individual burials."
    ],

    [
      "Shechem",
      "Central Highlands",
      "Archaeological site",
      32.213,35.282,
      "Established",
      "Tell Balata",
      "Genesis 12:6; Joshua 24; 1 Kings 12",
      "An important settlement situated between Mount Gerizim and Mount Ebal.",
      "The identification of the settlement does not establish every event associated with it."
    ],

    [
      "Shiloh",
      "Central Highlands",
      "Archaeological site",
      32.055,35.290,
      "Established",
      "Khirbet Seilun",
      "Joshua 18:1; 1 Samuel 1–4; Jeremiah 7:12",
      "Associated with early Israelite worship and the sanctuary traditions of Samuel.",
      "The exact location and physical arrangement of the biblical sanctuary remain uncertain."
    ],

    [
      "Bethel",
      "Central Highlands",
      "Ancient city",
      31.928,35.238,
      "Probable",
      "Beitin",
      "Genesis 28:19; Genesis 35; 1 Kings 12:29",
      "Associated with patriarchal narratives and northern Israelite religious activity.",
      "Beitin is the conventional identification, although alternatives have been proposed."
    ],

    [
      "Gezer",
      "Shephelah",
      "Archaeological site",
      31.859,34.920,
      "Established",
      "Tel Gezer",
      "Joshua 10:33; 1 Kings 9:15–17",
      "An important fortified settlement near routes connecting the coastal plain and inland highlands.",
      "The attribution of individual construction phases to named biblical rulers requires archaeological and chronological analysis."
    ],

    [
      "Moresheth-Gath",
      "Shephelah",
      "Ancient settlement",
      null,null,
      "Disputed",
      "Several proposed locations",
      "Micah 1:1,14; Jeremiah 26:18",
      "The hometown associated with the prophet Micah, situated within the geographical setting of Judah's western foothills.",
      "Its precise archaeological identification is uncertain. No definitive point is assigned in this editorial profile."
    ],

    [
      "Gath",
      "Shephelah",
      "Archaeological site",
      31.700,34.847,
      "Established",
      "Tell es-Safi",
      "1 Samuel 17:4; 2 Kings 12:17; Micah 1:10",
      "One of the principal Philistine cities, associated with major Iron Age settlement remains.",
      "Biblical references and excavated evidence must be compared according to their respective historical periods."
    ],

    [
      "Ashkelon",
      "Mediterranean Coast",
      "Ancient city",
      31.665,34.548,
      "Established",
      "Tel Ashkelon",
      "Judges 14:19; Jeremiah 47; Zephaniah 2:4",
      "A major coastal city associated with Philistine history and Mediterranean commerce.",
      "The city underwent numerous changes in population, political control and settlement extent."
    ],

    [
      "Ashdod",
      "Mediterranean Coast",
      "Archaeological site",
      31.752,34.656,
      "Established",
      "Tel Ashdod",
      "Joshua 11:22; 1 Samuel 5; Isaiah 20",
      "A principal Philistine settlement documented in biblical and Assyrian sources.",
      "The ancient inland settlement should be distinguished from the modern coastal city."
    ],

    [
      "Tyre",
      "Phoenician Coast",
      "Ancient city",
      33.271,35.194,
      "Established",
      "Sur",
      "1 Kings 5; Ezekiel 26–28; Acts 21:3–6",
      "A major Phoenician maritime and commercial center.",
      "The ancient island and mainland settlements must be distinguished. Alexander's causeway altered the coastline."
    ],

    [
      "Sidon",
      "Phoenician Coast",
      "Ancient city",
      33.563,35.369,
      "Established",
      "Saida",
      "Genesis 10:15; 1 Kings 16:31; Mark 7:31",
      "An influential Phoenician coastal center associated with maritime trade.",
      "Continuous occupation complicates reconstruction of earlier urban phases."
    ],

    [
      "Damascus",
      "Syria",
      "Ancient city",
      33.511,36.306,
      "Established",
      "Damascus",
      "Genesis 14:15; 2 Kings 5; Acts 9",
      "A major inland city associated with Aramean kingdoms and Paul's conversion narrative.",
      "Modern city coordinates represent the historical urban area rather than every ancient structure."
    ],

    [
      "Nineveh",
      "Mesopotamia",
      "Archaeological site",
      36.360,43.153,
      "Established",
      "Ancient Nineveh, Mosul",
      "Genesis 10:11; Jonah 3; Nahum 1:1",
      "A major Neo-Assyrian royal capital associated especially with Sennacherib and Ashurbanipal.",
      "The ancient city's size, population and chronology should be evaluated separately from literary descriptions."
    ],

    [
      "Babylon",
      "Mesopotamia",
      "Archaeological site",
      32.543,44.421,
      "Established",
      "Babylon archaeological site",
      "2 Kings 25; Jeremiah 29; Daniel 1",
      "A major Mesopotamian city and capital associated with Nebuchadnezzar II and the Babylonian exile.",
      "Historical Babylon must be distinguished from symbolic uses of Babylon in later biblical literature."
    ],

    [
      "Ur",
      "Mesopotamia",
      "Archaeological site",
      30.963,46.103,
      "Disputed",
      "Tell el-Muqayyar",
      "Genesis 11:28–31; Nehemiah 9:7",
      "The southern Mesopotamian city of Ur is securely identified archaeologically and is a conventional identification of biblical Ur of the Chaldeans.",
      "The identification of the patriarchal homeland with this particular Ur is debated."
    ],

    [
      "Haran",
      "Upper Mesopotamia",
      "Ancient city",
      36.865,39.031,
      "Established",
      "Harran",
      "Genesis 11:31; Genesis 12:4; Genesis 29:4",
      "A historically important settlement on routes through northern Mesopotamia.",
      "The existence of the ancient city is distinct from verification of the individual patriarchal journeys."
    ],

    [
      "Susa",
      "Persia",
      "Archaeological site",
      32.190,48.257,
      "Established",
      "Shush",
      "Nehemiah 1:1; Esther 1:2; Daniel 8:2",
      "A major Elamite and Achaemenid administrative and royal center.",
      "The identification of royal buildings does not independently demonstrate the historicity of every narrative set there."
    ],

    [
      "Memphis",
      "Egypt",
      "Archaeological site",
      29.849,31.254,
      "Established",
      "Mit Rahina",
      "Isaiah 19:13; Jeremiah 44:1; Ezekiel 30:13",
      "A major ancient Egyptian administrative and religious center.",
      "Its archaeological remains represent multiple periods of Egyptian history."
    ],

    [
      "Alexandria",
      "Egypt",
      "Ancient city",
      31.200,29.918,
      "Established",
      "Alexandria",
      "Acts 6:9; Acts 18:24; Acts 27:6",
      "A major Hellenistic and Roman intellectual, commercial and Jewish cultural center.",
      "Many ancient remains are buried beneath the modern city or lie underwater."
    ],

    [
      "Nazareth",
      "Galilee",
      "Ancient settlement",
      32.702,35.297,
      "Established",
      "Nazareth",
      "Matthew 2:23; Luke 4:16; John 1:46",
      "Associated with Jesus' upbringing and early ministry.",
      "The extent and population of the early Roman settlement cannot be inferred directly from the modern city."
    ],

    [
      "Capernaum",
      "Galilee",
      "Archaeological site",
      32.881,35.575,
      "Established",
      "Kefar Nahum",
      "Matthew 4:13; Mark 1:21; John 6:59",
      "A lakeside settlement prominent in the Gospel accounts of Jesus' ministry.",
      "The visible monumental synagogue belongs to a later period than Jesus' ministry."
    ],

    [
      "Cana",
      "Galilee",
      "Ancient settlement",
      null,null,
      "Disputed",
      "Khirbet Qana and Kafr Kanna are among proposed sites",
      "John 2:1–11; John 4:46; John 21:2",
      "Associated with the wedding narrative and other events in John's Gospel.",
      "Several proposed identifications exist. No single location should be presented as conclusively established."
    ],

    [
      "Magdala",
      "Galilee",
      "Archaeological site",
      32.825,35.517,
      "Probable",
      "Migdal archaeological area",
      "Luke 8:2; Matthew 27:56",
      "An ancient settlement associated conventionally with Mary Magdalene's geographical designation.",
      "The relationship between ancient place names and individual literary references requires careful distinction."
    ],

    [
      "Caesarea Maritima",
      "Mediterranean Coast",
      "Archaeological site",
      32.500,34.890,
      "Established",
      "Caesarea",
      "Acts 10; Acts 23–26",
      "A major Roman administrative center developed under Herod the Great. The Pilate inscription was discovered here.",
      "The geographical identification does not independently verify each event in Acts."
    ],

    [
      "Caesarea Philippi",
      "Northern Levant",
      "Archaeological site",
      33.248,35.694,
      "Established",
      "Banias",
      "Matthew 16:13; Mark 8:27",
      "A settlement near the headwaters of the Jordan associated with the sanctuary of Pan and Herodian administration.",
      "The Gospel accounts identify the surrounding district, not necessarily a precise archaeological spot."
    ],

    [
      "Bethany",
      "Southern Levant",
      "Ancient settlement",
      31.771,35.263,
      "Probable",
      "Al-Eizariya",
      "John 11; John 12:1; Mark 14:3",
      "Associated with Lazarus, Martha and Mary near Jerusalem.",
      "This Bethany must be distinguished from Bethany beyond the Jordan in John 1:28."
    ],

    [
      "Emmaus",
      "Southern Levant",
      "Ancient settlement",
      null,null,
      "Disputed",
      "Several proposed sites",
      "Luke 24:13–35",
      "The destination of two disciples in Luke's resurrection narrative.",
      "Emmaus Nicopolis, Abu Ghosh, El-Qubeibeh and other locations have been proposed. Manuscript distance variants complicate identification."
    ],

    [
      "Sea of Galilee",
      "Galilee",
      "Body of water",
      32.820,35.590,
      "Established",
      "Lake Kinneret",
      "Matthew 4:18; Mark 4:35–41; John 6",
      "A freshwater lake central to the geography of Jesus' Galilean ministry.",
      "Coordinates represent the lake generally; ancient shoreline positions and water levels varied."
    ],

    [
      "Dead Sea",
      "Jordan Valley",
      "Body of water",
      31.500,35.470,
      "Established",
      "Dead Sea",
      "Genesis 14:3; Numbers 34:3; Joshua 3:16",
      "A hypersaline lake forming a major feature of the southern Jordan Rift Valley.",
      "The modern shoreline differs substantially from shorelines in ancient periods."
    ],

    [
      "Jordan River",
      "Jordan Valley",
      "River",
      32.000,35.550,
      "Established",
      "Jordan River",
      "Joshua 3; 2 Kings 5; Matthew 3:13",
      "A major river forming an important geographical and narrative feature throughout Scripture.",
      "The displayed coordinate is representative and does not identify a particular crossing or baptism site."
    ],

    [
      "Mount Carmel",
      "Northern Levant",
      "Mountain range",
      32.730,35.025,
      "Established",
      "Carmel range",
      "1 Kings 18; Amos 1:2; Micah 7:14",
      "A prominent mountain range extending toward the Mediterranean coast.",
      "The traditional location of Elijah's confrontation is not independently established by the identification of the mountain range."
    ],

    [
      "Mount Sinai",
      "Egypt and Arabian region",
      "Mountain",
      null,null,
      "Disputed",
      "Multiple proposed identifications",
      "Exodus 19–34; Deuteronomy 33:2",
      "Associated with the giving of the covenant and law in the Exodus narrative.",
      "Jebel Musa is a traditional identification. Other proposals exist, and no location enjoys universally accepted archaeological confirmation."
    ],

    [
      "Mount of Olives",
      "Southern Levant",
      "Mountain ridge",
      31.779,35.245,
      "Established",
      "Mount of Olives, Jerusalem",
      "Zechariah 14:4; Matthew 24:3; Acts 1:12",
      "A ridge east of Jerusalem associated with biblical prophetic and Gospel traditions.",
      "Individual traditional sites on the ridge require independent assessment."
    ],

    [
      "Mount Gerizim",
      "Central Highlands",
      "Mountain",
      32.200,35.273,
      "Established",
      "Jabal Jarizim",
      "Deuteronomy 11:29; Joshua 8:33; John 4:20",
      "A mountain overlooking Shechem and a central sacred location in Samaritan tradition.",
      "The archaeological sanctuary and its successive historical phases require distinction."
    ],

    [
      "Mount Ebal",
      "Central Highlands",
      "Mountain",
      32.233,35.273,
      "Established",
      "Jabal Ebal",
      "Deuteronomy 11:29; Joshua 8:30–35",
      "Located north of Shechem and associated with covenant ceremonies.",
      "The interpretation of particular archaeological structures as biblical altars remains disputed."
    ],

    [
      "Antioch",
      "Syria",
      "Ancient city",
      36.202,36.160,
      "Established",
      "Antakya",
      "Acts 11:19–26; Acts 13:1–3; Galatians 2:11",
      "A major Roman city and an important center of early Christianity.",
      "Syrian Antioch must be distinguished from Pisidian Antioch."
    ],

    [
      "Tarsus",
      "Cilicia",
      "Ancient city",
      36.917,34.892,
      "Established",
      "Tarsus",
      "Acts 9:11; Acts 21:39; Acts 22:3",
      "An important city of Cilicia identified in Acts as Paul's birthplace.",
      "The ancient urban landscape is only partly recoverable beneath modern occupation."
    ],

    [
      "Ephesus",
      "Asia Minor",
      "Archaeological site",
      37.939,27.341,
      "Established",
      "Ephesus archaeological site",
      "Acts 19; 1 Corinthians 16:8; Revelation 2:1–7",
      "A major Roman provincial city associated with the Artemis cult and early Christian communities.",
      "Sedimentation and coastal changes have altered its relationship to the sea."
    ],

    [
      "Corinth",
      "Greece",
      "Archaeological site",
      37.906,22.880,
      "Established",
      "Ancient Corinth",
      "Acts 18; 1 Corinthians 1:2; 2 Corinthians 1:1",
      "An important Roman colony with strategic commercial connections.",
      "Greek Corinth and its later Roman refoundation represent distinct historical phases."
    ],

    [
      "Athens",
      "Greece",
      "Ancient city",
      37.972,23.726,
      "Established",
      "Athens",
      "Acts 17:16–34",
      "A major center of Greek philosophy, religion and intellectual culture.",
      "The exact physical setting of Paul's Areopagus address is not established solely by identifying Athens."
    ],

    [
      "Philippi",
      "Macedonia",
      "Archaeological site",
      41.013,24.286,
      "Established",
      "Philippi archaeological site",
      "Acts 16; Philippians 1:1",
      "A Roman colony situated along the Via Egnatia and associated with Paul's missionary activity.",
      "The identification of the city does not establish the exact location of every narrated event."
    ],

    [
      "Thessalonica",
      "Macedonia",
      "Ancient city",
      40.640,22.944,
      "Established",
      "Thessaloniki",
      "Acts 17:1–9; 1 Thessalonians 1:1",
      "A strategically important Macedonian city associated with early Christian communities.",
      "Modern urban development covers substantial portions of the ancient settlement."
    ],

    [
      "Berea",
      "Macedonia",
      "Ancient city",
      40.524,22.202,
      "Established",
      "Veria",
      "Acts 17:10–15",
      "A Macedonian settlement visited during Paul's missionary travels.",
      "Later religious monuments do not necessarily identify first-century activity sites."
    ],

    [
      "Rome",
      "Italy",
      "Ancient city",
      41.893,12.486,
      "Established",
      "Rome",
      "Acts 28; Romans 1:7",
      "Imperial capital and a major setting for early Christian history.",
      "Traditions concerning particular apostolic burial locations require separate historical examination."
    ],

    [
      "Patmos",
      "Aegean",
      "Island",
      37.310,26.550,
      "Established",
      "Patmos",
      "Revelation 1:9",
      "An Aegean island identified in Revelation as the location of John's visionary experience.",
      "The traditional cave associated with Revelation cannot independently establish the exact location of its composition."
    ],

    [
      "Smyrna",
      "Asia Minor",
      "Ancient city",
      38.418,27.138,
      "Established",
      "Izmir",
      "Revelation 2:8–11",
      "An important commercial city and one of the seven churches addressed in Revelation.",
      "Earlier and later settlements called Smyrna occupied different urban locations."
    ],

    [
      "Pergamum",
      "Asia Minor",
      "Archaeological site",
      39.132,27.183,
      "Established",
      "Bergama archaeological area",
      "Revelation 2:12–17",
      "A major Hellenistic and Roman political and religious center.",
      "Identifying a particular monument with the expression Satan's throne remains interpretive rather than established."
    ],

    [
      "Thyatira",
      "Asia Minor",
      "Ancient city",
      38.918,27.838,
      "Established",
      "Akhisar",
      "Acts 16:14; Revelation 2:18–29",
      "A city associated with commercial activity and early Christian communities.",
      "The surviving archaeological evidence is limited by continuous modern occupation."
    ],

    [
      "Sardis",
      "Asia Minor",
      "Archaeological site",
      38.488,28.040,
      "Established",
      "Sart archaeological area",
      "Revelation 3:1–6",
      "Former Lydian royal capital and later Roman city.",
      "Its surviving structures belong to multiple historical periods."
    ],

    [
      "Philadelphia",
      "Asia Minor",
      "Ancient city",
      38.350,28.518,
      "Established",
      "Alasehir",
      "Revelation 3:7–13",
      "An ancient city of western Asia Minor addressed in Revelation.",
      "Much of its ancient urban fabric remains beneath later occupation."
    ],

    [
      "Laodicea",
      "Asia Minor",
      "Archaeological site",
      37.835,29.109,
      "Established",
      "Laodicea on the Lycus",
      "Colossians 4:13–16; Revelation 3:14–22",
      "A prosperous Roman city in the Lycus Valley associated with early Christian communities.",
      "Popular interpretations of the lukewarm imagery in Revelation should be tested against archaeological and literary evidence."
    ],

    [
      "Colossae",
      "Asia Minor",
      "Archaeological site",
      37.786,29.259,
      "Established",
      "Colossae mound",
      "Colossians 1:2; Colossians 4:12–16",
      "An ancient settlement in the Lycus Valley associated with the Epistle to the Colossians.",
      "Detailed archaeological knowledge is comparatively limited."
    ]

  ].map((r,i) => ({

    id:"GEO-" + String(i+1).padStart(3,"0"),

    name:r[0],
    region:r[1],
    type:r[2],
    lat:r[3],
    lon:r[4],
    confidence:r[5],
    modern:r[6],
    references:r[7],
    history:r[8],
    limitation:r[9]

  }));

    // DESERTBIBLE — Unified Places & Geography database

  const database = window.DesertBibleDatabase;

  if (database) {

    profiles.forEach(place => {

      if (database.get(place.id)) return;

      database.register({

        id: place.id,
        title: place.name,
        category: "Places & geography",

        description: [
          place.history,
          `Region: ${place.region}`,
          `Classification: ${place.type}`,
          `Modern identification: ${place.modern}`,
          `Identification confidence: ${place.confidence}`,

          Number.isFinite(place.lat) &&
          Number.isFinite(place.lon)
            ? `Representative coordinates: ${place.lat}, ${place.lon}`
            : ""

        ].filter(Boolean).join("\n\n"),

        provenance: place.region,

        significance: place.history,

        limitations: [
          place.limitation,
          "Representative coordinates do not establish the exact boundaries of an ancient settlement."
        ].filter(Boolean).join("\n\n"),

        evidenceType:
          `Historical geography — ${place.confidence}`,

        passages: String(place.references || "")
          .split(";")
          .map(ref => ref.trim())
          .filter(Boolean),

        citations: []

      });

    });

  }

  // END — Unified Places & Geography database


  const journeys = [

    {
      name:"Abraham's Migration",
      period:"Patriarchal narratives",
      reference:"Genesis 11:31–12:9",
      stops:["Ur","Haran","Shechem","Bethel"],
      description:"The narrative describes movement from Ur through Haran into Canaan.",
      limitation:"The identification of biblical Ur and the exact routes and chronology remain debated."
    },

    {
      name:"Israel's Royal Capitals",
      period:"Iron Age",
      reference:"2 Samuel 5; 1 Kings 12; 1 Kings 16",
      stops:["Hebron","Jerusalem","Shechem","Samaria"],
      description:"Explore major political centers associated with the monarchy and the divided kingdoms.",
      limitation:"This sequence represents selected political centers, not a single historical journey."
    },

    {
      name:"Micah's Geographical World",
      period:"Eighth century BCE",
      reference:"Micah 1",
      stops:["Samaria","Jerusalem","Gath","Moresheth-Gath","Lachish"],
      description:"Explore the cities and regions associated with Micah's opening prophetic oracle.",
      limitation:"The literary progression of Micah 1 is not necessarily a record of the prophet's physical itinerary."
    },

    {
      name:"Babylonian Exile",
      period:"Sixth century BCE",
      reference:"2 Kings 24–25; Jeremiah 29",
      stops:["Jerusalem","Babylon"],
      description:"Study the geographical relationship between Judah and Babylonia during the deportations.",
      limitation:"Connecting lines do not reconstruct the exact deportation routes."
    },

    {
      name:"Jesus' Galilean Ministry",
      period:"First century CE",
      reference:"Matthew 4; Mark 1–6; John 2",
      stops:["Nazareth","Cana","Capernaum","Sea of Galilee"],
      description:"Explore prominent locations associated with Jesus' Galilean ministry.",
      limitation:"The sequence is thematic, not a unified chronological itinerary of the four Gospels."
    },

    {
      name:"Paul's Damascus Experience",
      period:"First century CE",
      reference:"Acts 9:1–30",
      stops:["Jerusalem","Damascus","Jerusalem","Tarsus"],
      description:"Trace selected locations in the narrative of Paul's conversion and subsequent movements.",
      limitation:"The exact location of Paul's encounter on the road is unknown."
    },

    {
      name:"Paul's Second Missionary Journey",
      period:"First century CE",
      reference:"Acts 15:36–18:22",
      stops:["Antioch","Philippi","Thessalonica","Berea","Athens","Corinth","Ephesus","Caesarea Maritima"],
      description:"Explore selected major locations associated with Paul's second missionary journey.",
      limitation:"This is an abbreviated list. Straight connecting lines do not represent established Roman roads or sea routes."
    },

    {
      name:"Seven Churches of Revelation",
      period:"First century CE",
      reference:"Revelation 2–3",
      stops:["Ephesus","Smyrna","Pergamum","Thyatira","Sardis","Philadelphia","Laodicea"],
      description:"Examine the seven cities addressed in Revelation in their literary order.",
      limitation:"The sequence reflects the order of the letters and does not prove a particular messenger's route."
    },

    {
      name:"Paul's Journey to Rome",
      period:"First century CE",
      reference:"Acts 27–28",
      stops:["Caesarea Maritima","Sidon","Rome"],
      description:"Explore selected departure, intermediate and destination locations in Paul's voyage.",
      limitation:"This abbreviated sequence does not reconstruct the voyage, shipwreck or complete maritime itinerary."
    }

  ];

  const glossary = [
    [
      "Tell",
      "An archaeological mound formed through successive phases of human settlement."
    ],
    [
      "Topography",
      "The physical configuration of a landscape, including elevation, valleys and slopes."
    ],
    [
      "Toponym",
      "A geographical place name."
    ],
    [
      "Historical geography",
      "The investigation of geographical conditions, settlement patterns and spatial relationships in past periods."
    ],
    [
      "Gazetteer",
      "An organized catalogue of geographical locations and associated information."
    ],
    [
      "Provenance",
      "The documented origin or archaeological context of an object or geographical claim."
    ],
    [
      "Georeferencing",
      "Connecting geographical information to a coordinate-based spatial system."
    ],
    [
      "Representative point",
      "A coordinate used to represent a larger geographical feature rather than its exact boundaries."
    ],
    [
      "Shephelah",
      "The foothill region between Judah's central highlands and the Mediterranean coastal plain."
    ],
    [
      "Negev",
      "A southern arid geographical region with boundaries that vary according to historical and geographical usage."
    ],
    [
      "Arabah",
      "A geographical depression associated with the Jordan Rift system."
    ],
    [
      "Levant",
      "A historical-geographical designation for the eastern Mediterranean region."
    ],
    [
      "Mesopotamia",
      "The historical region associated with the Tigris and Euphrates river systems."
    ],
    [
      "Decapolis",
      "A grouping of cities in the eastern Roman world, associated with Hellenistic and Roman urban culture."
    ],
    [
      "Asia Minor",
      "The Anatolian peninsula, corresponding broadly to much of modern Türkiye."
    ],
    [
      "Roman province of Asia",
      "A Roman administrative province occupying much of western Asia Minor, not the modern continent of Asia."
    ],
    [
      "Wadi",
      "A valley or drainage channel that may carry seasonal water."
    ],
    [
      "Stratigraphy",
      "The study of successive archaeological deposits and their relative relationships."
    ],
    [
      "Palaeogeography",
      "The reconstruction of geographical conditions in previous historical or geological periods."
    ],
    [
      "Great-circle distance",
      "The shortest approximate distance between two coordinates along Earth's spherical surface. It does not represent an actual travel route."
    ]
  ];

  const root = document.createElement("div");
if (workspace === null) return;
  root.className = "dbgeo";

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>

      .dbgeo{
        color:#f1efe7;
        font-size:15px;
        line-height:1.65;
      }

      .dbgeo *{
        box-sizing:border-box;
      }

      .dbgeo h2,
      .dbgeo h3,
      .dbgeo h4{
        color:#e0c38a;
        margin-top:0;
      }

      .dbgeo .geoHero{
        padding:30px;
        border:1px solid #806944;
        border-radius:18px;
        background:
          radial-gradient(
            ellipse at top right,
            #96754155,
            transparent 65%
          ),
          linear-gradient(
            135deg,#28261e,#141512
          );
      }

      .dbgeo .geoHero h2{
        font:clamp(34px,6vw,54px)
          Georgia,serif;
        margin:15px 0;
      }

      .dbgeo .geoEyebrow{
        color:#c9aa70;
        font-size:11px;
        letter-spacing:3px;
        text-transform:uppercase;
      }

      .dbgeo .geoMuted{
        color:#aaa99e;
      }

      .dbgeo .geoStats,
      .dbgeo .geoGrid,
      .dbgeo .geoControls{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(170px,1fr));
        gap:12px;
        margin:15px 0;
      }

      .dbgeo .geoGrid{
        grid-template-columns:
          repeat(auto-fit,minmax(260px,1fr));
      }

      .dbgeo .geoStat,
      .dbgeo .geoCard{
        border:1px solid #514633;
        border-radius:12px;
        padding:16px;
        background:#20211d;
        min-width:0;
        overflow-wrap:anywhere;
      }

      .dbgeo .geoStat strong{
        display:block;
        color:#e0c38a;
        font-size:30px;
      }

      .dbgeo .geoPanel{
        margin-top:18px;
        padding:20px;
        background:#191a17;
        border:1px solid #34352e;
        border-radius:14px;
      }

      .dbgeo .geoActions{
        display:flex;
        flex-wrap:wrap;
        align-items:center;
        gap:9px;
        margin:14px 0;
      }

      .dbgeo button,
      .dbgeo input,
      .dbgeo select,
      .dbgeo textarea{
        font:inherit;
        color:#f1efe7;
        background:#27271f;
        border:1px solid #5b503a;
        border-radius:8px;
        padding:10px 13px;
      }

      .dbgeo button{
        cursor:pointer;
      }

      .dbgeo button:hover,
      .dbgeo button:focus-visible{
        border-color:#d5b77a;
        background:#403627;
      }

      .dbgeo .geoActive{
        background:#55452d;
        border-color:#d5b77a;
      }

      .dbgeo button:disabled{
        opacity:.4;
        cursor:default;
      }

      .dbgeo input,
      .dbgeo select,
      .dbgeo textarea{
        width:100%;
      }

      .dbgeo textarea{
        min-height:240px;
        resize:vertical;
      }

      .dbgeo a{
        color:#e0c38a;
        overflow-wrap:anywhere;
      }

      .dbgeo .geoTag{
        display:inline-block;
        border:1px solid #68583a;
        background:#30291e;
        border-radius:20px;
        padding:4px 10px;
        font-size:12px;
        margin:3px;
        color:#e0c38a;
      }

      .dbgeo .geoWarning{
        background:#332b20;
        border-left:3px solid #c9aa70;
        border-radius:6px;
        padding:13px;
        margin:14px 0;
      }

      .dbgeo .geoEvidence{
        background:#242d26;
        border-left:3px solid #90ad91;
        border-radius:6px;
        padding:13px;
        margin:14px 0;
      }

      .dbgeo .geoEntry{
        padding:14px 0;
        border-bottom:1px solid #34352e;
      }

      .dbgeo .geoMap{
        height:480px;
        width:100%;
        border:1px solid #68583a;
        border-radius:12px;
        background:#202831;
        overflow:hidden;
        position:relative;
        z-index:0;
      }

      .dbgeo .leaflet-container{
        color:#222;
      }

      .dbgeo .leaflet-popup-content{
        color:#222;
        font-size:14px;
      }

      .dbgeo .leaflet-popup-content a{
        color:#74551e;
      }

      .dbgeo .leaflet-control-attribution{
        color:#333;
        background:#ffffffdd;
      }

      .dbgeo .leaflet-control-attribution a{
        color:#315b72;
      }

      .dbgeo .geoTable{
        overflow-x:auto;
      }

      .dbgeo table{
        width:100%;
        min-width:550px;
        border-collapse:collapse;
      }

      .dbgeo th,
      .dbgeo td{
        padding:12px;
        border-bottom:1px solid #454337;
        text-align:left;
        vertical-align:top;
      }

      .dbgeo th{
        color:#e0c38a;
      }

      .dbgeo dt{
        color:#c9aa70;
        font-size:12px;
        text-transform:uppercase;
        letter-spacing:.7px;
        margin-top:10px;
      }

      .dbgeo dd{
        margin:4px 0 12px;
      }

      @media(max-width:650px){

        .dbgeo .geoHero{
          padding:20px 16px;
        }

        .dbgeo .geoPanel{
          padding:13px;
        }

        .dbgeo .geoMap{
          height:350px;
        }

        .dbgeo .geoGrid{
          grid-template-columns:1fr;
        }

      }

    </style>

    <section class="geoHero">

      <div class="geoEyebrow">
        DesertBible • Historical Geography
      </div>

      <h2>Places & Geography</h2>

      <p>
        Explore the landscapes, cities, kingdoms
        and geographical settings of Scripture.
      </p>

      <div class="geoMuted">
        Ancient places. Historical landscapes.
        Documented geographical evidence.
      </div>

      <div class="geoStats">

        <div class="geoStat">
          <strong id="geoCount"></strong>
          Research profiles
        </div>

        <div class="geoStat">
          <strong id="geoDatasetCount">—</strong>
          Gazetteer records
        </div>

        <div class="geoStat">
          <strong id="geoJourneyCount"></strong>
          Geographical studies
        </div>

        <div class="geoStat">
          <strong>66</strong>
          Biblical books
        </div>

      </div>

      <p id="geoStatus"
         class="geoMuted"
         role="status">
        Connecting to geographical dataset…
      </p>

    </section>

    <section class="geoPanel">

      <h3>Biblical Geography Atlas</h3>

      <div class="geoActions">

        <button data-geo-tab="atlas">
          Interactive atlas
        </button>

        <button data-geo-tab="catalogue">
          Place catalogue
        </button>

        <button data-geo-tab="scripture">
          Scripture locations
        </button>

        <button data-geo-tab="journeys">
          Journeys & events
        </button>

        <button data-geo-tab="compare">
          Compare locations
        </button>

        <button data-geo-tab="distance">
          Distance calculator
        </button>

        <button data-geo-tab="evidence">
          Geographical evidence
        </button>

        <button data-geo-tab="glossary">
          Research glossary
        </button>

        <button data-geo-tab="resources">
          Research resources
        </button>

        <button data-geo-tab="saved">
          Saved places
        </button>

        <button data-geo-tab="notes">
          Research notebook
        </button>

      </div>

      <div id="geoOutput"></div>

    </section>

    <section class="geoPanel">

      <h3>Research Integrity</h3>

      <p>
        Modern coordinates, historical place names,
        archaeological identifications and biblical
        narratives represent different forms
        of evidence.
      </p>

      <p class="geoWarning">
        Modern maps do not reconstruct ancient
        political boundaries, coastlines or roads.
        Uncertain locations must not be treated
        as conclusively established.
      </p>

      <p class="geoMuted">
        Gazetteer data adapted from OpenBible.info
        Bible Geocoding Data under CC BY 4.0.
        Map data © OpenStreetMap contributors.
        Editorial research profiles by DesertBible.
      </p>

      <div class="geoActions">

        <a href="https://www.openbible.info/geo/"
           target="_blank"
           rel="noopener noreferrer">
          Original geographical dataset
        </a>

        <a href="https://creativecommons.org/licenses/by/4.0/"
           target="_blank"
           rel="noopener noreferrer">
          Data license
        </a>

        <a href="https://www.openstreetmap.org/copyright"
           target="_blank"
           rel="noopener noreferrer">
          Map attribution
        </a>

      </div>

      <button id="geoClose">
        Close Places & Geography
      </button>

    </section>
  `;

  const $ = id =>
    root.querySelector("#" + id);

  const output = $("geoOutput");

  let dataset = [];
  let sourceRecords = [];
  let view = "atlas";
  let selected = null;
  let page = 1;
  let query = "";
  let region = "";
  let type = "";
  let confidence = "";
  let bookIndex = 32;
  let chapterFilter = "";
  let journeyIndex = 2;
  let comparison = [];
  let leafletMap = null;
  let mapLayer = null;

  const pageSize = 12;

  let bookmarks = [];
  let notes = "";

  const storageKey =
    "DesertBible.geography.v1";

  try {

    const previous = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    bookmarks = Array.isArray(previous.bookmarks)
      ? previous.bookmarks : [];

    notes = typeof previous.notes === "string"
      ? previous.notes : "";

  } catch(error) {

    console.warn(error);
  }

  function el(tag,text="",className="") {

    const node = document.createElement(tag);

    node.textContent = text;

    if(className) {
      node.className = className;
    }

    return node;
  }

  function btn(text,action) {

    const node = el("button",text);

    node.type = "button";

    node.addEventListener("click",action);

    return node;
  }

  function link(text,url) {

    const node = el("a",text);

    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";

    return node;
  }

  function option(value,text) {

    const node = el("option",text);

    node.value = value;

    return node;
  }

  function row(parent,children) {

    const container = el(
      "div","","geoActions"
    );

    container.append(...children);

    parent.appendChild(container);

    return container;
  }

  function field(parent,label,value) {

    parent.append(

      el("dt",label),

      el("dd",String(value ?? "Not available"))

    );
  }

  function clean(value) {

    return String(value ?? "")
      .replace(/<[^>]*>/g,"")
      .trim();
  }

  function hasCoordinates(place) {

    return Number.isFinite(place.lat) &&
      Number.isFinite(place.lon) &&
      Math.abs(place.lat) <= 90 &&
      Math.abs(place.lon) <= 180;
  }

  function save() {

    try {

      localStorage.setItem(

        storageKey,

        JSON.stringify({
          bookmarks,
          notes
        })

      );

      return true;

    } catch(error) {

      return false;
    }
  }

  function bookmark(place,button) {

    if(bookmarks.includes(place.id)) {

      bookmarks = bookmarks.filter(
        id => id !== place.id
      );

    } else {

      bookmarks.push(place.id);
    }

    if(!save()) {

      alert(
        "Storage unavailable. Export your research."
      );
    }

    if(button) {

      button.textContent =
        bookmarks.includes(place.id)

          ? "Remove bookmark"

          : "Bookmark";
    }

    if(view === "saved") {
      render();
    }
  }

  function download(text,name) {

    const blob = new Blob(

      [text],

      {type:"text/plain;charset=utf-8"}

    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = name;

    document.body.appendChild(a);

    a.click();
    a.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),1000
    );
  }

  async function copy(text) {

    try {

      await navigator.clipboard.writeText(text);

      alert("Research copied.");

    } catch(error) {

      download(
        text,
        "DesertBible-geography-research.txt"
      );
    }
  }

  function allPlaces() {

    return [...profiles,...dataset];
  }

  function getPlace(id) {

    return allPlaces().find(
      place => place.id === id
    );
  }

  function sourceURL(place) {

    return place.sourceURL ||

      "https://www.openbible.info/geo/";
  }

  function report(place) {

    const lines = [

      "DESERTBIBLE — GEOGRAPHICAL RESEARCH",

      "",

      place.name,

      "Identifier: " + place.id,

      "Region: " + place.region,

      "Type: " + place.type,

      "Modern identification: " + place.modern,

      "Identification status: " +
        place.confidence,

      "Coordinates: " +

        (
          hasCoordinates(place)

          ? place.lat + ", " + place.lon

          : "Not assigned"
        ),

      "",

      "BIBLICAL REFERENCES",

      place.references || "See source catalogue.",

      "",

      "HISTORICAL CONTEXT",

      place.history,

      "",

      "RESEARCH LIMITATIONS",

      place.limitation,

      "",

      "SOURCE",

      sourceURL(place)

    ];

    if(place.candidates?.length) {

      lines.push(
        "",
        "PROPOSED IDENTIFICATIONS"
      );

      place.candidates.forEach(candidate => {

        lines.push(

          candidate.name +

          " | Source score: " +

          (
            candidate.score === null

            ? "Not available"

            : candidate.score + "/1000"
          ) +

          " | " +

          candidate.position,

          candidate.sourceURL

        );
      });
    }

    lines.push(

      "",

      "Data attribution: OpenBible.info, " +
      "CC BY 4.0; editorial adaptations.",

      repository,

      "https://creativecommons.org/licenses/by/4.0/"

    );

    return lines.join("\n");
  }

  async function fetchJSONLines(name) {

    const paths = [

      raw + "data/" + name,

      raw + name

    ];

    let failure;

    for(const url of paths) {

      const controller = new AbortController();

      const timeout = setTimeout(

        () => controller.abort(),25000

      );

      try {

        const response = await fetch(

          url,

          {signal:controller.signal}

        );

        if(!response.ok) {

          throw new Error(
            "HTTP " + response.status
          );
        }

        const text = await response.text();

        const records = text

          .trim()

          .split(/\r?\n/)

          .filter(Boolean)

          .map(line => JSON.parse(line));

        if(!records.length) {

          throw new Error(
            "Empty dataset"
          );
        }

        return records;

      } catch(error) {

        failure = error;

      } finally {

        clearTimeout(timeout);
      }
    }

    throw failure ||
      new Error("Dataset unavailable");
  }

  function coordinates(value) {

    if(typeof value !== "string") {

      return null;
    }

    const parts = value.split(",");

    if(

      parts.length !== 2 ||

      parts.some(p => !p.trim())

    ) {

      return null;
    }

    const [lon,lat] = parts.map(Number);

    if(

      !Number.isFinite(lat) ||

      !Number.isFinite(lon) ||

      Math.abs(lat) > 90 ||

      Math.abs(lon) > 180

    ) {

      return null;
    }

    return {lat,lon};
  }

  function candidateStatus(score) {

    if(score === null) {

      return "Unassessed";
    }

    if(score >= 800) {

      return "High source support";
    }

    if(score >= 500) {

      return "Moderate source support";
    }

    return "Tentative identification";
  }

  function normalizeDataset(ancient,modern) {

    const modernIndex = new Map(

      modern.map(record =>
        [record.id,record]
      )

    );

    return ancient.filter(record =>

      record.id && record.friendly_id

    ).map(record => {

      const candidates = [];

      const identifications = Array.isArray(
        record.identifications
      ) ? record.identifications : [];

      Object.entries(

        record.modern_associations || {}

      ).forEach(([id,association]) => {

        const modernPlace =
          modernIndex.get(id);

        const resolved = [];

        const positions = Array.isArray(
          association.identification_ids
        ) ? association.identification_ids : [];

        positions.forEach(position => {

          if(!Array.isArray(position)) return;

          const identification =
            identifications[position[0]];

          const resolution =
            identification?.resolutions?.[position[1]];

          if(resolution) {

            resolved.push(resolution);
          }
        });

        const resolution =

          resolved.find(item =>
            coordinates(item.lonlat)
          ) || resolved[0];

        const position =

          coordinates(resolution?.lonlat) ||

          coordinates(modernPlace?.lonlat);

        const score =

          typeof association.score === "number"

            ? association.score

            : null;

        candidates.push({

          id,

          name:clean(

            association.name ||

            modernPlace?.friendly_id ||

            id

          ),

          lat:position?.lat ?? null,

          lon:position?.lon ?? null,

          score,

          position:

            resolution?.lonlat_type ||

            modernPlace?.geometry ||

            "Coordinate type unspecified",

          sourceURL:

            "https://www.openbible.info/geo/modern/" +

            encodeURIComponent(id) + "/" +

            encodeURIComponent(

              association.url_slug ||

              modernPlace?.url_slug ||

              id

            )

        });
      });

      candidates.sort(

        (a,b) =>
          (b.score ?? -1) -
          (a.score ?? -1)

      );

      const best = candidates[0];

      const verses = Array.isArray(record.verses)

        ? record.verses : [];

      const references = verses.map(v =>

        clean(v.readable || v.osis)

      ).filter(Boolean);

      const identifiers = Object.keys(

        record.translation_name_counts || {}

      );

      const ancientURL =

        "https://www.openbible.info/geo/ancient/" +

        encodeURIComponent(record.id) + "/" +

        encodeURIComponent(

          record.url_slug ||

          record.friendly_id

        );

      return {

        id:"OB-" + record.id,

        name:clean(record.friendly_id),

        region:"See geographical source",

        type:clean(
          record.type || "Unclassified"
        ),

        lat:best?.lat ?? null,

        lon:best?.lon ?? null,

        confidence:

          best

            ? candidateStatus(best.score)

            : "No mapped identification",

        modern:

          best?.name ||

          "Not established in imported data",

        references:references.join("; "),

        verses,

        aliases:identifiers.join("; "),

        history:

          clean(record.comment) ||

          "This record indexes biblical place references and geographical identifications. Consult the linked source for historical discussion.",

        limitation:

          "Imported identification scores summarize the source compiler's assessment. They are not independent archaeological probabilities. Coordinates may represent larger features or uncertain locations.",

        sourceURL:ancientURL,

        candidates,

        imported:true

      };
    });
  }

  async function loadDataset() {

    try {

      let cached =
        window.DesertBibleGeographyData;

      if(!cached) {

        const [ancient,modern] =

          await Promise.all([

            fetchJSONLines("ancient.jsonl"),

            fetchJSONLines("modern.jsonl")

          ]);

        if(

          ancient.length < 500 ||

          modern.length < 500

        ) {

          throw new Error(
            "Dataset completeness check failed"
          );
        }

        cached = normalizeDataset(
          ancient,modern
        );

        if(cached.length < 500) {

          throw new Error(
            "Unexpected geographical data structure"
          );
        }

        window.DesertBibleGeographyData =

          cached;
      }

      dataset = cached;

      if(!root.isConnected) return;

      $("geoDatasetCount").textContent =

        dataset.length.toLocaleString();

      $("geoStatus").textContent =

        "Geographical dataset loaded. " +

        "Editorial profiles and imported records " +

        "are kept separate.";

      if(!selected && view !== "notes") {

        render();
      }

    } catch(error) {

      if(!root.isConnected) return;

      $("geoDatasetCount").textContent =

        "Offline";

      const status = $("geoStatus");

      status.replaceChildren(

        el(

          "span",

          "The external gazetteer is currently unavailable. Local geographical research profiles remain operational. "

        ),

        btn("Retry dataset",() => {

          status.textContent =
            "Connecting to geographical dataset…";

          loadDataset();
        }),

        document.createTextNode(" "),

        link(

          "Open original gazetteer",

          "https://www.openbible.info/geo/"

        )

      );

      console.warn(
        "Geography dataset:",error
      );
    }
  }

  function loadLeaflet() {

    if(window.L?.map) {

      return Promise.resolve(window.L);
    }

    if(window.DesertBibleLeafletPromise) {

      return window.DesertBibleLeafletPromise;
    }

    window.DesertBibleLeafletPromise =

      new Promise((resolve,reject) => {

        const css = document.createElement("link");

        css.rel = "stylesheet";

        css.href =

          "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";

        css.integrity =

          "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";

        css.crossOrigin = "anonymous";

        document.head.appendChild(css);

        const script =

          document.createElement("script");

        script.src =

          "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

        script.integrity =

          "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";

        script.crossOrigin = "anonymous";

        const timeout = setTimeout(

          () => reject(
            new Error("Map loading timed out")
          ),

          15000

        );

        script.onload = () => {

          clearTimeout(timeout);

          if(window.L?.map) {

            resolve(window.L);

          } else {

            reject(new Error(
              "Map library unavailable"
            ));
          }
        };

        script.onerror = () => {

          clearTimeout(timeout);

          reject(new Error(
            "Map library failed to load"
          ));
        };

        document.head.appendChild(script);

      }).catch(error => {

        window.DesertBibleLeafletPromise = null;

        throw error;
      });

    return window.DesertBibleLeafletPromise;
  }

  function destroyMap() {

    if(leafletMap) {

      leafletMap.remove();

      leafletMap = null;
      mapLayer = null;
    }
  }

  const observer = new MutationObserver(() => {

    if(!root.isConnected) {

      destroyMap();

      observer.disconnect();
    }
  });

  observer.observe(

    document.body,

    {childList:true,subtree:true}

  );

  function mapColor(place) {

    if(

      place.confidence === "Established" ||

      place.confidence === "High source support"

    ) {

      return "#75aa85";
    }

    if(

      place.confidence === "Disputed" ||

      place.confidence === "Tentative identification"

    ) {

      return "#d68c6e";
    }

    return "#d7b46a";
  }

  async function createMap(

    container,

    places,

    route=false

  ) {

    try {

      const L = await loadLeaflet();

      if(

        !container.isConnected ||

        !root.contains(container)

      ) return;

      destroyMap();

      container.replaceChildren();

      leafletMap = L.map(container,{

        scrollWheelZoom:false,

        worldCopyJump:true

      }).setView([32,35],5);

      const standard = L.tileLayer(

        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",

        {

          maxZoom:19,

          attribution:

            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

        }

      );

      const terrain = L.tileLayer(

        "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",

        {

          maxZoom:17,

          attribution:

            'Map data &copy; OpenStreetMap contributors, SRTM | Map style &copy; <a href="https://opentopomap.org/">OpenTopoMap</a> (CC BY-SA)'

        }

      );

      standard.addTo(leafletMap);

      L.control.layers({

        "Modern map":standard,

        "Terrain":terrain

      }).addTo(leafletMap);

      L.control.scale({

        metric:true,

        imperial:true

      }).addTo(leafletMap);

      mapLayer = L.layerGroup()

        .addTo(leafletMap);

      const mapped = places.filter(
        hasCoordinates
      );

      mapped.forEach(place => {

        const marker = L.circleMarker(

          [place.lat,place.lon],

          {

            radius:7,

            color:"#30291e",

            weight:2,

            fillColor:mapColor(place),

            fillOpacity:.9

          }

        );

        const popup = el("div");

        popup.append(

          el("strong",place.name),

          el("div",place.modern),

          el("div",place.confidence),

          btn("Investigate place",() => {

            openPlace(place.id);
          })

        );

        marker.bindPopup(popup);

        marker.addTo(mapLayer);
      });

      if(route) {

        let segment = [];

        function drawSegment() {

          if(segment.length > 1) {

            L.polyline(segment,{

              color:"#b68a3c",

              weight:3,

              dashArray:"7 8"

            }).addTo(mapLayer);
          }

          segment = [];
        }

        places.forEach(place => {

          if(hasCoordinates(place)) {

            segment.push(
              [place.lat,place.lon]
            );

          } else {

            drawSegment();
          }
        });

        drawSegment();
      }

      if(mapped.length) {

        const bounds = L.latLngBounds(

          mapped.map(place =>

            [place.lat,place.lon]

          )

        );

        leafletMap.fitBounds(bounds,{

          padding:[30,30],

          maxZoom:8

        });
      }

      requestAnimationFrame(() => {

        if(

          leafletMap &&

          container.isConnected

        ) {

          leafletMap.invalidateSize();
        }
      });

    } catch(error) {

      if(!container.isConnected) return;

      container.replaceChildren(

        el(

          "p",

          "Interactive map unavailable. " +

          "Location descriptions and external maps " +

          "remain accessible.",

          "geoWarning"

        ),

        link(

          "Open external geographical atlas",

          "https://www.openstreetmap.org/"

        )

      );

      console.warn(error);
    }
  }

  function mapContainer(parent) {

    const container = el(

      "div",

      "Loading geographical map…",

      "geoMap"

    );

    container.setAttribute(

      "aria-label",

      "Interactive geographical atlas"

    );

    parent.appendChild(container);

    return container;
  }

  function openPlace(id) {

    selected = id;

    render();
  }

  function placeCard(place) {

    const card = el(
      "article","","geoCard"
    );

    card.append(

      el("small",

        place.imported

          ? "Imported gazetteer record"

          : "DesertBible research profile",

        "geoMuted"

      ),

      el("h3",place.name),

      el("span",place.type,"geoTag"),

      el("span",place.confidence,"geoTag"),

      el("p",place.modern)

    );

    const summary = place.history;

    card.appendChild(

      el(

        "p",

        summary.length > 240

          ? summary.slice(0,237) + "…"

          : summary

      )

    );

    const button = btn(

      bookmarks.includes(place.id)

        ? "Remove bookmark"

        : "Bookmark",

      () => bookmark(place,button)

    );

    row(card,[

      btn(

        "Investigate place",

        () => openPlace(place.id)

      ),

      button

    ]);

    return card;
  }

  function renderDetail(place) {

    output.appendChild(

      btn("← Return to research",() => {

        selected = null;

        render();
      })

    );

    const card = el(
      "article","","geoPanel"
    );

    card.append(

      el("h2",place.name),

      el("span",place.type,"geoTag"),

      el("span",place.confidence,"geoTag")

    );

    const details = el("dl");

    field(details,"Catalogue identifier",place.id);

    field(details,"Region",place.region);

    field(details,"Modern identification",place.modern);

    field(

      details,

      "Coordinates",

      hasCoordinates(place)

        ? place.lat.toFixed(5) + ", " +

          place.lon.toFixed(5)

        : "No point assigned"

    );

    if(place.aliases) {

      field(

        details,

        "Translation names",

        place.aliases

      );
    }

    card.append(

      details,

      el("h3","Historical context"),

      el("p",place.history),

      el("h3","Evidence and limitations"),

      el("p",place.limitation,"geoWarning")

    );

    if(hasCoordinates(place)) {

      const container = mapContainer(card);

      createMap(container,[place]);

      row(card,[

        link(

          "Open modern map",

          "https://www.openstreetmap.org/?mlat=" +

          place.lat +

          "&mlon=" +

          place.lon +

          "#map=12/" +

          place.lat +

          "/" +

          place.lon

        ),

        link(

          "View modern satellite imagery",

          "https://earth.google.com/web/@" +

          place.lat +

          "," +

          place.lon +

          ",0a,10000d,35y,0h,0t,0r"

        )

      ]);
    }

    card.appendChild(

      el("h3","Biblical references")

    );

    const references = place.verses?.length

      ? place.verses.map(v =>

          clean(v.readable || v.osis)

        ).filter(Boolean)

      : place.references

          .split(";")

          .map(s => s.trim())

          .filter(Boolean);

    const list = el("div");

    let displayed = 40;

    function drawReferences() {

      list.replaceChildren();

      references.slice(0,displayed)

        .forEach(reference => {

          list.appendChild(

            link(

              reference,

              "https://www.biblegateway.com/passage/?search=" +

              encodeURIComponent(reference) +

              "&version=KJV"

            )

          );

          list.appendChild(
            document.createTextNode(" • ")
          );
        });

      if(references.length > displayed) {

        list.appendChild(

          btn("Show more references",() => {

            displayed += 40;

            drawReferences();
          })

        );
      }
    }

    drawReferences();

    card.append(

      el(

        "p",

        references.length +

        (

          place.imported

            ? " indexed biblical references"

            : " selected reference groups"

        ),

        "geoMuted"

      ),

      list

    );

    if(place.candidates?.length) {

      card.append(

        el("h3","Proposed geographical identifications"),

        el(

          "p",

          "Scores are supplied by the original dataset. " +

          "Alternative identifications remain visible " +

          "rather than being presented as settled facts."

        )

      );

      place.candidates.forEach(candidate => {

        const box = el(
          "div","","geoCard"
        );

        box.style.marginTop = "12px";

        box.append(

          el("h4",candidate.name),

          el(

            "p",

            "Source support score: " +

            (

              candidate.score === null

                ? "Not supplied"

                : candidate.score + " / 1000"

            )

          ),

          el(

            "p",

            "Coordinate classification: " +

            candidate.position

          ),

          el(

            "p",

            hasCoordinates(candidate)

              ? candidate.lat + ", " +

                candidate.lon

              : "No coordinate available",

            "geoMuted"

          ),

          link(

            "Examine identification evidence",

            candidate.sourceURL

          )

        );

        if(hasCoordinates(candidate)) {

          box.appendChild(

            link(

              " — View on map",

              "https://www.openstreetmap.org/?mlat=" +

              candidate.lat +

              "&mlon=" +

              candidate.lon +

              "#map=12/" +

              candidate.lat +

              "/" +

              candidate.lon

            )

          );
        }

        card.appendChild(box);
      });
    }

    card.append(

      el("h3","Source investigation"),

      link(

        "Open geographical source catalogue",

        sourceURL(place)

      ),

      el("p",

        "Consult the original source for individual " +

        "bibliographical references, identification " +

        "arguments and additional geographical evidence.",

        "geoMuted"

      ),

      link(

        "Search Pleiades ancient geography",

        "https://pleiades.stoa.org/"

      ),

      el("p",""),

      link(

        "Search archaeological collection",

        "https://www.britishmuseum.org/collection"

      )

    );

    const button = btn(

      bookmarks.includes(place.id)

        ? "Remove bookmark"

        : "Bookmark",

      () => bookmark(place,button)

    );

    row(card,[

      button,

      btn("Copy research",() =>

        copy(report(place))

      ),

      btn("Download research",() =>

        download(

          report(place),

          place.id + "-geography.txt"

        )

      ),

      btn("Add to comparison",() => {

        if(!comparison.includes(place.id)) {

          if(comparison.length >= 3) {

            alert(
              "Compare up to three locations."
            );

            return;
          }

          comparison.push(place.id);
        }

        selected = null;

        view = "compare";

        render();
      }),

      btn("Add to notebook",() => {

        notes +=

          (notes ? "\n\n" : "") +

          report(place);

        save();

        selected = null;

        view = "notes";

        render();
      })

    ]);

    output.appendChild(card);
  }

  function filteredPlaces(collection) {

    const term = query.trim().toLowerCase();

    return collection.filter(place => {

      const searchable = [

        place.name,

        place.modern,

        place.region,

        place.type,

        place.references,

        place.aliases,

        place.history

      ].join(" ").toLowerCase();

      return (

        !term || searchable.includes(term)

      ) && (

        !region || place.region === region

      ) && (

        !type || place.type === type

      ) && (

        !confidence ||

        place.confidence === confidence

      );

    });
  }

  function renderAtlas() {

    output.append(

      el("h3","Interactive Biblical Atlas"),

      el(

        "p",

        "Select a marker to investigate its geographical identification, biblical references and historical significance."

      )

    );

    const collection = el("select");

    collection.setAttribute(

      "aria-label",

      "Atlas data collection"

    );

    collection.append(

      option("profiles","DesertBible research profiles"),

      option("all","All mapped gazetteer records"),

      option("uncertain","Disputed and tentative locations")

    );

    const search = el("input");

    search.placeholder =

      "Search atlas locations…";

    search.setAttribute(

      "aria-label",

      "Search atlas"

    );

    const controls = el(
      "div","","geoControls"
    );

    controls.append(collection,search);

    output.appendChild(controls);

    const status = el("p","","geoMuted");

    output.appendChild(status);

    const container = mapContainer(output);

    row(output,[

      el("span","● Established / high support"),

      el("span","● Probable / moderate support"),

      el("span","● Disputed / tentative")

    ]).childNodes.forEach((node,index) => {

      node.style.color =

        ["#75aa85","#d7b46a","#d68c6e"][index];
    });

    let searchTimer;

    function draw() {

      const term = search.value

        .trim()

        .toLowerCase();

      let places = collection.value === "profiles"

        ? profiles

        : allPlaces();

      if(collection.value === "uncertain") {

        places = places.filter(place =>

          [

            "Disputed",

            "Tentative identification"

          ].includes(place.confidence)

        );
      }

      places = places.filter(place =>

        [

          place.name,

          place.modern,

          place.aliases,

          place.references

        ].join(" ").toLowerCase().includes(term)

      );

      const mapped = places.filter(
        hasCoordinates
      );

      status.textContent =

        mapped.length +

        " mapped records; " +

        (places.length-mapped.length) +

        " without a displayed coordinate.";

      createMap(container,mapped);
    }

    collection.addEventListener("change",draw);

    search.addEventListener("input",() => {

      clearTimeout(searchTimer);

      searchTimer = setTimeout(draw,350);
    });

    output.appendChild(

      el(

        "p",

        "Markers identify modern locations or representative points. " +

        "Multiple records can refer to related places, " +

        "and modern map labels are not ancient boundaries.",

        "geoWarning"

      )

    );

    draw();
  }

  function renderCatalogue() {

    output.append(

      el("h3","Geographical Research Catalogue"),

      el(

        "p",

        "Search ancient names, modern identifications, biblical references and geographical classifications."

      )

    );

    const collection = el("select");

    collection.append(

      option("profiles","Research profiles"),

      option("dataset","Imported biblical gazetteer"),

      option("all","All records")

    );

    collection.setAttribute(

      "aria-label",

      "Catalogue collection"

    );

    const search = el("input");

    search.value = query;

    search.placeholder =

      "Search Jerusalem, Micah, Ephesus…";

    search.setAttribute(

      "aria-label",

      "Search geographical catalogue"

    );

    const regionSelect = el("select");

    const typeSelect = el("select");

    const confidenceSelect = el("select");

    regionSelect.setAttribute(
      "aria-label","Filter region"
    );

    typeSelect.setAttribute(
      "aria-label","Filter place type"
    );

    confidenceSelect.setAttribute(
      "aria-label","Filter identification status"
    );

    const controls = el(
      "div","","geoControls"
    );

    controls.append(

      collection,

      search,

      regionSelect,

      typeSelect,

      confidenceSelect

    );

    output.appendChild(controls);

    const results = el("div");

    function currentCollection() {

      if(collection.value === "dataset") {

        return dataset;
      }

      if(collection.value === "all") {

        return allPlaces();
      }

      return profiles;
    }

    function populateFilters() {

      const records = currentCollection();

      [

        [regionSelect,"region","All regions"],

        [typeSelect,"type","All place types"],

        [confidenceSelect,"confidence",

          "All identification statuses"]

      ].forEach(([select,key,title]) => {

        select.replaceChildren(

          option("",title)

        );

        [...new Set(

          records.map(place => place[key])

        )].sort().forEach(value => {

          select.appendChild(

            option(value,value)

          );
        });
      });

      regionSelect.value = region;

      typeSelect.value = type;

      confidenceSelect.value = confidence;

      region = regionSelect.value;

      type = typeSelect.value;

      confidence = confidenceSelect.value;
    }

    function draw() {

      results.replaceChildren();

      const records = filteredPlaces(

        currentCollection()

      ).sort(

        (a,b) => a.name.localeCompare(b.name)

      );

      const pages = Math.max(

        1,

        Math.ceil(records.length/pageSize)

      );

      page = Math.max(

        1,Math.min(page,pages)

      );

      results.appendChild(

        el(

          "p",

          records.length.toLocaleString() +

          " matching records",

          "geoMuted"

        )

      );

      const grid = el(
        "div","","geoGrid"
      );

      records.slice(

        (page-1)*pageSize,

        page*pageSize

      ).forEach(place => {

        grid.appendChild(placeCard(place));
      });

      results.appendChild(grid);

      if(!records.length) {

        results.appendChild(

          el(

            "p",

            "No matching records in this collection. " +

            "Try another search or collection.",

            "geoWarning"

          )

        );
      }

      const previous = btn("Previous",() => {

        page--;

        draw();
      });

      const next = btn("Next",() => {

        page++;

        draw();
      });

      previous.disabled = page <= 1;

      next.disabled = page >= pages;

      row(results,[

        previous,

        el(

          "span",

          "Page " + page + " of " + pages

        ),

        next

      ]);
    }

    row(output,[

      btn("Reset filters",() => {

        query = "";
        region = "";
        type = "";
        confidence = "";
        page = 1;

        render();
      }),

      btn("Export matching research",() => {

        download(

          filteredPlaces(

            currentCollection()

          ).map(report).join(

            "\n\n================\n\n"

          ),

          "DesertBible-geography-catalogue.txt"

        );
      })

    ]);

    output.appendChild(results);

    collection.addEventListener("change",() => {

      region = "";
      type = "";
      confidence = "";
      page = 1;

      populateFilters();

      draw();
    });

    search.addEventListener("input",() => {

      query = search.value;

      page = 1;

      draw();
    });

    regionSelect.addEventListener("change",() => {

      region = regionSelect.value;

      page = 1;

      draw();
    });

    typeSelect.addEventListener("change",() => {

      type = typeSelect.value;

      page = 1;

      draw();
    });

    confidenceSelect.addEventListener(

      "change",() => {

        confidence = confidenceSelect.value;

        page = 1;

        draw();
      }

    );

    populateFilters();

    draw();
  }

  function renderScripture() {

    output.append(

      el("h3","Scripture Geographical Index"),

      el(

        "p",

        "Select a biblical book and optionally enter a chapter to investigate locations indexed by the geographical dataset."

      )

    );

    const book = el("select");

    books.forEach((name,index) =>

      book.appendChild(

        option(String(index),name)

      )

    );

    book.value = String(bookIndex);

    book.setAttribute(

      "aria-label",

      "Select biblical book"

    );

    const chapter = el("input");

    chapter.type = "number";

    chapter.min = "1";

    chapter.value = chapterFilter;

    chapter.placeholder =

      "Optional chapter number";

    chapter.setAttribute(

      "aria-label",

      "Chapter filter"

    );

    const controls = el(
      "div","","geoControls"
    );

    controls.append(book,chapter);

    output.appendChild(controls);

    const results = el("div");

    output.appendChild(results);

    function draw() {

      bookIndex = Number(book.value);

      chapterFilter = chapter.value.trim();

      results.replaceChildren();

      const prefix = String(

        bookIndex+1

      ).padStart(2,"0");

      const chapterPrefix =

        chapterFilter

          ? String(

              Number(chapterFilter)

            ).padStart(3,"0")

          : "";

      const matches = dataset.filter(place =>

        place.verses.some(verse =>

          String(verse.sort || "")

            .startsWith(

              prefix + chapterPrefix

            )

        )

      );

      results.append(

        el(

          "h2",

          books[bookIndex] +

          (

            chapterFilter

              ? " " + chapterFilter

              : ""

          )

        ),

        link(

          "Read selected Scripture",

          "https://www.biblegateway.com/passage/?search=" +

          encodeURIComponent(

            books[bookIndex] +

            " " +

            (chapterFilter || "1")

          ) +

          "&version=KJV"

        ),

        el(

          "p",

          matches.length +

          " imported geographical records",

          "geoMuted"

        )

      );

      if(!dataset.length) {

        results.appendChild(

          el(

            "p",

            "The comprehensive geographical index " +

            "requires the external dataset. Local " +

            "profiles and source links remain available.",

            "geoWarning"

          )

        );
      }

      const profileMatches = profiles.filter(place => {

        const name = books[bookIndex] === "Psalms"

          ? "Psalm"

          : books[bookIndex];

        return place.references

          .split(";")

          .map(ref => ref.trim())

          .some(ref =>

            ref.startsWith(name+" ") &&

            (

              !chapterFilter ||

              ref.startsWith(

                name+" "+chapterFilter+":"

              ) ||

              ref === name+" "+chapterFilter ||

              ref.startsWith(

                name+" "+chapterFilter+"–"

              )

            )

          );
      });

      if(profileMatches.length) {

        results.appendChild(

          el("h3","Related research profiles")

        );

        const grid = el(
          "div","","geoGrid"
        );

        profileMatches.forEach(place => {

          grid.appendChild(placeCard(place));
        });

        results.appendChild(grid);
      }

      if(matches.length) {

        results.appendChild(

          el("h3","Geographical distribution")

        );

        createMap(

          mapContainer(results),

          matches

        );
      }

      const grid = el(
        "div","","geoGrid"
      );

      let count = 24;

      function drawCards() {

        grid.replaceChildren();

        matches.slice(0,count).forEach(place => {

          grid.appendChild(placeCard(place));
        });

        if(matches.length > count) {

          grid.appendChild(

            btn("Show more places",() => {

              count += 24;

              drawCards();
            })

          );
        }
      }

      drawCards();

      results.appendChild(grid);

      if(!matches.length && dataset.length) {

        results.appendChild(

          el(

            "p",

            "No imported place records match this book or chapter. " +

            "This does not imply that the passage has no geographical context."

          )

        );
      }

      results.appendChild(

        el(

          "p",

          "Indexing follows the source dataset's canonical " +

          "verse identifiers. Translation-specific numbering " +

          "differences may affect individual references.",

          "geoWarning"

        )

      );
    }

    book.addEventListener("change",draw);

    chapter.addEventListener("change",draw);

    draw();
  }

  function renderJourneys() {

    output.append(

      el("h3","Journeys & Historical Geography"),

      el(

        "p",

        "Explore selected geographical sequences associated with biblical narratives and historical events."

      )

    );

    const select = el("select");

    journeys.forEach((journey,index) => {

      select.appendChild(

        option(String(index),journey.name)

      );
    });

    select.value = String(journeyIndex);

    select.setAttribute(

      "aria-label",

      "Select geographical study"

    );

    output.appendChild(select);

    const result = el(
      "div","","geoPanel"
    );

    output.appendChild(result);

    function draw() {

      journeyIndex = Number(select.value);

      const journey = journeys[journeyIndex];

      result.replaceChildren(

        el("h2",journey.name),

        el("span",journey.period,"geoTag"),

        el("p",journey.description),

        link(

          "Read biblical account — " +

          journey.reference,

          "https://www.biblegateway.com/passage/?search=" +

          encodeURIComponent(journey.reference) +

          "&version=KJV"

        ),

        el("p",journey.limitation,"geoWarning")

      );

      const stops = journey.stops.map(name =>

        profiles.find(place =>

          place.name === name

        )

      ).filter(Boolean);

      createMap(

        mapContainer(result),

        stops,

        true

      );

      result.appendChild(

        el(

          "p",

          "Dashed connections are schematic geographical links, not verified historical travel routes.",

          "geoMuted"

        )

      );

      stops.forEach((place,index) => {

        const card = el(
          "div","","geoEntry"
        );

        card.append(

          el(

            "span",

            String(index+1).padStart(2,"0"),

            "geoTag"

          ),

          el("h4",place.name),

          el("p",place.history),

          el(

            "p",

            place.confidence,

            "geoMuted"

          ),

          btn(

            "Investigate location",

            () => openPlace(place.id)

          )

        );

        result.appendChild(card);
      });

      row(result,[

        btn("Download geographical study",() => {

          download(

            [

              journey.name,

              journey.period,

              journey.reference,

              journey.description,

              journey.limitation,

              ...stops.map(report)

            ].join("\n\n"),

            "DesertBible-geographical-study.txt"

          );
        })

      ]);
    }

    select.addEventListener("change",draw);

    draw();
  }

  function placeSelect(value,label) {

    const select = el("select");

    select.setAttribute(

      "aria-label",

      label

    );

    select.appendChild(

      option("","Select location")

    );

    const profileGroup = el("optgroup");

    profileGroup.label = "Research profiles";

    [...profiles].sort(

      (a,b) => a.name.localeCompare(b.name)

    ).forEach(place => {

      profileGroup.appendChild(

        option(place.id,place.name)

      );
    });

    select.appendChild(profileGroup);

    if(dataset.length) {

      const dataGroup = el("optgroup");

      dataGroup.label = "Imported gazetteer";

      [...dataset].sort(

        (a,b) => a.name.localeCompare(b.name)

      ).forEach(place => {

        dataGroup.appendChild(

          option(

            place.id,

            place.name + " — " + place.modern

          )

        );
      });

      select.appendChild(dataGroup);
    }

    select.value = value || "";

    return select;
  }

  function renderCompare() {

    output.append(

      el("h3","Compare Biblical Locations"),

      el(

        "p",

        "Compare up to three geographical records, including their identification status, evidence and references."

      )

    );

    const controls = el(
      "div","","geoControls"
    );

    for(let index=0;index<3;index++) {

      const select = placeSelect(

        comparison[index],

        "Comparison location " + (index+1)

      );

      select.addEventListener("change",() => {

        comparison = [...new Set(

          [...controls.querySelectorAll("select")]

            .map(node => node.value)

            .filter(Boolean)

        )];

        render();
      });

      controls.appendChild(select);
    }

    output.appendChild(controls);

    const places = comparison.map(

      getPlace

    ).filter(Boolean);

    if(!places.length) {

      output.appendChild(

        el(

          "p",

          "Select geographical locations to compare their evidence."

        )

      );

      return;
    }

    const tableContainer = el(
      "div","","geoTable"
    );

    const table = el("table");

    const heading = el("tr");

    heading.appendChild(

      el("th","Research field")

    );

    places.forEach(place => {

      heading.appendChild(

        el("th",place.name)

      );
    });

    const thead = el("thead");

    thead.appendChild(heading);

    table.appendChild(thead);

    const body = el("tbody");

    [

      ["Modern identification","modern"],

      ["Region","region"],

      ["Classification","type"],

      ["Identification status","confidence"],

      ["Historical context","history"],

      ["Evidence limitations","limitation"]

    ].forEach(([label,key]) => {

      const tr = el("tr");

      tr.appendChild(el("th",label));

      places.forEach(place =>

        tr.appendChild(

          el("td",place[key])

        )

      );

      body.appendChild(tr);
    });

    const sourceRow = el("tr");

    sourceRow.appendChild(

      el("th","Source access")

    );

    places.forEach(place => {

      const cell = el("td");

      cell.append(

        link(

          "Geographical evidence",

          sourceURL(place)

        )

      );

      sourceRow.appendChild(cell);
    });

    body.appendChild(sourceRow);

    table.appendChild(body);

    tableContainer.appendChild(table);

    output.appendChild(tableContainer);

    if(places.some(hasCoordinates)) {

      createMap(

        mapContainer(output),

        places

      );
    }

    row(output,[

      btn("Clear comparison",() => {

        comparison = [];

        render();
      }),

      btn("Export comparison",() => {

        download(

          places.map(report).join(

            "\n\n================\n\n"

          ),

          "DesertBible-location-comparison.txt"

        );
      })

    ]);
  }

  function geographicDistance(a,b) {

    const radians = degrees =>

      degrees*Math.PI/180;

    const p1 = radians(a.lat);

    const p2 = radians(b.lat);

    const deltaLat = radians(b.lat-a.lat);

    const deltaLon = radians(b.lon-a.lon);

    const h =

      Math.sin(deltaLat/2)**2 +

      Math.cos(p1)*Math.cos(p2)*

      Math.sin(deltaLon/2)**2;

    const bounded = Math.min(

      1,Math.max(0,h)

    );

    return 6371.0088 *

      2*Math.atan2(

        Math.sqrt(bounded),

        Math.sqrt(1-bounded)

      );
  }

  function renderDistance() {

    output.append(

      el("h3","Geographical Distance Calculator"),

      el(

        "p",

        "Calculate approximate great-circle distance between two geographical coordinates."

      )

    );

    const first = placeSelect(

      profiles[0].id,

      "First location"

    );

    const second = placeSelect(

      profiles[1].id,

      "Second location"

    );

    const controls = el(
      "div","","geoControls"
    );

    controls.append(first,second);

    output.appendChild(controls);

    const result = el(
      "div","","geoPanel"
    );

    output.appendChild(result);

    function draw() {

      destroyMap();

      result.replaceChildren();

      const a = getPlace(first.value);

      const b = getPlace(second.value);

      if(

        !a || !b ||

        !hasCoordinates(a) ||

        !hasCoordinates(b)

      ) {

        result.appendChild(

          el(

            "p",

            "Both locations must have geographical coordinates. No distance is calculated for unlocated places.",

            "geoWarning"

          )

        );

        return;
      }

      const km = geographicDistance(a,b);

      result.append(

        el(

          "h3",

          a.name + " — " + b.name

        ),

        el(

          "h2",

          Math.round(km).toLocaleString() +

          " kilometers"

        ),

        el(

          "h3",

          Math.round(km*0.621371)

            .toLocaleString() +

          " miles"

        ),

        el(

          "p",

          "Calculated between the displayed representative coordinates.",

          "geoMuted"

        )

      );

      createMap(

        mapContainer(result),

        [a,b],

        true

      );

      result.appendChild(

        el(

          "p",

          "This is not road distance, walking distance, " +

          "historical journey length or travel time. " +

          "Terrain, ancient roads, waterways and uncertain " +

          "identifications may substantially change a historical route.",

          "geoWarning"

        )

      );
    }

    first.addEventListener("change",draw);

    second.addEventListener("change",draw);

    draw();
  }

  function renderEvidence() {

    output.append(

      el("h3","Geographical Evidence & Verification"),

      el(

        "p",

        "Biblical geography combines textual study, historical sources, archaeology and geographical analysis."

      )

    );

    const methods = [

      [
        "Ancient textual references",

        "Compare biblical passages, ancient inscriptions and historical literary sources. Determine whether similar names refer to the same location."
      ],

      [
        "Place-name continuity",

        "Investigate linguistic relationships between ancient and modern names. Similarity alone cannot establish an identification."
      ],

      [
        "Archaeological occupation",

        "Examine whether a site was occupied during the historical period relevant to the proposed identification."
      ],

      [
        "Geographical relationships",

        "Compare relative directions, distances, terrain, neighboring settlements and natural features described in ancient sources."
      ],

      [
        "Epigraphic evidence",

        "Assess inscriptions, administrative documents and other ancient records. Establish whether an inscription was discovered in its original context."
      ],

      [
        "Historical cartography",

        "Distinguish modern map coordinates from reconstructed ancient settlement areas, roads and political territories."
      ],

      [
        "Competing identifications",

        "Record alternative proposals, supporting arguments and relevant objections. Unknown locations should remain unknown where evidence is insufficient."
      ],

      [
        "Historical event verification",

        "Identification of an ancient city establishes its geographical setting. It does not automatically establish every event associated with that city."
      ]

    ];

    methods.forEach((method,index) => {

      const card = el(
        "div","","geoEntry"
      );

      card.append(

        el(

          "span",

          String(index+1).padStart(2,"0"),

          "geoTag"

        ),

        el("h4",method[0]),

        el("p",method[1])

      );

      output.appendChild(card);
    });

    const panel = el(
      "div","","geoPanel"
    );

    panel.append(

      el("h3","Identification classifications"),

      el(

        "p",

        "Established — editorial classification for widely accepted geographical identification.",

        "geoEvidence"

      ),

      el(

        "p",

        "Probable — a commonly supported identification with relevant remaining uncertainty."

      ),

      el(

        "p",

        "Disputed — multiple proposals or insufficient evidence for a conclusive identification.",

        "geoWarning"

      ),

      el(

        "p",

        "Imported source scores — quantitative assessments supplied by OpenBible.info. DesertBible displays high support at 800–1000, moderate support at 500–799 and tentative identification below 500."

      ),

      el(

        "p",

        "These display thresholds are DesertBible editorial choices, not universal scholarly standards or statistical probabilities.",

        "geoMuted"

      ),

      link(

        "Read geographical dataset methodology",

        repository

      )

    );

    output.appendChild(panel);
  }

  function renderGlossary() {

    output.append(

      el("h3","Geographical Research Glossary")

    );

    const search = el("input");

    search.placeholder =

      "Search geographical terminology…";

    search.setAttribute(

      "aria-label",

      "Search geographical glossary"

    );

    output.appendChild(search);

    const result = el("div");

    output.appendChild(result);

    function draw() {

      result.replaceChildren();

      const term = search.value

        .toLowerCase()

        .trim();

      glossary.filter(entry =>

        entry.join(" ")

          .toLowerCase()

          .includes(term)

      ).forEach(entry => {

        const card = el(
          "div","","geoEntry"
        );

        card.append(

          el("h4",entry[0]),

          el("p",entry[1])

        );

        result.appendChild(card);
      });

      if(!result.childElementCount) {

        result.appendChild(

          el("p","No matching terms.")

        );
      }
    }

    search.addEventListener("input",draw);

    draw();
  }

  function renderResources() {

    output.append(

      el("h3","Geographical Research Resources"),

      el(

        "p",

        "Investigate ancient geography through academic gazetteers, institutional collections, biblical texts and mapping resources."

      )

    );

    const grid = el(
      "div","","geoGrid"
    );

    resources.forEach(resource => {

      const card = el(
        "article","","geoCard"
      );

      card.append(

        el("h3",resource[0]),

        el("p",resource[1]),

        link(

          "Open research resource",

          resource[2]

        )

      );

      grid.appendChild(card);
    });

    output.appendChild(grid);

    output.appendChild(

      el(

        "p",

        "External resources are maintained by their respective providers. Some publications and collections may have access restrictions.",

        "geoMuted"

      )

    );
  }

  function renderSaved() {

    output.appendChild(

      el("h3","Saved geographical locations")

    );

    const places = bookmarks.map(

      getPlace

    ).filter(Boolean);

    if(!places.length) {

      output.appendChild(

        el(

          "p",

          "Bookmark locations to create your personal geographical research collection."

        )

      );
    }

    const grid = el(
      "div","","geoGrid"
    );

    places.forEach(place => {

      grid.appendChild(placeCard(place));
    });

    output.appendChild(grid);

    if(places.length) {

      row(output,[

        btn("Export saved places",() => {

          download(

            places.map(report).join(

              "\n\n================\n\n"

            ),

            "DesertBible-saved-geography.txt"

          );
        })

      ]);
    }

    if(bookmarks.length > places.length) {

      output.appendChild(

        el(

          "p",

          "Some imported bookmarks require their original geographical dataset to load.",

          "geoMuted"

        )

      );
    }
  }

  function renderNotes() {

    output.append(

      el("h3","Geographical Research Notebook"),

      el(

        "p",

        "Record geographical observations, archaeological evidence, coordinates, biblical references and source citations."

      )

    );

    const textarea = el("textarea");

    textarea.value = notes;

    textarea.placeholder =

      "Enter geographical research notes…";

    textarea.setAttribute(

      "aria-label",

      "Geographical research notebook"

    );

    const status = el(
      "p","","geoMuted"
    );

    textarea.addEventListener("input",() => {

      notes = textarea.value;

      status.textContent =

        save()

          ? "Research saved locally."

          : "Storage unavailable. Export your notes.";
    });

    output.appendChild(textarea);

    row(output,[

      btn("Save notebook",() => {

        status.textContent =

          save()

            ? "Notebook saved."

            : "Unable to save locally.";
      }),

      btn("Copy notebook",() => {

        copy(notes);
      }),

      btn("Download notebook",() => {

        download(

          notes,

          "DesertBible-geography-notebook.txt"

        );
      })

    ]);

    output.append(

      status,

      el(

        "p",

        "Bookmarks and notes are stored on this browser. Download research for permanent backup.",

        "geoMuted"

      )

    );
  }

  function render() {

    destroyMap();

    output.replaceChildren();

    root.querySelectorAll(

      "[data-geo-tab]"

    ).forEach(node => {

      const active =

        view === node.dataset.geoTab;

      node.classList.toggle(

        "geoActive",active

      );

      node.setAttribute(

        "aria-pressed",

        String(active)

      );
    });

    if(selected) {

      const place = getPlace(selected);

      if(place) {

        renderDetail(place);

        return;
      }
    }

    const views = {

      atlas:renderAtlas,

      catalogue:renderCatalogue,

      scripture:renderScripture,

      journeys:renderJourneys,

      compare:renderCompare,

      distance:renderDistance,

      evidence:renderEvidence,

      glossary:renderGlossary,

      resources:renderResources,

      saved:renderSaved,

      notes:renderNotes

    };

    views[view]?.();
  }

  $("geoCount").textContent =

    profiles.length;

  $("geoJourneyCount").textContent =

    journeys.length;

  root.querySelectorAll(

    "[data-geo-tab]"

  ).forEach(node => {

    node.addEventListener("click",() => {

      selected = null;

      view = node.dataset.geoTab;

      render();
    });
  });

  $("geoClose").addEventListener("click",() => {

    destroyMap();

    observer.disconnect();

    workspace.remove();
  });

  render();

  workspace.scrollIntoView({

    behavior:"smooth",

    block:"start"

  });

  loadDataset();
  
}

function openLiteraryAnalysis(workspace) {
  "use strict";

  const books = [
    ["Genesis",50,"Narrative; genealogy; poetry",
      "1–11: Primeval history | 12–25: Abraham | 25–36: Isaac and Jacob | 37–50: Joseph",
      "Creation, blessing, covenant, family conflict and providence.",
      "Repeated promises, genealogies, narrative cycles and reversals.",
      "Traditionally attributed to Moses; composition and development are debated."],

    ["Exodus",40,"Narrative; law; poetry",
      "1–18: Deliverance from Egypt | 19–24: Sinai covenant | 25–31: Sanctuary instructions | 32–34: Covenant crisis and renewal | 35–40: Tabernacle construction",
      "Deliverance, covenant, divine presence and worship.",
      "Repetition, divine speeches, narrative contrasts and legal collections.",
      "Traditional Mosaic attribution; literary composition is debated."],

    ["Leviticus",27,"Priestly instruction; law; ritual",
      "1–7: Offerings | 8–10: Priesthood | 11–15: Purity | 16: Atonement | 17–26: Holiness instructions | 27: Vows",
      "Holiness, sacrifice, purification and covenant obligations.",
      "Classification, repeated formulas and ritual sequences.",
      "Traditionally Mosaic; scholarly discussion emphasizes priestly composition."],

    ["Numbers",36,"Narrative; census; law; poetry",
      "1–10: Sinai preparations | 11–20: Wilderness struggles | 21–36: Approach to Canaan",
      "Wilderness testing, rebellion, judgment and continuity.",
      "Census lists, travel notices, complaints and poetic oracles.",
      "Traditional Mosaic attribution; compositional history remains debated."],

    ["Deuteronomy",34,"Covenant discourse; law; poetry",
      "1–4: Historical review | 5–11: Covenant exhortation | 12–26: Laws | 27–30: Covenant consequences | 31–34: Moses' final days",
      "Covenant loyalty, remembrance, obedience and succession.",
      "Direct address, historical recollection, blessings and curses.",
      "Presented largely as Moses' speeches; final literary formation is debated."],

    ["Joshua",24,"Historical narrative",
      "1–12: Entry and campaigns | 13–21: Land allotment | 22–24: Covenant and farewell",
      "Land, covenant fidelity and communal identity.",
      "Repeated fulfillment formulas, battle narratives and territorial lists.",
      "Anonymous in its received form; traditional and critical accounts differ."],

    ["Judges",21,"Historical narrative; poetry",
      "1–2: Introduction | 3–16: Judges and deliverers | 17–21: Social and religious disorder",
      "Leadership, apostasy, deliverance and moral deterioration.",
      "Recurring cycles, irony, escalating conflict and repeated refrains.",
      "Anonymous; associated in scholarship with Deuteronomistic traditions."],

    ["Ruth",4,"Short narrative",
      "1: Loss and loyalty | 2: Encounter with Boaz | 3: Threshing floor | 4: Redemption and genealogy",
      "Loyalty, kinship, provision and restoration.",
      "Dialogue, reversal, recurring vocabulary and genealogy.",
      "Anonymous; date and historical setting of composition are debated."],

    ["1 Samuel",31,"Historical narrative; poetry",
      "1–7: Samuel | 8–15: Saul's kingship | 16–31: David and Saul",
      "Kingship, obedience, divine election and leadership.",
      "Character contrasts, speeches, songs and narrative anticipation.",
      "Anonymous composite historical narrative."],

    ["2 Samuel",24,"Historical narrative; poetry",
      "1–10: David's reign and expansion | 11–20: Royal and family crises | 21–24: Concluding collection",
      "Kingship, covenant, wrongdoing and consequences.",
      "Lament, embedded stories, irony and narrative reversal.",
      "Anonymous; literary sources and editorial development are debated."],

    ["1 Kings",22,"Historical narrative; prophetic narrative",
      "1–11: Solomon | 12–16: Divided monarchy | 17–22: Elijah and Ahab",
      "Kingship, worship, covenant failure and prophetic authority.",
      "Regnal formulas, speeches and prophetic fulfillment.",
      "Anonymous; commonly studied within Deuteronomistic history."],

    ["2 Kings",25,"Historical narrative",
      "1–8: Elijah and Elisha | 9–17: Northern kingdom's decline | 18–25: Judah and exile",
      "Judgment, reform, prophecy and national catastrophe.",
      "Regnal evaluations, fulfillment notices and narrative contrasts.",
      "Anonymous; composition and editorial stages are debated."],

    ["1 Chronicles",29,"Genealogy; historical narrative",
      "1–9: Genealogies | 10–29: David and worship preparations",
      "Identity, Davidic kingship, temple and worship.",
      "Genealogical organization, speeches and selective retelling.",
      "Anonymous; commonly associated with the Chronicler."],

    ["2 Chronicles",36,"Historical narrative",
      "1–9: Solomon | 10–28: Judah's kings | 29–36: Reform, decline and exile",
      "Temple, worship, reform and divine judgment.",
      "Selective historical retelling, royal evaluations and speeches.",
      "Anonymous; relationship to Ezra-Nehemiah is debated."],

    ["Ezra",10,"Historical narrative; documents",
      "1–6: Return and temple rebuilding | 7–10: Ezra's mission and reforms",
      "Restoration, worship, law and community identity.",
      "Lists, decrees, letters and first-person material.",
      "Contains material associated with Ezra; final authorship uncertain."],

    ["Nehemiah",13,"Memoir; historical narrative",
      "1–7: Jerusalem's walls | 8–10: Covenant renewal | 11–13: Community organization and reform",
      "Restoration, leadership, prayer and community boundaries.",
      "First-person memoir, lists, prayers and public speeches.",
      "Contains Nehemiah memoir material within an edited work."],

    ["Esther",10,"Court narrative",
      "1–2: Esther becomes queen | 3–7: Threat and reversal | 8–10: Deliverance and Purim",
      "Survival, identity, reversal and political power.",
      "Banquets, irony, delayed disclosure and reversals.",
      "Anonymous; Hebrew and Greek forms differ substantially."],

    ["Job",42,"Wisdom dialogue; poetry; prose",
      "1–2: Prologue | 3–31: Dialogues | 32–37: Elihu | 38–41: Divine speeches | 42: Response and epilogue",
      "Suffering, justice, wisdom and human limitations.",
      "Poetic dialogue, disputation, irony and creation imagery.",
      "Anonymous; composition and dating are debated."],

    ["Psalms",150,"Poetry; prayer; song",
      "1–41: Book I | 42–72: Book II | 73–89: Book III | 90–106: Book IV | 107–150: Book V",
      "Praise, lament, trust, kingship and worship.",
      "Parallelism, metaphor, refrains, acrostics and direct address.",
      "Anthology with multiple attributed and anonymous compositions."],

    ["Proverbs",31,"Wisdom instruction; poetry",
      "1–9: Extended instruction | 10–22:16: Solomonic sayings | 22:17–24:34: Wisdom collections | 25–29: Additional sayings | 30–31: Final collections",
      "Wisdom, discipline, justice, speech and conduct.",
      "Contrast, comparison, numerical sayings and personification.",
      "Several collections with different attributed contributors."],

    ["Ecclesiastes",12,"Wisdom reflection",
      "1–2: Investigation | 3–6: Time and human circumstances | 7–11: Wisdom and uncertainty | 12: Conclusion",
      "Mortality, labor, enjoyment and limits of knowledge.",
      "Refrains, observation, paradox and reflection.",
      "Attributed to Qoheleth within the text; identification with Solomon is debated."],

    ["Song of Solomon",8,"Love poetry",
      "1–2: Desire and encounter | 3–5: Searching and celebration | 6–8: Love and mutual belonging",
      "Love, desire, beauty and longing.",
      "Gardens, repeated invitations, imagery and shifting speakers.",
      "Superscription associates the work with Solomon; authorship and unity are debated."],

    ["Isaiah",66,"Prophecy; poetry; narrative",
      "1–39: Judgment and hope | 40–55: Consolation and restoration | 56–66: Renewed community and future hope",
      "Holiness, judgment, redemption and restoration.",
      "Oracles, symbolic imagery, servant passages and poetic contrasts.",
      "Associated with Isaiah son of Amoz; compositional unity and development are debated."],

    ["Jeremiah",52,"Prophecy; narrative; poetry",
      "1–25: Prophetic warnings | 26–45: Narratives and restoration material | 46–51: National oracles | 52: Historical appendix",
      "Judgment, covenant, exile and restoration.",
      "Symbolic acts, laments, sermons and narrative framing.",
      "Associated with Jeremiah and scribal traditions including Baruch; textual editions differ."],

    ["Lamentations",5,"Lament poetry",
      "1: Jerusalem's desolation | 2: Devastation | 3: Individual and communal suffering | 4: Reversal of fortunes | 5: Communal prayer",
      "Grief, judgment, abandonment and hope.",
      "Acrostic structures, personification and contrasting perspectives.",
      "Anonymous in the Hebrew text; traditionally associated with Jeremiah."],

    ["Ezekiel",48,"Prophecy; vision; symbolic action",
      "1–24: Judgment against Judah | 25–32: National oracles | 33–39: Restoration | 40–48: Temple vision",
      "Divine glory, responsibility, judgment and renewal.",
      "Vision reports, symbolic actions, allegories and repeated formulas.",
      "Associated with Ezekiel; literary development is debated."],

    ["Daniel",12,"Court narrative; apocalypse",
      "1–6: Court narratives | 7–12: Visions",
      "Faithfulness, imperial power and divine sovereignty.",
      "Dreams, symbolic beasts, numerical patterns and visions.",
      "Traditional sixth-century attribution and critical second-century dating differ."],

    ["Hosea",14,"Prophetic poetry",
      "1–3: Marriage and family symbolism | 4–14: Accusation, judgment and restoration",
      "Covenant infidelity, judgment and enduring divine love.",
      "Marriage imagery, metaphor, accusation and poetic reversal.",
      "Associated with Hosea; collection and editing are debated."],

    ["Joel",3,"Prophetic poetry",
      "1: Disaster and lament | 2: Day of the Lord and restoration | 3: Judgment and deliverance",
      "Disaster, repentance, restoration and divine judgment.",
      "Locust imagery, poetic summons and cosmic signs.",
      "Associated with Joel son of Pethuel; date uncertain. Chapter numbering varies."],

    ["Amos",9,"Prophetic poetry; visions",
      "1–2: National oracles | 3–6: Accusations and warnings | 7–9: Visions and conclusion",
      "Justice, worship, responsibility and judgment.",
      "Numerical formulas, rhetorical questions, irony and visions.",
      "Associated with Amos; editorial development is debated."],

    ["Obadiah",1,"Prophetic oracle",
      "1–14: Edom's wrongdoing | 15–21: Judgment and restoration",
      "Pride, betrayal, accountability and divine rule.",
      "Reversal, accusation and prophetic announcement.",
      "Associated with Obadiah; identity and date uncertain."],

    ["Jonah",4,"Prophetic narrative; prayer",
      "1: Flight | 2: Prayer | 3: Nineveh's response | 4: Jonah's objection",
      "Mercy, repentance, divine freedom and human resistance.",
      "Irony, repetition, reversal and rhetorical questions.",
      "Anonymous narrative about Jonah; historical and literary interpretations vary."],

    ["Micah",7,"Prophetic poetry; disputation",
      "1–3: Judgment and leadership failures | 4–5: Hope and restoration | 6–7: Accusation, lament and confidence",
      "Justice, covenant responsibility, judgment and restoration.",
      "Place-name wordplay, courtroom imagery, lament and poetic contrasts.",
      "Associated with Micah of Moresheth; the book's compositional development is debated."],

    ["Nahum",3,"Prophetic poetry",
      "1: Divine judgment and refuge | 2: Nineveh's downfall | 3: Accusation and devastation",
      "Judgment, imperial violence and the downfall of Nineveh.",
      "Battle imagery, taunt, metaphor and rapid poetic movement.",
      "Associated with Nahum the Elkoshite."],

    ["Habakkuk",3,"Prophetic dialogue; prayer",
      "1: Complaint and response | 2: Waiting and woes | 3: Prayer",
      "Justice, violence, waiting and faithfulness.",
      "Dialogue, woes, vision and poetic divine manifestation.",
      "Associated with Habakkuk; relationship of chapter 3 to earlier material is debated."],

    ["Zephaniah",3,"Prophetic poetry",
      "1: Day of the Lord | 2: Nations and humility | 3: Jerusalem and restoration",
      "Judgment, humility and renewal.",
      "Universal imagery, prophetic summons and reversal.",
      "Associated with Zephaniah in the reign of Josiah."],

    ["Haggai",2,"Prophetic discourse",
      "1: Temple rebuilding | 2: Encouragement and further oracles",
      "Worship, priorities, restoration and divine presence.",
      "Dated speeches, rhetorical questions and repeated exhortation.",
      "Associated with Haggai's dated prophetic ministry."],

    ["Zechariah",14,"Prophecy; visions",
      "1–6: Night visions | 7–8: Worship and restoration | 9–14: Further prophetic oracles",
      "Restoration, kingship, worship and future deliverance.",
      "Symbolic visions, interpreting angels and poetic oracles.",
      "Chapters 1–8 are associated with Zechariah; authorship of 9–14 is debated."],

    ["Malachi",4,"Prophetic disputation",
      "1: Worship and divine love | 2: Priests and covenant | 3–4: Judgment and restoration",
      "Covenant fidelity, worship and accountability.",
      "Questions and answers, accusation and disputation.",
      "The name may be personal or titular; authorship uncertain. Numbering varies."],

    ["Matthew",28,"Gospel; narrative; discourse",
      "1–4: Origins and preparation | 5–7: Sermon on the Mount | 8–25: Ministry and teaching | 26–28: Passion and resurrection",
      "Kingdom, fulfillment, discipleship and righteousness.",
      "Fulfillment quotations, discourse blocks and parables.",
      "Traditionally attributed to Matthew; internally anonymous."],

    ["Mark",16,"Gospel narrative",
      "1–8:26: Ministry | 8:27–10:52: Journey and discipleship | 11–16: Jerusalem, passion and resurrection",
      "Messianic identity, suffering and discipleship.",
      "Intercalation, rapid transitions, irony and misunderstanding.",
      "Traditionally attributed to Mark; internally anonymous. Ending has textual variants."],

    ["Luke",24,"Gospel narrative",
      "1–2: Infancy narratives | 3–9:50: Preparation and Galilean ministry | 9:51–19:27: Journey | 19:28–24: Jerusalem and resurrection",
      "Salvation, mercy, reversal and inclusion.",
      "Parables, songs, journey framing and paired narratives.",
      "Traditionally attributed to Luke; shares authorship with Acts."],

    ["John",21,"Gospel; discourse",
      "1: Prologue and opening testimony | 2–12: Signs and ministry | 13–17: Farewell | 18–20: Passion and resurrection | 21: Epilogue",
      "Life, belief, revelation, love and divine identity.",
      "Signs, symbolism, double meanings, misunderstanding and contrasts.",
      "Traditionally attributed to John; relationship to the beloved disciple is debated."],

    ["Acts",28,"Historical narrative; speeches",
      "1–7: Jerusalem | 8–12: Expansion | 13–20: Missionary activity | 21–28: Arrest and Rome",
      "Witness, Spirit, mission and expansion.",
      "Speeches, travel narratives, summaries and parallels with Luke.",
      "Anonymous companion work to Luke; traditionally attributed to Luke."],

    ["Romans",16,"Epistle; theological argument",
      "1–4: Sin and justification | 5–8: Life in Christ | 9–11: Israel | 12–15: Conduct and community | 16: Greetings",
      "Righteousness, grace, faith and communal unity.",
      "Rhetorical questions, objections, scriptural quotations and argument.",
      "Widely accepted as authored by Paul."],

    ["1 Corinthians",16,"Epistle; exhortation",
      "1–4: Divisions | 5–7: Conduct and marriage | 8–14: Community and worship | 15: Resurrection | 16: Conclusion",
      "Unity, holiness, love, worship and resurrection.",
      "Reported questions, analogy, argument and rhetorical contrast.",
      "Widely accepted as authored by Paul."],

    ["2 Corinthians",13,"Epistle; defense; exhortation",
      "1–7: Ministry and reconciliation | 8–9: Collection | 10–13: Defense of apostleship",
      "Weakness, reconciliation, generosity and ministry.",
      "Irony, autobiographical defense, contrasts and appeals.",
      "Pauline authorship accepted; literary unity is debated."],

    ["Galatians",6,"Epistle; polemic",
      "1–2: Apostolic defense | 3–4: Faith and law | 5–6: Freedom and communal life",
      "Faith, promise, freedom and life in the Spirit.",
      "Autobiography, argument, allegory and exhortation.",
      "Widely accepted as authored by Paul."],

    ["Ephesians",6,"Epistle; theological exposition",
      "1–3: Identity and unity | 4–6: Community conduct",
      "Unity, reconciliation, new life and the church.",
      "Extended blessings, body imagery and ethical exhortation.",
      "Attributed to Paul; authorship disputed in modern scholarship."],

    ["Philippians",4,"Epistle; encouragement",
      "1: Gospel partnership | 2: Humility and service | 3: Identity and perseverance | 4: Appeals and gratitude",
      "Joy, humility, perseverance and fellowship.",
      "Exhortation, autobiography, contrasts and elevated Christological language.",
      "Widely accepted as authored by Paul; unity debated by some scholars."],

    ["Colossians",4,"Epistle",
      "1–2: Christ and theological instruction | 3–4: Renewed life and final greetings",
      "Christ's supremacy, maturity and renewed identity.",
      "Cosmic imagery, contrast and ethical instructions.",
      "Attributed to Paul; authorship debated."],

    ["1 Thessalonians",5,"Epistle; encouragement",
      "1–3: Relationship and thanksgiving | 4–5: Conduct, resurrection and expectation",
      "Faithfulness, hope, holiness and communal encouragement.",
      "Thanksgiving, remembrance, reassurance and exhortation.",
      "Widely accepted as authored by Paul."],

    ["2 Thessalonians",3,"Epistle",
      "1: Encouragement | 2: Day of the Lord | 3: Conduct and conclusion",
      "Perseverance, expectation and responsibility.",
      "Eschatological argument, warning and exhortation.",
      "Attributed to Paul; authorship debated."],

    ["1 Timothy",6,"Pastoral epistle",
      "1: Instruction | 2–3: Worship and leadership | 4–6: Ministry and community conduct",
      "Teaching, leadership, piety and responsibility.",
      "Instructions, qualifications, warnings and trustworthy sayings.",
      "Attributed to Paul; authorship disputed."],

    ["2 Timothy",4,"Pastoral epistle; farewell",
      "1: Encouragement | 2: Faithful service | 3: Warnings and Scripture | 4: Final charge",
      "Perseverance, faithful teaching and endurance.",
      "Personal appeal, testimony, metaphors and farewell language.",
      "Attributed to Paul; authorship disputed."],

    ["Titus",3,"Pastoral epistle",
      "1: Leadership | 2: Community instruction | 3: Conduct and conclusion",
      "Sound teaching, grace and good works.",
      "Ethical lists, instructions and theological motivation.",
      "Attributed to Paul; authorship disputed."],

    ["Philemon",1,"Personal epistle",
      "1–7: Greeting and thanksgiving | 8–21: Appeal for Onesimus | 22–25: Conclusion",
      "Reconciliation, kinship and Christian obligation.",
      "Persuasive appeal, tact, wordplay and relational language.",
      "Widely accepted as authored by Paul."],

    ["Hebrews",13,"Homiletic discourse; exhortation",
      "1–4: Christ and faithful response | 5–10: Priesthood and covenant | 11–13: Faith and endurance",
      "Priesthood, covenant, sacrifice and perseverance.",
      "Scriptural exposition, typology, contrasts and warnings.",
      "Anonymous; traditional Pauline attribution is widely questioned."],

    ["James",5,"Wisdom exhortation; epistle",
      "1: Trials and obedience | 2: Favoritism and works | 3: Speech and wisdom | 4: Conflict | 5: Wealth, endurance and prayer",
      "Practical wisdom, integrity, justice and active faith.",
      "Metaphors, proverbial statements and direct exhortation.",
      "Attributed to James; precise identity and authorship debated."],

    ["1 Peter",5,"Epistle; exhortation",
      "1–2: Identity and holiness | 3–4: Conduct and suffering | 5: Leadership and endurance",
      "Hope, suffering, holiness and community identity.",
      "Scriptural imagery, exhortation and household instructions.",
      "Attributed to Peter; authorship debated."],

    ["2 Peter",3,"Epistle; testamentary discourse",
      "1: Growth and testimony | 2: False teachers | 3: Divine judgment and patience",
      "Knowledge, faithfulness, judgment and expectation.",
      "Warnings, historical examples and farewell motifs.",
      "Attributed to Peter; authorship strongly disputed in modern scholarship."],

    ["1 John",5,"Homiletic and epistolary discourse",
      "1–2: Fellowship and obedience | 3–4: Love and discernment | 5: Faith and assurance",
      "Love, truth, fellowship and assurance.",
      "Recurring themes, contrasts and circular development.",
      "Anonymous; traditionally associated with John and Johannine literature."],

    ["2 John",1,"Short epistle",
      "1–3: Greeting | 4–11: Truth, love and warning | 12–13: Conclusion",
      "Truth, love and discernment.",
      "Direct exhortation and contrasting conduct.",
      "Sender identifies himself as the elder; identity debated."],

    ["3 John",1,"Personal epistle",
      "1–8: Gaius and hospitality | 9–12: Diotrephes and Demetrius | 13–15: Conclusion",
      "Hospitality, authority and faithful conduct.",
      "Personal commendation, contrast and criticism.",
      "Sender identifies himself as the elder; identity debated. Verse numbering varies."],

    ["Jude",1,"Epistle; warning",
      "1–4: Purpose | 5–16: Examples and warnings | 17–25: Exhortation and doxology",
      "Faithfulness, discernment and judgment.",
      "Triads, vivid metaphors and Jewish traditional material.",
      "Attributed to Jude, brother of James; identity and authorship debated."],

    ["Revelation",22,"Apocalypse; prophecy; epistle",
      "1–3: Opening vision and churches | 4–5: Heavenly throne | 6–16: Judgment visions | 17–20: Babylon and judgment | 21–22: New creation",
      "Worship, endurance, judgment and divine victory.",
      "Symbolic numbers, visions, recurring sequences and scriptural allusions.",
      "Author identifies himself as John; identification with the apostle is debated."]
  ].map((r,i)=>({
    id:i,
    name:r[0],
    chapters:r[1],
    genre:r[2],
    outline:r[3],
    themes:r[4],
    technique:r[5],
    authorship:r[6]
  }));

  const resources = [
    ["Open Yale Courses — Hebrew Bible",
     "Christine Hayes: historical, literary and canonical approaches.",
     "https://oyc.yale.edu/religious-studies/rlst-145"],

    ["Open Yale Courses — New Testament",
     "Dale B. Martin: early Christian literature and historical interpretation.",
     "https://oyc.yale.edu/religious-studies/rlst-152"],

    ["Posen Library — Biblical Poetry",
     "Hebrew poetic forms, imagery and parallel construction.",
     "https://www.posenlibrary.com/guide/biblical-poetry"],

    ["Oxford Handbook of Biblical Narrative",
     "Tod Linafelt: Poetry and Biblical Narrative. Access may require a subscription.",
     "https://doi.org/10.1093/oxfordhb/9780199967728.013.6"],

    ["Unparalleled Poetry",
     "Emmylou J. Grosser: biblical poetry and prose. Access may require a subscription.",
     "https://doi.org/10.1093/oso/9780190902360.003.0008"],

    ["American Bible Society — Literary Genres",
     "Introductory discussion of different biblical literary forms.",
     "https://www.americanbible.org/engage/bible-resources/articles/different-kinds-of-literature-in-the-bible/"],

    ["Bible Odyssey",
     "Biblical scholarship and educational research associated with the Society of Biblical Literature.",
     "https://www.bibleodyssey.org/"],

    ["STEP Bible",
     "Original-language investigation and translation comparison.",
     "https://www.stepbible.org/"],

    ["Sefaria",
     "Jewish textual traditions, Hebrew Scripture and commentary.",
     "https://www.sefaria.org/"],

    ["NET Bible",
     "Translation notes and textual interpretation.",
     "https://netbible.org/"],

    ["BibleProject",
     "Christian educational introductions to biblical literary design.",
     "https://bibleproject.com/"],

    ["World English Bible",
     "Public-domain English Scripture translation.",
     "https://worldenglish.bible/"]
  ];

  const devices = [
    ["Parallelism","Poetry","Psalm 19:1",
     "Corresponding lines develop related ideas.",
     "The heavens and the firmament form corresponding subjects expressing divine glory.",
     "Parallel lines may expand or intensify meaning rather than simply repeat it."],

    ["Antithetical parallelism","Poetry","Proverbs 15:1",
     "Corresponding expressions establish a contrast.",
     "Gentle and harsh responses are associated with contrasting consequences.",
     "A proverb expresses wisdom rather than an unconditional prediction."],

    ["Progressive parallelism","Poetry","Psalm 29:1–2",
     "Successive lines repeat and develop an expression.",
     "Repeated calls to ascribe glory build toward worship.",
     "Traditional parallelism categories are descriptive and can overlap."],

    ["Acrostic","Poetry","Psalm 119",
     "Successive units follow an alphabetic arrangement.",
     "The Hebrew poem contains 22 alphabetic sections of eight verses each.",
     "The Hebrew alphabetic pattern is usually obscured in translation."],

    ["Metaphor","Figurative language","Psalm 23:1",
     "One subject is understood through the imagery of another.",
     "God is represented as a shepherd who provides and guides.",
     "Not every characteristic of a shepherd is necessarily intended."],

    ["Simile","Figurative language","Psalm 1:3",
     "An explicit comparison between different subjects.",
     "The righteous person is compared with a well-watered tree.",
     "Interpret the comparison within the poem's wisdom framework."],

    ["Personification","Figurative language","Isaiah 55:12",
     "Nonhuman realities receive human-like actions.",
     "Mountains sing and trees clap their hands in the restoration imagery.",
     "Poetic imagery need not describe literal physical actions."],

    ["Hyperbole","Figurative language","Matthew 7:3–5",
     "Deliberate exaggeration emphasizes a point.",
     "A beam in one's eye contrasts with a small object in another's eye.",
     "The figurative contrast exposes disproportionate judgment."],

    ["Metonymy","Figurative language","Luke 16:29",
     "An associated expression stands for something related.",
     "Moses and the prophets represent authoritative scriptural writings.",
     "The intended association must be established from context."],

    ["Synecdoche","Figurative language","Acts 27:37",
     "A part or associated aspect represents the whole.",
     "The Greek expression counting souls refers to persons aboard the ship.",
     "Some classifications overlap with metonymy."],

    ["Wordplay","Rhetoric","Micah 1:10–15",
     "Similar sounds or meanings create literary associations.",
     "Place names participate in prophetic announcements of disaster.",
     "Several associations depend on Hebrew pronunciation and interpretation."],

    ["Rhetorical question","Rhetoric","Amos 3:3–6",
     "A question is used to advance an argument.",
     "A sequence of questions prepares the prophetic explanation.",
     "Examine the expected response rather than treating every question as information-seeking."],

    ["Irony","Narrative","Jonah 1:5–16",
     "A contrast emerges between expectation and actual conduct.",
     "Foreign sailors respond with fear and concern while Jonah initially sleeps.",
     "Irony is identified through narrative contrast, not assumed authorial sarcasm."],

    ["Reversal","Narrative","Esther 7:9–10",
     "An expected outcome is overturned.",
     "Haman experiences the consequence intended for Mordecai.",
     "Reversal describes the narrative arrangement, independently of historical verification."],

    ["Foreshadowing","Narrative","Genesis 37:5–11",
     "An earlier element anticipates later developments.",
     "Joseph's dreams prepare for later scenes involving his brothers.",
     "Distinguish literary anticipation from independently verified prediction."],

    ["Intercalation","Narrative","Mark 5:21–43",
     "One narrative is inserted within another.",
     "The account of the woman with bleeding interrupts Jairus's story.",
     "The relationship between the two stories is interpreted from their shared details."],

    ["Inclusio","Structure","Psalm 8",
     "Corresponding opening and closing material frames a unit.",
     "The opening and ending expressions of praise enclose the central meditation.",
     "A repeated phrase provides evidence for framing but not every proposed boundary."],

    ["Chiasm","Structure","Mark 2:27",
     "Corresponding elements appear in reversed order.",
     "The relation between Sabbath and humanity is presented in reversed arrangement.",
     "Large proposed chiastic structures require stronger evidence than superficial symmetry."],

    ["Refrain","Structure","Psalm 136",
     "A recurring expression organizes a composition.",
     "Each verse repeats an affirmation of divine enduring love.",
     "The refrain's wording varies between English translations."],

    ["Anaphora","Rhetoric","Matthew 5:3–11",
     "Successive statements begin with a repeated expression.",
     "Repeated blessing formulas organize the Beatitudes.",
     "The final blessing shifts toward direct address."],

    ["Catalogue","Structure","Ecclesiastes 3:1–8",
     "An organized series presents related examples.",
     "Paired activities describe contrasting human circumstances.",
     "The list is poetic and should not automatically be treated as moral endorsement."],

    ["Numerical saying","Wisdom","Proverbs 30:18–19",
     "Numbers introduce or arrange a series of observations.",
     "A three-and-four formula introduces four remarkable things.",
     "The formula is a literary convention rather than an arithmetic contradiction."],

    ["Parable","Narrative","Luke 10:25–37",
     "A comparative story invites judgment or understanding.",
     "The Samaritan narrative redirects attention toward acting as a neighbor.",
     "Distinguish contextual interpretation from unrelated allegorical additions."],

    ["Allegory","Figurative language","Galatians 4:21–31",
     "Narrative elements are explicitly related to another conceptual framework.",
     "Paul interprets Sarah and Hagar through a covenantal contrast.",
     "This is Paul's stated interpretive use, not a rule for allegorizing every narrative."],

    ["Typology","Intertextuality","Romans 5:12–21",
     "An earlier figure is related to a later figure through correspondence and contrast.",
     "Paul relates Adam and Christ within his argument.",
     "Distinguish explicit textual typology from later proposed correspondences."],

    ["Quotation","Intertextuality","Matthew 2:5–6",
     "A text incorporates identifiable earlier scriptural material.",
     "Matthew invokes prophetic language concerning Bethlehem.",
     "Compare the wording with Micah 5:2 and possible related scriptural formulations."],

    ["Allusion","Intertextuality","Revelation 13:1–2",
     "A text evokes an earlier passage without a formal quotation.",
     "The beast imagery recalls motifs found in Daniel 7.",
     "Allusions vary in strength and should be supported through specific parallels."],

    ["Symbolic vision","Apocalyptic","Daniel 7:1–14",
     "A reported vision communicates through symbolic imagery.",
     "Beasts and heavenly judgment structure the vision.",
     "Read the interpretation in Daniel 7:15–28 before proposing further identifications."],

    ["Apocalyptic imagery","Apocalyptic","Revelation 12",
     "Cosmic and symbolic representations communicate conflict and divine action.",
     "The woman, dragon and child participate in a visionary narrative.",
     "Interpretations of individual symbols differ across traditions."],

    ["Prophetic disputation","Prophecy","Malachi 1:2–5",
     "Assertion and objection structure prophetic argument.",
     "The declaration of divine love is followed by an anticipated question.",
     "Distinguish the rhetorical representation of the audience from a historical transcript."],

    ["Covenant lawsuit imagery","Prophecy","Micah 6:1–8",
     "Legal imagery organizes an accusation or appeal.",
     "Mountains are summoned as witnesses within the prophetic dispute.",
     "The lawsuit model is a literary interpretation, not necessarily a literal trial."],

    ["Woe oracle","Prophecy","Isaiah 5:8–23",
     "Repeated declarations of woe introduce condemnation.",
     "The sequence identifies destructive forms of social conduct.",
     "Study each oracle within the wider prophetic collection."],

    ["Lament","Poetry","Psalm 13",
     "Complaint and petition express distress.",
     "Repeated questions are followed by appeal and confidence.",
     "Not all biblical laments follow an identical arrangement."],

    ["Doxology","Rhetoric","Romans 11:33–36",
     "An expression of praise concludes or interrupts discourse.",
     "Paul's argument culminates in praise of divine wisdom.",
     "Study its relationship to the preceding argument."],

    ["Genealogy","Structure","Matthew 1:1–17",
     "A structured list establishes ancestry and identity.",
     "The genealogy organizes generations into three stated groups.",
     "Genealogies may be selective; compare their literary purposes."],

    ["Diatribe","Rhetoric","Romans 3:1–8",
     "Argument proceeds through questions and imagined objections.",
     "Paul introduces questions and responses concerning divine faithfulness.",
     "The classification describes rhetorical technique rather than proving an actual dialogue."],

    ["Ethical exhortation","Rhetoric","Romans 12:9–21",
     "Direct instructions encourage particular conduct.",
     "A sequence of appeals describes love and communal behavior.",
     "Connect ethical instructions with the letter's preceding argument."],

    ["Symbolic action","Prophecy","Ezekiel 4:1–3",
     "A described action communicates a prophetic message.",
     "The model of Jerusalem represents the city's threatened siege.",
     "Distinguish the narrated symbolic act from its interpretation."],

    ["Anthropomorphism","Figurative language","Isaiah 59:1",
     "Human bodily language describes divine action or capacity.",
     "The divine hand and ear represent ability to save and hear.",
     "The imagery should not settle broader theological questions independently."],

    ["Merism","Figurative language","Genesis 1:1",
     "Complementary terms express a comprehensive whole.",
     "Heaven and earth can function together as an expression of the created totality.",
     "Interpret the expression within its immediate cosmological context."]
  ];

  const studies = [
    {
      book:"Genesis",
      chapter:1,
      title:"Creation and literary ordering",
      units:[
        ["1:1–2","Opening conditions"],
        ["1:3–13","Days one through three"],
        ["1:14–31","Days four through six"],
        ["2:1–3","Completion and seventh day"]
      ],
      observations:[
        "Recurring divine speech introduces creative acts.",
        "Repeated evaluation and temporal formulas organize the account.",
        "Correspondences between the first and second groups of three days are often identified."
      ],
      caution:"The literary arrangement does not by itself settle questions concerning chronology, historical interpretation or cosmology.",
      source:resources[0][2]
    },
    {
      book:"Exodus",
      chapter:15,
      title:"The Song of the Sea",
      units:[
        ["15:1–12","Celebration of deliverance"],
        ["15:13–18","Guidance, expectation and reign"],
        ["15:19–21","Narrative transition and Miriam"]
      ],
      observations:[
        "Poetic language celebrates events narrated in Exodus 14.",
        "Divine warrior imagery expresses victory.",
        "Repeated vocabulary and parallel clauses intensify praise."
      ],
      caution:"The relationship between the poem's date and the surrounding narrative is debated.",
      source:resources[2][2]
    },
    {
      book:"Psalms",
      chapter:23,
      title:"Shepherd and host imagery",
      units:[
        ["23:1–3","Provision and guidance"],
        ["23:4","Danger and divine presence"],
        ["23:5–6","Hospitality and continuing confidence"]
      ],
      observations:[
        "Shepherd imagery shapes the opening portion.",
        "Direct address appears in the declaration of divine presence.",
        "Hospitality imagery develops the theme of protection and provision."
      ],
      caution:"The proposed divisions are analytical rather than manuscript headings.",
      source:resources[2][2]
    },
    {
      book:"Micah",
      chapter:1,
      title:"Judgment, geography and prophetic wordplay",
      units:[
        ["1:1","Prophetic superscription"],
        ["1:2–4","Universal summons and divine appearance"],
        ["1:5–7","Accusation and judgment of Samaria"],
        ["1:8–9","Prophetic lament and approaching disaster"],
        ["1:10–15","Place-name wordplay and local catastrophe"],
        ["1:16","Concluding summons to mourning"]
      ],
      observations:[
        "The superscription locates the prophetic collection in relation to Judahite kings and the cities Samaria and Jerusalem.",
        "The opening summons expands the audience beyond a single locality.",
        "Mountain and valley imagery conveys the overwhelming character of divine judgment.",
        "The accusation in verse 5 links the announced judgment to covenant wrongdoing.",
        "Verse 8 introduces first-person lament, shifting from proclamation toward mourning.",
        "The sequence of towns uses sound associations and wordplay that are difficult to reproduce fully in English.",
        "In verse 10, the association between Beth-le-aphrah and dust contributes to the mourning imagery.",
        "In verse 14, Achzib participates in imagery of deception or disappointment.",
        "The final summons to mourning presents the loss of children through exile."
      ],
      caution:"Several Hebrew wordplays and site identifications are debated. The poetic sequence should not automatically be reconstructed as a precise military or travel itinerary.",
      source:"https://oyc.yale.edu/religious-studies/rlst-145/lecture-18"
    },
    {
      book:"Micah",
      chapter:6,
      title:"Covenant accusation and ethical response",
      units:[
        ["6:1–5","Dispute and historical recollection"],
        ["6:6–8","Questions concerning worship and conduct"],
        ["6:9–16","Accusation and consequences"]
      ],
      observations:[
        "The opening employs legal imagery.",
        "Historical recollection precedes questions about acceptable worship.",
        "Increasingly extravagant offerings appear in the rhetorical sequence.",
        "Verse 8 provides an ethical response centered on justice, kindness and humility."
      ],
      caution:"The passage's rhetorical critique should not be reduced to a universal rejection of Israelite ritual.",
      source:resources[0][2]
    },
    {
      book:"Jonah",
      chapter:4,
      title:"Irony and the concluding question",
      units:[
        ["4:1–4","Jonah's objection"],
        ["4:5–8","Plant, worm and wind"],
        ["4:9–11","Dialogue and final question"]
      ],
      observations:[
        "Jonah's anger contrasts with Nineveh's deliverance.",
        "The plant episode creates a comparison between Jonah's concern and divine concern.",
        "The narrative concludes with a question rather than a reported response from Jonah."
      ],
      caution:"Genre and historical interpretation are debated; the narrative's rhetorical effects remain open to textual examination.",
      source:resources[0][2]
    },
    {
      book:"Matthew",
      chapter:5,
      title:"The opening of the Sermon on the Mount",
      units:[
        ["5:1–2","Narrative introduction"],
        ["5:3–12","Beatitudes"],
        ["5:13–16","Salt and light"],
        ["5:17–20","Law and fulfillment"],
        ["5:21–48","Instruction and contrasting formulations"]
      ],
      observations:[
        "Recurring blessing formulas establish a recognizable pattern.",
        "Salt and light provide images of discipleship.",
        "Repeated formulations organize the ethical teaching."
      ],
      caution:"The relationship between Jesus' teaching and Torah requires attention to Jewish historical context and the Gospel's argument.",
      source:resources[1][2]
    },
    {
      book:"Mark",
      chapter:5,
      title:"Interwoven healing narratives",
      units:[
        ["5:1–20","Gerasene narrative"],
        ["5:21–24","Jairus's request"],
        ["5:25–34","The woman with bleeding"],
        ["5:35–43","Return to Jairus's household"]
      ],
      observations:[
        "The woman's narrative interrupts and delays the resolution of Jairus's request.",
        "Both stories develop themes of fear, faith and restoration.",
        "The repeated reference to twelve years connects the accounts."
      ],
      caution:"Literary correspondence does not establish that every narrative detail is symbolic.",
      source:resources[1][2]
    },
    {
      book:"Luke",
      chapter:15,
      title:"Loss, recovery and celebration",
      units:[
        ["15:1–2","Narrative setting"],
        ["15:3–7","Lost sheep"],
        ["15:8–10","Lost coin"],
        ["15:11–32","Father and two sons"]
      ],
      observations:[
        "Three narratives develop recurring motifs of loss and recovery.",
        "Celebration accompanies recovery.",
        "The final narrative introduces the older son's resistance and an unresolved appeal."
      ],
      caution:"The introductory criticism of Jesus provides essential context for the parables.",
      source:resources[1][2]
    },
    {
      book:"John",
      chapter:1,
      title:"The prologue and testimony",
      units:[
        ["1:1–5","Word, creation and life"],
        ["1:6–13","Witness and reception"],
        ["1:14–18","Incarnation and revelation"],
        ["1:19–34","John's testimony"],
        ["1:35–51","Early disciples"]
      ],
      observations:[
        "The opening language evokes Genesis.",
        "Light and darkness establish recurring motifs.",
        "The prologue introduces theological concepts developed throughout the Gospel.",
        "Titles and testimonies shape the reader's understanding of Jesus."
      ],
      caution:"The poetic arrangement of the prologue and possible earlier compositional sources remain debated.",
      source:resources[1][2]
    },
    {
      book:"Romans",
      chapter:8,
      title:"Argument, assurance and rhetorical culmination",
      units:[
        ["8:1–11","Life in the Spirit"],
        ["8:12–17","Adoption and inheritance"],
        ["8:18–30","Suffering and hope"],
        ["8:31–39","Concluding assurance"]
      ],
      observations:[
        "Contrasts between flesh and Spirit contribute to the argument.",
        "Family and inheritance language describes believers' relationship to God.",
        "Creation is represented through the imagery of groaning.",
        "Rhetorical questions lead toward the concluding assurance."
      ],
      caution:"Interpretation of individual theological terms requires the wider context of Romans 5–8.",
      source:resources[1][2]
    },
    {
      book:"1 Corinthians",
      chapter:13,
      title:"Love within Paul's discussion of spiritual gifts",
      units:[
        ["13:1–3","Gifts without love"],
        ["13:4–7","Characteristics of love"],
        ["13:8–13","Endurance and maturity"]
      ],
      observations:[
        "Conditional statements expose the inadequacy of impressive actions without love.",
        "A sequence of positive and negative descriptions defines love's conduct.",
        "Childhood, maturity and imperfect perception function as comparative imagery."
      ],
      caution:"Chapters 12 and 14 establish the communal and spiritual-gifts context of this passage.",
      source:resources[1][2]
    },
    {
      book:"Revelation",
      chapter:21,
      title:"New creation and symbolic city",
      units:[
        ["21:1–8","New creation"],
        ["21:9–21","Vision and description of the city"],
        ["21:22–27","Divine presence and inhabitants"]
      ],
      observations:[
        "New creation imagery recalls earlier prophetic traditions.",
        "The city is introduced through bride imagery.",
        "Measurements, precious materials and symbolic numbers contribute to the visionary description.",
        "The absence of a temple emphasizes direct divine presence."
      ],
      caution:"Interpretations of the city's physical and symbolic characteristics vary among theological traditions.",
      source:resources[1][2]
    }
  ];

  const methods = [
    ["Textual criticism",
     "Investigate differences among textual witnesses before drawing conclusions from disputed wording."],

    ["Source criticism",
     "Examine possible written sources and compositional relationships. Reconstructed sources remain hypotheses."],

    ["Form criticism",
     "Identify smaller literary forms and investigate their possible historical or social functions."],

    ["Redaction criticism",
     "Study how inherited material may have been selected, arranged or modified."],

    ["Narrative criticism",
     "Examine plot, characterization, setting, perspective, conflict and reader expectations."],

    ["Rhetorical criticism",
     "Investigate how language, arrangement and argument persuade or influence an audience."],

    ["Canonical criticism",
     "Examine literary meaning within the received form and wider scriptural collection."],

    ["Intertextual analysis",
     "Investigate quotations, echoes, allusions and relationships between texts."],

    ["Discourse analysis",
     "Examine how clauses, sentences and larger units form coherent communication."],

    ["Socio-literary analysis",
     "Investigate relationships between literary representation and social or cultural settings."],

    ["Reception history",
     "Examine how readers and communities have interpreted the text across different periods."],

    ["Close reading",
     "Attend to actual wording, repetition, contrast, sequence and contextual relationships."]
  ];

     // DESERTBIBLE — Unified Literary Analysis database

  const database = window.DesertBibleDatabase;

  if (database) {

    function laRegister(record) {
      if (!database.get(record.id)) {
        database.register({
          category: "Literary analysis",
          ...record
        });
      }
    }

    function laSlug(value) {
      return String(value)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    }

    // All 66 biblical book profiles

    books.forEach(book => {
      laRegister({
        id: `LA-BOOK-${laSlug(book.name)}`,
        title: `${book.name} — Literary analysis`,

        description: [
          `Chapters: ${book.chapters}`,
          `Literary genres: ${book.genre}`,
          `Book structure: ${book.outline}`,
          `Major themes: ${book.themes}`,
          `Literary techniques: ${book.technique}`,
          `Authorship: ${book.authorship}`
        ].join("\n\n"),

        significance: book.themes,
        limitations: book.authorship,
        evidenceType: "Editorial literary analysis",
        passages: [book.name],
        citations: []
      });
    });

    // Literary and rhetorical devices

    devices.forEach(device => {
      laRegister({
        id: `LA-DEVICE-${laSlug(device[0])}`,
        title: device[0],

        description: [
          `Classification: ${device[1]}`,
          `Definition: ${device[3]}`,
          `Biblical example: ${device[2]}`,
          `Literary observation: ${device[4]}`
        ].join("\n\n"),

        significance: device[4],
        limitations: device[5],
        evidenceType: "Literary device",
        passages: [device[2]],
        citations: []
      });
    });

    // Passage-specific literary studies

    studies.forEach(study => {

      const source = resources.find(
        resource => resource[2] === study.source
      );

      laRegister({
        id: `LA-STUDY-${laSlug(study.book)}-${study.chapter}`,

        title: `${study.book} ${study.chapter} — ${study.title}`,

        description: [
          "Literary structure:",
          ...study.units.map(unit =>
            `${unit[0]} — ${unit[1]}`
          ),
          "",
          "Literary observations:",
          ...study.observations
        ].join("\n"),

        significance:
          study.observations.join("\n"),

        limitations: study.caution,
        evidenceType: "Passage-specific literary analysis",

        passages: [
          `${study.book} ${study.chapter}`,
          ...study.units.map(unit =>
            `${study.book} ${unit[0]}`
          )
        ],

        citations: source
          ? [{
              title: source[0],
              url: source[2]
            }]
          : []
      });
    });

    // Scholarly research methods

    methods.forEach(method => {
      laRegister({
        id: `LA-METHOD-${laSlug(method[0])}`,
        title: method[0],
        description: method[1],

        evidenceType: "Literary research methodology",

        limitations:
          "A research method is an analytical framework, not independent proof of a historical or theological conclusion.",

        passages: [],
        citations: []
      });
    });

    // Scholarly resource directory

    resources.forEach(resource => {
      laRegister({
        id: `LA-RESOURCE-${laSlug(resource[0])}`,
        title: resource[0],
        description: resource[1],

        evidenceType: "Research resource",

        limitations:
          "A general research resource does not independently substantiate every literary interpretation.",

        passages: [],

        citations: [{
          title: resource[0],
          url: resource[2]
        }]
      });
    });

  }

  // END — Unified Literary Analysis database

  const root = document.createElement("div");
if (workspace === null) return;
  root.className = "dbla";

  workspace.replaceChildren(root);

  root.innerHTML = `
  <style>
    .dbla{
      color:#f1efe7;
      line-height:1.7;
      font-size:15px;
    }
    .dbla *{box-sizing:border-box}
    .dbla h2,.dbla h3,.dbla h4{
      color:#e0c38a;
      margin-top:0;
    }
    .dbla .laHero{
      padding:30px;
      border:1px solid #806944;
      border-radius:18px;
      background:radial-gradient(
        ellipse at top right,
        #96754155,transparent 65%
      ),linear-gradient(135deg,#28261e,#141512);
    }
    .dbla .laHero h2{
      font:clamp(32px,6vw,54px) Georgia,serif;
      margin:12px 0;
    }
    .dbla .laEyebrow{
      color:#c9aa70;
      letter-spacing:3px;
      font-size:11px;
      text-transform:uppercase;
    }
    .dbla .laGrid{
      display:grid;
      grid-template-columns:repeat(
        auto-fit,minmax(min(240px,100%),1fr)
      );
      gap:12px;
      margin:15px 0;
    }
    .dbla .laStats{
      display:grid;
      grid-template-columns:repeat(
        auto-fit,minmax(125px,1fr)
      );
      gap:10px;
      margin-top:20px;
    }
    .dbla .laStat,.dbla .laCard{
      background:#20211d;
      border:1px solid #504633;
      border-radius:12px;
      padding:16px;
      min-width:0;
      overflow-wrap:anywhere;
    }
    .dbla .laStat strong{
      display:block;
      font-size:28px;
      color:#e0c38a;
    }
    .dbla .laPanel{
      margin-top:18px;
      background:#191a17;
      border:1px solid #34352e;
      border-radius:14px;
      padding:20px;
    }
    .dbla .laActions{
      display:flex;
      flex-wrap:wrap;
      align-items:center;
      gap:9px;
      margin:14px 0;
    }
    .dbla button,.dbla input,
    .dbla select,.dbla textarea{
      background:#27271f;
      color:#f1efe7;
      border:1px solid #5b503a;
      border-radius:8px;
      padding:10px 13px;
      font:inherit;
    }
    .dbla input,.dbla textarea,.dbla select{
      width:100%;
    }
    .dbla textarea{
      min-height:200px;
      resize:vertical;
    }
    .dbla button{cursor:pointer}
    .dbla button:hover,.dbla button:focus-visible{
      border-color:#e0c38a;
      background:#403627;
    }
    .dbla button:disabled{
      opacity:.4;
      cursor:default;
    }
    .dbla .laActive{
      background:#55452d;
      border-color:#d5b77a;
    }
    .dbla .laMuted{color:#aaa99e}
    .dbla .laTag{
      display:inline-block;
      color:#e0c38a;
      background:#30291e;
      border:1px solid #68583a;
      border-radius:20px;
      padding:4px 10px;
      font-size:12px;
      margin:3px;
    }
    .dbla .laWarning{
      background:#332b20;
      padding:13px;
      border-left:3px solid #c9aa70;
      border-radius:6px;
      margin:15px 0;
    }
    .dbla .laVerse{
      display:block;
      width:100%;
      text-align:left;
      background:transparent;
      border:0;
      border-bottom:1px solid #34352e;
      border-radius:0;
      padding:12px 6px;
      font-family:Georgia,serif;
      font-size:17px;
    }
    .dbla .laVerse strong{
      color:#c9aa70;
      margin-right:10px;
      font-size:12px;
    }
    .dbla .laSelected{
      background:#453a27;
      border-left:3px solid #c9aa70;
      padding-left:10px;
    }
    .dbla .laUnit{
      border-left:2px solid #c9aa70;
      background:#24231d;
      padding:12px 16px;
      margin:10px 0;
      border-radius:0 8px 8px 0;
    }
    .dbla .laUnit small{
      color:#c9aa70;
      display:block;
      margin-bottom:4px;
    }
    .dbla .laText{
      font:17px/1.85 Georgia,serif;
    }
    .dbla .laHighlight{
      color:#151510;
      background:#d5b77a;
      border-radius:2px;
    }
    .dbla a{
      color:#e0c38a;
      overflow-wrap:anywhere;
    }
    .dbla label{
      display:block;
      font-size:12px;
      color:#c9aa70;
      margin-bottom:4px;
    }
    .dbla .laEntry{
      padding:14px 0;
      border-bottom:1px solid #34352e;
    }
    .dbla .laProgress{
      height:7px;
      background:#34352e;
      border-radius:5px;
      overflow:hidden;
      margin:6px 0;
    }
    .dbla .laProgress div{
      height:100%;
      background:#c9aa70;
    }
    @media(max-width:650px){
      .dbla .laHero{padding:20px 16px}
      .dbla .laPanel{padding:13px}
      .dbla .laGrid{grid-template-columns:1fr}
    }
  </style>

  <section class="laHero">

    <div class="laEyebrow">
      DesertBible • Biblical Literary Studies
    </div>

    <h2>Literary Analysis</h2>

    <p>
      Investigate the literary architecture,
      language, symbolism and rhetorical
      design of Scripture.
    </p>

    <div class="laStats">

      <div class="laStat">
        <strong>66</strong>
        Biblical books
      </div>

      <div class="laStat">
        <strong id="laChapterCount"></strong>
        Accessible chapters
      </div>

      <div class="laStat">
        <strong id="laDeviceCount"></strong>
        Literary techniques
      </div>

      <div class="laStat">
        <strong id="laStudyCount"></strong>
        Detailed passage studies
      </div>

    </div>

  </section>

  <section class="laPanel">

    <div class="laActions">

      <button data-la-tab="reader">
        Passage analysis
      </button>

      <button data-la-tab="books">
        Book introductions
      </button>

      <button data-la-tab="genres">
        Literary genres
      </button>

      <button data-la-tab="devices">
        Literary techniques
      </button>

      <button data-la-tab="studies">
        Detailed studies
      </button>

      <button data-la-tab="methods">
        Research methodologies
      </button>

      <button data-la-tab="resources">
        Academic resources
      </button>

      <button data-la-tab="saved">
        Saved research
      </button>

      <button data-la-tab="notes">
        Research notebook
      </button>

    </div>

    <div id="laOutput"></div>

  </section>

  <section class="laPanel">

    <h3>Research Integrity</h3>

    <p>
      Literary observations, historical claims,
      proposed structures and theological
      interpretations are distinct categories
      of research.
    </p>

    <p class="laWarning">
      Computational word counts do not establish
      authorial intention. Literary symmetry,
      symbolism and proposed intertextual
      connections require contextual evidence.
    </p>

    <p class="laMuted">
      Book outlines and passage studies are
      DesertBible editorial analyses.
      Scripture supplied through Bible API
      using public-domain translations.
    </p>

    <button id="laClose">
      Close Literary Analysis
    </button>

  </section>
  `;

  const $ = id => root.querySelector("#"+id);

  const output = $("laOutput");

  const storageKey =
    "DesertBible.literaryAnalysis.v1";

  let store = {
    bookmarks:[],
    notes:{}
  };

  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    store.bookmarks =
      Array.isArray(saved.bookmarks)
      ? saved.bookmarks : [];

    store.notes =
      saved.notes &&
      typeof saved.notes === "object"
      ? saved.notes : {};

  } catch(error) {
    console.warn(error);
  }

  let tab = "reader";

  let bookIndex = 32;

  let chapter = 1;

  let verse = 0;

  let translation = "web";

  let passage = [];

  let loadedReference = "";

  let highlight = "";

  let loadSequence = 0;

  let noteReference = "";

  const cache = new Map();

  const stopWords = new Set(
    ("a an the and or but of to in on for " +
    "with by from at is are was were be " +
    "been being that this these those it " +
    "its he she they them his her their " +
    "we you your our i me my as so not " +
    "have has had will shall would should " +
    "can could which who what when where " +
    "there then unto upon thy thee thou " +
    "ye thine").split(/\s+/)
  );

  function el(tag,text="",cls=""){
    const node = document.createElement(tag);
    node.textContent = text;
    if(cls) node.className = cls;
    return node;
  }

  function btn(text,action){
    const node = el("button",text);
    node.type = "button";
    node.addEventListener("click",action);
    return node;
  }

  function link(text,url){
    const node = el("a",text);
    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
    return node;
  }

  function option(value,text){
    const node = el("option",text);
    node.value = value;
    return node;
  }

  function actions(parent,children){
    const row = el("div","","laActions");
    row.append(...children);
    parent.appendChild(row);
    return row;
  }

  function field(parent,title,value){
    parent.append(
      el("h4",title),
      el("p",value)
    );
  }

  function labeled(title,node){
    const wrapper = el("div");
    const label = el("label",title);
    const id = "la-field-" +
      Math.random().toString(36).slice(2);
    node.id = id;
    label.htmlFor = id;
    wrapper.append(label,node);
    return wrapper;
  }

  function currentBook(){
    return books[bookIndex];
  }

  function reference(full=false){
    return currentBook().name+" "+chapter+
      (!full && verse ? ":"+verse : "");
  }

  function persist(){
    try {
      localStorage.setItem(
        storageKey,JSON.stringify(store)
      );
      return true;
    } catch(error){
      return false;
    }
  }

  function download(text,name){
    const blob = new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );
  }

  async function copy(text){
    try{
      await navigator.clipboard.writeText(text);
      alert("Research copied.");
    }catch(error){
      download(
        text,
        "DesertBible-literary-research.txt"
      );
    }
  }

  function saveResearch(title,text){
    const id = title;

    const existing = store.bookmarks.findIndex(
      item=>item.id===id
    );

    if(existing>=0){
      store.bookmarks[existing] = {
        id,title,text
      };
    }else{
      store.bookmarks.push({id,title,text});
    }

    alert(
      persist()
      ? "Research saved."
      : "Browser storage unavailable. Export your research."
    );
  }

  function bookSelect(){
    const node = el("select");

    books.forEach((book,index)=>{
      node.appendChild(
        option(String(index),book.name)
      );
    });

    node.value = String(bookIndex);

    return node;
  }

  function chapterSelect(){
    const node = el("select");

    for(let i=1;i<=currentBook().chapters;i++){
      node.appendChild(
        option(String(i),"Chapter "+i)
      );
    }

    node.value = String(chapter);

    return node;
  }

  function scriptureLink(ref){
    return "https://www.biblegateway.com/passage/?search="+
      encodeURIComponent(ref)+"&version=KJV";
  }

  function stepLink(ref){
    return "https://www.stepbible.org/?q="+
      encodeURIComponent("reference="+ref);
  }

  function tokenize(text){
    return (
      text.toLowerCase()
      .match(/[a-z]+(?:'[a-z]+)?/g) || []
    );
  }

  function frequencies(text){
    const map = new Map();

    tokenize(text).forEach(word=>{
      if(word.length<3 || stopWords.has(word)){
        return;
      }
      map.set(word,(map.get(word)||0)+1);
    });

    return [...map.entries()]
      .sort((a,b)=>b[1]-a[1] ||
        a[0].localeCompare(b[0]));
  }

  function repeatedPhrases(rows){
    const counts = new Map();

    rows.forEach(row=>{
      const words = tokenize(row.text);

      for(let i=0;i<=words.length-3;i++){
        const parts = words.slice(i,i+3);

        if(parts.every(
          word=>stopWords.has(word)
        )) continue;

        const phrase = parts.join(" ");

        if(!counts.has(phrase)){
          counts.set(phrase,new Set());
        }

        counts.get(phrase).add(row.verse);
      }
    });

    return [...counts.entries()]
      .filter(([,refs])=>refs.size>1)
      .sort((a,b)=>b[1].size-a[1].size)
      .slice(0,12);
  }

  function renderHighlighted(parent,text,term){

    if(!term){
      parent.appendChild(
        document.createTextNode(text)
      );
      return;
    }

    const safe = term.replace(
      /[.*+?^\${}()|[\]\\]/g,"\\$&"
    );

    const regex = new RegExp(
      "\\b("+safe+")\\b","gi"
    );

    const parts = text.split(regex);

    parts.forEach((part,index)=>{

      if(index%2===1){

        parent.appendChild(
          el("mark",part,"laHighlight")
        );

      }else{

        parent.appendChild(
          document.createTextNode(part)
        );
      }
    });
  }

  async function getPassage(ref,edition){

    const key = edition+":"+ref;

    if(cache.has(key)){
      return cache.get(key);
    }

    const controller =
      new AbortController();

    const timeout = setTimeout(
      ()=>controller.abort(),20000
    );

    try{

      const response = await fetch(
        "https://bible-api.com/"+
        encodeURIComponent(ref)+
        "?translation="+edition,
        {signal:controller.signal}
      );

      if(!response.ok){
        throw new Error(
          "Scripture service HTTP "+response.status
        );
      }

      const data = await response.json();

      if(!Array.isArray(data.verses) ||
         !data.verses.length){
        throw new Error(
          "No Scripture verses returned"
        );
      }

      const rows = data.verses.map(v=>({
        verse:Number(v.verse),
        text:String(v.text||"").trim()
      }));

      cache.set(key,rows);

      return rows;

    }finally{
      clearTimeout(timeout);
    }
  }

  function bookReport(book){
    return [
      "DESERTBIBLE — BOOK LITERARY ANALYSIS",
      book.name,
      "Genre: "+book.genre,
      "Authorship: "+book.authorship,
      "Outline: "+book.outline,
      "Themes: "+book.themes,
      "Techniques: "+book.technique,
      "",
      "Editorial outline; literary divisions are interpretive.",
      "Research references:",
      book.id<39
        ? resources[0][2]
        : resources[1][2]
    ].join("\n");
  }

  function studyReport(study){
    return [
      "DESERTBIBLE — DETAILED LITERARY STUDY",
      study.book+" "+study.chapter,
      study.title,
      "",
      "PROPOSED LITERARY STRUCTURE",
      ...study.units.map(
        unit=>unit.join(" — ")
      ),
      "",
      "TEXTUAL OBSERVATIONS",
      ...study.observations.map(
        (point,i)=>(i+1)+". "+point
      ),
      "",
      "INTERPRETIVE LIMITATIONS",
      study.caution,
      "",
      "Further research:",
      study.source,
      "Editorial analysis by DesertBible."
    ].join("\n");
  }

  function addStudy(parent,study){

    const card = el("article","","laCard");

    card.append(
      el("span",
        study.book+" "+study.chapter,
        "laTag"
      ),
      el("h3",study.title),
      el("h4","Proposed literary structure")
    );

    study.units.forEach(([ref,title])=>{
      const unit = el("div","","laUnit");
      unit.append(
        el("small",ref),
        el("strong",title)
      );
      card.appendChild(unit);
    });

    card.appendChild(
      el("h4","Close-reading observations")
    );

    const list = el("ol");

    study.observations.forEach(point=>{
      list.appendChild(el("li",point));
    });

    card.append(
      list,
      el("h4","Interpretive limitations"),
      el("p",study.caution,"laWarning"),
      link("Further scholarly research",study.source),
      el("p","DesertBible editorial analysis.","laMuted")
    );

    const text = studyReport(study);

    actions(card,[
      btn("Save study",()=>saveResearch(
        study.book+" "+study.chapter+
        " — "+study.title,text
      )),
      btn("Copy study",()=>copy(text)),
      btn("Download study",()=>download(
        text,"DesertBible-literary-study.txt"
      )),
      btn("Read passage",()=>{
        bookIndex = books.findIndex(
          b=>b.name===study.book
        );
        chapter = study.chapter;
        verse = 0;
        tab = "reader";
        render();
      })
    ]);

    parent.appendChild(card);
  }

  async function renderReader(){

    const sequence = ++loadSequence;

    const book = currentBook();

    const ref = reference(true);

    output.append(
      el("h3","Interactive Passage Analysis"),
      el("p",
        "Read Scripture, select individual verses, examine recurring language and investigate its literary context."
      )
    );

    const b = bookSelect();

    const c = chapterSelect();

    const t = el("select");

    [
      ["web","World English Bible"],
      ["kjv","King James Version"],
      ["asv","American Standard Version"]
    ].forEach(([value,title])=>{
      t.appendChild(option(value,title));
    });

    t.value = translation;

    const controls = el("div","","laGrid");

    controls.append(
      labeled("Biblical book",b),
      labeled("Chapter",c),
      labeled("Translation",t)
    );

    output.appendChild(controls);

    b.addEventListener("change",()=>{
      bookIndex = Number(b.value);
      chapter = 1;
      verse = 0;
      highlight = "";
      render();
    });

    c.addEventListener("change",()=>{
      chapter = Number(c.value);
      verse = 0;
      highlight = "";
      render();
    });

    t.addEventListener("change",()=>{
      translation = t.value;
      highlight = "";
      render();
    });

    const previous = btn(
      "Previous chapter",()=>{
        if(chapter>1){
          chapter--;
        }else if(bookIndex>0){
          bookIndex--;
          chapter=currentBook().chapters;
        }
        verse=0;
        highlight="";
        render();
      }
    );

    previous.disabled =
      bookIndex===0 && chapter===1;

    const next = btn(
      "Next chapter",()=>{
        if(chapter<currentBook().chapters){
          chapter++;
        }else if(bookIndex<books.length-1){
          bookIndex++;
          chapter=1;
        }
        verse=0;
        highlight="";
        render();
      }
    );

    next.disabled =
      bookIndex===books.length-1 &&
      chapter===currentBook().chapters;

    actions(output,[
      previous,next,
      link("Original-language research",
        stepLink(ref)),
      link("External Scripture reader",
        scriptureLink(ref))
    ]);

    const reader = el("section","","laCard");

    const heading = el("h2",ref);

    const status = el(
      "p","Loading Scripture…","laMuted"
    );

    status.setAttribute("role","status");

    reader.append(heading,status);

    output.appendChild(reader);

    const analysis = el("section","","laPanel");

    output.appendChild(analysis);

    try{

      const rows = await getPassage(
        ref,translation
      );

      if(sequence!==loadSequence ||
         !root.isConnected ||
         !reader.isConnected) return;

      passage = rows;

      loadedReference = ref;

      if(!rows.some(v=>v.verse===verse)){
        verse=0;
      }

      status.textContent =
        rows.length+" verses • "+

        ({
          web:"World English Bible",
          kjv:"King James Version",
          asv:"American Standard Version"
        })[translation];

      const verses = el("div");

      reader.appendChild(verses);

      const verseHeading = el("h3","");

      const verseDetail = el("div");

      const selectedPanel = el(
        "section","","laPanel"
      );

      selectedPanel.append(
        verseHeading,verseDetail
      );

      function drawVerses(){

        verses.replaceChildren();

        rows.forEach(row=>{

          const button = btn("",()=>{
            verse = row.verse;
            drawVerses();
            drawSelection();
          });

          button.className =
            "laVerse"+
            (row.verse===verse
              ? " laSelected":"");

          button.setAttribute(
            "aria-pressed",
            String(row.verse===verse)
          );

          button.appendChild(
            el("strong",String(row.verse))
          );

          renderHighlighted(
            button,row.text,highlight
          );

          verses.appendChild(button);
        });
      }

      function drawSelection(){

        verseHeading.textContent =
          verse
          ? ref+":"+verse
          : ref+" — Selected passage";

        verseDetail.replaceChildren();

        const text = verse
          ? rows.find(row=>row.verse===verse)?.text
          : rows.map(row=>row.text).join(" ");

        verseDetail.append(
          el("p",text||"","laText"),
          el("h4","Verse-level research questions"),
          el("p",
            "Who speaks? Who is addressed? What precedes and follows this statement? Is it narrative, poetry, argument or another literary form? What relationship does it have to the chapter's larger movement?"
          )
        );

        const researchText = [
          reference(),
          "Translation: "+translation.toUpperCase(),
          text,
          "",
          "Book context:",
          book.themes,
          "Literary techniques:",
          book.technique,
          "Read within surrounding context."
        ].join("\n");

        actions(verseDetail,[
          btn("Whole chapter",()=>{
            verse=0;
            drawVerses();
            drawSelection();
          }),
          btn("Bookmark passage",()=>{
            saveResearch(
              reference()+" — "+translation,
              researchText
            );
          }),
          btn("Copy passage",()=>copy(text||"")),
          btn("Open research notebook",()=>{
            noteReference=reference();
            tab="notes";
            render();
          }),
          link("Investigate original language",
            stepLink(reference()))
        ]);
      }

      drawVerses();

      drawSelection();

      reader.appendChild(selectedPanel);

      analysis.append(
        el("h3","Textual Pattern Explorer"),
        el("p",
          "These results are calculated from the selected English translation. They are observations about wording, not automatic identifications of literary devices.",
          "laWarning"
        )
      );

      const text = rows.map(
        row=>row.text
      ).join(" ");

      const words = tokenize(text);

      const counts = frequencies(text);

      const unique = new Set(words).size;

      const stats = el("div","","laStats");

      [
        [words.length,"Word tokens"],
        [unique,"Distinct forms"],
        [rows.length,"Verses"]
      ].forEach(([value,label])=>{
        const card = el("div","","laStat");
        card.append(
          el("strong",String(value)),
          el("span",label)
        );
        stats.appendChild(card);
      });

      analysis.append(stats);

      const search = el("input");

      search.type="search";

      search.value=highlight;

      search.placeholder =
        "Highlight a word or phrase in Scripture";

      search.setAttribute(
        "aria-label","Highlight Scripture text"
      );

      search.addEventListener("input",()=>{
        highlight=search.value.trim();
        drawVerses();
      });

      analysis.appendChild(search);

      actions(analysis,[
        btn("Clear highlighting",()=>{
          highlight="";
          search.value="";
          drawVerses();
        }),
        btn("Return to Scripture",()=>{
          reader.scrollIntoView({
            behavior:"smooth",block:"start"
          });
        })
      ]);

      analysis.appendChild(
        el("h4","Frequently occurring words")
      );

      const top = counts.slice(0,15);

      const maximum = top[0]?.[1] || 1;

      top.forEach(([word,count])=>{

        const line = el("div","","laEntry");

        const bar = el("div","","laProgress");

        const fill = el("div");

        fill.style.width =
          (count/maximum*100)+"%";

        bar.appendChild(fill);

        line.append(
          btn(word+" — "+count,()=>{
            highlight=word;
            search.value=word;
            drawVerses();
            reader.scrollIntoView({
              behavior:"smooth",block:"start"
            });
          }),
          bar
        );

        analysis.appendChild(line);
      });

      analysis.append(
        el("h4","Recurring three-word sequences"),
        el("p",
          "Sequences occurring in more than one verse.",
          "laMuted"
        )
      );

      const phrases = repeatedPhrases(rows);

      if(!phrases.length){
        analysis.appendChild(
          el("p","No repeated three-word sequences detected.")
        );
      }

      phrases.forEach(([phrase,refs])=>{

        const line = el("div","","laEntry");

        line.append(
          btn(phrase,()=>{
            highlight=phrase;
            search.value=phrase;
            drawVerses();
            reader.scrollIntoView({
              behavior:"smooth",block:"start"
            });
          }),
          el("p",
            "Verses: "+[...refs].join(", "),
            "laMuted"
          )
        );

        analysis.appendChild(line);
      });

      const fullReport = [
        "DESERTBIBLE — PASSAGE PATTERN ANALYSIS",
        ref,
        "Translation: "+translation.toUpperCase(),
        ...rows.map(v=>v.verse+" "+v.text),
        "",
        "WORD FREQUENCY",
        ...counts.map(
          ([word,count])=>word+": "+count
        ),
        "",
        "REPEATED PHRASES",
        ...phrases.map(
          ([phrase,refs])=>
            phrase+" — verses "+[...refs].join(", ")
        ),
        "",
        bookReport(book),
        "",
        "These computational observations do not establish literary intent."
      ].join("\n");

      actions(analysis,[
        btn("Download passage analysis",()=>{
          download(
            fullReport,
            "DesertBible-passage-analysis.txt"
          );
        }),
        btn("Save passage analysis",()=>{
          saveResearch(
            ref+" — pattern analysis",
            fullReport
          );
        })
      ]);

    }catch(error){

      if(sequence!==loadSequence ||
         !reader.isConnected) return;

      passage=[];
      loadedReference="";

      status.textContent =
        "Scripture could not be loaded. "+
        "Editorial research remains accessible.";

      actions(reader,[
        btn("Retry Scripture",render),
        link("Read external Scripture",
          scriptureLink(ref))
      ]);

      analysis.appendChild(
        el("p",
          "Live pattern analysis requires a successful Scripture response.",
          "laWarning"
        )
      );

      console.warn(error);
    }

    if(sequence!==loadSequence ||
       !root.isConnected ||
       !analysis.isConnected) return;

    const context = el("section","","laPanel");

    context.append(
      el("h3","Book-level literary context"),
      el("span",book.genre,"laTag")
    );

    field(context,"Major themes",book.themes);

    field(context,
      "Recurring literary techniques",
      book.technique
    );

    field(context,
      "Authorship considerations",
      book.authorship
    );

    context.appendChild(
      el("h4","Proposed book structure")
    );

    book.outline.split("|").forEach(unit=>{
      context.appendChild(
        el("div",unit.trim(),"laUnit")
      );
    });

    context.append(
      link("Academic introduction",
        book.id<39
        ? resources[0][2]
        : resources[1][2]
      ),
      el("p",
        "Book-level techniques are not automatically present in every chapter.",
        "laWarning"
      )
    );

    output.appendChild(context);

    const matching = studies.filter(
      study=>study.book===book.name &&
      study.chapter===chapter
    );

    if(matching.length){

      output.appendChild(
        el("h3","Curated chapter analysis")
      );

      matching.forEach(
        study=>addStudy(output,study)
      );

    }else{

      const panel = el(
        "section","","laPanel"
      );

      panel.append(
        el("h3","Guided close reading"),
        el("p",
          "This chapter has access to the Scripture reader, computational patterns and book context. A dedicated editorial chapter study has not yet been published."
        )
      );

      [
        "Identify the passage boundaries and literary genre.",
        "Identify speakers, participants and changes of perspective.",
        "Examine repeated words, expressions and contrasting ideas.",
        "Investigate imagery in its historical and literary context.",
        "Compare translations and original-language wording.",
        "Distinguish direct observations from interpretive conclusions."
      ].forEach(point=>{
        panel.appendChild(
          el("div",point,"laUnit")
        );
      });

      actions(panel,[
        btn("Record passage observations",()=>{
          noteReference=ref;
          tab="notes";
          render();
        })
      ]);

      output.appendChild(panel);
    }
  }

  function renderBooks(){

    output.append(
      el("h3","Complete Biblical Book Library"),
      el("p",
        "Explore the dominant literary forms, composition questions, major themes and proposed structural divisions of every biblical book."
      )
    );

    const search = el("input");

    search.placeholder =
      "Search books, genres or literary themes";

    search.setAttribute(
      "aria-label","Search biblical books"
    );

    const testament = el("select");

    testament.append(
      option("all","Entire Bible"),
      option("ot","Old Testament"),
      option("nt","New Testament")
    );

    testament.setAttribute(
      "aria-label","Filter testament"
    );

    const grid = el("div","","laGrid");

    grid.append(search,testament);

    output.appendChild(grid);

    const results = el("div");

    output.appendChild(results);

    let page = 1;

    function draw(){

      results.replaceChildren();

      const term = search.value
        .trim().toLowerCase();

      const matches = books.filter(book=>
        Object.values(book).join(" ")
          .toLowerCase().includes(term) &&
        (
          testament.value==="all" ||
          (testament.value==="ot" &&
            book.id<39) ||
          (testament.value==="nt" &&
            book.id>=39)
        )
      );

      const pages = Math.max(
        1,Math.ceil(matches.length/6)
      );

      page=Math.min(page,pages);

      results.appendChild(
        el("p",
          matches.length+" biblical books",
          "laMuted"
        )
      );

      const cards = el("div","","laGrid");

      matches.slice(
        (page-1)*6,page*6
      ).forEach(book=>{

        const card = el("article","","laCard");

        card.append(
          el("h3",book.name),
          el("span",book.genre,"laTag"),
          el("p",book.chapters+" chapters")
        );

        field(card,"Major themes",book.themes);

        field(card,"Literary techniques",
          book.technique);

        field(card,"Authorship",
          book.authorship);

        const details = el("details");

        details.appendChild(
          el("summary","View literary structure")
        );

        book.outline.split("|").forEach(unit=>{
          details.appendChild(
            el("div",unit.trim(),"laUnit")
          );
        });

        details.appendChild(
          el("p",
            "This outline is an editorial proposal.",
            "laMuted"
          )
        );

        card.appendChild(details);

        actions(card,[
          btn("Read and analyze",()=>{
            bookIndex=book.id;
            chapter=1;
            verse=0;
            highlight="";
            tab="reader";
            render();
          }),
          btn("Save introduction",()=>{
            saveResearch(
              book.name+" — introduction",
              bookReport(book)
            );
          }),
          btn("Download",()=>download(
            bookReport(book),
            book.name.replace(/\s+/g,"-")+
              "-literary-analysis.txt"
          ))
        ]);

        card.appendChild(
          link("Academic research",
            book.id<39
            ? resources[0][2]
            : resources[1][2]
          )
        );

        cards.appendChild(card);
      });

      results.appendChild(cards);

      if(!matches.length){
        results.appendChild(
          el("p","No matching biblical books.")
        );
      }

      const previous=btn("Previous",()=>{
        page--;
        draw();
      });

      const next=btn("Next",()=>{
        page++;
        draw();
      });

      previous.disabled=page<=1;
      next.disabled=page>=pages;

      actions(results,[
        previous,
        el("span",
          "Page "+page+" of "+pages
        ),
        next
      ]);
    }

    search.addEventListener("input",()=>{
      page=1;
      draw();
    });

    testament.addEventListener("change",()=>{
      page=1;
      draw();
    });

    draw();
  }

  function renderGenres(){

    const genres = [
      ["Narrative","Genesis 37–50",
       "Events are arranged through plot, characters, settings, conflicts and outcomes.",
       "Identify the narrator, character development and turning points. Distinguish narration from a character's personal claims."],

      ["Law","Exodus 20–23",
       "Commands and case-based instructions regulate covenant and social responsibilities.",
       "Distinguish unconditional commands from conditional cases and examine their historical setting."],

      ["Poetry","Psalm 19",
       "Language is organized through poetic lines, imagery and corresponding expressions.",
       "Compare line relationships and semantic development without requiring English rhyme."],

      ["Wisdom","Proverbs 10",
       "Instruction and observation address wise living and human experience.",
       "Distinguish general wisdom principles from promises without exceptions."],

      ["Lament","Lamentations 3",
       "Expressions of suffering may include complaint, petition, confession or confidence.",
       "Identify the speaker, emotional development and communal setting."],

      ["Prophecy","Micah 1",
       "Prophetic discourse communicates accusation, warning, encouragement or announced divine action.",
       "Identify the audience, historical setting and structure of the oracle."],

      ["Apocalyptic literature","Daniel 7",
       "Visionary revelation uses symbolic imagery and supernatural perspectives.",
       "Read accompanying interpretations before assigning meanings to symbols."],

      ["Gospel","Mark 1",
       "Narratives present Jesus through accounts of deeds, teachings, death and resurrection.",
       "Examine each evangelist's selection, arrangement and theological emphasis."],

      ["Parable","Luke 15:11–32",
       "A comparative narrative invites reflection and response.",
       "Study the introductory situation and concluding emphasis."],

      ["Epistle","Philippians 1",
       "Written communication addresses particular communities or individuals.",
       "Trace occasion, argument, audience and practical instructions."],

      ["Genealogy","Matthew 1:1–17",
       "Ancestral relationships are arranged to communicate descent and identity.",
       "Investigate selection, grouping and the genealogy's literary function."],

      ["Prayer","Daniel 9:4–19",
       "Direct address to God expresses petition, confession, praise or thanksgiving.",
       "Identify the occasion, repeated appeals and relationship to covenant tradition."],

      ["Vision report","Ezekiel 1",
       "A speaker reports revelatory experiences through descriptive and symbolic language.",
       "Distinguish observed imagery, interpretation and narrative setting."],

      ["Historical document","Ezra 4:11–22",
       "Letters or administrative records are incorporated within a wider narrative.",
       "Distinguish the apparent document form from questions about transmission and historical authenticity."],

      ["Discourse and sermon","Matthew 5–7",
       "Extended speech develops teaching or persuasive argument.",
       "Trace transitions, repeated formulations and the relationship between successive claims."]
    ];

    output.append(
      el("h3","Biblical Literary Genres"),
      el("p",
        "Genres are overlapping descriptive categories. One biblical book may contain several different forms."
      )
    );

    const grid = el("div","","laGrid");

    genres.forEach(([name,ref,definition,method])=>{

      const card = el("article","","laCard");

      card.append(
        el("h3",name),
        el("p",definition),
        link(ref,scriptureLink(ref))
      );

      field(card,"How to investigate",method);

      grid.appendChild(card);
    });

    output.append(
      grid,
      link("Further reading on literary forms",
        resources[5][2])
    );
  }

  function renderDevices(){

    output.append(
      el("h3","Literary Techniques Encyclopedia"),
      el("p",
        "Investigate definitions, textual examples, literary functions and interpretive limitations."
      )
    );

    const search = el("input");

    search.placeholder =
      "Search chiasm, parallelism, symbolism…";

    search.setAttribute(
      "aria-label","Search literary devices"
    );

    const filter = el("select");

    filter.appendChild(
      option("all","All literary categories")
    );

    [...new Set(
      devices.map(device=>device[1])
    )].sort().forEach(type=>{
      filter.appendChild(option(type,type));
    });

    filter.setAttribute(
      "aria-label","Filter literary category"
    );

    const controls = el("div","","laGrid");

    controls.append(search,filter);

    output.appendChild(controls);

    const results = el("div");

    output.appendChild(results);

    let page=1;

    function draw(){

      results.replaceChildren();

      const term=search.value
        .trim().toLowerCase();

      const matches=devices.filter(device=>
        device.join(" ").toLowerCase()
          .includes(term) &&
        (
          filter.value==="all" ||
          device[1]===filter.value
        )
      );

      const pages=Math.max(
        1,Math.ceil(matches.length/8)
      );

      page=Math.min(page,pages);

      results.appendChild(
        el("p",
          matches.length+" literary techniques",
          "laMuted"
        )
      );

      const grid=el("div","","laGrid");

      matches.slice(
        (page-1)*8,page*8
      ).forEach(device=>{

        const [
          name,type,ref,definition,
          observation,caution
        ]=device;

        const card=el(
          "article","","laCard"
        );

        card.append(
          el("span",type,"laTag"),
          el("h3",name),
          el("p",definition),
          link(ref,scriptureLink(ref))
        );

        field(card,
          "Textual observation",observation);

        card.append(
          el("h4","Interpretive caution"),
          el("p",caution,"laWarning")
        );

        const report=[
          name,type,ref,definition,
          observation,caution,
          scriptureLink(ref),
          "DesertBible editorial example."
        ].join("\n\n");

        actions(card,[
          btn("Save technique",()=>{
            saveResearch(
              name+" — "+ref,report
            );
          }),
          btn("Copy analysis",()=>copy(report)),
          link("Original language",stepLink(ref))
        ]);

        grid.appendChild(card);
      });

      results.appendChild(grid);

      if(!matches.length){
        results.appendChild(
          el("p","No matching literary techniques.")
        );
      }

      const previous=btn("Previous",()=>{
        page--;
        draw();
      });

      const next=btn("Next",()=>{
        page++;
        draw();
      });

      previous.disabled=page<=1;
      next.disabled=page>=pages;

      actions(results,[
        previous,
        el("span",
          "Page "+page+" of "+pages),
        next
      ]);
    }

    search.addEventListener("input",()=>{
      page=1;
      draw();
    });

    filter.addEventListener("change",()=>{
      page=1;
      draw();
    });

    draw();
  }

  function renderStudies(){

    output.append(
      el("h3","Detailed Literary Case Studies"),
      el("p",
        "Explore manually prepared passage studies with proposed structural divisions, specific textual observations and interpretive cautions."
      )
    );

    const search=el("input");

    search.placeholder=
      "Search Micah, Psalms, Romans…";

    search.setAttribute(
      "aria-label","Search detailed studies"
    );

    output.appendChild(search);

    const results=el("div");

    output.appendChild(results);

    function draw(){

      results.replaceChildren();

      const term=search.value
        .toLowerCase().trim();

      const matches=studies.filter(study=>
        JSON.stringify(study)
          .toLowerCase().includes(term)
      );

      results.appendChild(
        el("p",
          matches.length+" available studies",
          "laMuted"
        )
      );

      matches.forEach(study=>{
        const section=el(
          "section","","laPanel"
        );

        addStudy(section,study);

        results.appendChild(section);
      });

      if(!matches.length){
        results.appendChild(
          el("p","No matching curated studies.")
        );
      }
    }

    search.addEventListener("input",draw);

    draw();
  }

  function renderMethods(){

    output.append(
      el("h3","Literary Research Methodologies"),
      el("p",
        "Different methods investigate different questions. Their conclusions should be assessed using the evidence appropriate to each method."
      )
    );

    methods.forEach(([name,description],i)=>{

      const card=el("div","","laEntry");

      card.append(
        el("span",
          String(i+1).padStart(2,"0"),
          "laTag"
        ),
        el("h4",name),
        el("p",description)
      );

      output.appendChild(card);
    });

    const panel=el(
      "section","","laPanel"
    );

    panel.appendChild(
      el("h3","Research verification checklist")
    );

    [
      "Read the complete literary unit.",
      "Compare multiple translations.",
      "Consult the Hebrew or Greek text.",
      "Check relevant textual variants.",
      "Identify the genre and historical setting.",
      "Document evidence for structural proposals.",
      "Examine competing interpretations.",
      "Distinguish observation from inference.",
      "Record sources and precise references.",
      "State unresolved questions clearly."
    ].forEach(text=>{

      const label=el("label");

      label.style.fontSize="15px";

      label.style.color="#f1efe7";

      label.style.display="flex";

      label.style.alignItems="center";

      label.style.gap="10px";

      label.style.padding="8px 0";

      const check=document.createElement("input");

      check.type="checkbox";

      check.style.width="auto";

      label.append(
        check,
        el("span",text)
      );

      panel.appendChild(label);
    });

    output.appendChild(panel);

    actions(output,[
      link("Hebrew Bible academic lectures",
        resources[0][2]),
      link("New Testament academic lectures",
        resources[1][2])
    ]);
  }

  function renderResources(){

    output.append(
      el("h3","Academic Research Library"),
      el("p",
        "Institutional lectures, scholarly publications, original-language resources and educational introductions."
      )
    );

    const grid=el("div","","laGrid");

    resources.forEach(([name,desc,url])=>{

      const card=el(
        "article","","laCard"
      );

      card.append(
        el("h3",name),
        el("p",desc),
        link("Open research resource",url)
      );

      grid.appendChild(card);
    });

    output.append(
      grid,
      el("p",
        "External publications represent their respective authors' methods and conclusions. Some academic publications require institutional access.",
        "laMuted"
      )
    );
  }

  function renderSaved(){

    output.append(
      el("h3","Saved Literary Research")
    );

    if(!store.bookmarks.length){

      output.appendChild(
        el("p",
          "Saved passages, introductions and literary studies will appear here."
        )
      );

      return;
    }

    store.bookmarks.forEach(item=>{

      const card=el(
        "article","","laCard"
      );

      card.style.marginBottom="12px";

      card.appendChild(
        el("h3",item.title)
      );

      const details=el("details");

      const text=el(
        "p",item.text
      );

      text.style.whiteSpace="pre-wrap";

      details.append(
        el("summary","Read saved research"),
        text
      );

      card.appendChild(details);

      actions(card,[
        btn("Copy",()=>copy(item.text)),
        btn("Download",()=>download(
          item.text,
          "DesertBible-saved-literary-study.txt"
        )),
        btn("Remove",()=>{
          store.bookmarks =
            store.bookmarks.filter(
              saved=>saved.id!==item.id
            );

          persist();

          render();
        })
      ]);

      output.appendChild(card);
    });

    actions(output,[
      btn("Export all saved research",()=>{
        download(
          store.bookmarks.map(item=>item.text)
            .join("\n\n================\n\n"),
          "DesertBible-literary-library.txt"
        );
      })
    ]);
  }

  function renderNotes(){

    output.append(
      el("h3","Literary Research Notebook"),
      el("p",
        "Maintain reference-specific observations, interpretive questions and research citations."
      )
    );

    const ref=el("input");

    ref.value =
      noteReference || reference();

    ref.placeholder="Biblical reference";

    output.appendChild(
      labeled("Study reference",ref)
    );

    let activeReference=ref.value.trim();

    const textarea=el("textarea");

    textarea.placeholder=
      "Record literary observations, supporting references, competing interpretations and unresolved questions.";

    textarea.setAttribute(
      "aria-label","Literary research notes"
    );

    textarea.value=
      store.notes[activeReference] || "";

    output.appendChild(textarea);

    const status=el("p","","laMuted");

    status.setAttribute("role","status");

    function saveNote(){

      if(!activeReference) return;

      store.notes[activeReference]=
        textarea.value;

      status.textContent=
        persist()
        ? "Research saved locally."
        : "Storage unavailable. Export your notes.";
    }

    textarea.addEventListener(
      "input",saveNote
    );

    function openNote(newReference){

      saveNote();

      activeReference=newReference.trim();

      noteReference=activeReference;

      ref.value=activeReference;

      textarea.value=
        store.notes[activeReference] || "";

      status.textContent="";
    }

    ref.addEventListener("change",()=>{
      openNote(ref.value);
    });

    actions(output,[
      btn("Save notes",saveNote),

      btn("Insert research framework",()=>{

        textarea.value+=
          (textarea.value?"\n\n":"")+
          "TEXTUAL OBSERVATIONS\n\n"+
          "LITERARY GENRE AND STRUCTURE\n\n"+
          "ORIGINAL-LANGUAGE CONSIDERATIONS\n\n"+
          "HISTORICAL CONTEXT\n\n"+
          "COMPETING INTERPRETATIONS\n\n"+
          "SUPPORTING SOURCES\n\n"+
          "REMAINING QUESTIONS\n";

        saveNote();
      }),

      btn("Copy notes",()=>{
        copy(activeReference+"\n\n"+
          textarea.value);
      }),

      btn("Download notes",()=>{
        download(
          activeReference+"\n\n"+
          textarea.value,
          "DesertBible-literary-notes.txt"
        );
      }),

      btn("Export entire notebook",()=>{
        saveNote();

        download(
          Object.entries(store.notes)
            .map(([ref,note])=>
              ref+"\n\n"+note)
            .join("\n\n============\n\n"),
          "DesertBible-literary-notebook.txt"
        );
      })
    ]);

    output.append(status);

    const entries=Object.keys(store.notes)
      .filter(key=>key.trim());

    if(entries.length){

      output.appendChild(
        el("h4","Stored research references")
      );

      entries.forEach(key=>{

        const row=el(
          "div","","laActions"
        );

        row.append(
          btn(key,()=>openNote(key)),

          btn("Delete",()=>{

            if(!confirm(
              "Delete notes for "+key+"?"
            )) return;

            delete store.notes[key];

            if(activeReference===key){
              textarea.value="";
              activeReference="";
              noteReference="";
            }

            persist();

            render();
          })
        );

        output.appendChild(row);
      });
    }

    output.appendChild(
      el("p",
        "Notes and bookmarks are stored in this browser, not a synchronized user account. Export important research for backup.",
        "laMuted"
      )
    );
  }

  function render(){

    loadSequence++;

    output.replaceChildren();

    root.querySelectorAll(
      "[data-la-tab]"
    ).forEach(button=>{

      const active=
        button.dataset.laTab===tab;

      button.classList.toggle(
        "laActive",active
      );

      button.setAttribute(
        "aria-pressed",String(active)
      );
    });

    const views={
      reader:renderReader,
      books:renderBooks,
      genres:renderGenres,
      devices:renderDevices,
      studies:renderStudies,
      methods:renderMethods,
      resources:renderResources,
      saved:renderSaved,
      notes:renderNotes
    };

    views[tab]?.();
  }

  $("laChapterCount").textContent=
    books.reduce(
      (total,book)=>total+book.chapters,0
    ).toLocaleString();

  $("laDeviceCount").textContent=
    devices.length;

  $("laStudyCount").textContent=
    studies.length;

  root.querySelectorAll(
    "[data-la-tab]"
  ).forEach(button=>{

    button.addEventListener("click",()=>{

      tab=button.dataset.laTab;

      render();
    });
  });

  $("laClose").addEventListener("click",()=>{
    loadSequence++;
    workspace.remove();
  });

  render();

  workspace.scrollIntoView({
    behavior:"smooth",
    block:"start"
  });
}

function openHistoricalContextResearch(workspace) {
  "use strict";

  const sources = {
    yaleOT: [
      "Yale University — Hebrew Bible",
      "Academic lectures on ancient Israel, biblical composition and historical context.",
      "https://oyc.yale.edu/religious-studies/rlst-145"
    ],
    yaleNT: [
      "Yale University — New Testament",
      "Historical investigation of early Christianity and New Testament literature.",
      "https://oyc.yale.edu/religious-studies/rlst-152"
    ],
    oxford: [
      "Oxford Handbook — Assyrian and Babylonian Sources",
      "Martti Nissinen, 2020, pp. 20–33. Comparative historical research.",
      "https://doi.org/10.1093/oxfordhb/9780190261160.013.5"
    ],
    rinap: [
      "Royal Inscriptions of the Neo-Assyrian Period",
      "Academic editions of Assyrian royal inscriptions.",
      "https://oracc.museum.upenn.edu/rinap/"
    ],
    oracc: [
      "Open Richly Annotated Cuneiform Corpus",
      "Ancient Mesopotamian documents and scholarly editions.",
      "https://oracc.museum.upenn.edu/"
    ],
    bm: [
      "British Museum Collection",
      "Catalogue of ancient inscriptions, tablets and archaeological objects.",
      "https://www.britishmuseum.org/collection"
    ],
    met: [
      "Metropolitan Museum — History of Art",
      "Historical essays and material culture collections.",
      "https://www.metmuseum.org/toah/"
    ],
    odyssey: [
      "Bible Odyssey",
      "Biblical scholarship and historical research resources.",
      "https://www.bibleodyssey.org/"
    ],
    dss: [
      "Israel Antiquities Authority — Dead Sea Scrolls",
      "Digital manuscript photographs and catalogue information.",
      "https://www.deadseascrolls.org.il/"
    ],
    imj: [
      "Israel Museum — Digital Dead Sea Scrolls",
      "Selected ancient biblical and Jewish manuscripts.",
      "https://dss.collections.imj.org.il/"
    ],
    perseus: [
      "Perseus Digital Library",
      "Ancient Greek and Roman literary sources.",
      "https://www.perseus.tufts.edu/"
    ],
    sefaria: [
      "Sefaria",
      "Hebrew Scripture and Jewish textual traditions.",
      "https://www.sefaria.org/"
    ],
    step: [
      "STEP Bible",
      "Original-language research and biblical textual comparison.",
      "https://www.stepbible.org/"
    ],
    ccel: [
      "Christian Classics Ethereal Library",
      "Historical Christian writings and theological literature.",
      "https://www.ccel.org/"
    ],
    advent: [
      "New Advent — Church Fathers",
      "English editions of early Christian writings.",
      "https://www.newadvent.org/fathers/"
    ],
    chronology: [
      "University of California, Santa Barbara",
      "Hebrew Bible course syllabus with historical chronology.",
      "https://www.religion.ucsb.edu/syllabus/RS115A.pdf"
    ],
    web: [
      "World English Bible",
      "Public-domain English Bible translation.",
      "https://worldenglish.bible/"
    ]
  };

  const periods = [
    {
      id:"origins",
      name:"Primeval and ancestral traditions",
      date:"Chronology uncertain",
      region:"Mesopotamia, Canaan and Egypt",
      politics:"Ancient Near Eastern city-states and regional kingdoms provide comparative settings for ancestral traditions.",
      society:"Households, kinship, pastoralism, agriculture, inheritance and migration are prominent social themes.",
      religion:"Ancient Near Eastern worship included temples, offerings, household practices and diverse divine traditions.",
      caution:"Genesis does not supply an independently established absolute chronology for creation or the patriarchs.",
      refs:["Genesis 1–50"],
      sources:["yaleOT","oracc","met"]
    },
    {
      id:"egypt",
      name:"Egypt and wilderness traditions",
      date:"Second millennium BCE setting; disputed chronology",
      region:"Egypt, Sinai and surrounding regions",
      politics:"Egyptian power extended into portions of the southern Levant during the Late Bronze Age.",
      society:"Agriculture, labor obligations, royal administration and migration formed important aspects of Egyptian society.",
      religion:"Egyptian religious life included royal cults, temples, priesthoods and many local traditions.",
      caution:"The date, scale and historical reconstruction of the Exodus remain debated. Egyptian background evidence does not independently establish the biblical account.",
      refs:["Exodus","Leviticus","Numbers","Deuteronomy"],
      sources:["yaleOT","bm","met"]
    },
    {
      id:"settlement",
      name:"Late Bronze and Early Iron Age",
      date:"Approximately 1200–1000 BCE",
      region:"Canaan and the southern Levant",
      politics:"Regional political systems changed following the decline of Late Bronze Age powers.",
      society:"Highland settlement, agricultural communities and local political organization developed.",
      religion:"Regional religious practices were diverse. Archaeology documents material practices more readily than personal beliefs.",
      caution:"Conquest, settlement and Israelite ethnogenesis are debated historical subjects.",
      refs:["Joshua","Judges","Ruth"],
      sources:["yaleOT","chronology","odyssey"]
    },
    {
      id:"monarchy",
      name:"Early Israelite monarchy",
      date:"Approximately eleventh–tenth centuries BCE",
      region:"Israel and Judah",
      politics:"Biblical narratives describe the rise of kingship under Saul, David and Solomon.",
      society:"Agrarian communities, royal households, military organization and administrative structures appear in the narratives.",
      religion:"Sanctuaries, priesthood, sacrifice and royal religious patronage are central subjects.",
      caution:"The territorial extent, administrative complexity and chronology of the united monarchy remain disputed.",
      refs:["1 Samuel","2 Samuel","1 Kings 1–11"],
      sources:["yaleOT","odyssey","chronology"]
    },
    {
      id:"divided",
      name:"Israel and Judah",
      date:"Approximately tenth–eighth centuries BCE",
      region:"Samaria, Jerusalem and neighboring kingdoms",
      politics:"Israel and Judah developed as separate kingdoms interacting with Aram, Moab, Phoenicia and larger imperial powers.",
      society:"Royal administration, agricultural production, trade and social inequality shaped regional life.",
      religion:"Prophetic texts criticize religious practices, injustice and failures of covenant loyalty.",
      caution:"Precise early regnal chronologies differ among historical reconstructions.",
      refs:["1 Kings","2 Kings","Amos","Hosea"],
      sources:["yaleOT","oxford","rinap"]
    },
    {
      id:"assyria",
      name:"Neo-Assyrian expansion",
      date:"911–609 BCE; strongest Levantine pressure in the eighth–seventh centuries",
      region:"Mesopotamia and the Levant",
      politics:"Assyrian rulers imposed tribute, conducted campaigns, annexed territories and relocated populations.",
      society:"Imperial taxation, warfare, deportation and provincial administration affected local communities.",
      religion:"Assyrian royal ideology associated imperial success with divine authorization, especially Ashur.",
      caution:"Royal inscriptions are historical evidence for ancient claims and political ideology; they are not neutral accounts.",
      refs:["2 Kings 15–19","Isaiah 7–39","Micah","Nahum"],
      sources:["rinap","oxford","chronology"]
    },
    {
      id:"babylon",
      name:"Neo-Babylonian domination and exile",
      date:"626–539 BCE",
      region:"Judah and Babylonia",
      politics:"Babylon replaced Assyria as the dominant regional power. Jerusalem was captured in 597 BCE and devastated in 587/586 BCE.",
      society:"Deportation, displaced communities, disrupted agriculture and new forms of communal organization affected Judahites.",
      religion:"The loss of Jerusalem and its temple generated theological reflection concerning judgment, identity and restoration.",
      caution:"Not all Judahites were deported. Biblical and external records emphasize different experiences.",
      refs:["2 Kings 24–25","Jeremiah","Ezekiel","Lamentations"],
      sources:["oxford","oracc","bm","yaleOT"]
    },
    {
      id:"persia",
      name:"Achaemenid Persian period",
      date:"539–332 BCE in the southern Levant",
      region:"Yehud, Babylonia and Persian territories",
      politics:"Cyrus captured Babylon in 539 BCE. Judah became part of the Persian imperial system.",
      society:"Local administration, taxation, displaced populations and restoration efforts shaped community life.",
      religion:"The Jerusalem temple was rebuilt; the biblical account places its completion in the reign of Darius I, about 516/515 BCE.",
      caution:"Persian tolerance was administered through imperial interests. The Cyrus Cylinder does not explicitly mention Jerusalem or Judah.",
      refs:["Ezra","Nehemiah","Esther","Haggai","Zechariah"],
      sources:["yaleOT","bm","chronology"]
    },
    {
      id:"hellenistic",
      name:"Hellenistic and Hasmonean periods",
      date:"332–63 BCE",
      region:"Eastern Mediterranean and Judea",
      politics:"Alexander's conquests were followed by successor kingdoms. Judea experienced Ptolemaic, Seleucid and Hasmonean rule.",
      society:"Greek language and institutions interacted with local Jewish traditions in differing ways.",
      religion:"Debates concerning temple practice, Torah observance and communal identity intensified in some settings.",
      caution:"Hellenization was not uniform. Jewish responses ranged from selective participation to resistance.",
      refs:["Daniel 7–12"],
      sources:["yaleOT","dss","perseus"]
    },
    {
      id:"roman",
      name:"Roman Judea and the Second Temple",
      date:"63 BCE–70 CE",
      region:"Judea, Galilee, Samaria and the eastern Mediterranean",
      politics:"Roman authority operated through client rulers, governors and local institutions.",
      society:"Agriculture, fishing, taxation, patronage, household relationships and urban networks shaped daily life.",
      religion:"The Jerusalem temple was central to Jewish worship. Jewish communities and movements were diverse.",
      caution:"Not every Jewish person belonged to a named religious group. Gospel descriptions must be read within their literary and historical contexts.",
      refs:["Matthew","Mark","Luke","John"],
      sources:["yaleNT","dss","perseus"]
    },
    {
      id:"church",
      name:"Apostolic and early Christian communities",
      date:"Approximately 30–100 CE; some writings may be later",
      region:"Judea, Syria, Asia Minor, Greece and Rome",
      politics:"Christian communities developed within the Roman imperial system and encountered differing local authorities.",
      society:"Households, travel routes, patronage, slavery, urban associations and ethnic diversity affected assemblies.",
      religion:"Jewish scriptural traditions, proclamation concerning Jesus and debates about Gentile inclusion shaped early Christianity.",
      caution:"Early Christian communities were diverse. Opposition and persecution varied by location and period.",
      refs:["Acts","Romans","Revelation"],
      sources:["yaleNT","perseus","odyssey"]
    },
    {
      id:"reception",
      name:"Post-apostolic Christianity",
      date:"Second–fifth centuries CE",
      region:"Roman Empire and neighboring regions",
      politics:"Christianity developed under changing imperial conditions, including toleration and later imperial patronage.",
      society:"Christian communities established institutions, leadership structures and networks of textual transmission.",
      religion:"Councils, creeds, biblical interpretation and doctrinal disputes shaped Christian traditions.",
      caution:"Later church interpretations are reception history, not direct evidence of a biblical author's original intention.",
      refs:["Reception history of the New Testament"],
      sources:["ccel","advent"]
    }
  ];

  const books = [
    ["Genesis",50,"origins","Primeval history and ancestral traditions; absolute dates uncertain.","Israelite communities preserving traditions of origins and ancestry.","Traditionally Mosaic; authorship and compositional history debated.","Kinship, migration, inheritance, covenant and relations with surrounding peoples.","yaleOT"],
    ["Exodus",40,"egypt","Egyptian bondage, deliverance and Sinai traditions; dating disputed.","Israelite communities receiving narratives of deliverance and covenant.","Traditionally Mosaic; received composition debated.","Labor, royal power, migration, worship and community formation.","yaleOT"],
    ["Leviticus",27,"egypt","Sinai setting within the narrative; priestly legislation developed in a debated historical context.","Israelite worshippers, priests and covenant community.","Traditionally Mosaic; priestly composition and dating debated.","Sacrifice, purity, priesthood, holiness and ritual obligations.","yaleOT"],
    ["Numbers",36,"egypt","Wilderness traditions between Sinai and Moab.","Israelite communities preserving wilderness and covenant traditions.","Traditionally Mosaic; composition debated.","Tribal organization, censuses, leadership and communal survival.","yaleOT"],
    ["Deuteronomy",34,"egypt","Narratively situated in Moab before entry into Canaan.","Israel addressed through Moses' covenant speeches; later readership also significant.","Traditional Mosaic attribution; many scholars connect major compositional activity with monarchic and exilic periods.","Land, covenant law, worship and political organization.","yaleOT"],
    ["Joshua",24,"settlement","Entry into Canaan and settlement traditions; exact chronology and historical reconstruction disputed.","Israelite communities reflecting on land and covenant identity.","Anonymous in its received form; Deuteronomistic composition commonly proposed.","Regional settlements, territorial organization and leadership.","yaleOT"],
    ["Judges",21,"settlement","Pre-monarchic traditions of regional leaders and conflicts.","Communities reflecting on Israel's past and leadership failures.","Anonymous; associated with Deuteronomistic historical traditions.","Tribal relationships, local warfare, agriculture and social instability.","yaleOT"],
    ["Ruth",4,"settlement","Narratively set during the period of the judges; composition date uncertain.","Israelite or Judahite readers concerned with kinship, loyalty and identity.","Anonymous; proposed dates range across monarchic and later periods.","Agriculture, gleaning, widowhood, marriage and family redemption.","yaleOT"],
    ["1 Samuel",31,"monarchy","Transition from judgeship to kingship.","Israelite and Judahite readers reflecting on monarchy and divine election.","Anonymous compilation incorporating earlier traditions.","Kingship, warfare, prophetic authority and political legitimacy.","yaleOT"],
    ["2 Samuel",24,"monarchy","Narratives concerning David's reign, conventionally around the tenth century BCE.","Communities preserving traditions concerning Davidic monarchy.","Anonymous; sources and editorial development debated.","Royal households, warfare, succession and Jerusalem's political role.","yaleOT"],
    ["1 Kings",22,"divided","Solomon and the early divided monarchy through the ninth century BCE.","Israelite and Judahite communities interpreting royal history.","Anonymous; commonly associated with Deuteronomistic history.","Temple worship, international alliances, taxation and kingship.","oxford"],
    ["2 Kings",25,"assyria","Ninth century BCE through Jerusalem's destruction and subsequent exile.","Communities interpreting the collapse of Israel and Judah.","Anonymous; major exilic editing commonly proposed.","Assyrian expansion, Babylonian conquest, royal policy and deportation.","oxford"],
    ["1 Chronicles",29,"persia","Narrative looks back to ancestry and David from a later historical perspective.","Postexilic communities concerned with worship and collective identity.","Anonymous Chronicler; commonly placed in the Persian or early Hellenistic period.","Genealogy, temple organization and Davidic traditions.","yaleOT"],
    ["2 Chronicles",36,"persia","Solomon through the Babylonian exile and announcement of restoration.","Postexilic Judahite communities.","Anonymous Chronicler; date and editorial development debated.","Temple worship, kingship, religious reform and national identity.","yaleOT"],
    ["Ezra",10,"persia","Restoration under Persian rule, mainly sixth–fifth centuries BCE.","Reconstituted Judahite communities in Yehud and diaspora settings.","Contains traditions and documents associated with Ezra; final authorship uncertain.","Imperial administration, temple restoration, Torah and community boundaries.","yaleOT"],
    ["Nehemiah",13,"persia","Jerusalem's restoration in the fifth century BCE.","Judahite communities under Persian sovereignty.","Includes first-person Nehemiah material; final editing uncertain.","Governorship, taxes, debt, wall construction and social reform.","yaleOT"],
    ["Esther",10,"persia","Persian imperial court setting under Ahasuerus, commonly identified with Xerxes I.","Jewish communities concerned with diaspora identity and survival.","Anonymous; historical character and composition date debated.","Court politics, minority identity, royal decrees and communal observance.","yaleOT"],
    ["Job",42,"origins","An ancestral-style setting outside Israel; no secure absolute date for the events.","Readers investigating suffering, justice and wisdom.","Anonymous; date and compositional history disputed.","Household wealth, livestock, kinship and ancient wisdom traditions.","yaleOT"],
    ["Psalms",150,"monarchy","Multiple historical settings extending across monarchic and postexilic periods.","Worshipping communities and individual participants.","Anthology containing multiple attributed and anonymous compositions.","Temple worship, royal ideology, lament, praise and communal memory.","yaleOT"],
    ["Proverbs",31,"monarchy","Wisdom traditions from multiple periods.","Learners, households and communities receiving ethical instruction.","Multiple collections; several associated with Solomon and other named contributors.","Education, household conduct, justice, labor and royal administration.","yaleOT"],
    ["Ecclesiastes",12,"hellenistic","Often dated to the late Persian or Hellenistic period; exact date disputed.","Readers reflecting on labor, mortality and wisdom.","Speaker identified as Qoheleth; traditional identification with Solomon debated.","Economic activity, authority, wealth and uncertainties of human life.","yaleOT"],
    ["Song of Solomon",8,"monarchy","Ancient Israelite love poetry; precise historical setting uncertain.","Readers of collected love poetry.","Associated with Solomon in the superscription; authorship and date debated.","Courtship, rural landscapes, gardens and social expectations.","yaleOT"],
    ["Isaiah",66,"assyria","Eighth-century prophetic setting and material concerning exile and restoration.","Judah and Jerusalem, with later material addressing displaced and restored communities.","Associated with Isaiah son of Amoz; literary development and unity debated.","Assyrian threats, Babylonian exile, Jerusalem and restoration expectations.","oxford"],
    ["Jeremiah",52,"babylon","Late seventh and early sixth centuries BCE.","Judahites facing political upheaval, destruction and exile.","Associated with Jeremiah; Baruch and subsequent scribal transmission are significant.","Babylonian domination, royal policy, temple controversy and displacement.","oxford"],
    ["Lamentations",5,"babylon","After Jerusalem's destruction in 587/586 BCE.","Communities mourning Jerusalem's devastation.","Anonymous in Hebrew; traditionally associated with Jeremiah.","Urban destruction, famine, collective grief and theological reflection.","yaleOT"],
    ["Ezekiel",48,"babylon","Early sixth-century BCE exile in Babylonia.","Judahite exiles and communities concerned with Jerusalem.","Associated with Ezekiel; editorial history debated.","Deportation, priestly identity, temple destruction and restoration.","yaleOT"],
    ["Daniel",12,"hellenistic","Court stories set in Babylonian and Persian periods; visions closely related by many scholars to second-century BCE crises.","Jewish communities confronting imperial authority and religious pressure.","Traditional sixth-century Daniel attribution; many critical scholars date final formation to the second century BCE.","Imperial courts, Jewish identity, worship and persecution.","yaleOT"],
    ["Hosea",14,"assyria","Eighth century BCE northern kingdom.","Israel, with references to Judah.","Associated with Hosea; collection and editorial development debated.","Political instability, international alliances and covenant criticism.","yaleOT"],
    ["Joel",3,"persia","Historical date uncertain; postexilic dating is frequently proposed.","Judah and Jerusalem.","Associated with Joel son of Pethuel; little biographical information survives.","Agricultural catastrophe, temple worship, repentance and communal restoration.","yaleOT"],
    ["Amos",9,"divided","Eighth century BCE, during Jeroboam II and Uzziah according to Amos 1:1.","Primarily the northern kingdom of Israel.","Associated with Amos of Tekoa; editing history debated.","Economic inequality, elite wealth, trade, worship and social justice.","yaleOT"],
    ["Obadiah",1,"babylon","Often associated with Jerusalem's destruction in 587/586 BCE; other dates proposed.","Judahite communities reflecting on Edom and catastrophe.","Attributed to Obadiah; identity and precise date uncertain.","Regional rivalry, violence, displacement and national judgment.","yaleOT"],
    ["Jonah",4,"assyria","Narrative concerns Nineveh and Jonah son of Amittai; composition date and genre disputed.","Readers reflecting on divine mercy and national boundaries.","Anonymous narrative about Jonah.","Assyrian associations, foreign peoples, prophetic identity and repentance.","yaleOT"],
    ["Micah",7,"assyria","Late eighth century BCE prophetic ministry during the reigns of Jotham, Ahaz and Hezekiah according to Micah 1:1.","Judah and Israel, particularly Jerusalem and Samaria.","Associated with Micah of Moresheth; subsequent collection and editing debated.","Assyrian expansion, agricultural communities, elite exploitation, leadership failures and displacement.","oxford"],
    ["Nahum",3,"assyria","Seventh century BCE; Nineveh fell in 612 BCE.","Judahite readers concerned with Assyrian imperial power.","Associated with Nahum the Elkoshite.","Imperial domination, warfare, urban destruction and judgment.","rinap"],
    ["Habakkuk",3,"babylon","Probably late seventh or early sixth century BCE; exact date disputed.","Judahites confronting violence and foreign domination.","Associated with Habakkuk; literary development debated.","Babylonian expansion, injustice and questions of divine justice.","yaleOT"],
    ["Zephaniah",3,"assyria","Reign of Josiah according to Zephaniah 1:1.","Judah and Jerusalem.","Associated with Zephaniah; later editorial activity debated.","Religious practice, political transition and regional judgment.","yaleOT"],
    ["Haggai",2,"persia","Dated prophetic activity in 520 BCE.","Returned and local Judahite communities rebuilding the temple.","Associated with Haggai's prophetic ministry.","Persian administration, agriculture, economic hardship and temple reconstruction.","yaleOT"],
    ["Zechariah",14,"persia","Chapters 1–8 begin in 520 BCE; later material has disputed dating.","Restoration-period Judah and subsequent readers.","Early chapters associated with Zechariah; authorship of 9–14 debated.","Temple restoration, imperial rule, priesthood and future expectations.","yaleOT"],
    ["Malachi",4,"persia","Commonly placed in the Persian period after temple restoration.","Judahite worshippers and priests.","Name may be personal or titular; exact identity uncertain.","Priestly practice, marriage, offerings and covenant obligations.","yaleOT"],

    ["Matthew",28,"roman","Jesus' ministry around the late 20s or early 30s CE; Gospel often dated approximately 70–90 CE.","Commonly understood as a community deeply engaged with Jewish Scripture; exact location uncertain.","Traditionally Matthew; internally anonymous.","Roman authority, Jewish religious traditions, synagogue life and discipleship.","yaleNT"],
    ["Mark",16,"roman","Jesus' ministry; Gospel frequently dated around 65–75 CE.","Early Christian readers; precise location and audience debated.","Traditionally Mark; internally anonymous.","Roman imperial power, Galilean communities, temple life and suffering.","yaleNT"],
    ["Luke",24,"roman","Jesus' ministry; Gospel frequently dated around 80–90 CE, with alternatives.","Addressed to Theophilus; wider readership anticipated.","Traditionally Luke; internally anonymous and linked with Acts.","Roman administration, Jewish worship, poverty, wealth and social boundaries.","yaleNT"],
    ["John",21,"roman","Jesus' ministry; Gospel often dated approximately 90–100 CE, with alternatives.","Readers encouraged toward belief in Jesus; exact community debated.","Traditionally John; relationship to the beloved disciple and composition debated.","Jewish festivals, Jerusalem, religious controversy and Roman authority.","yaleNT"],
    ["Acts",28,"church","Events from approximately 30 CE to Paul's Roman residence in the early 60s.","Theophilus and wider readers concerned with Christian origins.","Same author as Luke; composition date debated.","Travel, urban assemblies, Roman administration and Jewish-Gentile relations.","yaleNT"],
    ["Romans",16,"church","Approximately 56–58 CE.","Christian assemblies in Rome.","Pauline authorship widely accepted.","Jewish-Gentile relations, imperial capital, household assemblies and communal unity.","yaleNT"],
    ["1 Corinthians",16,"church","Approximately 53–55 CE.","Christian community in Corinth.","Pauline authorship widely accepted.","Urban diversity, social status, patronage, worship and community disputes.","yaleNT"],
    ["2 Corinthians",13,"church","Approximately 55–56 CE.","Corinthian Christians and communities in Achaia.","Pauline authorship accepted; literary unity debated.","Apostolic relationships, financial collection and social expectations of leadership.","yaleNT"],
    ["Galatians",6,"church","Late 40s or 50s CE; date depends partly on destination reconstruction.","Churches of Galatia; precise geographical identification debated.","Pauline authorship widely accepted.","Gentile inclusion, circumcision, Jewish law and communal identity.","yaleNT"],
    ["Ephesians",6,"church","Early 60s CE if Pauline; later first-century dates commonly proposed otherwise.","Christians in Ephesus or a wider regional readership.","Attributed to Paul; authorship debated.","Household relationships, Jew-Gentile unity and Christian communal identity.","yaleNT"],
    ["Philippians",4,"church","Approximately 50s–early 60s CE; imprisonment location debated.","Christians in Philippi.","Pauline authorship widely accepted.","Roman colonial identity, imprisonment, patronage and partnership.","yaleNT"],
    ["Colossians",4,"church","Early 60s if Pauline; later dates proposed.","Christians in Colossae.","Attributed to Paul; authorship debated.","Regional religious practices, household relationships and Christian teaching.","yaleNT"],
    ["1 Thessalonians",5,"church","Approximately 49–51 CE.","Christian community in Thessalonica.","Pauline authorship widely accepted.","Urban religious life, opposition and expectations concerning Christ's return.","yaleNT"],
    ["2 Thessalonians",3,"church","Early 50s if Pauline; later dating proposed by some scholars.","Christian community in Thessalonica.","Attributed to Paul; authorship debated.","Community endurance, eschatological expectations and work.","yaleNT"],
    ["1 Timothy",6,"church","60s CE in traditional Pauline reconstruction; late first or early second century frequently proposed otherwise.","Timothy, presented as ministering in Ephesus.","Attributed to Paul; authorship disputed.","Church leadership, teaching, household conduct and institutional organization.","yaleNT"],
    ["2 Timothy",4,"church","Traditionally placed near Paul's death in the 60s; later dating debated.","Timothy.","Attributed to Paul; authorship disputed.","Imprisonment, teaching succession, opposition and ministry.","yaleNT"],
    ["Titus",3,"church","60s in traditional Pauline reconstruction; later dates commonly proposed otherwise.","Titus and the communities of Crete.","Attributed to Paul; authorship disputed.","Leadership organization, ethical instruction and community reputation.","yaleNT"],
    ["Philemon",1,"church","Approximately 50s–early 60s CE.","Philemon and the assembly associated with his household.","Pauline authorship widely accepted.","Roman slavery, household authority and interpersonal obligations.","yaleNT"],
    ["Hebrews",13,"church","Usually placed in the latter first century; relationship to 70 CE debated.","Christians familiar with Israel's Scriptures and priestly traditions.","Anonymous; Pauline attribution not widely accepted in modern scholarship.","Jewish sacrificial traditions, communal suffering and perseverance.","yaleNT"],
    ["James",5,"church","First-century dating debated; some scholars propose later composition.","Addressed to the twelve tribes in the dispersion.","Attributed to James; identification and authorship debated.","Poverty, wealth, communal justice and wisdom instruction.","yaleNT"],
    ["1 Peter",5,"church","Traditionally early 60s; many scholars propose later first-century dating.","Christian communities in several provinces of Asia Minor.","Attributed to Peter; authorship debated.","Social marginalization, household relationships and community endurance.","yaleNT"],
    ["2 Peter",3,"church","Traditional dating in the 60s; many scholars propose late first or early second century.","Christian readers concerned with teaching and future expectations.","Attributed to Peter; authorship strongly disputed.","Transmission of apostolic traditions and debates about divine judgment.","yaleNT"],
    ["1 John",5,"church","Commonly placed around the late first or early second century.","Communities associated with Johannine traditions.","Anonymous; traditionally linked with John.","Community divisions, Christological confession and mutual obligations.","yaleNT"],
    ["2 John",1,"church","Late first or early second century commonly proposed.","The elect lady and her children; individual or communal interpretation debated.","Author calls himself the elder.","Hospitality, itinerant teaching and communal discernment.","yaleNT"],
    ["3 John",1,"church","Late first or early second century commonly proposed.","Gaius.","Author calls himself the elder.","Traveling Christian teachers, hospitality and local leadership conflicts.","yaleNT"],
    ["Jude",1,"church","First-century date commonly proposed; exact date uncertain.","Christian readers facing disputed teaching.","Attributed to Jude, brother of James; precise identity debated.","Jewish literary traditions, community ethics and contested authority.","yaleNT"],
    ["Revelation",22,"church","Frequently dated around 95 CE; an earlier date in the 60s is also proposed.","Seven churches in Roman Asia.","Author identifies himself as John; apostolic identification debated.","Imperial imagery, local religious pressures, commerce and communal endurance.","yaleNT"]
  ].map((r,i)=>({
    id:i,
    name:r[0],
    chapters:r[1],
    period:r[2],
    date:r[3],
    audience:r[4],
    authorship:r[5],
    background:r[6],
    source:r[7]
  }));

  const evidence = [
    ["Merneptah Stele","Approximately 1208 BCE","Egyptian royal inscription","Genesis; Exodus; Joshua; Judges","Contains an early extrabiblical reference generally identified as Israel.","Establishes a group called Israel in the southern Levant by this period; does not establish the Exodus or conquest narrative.","bm"],
    ["Amarna Letters","Fourteenth century BCE","Diplomatic correspondence","Joshua; Judges","Document communication between Egypt and rulers of regional cities.","Provide Late Bronze Age political context, not direct records of Joshua's campaigns.","bm"],
    ["Code of Hammurabi","Eighteenth century BCE","Mesopotamian legal collection","Exodus 21–23","Provides comparative examples of ancient legal traditions.","Similar legal forms do not by themselves demonstrate direct literary borrowing.","oracc"],
    ["Tel Dan Stele","Ninth century BCE","Aramaic royal inscription","2 Samuel; 1 Kings; 2 Kings","Contains an expression widely read as House of David.","Supports recognition of a Davidic dynastic designation; does not establish the full biblical account of David.","odyssey"],
    ["Mesha Stele","Ninth century BCE","Moabite royal inscription","2 Kings 3","Describes Moabite conflict with Israel and refers to Omri.","Represents Mesha's royal perspective; differences with the biblical narrative require analysis.","odyssey"],
    ["Kurkh Monolith","853 BCE campaign","Assyrian royal inscription","1 Kings 16–22","Names Ahab of Israel among participants in the coalition at Qarqar.","Documents Assyrian claims about the coalition, not every detail of Ahab's biblical biography.","oxford"],
    ["Black Obelisk","Ninth century BCE","Assyrian royal monument","2 Kings 9–10","Records tribute associated with Jehu of Israel.","Royal imagery and inscriptions reflect Assyrian claims of submission.","bm"],
    ["Tiglath-pileser III inscriptions","745–727 BCE","Assyrian royal inscriptions","2 Kings 15–16; Isaiah 7","Record expansion, tribute and political intervention in the Levant.","Provide imperial context; individual claims require comparison with other evidence.","rinap"],
    ["Sargon II inscriptions","722–705 BCE","Assyrian royal inscriptions","2 Kings 17; Micah 1","Include claims concerning Samaria and deportation.","The sequence and attribution of Samaria's conquest between Shalmaneser V and Sargon II require careful reconstruction.","rinap"],
    ["Sennacherib annals","701 BCE campaign","Assyrian royal inscriptions","2 Kings 18–19; Isaiah 36–37; Micah 1","Describe military action against Judah and pressure on Hezekiah in Jerusalem.","Do not claim the capture of Jerusalem. Tribute details and narrative emphasis differ from biblical accounts.","rinap"],
    ["Lachish reliefs","Early seventh century BCE","Assyrian palace reliefs","2 Kings 18:14; Micah 1:13","Depict Sennacherib's conquest of Lachish during his Judah campaign.","Represent curated royal imagery, not a neutral visual record of every event.","bm"],
    ["Siloam Inscription","Late eighth century BCE commonly proposed","Hebrew inscription","2 Kings 20:20","Describes workers meeting during tunnel excavation.","The inscription does not name Hezekiah; association with his reign depends on broader evidence.","odyssey"],
    ["Ketef Hinnom scrolls","Late seventh or early sixth century BCE commonly proposed","Silver amulets","Numbers 6:24–26","Preserve wording closely related to the priestly blessing.","Do not establish the date of the entire Book of Numbers.","odyssey"],
    ["Babylonian Chronicle BM 21946","Records events including 597 BCE","Cuneiform chronicle","2 Kings 24; Jeremiah 52","Records Babylonian capture of Jerusalem and installation of another king.","Supports the 597 BCE historical setting; the surviving tablet does not describe the later destruction of 587/586 BCE.","oxford"],
    ["Jehoiachin ration tablets","Sixth century BCE","Administrative tablets","2 Kings 25:27–30","Refer to Jehoiachin and members of his household receiving provisions in Babylonia.","Provide evidence of his presence in exile, not every detail of his later release.","oxford"],
    ["Al-Yahudu tablets","Sixth–fifth centuries BCE","Legal and administrative documents","Jeremiah 29; Ezekiel","Document aspects of Judahite life in Babylonia.","Represent particular communities and transactions, not all exiles.","oxford"],
    ["Cyrus Cylinder","539 BCE or shortly afterward","Persian royal inscription","Ezra 1; Isaiah 45","Describes Cyrus' Babylonian conquest and restoration of religious institutions.","Does not explicitly mention Jerusalem, Judah or the decree recorded in Ezra.","bm"],
    ["Elephantine papyri","Mainly fifth century BCE","Aramaic documentary texts","Ezra; Nehemiah","Provide evidence concerning a Jewish community in Persian-period Egypt.","Their religious practices cannot be assumed to represent all Jewish communities.","odyssey"],
    ["Dead Sea Scrolls","Approximately third century BCE–first century CE","Ancient Jewish manuscripts","Old Testament; Second Temple Judaism","Document biblical textual transmission and varied Jewish writings.","Manuscript dates are not necessarily the original composition dates of their works.","dss"],
    ["Pontius Pilate inscription","26–36 CE administrative setting","Latin inscription","Matthew 27; Mark 15; Luke 23; John 19","Names Pontius Pilate and identifies his prefectural office.","Confirms Pilate's historical office; does not independently document Jesus' trial.","odyssey"],
    ["Gallio inscription","Approximately 52 CE","Imperial inscription","Acts 18:12–17","Provides chronological evidence concerning Gallio's proconsulship.","Helps establish Paul's Corinthian chronology without verifying every narrative detail.","yaleNT"],
    ["Josephus — Antiquities","93/94 CE","Historical literary work","Gospels; Acts","Provides information concerning Jewish history, rulers and Roman administration.","Josephus wrote retrospectively. The textual history of some passages concerning Jesus is disputed.","perseus"],
    ["Josephus — Jewish War","Later first century CE","Historical literary work","Matthew 24; Luke 21","Describes the Jewish revolt and destruction of Jerusalem.","Josephus' position and apologetic purposes must be considered.","perseus"],
    ["Tacitus — Annals 15.44","Early second century CE","Roman historical literature","Gospels; early Christianity","Refers to Christus, Pilate and Christians at Rome.","A later Roman literary witness, not a contemporary transcript of the crucifixion.","perseus"],
    ["Pliny — Letters 10.96–97","Approximately 112 CE","Roman administrative correspondence","Early Christian reception history","Documents a governor's questions about Christians and imperial responses.","Applies to a specific provincial administration and later period than most New Testament events.","perseus"],
    ["Didache","Late first or early second century commonly proposed","Early Christian instructional writing","Matthew; early church history","Documents teachings concerning ethics, baptism, worship and community practice.","Does not establish identical practice throughout early Christianity.","advent"],
    ["1 Clement","Late first century commonly proposed","Early Christian letter","1 Corinthians; reception history","Documents later relations between Roman and Corinthian Christian communities.","Represents a later episode, not the original circumstances of Paul's letters.","advent"]
  ];

  const studies = [
    {
      book:"Genesis",chapter:1,
      title:"Creation traditions and the ancient Near East",
      date:"Composition date debated",
      setting:"Genesis opens with an account of cosmic creation rather than an independently datable historical event.",
      politics:"Ancient Mesopotamian and Egyptian societies produced cosmological traditions associated with different religious and political institutions.",
      society:"Agricultural cycles, celestial observation and ancient understandings of the inhabited world provide comparative background.",
      religion:"Genesis presents creation as the work of God. Comparison with other ancient accounts can illuminate distinctive theological claims and shared cultural concepts.",
      evidence:["Code of Hammurabi"],
      points:[
        "Ancient Near Eastern creation literature supplies comparative cultural context.",
        "The Babylonian Enuma Elish is relevant for comparative cosmological research.",
        "Comparisons should identify specific similarities and differences rather than assuming dependence."
      ],
      caution:"Comparative literature does not provide an absolute date for creation or establish the historical mechanism described.",
      sources:["yaleOT","oracc"]
    },
    {
      book:"Exodus",chapter:1,
      title:"Egyptian power, labor and Israelite origins",
      date:"Historical chronology disputed",
      setting:"The narrative describes Israelites living under an Egyptian ruler who subjects them to forced labor.",
      politics:"Egyptian royal administration mobilized labor and agricultural resources.",
      society:"Migration between Egypt and the Levant is documented across multiple periods.",
      religion:"Egyptian kingship and religious institutions formed an important part of state ideology.",
      evidence:["Merneptah Stele","Amarna Letters"],
      points:[
        "The names Pithom and Rameses are important for historical discussion.",
        "Egyptian evidence supplies context for labor systems and migration.",
        "Merneptah's inscription places a group called Israel in the Levant by approximately 1208 BCE."
      ],
      caution:"Neither the precise identity of the Pharaoh nor the date and scale of the Exodus are independently established.",
      sources:["yaleOT","bm","met"]
    },
    {
      book:"Joshua",chapter:6,
      title:"Jericho and the conquest traditions",
      date:"Late Bronze–Early Iron Age reconstruction disputed",
      setting:"Joshua 6 narrates the capture of Jericho.",
      politics:"The southern Levant contained settlements and political communities of differing size and organization.",
      society:"Fortification, agriculture and settlement continuity are major archaeological questions.",
      religion:"The narrative emphasizes obedience, divine action and the city's dedication.",
      evidence:[],
      points:[
        "Tell es-Sultan is widely identified with ancient Jericho.",
        "The site's occupation and destruction layers have been extensively investigated.",
        "Relevant destruction dates and their relationship to Joshua remain disputed."
      ],
      caution:"The existence of Jericho does not independently establish the precise conquest sequence described in Joshua.",
      sources:["yaleOT","odyssey"]
    },
    {
      book:"2 Samuel",chapter:7,
      title:"Davidic kingship and dynastic ideology",
      date:"Narratively situated in the early monarchy",
      setting:"The narrative relates David's plans concerning a sanctuary and a divine promise concerning his dynasty.",
      politics:"Ancient Near Eastern rulers frequently connected kingship, divine favor and temple patronage.",
      society:"Dynastic succession and royal household continuity were important political concerns.",
      religion:"The chapter establishes a relationship between the Davidic dynasty, divine promise and future sanctuary.",
      evidence:["Tel Dan Stele"],
      points:[
        "The expression House of David in the Tel Dan inscription is important external dynastic evidence.",
        "Temple construction was a major expression of royal patronage.",
        "The promise's theological interpretation is distinct from archaeological evidence."
      ],
      caution:"The Tel Dan inscription is later than David's conventional lifetime and does not establish the wording of the covenant.",
      sources:["yaleOT","odyssey"]
    },
    {
      book:"1 Kings",chapter:18,
      title:"Israel, Ahab and competing religious practices",
      date:"Ninth century BCE narrative setting",
      setting:"The chapter presents conflict between Elijah, Ahab and prophets associated with Baal.",
      politics:"Israel's Omride rulers participated in regional diplomacy and military coalitions.",
      society:"Rainfall and agricultural productivity were central concerns in the agrarian economy.",
      religion:"Baal was associated with storm imagery and fertility in wider Northwest Semitic religious traditions.",
      evidence:["Kurkh Monolith","Mesha Stele"],
      points:[
        "Assyrian inscriptions supply external evidence concerning Ahab's reign.",
        "The narrative's drought and rain imagery is meaningful within regional agricultural conditions.",
        "The contest presents a theological polemic against rival worship."
      ],
      caution:"External evidence for Ahab does not independently confirm the Mount Carmel contest.",
      sources:["oxford","yaleOT"]
    },
    {
      book:"2 Kings",chapter:17,
      title:"Samaria's fall and Assyrian provincial rule",
      date:"Approximately 722–720 BCE",
      setting:"The northern kingdom fell during Assyrian expansion.",
      politics:"Assyria annexed conquered territories, appointed administrators and imposed imperial obligations.",
      society:"Deportation and resettlement altered the population and administrative landscape.",
      religion:"The biblical writer interprets Israel's political catastrophe through covenant disobedience.",
      evidence:["Sargon II inscriptions"],
      points:[
        "The last northern king was Hoshea.",
        "Shalmaneser V and Sargon II are associated with the conquest and its aftermath.",
        "Assyrian deportation policy is widely documented."
      ],
      caution:"The exact conquest sequence and population changes cannot be reconstructed from a single royal account.",
      sources:["rinap","oxford"]
    },
    {
      book:"2 Kings",chapter:18,
      title:"Hezekiah and Sennacherib",
      date:"701 BCE campaign",
      setting:"Judah faced an Assyrian military campaign during Hezekiah's reign.",
      politics:"Sennacherib sought to restore imperial control over territories involved in rebellion.",
      society:"Military pressure, tribute and destruction affected Judahite towns.",
      religion:"The biblical narrative places Jerusalem's fate within an argument concerning trust in God.",
      evidence:["Sennacherib annals","Lachish reliefs","Siloam Inscription"],
      points:[
        "Assyrian records name Hezekiah.",
        "The conquest of Lachish is documented through royal inscriptions, imagery and archaeology.",
        "Sennacherib's annals do not claim Jerusalem's capture."
      ],
      caution:"Assyrian and biblical tribute figures and narrative purposes differ; neither account should be treated as an unfiltered transcript.",
      sources:["rinap","oxford","bm"]
    },
    {
      book:"2 Kings",chapter:25,
      title:"Jerusalem's destruction and Babylonian exile",
      date:"587/586 BCE",
      setting:"The chapter describes the collapse of Judah's monarchy and destruction of Jerusalem.",
      politics:"Babylonian domination followed Judahite resistance.",
      society:"Executions, population displacement and political disruption transformed Judahite life.",
      religion:"Temple destruction posed major challenges for Judahite worship and identity.",
      evidence:["Babylonian Chronicle BM 21946","Jehoiachin ration tablets","Al-Yahudu tablets"],
      points:[
        "The earlier conquest of 597 BCE is independently documented by the Babylonian Chronicle.",
        "Administrative texts document Jehoiachin in Babylonia.",
        "The Al-Yahudu documents illuminate later Judahite life in exile."
      ],
      caution:"The 597 BCE chronicle is not direct documentation of every event in the later destruction.",
      sources:["oxford","oracc"]
    },
    {
      book:"Ezra",chapter:1,
      title:"Cyrus and restoration under Persia",
      date:"After 539 BCE",
      setting:"The biblical narrative describes authorization for restoration of the Jerusalem temple.",
      politics:"Cyrus established Persian control over Babylon and its territories.",
      society:"Imperial transitions created opportunities for community restoration and migration.",
      religion:"Persian rulers supported selected local religious institutions within their imperial administration.",
      evidence:["Cyrus Cylinder"],
      points:[
        "Babylon fell to Cyrus in 539 BCE.",
        "The Cyrus Cylinder expresses royal restoration claims.",
        "Ezra presents Jerusalem's restoration within this imperial setting."
      ],
      caution:"The Cyrus Cylinder does not contain Ezra's Jerusalem decree.",
      sources:["yaleOT","bm","chronology"]
    },
    {
      book:"Nehemiah",chapter:5,
      title:"Debt and social conditions in Persian Yehud",
      date:"Fifth century BCE setting",
      setting:"The chapter describes complaints over debt, property and household hardship.",
      politics:"Yehud operated within Persian provincial administration.",
      society:"Agrarian households faced taxation, borrowing and unequal access to resources.",
      religion:"Nehemiah frames economic reform through communal responsibility and reverence for God.",
      evidence:["Elephantine papyri","Al-Yahudu tablets"],
      points:[
        "The chapter connects economic pressure with land and household obligations.",
        "Persian-period documents provide comparative examples of debt and administration.",
        "The text distinguishes the governor's expected privileges from his reported conduct."
      ],
      caution:"Documents from Babylonia and Egypt provide comparative context, not direct records of Nehemiah's specific reforms.",
      sources:["yaleOT","oxford"]
    },
    {
      book:"Isaiah",chapter:7,
      title:"The Syro-Ephraimite crisis",
      date:"Approximately 734–732 BCE",
      setting:"Judah faced pressure from Aram-Damascus and Israel during Ahaz's reign.",
      politics:"Regional rulers operated under the growing influence of Tiglath-pileser III.",
      society:"Conflict threatened political stability and population security.",
      religion:"Isaiah's message addresses royal decisions, divine assurance and trust.",
      evidence:["Tiglath-pileser III inscriptions"],
      points:[
        "Rezin of Damascus and Pekah of Israel appear in the biblical crisis narrative.",
        "Ahaz sought Assyrian assistance according to 2 Kings 16.",
        "Assyrian intervention transformed the political landscape of the region."
      ],
      caution:"Historical reconstruction of the crisis must be distinguished from later theological interpretations of Isaiah 7:14.",
      sources:["rinap","oxford","yaleOT"]
    },
    {
      book:"Micah",chapter:1,
      title:"Samaria, Jerusalem and the Assyrian crisis",
      date:"Late eighth century BCE prophetic setting",
      setting:"Micah 1:1 identifies Micah of Moresheth and situates his prophetic activity during the reigns of Jotham, Ahaz and Hezekiah. Samaria and Jerusalem are the principal cities named in the superscription.",
      politics:"The kingdoms of Israel and Judah existed under increasing Assyrian influence. Israel faced annexation, while Judah experienced tribute obligations and military pressure.",
      society:"Agricultural communities in the Judahite foothills faced the consequences of elite economic power, warfare, displacement and threatened destruction. Micah 2–3 further develops criticism of land seizure and leadership failures.",
      religion:"Micah interprets national catastrophe through covenant wrongdoing and divine judgment. His accusations must be distinguished from independent descriptions of Assyrian military policy.",
      evidence:["Tiglath-pileser III inscriptions","Sargon II inscriptions","Sennacherib annals","Lachish reliefs"],
      points:[
        "745–727 BCE: reign of Tiglath-pileser III and major Assyrian expansion.",
        "Approximately 734–732 BCE: Syro-Ephraimite crisis.",
        "Approximately 722–720 BCE: Samaria's conquest and consolidation under Assyrian rule.",
        "701 BCE: Sennacherib campaigns against Judah.",
        "Micah 1:2–4 presents divine judgment through cosmic imagery.",
        "Micah 1:5–7 identifies Samaria and Jerusalem within the prophetic accusation.",
        "Micah 1:8–9 describes lament and the threat reaching Judah and Jerusalem.",
        "Micah 1:10–15 names towns connected with the Judahite landscape and employs Hebrew wordplay.",
        "Micah 1:13 specifically addresses Lachish, a historically important fortified city.",
        "Micah 1:16 concludes with mourning and exile imagery."
      ],
      caution:"Micah's individual oracles cannot all be assigned securely to a specific year. A relationship between Micah 1:10–16 and Sennacherib's campaign is plausible and frequently discussed, but the passage is not an independently verified military itinerary.",
      sources:["rinap","oxford","chronology","yaleOT"],
      extra:[
        ["Yale Lecture 18 — Micah and other prophets",
        "https://oyc.yale.edu/religious-studies/rlst-145/lecture-18"],
        ["2 Kings 16–19 — Related biblical narratives",
        "https://www.biblegateway.com/passage/?search=2%20Kings%2016-19&version=KJV"]
      ]
    },
    {
      book:"Micah",chapter:2,
      title:"Land ownership and social injustice",
      date:"Late eighth century BCE setting",
      setting:"The chapter condemns those who plan wrongdoing and seize fields and houses.",
      politics:"Royal administration and wealthy elites exercised substantial influence over land and resources.",
      society:"Land was fundamental to household production, inheritance and economic security.",
      religion:"The prophet treats exploitation as a violation of covenant responsibility.",
      evidence:[],
      points:[
        "Micah 2:1–2 directly identifies seizure of property.",
        "Agrarian inequality is also criticized in Amos and Isaiah.",
        "The restoration language later in the chapter stands alongside judgment."
      ],
      caution:"The text does not identify every accused landowner or provide an administrative record of specific transactions.",
      sources:["yaleOT","odyssey"]
    },
    {
      book:"Micah",chapter:3,
      title:"Political and religious leadership",
      date:"Late eighth century BCE setting",
      setting:"Micah addresses rulers, prophets and priests.",
      politics:"Leadership in Judah involved judicial, administrative and royal responsibilities.",
      society:"Access to justice and economic resources could be affected by elite power.",
      religion:"The chapter condemns religious claims used to justify wrongdoing.",
      evidence:[],
      points:[
        "Micah 3 criticizes rulers for corrupt judgment.",
        "Prophetic and priestly conduct is also challenged.",
        "Jeremiah 26:18 later quotes Micah 3:12."
      ],
      caution:"Jeremiah's citation documents biblical reception of Micah; it is not an independent Assyrian record.",
      sources:["yaleOT","odyssey"]
    },
    {
      book:"Daniel",chapter:7,
      title:"Empires and apocalyptic expectation",
      date:"Vision framed in Belshazzar's reign; final composition debated",
      setting:"The chapter presents a symbolic vision concerning successive powers and divine judgment.",
      politics:"Jewish communities experienced successive Babylonian, Persian and Hellenistic imperial systems.",
      society:"Imperial domination raised questions about identity, survival and communal loyalty.",
      religion:"Apocalyptic imagery expresses expectation of divine intervention.",
      evidence:["Dead Sea Scrolls"],
      points:[
        "Belshazzar is independently known from Babylonian records.",
        "Many scholars relate Daniel's final form to the crisis under Antiochus IV.",
        "Traditional interpretations propose differing identifications of the four kingdoms."
      ],
      caution:"The identification of every symbolic kingdom and the date of composition remain interpretive questions.",
      sources:["yaleOT","oracc","dss"]
    },
    {
      book:"Matthew",chapter:2,
      title:"Herodian kingship and infancy traditions",
      date:"Narrative setting near the end of Herod's reign",
      setting:"Matthew situates Jesus' birth during the reign of Herod the Great.",
      politics:"Herod ruled as a Roman-supported client king.",
      society:"Royal patronage, succession disputes and regional movement shaped the political environment.",
      religion:"Matthew connects infancy traditions with Jewish Scripture.",
      evidence:["Josephus — Antiquities"],
      points:[
        "Herod's reign is extensively documented by Josephus.",
        "His death is conventionally dated to 4 BCE, although alternative dates exist.",
        "Matthew's infancy account contains explicit scriptural interpretations."
      ],
      caution:"The massacre described in Matthew 2 has no surviving independent contemporary attestation.",
      sources:["yaleNT","perseus"]
    },
    {
      book:"Luke",chapter:2,
      title:"Roman administration and the census question",
      date:"Birth chronology disputed",
      setting:"Luke connects the birth narrative with an imperial registration and Quirinius.",
      politics:"Roman taxation and censuses operated through differing administrative arrangements.",
      society:"Registration practices affected households and provincial populations.",
      religion:"The narrative situates Jesus within Jewish observance and messianic expectation.",
      evidence:["Josephus — Antiquities"],
      points:[
        "Josephus associates Quirinius' census with 6 CE.",
        "Herod the Great's conventional death date is 4 BCE.",
        "These dates create a recognized chronological question when comparing Matthew and Luke."
      ],
      caution:"Proposed harmonizations and alternative interpretations remain debated; no reconstruction should be presented as conclusively established.",
      sources:["yaleNT","perseus"]
    },
    {
      book:"John",chapter:19,
      title:"Roman authority and the crucifixion",
      date:"Commonly dated around 30 or 33 CE",
      setting:"John narrates Jesus' trial and crucifixion under Pontius Pilate.",
      politics:"Judea was governed through Roman prefectural authority.",
      society:"Public punishment, political accusation and imperial authority shaped the setting.",
      religion:"Passover and scriptural interpretation are important to the Gospel's presentation.",
      evidence:["Pontius Pilate inscription","Tacitus — Annals 15.44","Josephus — Antiquities"],
      points:[
        "Pilate's prefecture is independently documented.",
        "Crucifixion was a Roman form of execution.",
        "Later non-Christian literary witnesses provide evidence relevant to Jesus' execution."
      ],
      caution:"The external sources do not independently establish every dialogue or theological claim in John's narrative.",
      sources:["yaleNT","perseus","odyssey"]
    },
    {
      book:"Acts",chapter:18,
      title:"Paul, Corinth and Gallio",
      date:"Approximately 50–52 CE",
      setting:"Acts describes Paul's activity in Corinth and an appearance before Gallio.",
      politics:"Corinth was a major city within the Roman province of Achaia.",
      society:"Trade, migration, households and religious diversity shaped urban life.",
      religion:"The narrative describes Christian proclamation within and beyond Jewish communal settings.",
      evidence:["Gallio inscription"],
      points:[
        "The Delphi inscription provides evidence concerning Gallio's proconsulship.",
        "Gallio supplies an important chronological anchor for Paul's ministry.",
        "Acts and Paul's letters offer different kinds of evidence about the Corinthian community."
      ],
      caution:"The inscription does not independently document Paul's hearing before Gallio.",
      sources:["yaleNT","perseus"]
    },
    {
      book:"Romans",chapter:13,
      title:"Christian communities and Roman authority",
      date:"Approximately 56–58 CE",
      setting:"Paul addresses Christian assemblies in the imperial capital.",
      politics:"The letter was probably written during Nero's early reign.",
      society:"Taxation, social hierarchy and minority communal identity affected readers.",
      religion:"Paul relates civic conduct to theological and ethical obligations.",
      evidence:["Tacitus — Annals 15.44"],
      points:[
        "Romans predates the persecution associated with Rome's fire in 64 CE.",
        "Political conditions varied across periods of Roman administration.",
        "The chapter should be read within Paul's broader ethical discussion in Romans 12–15."
      ],
      caution:"Later persecution should not automatically be projected into the letter's original setting.",
      sources:["yaleNT","perseus"]
    },
    {
      book:"Philemon",chapter:1,
      title:"Slavery, households and reconciliation",
      date:"Approximately 50s–early 60s CE",
      setting:"Paul appeals concerning Onesimus within a relationship involving Philemon.",
      politics:"Roman law recognized slavery and household authority.",
      society:"Enslaved people experienced varied duties but remained subject to profound legal and social inequality.",
      religion:"Paul frames his appeal through Christian kinship and mutual obligation.",
      evidence:[],
      points:[
        "The letter identifies Onesimus in relation to slavery.",
        "The circumstances of his separation from Philemon remain debated.",
        "Paul's appeal operates within established household relationships."
      ],
      caution:"The letter does not explicitly record the final outcome or establish that Onesimus was legally freed.",
      sources:["yaleNT","perseus"]
    },
    {
      book:"Revelation",chapter:2,
      title:"Christian communities in Roman Asia",
      date:"Late first century CE commonly proposed",
      setting:"Messages address Ephesus, Smyrna, Pergamum and Thyatira.",
      politics:"The cities belonged to the Roman provincial system.",
      society:"Commerce, associations, civic status and local religious obligations shaped community life.",
      religion:"The messages address faithful witness, disputed teachings and religious compromise.",
      evidence:["Pliny — Letters 10.96–97"],
      points:[
        "Imperial cult practices formed part of civic religion in Roman Asia.",
        "The named cities had differing local conditions.",
        "Pliny provides later comparative evidence for Roman administrative encounters with Christians."
      ],
      caution:"Pliny wrote later and in a different province. Evidence does not establish a uniform empire-wide persecution under Domitian.",
      sources:["yaleNT","perseus"]
    }
  ];

  const reception = [
    ["Approximately 95–100 CE","1 Clement","Later relations between Christians at Rome and Corinth.","advent"],
    ["Late first or early second century","Didache","Early Christian ethics, worship and community instructions.","advent"],
    ["Early second century","Ignatius of Antioch","Letters concerning church organization, unity and Christian identity.","advent"],
    ["Mid-second century","Justin Martyr","Christian apologetic engagement with Greco-Roman society.","advent"],
    ["Approximately 180 CE","Irenaeus","Defends teachings concerning creation, Christ and apostolic tradition.","advent"],
    ["Early third century","Origen","Biblical interpretation, textual scholarship and theology.","ccel"],
    ["313 CE","Imperial toleration associated with Milan","Constantine and Licinius extended religious toleration; Christianity was not yet made the sole imperial religion.","ccel"],
    ["325 CE","Council of Nicaea","Addressed major disputes concerning the relationship of the Son to the Father.","ccel"],
    ["367 CE","Athanasius' Festal Letter 39","Contains the earliest surviving list matching the present 27-book New Testament.","advent"],
    ["381 CE","Council of Constantinople","Important development in fourth-century Trinitarian controversy.","ccel"],
    ["451 CE","Council of Chalcedon","Issued a major formulation concerning Christ's divinity and humanity.","ccel"]
  ];

   // DESERTBIBLE — Unified Historical Context database

  const database = window.DesertBibleDatabase;

  if (database) {

    function hcCitations(keys) {
      return [...new Set(keys)]
        .map(key => sources[key])
        .filter(Boolean)
        .map(source => ({
          title: source[0],
          url: source[2]
        }));
    }

    function hcRegister(record) {
      if (!database.get(record.id)) {
        database.register({
          category: "Historical context",
          ...record
        });
      }
    }

    // Biblical book backgrounds

    books.forEach(book => {
      const period = periods.find(
        item => item.id === book.period
      );

      hcRegister({
        id: `HC-BOOK-${book.id + 1}`,
        title: `${book.name} — Historical background`,
        description: [
          `Historical background: ${book.background}`,
          `Audience: ${book.audience}`,
          `Authorship: ${book.authorship}`
        ].join("\n\n"),
        date: book.date,
        provenance: period?.region || "",
        significance: period?.name || "",
        limitations: period?.caution || "",
        evidenceType: "Historical and literary overview",
        passages: [book.name],
        citations: hcCitations([book.source])
      });
    });

    // Historical periods

    periods.forEach(period => {
      hcRegister({
        id: `HC-PERIOD-${period.id}`,
        title: period.name,
        description: [
          `Political setting: ${period.politics}`,
          `Society: ${period.society}`,
          `Religion: ${period.religion}`
        ].join("\n\n"),
        date: period.date,
        provenance: period.region,
        limitations: period.caution,
        evidenceType: "Historical period overview",
        passages: period.refs,
        citations: hcCitations(period.sources)
      });
    });

    // Historical evidence

    evidence.forEach((record, index) => {
      hcRegister({
        id: `HC-EVIDENCE-${index + 1}`,
        title: record[0],
        description: record[4],
        date: record[1],
        evidenceType: record[2],
        passages: record[3]
          .split(";")
          .map(value => value.trim())
          .filter(Boolean),
        limitations: record[5],
        citations: hcCitations([record[6]])
      });
    });

    // Passage-specific historical studies

    studies.forEach(study => {
      hcRegister({
        id: `HC-STUDY-${study.book.replace(
          /\s+/g, "-"
        )}-${study.chapter}`,
        title: `${study.book} ${study.chapter} — ${study.title}`,
        description: [
          `Historical setting: ${study.setting}`,
          `Politics: ${study.politics}`,
          `Society: ${study.society}`,
          `Religion: ${study.religion}`,
          `Related evidence: ${study.evidence.join("; ")}`
        ].join("\n\n"),
        date: study.date,
        significance: study.points.join("\n"),
        limitations: study.caution,
        evidenceType: "Passage-specific historical study",
        passages: [
          `${study.book} ${study.chapter}`
        ],
        citations: hcCitations(study.sources)
      });
    });

    // Church history and reception

    reception.forEach((record, index) => {
      hcRegister({
        id: `HC-RECEPTION-${index + 1}`,
        title: record[1],
        description: record[2],
        date: record[0],
        evidenceType: "Church and reception history",
        passages: [],
        citations: hcCitations([record[3]])
      });
    });
  }

  // END — Unified Historical Context database

  const root = document.createElement("div");
if (workspace === null) return;
  root.className = "dbhc";

  workspace.replaceChildren(root);

  root.innerHTML = `
    <style>
      .dbhc{
        color:#f1efe7;
        font-size:15px;
        line-height:1.75;
      }
      .dbhc *{
        box-sizing:border-box;
      }
      .dbhc h2,.dbhc h3,.dbhc h4{
        color:#e0c38a;
        margin-top:0;
      }
      .dbhc .hcHero{
        padding:30px;
        border:1px solid #806944;
        border-radius:18px;
        background:
          radial-gradient(
            ellipse at top right,
            #9d794b55,
            transparent 65%
          ),
          linear-gradient(
            135deg,#2e291f,#151613
          );
      }
      .dbhc .hcHero h2{
        font:clamp(32px,6vw,54px)
          Georgia,serif;
        margin:10px 0;
      }
      .dbhc .hcEyebrow{
        color:#c9aa70;
        font-size:11px;
        text-transform:uppercase;
        letter-spacing:3px;
      }
      .dbhc .hcPanel{
        background:#191a17;
        border:1px solid #34352e;
        border-radius:14px;
        padding:20px;
        margin-top:16px;
      }
      .dbhc .hcGrid{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,
          minmax(min(245px,100%),1fr));
        gap:12px;
        margin:15px 0;
      }
      .dbhc .hcStats{
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(125px,1fr));
        gap:10px;
        margin-top:18px;
      }
      .dbhc .hcStat,.dbhc .hcCard{
        background:#20211d;
        border:1px solid #514633;
        border-radius:12px;
        padding:16px;
        min-width:0;
        overflow-wrap:anywhere;
      }
      .dbhc .hcStat strong{
        display:block;
        font-size:28px;
        color:#e0c38a;
      }
      .dbhc .hcActions{
        display:flex;
        flex-wrap:wrap;
        gap:9px;
        align-items:center;
        margin:12px 0;
      }
      .dbhc button,
      .dbhc input,
      .dbhc select,
      .dbhc textarea{
        font:inherit;
        background:#28271f;
        color:#f1efe7;
        border:1px solid #5b503a;
        border-radius:8px;
        padding:10px 13px;
      }
      .dbhc button{
        cursor:pointer;
      }
      .dbhc button:hover,
      .dbhc button:focus-visible{
        background:#443926;
        border-color:#e0c38a;
      }
      .dbhc button:disabled{
        opacity:.4;
        cursor:default;
      }
      .dbhc input,
      .dbhc select,
      .dbhc textarea{
        width:100%;
      }
      .dbhc textarea{
        min-height:220px;
        resize:vertical;
      }
      .dbhc .hcActive{
        background:#51442d;
        border-color:#d5b77a;
      }
      .dbhc .hcTag{
        display:inline-block;
        background:#30291f;
        color:#e0c38a;
        border:1px solid #68583a;
        border-radius:20px;
        padding:4px 10px;
        font-size:12px;
        margin:3px;
      }
      .dbhc .hcMuted{
        color:#aaa99e;
      }
      .dbhc .hcWarning{
        background:#332b20;
        border-left:3px solid #c9aa70;
        border-radius:6px;
        padding:12px;
        margin:12px 0;
      }
      .dbhc .hcEvidence{
        background:#232820;
        border-left:3px solid #8a977c;
        padding:12px;
        border-radius:6px;
        margin:12px 0;
      }
      .dbhc .hcEvent{
        padding:15px 16px;
        margin:9px 0;
        background:#25241e;
        border-left:2px solid #c9aa70;
        border-radius:0 8px 8px 0;
      }
      .dbhc .hcEvent small{
        display:block;
        color:#c9aa70;
      }
      .dbhc .hcVerse{
        padding:10px 0;
        border-bottom:1px solid #34352e;
        font:17px/1.85 Georgia,serif;
      }
      .dbhc .hcVerse strong{
        color:#c9aa70;
        margin-right:10px;
        font-size:12px;
      }
      .dbhc .hcEntry{
        border-bottom:1px solid #34352e;
        padding:15px 0;
      }
      .dbhc a{
        color:#e0c38a;
        overflow-wrap:anywhere;
      }
      .dbhc label{
        display:block;
        color:#c9aa70;
        font-size:12px;
        margin-bottom:5px;
      }
      .dbhc details summary{
        cursor:pointer;
        color:#e0c38a;
        padding:8px 0;
      }
      @media(max-width:650px){
        .dbhc .hcHero{
          padding:20px 16px;
        }
        .dbhc .hcPanel{
          padding:13px;
        }
        .dbhc .hcGrid{
          grid-template-columns:1fr;
        }
      }
    </style>

    <section class="hcHero">

      <div class="hcEyebrow">
        DesertBible • Historical Research
      </div>

      <h2>Historical Context</h2>

      <p>
        Explore the civilizations, political
        environments, historical circumstances
        and surviving evidence behind Scripture.
      </p>

      <div class="hcStats">

        <div class="hcStat">
          <strong id="hcBooks"></strong>
          Biblical books
        </div>

        <div class="hcStat">
          <strong id="hcPeriods"></strong>
          Historical periods
        </div>

        <div class="hcStat">
          <strong id="hcEvidence"></strong>
          Evidence records
        </div>

        <div class="hcStat">
          <strong id="hcStudies"></strong>
          Detailed historical studies
        </div>

      </div>

    </section>

    <section class="hcPanel">

      <div class="hcActions">

        <button data-hc-tab="passage">
          Passage context
        </button>

        <button data-hc-tab="books">
          Book backgrounds
        </button>

        <button data-hc-tab="periods">
          Historical periods
        </button>

        <button data-hc-tab="evidence">
          Historical evidence
        </button>

        <button data-hc-tab="studies">
          Detailed studies
        </button>

        <button data-hc-tab="reception">
          Church history
        </button>

        <button data-hc-tab="sources">
          Research sources
        </button>

        <button data-hc-tab="saved">
          Saved research
        </button>

        <button data-hc-tab="notes">
          Research notebook
        </button>

      </div>

      <div id="hcOutput"></div>

    </section>

    <section class="hcPanel">

      <h3>Historical Research Standards</h3>

      <div class="hcEvidence">
        External attestation: historical
        evidence that independently supports
        a specific person, event, institution
        or circumstance.
      </div>

      <div class="hcWarning">
        Contextual evidence: information that
        illuminates a historical environment
        without independently establishing
        every detail of a biblical narrative.
      </div>

      <p>
        Biblical testimony, archaeological
        discoveries, ancient inscriptions,
        scholarly reconstructions and
        theological interpretations must be
        evaluated according to their
        individual evidentiary limits.
      </p>

      <p class="hcMuted">
        Historical summaries are DesertBible
        editorial research. Dates may be
        approximate. Research sources include
        institutions, scholarly publications
        and ancient-text collections.
      </p>

      <button id="hcClose">
        Close Historical Context
      </button>

    </section>
  `;

  const $ = id => root.querySelector("#"+id);

  const output = $("hcOutput");

  const storageKey =
    "DesertBible.historicalContextResearch.v1";

  let store = {
    saved:[],
    notes:{}
  };

  try{
    const data = JSON.parse(
      localStorage.getItem(storageKey)||"{}"
    );

    store.saved = Array.isArray(data.saved)
      ? data.saved : [];

    store.notes =
      data.notes &&
      typeof data.notes==="object" &&
      !Array.isArray(data.notes)
      ? data.notes : {};

  }catch(error){
    console.warn(error);
  }

  let tab = "passage";

  let bookIndex = books.findIndex(
    book=>book.name==="Micah"
  );

  let chapter = 1;

  let translation = "web";

  let noteReference = "";

  let requestId = 0;

  const cache = new Map();

  function el(tag,text="",cls=""){
    const node=document.createElement(tag);
    node.textContent=text;

    if(cls){
      node.className=cls;
    }

    return node;
  }

  function btn(text,action){
    const button=el("button",text);

    button.type="button";

    button.addEventListener(
      "click",action
    );

    return button;
  }

  function link(text,url){
    const a=el("a",text);

    a.href=url;
    a.target="_blank";
    a.rel="noopener noreferrer";

    return a;
  }

  function opt(value,text){
    const node=el("option",text);
    node.value=value;
    return node;
  }

  function field(parent,title,text){
    parent.append(
      el("h4",title),
      el("p",text)
    );
  }

  function section(parent,title){
    const panel=el(
      "section","","hcPanel"
    );

    if(title){
      panel.appendChild(
        el("h3",title)
      );
    }

    parent.appendChild(panel);

    return panel;
  }

  function tag(text){
    return el("span",text,"hcTag");
  }

  function actions(parent,items){
    const row=el(
      "div","","hcActions"
    );

    row.append(...items);

    parent.appendChild(row);

    return row;
  }

  function labeled(text,control){
    const wrapper=el("div");

    const label=el("label",text);

    label.appendChild(control);

    wrapper.appendChild(label);

    return wrapper;
  }

  function currentBook(){
    return books[bookIndex];
  }

  function ref(){
    return currentBook().name+
      " "+chapter;
  }

  function scriptureURL(reference){
    return "https://www.biblegateway.com/passage/?search="+
      encodeURIComponent(reference)+
      "&version=KJV";
  }

  function persist(){
    try{
      localStorage.setItem(
        storageKey,
        JSON.stringify(store)
      );
      return true;
    }catch(error){
      return false;
    }
  }

  function download(text,filename){
    const blob=new Blob(
      [text],
      {type:"text/plain;charset=utf-8"}
    );

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;
    a.download=filename;

    document.body.appendChild(a);

    a.click();

    a.remove();

    setTimeout(
      ()=>URL.revokeObjectURL(url),
      1000
    );
  }

  async function copy(text){
    try{
      await navigator.clipboard.writeText(
        text
      );

      alert("Research copied.");

    }catch(error){

      download(
        text,
        "DesertBible-historical-research.txt"
      );
    }
  }

  function save(title,text){
    const index=store.saved.findIndex(
      item=>item.title===title
    );

    const record={
      title,
      text
    };

    if(index>=0){
      store.saved[index]=record;
    }else{
      store.saved.push(record);
    }

    alert(
      persist()
        ?"Research saved."
        :"Storage unavailable. Export this research."
    );
  }

  function sourceText(keys){
    return [...new Set(keys)]
      .filter(key=>sources[key])
      .map(key=>
        sources[key][0]+
        "\n"+
        sources[key][2]
      )
      .join("\n\n");
  }

  function sourceLinks(parent,keys){

    const details=el("details");

    details.appendChild(
      el("summary","Research sources")
    );

    [...new Set(keys)].forEach(key=>{

      if(!sources[key]) return;

      const item=sources[key];

      const row=el(
        "div","","hcEntry"
      );

      row.append(
        link(item[0],item[2]),
        el("p",item[1],"hcMuted")
      );

      details.appendChild(row);

    });

    parent.appendChild(details);
  }

  function periodFor(book){
    return periods.find(
      period=>period.id===book.period
    );
  }

  function bookReport(book){

    const period=periodFor(book);

    return [
      "DESERTBIBLE — HISTORICAL BOOK BACKGROUND",
      book.name,
      "",
      "DATE AND CHRONOLOGY",
      book.date,
      "",
      "AUDIENCE",
      book.audience,
      "",
      "AUTHORSHIP AND COMPOSITION",
      book.authorship,
      "",
      "BOOK-SPECIFIC BACKGROUND",
      book.background,
      "",
      "RELATED HISTORICAL ENVIRONMENT",
      period.name,
      period.date,
      period.region,
      period.politics,
      period.society,
      period.religion,
      "",
      "HISTORICAL LIMITATIONS",
      period.caution,
      "The associated historical period is a research lens, not a precise composition date for the entire book.",
      "",
      "FURTHER RESEARCH",
      sourceText([
        book.source,
        ...period.sources
      ]),
      "",
      "DesertBible editorial research."
    ].join("\n");
  }

  function studyReport(study){
    return [
      "DESERTBIBLE — HISTORICAL PASSAGE STUDY",
      study.book+" "+study.chapter,
      study.title,
      "",
      "DATE",
      study.date,
      "",
      "HISTORICAL SETTING",
      study.setting,
      "",
      "POLITICAL ENVIRONMENT",
      study.politics,
      "",
      "SOCIAL ENVIRONMENT",
      study.society,
      "",
      "RELIGIOUS ENVIRONMENT",
      study.religion,
      "",
      "HISTORICAL OBSERVATIONS",
      ...study.points.map(
        (point,i)=>(i+1)+". "+point
      ),
      "",
      "RELATED EVIDENCE",
      ...study.evidence.map(name=>{

        const item=evidence.find(
          row=>row[0]===name
        );

        if(!item) return name;

        return item[0]+
          "\n"+item[4]+
          "\nLimitation: "+item[5];

      }),
      "",
      "RESEARCH LIMITATIONS",
      study.caution,
      "",
      "RESEARCH SOURCES",
      sourceText(study.sources),
      ...(study.extra||[]).map(
        item=>item.join("\n")
      ),
      "",
      "DesertBible editorial research."
    ].join("\n");
  }

  function evidenceReport(item){
    return [
      "DESERTBIBLE — HISTORICAL EVIDENCE",
      item[0],
      "Date: "+item[1],
      "Source type: "+item[2],
      "Related Scripture: "+item[3],
      "",
      "HISTORICAL CONTRIBUTION",
      item[4],
      "",
      "EVIDENTIARY LIMITATION",
      item[5],
      "",
      "Research collection or publication:",
      sourceText([item[6]])
    ].join("\n");
  }

  function addEvidence(parent,item,compact=false){

    const card=el(
      "article","","hcCard"
    );

    card.append(
      tag(item[2]),
      el("h3",item[0]),
      el("p",item[1],"hcMuted"),
      el("p","Related Scripture: "+item[3])
    );

    card.append(
      el("h4","Historical contribution"),
      el("p",item[4],"hcEvidence"),
      el("h4","Evidentiary limitation"),
      el("p",item[5],"hcWarning")
    );

    card.appendChild(
      link(
        sources[item[6]][0],
        sources[item[6]][2]
      )
    );

    card.appendChild(
      el("p",
        "Research source or collection gateway; not necessarily an individual object record.",
        "hcMuted"
      )
    );

    if(!compact){

      const report=evidenceReport(item);

      actions(card,[
        btn("Save evidence",()=>{
          save(item[0],report);
        }),
        btn("Copy evidence",()=>{
          copy(report);
        }),
        btn("Download",()=>{
          download(
            report,
            "DesertBible-evidence.txt"
          );
        })
      ]);
    }

    parent.appendChild(card);
  }

  function addPeriod(parent,period){

    const card=el(
      "article","","hcCard"
    );

    card.append(
      tag(period.date),
      el("h3",period.name),
      el("p",period.region,"hcMuted")
    );

    field(card,
      "Political environment",
      period.politics
    );

    field(card,
      "Social environment",
      period.society
    );

    field(card,
      "Religious environment",
      period.religion
    );

    field(card,
      "Related biblical material",
      period.refs.join("; ")
    );

    card.append(
      el("h4","Historical limitations"),
      el("p",period.caution,"hcWarning")
    );

    sourceLinks(card,period.sources);

    const report=[
      period.name,
      period.date,
      period.region,
      "",
      period.politics,
      period.society,
      period.religion,
      "",
      period.caution,
      "",
      sourceText(period.sources)
    ].join("\n");

    actions(card,[
      btn("Save period",()=>{
        save(period.name,report);
      }),
      btn("Download background",()=>{
        download(
          report,
          "DesertBible-historical-period.txt"
        );
      })
    ]);

    parent.appendChild(card);
  }

  function addBook(parent,book){

    const card=el(
      "article","","hcCard"
    );

    const period=periodFor(book);

    card.append(
      el("h3",book.name),
      tag(period.name)
    );

    field(card,
      "Date and chronology",
      book.date
    );

    field(card,
      "Audience and readership",
      book.audience
    );

    field(card,
      "Authorship and composition",
      book.authorship
    );

    field(card,
      "Historical background",
      book.background
    );

    sourceLinks(
      card,
      [book.source,...period.sources]
    );

    const report=bookReport(book);

    actions(card,[
      btn("Explore Scripture",()=>{

        bookIndex=book.id;

        chapter=1;

        tab="passage";

        render();

      }),
      btn("Save background",()=>{
        save(
          book.name+" — historical background",
          report
        );
      }),
      btn("Download",()=>{
        download(
          report,
          book.name.replace(/\s+/g,"-")+
          "-historical-context.txt"
        );
      })
    ]);

    parent.appendChild(card);
  }

  function addStudy(parent,study){

    const card=el(
      "article","","hcCard"
    );

    card.append(
      tag(study.book+" "+study.chapter),
      el("h3",study.title),
      el("p",study.date,"hcMuted")
    );

    field(card,
      "Historical setting",
      study.setting
    );

    field(card,
      "Political environment",
      study.politics
    );

    field(card,
      "Social and economic environment",
      study.society
    );

    field(card,
      "Religious environment",
      study.religion
    );

    card.appendChild(
      el("h4","Historical observations")
    );

    study.points.forEach(point=>{

      card.appendChild(
        el("div",point,"hcEvent")
      );

    });

    if(study.evidence.length){

      card.appendChild(
        el("h4","Related historical evidence")
      );

      study.evidence.forEach(name=>{

        const item=evidence.find(
          row=>row[0]===name
        );

        if(!item) return;

        const details=el("details");

        details.appendChild(
          el("summary",name)
        );

        addEvidence(
          details,item,true
        );

        card.appendChild(details);

      });
    }

    card.append(
      el("h4","Historical and interpretive limitations"),
      el("p",study.caution,"hcWarning")
    );

    sourceLinks(card,study.sources);

    (study.extra||[]).forEach(item=>{

      card.append(
        link(item[0],item[1]),
        el("div")
      );

    });

    const report=studyReport(study);

    actions(card,[
      btn("Save study",()=>{
        save(
          study.book+" "+study.chapter+
          " — "+study.title,
          report
        );
      }),
      btn("Copy study",()=>{
        copy(report);
      }),
      btn("Download study",()=>{
        download(
          report,
          "DesertBible-historical-study.txt"
        );
      }),
      btn("Read Scripture",()=>{

        bookIndex=books.findIndex(
          book=>book.name===study.book
        );

        chapter=study.chapter;

        tab="passage";

        render();

      })
    ]);

    parent.appendChild(card);
  }

  async function loadScripture(
    reference,edition
  ){

    const key=edition+":"+reference;

    if(cache.has(key)){
      return cache.get(key);
    }

    const controller=
      new AbortController();

    const timeout=setTimeout(
      ()=>controller.abort(),
      20000
    );

    try{

      const response=await fetch(
        "https://bible-api.com/"+
        encodeURIComponent(reference)+
        "?translation="+edition,
        {signal:controller.signal}
      );

      if(!response.ok){
        throw new Error(
          "Scripture service HTTP "+
          response.status
        );
      }

      const data=await response.json();

      if(!Array.isArray(data.verses) ||
         !data.verses.length){

        throw new Error(
          "No Scripture verses returned."
        );

      }

      cache.set(key,data.verses);

      return data.verses;

    }finally{

      clearTimeout(timeout);

    }
  }

  function renderPassage(){

    const sequence=++requestId;

    const book=currentBook();

    const reference=ref();

    const period=periodFor(book);

    output.append(
      el("h3","Historical Passage Explorer"),
      el("p",
        "Select any biblical book and chapter to examine its text, book-specific background and related historical environment."
      )
    );

    const bookSelect=el("select");

    books.forEach(book=>{

      bookSelect.appendChild(
        opt(
          String(book.id),
          book.name
        )
      );

    });

    bookSelect.value=String(bookIndex);

    const chapterSelect=el("select");

    for(let i=1;i<=book.chapters;i++){

      chapterSelect.appendChild(
        opt(String(i),"Chapter "+i)
      );

    }

    chapterSelect.value=String(chapter);

    const translationSelect=el("select");

    [
      ["web","World English Bible"],
      ["kjv","King James Version"],
      ["asv","American Standard Version"]
    ].forEach(([value,name])=>{

      translationSelect.appendChild(
        opt(value,name)
      );

    });

    translationSelect.value=translation;

    const controls=el(
      "div","","hcGrid"
    );

    controls.append(
      labeled("Biblical book",bookSelect),
      labeled("Chapter",chapterSelect),
      labeled("Translation",translationSelect)
    );

    output.appendChild(controls);

    bookSelect.addEventListener(
      "change",()=>{

        bookIndex=Number(
          bookSelect.value
        );

        chapter=1;

        render();

      }
    );

    chapterSelect.addEventListener(
      "change",()=>{

        chapter=Number(
          chapterSelect.value
        );

        render();

      }
    );

    translationSelect.addEventListener(
      "change",()=>{

        translation=
          translationSelect.value;

        render();

      }
    );

    const previous=btn(
      "Previous chapter",()=>{

        if(chapter>1){

          chapter--;

        }else if(bookIndex>0){

          bookIndex--;

          chapter=currentBook().chapters;

        }

        render();

      }
    );

    previous.disabled=
      bookIndex===0&&chapter===1;

    const next=btn(
      "Next chapter",()=>{

        if(chapter<currentBook().chapters){

          chapter++;

        }else if(bookIndex<books.length-1){

          bookIndex++;

          chapter=1;

        }

        render();

      }
    );

    next.disabled=
      bookIndex===books.length-1&&
      chapter===book.chapters;

    actions(output,[
      previous,
      next,
      link(
        "External Scripture reader",
        scriptureURL(reference)
      ),
      link(
        "Original-language research",
        "https://www.stepbible.org/?q="+
        encodeURIComponent(
          "reference="+reference
        )
      )
    ]);

    const heading=section(
      output,reference
    );

    heading.append(
      tag(period.name),
      el("p",book.date),
      el("p",
        "The period association identifies a useful research setting; it does not assign the entire book to one composition date.",
        "hcMuted"
      )
    );

    const scripture=el("details");

    scripture.appendChild(
      el("summary","Read Scripture")
    );

    const status=el(
      "p","Loading Scripture…","hcMuted"
    );

    status.setAttribute(
      "role","status"
    );

    scripture.appendChild(status);

    heading.appendChild(scripture);

    const matching=studies.filter(
      study=>
        study.book===book.name&&
        study.chapter===chapter
    );

    if(matching.length){

      const detailed=section(
        output,
        "Detailed chapter research"
      );

      matching.forEach(
        study=>addStudy(detailed,study)
      );

    }else{

      const panel=section(
        output,
        "Historical research coverage"
      );

      panel.appendChild(
        el("p",
          "This passage includes Scripture, book-level historical context and associated period research. A dedicated editorial study of this chapter has not been published."
        )
      );

      actions(panel,[
        btn("Record chapter research",()=>{

          noteReference=reference;

          tab="notes";

          render();

        })
      ]);
    }

    const context=section(
      output,
      "Book-specific historical background"
    );

    addBook(context,book);

    const environment=section(
      output,
      "Associated historical environment"
    );

    addPeriod(environment,period);

    if(book.name==="Micah"){

      const timelines=section(
        output,
        "Micah's historical framework"
      );

      [
        ["745–727 BCE",
         "Tiglath-pileser III reigns over Assyria."],
        ["Approximately 734–732 BCE",
         "Syro-Ephraimite crisis and Assyrian intervention."],
        ["Approximately 722–720 BCE",
         "Fall of Samaria and Assyrian consolidation."],
        ["701 BCE",
         "Sennacherib campaigns against Judah."],
        ["Late seventh or early sixth century BCE setting",
         "Jeremiah 26:18 preserves a later biblical citation of Micah 3:12."]
      ].forEach(([date,title])=>{

        const item=el(
          "div","","hcEvent"
        );

        item.append(
          el("small",date),
          el("strong",title)
        );

        timelines.appendChild(item);

      });

      sourceLinks(timelines,[
        "rinap","oxford","chronology"
      ]);
    }

    actions(output,[
      btn("Open research notebook",()=>{

        noteReference=reference;

        tab="notes";

        render();

      }),
      btn("Download complete context",()=>{

        const report=[
          reference,
          bookReport(book),
          ...matching.map(studyReport)
        ].join("\n\n================\n\n");

        download(
          report,
          "DesertBible-complete-context.txt"
        );

      })
    ]);

    loadScripture(
      reference,translation
    ).then(rows=>{

      if(sequence!==requestId ||
         !scripture.isConnected){
        return;
      }

      status.textContent=
        rows.length+
        " verses • "+
        translationSelect.options[
          translationSelect.selectedIndex
        ].textContent;

      rows.forEach(row=>{

        const line=el(
          "div","","hcVerse"
        );

        line.append(
          el("strong",String(row.verse)),
          document.createTextNode(
            String(row.text||"").trim()
          )
        );

        scripture.appendChild(line);

      });

    }).catch(error=>{

      if(sequence!==requestId ||
         !scripture.isConnected){
        return;
      }

      status.textContent=
        "Scripture service unavailable. "+
        "Historical research remains accessible.";

      actions(scripture,[
        btn("Retry Scripture",render),
        link(
          "Read external Scripture",
          scriptureURL(reference)
        )
      ]);

      console.warn(error);

    });
  }

  function searchableLibrary(config){

    output.append(
      el("h3",config.title),
      el("p",config.description)
    );

    const search=el("input");

    search.type="search";

    search.placeholder=config.placeholder;

    search.setAttribute(
      "aria-label",
      config.placeholder
    );

    const controls=el(
      "div","","hcGrid"
    );

    controls.appendChild(search);

    let filter=null;

    if(config.filters){

      filter=el("select");

      config.filters.forEach(
        ([value,title])=>{

          filter.appendChild(
            opt(value,title)
          );

        }
      );

      filter.setAttribute(
        "aria-label","Filter research"
      );

      controls.appendChild(filter);
    }

    output.appendChild(controls);

    const results=el("div");

    output.appendChild(results);

    let page=1;

    const pageSize=config.pageSize||6;

    function draw(){

      results.replaceChildren();

      const term=search.value
        .trim().toLowerCase();

      const matches=config.items.filter(
        item=>{

          const text=JSON.stringify(item)
            .toLowerCase()+" "+
            (
              config.searchText
              ? config.searchText(item)
                .toLowerCase()
              : ""
            );

          return text.includes(term)&&
            (
              !filter ||
              config.filter(
                item,filter.value
              )
            );

        }
      );

      const totalPages=Math.max(
        1,
        Math.ceil(
          matches.length/pageSize
        )
      );

      page=Math.min(page,totalPages);

      results.appendChild(
        el("p",
          matches.length+" research records",
          "hcMuted"
        )
      );

      const cards=el(
        "div","",
        config.single?"":"hcGrid"
      );

      matches.slice(
        (page-1)*pageSize,
        page*pageSize
      ).forEach(item=>{

        if(config.single){

          const panel=el(
            "section","","hcPanel"
          );

          config.draw(panel,item);

          cards.appendChild(panel);

        }else{

          config.draw(cards,item);

        }

      });

      results.appendChild(cards);

      if(!matches.length){

        results.appendChild(
          el("p",
            "No research records match this search."
          )
        );

      }

      const previous=btn(
        "Previous",()=>{

          page--;

          draw();

        }
      );

      const next=btn(
        "Next",()=>{

          page++;

          draw();

        }
      );

      previous.disabled=page<=1;

      next.disabled=page>=totalPages;

      actions(results,[
        previous,
        el("span",
          "Page "+page+
          " of "+totalPages
        ),
        next
      ]);
    }

    search.addEventListener(
      "input",()=>{

        page=1;

        draw();

      }
    );

    if(filter){

      filter.addEventListener(
        "change",()=>{

          page=1;

          draw();

        }
      );
    }

    draw();
  }

  function renderBooks(){

    searchableLibrary({

      title:"Biblical Book Backgrounds",

      description:
        "Historical introductions covering all 66 biblical books.",

      placeholder:
        "Search books, authors, audiences or historical themes",

      items:books,

      filters:[
        ["all","Entire Bible"],
        ["ot","Old Testament"],
        ["nt","New Testament"]
      ],

      filter:(book,value)=>
        value==="all"||
        (value==="ot"&&book.id<39)||
        (value==="nt"&&book.id>=39),

      searchText:book=>
        periodFor(book).name,

      draw:addBook,

      pageSize:6

    });
  }

  function renderPeriods(){

    searchableLibrary({

      title:"Historical Periods and Civilizations",

      description:
        "Investigate changing kingdoms, imperial administrations, societies and religious institutions.",

      placeholder:
        "Search Assyria, Babylon, Persia, Rome…",

      items:periods,

      draw:addPeriod,

      pageSize:6

    });
  }

  function renderEvidence(){

    const types=[
      ...new Set(
        evidence.map(
          item=>item[2]
        )
      )
    ].sort();

    searchableLibrary({

      title:"Historical Evidence Catalogue",

      description:
        "Examine external records and their historical contributions without overstating what they establish.",

      placeholder:
        "Search inscriptions, manuscripts, rulers or Scripture",

      items:evidence,

      filters:[
        ["all","All evidence types"],
        ...types.map(type=>[type,type])
      ],

      filter:(item,value)=>
        value==="all"||
        item[2]===value,

      draw:(parent,item)=>
        addEvidence(parent,item),

      pageSize:6

    });
  }

  function renderStudies(){

    searchableLibrary({

      title:"Detailed Historical Studies",

      description:
        "Explore manually prepared historical investigations with political, social and religious context, evidence and limitations.",

      placeholder:
        "Search Micah, Jerusalem, Exodus, Paul…",

      items:studies,

      draw:addStudy,

      single:true,

      pageSize:4

    });
  }

  function renderReception(){

    output.append(
      el("h3",
        "Early Christian Reception History"
      ),
      el("p",
        "Investigate how Christian communities developed and interpreted Scripture after the apostolic period."
      ),
      el("p",
        "This material describes later historical reception. It must not be confused with the original historical setting of a biblical passage.",
        "hcWarning"
      )
    );

    reception.forEach(
      ([date,title,description,source])=>{

        const panel=el(
          "article","","hcEvent"
        );

        panel.append(
          el("small",date),
          el("h3",title),
          el("p",description),
          link(
            sources[source][0],
            sources[source][2]
          )
        );

        const report=[
          title,
          date,
          description,
          "",
          sourceText([source])
        ].join("\n");

        actions(panel,[
          btn("Save historical record",()=>{
            save(title,report);
          })
        ]);

        output.appendChild(panel);

      }
    );
  }

  function renderSources(){

    const items=Object.values(sources);

    searchableLibrary({

      title:"Historical Research Library",

      description:
        "Primary-text collections, university research, museum catalogues and early Christian literature.",

      placeholder:
        "Search universities, museums or research collections",

      items,

      pageSize:9,

      draw:(parent,item)=>{

        const card=el(
          "article","","hcCard"
        );

        card.append(
          el("h3",item[0]),
          el("p",item[1]),
          link(
            "Open research source",
            item[2]
          )
        );

        parent.appendChild(card);
      }

    });
  }

  function renderSaved(){

    output.append(
      el("h3","Saved Historical Research")
    );

    if(!store.saved.length){

      output.appendChild(
        el("p",
          "Save historical backgrounds, evidence records or studies to build your research library."
        )
      );

      return;
    }

    store.saved.forEach(item=>{

      const card=section(
        output,item.title
      );

      const details=el("details");

      const text=el(
        "p",item.text
      );

      text.style.whiteSpace="pre-wrap";

      details.append(
        el("summary","Read saved research"),
        text
      );

      card.appendChild(details);

      actions(card,[
        btn("Copy",()=>{
          copy(item.text);
        }),
        btn("Download",()=>{
          download(
            item.text,
            "DesertBible-saved-history.txt"
          );
        }),
        btn("Remove",()=>{

          store.saved=store.saved.filter(
            saved=>saved.title!==item.title
          );

          persist();

          render();

        })
      ]);

    });

    actions(output,[
      btn("Export all research",()=>{

        download(
          store.saved
            .map(item=>item.text)
            .join("\n\n============\n\n"),
          "DesertBible-historical-library.txt"
        );

      })
    ]);
  }

  function renderNotes(){

    output.append(
      el("h3","Historical Research Notebook"),
      el("p",
        "Document evidence, chronological questions, scholarly disagreements and historical observations."
      )
    );

    const reference=el("input");

    reference.value=
      noteReference||ref();

    output.appendChild(
      labeled(
        "Study reference",
        reference
      )
    );

    let active=reference.value.trim();

    const textarea=el("textarea");

    textarea.setAttribute(
      "aria-label",
      "Historical research notes"
    );

    textarea.placeholder=
      "Document historical observations, sources, page numbers and unresolved questions.";

    textarea.value=
      Object.prototype.hasOwnProperty.call(
        store.notes,active
      )
      ? String(store.notes[active])
      : "";

    output.appendChild(textarea);

    const status=el(
      "p","","hcMuted"
    );

    status.setAttribute(
      "role","status"
    );

    function saveNote(){

      if(!active) return;

      Object.defineProperty(
        store.notes,
        active,
        {
          value:textarea.value,
          writable:true,
          enumerable:true,
          configurable:true
        }
      );

      status.textContent=
        persist()
        ?"Notes saved locally."
        :"Storage unavailable. Export your notes.";

    }

    function openNote(value){

      saveNote();

      active=value.trim();

      if(!active){
        active=ref();
      }

      noteReference=active;

      reference.value=active;

      textarea.value=
        Object.prototype.hasOwnProperty.call(
          store.notes,active
        )
        ? String(store.notes[active])
        : "";

      status.textContent="";

    }

    textarea.addEventListener(
      "input",saveNote
    );

    reference.addEventListener(
      "change",()=>{

        openNote(reference.value);

      }
    );

    actions(output,[
      btn("Save notes",saveNote),

      btn("Insert historical research framework",()=>{

        textarea.value+=
          (textarea.value?"\n\n":"")+
          "PASSAGE AND RESEARCH QUESTION\n\n"+
          "HISTORICAL DATE AND SETTING\n\n"+
          "POLITICAL CONDITIONS\n\n"+
          "SOCIAL AND RELIGIOUS CONDITIONS\n\n"+
          "PRIMARY HISTORICAL EVIDENCE\n\n"+
          "SCHOLARLY INTERPRETATIONS\n\n"+
          "SOURCE CITATIONS AND PAGE NUMBERS\n\n"+
          "EVIDENTIARY LIMITATIONS\n\n"+
          "UNRESOLVED QUESTIONS\n";

        saveNote();

      }),

      btn("Copy notes",()=>{

        copy(
          active+"\n\n"+
          textarea.value
        );

      }),

      btn("Download notes",()=>{

        download(
          active+"\n\n"+
          textarea.value,
          "DesertBible-historical-notes.txt"
        );

      }),

      btn("Export entire notebook",()=>{

        saveNote();

        download(
          Object.entries(store.notes)
            .map(([key,value])=>
              key+"\n\n"+value
            )
            .join("\n\n==========\n\n"),
          "DesertBible-historical-notebook.txt"
        );

      })
    ]);

    output.appendChild(status);

    const entries=Object.keys(
      store.notes
    );

    if(entries.length){

      output.appendChild(
        el("h4","Stored study references")
      );

      entries.forEach(key=>{

        actions(output,[
          btn(key,()=>{
            openNote(key);
          }),
          btn("Delete",()=>{

            if(!confirm(
              "Delete notes for "+key+"?"
            )) return;

            delete store.notes[key];

            if(active===key){

              active="";

              noteReference="";

              textarea.value="";

            }

            persist();

            render();

          })
        ]);

      });
    }

    output.appendChild(
      el("p",
        "Notes and bookmarks are stored on this browser. They are not synchronized across devices. Export important research for backup.",
        "hcMuted"
      )
    );
  }

  function render(){

    requestId++;

    output.replaceChildren();

    root.querySelectorAll(
      "[data-hc-tab]"
    ).forEach(button=>{

      const active=
        button.dataset.hcTab===tab;

      button.classList.toggle(
        "hcActive",active
      );

      button.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

    const views={
      passage:renderPassage,
      books:renderBooks,
      periods:renderPeriods,
      evidence:renderEvidence,
      studies:renderStudies,
      reception:renderReception,
      sources:renderSources,
      saved:renderSaved,
      notes:renderNotes
    };

    if(views[tab]){
      views[tab]();
    }
  }

  $("hcBooks").textContent=
    books.length;

  $("hcPeriods").textContent=
    periods.length;

  $("hcEvidence").textContent=
    evidence.length;

  $("hcStudies").textContent=
    studies.length;

  root.querySelectorAll(
    "[data-hc-tab]"
  ).forEach(button=>{

    button.addEventListener(
      "click",()=>{

        tab=button.dataset.hcTab;

        render();

      }
    );

  });

  $("hcClose").addEventListener(
    "click",()=>{

      requestId++;

      workspace.remove();

    }
  );

  render();

  workspace.scrollIntoView({
    behavior:"smooth",
    block:"start"
  });
}




