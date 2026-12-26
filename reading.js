// Selected background reading by stable event ID. Original catalog links are retained.
;(()=>{
 const references={
  e0: "https://pubmed.ncbi.nlm.nih.gov/21646521/", // Beyond Africa
  e1: "https://humanorigins.si.edu/evidence/behavior/stone-tools/early-stone-age-tools", // Stone hand axes
  e3: "https://pubmed.ncbi.nlm.nih.gov/15118160/", // Fires by the lake
  e4: "https://humanorigins.si.edu/evidence/behavior/hearths-shelters", // Life around hearths
  e5: "https://pubmed.ncbi.nlm.nih.gov/28593953/", // Early Homo sapiens
  e6: "https://www.nature.com/articles/nature11789", // A warmer world
  e7: "https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens", // Journeys out of Africa
  e8: "https://www.nature.com/articles/s41562-021-01106-8", // Reaching Sahul
  e9: "https://whc.unesco.org/en/list/1426/", // Chauvet cave art
  e10: "https://polarmet.osu.edu/PolarMet/paleonwp.php", // Ice sheets at their peak
  e11: "https://www.nature.com/articles/s41598-024-54592-x", // Across the Americas
  e12: "https://en.wikipedia.org/wiki/Holocene", // The Holocene begins
  e13: "https://www.metmuseum.org/toah/ht/02/wam.html", // Cultivating grain
  e14: "https://whc.unesco.org/en/list/1405/", // Çatalhöyük
  e15: "https://www.nature.com/articles/nature19310", // Farmers move west
  e16: "https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/inventing-metallurgy-in-western-eurasia-a-look-through-the-microscope-lens/F99DD8BDE33F603786CF81FB9871D316", // Working copper
  e17: "https://www.cambridge.org/core/journals/antiquity/article/abs/earliest-evidence-of-wheeled-vehicles-in-europe-and-the-near-east/4835B594180234DC116F6F0105771573", // Wheeled transport
  e19: "https://smarthistory.org/palette-of-king-narmer/", // Egypt unifies
  e23: "https://www.metmuseum.org/essays/the-akkadian-period-ca-2350-2150-b-c", // Akkadian Empire
  e24: "https://smarthistory.org/ziggurat-of-ur/", // Great Ziggurat of Ur
  e25: "https://www.metmuseum.org/toah/ht/02/nc", // Trade across Asia
  e26: "https://www.worldhistory.org/Code_of_Hammurabi/", // Hammurabi’s laws
  e27: "https://www.clevelandart.org/art/1989.150", // Shang bronze casting
  e28: "https://www.worldhistory.org/timeline/Bronze_Age_Collapse/", // Bronze Age upheaval
  e29: "https://www.nature.com/articles/s41559-022-01735-w", // Settling the Pacific
  e30: "https://www.worldhistory.org/Polis/", // Greek city-states
  e31: "https://www.metmuseum.org/essays/qin-dynasty-221-206-b-c", // Qin unification
  e32: "https://www.unesco.org/en/silk-roads/about-silk-roads", // Silk Road networks
  e33: "https://www.metmuseum.org/essays/the-roman-empire-27-b-c-393-a-d", // Imperial Rome
  e34: "https://www.worldhistory.org/Maya_Civilization/", // Classic Maya cities
  e35: "https://www.metmuseum.org/essays/tang-dynasty-618-906", // Tang dynasty
  e36: "https://worldwidevoyage.hokulea.com/education-at-sea/polynesian-navigation/polynesian-non-instrument-wayfinding/hawaiian-star-lines/", // Pacific navigators
  e37: "https://whc.unesco.org/en/list/483", // Chichén Itzá
  e38: "https://www.worldhistory.org/Mongol_Empire/", // Mongol expansion
  e39: "https://www.worldhistory.org/Mansa_Musa_I/", // Mansa Musa’s pilgrimage
  e40: "https://wwws.loc.gov/exhibits/bibles/the-gutenberg-bible.html", // Movable type in Europe
  e41: "https://loc.gov/exhibits/exploring-the-early-americas/columbus-and-the-taino.html", // Atlantic encounters
  e42: "https://www.metmuseum.org/exhibitions/listings/2013/interwoven-globe", // Ocean trade expands
  e43: "https://www.worldhistory.org/British_Industrial_Revolution/", // Industrialization
  e44: "https://blog.railwaymuseum.org.uk/shildon-the-cradle-of-the-railways-and-locomotion-no-1/", // Steam railways
  e45: "https://www.nps.gov/articles/wright-brothers-national-memorial-site-of-the-first-controlled-powered-flight-teaching-with-historic-places.htm", // Powered flight
  e48: "https://www.un.org/sustainabledevelopment/blog/2024/07/press-release-wpp2024/", // The present
  t1: "https://www.worldhistory.org/article/862/the-step-pyramid-of-djoser-at-saqqara/", // Imhotep and the step pyramid
  t2: "https://www.worldhistory.org/gilgamesh/", // Gilgamesh in verse
  t3: "https://www.worldhistory.org/hatshepsut/", // Hatshepsut rules Egypt
  t4: "https://www.worldhistory.org/Tutankhamun/", // Tutankhamun becomes king
  t5: "https://www.worldhistory.org/article/147/the-battle-of-kadesh--the-poem-of-pentaur/", // Battle of Kadesh
  t6: "https://www.worldhistory.org/homer/", // Homer’s epics
  t7: "https://www.worldhistory.org/Olympic_Games/", // Ancient Olympic Games
  t8: "https://www.worldhistory.org/Romulus_and_Remus/", // Rome’s legendary founding
  t9: "https://jewishvirtuallibrary.org/exile-babylonian", // Exile in Babylon
  t11: "https://www.worldhistory.org/Cyrus_the_Great/", // Cyrus takes Babylon
  t12: "https://www.worldhistory.org/Athenian_Democracy/", // Athenian democracy
  t13: "https://www.worldhistory.org/marathon/", // Battle of Marathon
  t14: "https://www.worldhistory.org/timeline/Persian_Wars/", // Thermopylae and Salamis
  t16: "https://www.worldhistory.org/Peloponnesian_War/", // Athens and Sparta at war
  t17: "https://www.worldhistory.org/socrates/", // Socrates on trial
  t18: "https://www.worldhistory.org/plato/", // Plato’s Academy
  t21: "https://www.worldhistory.org/Battle_of_Gaugamela/", // Battle of Gaugamela
  t22: "https://www.worldhistory.org/article/660/battle-of-hydaspes/", // Alexander reaches India
  t24: "https://www.worldhistory.org/Euclid/", // Euclid’s Elements
  t25: "https://www.worldhistory.org/hannibal/", // Hannibal crosses the Alps
  t26: "https://www.worldhistory.org/timeline/Han_Dynasty/", // Liu Bang becomes emperor
  t27: "https://www.worldhistory.org/Third_Punic_War/", // Rome destroys Carthage
  t28: "https://www.worldhistory.org/spartacus/", // Spartacus rebels
  t29: "https://www.worldhistory.org/Cleopatra_VII/", // Cleopatra takes the throne
  t30: "https://www.worldhistory.org/Julius_Caesar/", // Caesar crosses the Rubicon
  t32: "https://www.worldhistory.org/Battle_of_Actium/", // Battle of Actium
  t33: "https://www.worldhistory.org/article/2545/nativity-of-jesus/", // Birth of Jesus
  t34: "https://www.worldhistory.org/crucifixion/", // Crucifixion of Jesus
  t35: "https://etc.worldhistory.org/education/magnum-incendium-romae-the-great-fire-of-rome-64-ad-nero-the-arsonist-on-screen", // Great Fire of Rome
  t36: "https://www.worldhistory.org/timeline/Colosseum/", // The Colosseum opens
  t37: "https://en.wikipedia.org/wiki/Yellow_Turban_Rebellion", // Yellow Turban uprising
  t38: "https://www.berkshirepublishing.com/ecph-china/2018/01/13/three-kingdoms-period-220-280-ce/", // Three Kingdoms
  t39: "https://www.worldhistory.org/Constantine_I/", // Constantine and Christianity
  t40: "https://libguides.regent.edu/nicaea/history", // Council of Nicaea
  t41: "https://www.worldhistory.org/timeline/Constantinople/", // Constantinople founded
  t42: "https://en.wikipedia.org/wiki/Sack_of_Rome_%28410%29", // The Visigoths sack Rome
  t43: "https://www.worldhistory.org/article/995/the-battle-of-the-catalaunian-fields/", // Attila enters Gaul
  t44: "https://www.worldhistory.org/article/835/fall-of-the-western-roman-empire/", // Western Rome falls
  t45: "https://www.worldhistory.org/article/1536/procopius-on-the-plague-of-justinian-text--comment/", // Plague of Justinian
  t46: "https://whc.unesco.org/en/list/1443/", // China’s Grand Canal
  t47: "https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-one/the-prophet-muhammad-and-the-origins-of-islam", // Muhammad’s first revelations
  t49: "https://www.worldhistory.org/Abu_Bakr/", // The first caliph
  t50: "https://www.worldhistory.org/Umayyad_Dynasty/", // Crossing into Iberia
  t52: "https://www.worldhistory.org/article/1197/viking-raids-in-britain/", // Vikings at Lindisfarne
  t53: "https://www.worldhistory.org/Charlemagne/", // Charlemagne crowned
  t54: "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/", // Al-Khwarizmi’s algebra
  t55: "https://www.metmuseum.org/essays/northern-song-dynasty-960-1127", // Song dynasty begins
  t56: "https://www.worldhistory.org/article/1335/the-civil-service-examinations-of-imperial-china/", // Imperial examinations
  t57: "https://www.metmuseum.org/met-publications/the-tale-of-genji-a-japanese-classic-illuminated", // The Tale of Genji
  t59: "https://www.worldhistory.org/First_Crusade/", // The First Crusade
  t60: "https://www.worldhistory.org/Saladin/", // Saladin takes Jerusalem
  t61: "https://www.worldhistory.org/Genghis_Khan/", // Genghis Khan
  t62: "https://www.archives.gov/exhibits/featured-documents/magna-carta", // Magna Carta
  t64: "https://en.wikipedia.org/wiki/Siege_of_Baghdad_(1258)", // Mongols take Baghdad
  t65: "https://www.worldhistory.org/Marco_Polo/", // Marco Polo sets out
  t66: "https://www.worldhistory.org/Kublai_Khan/", // Kublai Khan’s China
  t67: "https://core100.columbia.edu/course/literature-humanities/inferno", // Dante’s Divine Comedy
  t68: "https://www.metmuseum.org/exhibitions/listings/2009/arts-of-the-ming-dynasty", // The Ming dynasty
  t69: "https://www.worldhistory.org/Joan_of_Arc/", // Joan of Arc
  t71: "https://guides.loc.gov/gutenberg", // Gutenberg’s Bible
  t73: "https://www.worldhistory.org/timeline/Reconquista/", // Granada surrenders
  t74: "https://www.worldhistory.org/Vasco_da_Gama/", // Vasco da Gama reaches India
  t75: "https://www.louvre.fr/en/explore/visitor-trails/beyonce-and-jay-z-s-louvre-highlights/the-mona-lisa", // Leonardo’s Mona Lisa
  t76: "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html", // Michelangelo’s ceiling
  t78: "https://www.worldhistory.org/Ferdinand_Magellan/", // Magellan’s expedition
  t79: "https://www.worldhistory.org/article/2028/the-fall-of-tenochtitlan/", // Tenochtitlan falls
  t80: "https://www.worldhistory.org/Babur/", // Babur founds Mughal rule
  t81: "https://www.worldhistory.org/timeline/Atahualpa/", // Atahualpa captured
  t82: "https://www.worldhistory.org/English_Reformation/", // Henry VIII breaks with Rome
  t83: "https://www.worldhistory.org/Nicolaus_Copernicus/", // Copernicus and the Sun
  t84: "https://www.worldhistory.org/Spanish_Armada/", // The Spanish Armada
  t85: "https://www.folger.edu/explore/shakespeares-works/hamlet/", // Shakespeare’s Hamlet
  t86: "https://www.worldhistory.org/timeline/Edo_Period/", // Tokugawa Japan
  t87: "https://www.nps.gov/subjects/africanamericanheritage/400-years.htm", // Captive Africans in Virginia
  t88: "https://plimoth.org/for-students/homework-help/mayflower-and-mayflower-compact", // The Mayflower
  t89: "https://www.metmuseum.org/essays/the-qing-dynasty-1644-1911-painting", // The Qing enter Beijing
  t90: "https://www.londonmuseum.org.uk/collections/london-stories/great-fire-of-london/", // Great Fire of London
  t91: "https://royalsociety.org/blog/2014/07/principia/", // Newton’s Principia
  t92: "https://www.worldhistory.org/Seven_Years%27_War/", // Seven Years’ War
  t93: "https://nzhistory.govt.nz/page/european-voyaging-and-discovery", // Cook reaches New Zealand
  t94: "https://www.archives.gov/founding-docs/declaration", // American independence
  t95: "https://digital-classroom.nma.gov.au/defining-moments/first-fleet-arrives-sydney-cove", // First Fleet at Sydney Cove
  t96: "https://history.state.gov/milestones/1784-1800/haitian-rev", // Revolution in Saint-Domingue
  t97: "https://www.who.int/news-room/spotlight/history-of-vaccination/history-of-smallpox-vaccination", // Jenner and smallpox
  t98: "https://www.worldhistory.org/article/2251/coronation-of-napoleon-i/", // Napoleon crowned emperor
  t99: "https://www.bso.org/works/beethoven-symphony-no-5", // Beethoven’s Fifth
  t100: "https://www.nam.ac.uk/subjects/waterloo", // Battle of Waterloo
  t101: "https://scied.ucar.edu/learning-zone/how-climate-works/mount-tambora-and-year-without-summer", // Year without a summer
  t102: "https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/carabobo-battle", // Simón Bolívar at Carabobo
  t103: "https://www.nam.ac.uk/explore/first-china-war-1839-1842", // First Opium War
  t104: "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/", // Marx and Engels
  t105: "https://www.nam.ac.uk/explore/decisive-events-indian-mutiny", // Rebellion in India
  t106: "https://www.darwinproject.ac.uk/people/about-darwin/origin-species", // Darwin publishes Origin
  t107: "https://www.nps.gov/civilwar/overview.htm", // American Civil War
  t108: "https://afe.easia.columbia.edu/main_pop/kpct/kp_1750-1919.htm", // Meiji Restoration
  t109: "https://www.suezcanal.gov.eg/English/About/SuezCanal/Pages/CanalHistory.aspx", // Suez Canal opens
  t110: "https://www.loc.gov/everyday-mysteries/categories/technology/item/who-is-credited-with-inventing-the-telephone", // Bell’s telephone
  t111: "https://www.worldhistory.org/timeline/Berlin_Conference_1884-5/", // Berlin Conference
  t112: "https://sahistory.org.za/article/remembering-battle-adwa", // Adwa
  t113: "https://www.olympics.com/ioc/news/6-april-1896-the-100m-opens-the-first-olympic-games-of-the-modern-era", // Modern Olympics
  t114: "https://www.nobelprize.org/uploads/2018/06/pierre-curie-lecture.pdf#page=2", // Marie and Pierre Curie
  t115: "https://physicsworld.com/a/five-papers-that-shook-the-world/", // Einstein’s remarkable year
  t116: "https://history.state.gov/milestones/1899-1913/chinese-rev", // Revolution in China
  t117: "https://www.rmg.co.uk/stories/maritime-history/rms-titanic-facts", // Titanic sinks
  t118: "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/959198/pdf/1914-1918-Online-july_crisis_1914-2017-01-06.pdf#page=1", // World War I begins
  t119: "https://www.worldhistory.org/collection/311/russia-in-revolution-1905-17/", // Russian Revolution
  t120: "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/1918-commemoration/1918-pandemic-history.htm", // Influenza pandemic
  t121: "https://www.theworldwar.org/learn/about-wwi/nov-11-1918", // Armistice Day
  t122: "https://history.state.gov/milestones/1914-1920/paris-peace", // Treaty of Versailles
  t123: "https://www.archives.gov/milestone-documents/19th-amendment", // US women’s suffrage
  t124: "https://www.ashmolean.org/event/discovering-tutankhamun", // King Tut’s tomb opens
  t125: "https://www.nobelprize.org/uploads/2018/06/fleming-lecture.pdf#page=1", // Fleming finds penicillin
  t126: "https://www.federalreservehistory.org/essays/stock-market-crash-of-1929", // Wall Street crashes
  t127: "https://www.loc.gov/classroom-materials/new-deal/", // The New Deal
  t128: "https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1933-1938/hitler-appointed-chancellor", // Hitler becomes chancellor
  t129: "https://en.wikipedia.org/wiki/Second_Sino-Japanese_War", // War spreads in China
  t130: "https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939", // World War II begins
  t131: "https://encyclopedia.ushmm.org/content/en/article/introduction-to-the-holocaust", // The Holocaust
  t132: "https://www.nps.gov/perl/learn/historyculture/pearl-harbor.htm", // Pearl Harbor
  t133: "https://www.nationalww2museum.org/war/topics/d-day-and-normandy-campaign", // D-Day
  t134: "https://www.energy.gov/lm/timeline-events-1938-1950", // Hiroshima and Nagasaki
  t135: "https://www.un.org/en/about-us/history-of-the-un", // United Nations founded
  t136: "https://www.un.org/unispal/en/about-the-nakba", // Israel and the Nakba
  t137: "https://history.state.gov//milestones/1945-1952/chinese-rev", // Mao proclaims the PRC
  t138: "https://www.genome.gov/25520255/online-education-kit-1953-dna-double-helix", // DNA’s double helix
  t139: "https://loc.gov/exhibits/civil-rights-act/civil-rights-era.html", // Rosa Parks
  t140: "https://history.state.gov//countries/ghana", // Ghana gains independence
  t141: "https://www.nasa.gov/image-article/april-1961-first-human-entered-space/", // Yuri Gagarin in orbit
  t142: "https://history.state.gov/milestones/1961-1968/cuban-missile-crisis", // Cuban Missile Crisis
  t143: "https://www.nps.gov/nama/mow-history.htm", // March on Washington
  t144: "https://www.computerhistory.org/timeline/1969/", // ARPANET connects
  t145: "https://visit.archives.gov/whats-on/explore-exhibits/episode-12-fall-saigon", // The Vietnam War ends
  t146: "https://www.who.int/emergencies/situations/smallpox/", // Smallpox eradicated
  t147: "https://www.unscear.org/unscear/en/areas-of-work/chernobyl.html", // Chernobyl
  t148: "https://history.state.gov/milestones/1989-1992/collapse-soviet-union", // Soviet Union dissolves
  t149: "https://sahistory.org.za/dated-event/first-democratic-election-held-south-africa-0", // Nelson Mandela elected
  t150: "https://www.911memorial.org/learn/resources/911-primer", // September 11 attacks
  t151: "https://www.noaa.gov/jetstream/2004tsu_max", // Indian Ocean tsunami
  t152: "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone.html", // The iPhone arrives
  t153: "https://www.federalreservehistory.org/essays/great-recession-of-200709", // Global financial crisis
  t154: "https://unfccc.int/process-and-meetings/the-paris-agreement", // Paris Agreement
  t155: "https://www.who.int/europe/emergencies/situations/covid-19", // COVID-19 pandemic
  t156: "https://openai.com/index/chatgpt/", // ChatGPT launches
  x1: "https://humanorigins.si.edu/human-characteristics/language-symbols", // When did language emerge?
  x2: "https://www.nature.com/articles/s41598-019-42946-9", // Crossing open water
  x3: "https://www.sydney.edu.au/news-opinion/news/2024/06/29/the-beginnings-of-fashion.html", // Clothes that fit
  x4: "https://pubmed.ncbi.nlm.nih.gov/16516267/", // Huts beside the lake
  x5: "https://whc.unesco.org/en/list/1393/", // Natufian villages
  x6: "https://pubmed.ncbi.nlm.nih.gov/19549877/", // Granaries before crops
  x7: "https://pubmed.ncbi.nlm.nih.gov/24778242/", // Managing sheep and goats
  x8: "https://www.nature.com/articles/s41586-024-08112-6", // Cattle and the household
  x9: "https://www.worldhistory.org/article/9/agriculture-in-the-fertile-crescent--mesopotamia/", // Water for dry fields
  x10: "https://archaeology.org/news/2021/11/09/211110-turkey-neolithic-fabric/", // Weaving on a loom
  x11: "https://ejournals.epublishing.ekt.gr/index.php/geosociety/article/view/18588", // Obsidian across the sea
  x13: "https://www.metmuseum.org/essays/uruk-the-first-city", // Uruk becomes a city
  x15: "https://www.metmuseum.org/toah/ht/02/afe.html", // Egyptian hieroglyphs
  x19: "https://www.harappa.com/blog/mohenjo-daro-street-drains", // Drains beneath the streets
  x20: "https://www.metmuseum.org/essays/minoan-crete", // Minoan maritime centers
  x21: "https://smarthistory.org/knossos/", // The palace of Knossos
  x22: "https://www.metmuseum.org/art/collection/search/325851", // Tin and wool by caravan
  x23: "https://en.wikipedia.org/wiki/Chariot", // Chariots on the battlefield
  x24: "https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062", // Vedic oral traditions
  x25: "https://www.metmuseum.org/essays/the-phoenicians-1500-300-b-c", // Phoenician sea lanes
  x26: "https://www.metmuseum.org/essays/assyria-1365-609-b-c", // Neo-Assyrian expansion
  x27: "https://plato.stanford.edu/entries/presocratics/index.html", // Nature as a question
  x28: "https://www.worldhistory.org/Cyrus_the_Great/", // Cyrus builds an empire
  x29: "https://smarthistory.org/the-parthenon-athens/", // Building the Parthenon
  x30: "https://plato.stanford.edu/entries/aristotle/", // Aristotle’s school
  x32: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/", // Archimedes and the lever
  x33: "https://mathshistory.st-andrews.ac.uk/Biographies/Eratosthenes/", // Measuring Earth with shadows
  x34: "https://whc.unesco.org/en/list/438", // Walls across the frontier
  x35: "https://www.smithsonianmag.com/history/the-secrets-of-ancient-romes-buildings-234992/", // Concrete changes building
  x36: "https://whc.unesco.org/en/list/1107/", // Incense caravans
  x37: "https://www.worldhistory.org/article/758/roman-roads/", // Roads of the Roman Empire
  x40: "https://smarthistory.org/gupta-period/", // Gupta arts and sciences
  x41: "https://msb.net/about-us/rule-of-benedict/", // Benedictine communities
  x42: "https://www.metmuseum.org/essays/the-birth-of-islam", // The early caliphates expand
  x43: "https://www.qdl.qa/beginnings-science-islamic-world", // Scholars across the caliphate
  x44: "https://en.wikipedia.org/wiki/House_of_Wisdom", // The House of Wisdom
  x45: "https://ehes.org/2015/01/15/the-heavy-plough-and-the-agricultural-revolution-in-medieval-europe/", // Plowing heavier soils
  x46: "https://www.worldhistory.org/article/1980/trade--warfare-in-the-kievan-rus/", // Viking river trade
  x49: "https://en.wikipedia.org/wiki/East%E2%80%93West_Schism", // The Great Schism
  x50: "https://www.unibo.it/en/university/who-we-are/our-history/nine-centuries-of-history/the-birth-of-the-studium-and-the-commune", // Students organize in Bologna
  x51: "https://smarthistory.org/birth-of-the-gothic-abbot-suger-and-the-ambulatory-at-st-denis/", // Gothic light at Saint-Denis
  x52: "https://htt.herefordshire.gov.uk/herefordshires-past/the-post-medieval-period/agriculture-and-industry/herefordshire-industry/mills/", // Mills beyond flour
  x53: "https://www.worldhistory.org/Mongol_Empire/", // The Mongol relay network
  x54: "https://en.wikipedia.org/wiki/Heilongjiang_hand_cannon", // Early metal firearms
  x55: "https://resources.metmuseum.org/resources/metpublications/pdf/Early_Renaissance_Narrative_Painting_in_Italy_The_Metropolitan_Museum_of_Art_Bulletin_v_41_no_2_Fall_1983.pdf#page=5", // Early Renaissance workshops
  x56: "https://www.economics.utoronto.ca/munro5/BILLEXCH.htm", // Credit across borders
  x57: "https://whc.unesco.org/en/list/1459/", // The Inca road network
  x61: "https://www.worldhistory.org/Diet_of_Worms/", // The Reformation spreads
  x62: "https://www.worldhistory.org/Council_of_Trent/", // Council of Trent
  x63: "https://www.worldhistory.org/Dutch_East_India_Company/", // Investors pool ocean risk
  x64: "https://www.worldhistory.org/Thirty_Years%27_War/", // Thirty Years’ War begins
  x65: "https://plato.stanford.edu/entries/francis-bacon/", // How to test an idea
  x66: "https://www.worldhistory.org/Peace_of_Westphalia/", // Peace of Westphalia
  x67: "https://royalsociety.org/about-us/who-we-are/history/", // The Royal Society
  x68: "https://mathshistory.st-andrews.ac.uk/Biographies/Leibniz/", // Calculus in print
  x69: "https://plato.stanford.edu/entries/locke-political/", // Rights and government
  x70: "https://en.wikipedia.org/wiki/Norfolk_four-course_system", // Rotating crops
  x71: "https://digitalscholarship.umich.edu/ds-showcase/encyclopedia-of-diderot-dalembert/", // The Encyclopédie
  x73: "https://www.parliament.uk/about/living-heritage/transformingsociety/tradeindustry/slavetrade/overview/parliament-abolishes-the-slave-trade/", // Britain bans its slave trade
  x74: "https://cdn.nationalarchives.gov.uk/documents/education/lick-n-lock-contextual-essay.pdf#page=1", // Emancipation and apprenticeship
  x75: "https://pubmed.ncbi.nlm.nih.gov/26566280/", // Anesthesia in the operating room
  x76: "https://www.yourgenome.org/theme/how-john-snow-stopped-cholera-the-broad-street-water-pump-1854/", // Cholera and a water pump
  x77: "https://www.londonmuseum.org.uk/collections/london-stories/how-bazalgette-built-londons-first-super-sewer/", // Sewers beneath London
  x78: "https://history.state.gov/countries/italy", // A kingdom of Italy
  x79: "https://www.pasteur.fr/en/about-us/middle-years-1862-1877", // Microbes and contamination
  x80: "https://www.pasteur.fr/en/whats-new/latest-news/features/louis-pasteur-universal-legacy", // Pasteurization
  x81: "https://www.archives.gov/historical-docs/13th-amendment", // Abolition in the United States
  x82: "https://collection.sciencemuseumgroup.org.uk/people/cp37522/joseph-lister", // Antiseptic surgery
  x83: "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/school/overview/1870educationact/", // Schooling becomes public policy
  x84: "https://history.state.gov/countries/germany", // German unification
  x85: "https://www.invent.org/inductees/nicolaus-august-otto", // The four-stroke engine
  x86: "https://nzhistory.govt.nz/first-shipment-of-frozen-meat-leaves-nz", // Cold cargo
  x87: "https://www.worldhistory.org/Scramble_for_Africa/", // The Scramble for Africa
  x88: "https://www.architecture.org/online-resources/buildings-of-chicago/home-insurance-building", // A metal skeleton for a tower
  x89: "https://guides.loc.gov/brazil-us-relations/slavery-and-abolition", // Brazil abolishes slavery
  x90: "https://corporate.ford.com/articles/history/the-model-t/", // The Model T
  x91: "https://history.state.gov/milestones/1899-1913/panama-canal", // Panama Canal opens
  x92: "https://www.archives.gov/research/african-americans/migrations/great-migration", // The Great Migration
  x93: "https://connaught.research.utoronto.ca/about/history/article3", // Insulin treatment
  x94: "https://www.federalreservehistory.org/essays/great-depression", // The Great Depression
  x95: "https://www.si.edu/object/douglas-dc-3%3Anasm_A19530075000", // The passenger airliner
  x96: "https://www.acs.org/education/whatischemistry/landmarks/penicillin.html", // Penicillin at scale
  x97: "https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/ve-day.html", // War ends in Europe
  x99: "https://www.army.mil/koreanwar/", // The Korean War
  x101: "https://www.hrsa.gov/optn/patients/organ-transplants/history", // A transplanted kidney
  x102: "https://history.state.gov/milestones/1953-1960/bandung-conf", // The Bandung Conference
  x103: "https://transportgeography.org/contents/chapter1/the-setting-of-global-transportation-systems/idealx-first-containeriship-1956/", // A container goes from truck to ship
  x105: "https://www.pbs.org/wgbh/americanexperience/films/pill/", // The contraceptive pill
  x106: "https://www.berlin.de/en/attractions-and-sights/3561866-3104052-berlin-wall.en.html", // The Berlin Wall goes up
  x107: "https://visit.archives.gov/whats-on/explore-exhibits/episode-5-america-goes-war", // War escalates in Vietnam
  x108: "https://www.ricetoday.irri.org/changing-the-world-with-seeds-the-breeding-history-of-ir8/", // High-yield rice
  x109: "https://www.cambridge.org/core/books/abs/cambridge-economic-history-of-china/chinese-economy-in-the-reform-era/AD7814DF4D9275CE0A87C8BF62351C9F", // China’s economic reforms
  x110: "https://www.cdc.gov/mmwR/preview/mmwrhtml/mm5021a1.htm", // A new epidemic recognized
  x111: "https://sahistory.org.za/dated-event/population-registration-act-1950-repealed", // Apartheid laws repealed
  x113: "https://www.wto.org/english/thewto_e/countries_e/china_e.htm", // China joins the WTO
  x115: "https://www.fsdkenya.org/thematic-areas/digital-finance/an-overview-of-m-pesa/", // Mobile money
  x116: "https://www.nobelprize.org/uploads/2020/10/popular-chemistryprize2020.pdf#page=1", // CRISPR becomes an editing tool
  x117: "https://www.unimuseum.uni-tuebingen.de/en/collections/collection-of-prehistory", // A horse in ivory
  x118: "https://www.worldhistory.org/timeline/Iron_Age/", // Ironworking spreads
  x119: "https://www.cambridge.org/core/elements/nordic-bronze-age-economies/1D3E3DC6242D93CD53985D77844780D5", // Amber travels south
  x120: "https://www.salzwelten.at/en/blog/hallstatt-archaeology", // Salt across the Alps
  x121: "https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century", // Caravans across the Sahara
  x122: "https://www.worldhistory.org/Hanseatic_League/", // Hanseatic ports
  x123: "https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815", // A Pacific return route
  x124: "https://museum.wales/blog/1012/", // Steam on rails
  x125: "https://www.un.org/en/about-us/universal-declaration-of-human-rights", // Human rights declared
  life0: "https://humanorigins.si.edu/evidence/behavior/getting-food", // Camp at dusk
  life1: "https://www.nature.com/articles/nature06204", // A meal at low tide
  life2: "https://www.sydney.edu.au/news-opinion/news/2024/06/29/the-beginnings-of-fashion.html", // Sewing for winter
  life3: "https://www.worldhistory.org/article/9/agriculture-in-the-fertile-crescent--mesopotamia/", // Home between harvests
  life4: "https://smarthistory.org/catalhoyuk/", // A ladder through the roof
  life5: "https://www.metmuseum.org/essays/uruk-the-first-city", // A street in Uruk
  life6: "https://www.worldhistory.org/article/2494/food--drink-in-ancient-egypt/", // Bread by the Nile
  life7: "https://www.vorderas-archaeologie.uni-muenchen.de/personen/professoren/otto/publikationen/chambon_otto_maao_9_2023.pdf#page=11", // Paying in silver
  life8: "https://www.worldhistory.org/article/113/food--agriculture-in-ancient-greece/", // An olive grower’s year
  life9: "https://smarthistory.org/roman-domestic-architecture-insula/", // Upstairs in Rome
  life10: "https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-dynasty/tang-dynasty/", // Breakfast in Chang’an
  life11: "https://archive.aramcoworld.com/issue/199903/revolution.by.the.ream-a.history.of.paper.htm", // A bookseller’s stall
  life12: "https://www.worldhistory.org/article/2826/peasant-life-in-a-medieval-manor/", // After the harvest
  life13: "https://whc.unesco.org/en/list/198/", // Neighbors at Cahokia
  life14: "https://whc.unesco.org/en/list/144", // A harbor on the Swahili coast
  life15: "https://www.worldhistory.org/article/723/aztec-food--agriculture/", // Market day in Tlatelolco
  life16: "https://www.livingetc.com/advice/japanese-irori-hearth", // Around the sunken hearth
  life17: "https://eh.net/encyclopedia/women-workers-in-the-british-industrial-revolution/", // Spinning at home
  life18: "https://www.discoveringbritain.org/content/discoveringbritain/walk%20booklets/Manchester%20Victorian%20walk%20-%20written%20guide.pdf#page=4", // Living by the factory bell
  life19: "https://en.wikipedia.org/wiki/History_of_transportation_in_New_York_City", // Crossing a crowded street
  life20: "https://americanhistory.si.edu/blog/ice-harvesting-electric-refrigeration", // A kitchen with a refrigerator
  life21: "https://americanhistory.si.edu/explore/stories/type-o-rama-what-do-typewriters-reveal-about-innovation", // Before office email
  life22: "https://www.pewresearch.org/internet/2005/09/21/findings/", // Waiting for a connection
  life23: "https://www.fsdkenya.org/thematic-areas/digital-finance/an-overview-of-m-pesa/", // Paying by phone
  life24: "https://www.loc.gov/exhibitions/world-war-i-american-experiences/about-this-exhibition/over-here/a-changing-america/the-great-migration/", // Arriving in Chicago
 }
 for(const e of events){
  const url=references[e.id]
  if(!url)continue
  if(!e.url)e.url=url
  else if(e.url!==url)e.additionalReading=url
 }
})()
