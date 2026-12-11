export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const wrap=(n,span)=>((n%span)+span)%span;
const TAU=Math.PI*2;
export class Colony {
  constructor(width,height,count=72,random=Math.random){this.width=width;this.height=height;this.random=random;this.wild=[];this.held=[];this.time=0;this.setPopulation(count);}
  make(x=this.random()*this.width,y=this.height*(.2+this.random()*.6)){
    const r=this.random;return {x,y,vx:(r()-.5)*.7,vy:(r()-.5)*.7,phase:r()*TAU,rate:.42+r()*.85,depth:.35+r()*.65,hue:69+r()*29,turn:r()*TAU};
  }
  setPopulation(count){count=clamp(Math.round(count),0,180);while(this.wild.length+this.held.length<count)this.wild.push(this.make());while(this.wild.length+this.held.length>count){if(this.wild.length)this.wild.pop();else this.held.pop();}}
  resize(w,h){for(const f of this.wild){f.x*=w/this.width;f.y*=h/this.height;}this.width=w;this.height=h;}
  capture(x,y,radius=56,max=6){const near=this.wild.map((f,i)=>({f,i,d:Math.hypot(f.x-x,f.y-y)})).filter(o=>o.d<radius).sort((a,b)=>a.d-b.d).slice(0,max);const caught=new Set(near.map(o=>o.f));this.held.push(...near.map(o=>o.f));this.wild=this.wild.filter(f=>!caught.has(f));return caught.size;}
  release(x=this.width*.5,y=this.height*.7){const n=this.held.length;for(const f of this.held){const a=this.random()*TAU;f.x=clamp(x+Math.cos(a)*12,0,this.width);f.y=clamp(y+Math.sin(a)*12,0,this.height);f.vx=Math.cos(a)*(1+this.random()*2);f.vy=Math.sin(a)*(1+this.random()*2);this.wild.push(f);}this.held=[];return n;}
  step(dt,{pointer=null,mode='lure',wind=.28,sound=0}={}){dt=clamp(dt,0,3);this.time+=dt/60;const t=this.time;for(const f of this.wild){f.turn+=Math.sin(t*.7+f.phase)*.014*dt;let ax=Math.cos(f.turn+t*.35)*.023+wind*.032*Math.sin(t*.5+f.y*.006),ay=Math.sin(f.turn-t*.29)*.024;if(pointer){const dx=pointer.x-f.x,dy=pointer.y-f.y,d=Math.hypot(dx,dy)||1;const radius=mode==='scatter'?160:210; if(d<radius){const influence=(1-d/radius);const force=mode==='scatter'?-.23:mode==='lure'?.10:0;ax+=dx/d*force*influence;ay+=dy/d*force*influence;}}if(sound>.04){ax+=Math.cos(f.phase+t*2)*sound*.16;ay+=Math.sin(f.phase+t*2)*sound*.16;}f.vx=(f.vx+ax*dt)*Math.pow(.987,dt);f.vy=(f.vy+ay*dt)*Math.pow(.987,dt);const speed=Math.hypot(f.vx,f.vy),limit=1.55+sound*2;if(speed>limit){f.vx*=limit/speed;f.vy*=limit/speed;}f.x=wrap(f.x+f.vx*dt,this.width);f.y=wrap(f.y+f.vy*dt,this.height);}}
  glow(f,sound=0){const wave=(Math.sin(this.time*f.rate*TAU+f.phase)+1)/2;return clamp(.055+Math.pow(wave,3)*.86+sound*.32,0,1);}
}
