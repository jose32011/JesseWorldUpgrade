export const COMBAT_XP_KEY="jesseworld-overworld-xp-v1";
export const MAX_COMBAT_XP=4950;
export function combatLevel(xp){
 return Number.isFinite(xp)?Math.floor(Math.min(MAX_COMBAT_XP,Math.max(0,xp))/50):0;
}
export function nearestWorldCreature(creatures,position,{range,forward=null,vertical=4}={}){
 let nearest=null,best=range;
 for(const creature of creatures){
  const point=creature.root.position,dx=point.x-position.x,dz=point.z-position.z;
  const distance=Math.hypot(dx,dz);
  if(distance>=best||Math.abs(point.y+.7-position.y)>vertical)continue;
  if(forward&&(dx*forward.x+dz*forward.z)<distance*.2)continue;
  nearest=creature;best=distance;
 }
 return nearest;
}
export function damageWorldCreature(creature,amount,remove){
 const level=creature.level||5;
 const maximum=Math.min(30,8+Math.floor(level/2));
 creature.hp=Math.max(0,(creature.hp??maximum)-amount);
 creature.hit=.3;
 if(creature.hp===0)remove(creature);
 return {killed:creature.hp===0,hp:creature.hp,level,species:creature.species};
}
