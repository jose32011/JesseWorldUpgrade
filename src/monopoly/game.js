export const CIRCUIT_ROUTE=['Launch Wharf','Moss Lane','Seafarer Chest','Pine Lane','Port Duty','Cloud Ferry','Coral Road','Tide Cache','Driftwood Way','Glass Beach','Storm Shelter','Starfall Street','Wind Utility','Aurora Walk','Crystal Court','Moon Rail','Moon Market','Seafarer Chest','Frostpine Road','Willow Gardens','Calm Anchorage','Ember Boulevard','Tide Cache','Sunstone Way','Dragon Gate','Star Rail','Veyxia Plaza','Kingdom Avenue','Water Utility','Jesse Tower','Weather Detour','Crown Heights','Cloud Nine','Seafarer Chest','Moonlit Marina','Azure Rail','Tide Cache','Aurora Crown','Harbor Tax','Summit Estate'];
const groupProperties=[
 ['brown',['Moss Lane','Pine Lane'],[60,60],[[2,10,30,90,160,250],[4,20,60,180,320,450]],50],
 ['light-blue',['Coral Road','Driftwood Way','Glass Beach'],[100,100,120],[[6,30,90,270,400,550],[6,30,90,270,400,550],[8,40,100,300,450,600]],50],
 ['pink',['Starfall Street','Aurora Walk','Crystal Court'],[140,140,160],[[10,50,150,450,625,750],[10,50,150,450,625,750],[12,60,180,500,700,900]],100],
 ['orange',['Moon Market','Frostpine Road','Willow Gardens'],[180,180,200],[[14,70,200,550,750,950],[14,70,200,550,750,950],[16,80,220,600,800,1000]],100],
 ['red',['Ember Boulevard','Sunstone Way','Dragon Gate'],[220,220,240],[[18,90,250,700,875,1050],[18,90,250,700,875,1050],[20,100,300,750,925,1100]],150],
 ['yellow',['Veyxia Plaza','Kingdom Avenue','Jesse Tower'],[260,260,280],[[22,110,330,800,975,1150],[22,110,330,800,975,1150],[24,120,360,850,1025,1200]],150],
 ['green',['Crown Heights','Cloud Nine','Moonlit Marina'],[300,300,320],[[26,130,390,900,1100,1275],[26,130,390,900,1100,1275],[28,150,450,1000,1200,1400]],200],
 ['blue',['Aurora Crown','Summit Estate'],[350,400],[[35,175,500,1100,1300,1500],[50,200,600,1400,1700,2000]],200],
];
const streetData=[];
for(const [group,names,prices,rents,houseCost]of groupProperties)for(let i=0;i<names.length;i++)streetData.push({name:names[i],kind:'street',group,cost:prices[i],rent:rents[i][0],rents:rents[i],houseCost});
export const MONOPOLY_PROPERTIES=[
 ...streetData,
 ...[['Cloud Ferry',5],['Moon Rail',15],['Star Rail',25],['Azure Rail',35]].map(([name,space])=>({name,space,kind:'railroad',cost:200,rent:25})),
 ...[['Wind Utility',12],['Water Utility',28]].map(([name,space])=>({name,space,kind:'utility',cost:150,rent:0})),
].map(p=>({...p,space:p.space??CIRCUIT_ROUTE.indexOf(p.name)})).sort((a,b)=>a.space-b.space);
export const MONOPOLY_PROPERTY_BY_SPACE=new Map(MONOPOLY_PROPERTIES.map(p=>[p.space,p]));
const CHANCE=[
 {text:'A dragon taxi brings you to Launch Wharf. Collect 200 credits.',move:0},
 {text:'Ride the sky rail to Moon Rail. Collect 200 credits if you pass Launch Wharf.',nearest:'railroad'},
 {text:'The cloud ferry takes you to Cloud Ferry. Collect 200 credits if you pass Launch Wharf.',nearest:'railroad'},
 {text:'Fly to Jesse Tower. Collect 200 credits if you pass Launch Wharf.',move:29},
 {text:'A favourable wind carries you back three spaces.',back:3},
 {text:'The harbour patrol escorts you to Storm Shelter. Do not collect 200 credits.',jail:true},
 {text:'Repair your airship sails. Pay 25 credits per house and 100 per hotel.',repair:{house:25,hotel:100}},
 {text:'Collect 50 credits from the travel fund.',gain:50},
 {text:'The observatory prize pays you 150 credits.',gain:150},
 {text:'Pay 15 credits for a navigation chart.',pay:15},
 {text:'Your sky courier licence gets you out of Storm Shelter free.',getOut:true},
 {text:'Advance to Aurora Crown. Collect 200 credits if you pass Launch Wharf.',move:37},
 {text:'Advance to the nearest utility. Rent is ten times the dice total.',nearest:'utility',utilityMultiplier:10},
 {text:'A ferry fare brings you to the nearest rail. Pay twice its usual rent if owned.',nearest:'railroad',rentMultiplier:2},
 {text:'Pay 50 credits for harbour improvements.',pay:50},
 {text:'Collect 100 credits from every other player.',collectEach:100},
];
const CHEST=[
 {text:'A home island grant gives you 200 credits.',gain:200},
 {text:'Your property levy is due. Pay 50 credits.',pay:50},
 {text:'Advance to Launch Wharf and collect 200 credits.',move:0},
 {text:'A dragon courier brings you out of Storm Shelter free.',getOut:true},
 {text:'The harbour patrol escorts you to Storm Shelter. Do not collect 200 credits.',jail:true},
 {text:'Collect 50 credits from every other player.',collectEach:50},
 {text:'A supply contract pays 100 credits.',gain:100},
 {text:'Pay 100 credits in island fees.',pay:100},
 {text:'The island festival awards you 20 credits.',gain:20},
 {text:'Pay 10 credits for a trail permit.',pay:10},
 {text:'A building rebate pays you 25 credits.',gain:25},
 {text:'Pay 40 credits per house and 115 per hotel for repairs.',repair:{house:40,hotel:115}},
 {text:'The community chest pays you 100 credits.',gain:100},
 {text:'A bank correction gives you 200 credits.',gain:200},
 {text:'Pay 50 credits to the island clinic.',pay:50},
 {text:'Collect 10 credits from every other player.',collectEach:10},
];
const shuffle=values=>{const deck=[...values];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}return deck;};
const randDie=()=>1+Math.floor(Math.random()*6);
const active=b=>b.bankrupt.map((dead,i)=>dead?-1:i).filter(i=>i>=0);
export function createMonopolyBoard(playerCount){
 const count=Math.max(2,Math.min(8,playerCount));
 return {positions:Array(count).fill(0),cash:Array(count).fill(1500),owners:Array(40).fill(-1),houses:Array(40).fill(0),mortgages:Array(40).fill(false),bankrupt:Array(count).fill(false),jailed:Array(count).fill(false),jailTurns:Array(count).fill(0),jailCards:Array(count).fill(0),doubles:Array(count).fill(0),getOutCards:Array(count).fill(0),pending:null,phase:'roll',auction:null,debt:null,dice:[0,0],lastRoll:null,move:null,moveCounter:0,rounds:0,housesAvailable:32,hotelsAvailable:12,chance:shuffle(CHANCE),chest:shuffle(CHEST),turnExtra:false};
}
export function rentFor(board,space,dice=board.dice[0]+board.dice[1],multiplier=1){
 const p=MONOPOLY_PROPERTY_BY_SPACE.get(space),owner=board.owners[space];if(!p||owner<0||board.mortgages[space])return 0;
 if(p.kind==='railroad')return [0,25,50,100,200][board.owners.filter((n,i)=>n===owner&&!board.mortgages[i]&&MONOPOLY_PROPERTY_BY_SPACE.get(i)?.kind==='railroad').length]*multiplier;
 if(p.kind==='utility'){const count=board.owners.filter((n,i)=>n===owner&&MONOPOLY_PROPERTY_BY_SPACE.get(i)?.kind==='utility'&&!board.mortgages[i]).length;return dice*(count===2?10:4)*multiplier;}
 const buildings=board.houses[space],group=MONOPOLY_PROPERTIES.filter(item=>item.group===p.group),ownsGroup=group.every(item=>board.owners[item.space]===owner&&!board.mortgages[item.space]);
 if(buildings===0)return p.rent*(ownsGroup&&group.every(item=>board.houses[item.space]===0)?2:1)*multiplier;
 return p.rents[Math.min(5,buildings)]*multiplier;
}
function turnNext(room){const b=room.board,players=active(b);if(players.length<=1){room.result=`${room.players[players[0]??room.turn]?.name||'The bank'} wins Harbour City!`;room.started=false;return;}
 let next=room.turn;do{next=(next+1)%b.positions.length;}while(b.bankrupt[next]);room.turn=next;b.phase='roll';b.pending=null;b.auction=null;b.debt=null;b.turnExtra=false;b.doubles[next]=0;room.log=`${room.players[next].name}’s turn · roll both dice.`;}
