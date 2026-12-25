// Conventional year boundaries. Some dynasties overlap and periodization varies by region.
;(()=>{
const groups=`0|Human fossil record|Homo habilis (visible portion),-2000000,-1398000|Homo rudolfensis,-1898000,-1798000|Homo naledi,-333000,-234000|Homo floresiensis,-98000,-48000
1|Egypt|Early Dynastic Egypt,-3100,-2686|First Intermediate Period,-2181,-2040|Second Intermediate Period,-1782,-1570|Third Intermediate Period,-1069,-525|Ptolemaic Egypt,-305,-30|Roman Egypt,-30,395
1|Mesopotamia|Uruk period,-4000,-3100|Third Dynasty of Ur,-2112,-2004|Old Babylonian period,-2000,-1595|Neo-Assyrian Empire,-911,-609|Neo-Babylonian Empire,-626,-539
1|Aegean|Minoan Crete,-3000,-1100|Mycenaean Greece,-1600,-1100|Archaic Greece,-800,-480|Classical Greece,-480,-323|Hellenistic world,-323,-30
1|Anatolia and western Asia|Hittite kingdom,-1650,-1180|Seleucid Empire,-312,-63|Sasanian Empire,224,651
1|South Asia|Delhi Sultanate,1206,1526|Mughal Empire,1526,1857|British Raj,1858,1947
1|China|Shang dynasty,-1600,-1046|Warring States,-475,-221|Three Kingdoms,220,280|Sui dynasty,581,618|Five Dynasties,907,960|Yuan dynasty,1271,1368|Republican era on the mainland,1912,1949
1|Japan|Yayoi period,-300,300|Kofun period,300,538|Nara period,710,794|Heian period,794,1185|Kamakura period,1185,1333|Muromachi period,1336,1573|Meiji era,1868,1912|Taishō era,1912,1926|Shōwa era,1926,1989|Heisei era,1989,2019
1|Korea|Goryeo dynasty,918,1392|Joseon dynasty,1392,1910
1|Islamic world|Rashidun caliphate,632,661|Umayyad caliphate in Damascus,661,750|Fatimid caliphate,909,1171|Mamluk sultanate,1250,1517|Safavid Iran,1501,1736
1|Africa|Kingdom of Aksum,100,940|Ghana Empire,700,1200|Songhai Empire,1464,1591|Kingdom of Kongo,1390,1914
1|Americas|Teotihuacan’s urban florescence,100,550|Cahokia’s peak,1050,1200|Postclassic Maya,900,1524|Mexica Triple Alliance,1428,1521
1|Europe|Carolingian Empire,800,888|Holy Roman Empire,962,1806|Tudor England,1485,1603|First French Empire,1804,1814|German Empire,1871,1918|Soviet Union,1922,1991
2|Greece|Socrates,-470,-399|Plato,-428,-348|Aristotle,-384,-322|Archimedes,-287,-212|Eratosthenes,-276,-194
2|Rome|Cicero,-106,-43|Pompey,-106,-48|Mark Antony,-83,-30|Augustus,-63,14|Nero,37,68|Marcus Aurelius,121,180|Constantine I,272,337|Justinian I,482,565
2|Asia|Sima Qian,-145,-86|Xuanzang,602,664|Li Bai,701,762|Kublai Khan,1215,1294|Zheng He,1371,1433|Akbar,1542,1605
2|Mediterranean and West Asia|Al-Khwarizmi,780,850|Ibn Sina,980,1037|Saladin,1137,1193|Ibn Battuta,1304,1369
2|Europe|Charlemagne,742,814|William the Conqueror,1028,1087|Marco Polo,1254,1324|Joan of Arc,1412,1431|Johannes Gutenberg,1400,1468|Nicolaus Copernicus,1473,1543|Michelangelo,1475,1564|Elizabeth I,1533,1603|Galileo Galilei,1564,1642|William Shakespeare,1564,1616|Napoleon Bonaparte,1769,1821|Ada Lovelace,1815,1852|Louis Pasteur,1822,1895|Marie Curie,1867,1934
2|Americas|Simón Bolívar,1783,1830|Harriet Tubman,1822,1913|Rosa Parks,1913,2005
2|South Asia|Mahatma Gandhi,1869,1948|B. R. Ambedkar,1891,1956
3|Mediterranean|Greco-Persian Wars,-499,-449|Alexander’s Asian campaigns,-334,-323|First Punic War,-264,-241|Second Punic War,-218,-201|Third Punic War,-149,-146|First Crusade,1096,1099
3|Europe and beyond|Seven Years’ War,1756,1763|American Revolutionary War,1775,1783|French Revolutionary Wars,1792,1802|Napoleonic Wars,1803,1815|Franco-Prussian War,1870,1871
3|Asia|First Opium War,1839,1842|Taiping Rebellion,1850,1864|Second Sino-Japanese War,1937,1945|Korean War,1950,1953|Vietnam War,1955,1975
4|Exchange and migration|Bantu language expansion,-3000,1000|Silk Road exchange,-130,1450|Transatlantic slave trade,1501,1866|Manila galleons,1565,1815|Great Migration in the US,1916,1970
4|Ideas and culture|Vedic period,-1500,-500|Islamic Golden Age,750,1258|Italian Renaissance,1300,1600|Protestant Reformation,1517,1648|Scientific Revolution,1543,1687|Enlightenment,1680,1800|First Industrial Revolution,1760,1840`
const reading={
 'Homo habilis (visible portion)':'Homo habilis','Early Dynastic Egypt':'Early Dynastic Period (Egypt)','Qin':'Qin dynasty','Roman Egypt':'Egypt (Roman province)','Classical Greece':'Classical Greece','Hellenistic world':'Hellenistic period','Minoan Crete':'Minoan civilization','Hittite kingdom':'Hittites','Sasanian Empire':'Sasanian Empire','Republican era on the mainland':'Republic of China (1912–1949)','Umayyad caliphate in Damascus':'Umayyad Caliphate','Mamluk sultanate':'Mamluk Sultanate','Teotihuacan’s urban florescence':'Teotihuacan','Cahokia’s peak':'Cahokia','Postclassic Maya':'Maya civilization','Mexica Triple Alliance':'Aztec Empire','Tudor England':'Tudor period','Akbar':'Akbar','Al-Khwarizmi':'Al-Khwarizmi','Ibn Sina':'Avicenna','Alexander’s Asian campaigns':'Wars of Alexander the Great','Bantu language expansion':'Bantu expansion','Silk Road exchange':'Silk Road','Great Migration in the US':'Great Migration (African American)','First Industrial Revolution':'Industrial Revolution','Enlightenment':'Age of Enlightenment','Plato':'Plato'
}
for(const group of groups.split('\n')){
 const [kind,region,...spans]=group.split('|')
 for(const line of spans){
  const [name,a,b]=line.split(',')
  const page=reading[name]||name
  const url=+kind===0?'https://humanorigins.si.edu/evidence/human-fossils/species/'+page.toLowerCase().replaceAll(' ','-'):'https://en.wikipedia.org/wiki/'+encodeURIComponent(page.replaceAll(' ','_'))
  durations.push({kind:+kind,region,name,start:+a,end:+b,url,overview:true})
 }
}
})()
