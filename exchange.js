// Illustrative connections between hubs, not shipping tracks or territorial boundaries.
// Coordinates alternate longitude and latitude. Goods and people often changed carriers.
;(()=>{
const silk='https://www.unesco.org/en/silk-roads/about-silk-roads'
function route(start,end,title,article,paths,description){
 const e=byTitle.get(title)
 const url=article.startsWith('https:')?article:'https://en.wikipedia.org/wiki/'+article
 const r=[start,end,title,url,(description||e.body)+' Lines connect selected hubs schematically. Exchanges could run in both directions and change over time.',paths]
 r.trade=true
 if(e.y>=start&&e.y<=end)e.route=r
 routes.push(r)
}
route(-9000,-2500,'Obsidian across the sea','Melos',[[24.4,36.7,23,37.5,22.7,37.4],[24.4,36.7,24.8,35.4]])
route(-2200,-1600,'Tin and wool by caravan','Kültepe',[[43.3,35.5,40,37,37.5,38,35.6,38.8]])
route(-2000,-500,'Amber travels south','Amber_Road',[[19,54.5,17,51,16,47,13,45.7,12,44]])
route(-1200,-300,'Phoenician sea lanes','Phoenicia',[[35.2,33.3,33,34.4,25,35,15,36.6,10.3,36.8,8,38,1,37.8,-5.5,36,-6.3,36.5]])
route(-700,250,'Incense caravans','Incense_trade_route',[[54,17,48,16,44,17.5,39.7,21.5,38,26.5,35.5,30.3,34.5,31.5]])
route(-130,1450,'Silk Road networks',silk,[[108.9,34.3,103.8,36,94.7,40.1,89,42.9,76,39.5,67,39.6,62,37.6,51,35.7,44.4,33.3,36,36],[94.7,40.1,80,37,76,39.5,72,34,73,31]])
route(-50,1500,'Sailing with the monsoon',silk,[[35,24,39,19,43.3,12.6,48,13,58,17,73,18,76,11],[48,13,49,9,45,1,41,-4,40,-9],[76,11,79,7,81,6,92,7,99,5,102,2]])
route(50,400,'Roads of the Roman Empire','Roman_roads',[[12.5,41.9,14.3,41,17.9,40.6],[12.5,41.9,11.3,44.5,9.2,45.5,7,45,4.8,45.8,2.4,48.9,1.8,50.9]])
route(700,1700,'Caravans across the Sahara','Trans-Saharan_trade',[[ -5,31,-4,25,-4,22,-3,16.8,-5,14],[10,33,14,27,13,20,13,13,8.5,12]])
route(800,1100,'Viking river trade','Trade_route_from_the_Varangians_to_the_Greeks',[[18,59,23,59.5,30,60,31,58.5,32,55,30.5,50.5,33,47,30,45,29,41]])
route(950,1500,'Swahili ports','https://whc.unesco.org/en/list/144/',[[35,-20,40,-11,41,-4,46,1,51,11,57,20,72,22],[40,-9,36,-15,31,-20]])
route(1200,1600,'Hanseatic ports','Hanseatic_League',[[ -0.1,51.5,2,52,4,52,8.5,54,10,53.5,10.7,54,15,55,19,54.5,23,57,24.7,59.5]])
route(1235,1368,'The Mongol relay network','Yam_(route)',[[116,40,103,47,87,44,76,43,67,39,59,37,51,36]])
route(1400,1533,'The Inca road network','https://whc.unesco.org/en/list/1459/',[[-78.5,-.2,-79,-5,-77,-10,-72,-13.5,-69,-16,-68,-22,-70,-32],[-72,-13.5,-76,-14]])
route(1493,1800,'The Columbian Exchange','https://www.worldhistory.org/Columbian_Exchange/',[[-6,36,-16,28,-40,23,-70,19,-79,22],[-70,19,-65,30,-42,38,-25,38,-9,39]])
route(1565,1815,'A Pacific return route','Manila_galleon',[[121,14.5,126,13,140,33,172,38,201,39,237,37,250,23,260,16.8]])
route(1882,1914,'Cold cargo','Dunedin_(ship)',[[171,-46,190,-51,245,-54,293,-57,309,-39,335,0,347,39,355,50]])
route(1966,2026,'A container goes from truck to ship','Containerization',[[121,31,124,26,115,18,104,1,96,6,78,6,52,12,43,12,35,24,32.5,30,32.3,32,16,35,-5.5,36,-10,39,-6,49,4,52],[4,52,1,51,-10,49,-35,48,-60,43,-74,40.6]],'Regular transatlantic container services began in 1966. The lines show examples of the wider network that developed later, including routes through the Suez Canal.')
// The 1956 demonstration voyage predates the later global network.
route(1956,1956,'A container goes from truck to ship','SS_Ideal_X',[[-74,40.7,-73,39,-75,35,-79,30,-80,25,-82,24,-85,26,-94,28,-95,29.7]])
for(const [event,routeTitle] of [['Bantu language expansion','Bantu language expansion'],['The Great Migration','The Great Migration'],['The transatlantic slave trade','Forced Atlantic crossings'],['Crossing open water','Crossings to Sahul']]){
 byTitle.get(event).route=routes.find(r=>r[2]===routeTitle)
}
})()
