import {collectRacePickups,stepRaceWeapons} from './weapons.js';
import {trackPoint as baseTrackPoint, raceCarType} from './tracks.js';
const shapedTrackPoint = (distance, offset, length, track) => baseTrackPoint(distance, offset, track);
export const TRACK_LENGTH=2*Math.PI*220, ROAD_HALF_WIDTH=15, CAR_HALF_WIDTH=1.35, ROAD_EDGE_OFFSET=ROAD_HALF_WIDTH-CAR_HALF_WIDTH, RACE_LAPS=10;
export function raceLap(distance){return Math.max(1,Math.min(RACE_LAPS,Math.floor(Math.max(0,distance)/TRACK_LENGTH)+1));}
export function raceFinished(car){return car.distance>=TRACK_LENGTH*RACE_LAPS;}
export function trackPoint(distance,offset=0,track=null){if(track)return shapedTrackPoint(distance,offset,TRACK_LENGTH,track);const a=distance/220,r=220+offset;return {x:Math.sin(a)*r,z:Math.cos(a)*r,y:12+Math.sin(a*3)*3,yaw:a+Math.PI/2};}
export function rampHeight(distance){const p=((distance%TRACK_LENGTH)+TRACK_LENGTH)%TRACK_LENGTH;for(const start of [180,640,1080])if(p>=start&&p<start+24)return (p-start)*.22;return 0;}
// The outer edge is a barrier, not a cliff: keep every car centre far enough
// inside the road that its body still fits on the tarmac.
function keepOnRoad(car){
 if(car.offset>ROAD_EDGE_OFFSET){car.offset=ROAD_EDGE_OFFSET;car.side=Math.min(0,car.side)*.45;}
 else if(car.offset<-ROAD_EDGE_OFFSET){car.offset=-ROAD_EDGE_OFFSET;car.side=Math.max(0,car.side)*.45;}
}
export function stepRace(cars,dt,input={},track=null){
 dt=Math.max(0,Math.min(dt,.025));
 for(const c of cars){
  c.spinTime=Math.max(0,(c.spinTime||0)-dt);c.spinCooldown=Math.max(0,(c.spinCooldown||0)-dt);
  c.protection=Math.max(0,(c.protection||0)-dt);
  if(c.falling>0){c.boosting=false;c.falling+=dt;c.height-=dt*32;c.roll+=dt*4;if(c.falling>2){c.falling=0;c.offset=c.lane;c.side=0;c.height=0;c.vy=0;c.roll=0;c.speed=28;c.protection=2;c.respawns++;c.damage=0;c.spinTime=0;c.weapon=null;c.ammo=0;c.projectiles=[];c.boostEnergy=100;}continue;}
  const control=typeof input==='function'?input(c):input,type=raceCarType(c.car);
  if(!c.spinCooldown&&(c.player?control.spin:Math.sin(c.distance/30+c.seed)>.995)){c.spinTime=.8;c.spinCooldown=4;}
  c.boostEnergy??=100;
  const wantsBoost=Boolean(c.player?control.boost:c.boostEnergy>70);
  const boosting=wantsBoost&&c.boostEnergy>0&&!control.brake;
  c.boosting=boosting;c.boostEnergy=Math.max(0,Math.min(100,c.boostEnergy+dt*(boosting?-32:wantsBoost?0:6)));
  const target=c.player?(control.brake?12:boosting?type.boost:type.speed):boosting?type.boost:c.pace;
  c.speed+=(target-c.speed)*dt*type.acceleration;
  const steer=c.player?(control.right?1:0)-(control.left?1:0):Math.max(-1,Math.min(1,(c.lane+Math.sin(c.distance/70+c.seed)*3-c.offset)*.25));
  c.side+=steer*dt*type.steering*(track?.grip||1);c.side*=Math.exp(-dt*2.4*(track?.grip||1));c.offset+=c.side*dt;keepOnRoad(c);
  const previous=c.distance;c.distance+=c.speed*dt;collectRacePickups(c,previous,TRACK_LENGTH);
  const ramp=rampHeight(c.distance);
  if(c.height<=ramp+.1&&c.vy<=0){c.height=ramp;c.vy=ramp>0?c.speed*.22:0;}else{c.vy-=(track?.gravity||22)*dt;c.height+=c.vy*dt;if(c.height<ramp){c.height=ramp;c.vy=0;}}
 }
 stepRaceWeapons(cars,dt,input,TRACK_LENGTH);
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
  const a=cars[i],b=cars[j];if(a.falling||b.falling||a.protection||b.protection||Math.abs(a.height-b.height)>2)continue;
  let gap=((a.distance-b.distance)%TRACK_LENGTH+TRACK_LENGTH)%TRACK_LENGTH;if(gap>TRACK_LENGTH/2)gap-=TRACK_LENGTH;
  if(Math.abs(gap)<8&&Math.abs(a.offset-b.offset)<6&&(a.spinTime>0||b.spinTime>0)){
   for(const [attacker,victim] of [[a,b],[b,a]])if(attacker.spinTime>0&&!victim.protection){victim.damage=Math.min(100,(victim.damage||0)+50);victim.speed*=.45;victim.protection=.9;if(victim.damage>=100){victim.falling=.01;attacker.knockouts=(attacker.knockouts||0)+1;}}continue;
  }
  if(Math.abs(gap)<5&&Math.abs(a.offset-b.offset)<2.7){const direction=a.offset>=b.offset?1:-1,overlap=2.7-Math.abs(a.offset-b.offset);a.offset+=direction*overlap/2;b.offset-=direction*overlap/2;a.side=direction*14;b.side=-direction*14;const speed=a.speed;a.speed=b.speed*.92;b.speed=speed*.92;keepOnRoad(a);keepOnRoad(b);}
 }
}
