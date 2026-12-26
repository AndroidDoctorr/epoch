// Commons filename, subject, author, license, upload directory and original width.
// Keep the original file page with each photograph, including replicas and casts.
const photographs=new Map()
;(()=>{
 const rows=`e72|Pont_du_Gard_Oct_2007.jpg|Pont du Gard, France|Emanuele|sa2|d8|1600
e46|AldrinOnMoon.jpg|Buzz Aldrin on the Moon, Apollo 11|Neil Armstrong, NASA|pd|a5|2349
e45|Wright_brothers_first_successful_flight_Kill_Devil_Hills_North_Carolina_December_1903.jpg|The Wright Flyer lifts off, December 1903|John T. Daniels|pd|cf|1024
e20|Giza_pyramids_-_panoramio.jpg|The pyramids at Giza today|Janek A|by3|4c|1600
e91|Machu_Picchu,_Perú.jpg|Machu Picchu today|Rodolfo pimentel|sa4|9e|3600
e94|THE_TAJ_MAHAL.jpg|The Taj Mahal, Agra|Vinay8861|sa3|c2|2560
h110|Eniac_Aberdeen.jpg|ENIAC at Aberdeen after its relocation|U.S. Army|pd|7e|640
e21|Stonehenge_01.jpg|Stonehenge, Wiltshire|Bernard Gagnon|sa3|4e|2585
e67|Ishtar_gate_in_Pergamon_museum_in_Berlin..jpg|The reconstructed Ishtar Gate in Berlin|Radomir Vrbovsky|sa4|53|9488
x29|Parthenon_in_acropolis_athens_greece.jpg|The surviving Parthenon in Athens|John Salatas|sa4|ee|5184
f-g1|Homo_rudolfensis_(KNM-ER_1470_cast)_at_Göteborgs_Naturhistoriska_Museum_8559.jpg|A cast of KNM-ER 1470 in Gothenburg|Gunnar Creutz|sa4|3d|3330
e1|British_Museum_Olduvai_handaxe.jpg|A later hand axe from Olduvai, about 1.2 million years old|BabelStone|cc0|e0|1274
e99|1869-Golden_Spike.jpg|The railroads meet at Promontory Summit, 1869|Andrew J. Russell|pd|e4|1224
e52|Ice_Age_Human_Footprints_(a45c5031-d519-43f0-8d64-7b81d653c3ff).JPG|Preserved human footprints at White Sands|National Park Service|pd|b1|6000
t36|Colosseum,_Rome.JPG|The Colosseum in Rome today|Podluzhnaya|sa3|44|3872
e104|BerlinWall.jpg|The Berlin Wall near Brandenburg Gate, November 1989|Stefan Richter|sa3|50|1946
t120|CampFunstonKS-InfluenzaHospital.jpg|Influenza ward at Camp Funston, Kansas, 1918|U.S. Army|pd|38|800
e47|First_Web_Server.jpg|The NeXT computer used as the first web server|Coolcaesar|sa3|d1|2048
x88|Home_Insurance_Building.JPG|Chicago’s Home Insurance Building|Chicago Architectural Photographing Company|pd|38|660
e64|The_great_temple_of_Abu_simbel..JPG|The Great Temple at Abu Simbel after relocation|Abumalek ahmed mohamed|sa4|18|2592
h90|Fragments_of_the_Antikythera_Mechanism.jpg|Surviving fragments of the Antikythera mechanism|Therese Clutario|by2|ef|786
e9|Paintings_from_the_Chauvet_cave_(museum_replica).jpg|Museum replica of a Chauvet cave painting|HTO|pd|c0|1824
t1|Stepped_Pyramid_of_Djoser_at_Saqqara.jpg|Djoser’s Step Pyramid at Saqqara|Mariam Mohamed Kamal|sa3|f5|2516
e81|Borobudur_Sunrise.jpg|Sunrise at Borobudur, Java|Christopher Michel|sa4|b6|5832
e86|Angkor_wat_temple.jpg|Angkor Wat, Cambodia|Andrew Lih|sa2|72|448
e74|Petra_Treasury.jpg|The Treasury at Petra|David Bjorgen|sa3|b9|1200
e37|El_Castillo,_Chichén_Itzá.jpg|El Castillo at Chichén Itzá|Jaakko Sakari Reinikainen|sa3|ea|1024
e85|Great_Zimbabwe_(Great_Enclosure).jpg|The Great Enclosure at Great Zimbabwe|Todinirunganga|sa4|ee|5184
e75|Teotihuacan_Sun_Front.jpg|The Pyramid of the Sun at Teotihuacan|Malkowo|by4|09|3774
e55|Göbekli_Tepe_Enclosure_C_Pillar_27_relief.jpg|Carved relief on Pillar 27 at Göbekli Tepe|Kerimove|cc0|d4|864`
 for(const row of rows.split('\n')){
  const [id,file,caption,author,code,dir,width]=row.split('|')
  const name=encodeURIComponent(file)
  const page='https://commons.wikimedia.org/wiki/File:'+name
  const root='https://upload.wikimedia.org/wikipedia/commons/'
  const path=dir[0]+'/'+dir+'/'+name
  const size=id==='e1'?500:960
  const src=+width>size?'https://thumb.wikimedia.org/wikipedia/commons/thumb/'+path+'/'+size+'px-'+name:root+path
  const version=code.slice(-1)+'.0', kind=code.startsWith('sa')?'by-sa':'by'
  const [license,terms]=code==='pd'?['Public domain',page+'#Licensing']:
    code==='cc0'?['CC0','https://creativecommons.org/publicdomain/zero/1.0/']:
    ['CC '+kind.toUpperCase()+' '+version,'https://creativecommons.org/licenses/'+kind+'/'+version+'/']
  photographs.set(id,{caption,author,page,src,license,terms})
 }
})()
if(typeof module!=='undefined')module.exports=photographs

