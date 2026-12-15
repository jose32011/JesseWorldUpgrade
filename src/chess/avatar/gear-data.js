export const GEAR_SLOTS=['head','chest','legs','feet','weapon','tool','shield','back'];
const basicTools=[];
const TIERS=[['wooden','Wood','#9c7042',{4:3}],['stone','Stone','#a7aaa4',{2:3,4:1}],['metal','Metal','#c2d1d6',{19:2,11:1,4:1}],['crystal','Crystal','#93f2e0',{27:2,26:2}]];
const TOOL_KINDS=[['sword','weapon'],['dagger','weapon'],['shield','shield'],['staff','weapon'],['hammer','weapon'],['axe','tool'],['pickaxe','tool'],['fishing-rod','tool'],['spade','tool']];
for(const [tier,material,color,cost] of TIERS)for(const [kind,slot] of TOOL_KINDS)basicTools.push({id:`${tier}-${kind}`,name:`${material} ${kind.replace('-',' ').replace(/^./,c=>c.toUpperCase())}`,slot,color,cost:{...cost}});
// Clothes and armour are ordinary gear, so they craft, equip, recolour and
// appear on the character exactly like tools do. Armour ids follow
// `<material>-<piece>` so the model builder can dress every set the same way.
export const ARMOUR_MATERIALS={leather:{label:'Leather',color:'#8a5f3d',cost:{5:6,4:3}},iron:{label:'Iron',color:'#b9c6cc',cost:{19:4,11:2}},crystal:{label:'Crystal',color:'#8ff0dd',cost:{27:3,26:2}}};
export const ARMOUR_PIECES=[['helm','Helm','head'],['cuirass','Cuirass','chest'],['greaves','Greaves','legs'],['boots','Boots','feet']];
const armourItems=Object.entries(ARMOUR_MATERIALS).flatMap(([material,info])=>ARMOUR_PIECES.map(([piece,name,slot])=>({id:`${material}-${piece}`,name:`${info.label} ${name}`,slot,color:info.color,cost:{...info.cost}})));
export const GEAR_ITEMS=[
 {id:'sun-hat',name:'Straw sun hat',slot:'head',color:'#e8cf92',cost:{5:3,3:2}},
 {id:'work-apron',name:'Workshop apron',slot:'chest',color:'#a9713f',cost:{5:4,11:1}},
 {id:'wellies',name:'Garden wellies',slot:'feet',color:'#6f9a58',cost:{5:3,4:2}},
 {id:'rain-cloak',name:'Rain cloak',slot:'back',color:'#547c8a',cost:{5:5,26:1}},
 {id:'hood',name:'Trail hood',slot:'head',color:'#527a68',cost:{5:4,4:2}},
 {id:'coat',name:'Ranger coat',slot:'chest',color:'#487863',cost:{5:8,4:2}},
 {id:'trousers',name:'Field trousers',slot:'legs',color:'#6c5876',cost:{5:6}},
 {id:'boots',name:'Explorer boots',slot:'feet',color:'#805c3c',cost:{4:4,5:2}},
 {id:'sword',name:'Steel sword',slot:'weapon',color:'#c4d6dc',cost:{19:3,4:2}},
 {id:'spear',name:'Trail spear',slot:'weapon',color:'#d8b56c',cost:{4:4,2:2}},
 {id:'staff',name:'Crystal staff',slot:'weapon',color:'#75daca',cost:{4:4,8:2,12:1}},
 {id:'shield',name:'Oak shield',slot:'shield',color:'#a77b49',cost:{4:6,19:1}},
 {id:'pack',name:'Expedition pack',slot:'back',color:'#a7784a',cost:{5:6,4:3}},
 {id:'bow',name:'Hunting bow',slot:'weapon',color:'#a97a46',cost:{4:3,2:1}},
 {id:'lantern',name:'Copper lantern',slot:'tool',color:'#f4cf86',cost:{11:2,8:1}},
 {id:'iron-helm',name:'Iron helm',slot:'head',color:'#b9c6cc',cost:{19:3,11:1}},
 {id:'travel-cloak',name:'Travel cloak',slot:'back',color:'#4b6d7a',cost:{5:6,4:2}},
 ...armourItems,
 ...basicTools,
];
// Which element a staff throws, and how hard. Shafted weapons read their tier
// from the id, so a crystal staff out-hits an iron one.
const STAFF_ELEMENTS={wooden:'Nature',stone:'Earth',metal:'Arcane',crystal:'Crystal'};
export function staffMagic(id){
 if(!id||!id.endsWith('staff'))return null;
 const tier=id.split('-')[0],element=STAFF_ELEMENTS[tier]||'Arcane';
 const power={wooden:1,stone:2,metal:3,crystal:4}[tier]||1;
 return {tier,element,power,range:42+power*5,speed:30+power*4,cooldown:Math.max(240,520-power*60)};
}
export function cleanGear(value={}){const result={};for(const slot of GEAR_SLOTS)if(GEAR_ITEMS.some(i=>i.id===value?.[slot]&&i.slot===slot))result[slot]=value[slot];return result;}
export function cleanGearColors(value={}){const result={};for(const item of GEAR_ITEMS)if(/^#[0-9a-f]{6}$/i.test(value?.[item.id]||''))result[item.id]=value[item.id].toLowerCase();return result;}
export class GearInventory{
 constructor(value={}){this.load(value);}
 load(value={}){this.colors=cleanGearColors(value?.colors);this.owned={};for(const item of GEAR_ITEMS)if(Number.isSafeInteger(value?.owned?.[item.id])&&value.owned[item.id]>0)this.owned[item.id]=value.owned[item.id];this.equipped=cleanGear(value?.equipped);for(const slot of GEAR_SLOTS)if(!this.owned[this.equipped[slot]])delete this.equipped[slot];}
 canCraft(id,blocks,creative=false){const item=GEAR_ITEMS.find(i=>i.id===id);return !!item&&(creative||Object.entries(item.cost).every(([type,count])=>(blocks[type]||0)>=count));}
 craft(id,blocks,creative=false){if(!this.canCraft(id,blocks,creative))return false;const item=GEAR_ITEMS.find(i=>i.id===id);if(!creative)for(const [type,count]of Object.entries(item.cost))blocks[type]-=count;this.owned[id]=(this.owned[id]||0)+1;return true;}
 equip(id){const item=GEAR_ITEMS.find(i=>i.id===id);if(!item||!this.owned[id])return false;this.equipped[item.slot]=id;return true;}
 unequip(slot){delete this.equipped[slot];}
 setColor(id,color){if(!this.owned[id]||!/^#[0-9a-f]{6}$/i.test(color))return false;this.colors[id]=color.toLowerCase();return true;}
 resetColor(id){delete this.colors[id];}
 snapshot(){return {colors:{...this.colors},owned:{...this.owned},equipped:{...this.equipped}};}
}
