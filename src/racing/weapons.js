export const RACE_WEAPONS={
 missile:{name:'Missiles',ammo:6,damage:45,interval:.8,range:180,color:0xff9550},
 laser:{name:'Lasers',ammo:16,damage:24,interval:.35,range:150,color:0x57f5ff},
 gun:{name:'Machine gun',ammo:60,damage:8,interval:.09,range:95,color:0xffe36b},
};
export const RACE_PICKUPS=Array.from({length:16},(_,i)=>({id:i,fraction:(i+1)/17,offset:[-9,0,9,0][i%4],kind:['missile','laser','gun','boost'][i%4]}));
export function damageRaceCar(attacker,victim,damage){
 if(victim.falling||victim.protection)return;
 victim.damage=Math.min(100,(victim.damage||0)+damage);
 if(victim.damage>=100){victim.falling=.01;attacker.knockouts=(attacker.knockouts||0)+1;}
}
export function collectRacePickups(car,previous,length){
 if(car.falling||car.height>4)return;
 for(const pickup of RACE_PICKUPS){
  const crossing=Math.floor((previous-pickup.fraction*length)/length)+1;
  const distance=(crossing+pickup.fraction)*length;
  if(distance>previous&&distance<=car.distance&&Math.abs(car.offset-pickup.offset)<4){
   if(pickup.kind==='boost')car.boostEnergy=100;
   else{car.weapon=pickup.kind;car.ammo=RACE_WEAPONS[pickup.kind].ammo;car.fireCooldown=0;}
   car.pickupKind=pickup.kind;car.pickupNotice=2;
  }
 }
}
export function stepRaceWeapons(cars,dt,input,length){
 const forward=(a,b)=>((b-a)%length+length)%length;
 for(const car of cars){
  car.fireCooldown=Math.max(0,(car.fireCooldown||0)-dt);car.shotFlash=Math.max(0,(car.shotFlash||0)-dt);car.pickupNotice=Math.max(0,(car.pickupNotice||0)-dt);
  const shots=car.projectiles||(car.projectiles=[]);
  for(const shot of shots){
   const target=cars[shot.target];if(target&&!target.falling)shot.offset+=(target.offset-shot.offset)*Math.min(1,dt*3);
   const previous=shot.distance;shot.distance+=180*dt;shot.life-=dt;
   for(const victim of cars)if(victim!==car&&!victim.falling&&!victim.protection&&Math.abs(victim.height-shot.height)<3&&Math.abs(victim.offset-shot.offset)<3){
    if(forward(previous,victim.distance)<=shot.distance-previous+2){damageRaceCar(car,victim,45);shot.life=0;break;}
   }
  }
  car.projectiles=shots.filter(s=>s.life>0);
  if(car.falling)continue;
  const control=typeof input==='function'?input(car):input,weapon=RACE_WEAPONS[car.weapon];
  if(!weapon||car.ammo<=0||car.fireCooldown>0||!(car.player?control.fire:true))continue;
  const targets=cars.filter(c=>c!==car&&!c.falling&&!c.protection&&Math.abs(c.height-car.height)<3&&Math.abs(c.offset-car.offset)<(car.weapon==='missile'?12:3)&&forward(car.distance,c.distance)>2&&forward(car.distance,c.distance)<weapon.range).sort((a,b)=>forward(car.distance,a.distance)-forward(car.distance,b.distance));
  if(!car.player&&!targets.length)continue;
  car.ammo--;car.fireCooldown=weapon.interval;car.shotFlash=.12;car.shotRange=targets[0]?forward(car.distance,targets[0].distance):weapon.range;car.shotHit=Boolean(targets[0]);
  if(car.weapon==='missile')car.projectiles.push({distance:car.distance+3,offset:car.offset,height:car.height+1,life:1.4,target:cars.indexOf(targets[0])});
  else if(targets[0])damageRaceCar(car,targets[0],weapon.damage);
 }
}
