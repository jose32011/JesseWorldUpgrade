import {cleanGear,cleanGearColors} from './gear-data.js';
export const HAIRSTYLES={
 auto:'Automatic',short:'Short',swept:'Swept',bob:'Bob',ponytail:'Ponytail',
 bun:'Bun',buzz:'Buzz cut',curly:'Curly',long:'Long layers',braids:'Twin braids',
};
export const TOP_STYLES={trail:'Trail jacket',town:'Town jacket',hoodie:'Hoodie',tee:'Short-sleeve T-shirt',vest:'Utility vest',armor:'Scout armor'};
export const OUTFIT_STYLES={pants:'Trousers',cargo:'Cargo trousers',shorts:'Shorts',skirt:'Skirt',dress:'Dress'};
export const AVATAR_STYLES={charcoal:'Charcoal Adventurer',classic:'Classic player'};
export const ADVENTURER_HAIR={curly:'Short curls',swept:'Side-swept',none:'No hair'};
export const ADVENTURER_CAP={none:'No cap',red:'Backward red cap'};
export const DEFAULT_APPEARANCE={avatar:'charcoal',avatarHair:'curly',avatarCap:'none',outfitTop:'#ffffff',outfitBottom:'#ffffff',gender:'male',skin:'#b98b69',hair:'#402c24',shirt:'#c96b48',pants:'#345b60',outfit:'cargo',accessory:'none',hairstyle:'auto',jacket:'hoodie'};
export function cleanAppearance(value={}){
 const result={...DEFAULT_APPEARANCE};
 if(['charcoal','classic'].includes(value?.avatar))result.avatar=value.avatar;
 for(const [key,choices] of [['avatarHair',ADVENTURER_HAIR],['avatarCap',ADVENTURER_CAP]]){
  if(typeof value?.[key]==='string'&&Object.hasOwn(choices,value[key]))result[key]=value[key];
 }
 if(['female','male'].includes(value?.gender))result.gender=value.gender;
 for(const key of ['skin','hair','shirt','pants','outfitTop','outfitBottom'])if(/^#[0-9a-f]{6}$/i.test(value?.[key]||''))result[key]=value[key];
 if(typeof value?.outfit==='string'&&Object.hasOwn(OUTFIT_STYLES,value?.outfit))result.outfit=value.outfit;
 if(['none','hat','glasses','backpack'].includes(value?.accessory))result.accessory=value.accessory;
 if(typeof value?.hairstyle==='string'&&Object.hasOwn(HAIRSTYLES,value?.hairstyle))result.hairstyle=value.hairstyle;
 if(typeof value?.jacket==='string'&&Object.hasOwn(TOP_STYLES,value?.jacket))result.jacket=value.jacket;
 if(value?.gearColors)result.gearColors=cleanGearColors(value.gearColors);
 if(value?.gear)result.gear=cleanGear(value.gear);
 return result;
}
import {COMBAT_XP_KEY,combatLevel} from './overworld-combat.js';

export function profileLevel(snapshot={}){
 const jobs=snapshot['jesseworld-jobs-v1'];
 return 1+combatLevel(snapshot[COMBAT_XP_KEY])+Math.floor((Array.isArray(jobs?.completed)?new Set(jobs.completed).size:0)/2);
}
export const POKEMON_PROGRESS_KEY='jesseworld-pokemon-progress-v2';
export const PROFILE_SAVE_KEYS=[POKEMON_PROGRESS_KEY,COMBAT_XP_KEY,'jesseworld-settings-v1','jesseworld-factory-v1','jesseworld-markers-v1','jesseworld-boats-v1','jesseworld-pets-v1','jesseworld-learning-v1','jesseworld-jobs-v1','jesseworld-vitals-v1','jesseworld-inventory-v1','jesseworld-hotbar-v1','jesseworld-gear-v1','jesseworld-rocket-fuel-v1','jesseworld-farm-v1','jesseworld-properties-v1','jesseworld-monster-team-v1','jesseworld-monster-collection-v1','jesseworld-monster-catches-v1','jesseworld-capture-balls-v1','jesseworld-duel-profile-v1'];
export function cleanSnapshot(value={}){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid save data.');
 const result={};
 for(const key of PROFILE_SAVE_KEYS)if(value[key]!==undefined)result[key]=value[key];
 if(value.position&&['x','y','z','yaw','pitch'].every(k=>Number.isFinite(value.position[k])&&Math.abs(value.position[k])<10000))result.position=value.position;
 if(typeof value.creative==='boolean')result.creative=value.creative;
 return result;
}
