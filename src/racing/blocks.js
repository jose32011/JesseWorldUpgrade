export const BLOCK_NAMES=['Grass','Dirt','Stone','Sand','Wood','Leaves','Concrete','Asphalt','Glass','Brick','Ivory','Copper','Gold','Paving','Snow','Ice','Pine Leaves','White Paint','Lit Window','Dark Steel','Slate','Birch Wood','Birch Leaves','Cherry Blossom','Willow Leaves','Moonstone','Stardust Sand','Starbloom Crystal','Fuel Crystal','Emberstone','Frost Quartz'];
export const BLOCK_COLORS=['#65912f','#715035','#7e807b','#d2c28b','#755631','#346125','#c0c5c4','#343d43','#407f9b','#a75d49','#dfd5b7','#509c9a','#d7ac50','#999e9b','#eaf2f5','#9ccddb','#2a5248','#f0f1e9','#b8c5bd','#35434a','#515c69','#d9d5c4','#82a14d','#d997ad','#527d47','#8e82b3','#d290a4','#75dfda','#94e67b','#b96b46','#b1d9ed'];

export const SWEET_BLOCKS=[
 {id:31,key:'milk',name:'Milk Chocolate',color:'#8b4b2b',pattern:'chocolate',food:20},
 {id:32,key:'dark',name:'Dark Chocolate',color:'#4b261d',pattern:'chocolate',food:24},
 {id:33,key:'white',name:'White Chocolate',color:'#fff0cb',pattern:'chocolate',food:18},
 {id:34,key:'strawberry',name:'Strawberry Candy',color:'#f477ad',pattern:'swirl',food:16},
 {id:35,key:'mint',name:'Mint Candy',color:'#80e4bd',pattern:'swirl',food:16},
 {id:36,key:'caramel',name:'Caramel',color:'#dfa04b',pattern:'caramel',food:22},
 {id:37,key:'gingerbread',name:'Gingerbread',color:'#b8753e',pattern:'waffle',food:20},
 {id:38,key:'cane',name:'Candy Cane',color:'#fff5ee',pattern:'stripe',food:14},
 {id:39,key:'jelly',name:'Jelly Bean',color:'#a379e8',pattern:'jelly',food:16},
 {id:40,key:'sprinkles',name:'Rainbow Sprinkles',color:'#ffe3f0',pattern:'sprinkles',food:14},
 {id:41,key:'marshmallow',name:'Marshmallow',color:'#fff5fa',pattern:'pillow',food:16},
 {id:42,key:'waffle',name:'Waffle',color:'#edbc6c',pattern:'waffle',food:20},
];
for(const block of SWEET_BLOCKS){BLOCK_NAMES.push(block.name);BLOCK_COLORS.push(block.color);}
export const BLOCK_COUNT=BLOCK_NAMES.length;
export const SWEET_BLOCK_IDS=Object.fromEntries(SWEET_BLOCKS.map(block=>[block.key,block.id]));