function trackMove(board,seat,from,steps,direction=1,landing=(from+steps*direction+40)%40){const previous=board.move?.seat===seat?board.move:null,path=previous?.path?.length?[...previous.path]:[from];if(path.at(-1)!==from)path.push(from);for(let n=1;n<=steps;n++)path.push((from+n*direction+40)%40);const id=previous?.id||((board.moveCounter||0)+1);board.moveCounter=id;board.move={id,seat,from:path[0],steps:path.length-1,direction,path,landing,final:landing};}
function jail(room,seat,reason){const b=room.board,from=b.positions[seat],steps=(10-from+40)%40;b.positions[seat]=10;trackMove(b,seat,from,steps,1,10);b.jailed[seat]=true;b.jailTurns[seat]=0;b.doubles[seat]=0;b.turnExtra=false;b.phase='roll';b.pending=null;b.auction=null;room.log=`${room.players[seat].name} ${reason} and goes to Storm Shelter.`;turnNext(room);}
function credit(room,seat,amount){room.board.cash[seat]+=amount;}
function transfer(room,from,to,amount){const b=room.board;if(b.cash[from]>=amount){b.cash[from]-=amount;if(to>=0)credit(room,to,amount);return true;}b.debt={seat:from,creditor:to,amount,returnSeat:room.turn,returnExtra:b.turnExtra,log:`${room.players[from].name} owes ${amount} credits.`};b.phase='debt';room.log=b.debt.log;return false;}
function continueCollection(room,actor,amount,start){const b=room.board;for(let i=start;i<b.cash.length;i++)if(i!==actor&&!b.bankrupt[i]&&!transfer(room,i,actor,amount)){b.debt.resume={type:'collectEach',actor,amount,next:i+1};return false;}return true;}
function settleDebt(room,debt){const b=room.board;b.debt=null;b.phase='roll';if(debt.resume?.type==='moveAfterJailFee'){room.turn=debt.resume.seat;if(!b.bankrupt[room.turn])move(room,room.turn,debt.resume.steps,false);else turnNext(room);return;}if(debt.resume?.type==='collectEach'){if(!continueCollection(room,debt.resume.actor,debt.resume.amount,debt.resume.next))return;room.turn=debt.resume.actor;completeLanding(room,room.turn,debt.returnExtra);return;}room.turn=debt.returnSeat;completeLanding(room,room.turn,debt.returnExtra);}
function drawCard(room,seat,type){const b=room.board,deck=type==='chance'?b.chance:b.chest,card=deck.shift();deck.push(card);room.log=`${type==='chance'?'Tide Cache':'Seafarer Chest'} · ${card.text}`;
 if(card.gain)credit(room,seat,card.gain);if(card.pay)transfer(room,seat,-1,card.pay);
 if(card.collectEach&&!continueCollection(room,seat,card.collectEach,0))return;
 if(card.getOut)b.getOutCards[seat]++;
 if(card.repair){const bill=b.houses.reduce((sum,n,i)=>sum+(b.owners[i]===seat?(n===5?card.repair.hotel:card.repair.house*n):0),0);if(bill)transfer(room,seat,-1,bill);}
 if(card.jail){jail(room,seat,'is sent');return;}
 if(card.move!==undefined){const from=b.positions[seat],target=card.move,steps=(target-from+40)%40;if(target<from)credit(room,seat,200);b.positions[seat]=target;trackMove(b,seat,from,steps,1,target);resolveSpace(room,seat,target,card.rentMultiplier||1,card.utilityMultiplier||1);}
 if(card.nearest){let dest=card.nearest==='railroad'?[5,15,25,35].find(space=>space>b.positions[seat])??5:[12,28].find(space=>space>b.positions[seat])??12;if(dest<b.positions[seat])credit(room,seat,200);const from=b.positions[seat],steps=(dest-from+40)%40;b.positions[seat]=dest;trackMove(b,seat,from,steps,1,dest);resolveSpace(room,seat,dest,card.rentMultiplier||1,card.utilityMultiplier||1);}
 if(card.back){const from=b.positions[seat],steps=Math.min(40,Math.max(0,Math.trunc(card.back))),dest=(from-steps+40)%40;b.positions[seat]=dest;trackMove(b,seat,from,steps,-1,dest);resolveSpace(room,seat,dest);}
}
function resolveSpace(room,seat,space,rentMultiplier=1,utilityMultiplier=1){const b=room.board,p=MONOPOLY_PROPERTY_BY_SPACE.get(space);
 if(p){const owner=b.owners[space];if(owner<0){b.pending={type:'purchase',seat,space};b.phase='purchase';room.log+=` ${p.name} is unowned · buy it or start an auction.`;}
 else if(owner!==seat){const rent=p.kind==='utility'&&utilityMultiplier>1?(b.dice[0]+b.dice[1])*utilityMultiplier:rentFor(b,space,b.dice[0]+b.dice[1],rentMultiplier);if(rent)transfer(room,seat,owner,rent);room.log+=` ${room.players[seat].name} owes ${rent} credits rent to ${room.players[owner].name}.`;}}
 else if(space===4||space===38){b.pending={type:'tax',seat,amount:space===4?200:100};b.phase='tax';room.log+=` ${CIRCUIT_ROUTE[space]} · choose your tax payment.`;}
 else if(space===2||space===17||space===33)drawCard(room,seat,'chest');
 else if(space===7||space===22||space===36)drawCard(room,seat,'chance');
 else if(space===30)jail(room,seat,'is sent');
}
function payRent(room,seat,space,multiplier=1){const owner=room.board.owners[space],rent=rentFor(room.board,space,room.board.dice[0]+room.board.dice[1],multiplier);if(rent)transfer(room,seat,owner,rent);}
function completeLanding(room,seat,extra){const b=room.board;if(b.phase==='debt'||b.phase==='purchase'||b.phase==='auction'||b.phase==='trade'||b.phase==='tax')return;if(extra&&!b.jailed[seat]&&!b.bankrupt[seat]){b.phase='roll';b.turnExtra=true;room.log+=' Doubles · roll again.';}else turnNext(room);}
function move(room,seat,steps,extra=false){const b=room.board,from=b.positions[seat],landing=(from+steps)%40;if(landing<from)credit(room,seat,200);b.positions[seat]=landing;trackMove(b,seat,from,steps,1,landing);b.lastRoll=[...b.dice];room.log=`${room.players[seat].name} rolled ${b.dice.join(' + ')} and walked to ${CIRCUIT_ROUTE[landing]}.`;b.turnExtra=extra;resolveSpace(room,seat,landing);if(room.turn===seat&&b.phase==='roll')completeLanding(room,seat,extra);}
export function monopolyAction(room,seat,action,msg={}){
 const b=room.board,p=room.players[seat];if(!p||b.bankrupt[seat])return false;
 if(b.phase==='auction'&&b.auction?.current!==seat)return false;
 if(b.phase==='debt'&&b.debt?.seat!==seat)return false;
 if(!['auction','debt','trade'].includes(b.phase)&&room.turn!==seat)return false;
 if(action==='roll'&&b.phase==='roll'){
  b.move=null;
  b.dice=[randDie(),randDie()];const total=b.dice[0]+b.dice[1],doubled=b.dice[0]===b.dice[1];
  if(b.jailed[seat]){if(doubled){b.jailed[seat]=false;b.jailTurns[seat]=0;room.log=`${p.name} rolled doubles and left Storm Shelter.`;move(room,seat,total,false);}else{b.jailTurns[seat]++;if(b.jailTurns[seat]>=3){b.jailed[seat]=false;b.jailTurns[seat]=0;if(!transfer(room,seat,-1,50)){b.debt.resume={type:'moveAfterJailFee',seat,steps:total};return true;}room.log=`${p.name} paid 50 credits and left Storm Shelter.`;move(room,seat,total,false);}else room.log=`${p.name} did not roll doubles · ${3-b.jailTurns[seat]} try${b.jailTurns[seat]===2?'':'s'} left.`;}return true;}
  if(doubled)b.doubles[seat]++;else b.doubles[seat]=0;if(b.doubles[seat]>=3){jail(room,seat,'rolled three doubles');return true;}move(room,seat,total,doubled);return true;
 }
 if(action==='payBail'&&b.phase==='roll'&&b.jailed[seat]){if(b.cash[seat]<50)return false;b.cash[seat]-=50;b.jailed[seat]=false;b.jailTurns[seat]=0;room.log=`${p.name} paid 50 credits to leave Storm Shelter.`;b.phase='roll';return true;}
 if(action==='useGetOut'&&b.phase==='roll'&&b.jailed[seat]&&b.getOutCards[seat]){b.getOutCards[seat]--;b.jailed[seat]=false;b.jailTurns[seat]=0;room.log=`${p.name} used a sky courier card and left Storm Shelter.`;return true;}
 if(b.phase==='purchase'&&b.pending?.seat===seat&&action==='buy'){const space=b.pending.space,property=MONOPOLY_PROPERTY_BY_SPACE.get(space);if(!property||b.cash[seat]<property.cost)return false;b.cash[seat]-=property.cost;b.owners[space]=seat;room.log=`${p.name} bought ${property.name} for ${property.cost} credits.`;b.pending=null;b.phase='roll';completeLanding(room,seat,b.turnExtra);return true;}
 if(b.phase==='tax'&&b.pending?.seat===seat&&(action==='taxFixed'||action==='taxPercent')){const amount=action==='taxFixed'?b.pending.amount:Math.max(0,Math.floor(b.cash[seat]+b.owners.reduce((sum,owner,space)=>sum+(owner===seat?MONOPOLY_PROPERTY_BY_SPACE.get(space)?.cost||0:0),0)+b.houses.reduce((sum,n,space)=>sum+(b.owners[space]===seat?n*(MONOPOLY_PROPERTY_BY_SPACE.get(space)?.houseCost||0):0),0))*0.1);b.pending=null;b.phase='roll';if(!transfer(room,seat,-1,amount))return true;room.log=`${p.name} paid ${amount} credits in island tax.`;completeLanding(room,seat,b.turnExtra);return true;}
 if(b.phase==='purchase'&&b.pending?.seat===seat&&(action==='auction'||action==='skip')){const space=b.pending.space;b.pending=null;b.auction={space,current:seat,bidders:active(b),passed:[],highBid:0,highSeat:-1,turnSeat:seat};b.phase='auction';room.log=`Auction open · bid for ${MONOPOLY_PROPERTY_BY_SPACE.get(space).name}.`;return true;}
 if(b.phase==='auction'&&b.auction?.current===seat){const a=b.auction;if(action==='bid'){const amount=Number(msg.amount);if(!Number.isSafeInteger(amount)||amount<a.highBid+1||amount>b.cash[seat])return false;a.highBid=amount;a.highSeat=seat;room.log=`${p.name} bid ${amount} credits.`;}else if(action==='auctionPass'){a.passed.push(seat);room.log=`${p.name} passed on the auction.`;}else return false;
  const possible=a.bidders.filter(n=>!a.passed.includes(n));if(!possible.length||possible.length===1&&a.highSeat===possible[0]){if(a.highSeat>=0){b.cash[a.highSeat]-=a.highBid;b.owners[a.space]=a.highSeat;room.log+=` ${room.players[a.highSeat].name} won ${MONOPOLY_PROPERTY_BY_SPACE.get(a.space).name} for ${a.highBid}.`;}const turnSeat=a.turnSeat,extra=b.turnExtra;b.auction=null;b.phase='roll';room.turn=turnSeat;completeLanding(room,turnSeat,extra);}else{let next=(seat+1)%b.cash.length;while(!possible.includes(next))next=(next+1)%b.cash.length;a.current=next;}return true;
 }
 if(b.phase==='debt'&&b.debt?.seat===seat){const debt=b.debt;
  if(action==='mortgage'){const space=Number(msg.space),property=MONOPOLY_PROPERTY_BY_SPACE.get(space);if(!property||b.owners[space]!==seat||b.mortgages[space])return false;if(property.kind==='street'&&MONOPOLY_PROPERTIES.some(item=>item.group===property.group&&b.houses[item.space]))return false;b.mortgages[space]=true;b.cash[seat]+=Math.floor(property.cost/2);room.log=`${p.name} mortgaged ${property.name}.`;if(b.cash[seat]>=debt.amount){b.cash[seat]-=debt.amount;if(debt.creditor>=0)b.cash[debt.creditor]+=debt.amount;settleDebt(room,debt);}return true;}
  if(action==='sellHouse'){const space=Number(msg.space),property=MONOPOLY_PROPERTY_BY_SPACE.get(space);if(!property||property.kind!=='street'||b.owners[space]!==seat||b.houses[space]<=0)return false;const group=MONOPOLY_PROPERTIES.filter(item=>item.group===property.group),max=Math.max(...group.map(item=>b.houses[item.space]));if(b.houses[space]<max)return false;if(b.houses[space]===5){b.houses[space]=4;b.hotelsAvailable++;b.housesAvailable-=4;}else{b.houses[space]--;b.housesAvailable++;}b.cash[seat]+=Math.floor(property.houseCost/2);room.log=`${p.name} sold a building on ${property.name}.`;if(b.cash[seat]>=debt.amount){b.cash[seat]-=debt.amount;if(debt.creditor>=0)b.cash[debt.creditor]+=debt.amount;settleDebt(room,debt);}return true;}
  if(action==='bankrupt'){b.bankrupt[seat]=true;b.cash[seat]=0;for(let space=0;space<40;space++)if(b.owners[space]===seat){const property=MONOPOLY_PROPERTY_BY_SPACE.get(space),buildings=b.houses[space];if(buildings&&property?.kind==='street'){b.cash[debt.creditor>=0?debt.creditor:seat]+=Math.floor(property.houseCost*(buildings===5?1:buildings)/2);if(buildings===5){b.hotelsAvailable++;b.housesAvailable+=4;}else b.housesAvailable+=buildings;b.houses[space]=0;}if(debt.creditor>=0)b.owners[space]=debt.creditor;else{b.owners[space]=-1;b.mortgages[space]=false;}}b.cash[seat]=0;room.log=`${p.name} went bankrupt.`;settleDebt(room,debt);return true;}
 }
 if(action==='mortgage'&&room.turn===seat){const space=Number(msg.space),property=MONOPOLY_PROPERTY_BY_SPACE.get(space);if(!property||b.owners[space]!==seat||b.mortgages[space])return false;if(property.kind==='street'&&MONOPOLY_PROPERTIES.some(item=>item.group===property.group&&b.houses[item.space]))return false;b.mortgages[space]=true;b.cash[seat]+=Math.floor(property.cost/2);room.log=`${p.name} mortgaged ${property.name}.`;return true;}
 if(action==='unmortgage'&&room.turn===seat){const space=Number(msg.space),property=MONOPOLY_PROPERTY_BY_SPACE.get(space),cost=property?Math.ceil(property.cost*.55):0;if(!property||b.owners[space]!==seat||!b.mortgages[space]||b.cash[seat]<cost)return false;b.mortgages[space]=false;b.cash[seat]-=cost;room.log=`${p.name} unmortgaged ${property.name} for ${cost} credits.`;return true;}
 if(action==='build'&&room.turn===seat){const space=Number(msg.space),property=MONOPOLY_PROPERTY_BY_SPACE.get(space);if(!property||property.kind!=='street'||b.owners[space]!==seat||b.mortgages[space]||b.cash[seat]<property.houseCost)return false;const group=MONOPOLY_PROPERTIES.filter(item=>item.group===property.group);if(!group.every(item=>b.owners[item.space]===seat&&!b.mortgages[item.space]))return false;const levels=group.map(item=>b.houses[item.space]),min=Math.min(...levels),n=b.houses[space];if(n>min||n>=5||n===4&&levels.some(level=>level<4)||n===4&&!b.hotelsAvailable||n<4&&!b.housesAvailable)return false;if(n===4){b.housesAvailable+=4;b.hotelsAvailable--;}else b.housesAvailable--;b.houses[space]++;b.cash[seat]-=property.houseCost;room.log=`${p.name} built ${b.houses[space]===5?'a hotel':'a house'} on ${property.name}.`;return true;}
 if(action==='tradeOffer'&&room.turn===seat){const target=Number(msg.target),offer=msg.offer||{},want=msg.want||{};if(!Number.isInteger(target)||target===seat||target<0||target>=b.cash.length||b.bankrupt[target])return false;const valid=(spec,owner)=>Number.isInteger(spec.cash||0)&&(spec.cash||0)>=0&&(spec.cash||0)<=b.cash[owner]&&Array.isArray(spec.spaces||[])&&(spec.spaces||[]).every(space=>Number.isInteger(space)&&b.owners[space]===owner&&!b.houses[space]);if(!valid(offer,seat)||!valid(want,target))return false;b.pending={type:'trade',from:seat,to:target,offer:{cash:offer.cash||0,spaces:offer.spaces||[]},want:{cash:want.cash||0,spaces:want.spaces||[]}};b.phase='trade';room.log=`${p.name} offered a trade to ${room.players[target].name}.`;return true;}
 if(action==='tradeRespond'&&b.phase==='trade'&&b.pending?.to===seat){const deal=b.pending,from=deal.from;if(msg.accept){b.cash[from]+=deal.want.cash-deal.offer.cash;b.cash[seat]+=deal.offer.cash-deal.want.cash;for(const space of deal.offer.spaces)b.owners[space]=seat;for(const space of deal.want.spaces)b.owners[space]=from;room.log=`${p.name} accepted the trade.`;}else room.log=`${p.name} declined the trade.`;b.pending=null;b.phase='roll';return true;}
 if(action==='endTurn'&&room.turn===seat&&b.phase==='roll'&&!b.turnExtra){turnNext(room);return true;}
 return false;
}
