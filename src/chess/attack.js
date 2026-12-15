const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
export function chessAttackPose(type,progress){
 const wind=smooth(progress/.35),strike=smooth((progress-.35)/.15),recover=smooth((progress-.62)/.38),energy=1-recover;
 const thrust=type==='p'||type==='n';
 if(type==='b'||type==='q')return {arm:.85*wind*energy,weapon:-.55*wind*energy,twist:0,lunge:0,aim:wind*energy};
 // Positive shoulder rotation brings a downward-hanging hand forwards.
 const arm=(thrust?.35*wind+.85*strike:-.55*wind+1.7*strike)*energy;
 return {arm,weapon:(thrust?-.7*wind-.65*strike:.65*wind-1.6*strike)*energy,
  twist:(thrust?0:-.18*wind+.18*strike)*energy,lunge:.24*strike*energy,aim:strike*energy};
}
