import Phaser from 'phaser';
import './style.css';
import { WORLD, makeForest, normalizeVector } from './world.js';

class ForestScene extends Phaser.Scene {
  constructor(){super('forest');this.touch={x:0,y:0};}
  create(){
    this.physics.world.setBounds(0,0,WORLD.width,WORLD.height);
    this.drawGround();this.drawStream();this.drawPath();this.drawCottage();this.drawTrees();
    this.createActors();
    this.player=this.physics.add.sprite(1080,850,'hero').setDepth(850).setCollideWorldBounds(true).setSize(13,12).setOffset(9,23);
    this.physics.add.collider(this.player,this.obstacles);
    this.cameras.main.startFollow(this.player,true,.09,.09);this.cameras.main.setBounds(0,0,WORLD.width,WORLD.height);
    this.cameras.main.setZoom(Math.min(this.scale.width/960,this.scale.height/600,1.2));
    this.keys=this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT');
    this.anims.create({key:'walk',frames:[0,1,2,3].map(frame=>({key:'hero',frame})),frameRate:8,repeat:-1});
    this.anims.create({key:'idle',frames:[{key:'hero',frame:0}],frameRate:1});
    this.hint=document.querySelector('#hint');this.dialogue=document.querySelector('#dialogue');
    const interact=()=>this.interact();this.input.keyboard.on('keydown-E',interact);this.input.keyboard.on('keydown-SPACE',interact);
    document.querySelector('#interact').addEventListener('pointerdown',interact);
    document.querySelector('#close').addEventListener('pointerdown',()=>this.dialogue.classList.add('hidden'));
    document.querySelectorAll('[data-dir]').forEach(b=>{
      const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},v=dirs[b.dataset.dir];
      const stop=()=>{this.touch={x:0,y:0};};
      b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.touch={x:v[0],y:v[1]};});
      ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,stop));
    });
    this.scale.on('resize',s=>this.cameras.main.setZoom(Math.min(s.width/960,s.height/600,1.2)));
  }
  drawGround(){
    const g=this.add.graphics().setDepth(-20);g.fillGradientStyle(0x496f48,0x496f48,0x34583b,0x34583b,1);g.fillRect(0,0,WORLD.width,WORLD.height);
    const r=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);};
    for(let i=0;i<3300;i++){const x=r(i,2)*WORLD.width,y=r(i,9)*WORLD.height;g.fillStyle(r(i,4)>.5?0x8a9b61:0x1f452f,.17);g.fillRect(x,y,2+r(i,5)*3,2);}
    for(let i=0;i<120;i++){g.fillStyle(0xb4a66d,.08);g.fillEllipse(650+r(i,7)*850,400+r(i,8)*760,30,13);}
  }
  drawStream(){
    const g=this.add.graphics().setDepth(1);g.fillStyle(0x203f3e);g.fillEllipse(1650,790,420,760);g.fillStyle(0x397878);g.fillEllipse(1645,785,390,735);
    g.lineStyle(2,0xa4c8a6,.35);for(let i=0;i<45;i++){const x=1500+(i*53)%290,y=460+(i*89)%620;g.lineBetween(x,y,x+12,y);}
    g.lineStyle(8,0xb0a77b,.5);g.strokeEllipse(1645,785,405,750);
    this.add.text(1650,790,'MOONGLASS STREAM',{fontFamily:'monospace',fontSize:13,color:'#e0e4c5',letterSpacing:3}).setOrigin(.5).setAngle(-75).setDepth(4);
  }
  drawPath(){const g=this.add.graphics().setDepth(2);g.lineStyle(76,0x776044,.7);g.beginPath();g.moveTo(610,1480);g.lineTo(900,1190);g.lineTo(1110,990);g.lineTo(1320,820);g.lineTo(1450,650);g.strokePath();g.lineStyle(54,0xb19a6c,.55);g.beginPath();g.moveTo(610,1480);g.lineTo(900,1190);g.lineTo(1110,990);g.lineTo(1320,820);g.lineTo(1450,650);g.strokePath();}
  drawCottage(){
    const c=this.add.container(930,620).setDepth(620),g=this.add.graphics();
    g.fillStyle(0x17271d,.4);g.fillEllipse(0,55,270,55);g.fillStyle(0x98734d);g.fillRect(-92,-4,184,100);g.fillStyle(0xd0b17a);g.fillRect(-82,6,164,83);
    g.fillStyle(0x59432f);g.fillRect(-20,36,40,53);g.fillStyle(0x9db9a6);g.fillRect(-68,20,27,26);g.fillRect(42,20,27,26);
    g.fillStyle(0x4d3829);g.fillRect(-108,-12,216,24);g.fillStyle(0x62452f);g.fillTriangle(-128,-8,0,-105,128,-8);g.fillStyle(0x936743);g.fillTriangle(-112,-12,0,-94,112,-12);
    g.fillStyle(0x49382a);g.fillRect(64,-72,18,58);g.fillStyle(0xc7a66d);g.fillRect(59,-79,28,9);c.add(g);
    this.add.text(930,735,'FERNKEEP COTTAGE',{fontFamily:'monospace',fontSize:11,color:'#f0dfb1',letterSpacing:2}).setOrigin(.5).setDepth(750);
  }
  drawTrees(){
    this.obstacles=this.physics.add.staticGroup();const {trees,flowers}=makeForest();
    trees.sort((a,b)=>a.y-b.y).forEach(t=>{
      const s=t.scale,c=this.add.container(t.x,t.y).setDepth(t.y),g=this.add.graphics();
      g.fillStyle(0x17271d,.35);g.fillEllipse(0,22*s,86*s,29*s);g.fillStyle(0x60452f);g.fillRect(-7*s,-7*s,14*s,40*s);
      g.fillStyle(0x795538);g.fillRect(-3*s,0,5*s,29*s);g.fillStyle([0x315a3b,0x3d7046,0x4b7a4a][t.shade]);g.fillEllipse(-14*s,-22*s,61*s,56*s);
      g.fillStyle([0x3c7046,0x4d8050,0x5d8952][t.shade]);g.fillEllipse(14*s,-34*s,69*s,66*s);g.fillStyle(0x89a965,.55);g.fillEllipse(-4*s,-48*s,37*s,27*s);c.add(g);
      if(t.x>620&&t.x<1500&&t.y>350&&t.y<1280){const block=this.add.rectangle(t.x,t.y+9*s,20*s,12*s,0,0);this.obstacles.add(block);block.body.setSize(20*s,12*s);}
    });
    const fg=this.add.graphics().setDepth(1300),tones=[0xe5d39a,0xd6a29b,0xb6c99a,0xc5b4dc];
    flowers.forEach(f=>{fg.fillStyle(tones[f.tone],.9);fg.fillCircle(f.x,f.y,2.5);});
  }
  createActors(){
    this.people=[
      this.actor(1000,760,0xd4a16b,'MIRA','A travelling herbalist. The forest is unusually quiet today.'),
      this.actor(1220,1020,0x86a9c8,'TOREN','Old stone markers beside the stream point deeper into the woods.')
    ];
    this.creatures=[
      this.creature(760,950,0x91a86c,'MOSSBACK','A shy little forest grazer.'),
      this.creature(1390,1120,0x9c806f,'BRAMBLEKIN','A small woodland creature watching from the ferns.')
    ];
  }
  actor(x,y,color,name,line){
    const c=this.add.container(x,y).setDepth(y),g=this.add.graphics();g.fillStyle(0x18271d,.35);g.fillEllipse(0,12,28,10);g.fillStyle(color);g.fillRect(-9,-1,18,23);g.fillStyle(0xc99570);g.fillCircle(0,-14,9);g.fillStyle(0x392b25);g.fillEllipse(0,-21,18,9);g.fillStyle(0x73523a);g.fillRect(9,0,7,13);c.add(g);
    this.add.text(x,y+27,name,{fontFamily:'monospace',fontSize:9,color:'#f4e5bd',stroke:'#1b2b20',strokeThickness:3}).setOrigin(.5).setDepth(y+30);
    return{x,y,name,line,container:c};
  }
  creature(x,y,color,name,line){
    const c=this.add.container(x,y).setDepth(y),g=this.add.graphics();g.fillStyle(0x17291d,.35);g.fillEllipse(0,8,31,10);g.fillStyle(color);g.fillEllipse(0,0,26,18);g.fillCircle(-8,-9,6);g.fillTriangle(-13,-13,-19,-24,-6,-18);g.fillTriangle(-3,-14,3,-25,6,-17);g.fillStyle(0x20251d);g.fillCircle(-10,-9,2);g.fillCircle(1,-9,2);c.add(g);
    this.add.text(x,y+20,name,{fontFamily:'monospace',fontSize:9,color:'#e5e2c9',stroke:'#1b2b20',strokeThickness:3}).setOrigin(.5).setDepth(y+25);
    return{x,y,name,line,container:c};
  }
  makeHero(){
    const texture=this.textures.createCanvas('hero',36,48),ctx=texture.getContext();
    for(let f=0;f<4;f++){const x=f*9;ctx.fillStyle='#17271d';ctx.fillRect(x+2,39,6,6);ctx.fillStyle='#b77c55';ctx.fillRect(x+1,10,7,17);ctx.fillStyle='#d4a078';ctx.fillRect(x+2,1,6,12);ctx.fillStyle='#30251f';ctx.fillRect(x+1,0,7,5);ctx.fillStyle='#3e5d78';ctx.fillRect(x,25+(f%2),9,14-(f%2));}
    texture.refresh();
  }
  interact(){
    const items=[...this.people,...this.creatures,{x:930,y:650,name:'FERNKEEP COTTAGE',line:'A warm cottage beneath the old trees.'},{x:1650,y:790,name:'MOONGLASS STREAM',line:'Clear water slips over pale stones. Something glimmers below.'}];
    const p=this.player,t=items.map(o=>({...o,d:Phaser.Math.Distance.Between(p.x,p.y,o.x,o.y)})).sort((a,b)=>a.d-b.d)[0];
    this.dialogue.querySelector('strong').textContent=t&&t.d<130?t.name:'FOREST JOURNAL';
    this.dialogue.querySelector('p').textContent=t&&t.d<130?t.line:'The forest opens into a sunlit clearing. Explore, meet its inhabitants and discover hidden places.';
    this.dialogue.classList.remove('hidden');
  }
  update(){
    const k=this.keys,x=(k.A.isDown||k.LEFT.isDown?-1:0)+(k.D.isDown||k.RIGHT.isDown?1:0)+this.touch.x,y=(k.W.isDown||k.UP.isDown?-1:0)+(k.S.isDown||k.DOWN.isDown?1:0)+this.touch.y,v=normalizeVector(x,y);
    this.player.setVelocity(v.x*145,v.y*145).setDepth(this.player.y+5);
    if(v.x||v.y){this.player.anims.play('walk',true);this.player.setFlipX(v.x<0);}else this.player.anims.play('idle',true);
    const nearby=[...this.people,...this.creatures].map(o=>({...o,d:Phaser.Math.Distance.Between(this.player.x,this.player.y,o.x,o.y)})).sort((a,b)=>a.d-b.d)[0];
    this.hint.textContent=nearby&&nearby.d<125?'E  •  '+nearby.name:'Explore the clearing';
  }
}
const config={type:Phaser.AUTO,parent:'game',width:960,height:600,pixelArt:true,roundPixels:true,physics:{default:'arcade',arcade:{debug:false}},scale:{mode:Phaser.Scale.RESIZE,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[ForestScene]};
const game=new Phaser.Game(config);
game.events.once('ready',()=>{const scene=game.scene.getScene('forest');scene.makeHero();});
