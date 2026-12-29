const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./native-PkS5YBJM.js","./dist-EqEAD5Fv.js","./preload-helper-Tajvzt7p.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-Tajvzt7p.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr={sheet:{name:`Report card`,text:`How you are doing.`},hp:{name:`Nerve`,text:`Lose it all and you are thrown out of the tower.`},mana:{name:`Imagination`,text:`Powers use it up. Hitting things yourself gives it back.`},money:{name:`Allowance`,text:`Good at any counter in the tower.`},items:{name:`Backpack`,text:`One of these takes a turn.`},turns:{name:`Past bedtime`,text:`Nobody has noticed yet.`}},_r={route:{name:`Paper route`,cost:3,aimed:!0,text:`Throws a rolled-up newspaper at your target and at the 2 nearest others in sight.`,second:`Throws 5 instead of 3.`},hide:{name:`Hide`,cost:2,aimed:!1,text:`Everybody loses track of you for 4 turns. Your next hit does double damage, and gives you away. Bosses are not fooled.`,second:`Lasts 3 turns longer.`},draw:{name:`Draw`,cost:4,aimed:!1,text:`Draws a superhero who fights beside you for 8 turns. Whoever is next to them hits them instead of you. Bosses know better.`,second:`In color, so they hit everybody beside them.`},kick:{name:`Kick`,cost:3,aimed:!0,text:`Kicks somebody beside you 3 steps back, with your Sports and your Lore together. If something is in the way, it hurts more.`,second:`Leaves them seeing stars for 2 turns.`},bribe:{name:`Bribe`,cost:1,aimed:!0,text:`Pays your target to go home. The more fight they have left, the more they want. Bosses cannot be bought.`,second:`Costs half as much money.`},prank:{name:`Kick Me sign`,cost:3,aimed:!0,text:`Slaps a sign on your target from any distance, and hard. They lose a turn looking for it, and anybody beside them kicks them instead of you for 4 turns.`,second:`Everybody beside them gets a sign as well.`},identify:{name:`Identify`,cost:4,aimed:!0,text:`Points out everything that is wrong with your target, from any distance. That hurts. For 4 turns they take double damage and hit half as hard.`,second:`Works on everybody in sight.`},bolt:{name:`Zap`,cost:2,aimed:!0,text:`Hits your target from any distance.`,second:`Also jumps on to the next nearest enemy.`},frost:{name:`Brrr`,cost:3,aimed:!1,text:`Freezes everything within 2 steps for 3 turns. The next hit on something frozen does double damage.`,second:`Reaches 1 step further and lasts 2 turns longer.`},blink:{name:`Poof`,cost:2,aimed:!1,text:`Teleports you up to 5 steps, to the safest spot in sight.`,second:`Freezes whatever was beside you as you leave.`},fireball:{name:`Kaboom`,cost:5,aimed:!0,text:`Blows up your target and everything touching it.`,second:`Reaches 1 step further all round.`},ward:{name:`Klang`,cost:3,aimed:!1,text:`Puts up a force field that soaks up the next few points of damage.`,second:`Gives back whatever it soaks up.`}},vr=[`frost`,`blink`,`fireball`,`ward`],i=.12,a={healing:{name:`Coffee`,price:0,text:`Hard to come by, and not for sale. Gives you back all your nerve.`},mana:{name:`Thought balloon`,price:5,text:`Refills your imagination.`},thunder:{name:`Splash page`,price:7,text:`Hits everything in sight.`},map:{name:`Cutaway poster`,price:3,text:`Shows you the whole floor.`}},o=[`healing`,`mana`,`thunder`,`map`],s=[`mana`,`thunder`,`map`],c={name:`The Wizard's Hat`,text:`Every power takes 1 imagination and hits 4 harder.`,power:4,floors:[5,6,7,8]},l={name:`The Cape`,text:`Far too long for you. Soaks up the first 10 damage on every floor.`,ward:10},u=`The Reader`,d={toughness:{name:`Toughness`,text:`How much nerve you have: 5 for every point.`},lore:{name:`Lore`,text:`How hard your powers hit.`},sports:{name:`Sports`,text:`How hard your weapon hits.`},homework:{name:`Homework`,text:`Done early, so more time to daydream: 2 imagination for every point.`}},f={money:120,allowance:40,upgrades:7,items:3},p={artist:{name:`Artist`,comment:`Draws in the margins. The margins are winning.`,perk:{name:`Fresh sheet`,text:`Starts every floor with a full imagination.`},wields:`very big pencil`,stats:{toughness:4,lore:3,sports:2,homework:4},money:5,spells:[`draw`],items:{healing:0,mana:0,thunder:0,map:0}},clown:{name:`Class Clown`,comment:`Disrupts class. We have started looking forward to it.`,perk:{name:`Comic relief`,text:`One attack in six falls apart laughing.`},wields:`rubber chicken`,stats:{toughness:4,lore:3,sports:2,homework:4},money:5,spells:[`prank`],items:{healing:0,mana:0,thunder:0,map:0}},jock:{name:`Jock`,comment:`Runs in the hallways.`,perk:{name:`Super strength`,text:`Hits twice as hard straight after a step in the same direction.`},wields:`foam hammer`,stats:{toughness:5,lore:1,sports:4,homework:2},money:5,spells:[`kick`],items:{healing:0,mana:0,thunder:0,map:0}},knowitall:{name:`Know-it-All`,comment:`Please stop telling the class how things end.`,perk:{name:`Spoilers`,text:`Has read ahead, price guide included. Every floor is on the map when you get there, and everything costs a quarter less.`},wields:`T-square`,stats:{toughness:4,lore:3,sports:2,homework:4},money:5,spells:[`identify`],items:{healing:0,mana:0,thunder:1,map:0}},loner:{name:`Loner`,comment:`Marked absent all semester. Was here all semester.`,perk:{name:`Secret identity`,text:`Nothing notices you until it is 4 steps away. Hit it before then for double damage.`},wields:`trick umbrella`,stats:{toughness:4,lore:3,sports:3,homework:4},money:5,spells:[`hide`],items:{healing:0,mana:0,thunder:0,map:0}},rich:{name:`Rich Kid`,comment:`Offered us money for better grades.`,perk:{name:`Inherited powers`,text:`Starts with $${f.money}, gets a $${f.allowance} allowance on every floor, and is shown what the speculator keeps under the counter.`},wields:`silver-topped cane`,stats:{toughness:4,lore:4,sports:3,homework:4},money:f.money,spells:[`bribe`],items:{healing:0,mana:0,thunder:0,map:0}},subscriber:{name:`Subscriber`,comment:`Runs to the mailbox before anybody else is up.`,perk:{name:`Free gift inside`,text:`Something useful comes in the mail on every floor, already paid for.`},wields:`poster tube`,stats:{toughness:4,lore:4,sports:3,homework:4},money:12,spells:[`route`],items:{healing:0,mana:0,thunder:0,map:0}},wizard:{name:`Wizard`,comment:`We have nothing left to teach this student, and would like the teachers' lounge back.`,perk:{name:`Origin story`,text:`Has every power and already wears the Hat. The tower has noticed.`},wields:`proper staff`,stats:{toughness:5,lore:6,sports:2,homework:7},money:5,spells:[`bolt`,...vr],items:{healing:0,mana:1,thunder:0,map:0},hat:!0}},m=e=>[p[e].spells[0],...vr],h=Object.keys(p).filter(e=>e!==`wizard`),g=.25,_={health:.65,damage:.65,foils:.25,foilHealth:1.6,foilMoney:3},v={henchman:{name:`Henchman`,the:`the henchman`,hp:7,damage:[1,2],money:1,hint:`Walks up and hits you. That is the whole job.`,dies:`The henchman clocks off.`,beatsYou:`A henchman threw you out. It is what they are for.`},spill:{name:`Spilled ink`,the:`the spilled ink`,hp:12,damage:[1,3],money:2,hint:`Splits in two when hurt, unless it is frozen.`,dies:`The ink dries up.`,beatsYou:`You slipped on some ink and slid all the way out.`},issue:{name:`Back issue`,the:`the back issue`,hp:11,damage:[1,2],money:2,hint:`Bites, then flutters out of reach.`,dies:`The back issue goes out of print.`,beatsYou:`A back issue chased you out.`},longbox:{name:`Long box`,the:`the long box`,hp:24,damage:[3,5],money:3,hint:`Hits hard, then needs a turn to put its lid back on.`,dies:`The long box folds.`,beatsYou:`A long box bagged you, boarded you and put you out for collection.`},penciler:{name:`Penciler`,the:`the penciler`,hp:17,damage:[2,3],money:2,hint:`Draws a copy of themselves if you leave them too long.`,dies:`The penciler is rubbed out.`,beatsYou:`A penciler drew you leaving.`},inker:{name:`Inker`,the:`the inker`,hp:18,damage:[4,5],money:3,hint:`Rules a line of ink that lands a turn later. Step aside, then strike while it dries.`,dies:`The inker runs dry.`,beatsYou:`An inker drew the line, and you were on it.`},ghost:{name:`Ghost writer`,the:`the ghost writer`,hp:33,damage:[3,5],money:3,hint:`Walks through walls.`,dies:`The ghost writer goes uncredited.`,beatsYou:`A ghost writer wrote you out.`},figure:{name:`Action figure`,the:`the action figure`,hp:36,damage:[4,6],money:4,hint:`Keeps very still until you come close.`,dies:`The action figure is no longer mint.`,beatsYou:`An action figure put you back in your box.`},letterer:{name:`Letterer`,the:`the letterer`,hp:33,damage:[3,5],money:4,hint:`Throws sound effects every other turn, and backs off if you come close.`,dies:`The letterer is lost for words.`,beatsYou:`A letterer had the last word. It was a loud one.`},colorist:{name:`Colorist`,the:`the colorist`,hp:30,damage:[3,5],money:4,hint:`Touches the others up. Whoever is fresh off the brush hits half again as hard.`,dies:`The colorist fades.`,beatsYou:`A colorist left you black and blue.`},sidekick:{name:`Sidekick`,the:`the sidekick`,hp:49,damage:[8,10],money:4,hint:`Lines up with you, then kicks. Step aside and they fall flat for a turn.`,dies:`The sidekick is written out.`,beatsYou:`A sidekick kicked you out. It is in the name.`},crossover:{name:`Crossover`,the:`the crossover`,hp:55,damage:[6,8],money:5,hint:`Every hit costs you $5 as well. If you cannot pay, it hits harder.`,dies:`The crossover is over.`,beatsYou:`A crossover carried on into eleven other comics without you.`},intern:{name:`Intern`,the:`the intern`,hp:9,damage:[1,2],money:1,hint:`Brings the others coffee, which patches them up. Get there first and it might be yours.`,dies:`The intern hands in their notice.`,beatsYou:`An intern was told to show you out. It is the first thing they have got right.`},editor:{name:`Editor`,the:`the editor`,hp:28,damage:[3,4],money:3,hint:`Crosses out one of your powers with every hit.`,dies:`The editor is cut.`,beatsYou:`An editor cut you for length.`},creditor:{name:`Creditor`,the:`the creditor`,hp:28,damage:[2,4],money:4,hint:`Grabs half your money and runs. Catch them and you get it all back.`,dies:`The creditor writes you off.`,beatsYou:`A creditor repossessed you.`},columnist:{name:`Columnist`,the:`the columnist`,hp:24,damage:[3,4],money:3,hint:`Never stops talking. Listening costs you 1 imagination a turn, and then your nerve.`,dies:`The columnist has run out of space.`,beatsYou:`A columnist bored you out of the building.`},distributor:{name:`Distributor`,the:`the distributor`,hp:55,damage:[6,8],money:6,hint:`Keeps delivering back issues for as long as they can see you.`,dies:`The distributor goes out of business.`,beatsYou:`A distributor shipped you out with the returns.`},todd:{name:`Todd McFarfetched`,the:`Todd McFarfetched`,hp:190,damage:[8,10],money:30,hint:`Has opinions. Be somewhere else when they land.`,dies:`"You cannot kill me off. That is a cheap tactic."`,beatsYou:`Todd McFarfetched went through you. You were in the way.`},gareb:{name:`Gareb S. Shameless`,the:`Gareb S. Shameless`,hp:520,damage:[8,10],money:0,hint:`Marks tiles in red ink, then strikes them out. Takes your money before your nerve.`,dies:`Gareb S. Shameless is canceled.`,beatsYou:`Gareb S. Shameless cut you from this issue.`},variant:{name:`Gareb S. Shameless`,the:`Gareb S. Shameless`,hp:1,damage:[5,7],money:0,hint:`Marks tiles in red ink, then strikes them out. Takes your money before your nerve.`,dies:`That was only a variant cover.`,beatsYou:`A variant cover of Gareb S. Shameless cut you from this issue.`}},y={share:.3,refill:3,from:{editor:.5,columnist:.25,intern:.12}},b={beating:2,stairs:.35},x={boost:1.5,refill:3},S=.5,C={every:4,most:3},w={earshot:4,lines:[`In my day a comic cost sixty cents.`,`I knew the artist before he could draw feet.`,`Ten covers is not enough covers.`,`Actually, that was a dream sequence.`,`Nobody reads the letters page.`,`I have said this before and I will say it again.`,`Capes are back.`,`The movie will ruin it.`]},T={amount:5,penalty:3},E={floor:8,greeting:`Todd McFarfetched looks up from his drawing table. His cape takes up most of the room.`,question:`What do you want from me? No, wait. First things first. Do you know who Jack is?`,answers:[{say:`The King.`,friendly:!0,reply:`God bless him. Here: one autograph. One. There are 2,100 people behind you.`},{say:`Jack who?`,friendly:!1,reply:`Jack WHO? There are people who lead, people who follow, and people who are in the way.`},{say:`Never mind Jack. Nice cape.`,friendly:!1,reply:`You want the cape? You will have to go through it. Everybody does.`}],autograph:4,again:`One each. I can do three hundred an hour, but not for you.`,opinion:`In my opinion...`,chart:`Look at the sales chart!`,elephant:`I bought an elephant. Nobody else has an elephant.`,hits:`I told you so.`,clown:`This is no time for jokes.`},D=.25,O={toughness:{name:`Body-building course`,price:11,text:`1 more Toughness: 5 more nerve.`,limit:99},lore:{name:`Official handbook`,price:12,text:`1 more Lore: your powers hit 1 harder.`,limit:99},sports:{name:`Spandex`,price:12,text:`1 more Sports: your weapon hits 1 harder.`,limit:99},homework:{name:`How-to-draw book`,price:9,text:`1 more Homework: 2 more imagination.`,limit:99},padding:{name:`Backing boards`,price:14,text:`Up your sweater. Everything that hits you does 1 less.`,limit:3},thrift:{name:`Decoder ring`,price:14,text:`Every power takes 1 less imagination.`,limit:1},bookmark:{name:`Retcon`,price:14,text:`The first time you would be thrown out, it never happened. You carry on with half your nerve.`,limit:1},recycling:{name:`Sketchbook`,price:12,text:`Everything you beat gives you back 1 imagination.`,limit:2},static:{name:`Spiked shoulder pads`,price:12,text:`Whatever hits you up close takes 2 damage.`,limit:3},sweep:{name:`Speed lines`,price:14,text:`Your weapon hits everything beside you.`,limit:1},lunch:{name:`Superhero lunchbox`,price:11,text:`Taking the stairs gives you back twice as much nerve.`,limit:1},dodge:{name:`Hologram cover`,price:12,text:`You are hard to look at straight. 1 attack in 7 misses.`,limit:3},crit:{name:`Kung-fu grip`,price:12,text:`1 weapon hit in 4 does double damage.`,limit:2},fanmail:{name:`Letters page`,price:11,text:`Everything you beat gives you back 1 more nerve.`,limit:3},wages:{name:`Price stickers`,price:9,text:`Everything you beat is worth $1 more.`,limit:2},armor:{name:`Mylar suit`,price:13,text:`Soaks up the first 7 damage on every floor.`,limit:3}},k={rise:.15,foil:3,polybag:5,prize:25,closingDown:.6},A={opening:4,growth:[1.25,1.6],resale:.5,limit:5,crashFloors:[6,7,8,9,10]},j={name:`The speculator`,patter:[`That one's hot. It will pay for college.`,`Never open the bag. It's worth more sealed.`,`Collector's item. They only printed two million.`,`I'm robbing myself here.`,`No refunds. Especially not refunds.`,`Real collectors buy two of everything.`,`The guide says it's worth more. I'm in the guide.`,`Limited to however many we can sell.`,`It went up while you were reading it.`,`The hologram is where the value is.`],crashed:[`Everything must go. So must I.`,`Rare first issues? I use them as insulation.`,`Forty percent off. Off what? Good question.`,`It was going to pay for college.`],trouble:`The speculator ducks behind the counter until it is quiet.`,crash:`The comics market has crashed. Rare first issues are worth nothing. Everything else is 40% off.`},M=[{name:`The Lobby`,arrival:`The elevator is out of order. The henchmen are not.`,half:11,monsters:{henchman:14},loot:{mana:1},change:2,book:!1},{name:`The Break Room`,arrival:`Somebody spilled the ink, and it got up again.`,half:11,monsters:{henchman:9,spill:7,intern:3},loot:{thunder:1},change:2,book:!0},{name:`Back Issues`,arrival:`Nobody has opened these in years. They have noticed.`,half:11,monsters:{henchman:4,spill:4,issue:10,intern:2},loot:{mana:1,map:1},change:2,book:!0},{name:`Storage`,arrival:`Long boxes as far as you can see. Some of them are hungry.`,half:11,monsters:{henchman:4,issue:6,longbox:8,intern:3},loot:{mana:1,thunder:1},change:2,book:!0},{name:`Pencils`,arrival:`Everybody on this floor is drawing everybody else.`,half:11,monsters:{issue:6,longbox:5,penciler:3,intern:3},loot:{mana:1,map:1},change:2,book:!0},{name:`Inks`,arrival:`Mind where they draw the line.`,half:10,monsters:{spill:4,longbox:3,penciler:3,inker:7,editor:4},loot:{mana:1,thunder:1},change:2,book:!1},{name:`Scripts`,arrival:`Written by ghosts. They never did get a credit.`,half:10,monsters:{issue:3,inker:4,ghost:8,editor:3,creditor:3},loot:{mana:1,thunder:1},change:2,book:!0},{name:`Merchandise`,arrival:`Some of these are only toys.`,half:10,monsters:{longbox:3,ghost:4,figure:7,columnist:4,creditor:2},loot:{mana:1,map:1},change:2,book:!0},{name:`Letters and Colors`,arrival:`You hear this floor before you see it.`,half:10,monsters:{inker:3,ghost:3,columnist:2,letterer:8,colorist:4},loot:{mana:1,thunder:1},change:2,book:!0},{name:`Shipping`,arrival:`Sidekicks, two for the price of one.`,half:9,monsters:{figure:3,letterer:5,sidekick:7,colorist:2,distributor:3},loot:{mana:1,thunder:1},change:2,book:!0},{name:`Marketing`,arrival:`This floor continues on eleven other floors. Collect them all.`,half:9,monsters:{letterer:3,sidekick:5,crossover:7,creditor:2,colorist:2,distributor:2},loot:{mana:2,thunder:1},change:2,book:!0},{name:`The Editor-in-Chief's Office`,arrival:`Gareb S. Shameless, Editor-in-Chief, uncaps a red pen.`,half:8,monsters:{gareb:1},loot:{},change:0,book:!1}],N=[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}],ee=[...N,{x:1,y:-1},{x:1,y:1},{x:-1,y:1},{x:-1,y:-1}],P=(e,t)=>e.x===t.x&&e.y===t.y,F=(e,t)=>Math.max(Math.abs(e.x-t.x),Math.abs(e.y-t.y));function te(e,t,n,r=!1){let i=Array(e*e).fill(-1),a=[];for(let n of t)i[n.y*e+n.x]=0,a.push(n);for(let t=0;t<a.length;t++){let o=a[t],s=i[o.y*e+o.x]+1;for(let t of r?ee:N){let r=o.x+t.x,c=o.y+t.y;if(r<0||c<0||r>=e||c>=e)continue;let l=c*e+r;i[l]===-1&&n(r,c)&&(i[l]=s,a.push({x:r,y:c}))}}return i}function ne(e){e.state=e.state+0x6d2b79f5|0;let t=e.state;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function re(e,t,n){return t+Math.floor(ne(e)*(n-t+1))}function ie(e,t){return ne(e)<t}function ae(e,t){return t[re(e,0,t.length-1)]}function I(e,t){let n=[...t];for(let t=n.length-1;t>0;t--){let r=re(e,0,t);[n[t],n[r]]=[n[r],n[t]]}return n}var L={Void:0,Floor:1,Wall:2,Door:3,OpenDoor:4,Stairs:5,Furniture:6,Pillar:7,Counter:8},oe=e=>e===L.Void||e===L.Wall||e===L.Furniture||e===L.Pillar||e===L.Counter,se=e=>e===L.Void||e===L.Wall||e===L.Door||e===L.Pillar,ce=3,le=7;function ue(e,t,n,r=[]){let i=new Set(r.map(t=>t.y*e+t.x)),a=te(e,[n],(n,r)=>{let a=r*e+n;return!oe(t[a])&&t[a]!==L.Stairs&&!i.has(a)});return t.every((t,n)=>oe(t)||i.has(n)?!0:t===L.Stairs?a[n-1]>=0||a[n+1]>=0||a[n-e]>=0||a[n+e]>=0:a[n]>=0)}var de=class{half;size;tiles;constructor(e){this.half=e,this.size=e*2+1,this.tiles=Array(this.size*this.size).fill(L.Wall)}get(e,t){return e<0||t<0||e>=this.size||t>=this.size?L.Void:this.tiles[t*this.size+e]}set(e,t,n){this.tiles[t*this.size+e]=n}each(e){for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++)e(n,t)}neighbours(e){return N.map(t=>this.get(e.x+t.x,e.y+t.y))}walkFrom(e){return te(this.size,[e],(e,t)=>{let n=this.get(e,t);return!oe(n)&&n!==L.Stairs})}isWhole(e){return ue(this.size,this.tiles,e)}tryToPlace(e,t,n){let r=this.get(e.x,e.y);return this.set(e.x,e.y,t),this.isWhole(n)?!0:(this.set(e.x,e.y,r),!1)}nearestFloor(e){let t=null,n=1/0;return this.each((r,i)=>{if(this.get(r,i)!==L.Floor)return;let a=(r-e.x)**2+(i-e.y)**2;a<n&&(t={x:r,y:i},n=a)}),t}};function fe(e,t){let{x:n,y:r,w:i,h:a}=t;if(!(Math.max(i,a)>=7)||i<=le&&a<=le&&ie(e,.7))return[t];if(i>a||i===a&&ie(e,.5)){let t=re(e,ce,i-1-ce);return[...fe(e,{x:n,y:r,w:t,h:a}),...fe(e,{x:n+t+1,y:r,w:i-t-1,h:a})]}let o=re(e,ce,a-1-ce);return[...fe(e,{x:n,y:r,w:i,h:o}),...fe(e,{x:n,y:r+o+1,w:i,h:a-o-1})]}var pe=({x:e,y:t})=>({x:e,y:t+1});function me(e,t,n){return t.map(({x:t,y:r,w:i,h:a})=>{let o=[];for(let s=r;s<r+a;s++)for(let r=t;r<t+i;r++)e.get(r,s)===L.Floor&&!n.has(s*e.size+r)&&o.push({x:r,y:s});return o}).filter(e=>e.length>0)}function he(e,t,n){let r=new de(t),{size:i}=r,a=new Map,o=fe(e,{x:1,y:1,w:i-2,h:i-2});o.forEach(({x:e,y:t,w:n,h:o},s)=>{for(let c=t;c<t+o;c++)for(let t=e;t<e+n;t++)r.set(t,c,L.Floor),a.set(c*i+t,s)});let s=function(e,t,n){let r=new Map;t.each((e,i)=>{if(t.get(e,i)!==L.Wall)return;let[a,o,s,c]=t.neighbours({x:e,y:i}),l=-1,u=-1;if(o===L.Floor&&c===L.Floor&&a===L.Wall&&s===L.Wall)l=n(e-1,i),u=n(e+1,i);else if(a===L.Floor&&s===L.Floor&&o===L.Wall&&c===L.Wall)l=n(e,i-1),u=n(e,i+1);else return;let d=`${Math.min(l,u)}-${Math.max(l,u)}`;r.has(d)||r.set(d,{a:l,b:u,places:[]}),r.get(d).places.push({x:e,y:i})});let i=new Map,a=e=>{let t=i.get(e)??e;return t===e?e:a(t)},o=new Set;for(let{a:n,b:s,places:c}of I(e,[...r.values()])){if(a(n)===a(s)&&!ie(e,.3))continue;i.set(a(n),a(s));let r=ae(e,c);t.set(r.x,r.y,ie(e,.7)?L.Door:L.Floor),o.add(r.y*t.size+r.x)}return o}(e,r,(e,t)=>a.get(t*i+e)),c=r.nearestFloor(n);if(!c||s.has(c.y*i+c.x)||!r.isWhole(c))return null;let l=function(e,t,n,r){let i=t.walkFrom(n),a=Math.max(...i),o=[];return t.each((e,n)=>{let s=n*t.size+e;if(t.get(e,n)!==L.Floor||r.has(s)||i[s]<Math.max(a*.75,t.half+1))return;let c=N.some(i=>r.has((n+i.y)*t.size+e+i.x)),l=t.neighbours({x:e,y:n}).includes(L.Wall);!c&&l&&o.push({x:e,y:n})}),I(e,o).find(e=>t.tryToPlace(e,L.Stairs,n))??null}(e,r,c,s),u=l&&function(e,t,n,r,i){let a=e=>i.has(e.y*t.size+e.x),o=t.walkFrom(N.map(e=>({x:r.x+e.x,y:r.y+e.y})).find(e=>t.get(e.x,e.y)===L.Floor)),s=[];return t.each((e,r)=>{let i=pe({x:e,y:r});o[r*t.size+e]>=1&&o[r*t.size+e]<=4&&t.get(e,r)===L.Floor&&t.get(e,r-1)===L.Wall&&(t.get(i.x,i.y)!==L.Floor||P(n,{x:e,y:r})||P(n,i)||[{x:e,y:r},i,...N.map(t=>({x:e+t.x,y:r+t.y}))].some(a)||s.push({x:e,y:r}))}),I(e,s).find(e=>t.tryToPlace(e,L.Counter,n))??null}(e,r,c,l,s);if(!u)return null;{let t=r,n=c,i=pe(u),a=s,l=e=>t.get(e.x,e.y)===L.Floor&&!P(e,n)&&!P(e,i)&&!a.has(e.y*t.size+e.x)&&!N.some(n=>a.has((e.y+n.y)*t.size+e.x+n.x));for(let{x:r,y:i,w:a,h:s}of o){if(a>=5&&s>=5&&ie(e,.6)){let o=ie(e,.5)?[{x:r+(a>>1),y:i+(s>>1)}]:[{x:r+1,y:i+1},{x:r+a-2,y:i+1},{x:r+1,y:i+s-2},{x:r+a-2,y:i+s-2}];for(let e of o)l(e)&&t.tryToPlace(e,L.Pillar,n)}let o=re(e,0,Math.ceil(a*s/9));for(let c=0;c<o;c++){let o={x:re(e,r,r+a-1),y:re(e,i,i+s-1)};l(o)&&t.neighbours(o).includes(L.Wall)&&t.tryToPlace(o,L.Furniture,n)}}}let d=me(r,o,s);return d.length<4?null:{size:i,tiles:r.tiles,start:c,stairs:l,counter:u,rooms:d}}function ge(e,t,n={x:t,y:t*2}){for(;;){let r=he(e,t,n);if(r)return r}}var _e=e=>e in _r,ve=e=>e in a,ye=e=>e in O;function be(e){let t=e.startsWith(`second-`)?e.slice(7):``;return _e(t)?t:null}var R=e=>e.name||`The Reader`,xe=({seed:e,floor:t})=>re({state:e^Math.imul(t,0x9e3779b1)},Math.max(1,t-3),t+3),Se=({stats:e})=>e.toughness*5,Ce=({stats:e})=>e.homework*2,z=(e,t)=>e.upgrades.filter(e=>e===t).length,we={blocked:null,"no mana":`Not enough imagination.`,"no target":`There is nothing to aim at.`,"too far":`Nobody is close enough to kick.`,"not for sale":`Some people cannot be bought. Not on your allowance.`,"nowhere to go":`There is nowhere safer to go.`,"no room":`There is no room to draw anybody.`,"unknown spell":`You have not read about that one yet.`,"struck out":`That one is crossed out. Give it a few turns.`,"none left":`You have none left.`,"not hurt":`You have not lost any nerve.`,"mana full":`Your imagination is running wild already.`,"no money":`You cannot afford that.`,"sold out":`Sold out.`,"nothing to sell":`You have nothing to sell.`,trouble:j.trouble},B={brush:`The inker rules a line. Step out of it.`,kick:`The sidekick lines up with you. Step aside.`,ink:`Red ink. Get off the marked tiles.`,opinion:`"${E.opinion}" Get out of the way.`,chart:`"${E.chart}" Step out of the column.`,elephant:`"${E.elephant}" Get out from under it.`},V=e=>e[0].toUpperCase()+e.slice(1),Te=e=>v[e].the;function Ee(e){let t=be(e);return t?{name:`${_r[t].name}, second printing`,text:_r[t].second}:_e(e)?_r[e]:ve(e)?a[e]:e===`hat`?c:e===`cape`?l:{name:`Loose change`,text:`Finders keepers.`}}function et(e,t){let n=new Set(e.flatMap(e=>e.type===`die`?[e.who]:[])),r=e=>t.monsters.find(t=>t.id===e)?.kind;return e.map(e=>function(e,t,n){switch(e.type){case`refused`:return we[e.why];case`hurt`:{if(e.who!==0)return!e.kind||t.has(e.who)?null:`${e.by===`hero`?`Your superhero hits`:e.by?`${V(Te(e.by))} hits`:`You hit`} ${Te(e.kind)} for ${e.amount}.`;if(!e.kind)return null;if(e.amount===0&&e.soaked>0)return`Your force field soaks up ${Te(e.kind)}’s ${e.soaked}.`;let n=e.soaked>0?` Your force field soaks up ${e.soaked}.`:``;return`${V(Te(e.kind))} hits you for ${e.amount}.${n}`}case`die`:return v[e.kind].dies;case`laugh`:return`${V(Te(e.kind))} falls about laughing.`;case`miss`:return`${V(Te(e.kind))} goes for the hologram and misses.`;case`charged`:{let t=n(e.who);return t?`${V(Te(t))} takes $${e.amount} off you.`:`You are charged $${e.amount}.`}case`coffee`:return`The intern brings ${Te(e.kind)} a coffee.`;case`colored`:return`The colorist touches up ${Te(e.kind)}. The next hit will be harder.`;case`struck`:return`${_r[e.spell].name} is crossed out for ${e.turns} turns.`;case`talk`:return`"${w.lines[e.line]}"${e.amount>0?` Listening costs you ${e.amount} imagination.`:``}`;case`hide`:return`Nobody knows where you are for ${e.turns} turns.`;case`drawn`:return`You draw a superhero. They get straight to work.`;case`erased`:return`Your superhero fades off the page.`;case`signed`:return`${V(Te(e.kind))} is wearing a KICK ME sign.`;case`exposed`:return`You point out what is wrong with ${Te(e.kind)}. They take double damage and hit half as hard.`;case`dazed`:return t.has(e.who)?null:`${V(Te(e.kind))} is seeing stars.`;case`bribed`:return`${V(Te(e.kind))} takes $${e.amount} and goes home early.`;case`freeze`:return`${V(Te(e.kind))} freezes.`;case`split`:return`The ink splits in two.`;case`delivered`:return`The distributor drops off another back issue.`;case`copy`:return`The penciler has drawn a copy.`;case`wake`:return n(e.who)===`figure`?`That one was not a toy.`:null;case`mark`:return B[e.kind];case`summon`:return`Gareb S. Shameless buzzes for more staff.`;case`variants`:return`Gareb S. Shameless comes out in several variant covers. Only one of them matters.`;case`line`:return`"${E[e.line]}"`;case`pickup`:{if(e.what===`change`)return null;let{name:t,text:n}=Ee(e.what);return`${t}. ${n}`}case`earned`:return null;case`post`:return`In the mail: ${a[e.what].name.toLowerCase()}.`;case`ward`:return`Your force field will soak up ${e.amount}.`;case`map`:return`Now you know where everything is.`;case`bookmark`:return`Retcon. None of that happened.`;case`bag`:return e.found===`card`?`A card you already have.`:e.found===`cash`?`A winning ticket! It pays $25.`:`Inside: ${(ye(e.found)?O[e.found]:a[e.found]).name.toLowerCase()}.`;case`invested`:return`One rare first issue, $${e.price}. This will definitely go up in value.`;case`sold`:return`The speculator gives you $${e.amount} for ${e.count===1?`it`:`all ${e.count}`}.`;case`answered`:return`"${E.answers[e.answer].reply}"`;case`climb`:{let{name:t,arrival:n}=M[e.floor-1];return`${t}. ${n}`}case`allowance`:return`Your allowance: $${e.amount}.`;case`crash`:return j.crash;default:return null}}(e,n,r)).filter(e=>e!==null)}function tt(e,t,n){return t<0||n<0||t>=e.size||n>=e.size?L.Void:e.tiles[n*e.size+t]}var H=(e,t)=>e.visible[t.y*e.size+t.x]===!0,nt=(e,t,n)=>e.monsters.find(e=>e.x===t&&e.y===n),rt=e=>e.status===`lost`||e.status===`won`,it=(e,t)=>F(e,t)===1,at=(e,t)=>it(t,e.player),ot=e=>ee.map(t=>({x:e.x+t.x,y:e.y+t.y}));function st(e,t,n){let r=tt(e,t,n);return!oe(r)&&r!==L.Stairs&&!P(e.player,{x:t,y:n})&&!nt(e,t,n)}var ct=(e,t,n)=>e.hero!==null&&P(e.hero,{x:t,y:n}),lt=(e,t,n)=>st(e,t,n)&&!ct(e,t,n);function ut(e){e.visible=function(e,t,n,r){let i=Array(n*n).fill(!1);i[e.y*n+e.x]=!0;for(let a=0;a<4;a++){let o=(t,n)=>{switch(a){case 0:return{x:e.x+n,y:e.y-t};case 1:return{x:e.x+t,y:e.y+n};case 2:return{x:e.x+n,y:e.y+t};default:return{x:e.x-t,y:e.y+n}}},s=(e,a,c)=>{if(e>t)return;let l=Math.floor(e*a+.5),u=Math.ceil(e*c-.5),d;for(let t=l;t<=u;t++){let{x:l,y:u}=o(e,t),f=r(l,u),p=t>=e*a&&t<=e*c,m=l>=0&&u>=0&&l<n&&u<n,h=e*e+t*t<=90;m&&h&&(f||p)&&(i[u*n+l]=!0);let g=(2*t-1)/(2*e);d===!0&&!f&&(a=g),d===!1&&f&&s(e+1,a,g),d=f}d===!1&&s(e+1,a,c)};s(1,-1,1)}for(let t=Math.max(0,e.y-1);t<=Math.min(n-1,e.y+1);t++)for(let r=Math.max(0,e.x-1);r<=Math.min(n-1,e.x+1);r++)i[t*n+r]=!0;return i}(e.player,9,e.size,(t,n)=>se(tt(e,t,n))),e.visible.forEach((t,n)=>{t&&(e.seen[n]=!0)})}function dt(e,t,n){let{hp:r,money:i}=v[t],a=t===`variant`?r:Math.round(r*(1+_.health*(e.volume-1))),o={id:e.nextId++,kind:t,x:n.x,y:n.y,hp:a,maxHp:a,money:i,stolen:0,foil:!1,bright:!1,alert:0,frozen:0,dazed:0,exposed:0,signed:0,dormant:t===`figure`||t===`todd`,resting:!1,clock:0,prints:0};return e.monsters.push(o),o}var ft=({kind:e})=>e===`todd`||e===`gareb`||e===`variant`;function pt(e){let t=(t,n)=>{for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)if(!oe(tt(e,t+i,n+r)))return!0;return!1};e.tiles.forEach((n,r)=>{t(r%e.size,Math.floor(r/e.size))&&(e.seen[r]=!0)})}function mt(e){return e.monsters.filter(t=>!t.dormant&&H(e,t)).sort((t,n)=>F(t,e.player)-F(n,e.player)||t.hp-n.hp||t.id-n.id)}function ht(e,t,n,r){let i=e.player.kind===`loner`&&t.alert===0||e.player.hidden>0;e.player.hidden=0,gt(e,t,i?n*2:n,r)}function gt(e,t,n,r,i){let a=t.frozen>0;(a||t.exposed>0)&&(n*=2),t.frozen=0,t.dormant&&(t.dormant=!1,r.push({type:`wake`,who:t.id})),t.alert=8,t.hp-=n;let{x:o,y:s}=t;r.push({type:`hurt`,who:t.id,kind:t.kind,amount:n,soaked:0,at:{x:o,y:s},...i&&{by:i}}),t.hp<=0?_t(e,t,r):t.kind===`spill`&&!a&&function(e,t,n){if(t.hp<2)return;let r=I(e.rng,ot(t)).find(t=>lt(e,t.x,t.y));if(!r)return;let i=dt(e,t.kind,r);i.hp=i.maxHp=Math.floor(t.hp/2),t.hp=t.maxHp=Math.ceil(t.hp/2),i.alert=t.alert,i.money=0,i.foil=t.foil,n.push({type:`split`,who:i.id,from:{x:t.x,y:t.y},to:{x:i.x,y:i.y}})}(e,t,r)}function _t(e,t,n){let{player:r}=e,i={x:t.x,y:t.y};vt(e,t),n.push({type:`die`,who:t.id,kind:t.kind,at:i}),t.money>0&&(e.kills++,r.hp=Math.min(Se(r),r.hp+b.beating+z(r,`fanmail`)));let a=t.money+t.stolen+(t.money>0?z(r,`wages`):0);a>0&&(r.money+=a,n.push({type:`earned`,amount:a,at:i})),r.mana=Math.min(Ce(r),r.mana+z(r,`recycling`)),t.kind===`todd`&&e.loot.push({...i,what:`cape`}),!(t.money===0||t.kind===`intern`&&t.clock>0)&&ie(e.rng,y.from[t.kind]??0)&&e.loot.push({...i,what:`healing`}),t.kind===`gareb`&&(e.status=`won`,n.push({type:`won`}))}function vt(e,t){e.monsters=e.monsters.filter(e=>e!==t),yt(e,t)}function yt(e,t){e.threats=e.threats.filter(e=>e.owner!==t.id)}function bt(e,t,n,r){let{player:i}=e,a=Math.max(1,t-i.padding),o=Math.min(i.ward,a);if(i.ward-=o,a-=o,n.kind===`gareb`||n.kind===`variant`){let t=Math.min(a,Math.floor(i.money/3));a-=t,xt(e,n,t*3,r)}if(i.hp=Math.max(0,i.hp-a),r.push({type:`hurt`,who:0,kind:n.kind,amount:a,soaked:o,at:{x:i.x,y:i.y}}),i.hp===0){if(!i.bookmark)return e.status=`lost`,e.beatenBy=n.kind,r.push({type:`lost`}),a;i.bookmark=!1,i.hp=Math.ceil(Se(i)/2),r.push({type:`bookmark`})}return o>0&&i.second.includes(`ward`)&&e.monsters.includes(n)&&gt(e,n,o,r),a}function xt(e,t,n,r){let i=Math.min(n,e.player.money);return i<=0?0:(e.player.money-=i,r.push({type:`charged`,who:t.id,amount:i}),i)}function St(e,t){let n=(e.player.cape?l.ward:0)+7*z(e.player,`armor`);e.player.ward>=n||(e.player.ward=n,t.push({type:`ward`,amount:n}))}var Ct=3;function wt(e,t){let{id:n,x:r,y:i}=e.hero;e.hero=null,t.push({type:`erased`,who:n,at:{x:r,y:i}})}function Tt(e,t,n){let{hero:r}=e;r&&(r.hp-=t,n.push({type:`hurt`,who:r.id,kind:null,amount:t,soaked:0,at:{x:r.x,y:r.y}}),r.hp<=0&&wt(e,n))}var Et={upgrades:4,items:2},en=e=>Object.keys(O).filter(t=>z(e.player,t)<O[t].limit);function tn(e,{x:t,y:n}){let r=e.player.kind===`rich`?f:Et,i=I(e.rng,en(e)).slice(0,r.upgrades),a=I(e.rng,s).slice(0,r.items),o=[...i,...a].map(e=>({what:e,foil:!1,sold:!1}));o.push(ie(e.rng,.5)?{what:`polybag`,foil:!1,sold:!1}:{what:ae(e.rng,a),foil:!0,sold:!1}),e.shop={x:t,y:n,offers:o,firsts:A.limit}}function nn(e,{what:t,foil:n}){let r=t===`polybag`?k.polybag:ve(t)?a[t].price:O[t].price,i=(1+k.rise*e.player.bought)*(e.market.crashed?k.closingDown:1),o=e.player.kind===`knowitall`?1-g:1,s=Math.ceil(r*i);return Math.ceil((n?s*k.foil:s)*o)}var rn=e=>Math.floor(e.market.guide*A.resale*e.player.firsts);function an(e,t){return e.player.money<t?!1:(e.player.money-=t,e.player.spent+=t,!0)}function on(e,t,n){let r=e.shop?.offers[t];if(!r||r.sold)return`sold out`;let i=nn(e,r);return an(e,i)?(r.sold=!0,e.player.bought++,n.push({type:`bought`,what:r.what,foil:r.foil,price:i}),r.what===`polybag`?function(e,t){let n=ne(e.rng);if(n<.45)t.push({type:`bag`,found:`card`});else if(n<.92){let r=n<.8?ae(e.rng,s):ae(e.rng,en(e));t.push({type:`bag`,found:r}),sn(e,r,t)}else e.player.money+=k.prize,t.push({type:`bag`,found:`cash`})}(e,n):sn(e,r.what,n),null):`no money`}function sn(e,t,n){let{player:r}=e;if(!ye(t))r.items[t]++;else switch(r.upgrades.push(t),t){case`toughness`:r.stats.toughness++,cn(e,5,n);break;case`homework`:r.stats.homework++,r.mana+=2;break;case`lore`:case`sports`:r.stats[t]++;break;case`padding`:case`thrift`:r[t]++;break;case`bookmark`:r.bookmark=!0;break;case`armor`:St(e,n)}}function cn(e,t,n){let{player:r}=e,i=Math.min(t,Se(r)-r.hp);i<=0||(r.hp+=i,n.push({type:`heal`,amount:i}))}function ln(e,t){if(!e.shop||e.shop.firsts<1||e.market.crashed)return`sold out`;let n=e.market.guide;return an(e,n)?(e.shop.firsts--,e.player.firsts++,t.push({type:`invested`,price:n}),null):`no money`}function un(e,t){let n=e.player.firsts;if(n<1)return`nothing to sell`;let r=rn(e);return e.player.money+=r,e.player.firsts=0,t.push({type:`sold`,count:n,amount:r}),null}var dn={reach:[2,3],turns:[3,5]},fn=5,pn=[3,5],mn=5,hn=(e,t)=>e.player.hat?1:Math.max(1,_r[t].cost-e.player.thrift),gn=e=>e.player.stats.lore+(e.player.hat?c.power:0),_n=e=>gn(e)+2,vn=(e,t)=>+!!e.player.second.includes(t),yn=(e,t=0)=>gn(e)+t+re(e.rng,0,1);function bn(e,t,n,r){let{player:i}=e;if(!i.spells.includes(t))return`unknown spell`;if(i.struck[t])return`struck out`;let a=hn(e,t);if(i.mana<a)return`no mana`;if(_r[t].aimed){let o=t===`kick`?function(e,t){let n=mt(e).filter(t=>at(e,t));return n.find(e=>e.id===t)??n[0]}(e,n):function(e,t){let n=mt(e);return n.find(e=>e.id===t)??n[0]}(e,n);if(!o)return mt(e).length>0?`too far`:`no target`;if(t===`bribe`){if(ft(o))return`not for sale`;if(i.money<Cn(e,o))return`no money`}return i.mana-=a,r.push({type:`cast`,spell:t,to:{x:o.x,y:o.y}}),xn[t]?.(e,o,r),null}if(t===`hide`)return mt(e).length===0?`no target`:(i.mana-=a,r.push({type:`cast`,spell:t,to:null}),function(e,t){e.player.hidden=mn+3*vn(e,`hide`);for(let t of e.monsters)ft(t)||(t.alert=0,yt(e,t));t.push({type:`hide`,turns:e.player.hidden-1})}(e,r),null);if(t===`draw`){if(mt(e).length===0)return`no target`;let n=function(e){let t=mt(e),n=e=>Math.min(...t.map(t=>F(t,e)));return ot(e.player).filter(t=>lt(e,t.x,t.y)&&tt(e,t.x,t.y)!==L.Door).sort((e,t)=>n(e)-n(t))[0]??null}(e);return n?(i.mana-=a,r.push({type:`cast`,spell:t,to:n}),function(e,t,n,r,i){e.hero&&wt(e,i);let a=n*Ct;e.hero={id:e.nextId++,x:t.x,y:t.y,hp:a,maxHp:a,power:n,isColored:r,left:8},i.push({type:`drawn`,who:e.hero.id,at:t})}(e,n,gn(e),vn(e,`draw`)>0,r),null):`no room`}if(t===`blink`){let n=function(e){let t=mt(e);if(t.length===0)return null;let n=e=>Math.min(...t.map(t=>F(t,e))),r=null,i=n(e.player);for(let t=0;t<e.size;t++)for(let a=0;a<e.size;a++){let o={x:a,y:t};F(o,e.player)>fn||!H(e,o)||!lt(e,a,t)||n(o)<=i||(r=o,i=n(o))}return r}(e);if(!n)return`nowhere to go`;if(i.mana-=a,r.push({type:`cast`,spell:t,to:n}),vn(e,`blink`))for(let t of e.monsters)at(e,t)&&wn(e,t,dn.turns[0],r);return r.push({type:`blink`,who:0,from:{x:i.x,y:i.y},to:n}),Object.assign(i,n),null}return i.mana-=a,r.push({type:`cast`,spell:t,to:null}),t===`frost`?function(e,t){let n=dn.reach[vn(e,`frost`)],r=t=>F(t,e.player)<=n&&H(e,t),i=[];for(let t=0;t<e.size;t++)for(let n=0;n<e.size;n++)r({x:n,y:t})&&!se(tt(e,n,t))&&i.push({x:n,y:t});t.push({type:`blast`,kind:`frost`,cells:i});for(let n of e.monsters)r(n)&&wn(e,n,dn.turns[vn(e,`frost`)],t)}(e,r):(i.ward=Math.max(i.ward,_n(e)),r.push({type:`ward`,amount:i.ward})),null}var xn={bolt:function(e,t,n){let r={x:t.x,y:t.y},i=vn(e,`bolt`)&&mt(e).filter(e=>e!==t).sort((e,t)=>F(e,r)-F(t,r))[0];ht(e,t,yn(e),n),i&&e.monsters.includes(i)&&(n.push({type:`cast`,spell:`bolt`,from:r,to:{x:i.x,y:i.y}}),ht(e,i,yn(e),n))},fireball:function(e,t,n){let r=1+vn(e,`fireball`),i=[{x:t.x,y:t.y}],a=i;for(let t=0;t<r;t++)a=a.flatMap(e=>ot(e)).filter((t,n,r)=>!i.some(e=>P(e,t))&&r.findIndex(e=>P(e,t))===n&&!oe(tt(e,t.x,t.y))),i.push(...a);let o=i.filter(t=>!P(t,e.player));n.push({type:`blast`,kind:`fireball`,cells:o});let s=e.monsters.filter(e=>o.some(t=>P(t,e)));for(let t of s)ht(e,t,yn(e,1),n)},route:function(e,t,n){let r=mt(e).filter(e=>e!==t);for(let i of[t,...r].slice(0,pn[vn(e,`route`)]))e.monsters.includes(i)&&(i!==t&&n.push({type:`cast`,spell:`route`,from:{x:e.player.x,y:e.player.y},to:{x:i.x,y:i.y}}),ht(e,i,yn(e),n))},kick:function(e,t,n){let r={x:t.x-e.player.x,y:t.y-e.player.y},i=yn(e,e.player.stats.sports),a={x:t.x,y:t.y},o=!1,s;if(!ft(t)){yt(e,t);for(let i=0;i<3;i++){let i={x:t.x+r.x,y:t.y+r.y};if(o=!lt(e,i.x,i.y)||!it(t,i)){s=nt(e,i.x,i.y);break}Object.assign(t,i),tt(e,i.x,i.y)===L.Door&&(e.tiles[i.y*e.size+i.x]=L.OpenDoor,n.push({type:`door`,at:i}))}P(a,t)||n.push({type:`step`,who:t.id,from:a,to:{x:t.x,y:t.y}})}vn(e,`kick`)&&(t.dazed=2,n.push({type:`dazed`,who:t.id,kind:t.kind}));let c=Math.ceil(i/2);ht(e,t,o?i+c:i,n),s&&!s.dormant&&e.monsters.includes(s)&&ht(e,s,c,n)},bribe:function(e,t,n){let r=Cn(e,t);e.player.money-=r,e.player.hp=Math.min(Se(e.player),e.player.hp+b.beating),vt(e,t),n.push({type:`bribed`,who:t.id,kind:t.kind,amount:r,at:{x:t.x,y:t.y}})},prank:function(e,t,n){let r=[t,...vn(e,`prank`)?Sn(e,t):[]];for(let e of r)e.signed=mn,e.dazed=Math.max(e.dazed,1),n.push({type:`signed`,who:e.id,kind:e.kind});for(let t of r)e.monsters.includes(t)&&ht(e,t,yn(e),n)},identify:function(e,t,n){let r=vn(e,`identify`)?mt(e):[t];for(let t of r)ht(e,t,yn(e),n);for(let t of r)e.monsters.includes(t)&&(t.exposed=mn,n.push({type:`exposed`,who:t.id,kind:t.kind}))}},Sn=(e,t)=>e.monsters.filter(e=>e!==t&&!e.dormant&&it(t,e)),Cn=(e,t)=>{let n=Math.ceil(t.hp*i);return vn(e,`bribe`)?Math.ceil(n/2):n};function wn(e,t,n,r){t.dormant||(t.frozen=n,yt(e,t),r.push({type:`freeze`,who:t.id,kind:t.kind}))}function Tn(e,t,n){let{player:r}=e;if(r.items[t]<1)return`none left`;switch(t){case`healing`:if(r.hp>=Se(r))return`not hurt`;cn(e,Se(r),n);break;case`mana`:if(r.mana>=Ce(r))return`mana full`;n.push({type:`mana`,amount:Ce(r)-r.mana}),r.mana=Ce(r);break;case`thunder`:{let t=mt(e);if(t.length===0)return`no target`;n.push({type:`thunder`});for(let r of t)e.monsters.includes(r)&&ht(e,r,yn(e,2),n);break}case`map`:pt(e),n.push({type:`map`})}return r.items[t]--,null}var En=e=>e===`gareb`||e===`variant`;function er(e,t){if(!H(e,t)||t.kind===`figure`&&t.dormant)return null;let n=t.kind===`variant`&&e.monsters.find(e=>e.kind===`gareb`)||t,{name:r,damage:i,hint:a}=v[n.kind],o=n=>{let r=Math.round(n*(1+_.damage*(e.volume-1))),i=t.bright?Math.ceil(r*x.boost):r;return Math.max(1,(t.exposed>0?Math.ceil(i/2):i)-e.player.padding)};return{name:r,hp:n.hp,maxHp:n.maxHp,hits:[o(i[0]),o(i[1])],hint:a,notes:t.kind===`todd`&&t.dormant?[`Busy drawing. Walk up and say hello, or leave him to it.`]:[t.frozen>0&&`Frozen. Your next hit does double.`,t.exposed>0&&`You know what is wrong with them. They take double damage and hit half as hard.`,t.signed>0&&`Wearing a KICK ME sign.`,t.dazed>0&&`Seeing stars.`,e.player.spells.includes(`bribe`)&&!ft(t)&&`Would go home for $${Cn(e,t)}.`,t.alert===0&&t.frozen===0&&`Has not noticed you.`,t.resting&&!En(t.kind)&&`Taking a breather.`,t.bright&&`Freshly colored in.`,t.stolen>0&&`Has $${t.stolen} of yours.`,t.foil&&`Foil edition: tougher, and worth more.`].filter(e=>e!==!1)}}var tr={[L.Void]:null,[L.Wall]:{name:`Wall`,text:`Ghost writers walk through these. You cannot.`},[L.Pillar]:{name:`Pillar`,text:`In the way, but good to hide behind.`},[L.Furniture]:{name:`Furniture`,text:`In the way, but you can see over it.`},[L.Counter]:{name:`The speculator`,text:`Walk up to the counter to spend your money. Not with trouble in the room.`},[L.Door]:{name:`Door`,text:`Walk into it to open it.`},[L.OpenDoor]:{name:`Doorway`,text:`Only a few of them can get at you here.`},[L.Stairs]:{name:`Stairs`,text:`Up to the next floor. There is no coming back down.`},[L.Floor]:{name:`Floor`,text:`Nothing here.`}},nr=globalThis.desktop??null,t=({saves:e,write:t})=>({getItem:t=>e[t]??null,setItem:(e,n)=>t(e,n),removeItem:e=>t(e,null)}),ir=(e,t,n)=>t>=0&&n>=0&&t<e.size&&n<e.size&&e.seen[n*e.size+t];function ar(e,t,n){if(!ir(e,t,n))return!1;let r=tt(e,t,n);if(oe(r)||r===L.Stairs)return!1;let i=nt(e,t,n);return!i||!H(e,i)&&!i.dormant}var or=e=>!oe(e)||e===L.Counter;function sr(e,t){if(t.length===0||t.some(t=>P(t,e.player)))return null;let n=(e,n)=>t.some(t=>t.x===e&&t.y===n),r=te(e.size,t,(t,r)=>ar(e,t,r)||n(t,r)&&ir(e,t,r),!0),i=null,a=1/0;for(let{x:t,y:o}of ot(e.player)){if(!ir(e,t,o)||!(ar(e,t,o)||n(t,o)))continue;let s=r[o*e.size+t];s<0||s>=a||(i={x:t-e.player.x,y:o-e.player.y},a=s)}return i}function cr(e,t){return!ir(e,t.x,t.y)||!or(tt(e,t.x,t.y))?null:sr(e,[t])}function lr(e){let t=te(e.size,[e.player],(t,n)=>ar(e,t,n),!0),n=[];return t.forEach((t,r)=>{if(t<=0)return;let i=r%e.size,a=Math.floor(r/e.size),o=e.loot.some(e=>e.x===i&&e.y===a&&e.what!==`hat`),s=N.some(t=>!ir(e,i+t.x,a+t.y));(o||s)&&n.push({x:i,y:a})}),sr(e,n)}var ur=e=>{let t=e.tiles.indexOf(L.Stairs);return t<0||!e.seen[t]?null:{x:t%e.size,y:Math.floor(t/e.size)}};function dr(e,t){if(mt(e).length>0)return`fight`;if(lr(e))return`explore`;if(!t&&e.shop&&cr(e,e.shop))return`shop`;let n=ur(e);return n&&cr(e,n)?`climb`:null}function fr(e,t,n){let r=function(e,t,n){if(t===`explore`)return lr(e);if(t===`shop`)return e.shop&&cr(e,e.shop);if(t===`climb`){let t=ur(e);return t&&cr(e,t)}if(t!==`fight`)return null;let r=mt(e),i=pr(e,n)??r.find(e=>e.id===n)??r[0];return i?at(e,i)?{x:i.x-e.player.x,y:i.y-e.player.y}:cr({...e,monsters:e.monsters.filter(e=>e!==i)},i):null}(e,t,n);return r&&{type:`move`,dx:r.x,dy:r.y}}function pr(e,t){let n=mt(e).filter(t=>at(e,t));return n.find(e=>e.id===t)??n[0]}function mr(e,t){if(e.status!==`playing`||e.floor!==t.floor)return null;if(t.what!==`travel`)return fr(e,t.what);let{to:n}=t,r=cr({...e,monsters:e.monsters.filter(e=>!(e.dormant&&P(e,n)))},n);return r&&{type:`move`,dx:r.x,dy:r.y}}var hr=(e,t,n)=>t!==null&&mr(e,t)!==null&&dr(e,n)!==t.what,gr=[`refused`,`hurt`,`laugh`,`miss`,`notice`,`wake`,`mark`,`climb`,`shop`,`meet`,`ask`,`line`,`crash`,`lost`,`won`,`blink`,`summon`,`charged`,`talk`,`struck`,`delivered`],n={x:0,y:-1},r={x:1,y:0},yr={x:0,y:1},br={x:-1,y:0},xr={x:-1,y:-1},Sr={x:1,y:-1},Cr={x:-1,y:1},wr={x:1,y:1},Tr={ArrowUp:n,KeyW:n,KeyK:n,Numpad8:n,ArrowRight:r,KeyD:r,KeyL:r,Numpad6:r,ArrowDown:yr,KeyS:yr,KeyJ:yr,Numpad2:yr,ArrowLeft:br,KeyA:br,KeyH:br,Numpad4:br,Numpad7:xr,KeyY:xr,Numpad9:Sr,KeyU:Sr,Numpad1:Cr,KeyB:Cr,Numpad3:wr,KeyN:wr},Er=e=>e.x!==0&&e.y!==0;function ei(e,t){let n=Math.max(Math.abs(e),Math.abs(t)),r=e=>Math.abs(e)>n/2?Math.sign(e):0;return{x:r(e),y:r(t)}}var[ti,ni,ri,ii,ai,oi,,si,ci,li,,,ui,di,fi,pi]=Array.from({length:16},(e,t)=>t),mi=.2,hi=.12,gi=190,_i=115;function vi({walk:e,press:t,isListening:n}){let r=[],i=0,a=!1,o=t=>{a=!1,clearTimeout(i);let c=function(e){let t=e.map(e=>Tr[e]).filter(e=>e!==void 0),n=t.at(-1);if(!n||Er(n))return n??null;let r=t.reverse().find(e=>!Er(e)&&e.x===0!=(n.x===0));return r?{x:n.x+r.x,y:n.y+r.y}:n}(r);if(!c||!n())return s();e(c),i=window.setTimeout(()=>o(_i),t)},s=()=>{clearTimeout(i),a=!1,r.length=0},c=e=>{if(e.ctrlKey||e.metaKey||e.altKey||!n()||e.target instanceof HTMLInputElement)return;let s=Tr[e.code];if(s){if(e.preventDefault(),e.repeat||r.includes(e.code))return;if(r.push(e.code),r.length>1||Er(s))return o(gi);a=!0,i=window.setTimeout(()=>o(gi),45)}else!e.repeat&&t(e.code)&&e.preventDefault()},l=e=>{let t=r.indexOf(e.code);t<0||(a&&o(gi),r.length!==0&&(r.splice(t,1),clearTimeout(i),r.length>0&&(i=window.setTimeout(()=>o(_i),gi))))};return window.addEventListener(`keydown`,c),window.addEventListener(`keyup`,l),window.addEventListener(`blur`,s),()=>{s(),window.removeEventListener(`keydown`,c),window.removeEventListener(`keyup`,l),window.removeEventListener(`blur`,s)}}var yi=26,bi=130,xi=210;function Si(e,{tap:t,walk:n,hover:r,leave:i,zoom:a}){let o=new Map,s={x:0,y:0},c=null,l=0,u=!1,d=0,f=()=>{clearTimeout(l),c=null},p=()=>{c&&(n(c),l=window.setTimeout(p,bi))},m=()=>{let[e,t]=[...o.values()];return Math.hypot(e.x-t.x,e.y-t.y)};e.addEventListener(`pointerdown`,t=>{t.button===0&&(e.setPointerCapture(t.pointerId),o.set(t.pointerId,{x:t.clientX,y:t.clientY}),o.size===1?(s={x:t.clientX,y:t.clientY},u=!1):(f(),u=!0,d=m()))}),e.addEventListener(`pointermove`,e=>{if(!o.has(e.pointerId)){e.pointerType===`mouse`&&r(e.clientX,e.clientY);return}if(o.set(e.pointerId,{x:e.clientX,y:e.clientY}),o.size===2){let e=m();d>0&&a(e/d),d=e;return}if(u||e.pointerType===`mouse`)return;let t=e.clientX-s.x,i=e.clientY-s.y;if(Math.max(Math.abs(t),Math.abs(i))<yi)return;let f=ei(t,i),h=Math.hypot(t,i);if(h>52&&(s={x:e.clientX-t/h*yi*2,y:e.clientY-i/h*yi*2}),c&&f.x===c.x&&f.y===c.y)return;let g=!c;c=f,clearTimeout(l),n(c),l=window.setTimeout(p,g?xi:bi)});let h=e=>{o.delete(e.pointerId)&&(!c&&!u&&e.type===`pointerup`&&t(e.clientX,e.clientY),o.size===0&&f())};e.addEventListener(`pointerup`,h),e.addEventListener(`pointercancel`,h),e.addEventListener(`pointerleave`,i),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault(),a(Math.exp(-e.deltaY*.0012))},{passive:!1})}var Ci=M.length;function wi(e,t,n){let{half:r}=M[t-1],i=n&&{x:n.x+r,y:n.y+r},a=t===Ci?function(e,t,n){let r=new de(t),{size:i}=r;r.each((e,t)=>{e>0&&t>0&&e<i-1&&t<i-1&&r.set(e,t,L.Floor)});let a=r.nearestFloor(n),o=[[-1,1],[-1,0,1]],s=Math.round(t*.5);for(let n of ae(e,o))for(let i of ae(e,o)){let e={x:t+n*s,y:t+i*s};P(e,a)||n===0&&i===0||r.tryToPlace(e,L.Pillar,a)}let c={x:0,y:0,w:i,h:i};return{size:i,tiles:r.tiles,start:a,stairs:null,counter:null,rooms:me(r,[c],new Set)}}(e.rng,r,i??{x:r,y:r*2}):ge(e.rng,r,i);e.floor=t,e.size=a.size,e.tiles=a.tiles,e.seen=Array(a.tiles.length).fill(!1),e.hero=null,e.monsters=[],e.threats=[],e.loot=[],e.shop=null,e.player.hidden=0,Object.assign(e.player,a.start),ut(e),t===Ci?dt(e,`gareb`,[...a.rooms[0]].sort((e,t)=>F(t,a.start)-F(e,a.start))[0]):function(e,t){let n=M[e.floor-1],r=function(e,t){let n=I(e.rng,t.rooms),r=0;return(t=()=>!0)=>{for(let i=0;i<n.length;i++){let i=I(e.rng,n[r++%n.length]).find(n=>!H(e,n)&&!Ti(e,n)&&t(n));if(i)return i}return null}}(e,t),i=(...n)=>ue(t.size,t.tiles,t.start,[...e.monsters.filter(e=>e.dormant),...n]);if(e.floor===e.hatFloor&&!function(e,t,n,r){let i=new Set(t.rooms.flat().map(e=>e.y*t.size+e.x)),a=({x:n,y:a})=>[[{x:n-1,y:a},{x:n+1,y:a}],[{x:n,y:a-1},{x:n,y:a+1}]].find(n=>n.every(n=>i.has(n.y*t.size+n.x)&&!H(e,n)&&!Ti(e,n))&&r(...n)),o=n(e=>a(e)!==void 0);if(!o)return!1;let s=a(o);e.loot.push({...o,what:`hat`});for(let t of s)dt(e,`figure`,t);return!0}(e,t,r,i)&&e.hatFloor++,e.floor===E.floor){let t=r(e=>i(e));t&&dt(e,`todd`,t)}for(let[t,a]of Object.entries(n.monsters))for(let n=0;n<a;n++){let n=r(t===`figure`?e=>i(e):void 0);n&&Ei(e,dt(e,t,n))}let a=Object.entries(n.loot).flatMap(([e,t])=>Array(t).fill(e));a.push(...Array(n.change).fill(`change`));let o=n.book&&function(e){let{spells:t,second:n}=e.player,r=vr.filter(e=>!t.includes(e));if(r.length>0)return ae(e.rng,r);let i=t.filter(e=>!n.includes(e));return i.length>0?`second-${ae(e.rng,i)}`:null}(e);o&&a.push(o);for(let t of a){let n=r();n&&e.loot.push({...n,what:t})}}(e,a),a.counter&&tn(e,a.counter),e.player.kind===`knowitall`&&pt(e)}var Ti=(e,t)=>P(t,e.player)||nt(e,t.x,t.y)!==void 0||e.loot.some(e=>P(e,t));function Ei(e,t){e.volume<2||!ie(e.rng,_.foils)||(t.foil=!0,t.hp=t.maxHp=Math.round(t.hp*_.foilHealth),t.money*=_.foilMoney)}var ea=2,ta=8,na=8,ra=6,ia=2,aa=3,oa=8,sa=5,ca=8,la=6,ua=new Set([`ink`,`opinion`,`chart`,`elephant`]),da=(e,t)=>e===t||fa(e)&&fa(t),fa=e=>e===`gareb`||e===`variant`;function pa(e,t,{kind:n,cells:r,damage:i},a){let o=e=>r.some(t=>P(t,e));a.push({type:`blast`,kind:n,cells:r});for(let n of e.monsters.filter(e=>o(e)&&!da(e.kind,t.kind)))e.monsters.includes(n)&&gt(e,n,i,a,t.kind);e.hero&&o(e.hero)&&Tt(e,i,a),o(e.player)&&bt(e,i,t,a)}function ma(e,t,n,r){let i=n.findIndex(t=>!lt(e,t.x,t.y)),a=n[(i<0?n.length:i)-1];a&&Ta(e,t,a,r),i<0||(P(n[i],e.player)?xa(e,t,r):ct(e,n[i].x,n[i].y)&&ga(e,t,r))}function ha(e,t,n){if(t.dormant){if(t.kind===`todd`||!H(e,t)||F(t,e.player)>ea)return;t.dormant=!1,t.alert=8,n.push({type:`wake`,who:t.id})}else{if(e.player.hidden>0&&!ft(t))return io(e,t,n);if(H(e,t)||t.kind===`ghost`&&F(t,e.player)<=ta){let r=t.alert===0;if(r&&e.player.kind===`loner`&&F(t,e.player)>4)return io(e,t,n);if(t.alert=8,r){n.push({type:`notice`,who:t.id,kind:t.kind});return}}else t.alert>0&&t.alert--;t.alert>0&&(function(e,t,n){let r=!ft(t)&&e.monsters.find(e=>e!==t&&e.signed>0&&!e.dormant&&it(t,e));return r?(n.push({type:`strike`,who:t.id,kind:t.kind,at:{x:r.x,y:r.y}}),gt(e,r,ba(e,t),n,t.kind),!0):!1}(e,t,n)||function(e,t,n){return!e.hero||ft(t)||!it(t,e.hero)?!1:(ga(e,t,n),!0)}(e,t,n))||(t.alert>0?_a[t.kind](e,t,n):io(e,t,n))}}function ga(e,t,n){n.push({type:`strike`,who:t.id,kind:t.kind,at:{x:e.hero.x,y:e.hero.y}}),Tt(e,ba(e,t),n)}var _a={henchman:va,spill:va,ghost:va,figure:va,crossover:va,issue(e,t,n){t.resting?(t.resting=!1,ro(e,t,n)):(t.resting=at(e,t),va(e,t,n))},longbox(e,t,n){t.resting||va(e,t,n),t.resting=!t.resting},inker(e,t,n){if(t.resting){t.resting=!1;return}let r=ao(e,t,e.player);r?so(e,t,`brush`,r,1,n):H(e,t)?oo(e,t,n):va(e,t,n)},penciler(e,t,n){t.prints===0&&H(e,t)&&++t.clock>=sa&&function(e,t,n){if(e.monsters.filter(e=>e.kind===t.kind).length>=ca)return!1;let r=I(e.rng,ot(t)).find(t=>lt(e,t.x,t.y)&&!to(e,t));if(!r)return!1;t.prints++;let i=dt(e,t.kind,r);return i.money=0,i.alert=t.alert,n.push({type:`copy`,who:i.id,from:{x:t.x,y:t.y},to:r}),!0}(e,t,n)||va(e,t,n)},letterer(e,t,n){let r=F(t,e.player);r<=ia&&!no(t)&&ro(e,t,n)||(t.resting?t.resting=!1:H(e,t)&&r<=ra?(ya(e,t,n)||(n.push({type:`throw`,who:t.id,kind:t.kind,from:{x:t.x,y:t.y},to:{x:e.player.x,y:e.player.y}}),bt(e,ba(e,t),t,n)),t.resting=!0):eo(e,t,n))},sidekick(e,t,n){if(t.resting){t.resting=!1;return}let r=ao(e,t,e.player,oe);r?so(e,t,`kick`,r,1,n):H(e,t)?oo(e,t,n):eo(e,t,n)},intern(e,t,n){Sa(e,t,n,e=>e.hp<e.maxHp,Ca)},colorist(e,t,n){Sa(e,t,n,e=>e.alert>0&&!e.bright,wa)},editor:va,creditor(e,t,n){(t.stolen===0||!no(t)&&!ro(e,t,n))&&va(e,t,n)},columnist(e,t,n){H(e,t)&&F(t,e.player)<=w.earshot?function(e,t,n){if(ya(e,t,n))return;let r=Math.min(1,e.player.mana);e.player.mana-=r,n.push({type:`talk`,who:t.id,line:re(e.rng,0,w.lines.length-1),amount:r}),r===0&&bt(e,ba(e,t),t,n)}(e,t,n):eo(e,t,n)},distributor(e,t,n){at(e,t)?xa(e,t,n):H(e,t)?++t.clock>=C.every&&function(e,t,n){if(e.monsters.filter(e=>e.kind===`issue`).length>=C.most)return!1;let r=ot(t).filter(t=>lt(e,t.x,t.y)&&!to(e,t)).sort((t,n)=>F(t,e.player)-F(n,e.player))[0];if(!r)return!1;let i=dt(e,`issue`,r);return i.money=0,i.alert=8,n.push({type:`delivered`,who:i.id,from:{x:t.x,y:t.y},to:r}),!0}(e,t,n)&&(t.clock=0):eo(e,t,n)},todd:function(e,t,n){let r=e.player;switch(t.clock++%6){case 0:lo(e,t,`opinion`,uo(fo(-1,1),fo(-1,1),r),n);break;case 2:lo(e,t,`chart`,fo(-5,5).flatMap(t=>fo(0,re(e.rng,0,6)-1).map(e=>({x:r.x+t,y:r.y+2-e}))),n);break;case 4:{let i=fo(-8,na),a=fo(-1,1);lo(e,t,`elephant`,ie(e.rng,.5)?uo(i,a,r):uo(a,i,r),n);break}default:at(e,t)&&ie(e.rng,.3)&&n.push({type:`line`,who:t.id,line:`hits`}),va(e,t,n)}},gareb:function(e,t,n){if(t.prints<2&&t.hp*3<=t.maxHp*(2-t.prints)){t.prints++,function(e,t,n){n.push({type:`variants`});for(let t of e.monsters.filter(e=>e.kind===`variant`))vt(e,t);xo(e,t,n);for(let t=0;t<2;t++){let t=bo(e).find(t=>e.monsters.every(e=>F(e,t)>=3));if(!t)continue;let r=dt(e,`variant`,t);r.alert=8,n.push({type:`summon`,who:r.id,at:t})}}(e,t,n);return}let r=t.prints>0,i=t.clock++;switch(i%6){case 0:so(e,t,`ink`,mo(e),1,n);break;case 1:va(e,t,n);break;case 2:so(e,t,`ink`,go(e),1,n);break;case 3:yo(e,t,n)||so(e,t,`ink`,mo(e),1,n);break;case 4:so(e,t,`ink`,_o(e),2,n),r&&va(e,t,n);break;case 5:i%18==17&&F(t,e.player)<=3?xo(e,t,n):so(e,t,`ink`,mo(e),1,n)}},variant(e,t,n){let r=ie(e.rng,.35)?mo(e):null;r&&!at(e,t)&&so(e,t,`ink`,r,1,n)||va(e,t,n)}};function va(e,t,n){at(e,t)?xa(e,t,n):eo(e,t,n)}function ya(e,t,n){if(e.player.kind===`clown`&&t.kind!==`todd`&&ie(e.rng,.16))n.push({type:`laugh`,who:t.id,kind:t.kind});else if(ie(e.rng,.15*z(e.player,`dodge`)))n.push({type:`miss`,who:t.id,kind:t.kind});else return!1;return!0}function ba(e,t){let n=function(e,t){let[n,r]=v[t].damage;return Math.round(re(e.rng,n,r)*(1+_.damage*(e.volume-1)))}(e,t.kind),r=t.bright?Math.ceil(n*x.boost):n;return t.bright=!1,t.exposed>0?Math.ceil(r/2):r}function xa(e,t,n){if(ya(e,t,n))return;let{player:r}=e,i=t.kind===`crossover`,a=i&&r.money===0?T.penalty:0;n.push({type:`strike`,who:t.id,kind:t.kind,at:{x:r.x,y:r.y}});let o=bt(e,ba(e,t)+a,t,n);if(rt(e))return;o>0&&(i&&xt(e,t,T.amount,n),t.kind===`creditor`&&t.stolen===0&&(t.stolen=xt(e,t,Math.ceil(r.money*S),n)),t.kind===`editor`&&function(e,t){let{spells:n,struck:r}=e.player,i=n.filter(e=>!r[e]);if(i.length===0)return;let a=ae(e.rng,i);r[a]=4,t.push({type:`struck`,spell:a,turns:4})}(e,n));let s=z(r,`static`)*2;s>0&&e.monsters.includes(t)&&gt(e,t,s,n)}function Sa(e,t,n,r,i){t.clock>0&&t.clock--;let a=e.monsters.filter(e=>!e.dormant&&e.kind!==t.kind&&e.kind!==`todd`&&!fa(e.kind)&&r(e)).filter(e=>F(e,t)<=oa).sort((e,n)=>F(e,t)-F(n,t)||e.id-n.id)[0];!a||t.clock>0?va(e,t,n):it(t,a)?i(t,a,n):eo(e,t,n,a)||va(e,t,n)}function Ca(e,t,n){let r=Math.min(t.maxHp-t.hp,Math.ceil(t.maxHp*y.share));t.hp+=r,e.clock=y.refill,n.push({type:`coffee`,who:t.id,by:e.id,kind:t.kind,amount:r,at:{x:t.x,y:t.y}})}function wa(e,t,n){t.bright=!0,e.clock=x.refill,n.push({type:`colored`,who:t.id,by:e.id,kind:t.kind,at:{x:t.x,y:t.y}})}function Ta(e,t,n,r){let i={x:t.x,y:t.y};t.x=n.x,t.y=n.y,r.push({type:`step`,who:t.id,from:i,to:{x:n.x,y:n.y}}),tt(e,n.x,n.y)===L.Door&&t.kind!==`ghost`&&(e.tiles[n.y*e.size+n.x]=L.OpenDoor,r.push({type:`door`,at:{x:n.x,y:n.y}}))}function Ea(e,t,n,r){let i=tt(e,n,r);return i===L.Void||i===L.Stairs?!1:t.kind===`ghost`||!oe(i)}function eo(e,t,n,r=e.player){let i=te(e.size,[r],(n,r)=>Ea(e,t,n,r),!0),a=te(e.size,[r],(n,r)=>Ea(e,t,n,r)&&!nt(e,n,r)&&!P(e.player,{x:n,y:r})&&!ct(e,n,r),!0),o=i[t.y*e.size+t.x];if(o<0)return!1;let s=null,c=o+la,l=e=>+(e.x!==t.x&&e.y!==t.y);for(let n of I(e.rng,ot(t)).sort((e,t)=>l(e)-l(t))){if(n.x<0||n.y<0||n.x>=e.size||n.y>=e.size)continue;let t=a[n.y*e.size+n.x];t<=0||t>=c||(s=n,c=t)}return!s||to(e,s,t)?!1:(Ta(e,t,s,n),!0)}function to(e,t,n){let r=e.threats.filter(e=>ua.has(e.kind));return r.length>0&&!co(e,r,t,n)}var no=e=>++e.clock%aa===0;function ro(e,t,n){let r=ot(t).filter(t=>lt(e,t.x,t.y)).sort((t,n)=>F(n,e.player)-F(t,e.player))[0];return!r||F(r,e.player)<=F(t,e.player)?!1:(Ta(e,t,r,n),!0)}function io(e,t,n){if(!ie(e.rng,.3))return;let r=ae(e.rng,ot(t));lt(e,r.x,r.y)&&tt(e,r.x,r.y)===L.Floor&&Ta(e,t,r,n)}function ao(e,t,n,r=se){if(t.x!==n.x&&t.y!==n.y)return null;let i=Math.sign(n.x-t.x),a=Math.sign(n.y-t.y),o=[];for(let n=1;n<=na;n++){let s={x:t.x+i*n,y:t.y+a*n};if(r(tt(e,s.x,s.y)))break;o.push(s)}return o.some(e=>P(e,n))?o:null}function oo(e,t,n){let r=t=>Math.min(Math.abs(t.x-e.player.x),Math.abs(t.y-e.player.y)),i=I(e.rng,ot(t)).filter(n=>lt(e,n.x,n.y)&&r(n)<r(t)&&F(n,e.player)>1);i[0]&&Ta(e,t,i[0],n)}function so(e,t,n,r,i,a){let o=n===`kick`?0:ba(e,t),s={owner:t.id,kind:n,cells:r,damage:o,fuse:i};return ua.has(n)&&!co(e,[...e.threats,s])?!1:(e.threats.push(s),a.push({type:`mark`,kind:n}),!0)}function co(e,t,n,r){let i=t=>P(t,e.player)||(st(e,t.x,t.y)||r&&P(t,r))&&!(n&&P(t,n)),a=[e.player],o=Math.max(...t.map(e=>e.fuse));for(let n=1;n<=o;n++){let r=t.filter(e=>e.fuse===n).flatMap(e=>e.cells),o=new Map;for(let t of a)for(let n of[t,...ot(t)])i(n)&&!r.some(e=>P(e,n))&&o.set(n.y*e.size+n.x,n);if((a=[...o.values()]).length===0)return!1}return!0}function lo(e,t,n,r,i){so(e,t,n,r.filter(t=>po(e,t.x,t.y)&&H(e,t)),2,i)?i.push({type:`line`,who:t.id,line:n}):va(e,t,i)}var uo=(e,t,{x:n,y:r})=>t.flatMap(t=>e.map(e=>({x:n+e,y:r+t}))),fo=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n),po=(e,t,n)=>!oe(tt(e,t,n));function mo(e){let t=ie(e.rng,.5),n=[{x:e.player.x,y:e.player.y}];for(let r of[-1,1])for(let i=1;i<=na;i++){let a=t?{x:e.player.x+r*i,y:e.player.y}:{x:e.player.x,y:e.player.y+r*i};if(!po(e,a.x,a.y))break;n.push(a)}return n}function ho(e,t){let n=[];for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++){let a={x:e.player.x+i,y:e.player.y+r};t(i,r)&&po(e,a.x,a.y)&&n.push(a)}return n}var go=e=>ho(e,(e,t)=>(e+t)%2==0),_o=e=>ho(e,(e,t)=>Math.max(Math.abs(e),Math.abs(t))<=1),vo=[`issue`,`penciler`,`crossover`];function yo(e,t,n){if(e.monsters.filter(e=>!fa(e.kind)).length>=3)return!1;let r=I(e.rng,ot(t)).find(t=>lt(e,t.x,t.y)&&F(t,e.player)>1&&!to(e,t));if(!r)return!1;let i=dt(e,vo[t.prints],r);return i.alert=8,i.money=0,i.prints=1,n.push({type:`summon`,who:i.id,at:r}),!0}function bo(e){let t=[];for(let n=0;n<e.size;n++)for(let r=0;r<e.size;r++)lt(e,r,n)&&F({x:r,y:n},e.player)>=4&&t.push({x:r,y:n});return I(e.rng,t).sort((t,n)=>Math.min(8,F(n,e.player))-Math.min(8,F(t,e.player)))}function xo(e,t,n){let r=bo(e)[0];r&&(n.push({type:`blink`,who:t.id,from:{x:t.x,y:t.y},to:r}),Object.assign(t,r))}var So=1260,Co=6;function wo(e){let t=So+Math.floor(e/Co),n=Math.floor(t/60)%24;return`${n%12||12}:${String(t%60).padStart(2,`0`)} ${n<12?`am`:`pm`}`}var To={floor:500,beaten:10,book:100,hat:1500,cape:750,autograph:250,dollar:5,won:6e3,par:9e3};function Eo(e){let{player:t}=e,n=p[t.kind],r=t.spells.length-n.spells.length+t.second.length,i=[{what:`Climbed ${e.floor-1} of ${M.length-1} floors`,points:(e.floor-1)*To.floor},{what:`Beat the Editor-in-Chief`,points:e.status===`won`?To.won:0},{what:`Done by ${wo(e.turn)}`,points:e.status===`won`?Math.max(0,To.par-e.turn):0},{what:`Beat ${e.kills} of the staff`,points:e.kills*To.beaten},{what:`Read ${r} new comics`,points:r*To.book},{what:`Found the Wizard's Hat`,points:t.hat&&!n.hat?To.hat:0},{what:`Won the Cape`,points:t.cape?To.cape:0},{what:`Got an autograph`,points:t.autograph?To.autograph:0},{what:`Kept $${t.money}`,points:Math.max(0,t.money-n.money)*To.dollar}].filter(e=>e.points>0);return{lines:i,total:e.banked+e.volume*i.reduce((e,t)=>e+t.points,0)}}function es(e,t=`subscriber`,{volume:n=1,name:r=``,look:i=e,banked:a=0}={}){let{stats:o,money:s,spells:l,items:u,hat:d=!1}=p[t],f={version:3,seed:e,rng:{state:e},name:r,look:i,volume:n,banked:a,floor:1,hatFloor:0,turn:0,kills:0,status:`playing`,met:[],beatenBy:null,market:{guide:A.opening,crashFloor:0,crashed:!1},shop:null,size:0,tiles:[],seen:[],visible:[],player:{kind:t,x:0,y:0,stats:{...o},hp:0,mana:0,money:s,spent:0,bought:0,firsts:0,padding:0,thrift:0,ward:0,hidden:0,bookmark:!1,hat:d,cape:!1,autograph:!1,runUp:null,spells:[...l],second:[],struck:{},items:{...u},upgrades:[]},hero:null,monsters:[],threats:[],loot:[],nextId:1};return f.player.hp=Se(f.player),f.player.mana=Ce(f.player),d||(f.hatFloor=ae(f.rng,c.floors)),f.market.crashFloor=ae(f.rng,A.crashFloors),wi(f,1),f}function ts(e,t,n){e.met.includes(t)||(e.met.push(t),n.push({type:`meet`,kind:t}))}function ns({player:{spells:e,struck:t}}){for(let n of e){let e=(t[n]??0)-1;e>0?t[n]=e:delete t[n]}}function rs(e,t,n,r){let{player:i}=e,a={x:i.x,y:i.y},o={x:i.x+t,y:i.y+n},s=nt(e,o.x,o.y);if(s?!at(e,s):!it(a,o))return`blocked`;if(s?.kind===`todd`&&s.dormant)return i.autograph?r.push({type:`line`,who:s.id,line:`again`}):(e.status=`talking`,ts(e,`todd`,r),r.push({type:`ask`})),null;if(s)return function(e,t,n,r){let{player:i}=e,a=i.kind===`jock`&&i.runUp!==null&&P(i.runUp,n);i.runUp=null;let o=z(i,`sweep`)>0,s=e.monsters.filter(n=>P(n,t)||o&&!n.dormant&&at(e,n));r.push({type:`strike`,who:0,kind:null,at:t});for(let t of s){let n=re(e.rng,i.stats.sports,i.stats.sports+1),o=ie(e.rng,D*z(i,`crit`));e.monsters.includes(t)&&ht(e,t,n*(a?2:1)*(o?2:1),r)}i.mana=Math.min(Ce(i),i.mana+1)}(e,o,{x:t,y:n},r),null;let c=tt(e,o.x,o.y);return c===L.Counter?mt(e).length>0?`trouble`:(e.status=`shopping`,r.push({type:`shop`}),null):oe(c)?`blocked`:(e.hero&&P(e.hero,o)&&(Object.assign(e.hero,a),r.push({type:`step`,who:e.hero.id,from:o,to:a})),Object.assign(i,o),i.runUp={x:t,y:n},r.push({type:`step`,who:0,from:a,to:o}),c===L.Stairs?as(e,r):(c===L.Door&&(e.tiles[o.y*e.size+o.x]=L.OpenDoor,r.push({type:`door`,at:o})),function(e,t){let n=e.loot.filter(t=>P(t,e.player));e.loot=e.loot.filter(t=>!P(t,e.player));for(let{x:r,y:i,what:a}of n)t.push({type:`pickup`,what:a,at:{x:r,y:i}}),is(e,a,t)}(e,r)),null)}function is(e,t,n){let{player:r}=e,i=be(t);if(t===`hat`)r.hat=!0;else if(t===`cape`)r.cape=!0,St(e,n);else if(t===`change`){let t=re(e.rng,3,5)+e.floor;r.money+=t,n.push({type:`earned`,amount:t,at:{x:r.x,y:r.y}})}else ve(t)?r.items[t]++:i?r.second.push(i):_e(t)&&!r.spells.includes(t)&&r.spells.push(t)}function as(e,t){let{player:n}=e,r=(e.size-1)/2;if(wi(e,e.floor+1,{x:n.x-r,y:n.y-r}),n.runUp=null,t.push({type:`climb`,floor:e.floor}),e.floor===Ci&&ts(e,`gareb`,t),cn(e,Math.ceil(Se(n)*b.stairs)*(1+z(n,`lunch`)),t),St(e,t),n.kind===`artist`&&n.mana<Ce(n)&&(t.push({type:`mana`,amount:Ce(n)-n.mana}),n.mana=Ce(n)),n.kind===`rich`&&(n.money+=f.allowance,t.push({type:`allowance`,amount:f.allowance})),n.kind===`subscriber`){let r=ae(e.rng,s);n.items[r]++,t.push({type:`post`,what:r})}(function(e,t){let{market:n}=e;if(n.crashed)return;if(e.floor>=n.crashFloor){n.crashed=!0,n.guide=0,t.push({type:`crash`});return}let[r,i]=A.growth;n.guide=Math.ceil(n.guide*(r+ne(e.rng)*(i-r)))})(e,t)}var os=e=>{let t=e===`expert`?`knowitall`:e;return typeof t==`string`&&t in p?t:null},ss=({name:e})=>typeof e==`string`?e.slice(0,18):``,cs=[`padding`,`sports`,`fanmail`,`lore`,`toughness`,`thrift`,`armor`,`dodge`,`crit`,`sweep`,`recycling`,`lunch`,`bookmark`,`static`,`wages`,`homework`],ls={rich:.4,knowitall:.25},us=.25;function ds(e,t,n={}){let r=es(e,t,n);for(;r.floor<Ci;){for(let e of r.monsters.filter(({kind:e})=>e!==`todd`))ie(r.rng,ls[t]??0)?t===`rich`&&(r.player.money=Math.max(0,r.player.money-Cn(r,e))):_t(r,e,[]);for(let{what:e}of r.loot)is(r,e,[]);fs(r);let e=r.tiles.indexOf(L.Stairs);Object.assign(r.player,{x:e%r.size,y:Math.floor(e/r.size)}),as(r,[])}for(let e of o)r.player.items[e]=Math.ceil(r.player.items[e]*us);return r.met=[`todd`,`gareb`],r}function fs(e){let t=e.shop?.offers??[],n=n=>t.findIndex(t=>t.what===n&&!t.foil&&!t.sold&&nn(e,t)<=e.player.money),r=()=>[...cs,`thunder`,`mana`].map(n).find(e=>e>=0);for(let t=r();t!==void 0;t=r())on(e,t,[])}var ps=({look:e,player:{kind:t,hat:n,cape:r}})=>({kind:t,look:e,hat:n,cape:r}),ms=(e,t)=>({kind:`caption`,at:e,text:t}),hs=(e,t,n)=>({kind:`say`,who:e,at:t,text:n}),gs=(e,t,n)=>({kind:`name`,at:e,text:t,role:n}),_s=M.length,vs={areas:[`a`]},ys={opening:{name:`How it started`,tall:{areas:[`a a`,`b b`,`c d`],heights:`4fr 5fr 6fr`},wide:{areas:[`a a a b b b b d d d`,`c c c c c c c d d d`]},panels:[{shot:`envelope`,shows:`An envelope with a superhero drawn on it from edge to edge, leaving just enough room for the address. The marker is still in somebody’s hand.`,words:[ms(`top left`,`31 letters to Wizard magazine. 31 envelopes like this one. None printed.`)]},{shot:`potato`,shows:`A 13-year-old holds up the new issue, open at the envelope art page. First prize has gone to a drawing of a potato in a cape.`,words:[ms(`top left`,`This month they printed a potato in a cape.`),hs(`reader`,`top left`,`A potato.`)]},{shot:`board`,shows:`A bulletin board covered in envelopes and price guide clippings. Red string runs from every one of them to a photo of an office tower. The kid stands in front of it.`,words:[hs(`reader`,`bottom right`,`That is not bad luck. That is a conspiracy.`)]},{shot:`tower`,shows:`The kid on the sidewalk at night with a letter, looking up at the whole height of the Wizard’s Tower. One light is on at the very top.`,words:[ms(`top left`,`So letter 32 goes by hand, to the Editor-in-Chief, on floor ${_s}.`)],cue:`reveal`}],last:`Go in`},todd:{name:v.todd.name,tall:vs,wide:vs,panels:[{shot:`todd`,shows:`Todd McFarfetched stands on the roof of a long black car that is parked in the office. He has sunglasses on, his hands on his hips, and a huge red cape blowing out behind him. On the trunk of the car, pointed at the cape, is an electric fan.`,words:[ms(`top left`,`Floor ${E.floor}. I could see the fan.`),hs(`todd`,`top right`,`The Brawnmobile. Zero to sixty in eleven issues.`),{kind:`sound`,at:`bottom left`,text:`Whirrr`},gs(`bottom left`,v.todd.name,`Columnist in residence`)],cue:`whirr`}],last:`Back to the tower`},gareb:{name:v.gareb.name,tall:vs,wide:vs,panels:[{shot:`gareb`,shows:`Gareb S. Shameless grins under two hot studio lights, holding up a price guide. The women in superhero costumes on either side of him have their arms folded and are leaning away.`,words:[ms(`top left`,`Floor ${_s}. He was posing for his letter from the editor.`),hs(`gareb`,`top`,`Is it hot in here, or is it my price guide?`),hs(`guest`,`bottom right`,`It is the lights.`),gs(`bottom left`,v.gareb.name,`Editor-in-Chief`)],cue:`shutter`}],last:`Deliver letter 32`}};Object.keys(ys);var bs=e=>{if(typeof e!=`object`||!e)return!1;let{name:t,score:n,kind:r,floor:i,volume:a}=e;return typeof t==`string`&&typeof n==`number`&&typeof i==`number`&&typeof a==`number`&&os(r)!==null};function xs(e){let t=e.get(`scores`,[]);return Array.isArray(t)?t.filter(bs).map(e=>({...e,kind:os(e.kind)})).slice(0,10):[]}function Ss(e,{id:t,name:n,state:r,date:i}){let a=Eo(r).total;if(a<=0)return null;let{player:o}=r,s={id:t,name:n,score:a,kind:o.kind,look:r.look,hat:o.hat,cape:o.cape,floor:r.floor,volume:r.volume,won:r.status===`won`,date:i},c=xs(e).filter(e=>e.id!==t),l=c.filter(e=>e.score>=a).length;return l>=10?null:(e.set(`scores`,[...c.slice(0,l),s,...c.slice(l)].slice(0,10)),l+1)}var U=(e,t,n,r,i,a=0)=>({wave:e,from:t,to:n,long:r,loud:i,at:a}),Cs=(e,t,n,r)=>t.map((t,i)=>U(e,t,t,n*1.6,r,i*n)),ws={step:[U(`hiss`,420,260,.05,.05)],hit:[U(`hiss`,1900,500,.08,.3),U(`square`,210,90,.09,.16)],ouch:[U(`sawtooth`,260,80,.16,.24),U(`hiss`,700,200,.12,.22)],soaked:[U(`triangle`,940,900,.16,.26),U(`triangle`,1410,1380,.1,.12)],beaten:[U(`square`,320,60,.2,.17),U(`hiss`,2600,300,.18,.2,.02)],bolt:[U(`sawtooth`,1500,180,.16,.2),U(`hiss`,5200,2200,.1,.14)],route:[U(`hiss`,3e3,900,.09,.2),U(`hiss`,1500,500,.07,.22,.09)],hide:[U(`hiss`,5200,6400,.22,.12)],draw:[U(`hiss`,3600,4600,.06,.14),U(`hiss`,4600,3200,.06,.14,.07),...Cs(`square`,[523,784,1047],.07,.1)],kick:[U(`sine`,190,50,.16,.42),U(`hiss`,1600,300,.1,.3)],bribe:[U(`hiss`,5600,5e3,.06,.12),...Cs(`square`,[1319,1568,1319],.06,.1)],prank:Cs(`triangle`,[659,523,659,523,784],.06,.2),identify:Cs(`sine`,[784,1175],.09,.26),frost:[U(`triangle`,1900,2600,.12,.18),U(`triangle`,2500,1700,.18,.14,.07),U(`hiss`,6400,4200,.24,.08)],blink:[U(`sine`,300,1500,.13,.26),U(`sine`,1500,700,.1,.14,.12)],fireball:[U(`hiss`,1300,90,.42,.42),U(`sine`,130,38,.4,.44)],ward:[U(`triangle`,520,520,.32,.24),U(`triangle`,784,784,.32,.18,.05)],thunder:[U(`hiss`,2600,70,.7,.46),U(`sine`,95,30,.65,.46)],blast:[U(`hiss`,950,160,.22,.28),U(`square`,150,60,.16,.13)],scratch:[U(`hiss`,3300,4300,.07,.13),U(`hiss`,4300,2900,.07,.13,.08)],wake:Cs(`square`,[330,494],.07,.13),door:[U(`hiss`,640,330,.12,.12),U(`square`,120,94,.05,.08,.06)],coin:Cs(`square`,[988,1319],.06,.1),pickup:Cs(`triangle`,[523,784],.07,.22),treasure:Cs(`triangle`,[392,523,659,784,1047,1319],.09,.26),buy:[...Cs(`square`,[784,988,1319],.06,.1),U(`hiss`,5600,5e3,.07,.1,.18)],heal:Cs(`sine`,[392,494,587],.08,.24),no:[U(`square`,150,130,.09,.1)],climb:Cs(`triangle`,[262,330,392,523],.09,.24),crash:Cs(`sawtooth`,[440,370,311,220,110],.13,.15),lost:Cs(`triangle`,[392,370,349,262],.22,.28),won:Cs(`square`,[523,523,523,698,880,784,880,1047],.13,.13),panel:[U(`hiss`,2600,900,.07,.15)],shutter:[U(`hiss`,5200,6400,.05,.24),U(`hiss`,3200,2e3,.05,.22,.07),U(`sine`,1700,5200,.7,.04,.16)],whirr:[U(`sawtooth`,70,96,.9,.08),U(`hiss`,700,1300,1,.13)],reveal:[...[110,164.8,220,261.6].map(e=>U(`sawtooth`,e*1.03,e,.9,.09)),U(`sine`,82,40,.7,.4),U(`hiss`,1800,200,.4,.16)]};function Ts(e){switch(e.type){case`step`:return e.who===0?`step`:null;case`hurt`:return e.who===0?e.amount===0?`soaked`:`ouch`:`hit`;case`die`:return`beaten`;case`cast`:return e.spell;case`thunder`:return`thunder`;case`blast`:return e.kind===`fireball`||e.kind===`frost`?null:`blast`;case`mark`:case`struck`:return`scratch`;case`notice`:case`wake`:return`wake`;case`door`:return`door`;case`earned`:case`allowance`:case`sold`:return`coin`;case`pickup`:return e.what===`hat`||e.what===`cape`?`treasure`:`pickup`;case`post`:return`pickup`;case`bought`:case`invested`:return`buy`;case`heal`:case`mana`:case`bookmark`:return`heal`;case`refused`:return e.why===`blocked`?null:`no`;case`climb`:return`climb`;case`crash`:return`crash`;case`lost`:return`lost`;case`won`:return`won`;default:return null}}var Es=[0,3,5,7,10],ec=[110,98,116.54,87.31,103.83,92.5],tc=.42,nc=class{ctx=null;out=null;hiss=null;isOn;isPlaying=!1;floor=1;beat=0;next=0;timer=0;constructor(e){this.isOn=e;let t=()=>{(this.isOn||this.isPlaying)&&this.open()?.resume()};for(let e of[`pointerup`,`keydown`])window.addEventListener(e,t);document.addEventListener(`visibilitychange`,()=>{document.hidden?this.ctx?.suspend():t()})}set on(e){this.isOn=e}play(e){this.isOn&&(e=>[...new Set(e.map(Ts).filter(e=>e!==null))])(e).slice(0,5).forEach((e,t)=>this.cue(e,t*.07))}make(e){this.isOn&&this.cue(e,0)}music(e){this.isPlaying=e,clearInterval(this.timer),e&&(this.next=0,this.timer=window.setInterval(()=>this.compose(),200))}set where(e){this.floor=e}open(){if(this.ctx)return this.ctx;try{this.ctx=new AudioContext}catch{return null}let e=this.ctx.createDynamicsCompressor();this.out=this.ctx.createGain(),this.out.gain.value=.5,this.out.connect(e).connect(this.ctx.destination),this.hiss=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate);let t=this.hiss.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return this.ctx}cue(e,t){let n=this.open();if(n?.state!==`running`)return;let r=.96+Math.random()*.08;for(let i of ws[e])this.note({...i,from:i.from*r,to:i.to*r},n.currentTime+t+(i.at??0))}note({wave:e,from:t,to:n,long:r,loud:i},a){let o=this.ctx,s=o.createGain(),c;if(s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(i,a+Math.min(.008,r/4)),s.gain.exponentialRampToValueAtTime(8e-4,a+r),s.connect(this.out),e===`hiss`){let e=o.createBufferSource();e.buffer=this.hiss,e.loop=!0;let i=o.createBiquadFilter();i.type=`bandpass`,i.frequency.setValueAtTime(t,a),i.frequency.exponentialRampToValueAtTime(n,a+r),e.connect(i).connect(s),c=e}else{let i=o.createOscillator();i.type=e,i.frequency.setValueAtTime(t,a),i.frequency.exponentialRampToValueAtTime(n,a+r),i.connect(s),c=i}c.start(a),c.stop(a+r+.02),c.onended=()=>s.disconnect()}compose(){let e=this.open();if(e?.state!==`running`)return;this.next<e.currentTime&&(this.next=e.currentTime+.1);let t=ec[(this.floor-1)%ec.length],n=(e,n)=>t*2**(n+Es[e%Es.length]/12);for(;this.next<e.currentTime+.7;){let e=Math.floor(this.beat/8),t=this.beat%8,r=n([0,0,3,2][e%4],-1);if((t===0||t===3||t===6)&&this.note(U(`triangle`,r,r,tc*2,.16),this.next),Math.random()<(t%2?.28:.5)){let e=n(Math.floor(Math.random()*Es.length),1);this.note(U(`sine`,e,e,tc*2.6,.07),this.next)}t===4&&this.note(U(`hiss`,5e3,4e3,.05,.03),this.next),this.next+=tc,this.beat++}}},rc={left:-31,top:-24,width:212,height:160},ic=(e,t,n=0)=>Math.sin((e+n)*Math.PI*2)*t;function ac(e,t,n,r=5,i=.45){let a=a=>{let o=a*Math.PI/r-Math.PI/2,s=a%2?n*i:n;return`${(e+Math.cos(o)*s).toFixed(2)} ${(t+Math.sin(o)*s).toFixed(2)}`};return`M${Array.from({length:r*2},(e,t)=>a(t)).join(` L`)} Z`}var W=`#17131f`,oc=`#fbf3df`;function sc(e,t,n=!1){let r=document.createElement(`canvas`);return r.width=Math.ceil(e),r.height=Math.ceil(t),{canvas:r,ctx:r.getContext(`2d`,{willReadFrequently:n})}}function cc(e,t,n){let r=(e,t)=>parseInt(e.slice(1+t*2,3+t*2),16);return`#`+[0,1,2].map(i=>Math.round(r(e,i)+(r(t,i)-r(e,i))*n)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}var G=(e,t=.42)=>cc(e,`#1c1440`,t),lc=(e,t=.45)=>cc(e,`#fff6d8`,t),uc=new Map,dc={line:`#6f83ab`,paper:`#fdfaf0`,shade:`#c5d1e4`,mark:`#dbe3ee`},fc=class{ctx;scale;glows=[];sketch=!1;constructor(e,t){this.ctx=e,this.scale=t,e.lineJoin=`round`,e.lineCap=`round`}shape(e,t,n={}){let{ctx:r}=this;this.sketch&&(t=dc.paper,n={...n,light:0,shadeColour:dc.shade});let{line:i=2,shade:a=5,light:o=1.6}=n,s=n.shadeColour??G(t),c=n.lightColour??lc(t),l=typeof e==`string`?new Path2D(e):e;r.save(),r.clip(l);let u=(e,t)=>{r.save(),r.translate(-e,-e),r.fillStyle=t,r.fill(l),r.restore()};if(a>0?(u(0,s),u(a*.62,t),r.fillStyle=this.dots(s,.3),r.fill(l),u(a*1.25,t)):u(0,t),o>0){let e=new Path2D;e.rect(-500,-500,1e3,1e3),e.addPath(l,new DOMMatrix([1,0,0,1,o,o])),r.fillStyle=c,r.fill(e,`evenodd`)}r.restore(),i>0&&this.line(l,i)}fill(e,t){this.ctx.fillStyle=this.sketch?t===`#17131f`?dc.line:dc.mark:t,this.ctx.fill(typeof e==`string`?new Path2D(e):e)}line(e,t=2,n=W){this.ctx.strokeStyle=this.sketch?n===`#17131f`?dc.line:dc.paper:n,this.ctx.lineWidth=t,this.ctx.stroke(typeof e==`string`?new Path2D(e):e)}text(e,t,n,r,i=W,a=0){let{ctx:o}=this;o.font=`800 condensed ${r}px "Martian Mono Variable", ui-monospace, monospace`,o.textAlign=`center`;let{actualBoundingBoxAscent:s,actualBoundingBoxDescent:c}=o.measureText(e);n+=(s-c)/2,a>0&&(o.strokeStyle=this.sketch?dc.line:W,o.lineWidth=a*2,o.strokeText(e,t,n)),o.fillStyle=this.sketch?a>0?dc.paper:dc.line:i,o.fillText(e,t,n)}inside(e,t){this.ctx.save(),this.ctx.clip(new Path2D(e)),t(),this.ctx.restore()}glow(e,t){let n=this.ctx.getTransform();this.glows.push(()=>{this.ctx.setTransform(n),this.fill(e,t)})}at(e,t,n,r,i=1,a=i){this.ctx.save(),this.ctx.translate(e,t),this.ctx.rotate(n*Math.PI/180),this.ctx.scale(i,a),r(),this.ctx.restore()}dots(e,t=.3){let n=Math.max(6,Math.round(this.scale*3.4)),r=this.ctx.createPattern(function(e,t,n){let r=`${e} ${t} ${n}`,i=uc.get(r);if(!i){let a=sc(t,t);a.ctx.fillStyle=e;for(let[e,r]of[[.25,.25],[.75,.75]])a.ctx.beginPath(),a.ctx.arc(e*t,r*t,n*t,0,Math.PI*2),a.ctx.fill();i=a.canvas,uc.set(r,i)}return i}(e,n,t),`repeat`);return r.setTransform(new DOMMatrix().scale(1/this.scale)),r}circle(e,t,n){return this.oval(e,t,n,n)}oval(e,t,n,r,i=0){let a=new Path2D;return a.ellipse(e,t,n,r,i*Math.PI/180,0,Math.PI*2),a}};function pc(e,t,n){let{canvas:r,ctx:i}=sc(e.width,e.height),a=Math.max(12,Math.ceil(t*3));for(let n=0;n<a;n++){let r=n/a*Math.PI*2;i.drawImage(e,Math.cos(r)*t,Math.sin(r)*t)}return i.globalCompositeOperation=`source-in`,i.fillStyle=n,i.fillRect(0,0,r.width,r.height),r}function mc(e,t,n,r,i,a,o,{ink:s=1.5,paper:c=2.2}={}){let{canvas:l,ctx:u}=sc(r*a,i*a);u.scale(a,a);let d=new fc(u,a);o(d),c>0&&e.drawImage(pc(l,(s+c)*a,oc),t,n),s>0&&e.drawImage(pc(l,s*a,d.sketch?dc.line:W),t,n);for(let e of d.glows)e();e.drawImage(l,t,n)}var hc=4.5,gc={A:[`.xxx.`,`xx.xx`,`xx.xx`,`xxxxx`,`xx.xx`,`xx.xx`,`xx.xx`],B:[`xxxx.`,`xx.xx`,`xx.xx`,`xxxx.`,`xx.xx`,`xx.xx`,`xxxx.`],C:[`.xxxx`,`xx...`,`xx...`,`xx...`,`xx...`,`xx...`,`.xxxx`],E:[`xxxxx`,`xx...`,`xx...`,`xxxx.`,`xx...`,`xx...`,`xxxxx`],F:[`xxxxx`,`xx...`,`xx...`,`xxxx.`,`xx...`,`xx...`,`xx...`],G:[`.xxxx`,`xx...`,`xx...`,`xx.xx`,`xx.xx`,`xx.xx`,`.xxxx`],H:[`xx.xx`,`xx.xx`,`xx.xx`,`xxxxx`,`xx.xx`,`xx.xx`,`xx.xx`],I:[`xx`,`xx`,`xx`,`xx`,`xx`,`xx`,`xx`],K:[`xx.xx`,`xx.xx`,`xxxx.`,`xxx..`,`xxxx.`,`xx.xx`,`xx.xx`],L:[`xx...`,`xx...`,`xx...`,`xx...`,`xx...`,`xx...`,`xxxxx`],M:[`xx...xx`,`xxx.xxx`,`xxxxxxx`,`xx.x.xx`,`xx...xx`,`xx...xx`,`xx...xx`],N:[`xx..xx`,`xxx.xx`,`xxxxxx`,`xx.xxx`,`xx..xx`,`xx..xx`,`xx..xx`],O:[`.xxx.`,`xx.xx`,`xx.xx`,`xx.xx`,`xx.xx`,`xx.xx`,`.xxx.`],P:[`xxxx.`,`xx.xx`,`xx.xx`,`xxxx.`,`xx...`,`xx...`,`xx...`],R:[`xxxx.`,`xx.xx`,`xx.xx`,`xxxx.`,`xxx..`,`xxxx.`,`xx.xx`],S:[`.xxxx`,`xx...`,`xx...`,`.xxx.`,`...xx`,`...xx`,`xxxx.`],T:[`xxxxxx`,`..xx..`,`..xx..`,`..xx..`,`..xx..`,`..xx..`,`..xx..`],W:[`xx...xx`,`xx...xx`,`xx...xx`,`xx.x.xx`,`xxxxxxx`,`xxx.xxx`,`xx...xx`],Z:[`xxxxx`,`...xx`,`..xxx`,`.xxx.`,`xxx..`,`xx...`,`xxxxx`],"!":[`xx`,`xx`,`xx`,`xx`,`xx`,`..`,`xx`]},_c=e=>[...e].reduce((e,t)=>e+(gc[t]?.[0].length??3)+1,-1),vc=class{width;height;ctx;constructor(e,t){this.width=e,this.height=t,this.ctx=sc(e,t,!0).ctx}get canvas(){return this.ctx.canvas}box(e,t,n,r,i){this.ctx.fillStyle=i,this.ctx.fillRect(e,t,n,r)}put(e,t,n,r){n.forEach((n,i)=>[...n].forEach((n,a)=>{if(n===`.`||n===` `)return;let o=r[n]??G(r[n.toLowerCase()],.38);this.box(e+a,t+i,1,1,o)}))}stick(e,t,n,r,i,a=1){let o=Math.max(Math.abs(n-e),Math.abs(r-t),1);for(let s=0;s<=o;s++)this.box(Math.round(e+(n-e)*s/o),Math.round(t+(r-t)*s/o),a,a,i)}where(e,t){for(let n=0;n<this.height;n++)for(let r=0;r<this.width;r++)e(r+.5,n+.5)&&this.box(r,n,1,1,t)}oval(e,t,n,r,i){this.where((i,a)=>((i-e)/n)**2+((a-t)/r)**2<=1,i)}blast(e,t,n,r,i,a,o){this.where((o,s)=>{let c=(o-e)/n,l=(s-t)/r,u=(Math.atan2(l,c)/Math.PI*i%2+2)%2;return Math.hypot(c,l)<=a+(1-a)*Math.abs(u-1)},o)}word(e,t,n,r,i=0){[...e].forEach((e,a)=>{let o=gc[e]??[];this.put(t,n+a%2*i,o,{x:r}),t+=(o[0]?.length??3)+1})}rim(e=`rgba(22, 18, 34, 0.62)`){let{width:t,height:n,ctx:r}=this,{data:i}=r.getImageData(0,0,t,n),a=(e,r)=>e>=0&&r>=0&&e<t&&r<n&&i[(r*t+e)*4+3]>200;for(let r=0;r<n;r++)for(let n=0;n<t;n++)!a(n,r)&&(a(n-1,r)||a(n+1,r)||a(n,r-1)||a(n,r+1))&&this.box(n,r,1,1,e)}stamp(e,t,n,r=hc){e.ctx.imageSmoothingEnabled=!1,e.ctx.drawImage(this.canvas,t,n,this.width*r,this.height*r)}};function yc(e){let{width:t,height:n}=e,r=new Uint32Array(e.ctx.getImageData(0,0,t,n).data.buffer),i=new vc(t*2,n*2),a=i.ctx.createImageData(i.width,i.height),o=new Uint32Array(a.data.buffer),s=(e,i)=>e<0||i<0||e>=t||i>=n?0:r[i*t+e];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let[t,r,a,c,l]=[s(n,e),s(n,e-1),s(n+1,e),s(n-1,e),s(n,e+1)],u=(e*i.width+n)*2;o[u]=c===r&&c!==l&&r!==a?r:t,o[u+1]=r===a&&r!==c&&a!==l?a:t,o[u+i.width]=l===c&&l!==a&&c!==r?c:t,o[u+i.width+1]=a===l&&a!==r&&l!==c?l:t}return i.ctx.putImageData(a,0,0),i}var bc={width:36,height:28,middle:15},xc=e=>(t,n)=>{let r=new vc(bc.width,bc.height);e(r,n),r.stamp(t,64-bc.middle*hc,126-bc.height*hc)},K=(e,t,n=!0)=>r=>{let i=new vc(Math.max(...e.map(e=>e.length))+2,e.length+2);i.put(1,1,e,t),n&&i.rim(),i.stamp(r,36-i.width*hc/2,70-i.height*hc)},Sc=(e,t,n,r=!0)=>i=>{let a=new vc(e+2,t+2);n(a),r&&a.rim(),a.stamp(i,36-a.width*hc/2,70-a.height*hc)},Cc=(e,t)=>(n,r)=>{let i=new vc(bc.width,bc.height),a=64-bc.middle*hc,o=126-bc.height*hc,{ctx:s}=i;s.save(),s.scale(1/hc,1/hc),s.translate(-a,-o),e(new fc(s,1/hc),r),s.restore();let c=s.getImageData(0,0,i.width,i.height),{data:l}=c;for(let e=0;e<l.length;e+=4)l.set(t((l[e]*.3+l[e+1]*.59+l[e+2]*.11)/255),e);s.putImageData(c,0,0),i.stamp(n,a,o)},wc=(e,t,n,r,i=0)=>i?`M${e+i} ${t} H${e+n-i} Q${e+n} ${t} ${e+n} ${t+i} V${t+r-i} Q${e+n} ${t+r} ${e+n-i} ${t+r} H${e+i} Q${e} ${t+r} ${e} ${t+r-i} V${t+i} Q${e} ${t} ${e+i} ${t} Z`:`M${e} ${t} H${e+n} V${t+r} H${e} Z`;function Tc(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function Ec(e,t,n){let r=new vc(16,16);return e(r,Tc(t*31+n),n),r.canvas}var el=(e,t)=>e[Math.floor(t()*e.length)],tl=e=>Math.floor(e()*16),nl=(e,t,n=.16)=>{e.box(0,0,16,16,t),e.box(0,15,16,1,G(t,n)),e.box(15,0,1,16,G(t,n))},rl=(e,t)=>(n,r,i)=>{let a=i<2?e:t;nl(n,a),n.box(0,0,15,1,lc(a,.22));for(let e=0;e<4;e++)n.box(tl(r)%13,2+tl(r)%12,2,1,G(a,.07))},il=(e=[],t=``)=>(n,r)=>(i,a,o)=>{let s=o<2?n:r;i.box(0,0,16,16,s);for(let e=0;e<26;e++){let[t,n]=o<2?[1,2]:[2,1];i.box(tl(a),tl(a),t,n,e%3?G(s,.1):lc(s,.1))}e.length>0&&o%2==0&&i.put(8-Math.ceil(e[0].length/2),8-Math.ceil(e.length/2),e,{x:t})},al=[`...x...`,`..x.x..`,`.x...x.`,`x..x..x`,`.x...x.`,`..x.x..`,`...x...`],ol=[`x...x...x`,`xx.xxx.xx`,`xxxxxxxxx`,`.xxxxxxx.`,`.........`,`.xxxxxxx.`],sl=(e,t=``)=>(n,r)=>(i,a,o)=>{let s=cc(n,r,a());nl(i,s,.1);for(let e=0;e<9;e++)i.box(tl(a)%15,tl(a)%15,1,1,e%2?G(s,.12):lc(s,.18));if(t&&o===3)i.box(0,6,16,4,t),i.where((e,t)=>t>6&&t<10&&(e+t)%8<4,cc(W,s,.25));else if(e.length>0&&a()<.55){let t=cc(el(e,a),s,.2),n=4+Math.floor(a()*8),r=4+Math.floor(a()*8);i.oval(n,r,1.6+a()*1.6,1.4+a(),t);for(let e=0;e<3;e++)i.box(n+Math.floor(a()*9-4),r+Math.floor(a()*7-3),1,1,t)}},cl=5,ll=(e,t,n)=>{e.box(0,cl,16,1,G(t,.22)),e.box(0,14,16,1,n),e.box(0,15,16,1,G(n,.4))},ul=(e,t)=>(n,r)=>{for(let t of[0,5,11]){let i=cc(e,lc(e,.2),r());n.box(t,0,6,16,i),n.box(t,0,1,16,G(e,.3)),n.box(t+2+Math.floor(r()*2),7+Math.floor(r()*3),1,4,G(i,.14))}ll(n,e,t)},dl=e=>(t,n)=>r=>{r.box(0,0,16,11,t),r.box(0,11,16,4,e),r.box(0,10,16,1,G(e,.25)),ll(r,t,n)},fl=(e,t)=>n=>{n.box(0,0,16,16,e),n.where((e,t)=>Math.floor(e)%3==1&&Math.floor(t)%3==1,G(e,.12)),n.box(0,0,1,16,`#c3cfd8`),n.box(15,0,1,16,`#8e9caa`),ll(n,e,t)},pl=(e,t)=>n=>{n.box(0,0,16,16,e),n.where((e,t)=>t>cl&&t<11&&((e+t)%16<3||(e+t)%16==5),lc(e,.5)),n.box(0,11,16,1,t),n.box(0,12,16,2,G(e,.35)),n.box(0,0,1,16,t),ll(n,e,t)},ml=e=>(t,n)=>(r,i)=>{for(let n=0;n<4;n++)for(let a=-1;a<2;a++){let o=n===1?e:t,s=cc(o,lc(o,.2),i()),c=a*8+n%2*4;r.box(c,3+n*3,8,3,s),r.box(c,5+n*3,8,1,G(o,.2)),r.box(c+7,3+n*3,1,3,G(o,.2)),r.box(c+8,3+n*3,8,3,s),r.box(c+8,5+n*3,8,1,G(o,.2)),r.box(c+15,3+n*3,1,3,G(o,.2))}ll(r,t,n)},hl={w:`#f3ecdc`,k:`#22202e`,r:`#d8453a`,y:`#f2c14a`,b:`#4a86c5`,g:`#4a9a72`,p:`#8a5fc0`,o:`#e08a45`,n:`#8a5a35`,c:`#79c3d8`,m:`#d86a9f`,a:`#c9945a`,t:`#93a3b5`,d:`#20305c`},gl=e=>t=>t.put(8-Math.ceil(e[0].length/2),6,e,hl),_l=gl([`wwwwwwwwwwwwww`,`wddddddwdddddw`,`wdKKdddwddKKdw`,`wdyKdKKwKdKyKw`,`wdKKdKywKdKKKw`,`wdKyKKKwyKyKKw`,`wwwwwwwwwwwwww`,`WWWWWWWWWWWWWW`]),vl=gl([`.kkkkk.`,`kwwkwwk`,`kwwkwwk`,`kwwkkwk`,`kwwwwwk`,`.kkkkk.`]),yl=gl([`nnnnnnnnnnnn`,`nawwaayyaaan`,`nawwarayyacn`,`naaaamaaaacn`,`nayyammawwan`,`nayyaaaawwan`,`nnnnnnnnnnnn`]),bl=gl([`tttttttttttt`,`twwwwwwwwwwt`,`twbbwwwrwwwt`,`twwbwwrrrwwt`,`twbbbwwrwggt`,`twwwwwwwwwwt`,`tttttttttttt`,`...rr.bb....`]),xl=e=>t=>{t.box(3,6,10,8,hl.k),t.box(4,7,8,4,e),t.put(4,8,[`..x.....`,`.xxx.x..`,`xxxxxxxx`],{x:G(e,.5)}),t.box(10,7,1,1,`#fff3b8`),t.box(5,12,6,1,oc)},Sl=(e,t)=>{e.box(4,6,8,8,hl.y),e.box(5,7,6,6,el([hl.r,hl.b,hl.p,hl.g],t)),e.put(6,8,[`.w..`,`ww..`,`.w..`,`www.`],hl)},Cl=(e,t)=>{e.box(1,6,14,1,hl.t);for(let n of[1,6,11])e.box(n,7,4,6,hl.w),e.box(n+1,8,2,2,el([hl.c,hl.y,hl.m,hl.p],t)),e.box(n+1,11,2,1,el([hl.r,hl.b,hl.g],t))},wl=(e,t)=>{e.box(1,6,14,8,hl.a);for(let n of[7,10])for(let r of[2,5,8,11])e.box(r,n,2,2,G(hl.a,.6)),t()<.7&&e.box(r,n+1,2,1,hl.w)},Tl=gl([`...kkk.`,`...rk.k`,`..rrr.k`,`..rrR.k`,`..wwR..`,`..rrR..`,`..rrR..`]),El=e=>{e.box(0,7,16,2,hl.t),e.box(0,8,16,1,G(hl.t,.3)),e.box(11,7,2,7,hl.y),e.box(12,7,1,7,G(hl.y,.3)),e.put(3,6,[`kkkk`,`kwrk`,`krwk`,`kkkk`],hl)},eu=gl([`wwwwwwwwwwww`,`wkwwwwwrwwww`,`wkwrwwrwrwww`,`wkrwrrwwwrww`,`wkwwwwwwwrww`,`wkwwwwwwwwrw`,`wkkkkkkkkkkw`]),tu=gl([`wwwwwwwwwwwww`,`wcwmwywrwgwpw`,`wwwwwwwwwwwww`,`wCwMwYwRwGwPw`,`wwwwwwwwwwwww`,`wbwowawtwnwkw`,`wwwwwwwwwwwww`]),nu=gl([`..k..k....`,`....kkk.k.`,`.k.kkkkk..`,`..kkkkkkk.`,`...kkkkk..`,`.k..k.k..k`,`....k.....`,`......k...`]),ru=gl([`nnnnnnnnnnnnnn`,`...r.....b....`,`..rrr...bbb...`,`..rRr...bBb...`,`.rrRrr.bbBbb..`,`.rRrRr.bBbBb..`,`.rRrRr.bBbBb..`]),iu=gl([`kkkkkkkkkk`,`krrrrrrrrk`,`kkkkkkkkkk`,`kwkwwwwwkk`,`kkkkkkkkkk`,`kykyyyykkk`,`kkkkkkkkkk`,`kwkwwwwwwk`]),au=e=>({top:lc(e,.15),face:t=>{t.box(0,0,16,16,e),t.box(0,0,3,16,lc(e,.22)),t.box(13,0,3,16,G(e,.18)),t.box(0,13,16,3,G(e,.32))}}),ou=[hl.r,hl.b,hl.g,hl.y,hl.p,hl.o,hl.w],su=(e,t)=>({top:lc(e,.1),face:(n,r)=>{n.box(0,0,16,16,G(e,.7));for(let i of[1,6,11]){if(t)for(let e of[1,8]){if(r()<.12)continue;let t=cc(`#b98a55`,`#d0aa74`,r());n.box(e,i+1,6,3,t),n.box(e+2,i+2,2,1,oc)}else for(let e=1;e<15;e++)r()>.1&&n.box(e,i+ +(r()<.3),1,4,el(ou,r));n.box(0,i+4,16,1,e)}n.box(0,0,1,16,e),n.box(15,0,1,16,G(e,.2))}}),cu=e=>({top:lc(e,.15),face:t=>{t.box(0,0,16,16,G(e,.35));for(let n of[1,6,11])t.box(1,n,14,4,e),t.box(1,n,14,1,lc(e,.25)),t.box(6,n+2,4,1,`#e8edf0`)}}),lu={top:hl.r,face:(e,t)=>{for(let n=0;n<16;n++){let r=t()<.3?el(ou,t):n%2?oc:G(oc,.15);e.box(0,n,16,1,G(r,.3)),e.box(Math.floor(t()*2),n,14,1,r)}e.box(4,0,1,16,hl.b),e.box(11,0,1,16,hl.b)}},uu=[{floor:((e,t)=>(n,r)=>{nl(n,e,.12);let i=[t,cc(e,`#e2806b`,.6),cc(e,`#3f8f8a`,.6),lc(e,.6),G(e,.2)];for(let e=0;e<13;e++)n.box(Math.floor(r()*14),Math.floor(r()*14),r()<.35?2:1,1,el(i,r))})(`#bdb7ab`,`#7c8ba3`),wall:ul(`#a06c3e`,`#d0a04a`),cap:`#6e4a35`,hung:[_l,iu],pillar:au(`#4a8f8a`),furniture:[`reception`,`plant`,`sofa`,`plant`]},{floor:rl(`#d9d0b4`,`#93bda9`),wall:dl(`#c9704a`)(`#e6c274`,`#e8dfc6`),cap:`#8d5a45`,hung:[vl,yl],pillar:au(`#cfc7b4`),furniture:[`table`,`vending`,`cooler`,`table`]},{floor:il()(`#7f7194`,`#776a8c`),wall:fl(`#bf8557`,`#5d4a78`),cap:`#4c3f63`,hung:[Sl,Cl],pillar:su(`#8a9bab`,!1),furniture:[`stacks`,`trolley`,`stacks`]},{floor:sl([])(`#a19c90`,`#98938a`),wall:ml(`#c99a44`)(`#7f95a8`,`#5d6f82`),cap:`#4a5a6d`,hung:[El,Tl],pillar:su(`#5f7aa0`,!0),furniture:[`boxes`,`trolley`,`mailbags`,`boxes`]},{floor:((e,t)=>(n,r)=>{for(let i=0;i<16;i+=4){let a=cc(e,t,r());n.box(0,i,16,4,a),n.box(0,i+3,16,1,G(a,.2)),n.box(tl(r),i,1,3,G(a,.2)),n.box(tl(r)%12,i+1,3,1,G(a,.08))}})(`#c9a777`,`#bf9c6b`),wall:pl(`#8fbdd4`,`#e2e6e4`),cap:`#5f7f98`,hung:[Cl,bl],pillar:au(`#5f8abf`),furniture:[`board`,`bin`,`board`]},{floor:rl(`#666c8a`,`#5b607e`),wall:dl(`#b9b09c`)(`#dcd4c3`,`#3b3f63`),cap:`#363a58`,hung:[nu,Cl],pillar:cu(`#5a5f86`),furniture:[`lightbox`,`bin`,`lightbox`]},{floor:il()(`#71905f`,`#698758`),wall:fl(`#c79d4a`,`#5a4632`),cap:`#56482f`,hung:[vl,xl(`#7fb7d8`)],pillar:su(`#8a5a35`,!1),furniture:[`typewriter`,`bin`,`typewriter`,`plant`]},{floor:rl(`#e3c3cf`,`#d5a3b7`),wall:dl(`#5f3d8c`)(`#8a60b8`,`#e0b944`),cap:`#573a7e`,hung:[Sl,xl(`#e8a54a`)],pillar:au(`#e0b944`),furniture:[`toy`]},{floor:sl([`#2f9fc0`,`#cf4a90`,`#e0bb30`,`#3a3648`])(`#c9c3b7`,`#beb8ac`),wall:dl(`#35829a`)(`#62aabf`,`#d6b22c`),cap:`#2f6276`,hung:[tu,Cl],pillar:cu(`#c4588c`),furniture:[`paints`,`board`,`paints`]},{floor:sl([],`#e0b944`)(`#99948a`,`#8f8a80`),wall:ml(`#c4483c`)(`#c08f5a`,`#6b4a35`),cap:`#6b4a35`,hung:[wl,Tl],pillar:{top:`#cda873`,face:(e,t)=>{for(let n of[-3,3,9]){let r=cc(`#b98a55`,`#cda873`,t());e.box(0,n,16,7,r),e.box(7,n,2,6,lc(r,.35)),e.box(0,n+6,16,1,G(r,.35)),t()<.7&&e.box(11,n+2,3,2,oc)}}},furniture:[`boxes`,`mailbags`,`trolley`]},{floor:il(al,`#6480b8`)(`#4b689f`,`#456196`),wall:pl(`#a3c9c5`,`#e2e6e4`),cap:`#5c7f86`,hung:[eu,bl],pillar:cu(`#b5af9e`),furniture:[`desk`,`copier`,`flipchart`,`cooler`]},{floor:il(ol,`#c99a44`)(`#963740`,`#8b313a`),wall:ul(`#643a33`,`#d0a04a`),cap:`#3f2530`,hung:[Sl,ru],pillar:lu,furniture:[`boss`,`safe`,`shredder`,`plant`]}],du=new Map,fu={door:()=>Ec(e=>{let t=`#b87f4c`;e.box(0,0,16,16,t),e.box(0,0,1,16,G(t,.35)),e.box(15,0,1,16,G(t,.35)),e.box(3,5,10,5,`#a9cdd8`),e.where((e,t)=>e>3&&e<13&&t>5&&t<10&&(e+t)%9<3,`#dcecf0`),e.box(3,13,10,2,`#9aa9b5`),e.box(12,11,2,1,`#ffd23f`)},2,0),doorTop:()=>pu(`#d09a66`),step:()=>pu(`#e6bf5a`),stepFace:()=>pu(`#a8713a`)},pu=e=>Ec((t,n)=>{t.box(0,0,16,16,e);for(let r=0;r<6;r++)t.box(tl(n),tl(n),2,1,r%2?G(e,.07):lc(e,.07))},6,0),mu=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],hu=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),gu=class{pen;left;top;right;bottom;constructor(e,{left:t,top:n,right:r,bottom:i}){this.pen=new fc(e,1),this.left=t,this.top=n,this.right=r,this.bottom=i}box(e,t,n,r,i){this.pen.ctx.fillStyle=i,this.pen.ctx.fillRect(e,t,n,r)}band(e,t,n){this.box(this.left,e,this.right-this.left,t-e,n)}fill(e){this.band(this.top,this.bottom,e)}every(e,t,n=0){for(let r=Math.floor((this.left-n)/e);n+r*e<this.right;r++)t(n+r*e,r)}where(e,t,{left:n,top:r,right:i,bottom:a}=this){let[o,s]=[Math.max(this.left,Math.floor(n)),Math.min(this.right,Math.ceil(i))];for(let n=Math.max(this.top,Math.floor(r));n<Math.min(this.bottom,Math.ceil(a));n++)for(let r=o,i=o;r<=s;r++)r<s&&e(r+.5,n+.5)||(r>i&&this.box(i,n,r-i,1,t),i=r+1)}shape(e,t){let n=e.map(([e])=>e),r=e.map(([,e])=>e);this.where((t,n)=>{let r=!1;return e.forEach(([i,a],o)=>{let[s,c]=e[(o+1)%e.length];a>n!=c>n&&t<i+(n-a)*(s-i)/(c-a)&&(r=!r)}),r},t,{left:Math.min(...n),top:Math.min(...r),right:Math.max(...n),bottom:Math.max(...r)})}oval(e,t,n,r,i){this.where((i,a)=>((i-e)/n)**2+((a-t)/r)**2<=1,i,{left:e-n,top:t-r,right:e+n,bottom:t+r})}line(e,t,n,r,i,a=1){let o=Math.max(Math.abs(n-e),Math.abs(r-t),1);for(let s=0;s<=o;s++)this.box(Math.round(e+(n-e)*s/o),Math.round(t+(r-t)*s/o),a,a,i)}tint(e,t,n,r=0,i=1){let a={left:this.left,right:this.right,top:Math.min(t,n),bottom:Math.max(t,n)};this.screen(e,(e,a)=>r+(i-r)*(a-t)/(n-t),a)}fade(e,t,n){let r=(n-t)/(e.length-1);this.band(this.top,t,e[0]),this.band(n,this.bottom,e[e.length-1]),e.slice(1).forEach((n,i)=>{this.band(t+i*r,t+(i+1)*r,e[i]),this.tint(n,t+i*r,t+(i+1)*r)})}glow(e,t,n,r,i,a=1){this.screen(i,(i,o)=>a*(1-Math.hypot((i-e)/n,(o-t)/r)),{left:e-n,top:t-r,right:e+n,bottom:t+r})}screen(e,t,n=this){this.where((e,n)=>mu[(Math.floor(n)&3)*4+(Math.floor(e)&3)]<t(e,n)*16,e,n)}rays(e,t,n,r,i=this){this.where((n,i)=>!(Math.floor((Math.atan2(i-t,n-e)/Math.PI+1)*r)&1),n,i)}stars(e,t){let n=Tc(e);for(let e=this.top;e<t-2;e+=11)for(let r=this.left;r<this.right;r+=11){let[i,a,o]=[Math.floor(n()*10),Math.floor(n()*10),n()];o<.85&&e+a<t&&this.box(r+i,e+a,1,1,o<.55?`#7f9bd8`:`#e8efff`)}}typed(e,t,n,r,i=``){let a=new vc(Math.max(...n.map(e=>e.length))+2,n.length+2);a.put(1,1,n,r),i&&a.rim(i),a.stamp(this.pen,e-1,t-1,1)}word(e,t,n,r){let i=new vc(_c(e),7);i.word(e,0,0,r),i.stamp(this.pen,t,n,1)}figure(e,t,n,{times:r,pose:i,flip:a=!1,retouch:o}){let s=new vc(bc.width,bc.height);s.ctx.save(),s.ctx.scale(1/hc,1/hc),s.ctx.translate(bc.middle*hc-64,bc.height*hc-126),e(new fc(s.ctx,1/hc),{mood:`idle`,t:0,...i}),s.ctx.restore();for(let e=1;e<r;e*=2)s=yc(s);let c=new vc(s.width+2,s.height+2);c.ctx.drawImage(s.canvas,1,1),o?.({box:(e,t,n,i,a)=>c.box(1+Math.round(e*r),1+Math.round(t*r),n,i,a),swap:(e,t,n,i)=>{let a=1+Math.round(n*r),o=c.ctx.getImageData(0,a,c.width,Math.round((i-n)*r)),{data:s}=o,l=e.map(hu),u=hu(t);for(let e=0;e<s.length;e+=4)s[e+3]>200&&l.some(t=>t.every((t,n)=>Math.abs(t-s[e+n])<3))&&s.set(u,e);c.ctx.putImageData(o,0,a)}}),c.rim(W);let l=bc.middle*r+1,u=n-bc.height*r-1;a?this.pen.at(t+l,u,0,()=>c.stamp(this.pen,0,0,1),-1,1):c.stamp(this.pen,t-l,u,1)}still(e,t,n){let r=new vc(24,24);r.ctx.save(),r.ctx.scale(1/hc,1/hc),r.ctx.translate(12*hc-36,24*hc-70),e(new fc(r.ctx,1/hc),0),r.ctx.restore(),r.stamp(this.pen,t-12,n-24+1,1)}within(e,t,n,r,i){let{ctx:a}=this.pen;a.save(),a.beginPath(),a.rect(e,t,n,r),a.clip(),i(),a.restore()}},_u={girl:[`ponytail`,`bunches`,`bob`,`long`,`curls`,`plaits`,`puffs`],boy:[`crop`,`curtains`,`spikes`,`mop`,`curls`,`flat-top`,`bowl`]},vu=[`#f6cfae`,`#efb98f`,`#dca077`,`#c4855a`,`#9c6140`,`#7a4a30`,`#5c3826`],yu=[`#2a1d1a`,`#2a1d1a`,`#4a2c1c`,`#6b3f22`,`#9a5a2c`,`#d9a441`,`#c9582c`],bu=[`#3f7fd9`,`#e0508a`,`#4fae6a`];function xu(e){let t=Tc(e),n=e=>e[Math.floor(t()*e.length)],r=t()<.5;return{girl:r,skin:n(vu),hair:n(_u[r?`girl`:`boy`]),hairColour:t()<.08?n(bu):n(yu),eyes:n([`#3a2418`,`#3a2418`,`#2f5f8a`,`#3f6b3a`]),glasses:t()<.3,freckles:t()<.3,plaster:t()<.2,dress:Math.floor(t()*4)}}var Su=`#1b1626`,Cu=[`.ssssss.`,`Ssssssss`,`Ssssssss`,`Ssssssss`,`SsskssKs`,`Ssssssss`,`.Ssssss.`],wu={crop:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.HHhHhhhh.`,`.HH.....h.`,`.H........`],curtains:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhhh`,`.HhhH.hhhh`,`.HhH...hhh`,`.HH.....hh`,`.HH......h`],spikes:[`.h.hh.hh.h`,`.hhhhhhhhh`,`.Hhhhhhhh.`,`.HHhHhhHh.`,`.HH.....h.`,`.H........`],mop:[`.hhhhhhhh.`,`hhhhhhhhhh`,`Hhhhhhhhhh`,`HHhhhhhhhh`,`HHHhHhHhHh`,`HH........`,`HH........`],curls:[`.hh.hh.hh.`,`hhhhhhhhhh`,`HhhHhhHhhh`,`HHhhhhhhhh`,`HHhH.H.Hhh`,`HHh.....hh`,`.HH.......`],"flat-top":[`.hhhhhhhh.`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.Hhhhhhhh.`,`.HH.....h.`,`.H........`],bowl:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.Hhhhhhhh.`,`.HHHHHHHH.`,`.HH.......`,`.HH.......`],ponytail:[`..hhhhhh..`,`.hhhhhhhh.`,`hHhhhhhhh.`,`hHHhhHhhh.`,`hHH.....h.`,`HH........`,`HH........`,`H.........`],bunches:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`rHhhhHhhhr`,`hHH.....hh`,`hH......hh`,`hH.......h`,`H.........`],bob:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.Hhhhhhhh.`,`.HhH...hh.`,`.HhH....h.`,`.HhH....h.`,`.HhH......`],long:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.HhhhHhhhh`,`.HhH....hh`,`.HhH....hh`,`.HhH.....h`,`.HhH.....h`,`.HhH.....h`,`.HHH......`,`..HH......`],plaits:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.HhhH.Hhh.`,`.HH.....h.`,`.HH.....h.`,`.hH.....h.`,`.Hh.....H.`,`.hH.....h.`,`.rr.....r.`],puffs:[`hhh....hhh`,`hhhhhhhhhh`,`HhhhhhhhhH`,`.HhhHhhhh.`,`.HH.....h.`,`.H........`]},Tu=`#d8392b`,Eu=`#ffcf3a`,ed=`#f6efdc`,td=(e,t,n=9,r=1)=>(i,a,o,s)=>{s?(i.stick(a,o,a+n,o,e,r),i.box(a+n-1,o,2,r,t)):(i.stick(a,o+2,a+1,o+3-n,e,r),i.box(a+1,o+2-n,r,2,t))},nd={subscriber:{shirts:[`#ee7b2f`,`#3f8fd0`,`#58a95a`,`#b8569a`],legs:`#3d5488`,shoes:ed,front:[`.w......`,`..ww....`,`....wwbb`,`......bb`],hat:[`...rrrrr....`,`..rrrryrr...`,`..Rrrrrrr...`,`..RRrrrrrrrr`],hatInk:{r:Tu,y:Eu},swing:td(`#c79a5d`,ed,9,2)},loner:{shirts:[`#4b4766`,`#3c5163`,`#5a4152`,`#3f4a3f`],legs:`#2c2a3c`,shoes:Su,hat:[`...cccccc...`,`..cccccccc..`,`..Cccccccccc`,`..CcCCCCCccc`,`..CcC....cc.`,`..CC......c.`,`..CC........`,`..CC........`],swing(e,t,n,r){td(`#7f8aa0`,`#e8b13a`,8)(e,t,n,r),r?e.box(t+9,n-1,3,3,Tu):e.put(t-1,n-8,[`.pp.`,`.pp.`,`pppp`,`.PP.`],{p:`#5f4aa8`})}},artist:{shirts:[`#e9e2cf`,`#9fc4d8`,`#e6b9a0`,`#b9cf9a`],legs:`#3f4a6b`,shoes:`#c4503a`,front:[`........`,`.r...b..`,`...y....`,`.b...r..`],hat:[`.....e......`,`..eeeeeeee..`,`.Eeeeeeeeee.`,`.EEEeeee....`],hatInk:{e:`#c43d4b`},swing(e,t,n,r){r?(e.stick(t,n,t+9,n,`#ffcf3a`,2),e.box(t,n,2,2,`#ff8fb0`),e.box(t+8,n,2,2,`#e8b48c`),e.box(t+10,n,1,1,Su)):(e.box(t,n-6,2,9,`#ffcf3a`),e.box(t,n+1,2,2,`#ff8fb0`),e.box(t,n-8,2,2,`#e8b48c`),e.box(t,n-9,1,1,Su))}},jock:{shirts:[`#e8b32f`,`#d8493a`,`#3f7fd0`,`#47a36a`],legs:ed,shoes:Tu,front:[`........`,`..ww.w..`,`..w..w..`,`..ww.w..`],hat:[``,``,`..RrwrRwrr..`],hatInk:{r:Tu,w:ed},swing(e,t,n,r){td(`#8a5a35`,`#8a5a35`,7)(e,t,n,r),r?e.put(t+6,n-3,[`bbbb`,`bbbb`,`Bbbb`,`Bbbb`,`Bbbb`,`BBBB`],{b:`#4d8fe0`}):e.put(t-2,n-8,[`bbbbbb`,`Bbbbbb`,`Bbbbbb`,`BBBBBB`],{b:`#4d8fe0`})}},rich:{shirts:[`#2f3a63`,`#5a2f4a`,`#2f5a4e`,`#4a3a2c`],legs:`#d9d2bf`,shoes:`#2a2020`,front:[`..wwrw..`,`...wr...`,`........`,`...y....`],hat:[`...eeeee....`,`...rrrrr....`,`.eeeeeeeeee.`],hatInk:{e:`#efd694`,r:Tu},swing:td(`#3a2a22`,`#b4c2cf`,9)},clown:{shirts:[`#7d49b8`,`#2f9c94`,`#d8568a`,`#4d8fe0`],legs:`#6bb04e`,shoes:Tu,front:[`g......g`,`g......g`,`yggggggy`,`gggggggg`],hat:[`....ttbtt...`,`......b.....`,`...rryybb...`,`..Rrryybbb..`],hatInk:{r:Tu,y:Eu,b:`#3f7fd0`,t:`#7fe0d0`},swing(e,t,n,r){r?e.put(t,n-1,[`.yyyyyyyrr`,`yyyyyyyyko`,`..y..y....`],{y:`#f7dd6a`,r:Tu,k:Su,o:`#f08a2c`}):e.put(t-1,n-7,[`.rr..`,`yyko.`,`yy...`,`.y...`,`.yy..`,`yyyy.`,`yyy..`,`.y...`,`.o...`],{y:`#f7dd6a`,r:Tu,k:Su,o:`#f08a2c`})}},knowitall:{shirts:[ed,`#dbe7ef`,`#f2e2b8`,`#e6dcef`],legs:`#4a4f6e`,shoes:`#2a2433`,front:[`...rr...`,`....r...`,`....r...`,`........`],hat:[`.pppppppppp.`,`..PPPPPPPPy.`,`...PPPPPP.y.`],hatInk:{p:`#53459a`,y:Eu},swing(e,t,n,r){td(`#e0b060`,`#e0b060`,9)(e,t,n,r),r?e.box(t+9,n-3,1,7,`#c08d3e`):e.box(t-2,n-7,7,1,`#c08d3e`)}},wizard:{shirts:[`#5a35a8`],legs:`#4a2a8c`,shoes:`#33205e`,front:[`...yy...`,`........`,`yyyyyyyy`,`...y....`],swing(e,t,n,r){td(`#8a5a35`,`#7fe3ff`,10)(e,t,n,r),r?e.put(t+9,n-1,[`.b.`,`bwb`,`.b.`],{b:`#5fd0ff`,w:`#ffffff`}):e.put(t,n-9,[`.b.`,`bwb`,`.b.`],{b:`#5fd0ff`,w:`#ffffff`})}}},rd=[`....pp......`,`..ppppp.....`,`..p.pppp....`,`....ppypp...`,`...Pppppp...`,`...Ppypppp..`,`...yyyyyyy..`,`.Pppppppppp.`,`..PPPPPPPP..`],id=(e,t,n,r)=>{let i=xu(e),a=nd[t],o=a.shirts[i.dress%a.shirts.length],s={s:i.skin,k:Su,K:Su,h:i.hairColour,r:Tu,c:o,l:a.legs,f:a.shoes,w:ed,b:`#8a5a35`,v:`#6b5138`,y:Eu,g:`#6bb04e`,o:Tu};return xc((e,{mood:o,t:c,unarmed:l})=>{let u=o===`act`,d=u&&c>.3,f=u?d?2:-1:o===`hurt`?-2:0,p=+(o===`idle`&&c>=.5),m=bc.middle-4,h=bc.height,g=h-8+p,_=g-7;u&&!d&&!l&&a.swing(e,m-3+f,g,!1),r&&e.put(m-3+f,g,[`..oooooooo`,`.Ooooooo..`,`.Oooooo...`,`OOooooo...`,`OOooooo...`,`OOOoooo...`],s),e.put(m,h-4,d?[`.LllllL.`,`LLL..lll`,`LL....ll`,`Ff....ff`]:[`.LLllll.`,`.LLl.ll.`,`.LL..ll.`,`.Fff.fff`],s),e.put(m+f,g,[`.Cccccc.`,`CCcccccc`,`CCcccccc`,`.Cccccc.`,`.CCcccc.`].slice(0,5-p),s),a.front&&e.put(m+f,g,a.front,s),e.put(m-1+f,g+1,[`C`,`C`,`S`],s),e.put(m+f,_,Cu,s),o===`hurt`&&e.put(m+f,_+4,[`.ssKKsKK`],s),i.freckles&&e.put(m+f,_+5,[`..S...S.`],s),(i.glasses||t===`knowitall`)&&e.put(m+f,_+3,[`.gggggg`,`ggwkgwkg`,`.ggg.gg.`].slice(1,2),{g:`#3a3550`,w:`#e8f4fa`,k:Su});let v=wu[i.hair],y=n||a.hat;e.put(m-1+f,_-2,y&&t!==`jock`?v.map((e,t)=>t<3?``:e):v,s),n?e.put(m-2+f,_-7,rd,{p:`#7a42c8`,y:Eu}):a.hat&&e.put(m-2+f,_-(a.hat.length>4||t===`jock`?2:a.hat.length-2),a.hat,{...s,...a.hatInk});let b={x:m+(u?d?9:0:7)+f,y:g+(u&&!d?1:2)};!d&&u||l||a.swing(e,b.x+1,b.y,d),e.put(b.x-1,b.y,[`cs`],s)})},ad=[{u:`#3f7fd0`,q:Tu,y:Eu},{u:`#8a4fc7`,q:`#46a55c`,y:Eu},{u:`#2f9c94`,q:`#f08a2c`,y:ed},{u:Tu,q:`#3f56b8`,y:Eu}],od=e=>{let t=xu(e),n={...ad[t.dress%ad.length],s:t.skin,h:t.hairColour,k:Su,w:`#ffffff`};return xc((e,{mood:t,t:r})=>{let i=t===`act`&&r>.3,a=t===`act`?i?2:-1:t===`hurt`?-2:0,o=bc.middle-5,s=bc.height,c=+(t===`idle`&&r>=.5),l=s-14+c;e.put(o-3+a-+!!i,l+1,c||i?[`...qqqqq`,`..qqqqqq`,`..Qqqqqq`,`.QQqqqq.`,`.QQqqqq.`,`QQQqqq..`,`QQqqq...`,`QQqq....`]:[`...qqqqq`,`..qqqqqq`,`..Qqqqqq`,`..Qqqqq.`,`..Qqqqq.`,`.QQqqq..`,`.QQqqq..`,`.QQqq...`],n),e.put(o,s-6,i?[`.UUuuuu..`,`UUu..uuu.`,`UU....uu.`,`QQ....qq.`,`QQ....qqq`]:[`..UUuuu..`,`..UUuuu..`,`..UU.uu..`,`..QQ.qq..`,`..QQ.qqq.`],n),e.box(o+2,s-1,3,1,G(n.q)),e.box(o+5,s-1,4,1,n.q),e.put(o+a,l,[`.Uuuuuuu..`,`UUuyyyuuu.`,`UUuuyyuuu.`,`UUuuyuuuu.`,`.UUuuuuu..`,`..Uuuuu...`,`..yyyyy...`,`..Uuuuu...`],n),e.put(o+1+a,l-7,[`.hhhhhh.`,`hhhhhhhh`,`Hhhssshh`,`HqqqqqqS`,`SqwkqwkS`,`Ssssssss`,`.Ssssss.`].map(e=>e.replace(/S$/,`s`)),n),t===`hurt`&&e.put(o+4+a,l-2,[`kk`],n),i?e.put(o+7+a,l+1,[`uuuuuuqq`,`UUUUUUqq`],n):e.put(o+8+a,l+1,[`uu.`,`.uu`,`.uu`,`qq.`],n)})},sd=`#1b1626`,cd=`#f6efdc`,ld=`#ffffff`,ud=`#d8392b`,dd=`#ffcf3a`,fd=`#3f7fd0`,pd=`#b4c2cf`,md=`#a8713d`,hd=`#18b4dc`,gd=`#ea3f96`,_d=e=>xc((t,{mood:n,t:r,unarmed:i})=>{let a=n===`act`,o=a&&r>.3,s=a?o?2:-1:n===`hurt`?-2:0,c=+(n===`idle`&&r>=.5),l={s:e.skin,h:e.hair??sd,c:e.shirt,l:e.legs,f:e.shoes??sd,k:sd,K:sd,w:cd,r:ud,y:dd,b:fd,e:e.eyes??sd,...e.inks},u=bc.middle-4,d=bc.height,f=e.tall??0,p=d-9-f+c,m=p-7,h={out:o,act:a,t:r};e.back?.(t,u+s,p,h),t.put(u,d-4,o?[`.LllllL.`,`LLL..lll`,`LL....ll`,`Ff....ff`]:[`.LLllll.`,`.LLl.ll.`,`.LL..ll.`,`.Fff.fff`],l);for(let e=0;e<6+f-c;e++)t.put(u+s,p+e,[e===0?`.Cccccc.`:`CCcccccc`],l);e.coat&&t.put(u+ +!!o,d-4,[`CCcccccc`,`CCcccccc`],l),e.front&&t.put(u+s,p,e.front,l),t.put(u-1+s,p+1,[`C`,`C`,`C`,`S`],l),t.put(u+s,m,[`.ssssss.`,`Ssssssss`,`Ssssssss`,`Ssssssss`,n===`hurt`?`SsKKsKKs`:`Sssesses`,`Ssssssss`,`.Ssssss.`],l),t.put(u-1+s,m-2,e.top,l);let g={x:u+(a?o?9:6:7)+s,y:p+(a&&!o?1:3)};i||e.prop?.(t,g.x+1,g.y,h),t.put(g.x-1,g.y,[`cs`],l)}),vd=(e,t,n=e,r=10)=>(i,a,o,{out:s})=>{s?(i.box(a-1,o-1,r,2,e),i.box(a-1,o,r,1,G(e,.3)),i.box(a+r-1,o-1,2,2,t),i.box(a+r+1,o,1,1,t),i.box(a-2,o-1,1,2,n)):(i.box(a,o+4-r,2,r,e),i.box(a,o+4-r,1,r,G(e,.3)),i.box(a,o+2-r,2,2,t),i.box(a+1,o+1-r,1,1,t),i.box(a,o+4,2,1,n))},yd=(e,t,n=0,r=0)=>(i,a,o)=>i.put(a+n,o+r,e,t),bd={henchman:_d({skin:`#dba27a`,shirt:cd,legs:`#3a3f5c`,inks:{m:sd,g:`#3fa35a`},top:[`..ggggggg.`,`.Ggggggggg`,`.Ggggggggg`,`.GGGGGGGGG`,`.mmmmmmmmm`,`..........`,`.mmmwmmwm.`],front:[`........`,`Kkkkkkkk`,`........`,`Kkkkkkkk`,`........`,`Kkkkkkkk`],prop:(e,t,n,{out:r})=>e.put(t,n-1,r?[`sss`,`Sss`,`SSs`]:[`ss`,`Ss`],{s:`#dba27a`})}),intern:_d({skin:`#e8b48c`,hair:`#7a4a2a`,shirt:`#8fcdf0`,legs:`#5d6478`,shoes:ud,top:[`.h.hhhh.h.`,`..hhhhhhh.`,`.Hhhhhhhh.`,`.HHhHhhHh.`,`.HH.....h.`],front:[`..wwrw..`,`...rr...`,`...r....`,`....www.`,`....wyw.`],prop:yd([`....w......`,`....w......`,`...nnn.....`,`...www.....`,`...owo.....`,`.nnn.nnn...`,`.www.www...`,`.owo.owo...`,`ttttttttt..`],{w:cd,n:`#6b4630`,o:`#c98a4a`,t:md},-1,-8)}),penciler:_d({skin:`#c98a5c`,hair:`#3a2a4a`,shirt:`#5f8fd8`,legs:`#3d4a78`,shoes:cd,top:[`..hhhhhh..`,`.hhhhhhhh.`,`hHhhhhhhh.`,`hHHhhyyyh.`,`hHH.....h.`,`HH........`,`HH........`,`H.........`],front:[`C......C`,`...cc...`,`........`,`.CCCCCC.`],prop:vd(dd,`#3a3550`,gd)}),inker:_d({skin:`#f0d8c4`,hair:`#1f1b2b`,shirt:`#2f2c42`,legs:`#1f1d2e`,coat:!0,top:[`..hhhhhh..`,`.hhhhhhhh.`,`.hhhhhhhhh`,`.hhh..hhhh`,`.hhh....hh`,`.hhh.....h`,`.hhh......`,`.hhhh.....`,`..hhh.....`],front:[`..w..w..`,`...ww...`],prop:vd(pd,sd,dd)}),letterer:_d({skin:`#a8703f`,hair:`#241c22`,shirt:`#e0418f`,legs:`#38406b`,shoes:cd,inks:{m:`#4a1626`},top:[`..yyyyyy..`,`.y.hhhh.y.`,`.yhhhhhhy.`,`yyh....hyy`,`yy......yy`,`yy......yy`,`..........`,`....mmmm..`,`....mmmm..`],front:[`........`,`..y..y..`,`...yy...`,`..y..y..`],prop:(e,t,n,{out:r})=>{r||e.put(t,n-6,[`rr..rr`,`rr.rr.`,`rrrr..`,`rrrr..`,`rr.rr.`,`rr..rr`],{r:ud})},back:(e,t,n)=>e.put(t-4,n,[`.bb.`,`b..b`,`b..b`,`b..b`,`.bb.`],{b:hd})}),colorist:_d({skin:`#e9b48e`,hair:gd,shirt:cd,legs:`#4f5a8a`,coat:!0,inks:{p:gd,u:hd},top:[`..hhhhhhh.`,`.uhhhhhhhh`,`.uuhhhhhhh`,`.uuh.....h`,`.uu......h`,`.uu.......`,`.uu.......`,`.u........`],front:[`........`,`.u...y..`,`...p....`,`......u.`,`.y......`,`....p...`],prop:vd(md,hd),back:(e,t,n)=>e.put(t-5,n+2,[`.www.`,`wpwyw`,`wwwww`,`wuw..`,`.ww..`],{w:`#d9a566`,p:gd,y:dd,u:hd})}),editor:_d({skin:`#8f5b3c`,hair:`#d9d5e0`,shirt:cd,legs:`#6b4a5c`,inks:{g:`#3fa35a`,v:`#a8433f`},top:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hggggggg.`,`.HGggggggg`,`.HH.......`],front:[`v..rr..v`,`v...r..v`,`v...r..v`,`v......v`],prop:vd(ud,sd)}),creditor:_d({skin:`#e0b090`,hair:`#2a2433`,shirt:`#4d5c4a`,legs:`#39453a`,tall:1,inks:{q:`#2f3a30`},top:[`..qqqqqq..`,`..qqqqqq..`,`..rrrrrr..`,`.qqqqqqqqq`,`.HH.......`,`..........`,`..........`,`.....hhhh.`],front:[`..wwrw..`,`...wr...`,`....r...`],prop:yd([`..kk..`,`nnnnnn`,`Nnnnyn`,`Nnnnnn`,`NNNNNN`],{n:`#8a5a35`,k:sd,y:dd},-1,0)}),columnist:_d({skin:`#efc3a0`,hair:`#a8a3b3`,shirt:`#b08a55`,legs:`#5a4a3c`,coat:!0,inks:{m:`#7a2436`},top:[`..........`,`..hhhhh...`,`.hhhhhhhh.`,`.Hh....hh.`,`.HH.....h.`,`.HH.......`,`.H........`,`.....mmm..`],front:[`..wbbw..`,`...bb...`],prop:(e,t,n,{out:r})=>e.put(t+ +!!r,n-4,[`.tt.`,`TTtt`,`TTtt`,`.kk.`,`.kk.`,`.kk.`],{t:pd,k:sd})}),distributor:_d({skin:`#c4855a`,hair:`#3a2a22`,shirt:`#7a5a3a`,legs:`#4a5a78`,tall:1,inks:{q:`#7a5a3a`},top:[`..qqqqqq..`,`.Qqqqqqqq.`,`.QQqqqqqqqq`,`.HH.....h.`,`.HH.......`,`..........`,`..........`,`...hhhhhh.`,`...hhhhh..`],front:[`........`,`....yyy.`],prop:yd([`nnnnttnnn`,`Nnnnttnnn`,`Nnnnttnnn`,`Nnnnnnnnn`,`Nnnnwwwnn`,`NNNNNNNNN`],{n:`#cfa066`,t:`#f0d8a8`,w:cd},-2,-4)}),sidekick:_d({skin:`#c98a5c`,hair:`#2a1d1a`,shirt:`#1f9d94`,legs:cd,shoes:ud,top:[`...hh.hh..`,`..hhhhhhh.`,`.Hhhhhhhh.`,`.HHhHhhhh.`,`.H........`,`.kkkkkkkkk`,`....w..w..`],front:[`........`,`...ww...`,`...ww...`,`yyyyyyyy`],back:(e,t,n,{act:r})=>e.put(t-(r?6:3),n,r?[`yyyyyyyy`,`Yyyyyyy.`,`.YYyy...`]:[`..yyyyy`,`.Yyyyyy`,`.Yyyyy.`,`YYyyyy.`,`YYyyyy.`,`YYYyyy.`],{y:dd}),prop:(e,t,n,{out:r})=>e.put(t,n-1,r?[`rrr`,`Rrr`,`RRr`]:[`rr`,`Rr`],{r:ud})})},xd=xc((e,{mood:t,t:n})=>{let r=Math.round(ic(n,1))-1,i=t===`act`?3:t===`hurt`?-2:0,a={g:`#d5e8f0`,k:`#26314d`,l:`#8fb0c8`,w:ld};e.put(bc.middle-6+i,9+r,[`...ggggggg....`,`..ggggggggg...`,`.GgggggggggG..`,`.Gggggggggg...`,`.Gggkkggkkg...`,`.Gggkkggkkg...`,`.Ggggggggggg..`,`.GggggkkggggG.`,`.GggggggggGgg.`,`.Ggllllllgggg.`,`.Ggggggggggg..`,`GGgllllgggg...`,`GGgggggggg....`,`GG.Ggg.Ggg....`,`G...G...G.....`],a),e.stick(bc.middle+7+i,20+r,bc.middle+(t===`act`?13:10),14+r,ld,2),e.box(bc.middle+6+i,21+r,1,2,`#26314d`)}),Sd=xc((e,{mood:t,t:n})=>{let r=t===`hurt`||t===`idle`&&n>=.5,i=t===`act`,a={b:`#3a3478`,w:ld,k:sd,l:`#8f8fe0`},o=r?[`...bbbbbbb...`,`.Bblbbbbbbbb.`,`BBblbwwbbwwbb`,`BBbbbwkbbwkbb`,`BBbbbbbbbbbbb`,`BBBBbbbbbbbbb`]:[`.....bbb.....`,`....bbbbb....`,`...Bblbbbb...`,`..Bblbwwbww..`,`..Bbbbwkbwk..`,`.BBbbbbbbbbb.`,i?`.BBbbbkkkkbb.`:`.BBbbbbbbbbb.`,`BBBBbbbbbbbbb`];e.put(bc.middle-6+(i?3:0),bc.height-o.length,o,a)}),Cd=xc((e,{mood:t,t:n})=>{let r=t===`act`?n<.6:t===`idle`&&n>=.5,i={r:ud,y:dd,p:cd,w:ld,k:sd,t:ld,m:`#7a2436`},a=r?[`rrrrrrrrr...`,`Ryyyyyyyrrr.`,`Rrwwrwwrrrrr`,`Rrwkrwkrrrrr`,`RRRrrrrrrrrr`,`.t.t.t.t.t..`,`mmmmmmm.....`,`.t.t.t.t.t..`,`PppppppppppP`,`.RRRRRRRRRR.`]:[`rrrrrrrrrrr.`,`Ryyyyyyyyyr.`,`Rrwwrwwrrrr.`,`Rrwkrwkrrrr.`,`RRrrrrrrrrr.`,`Pt.t.t.t.tpp`,`PppppppppppP`,`.RRRRRRRRRR.`];e.put(bc.middle-5+(t===`act`?4:0),bc.height-a.length-(r?3:1),a,i)}),wd=xc((e,{mood:t,t:n})=>{let r=t===`rest`,i=t===`act`?n<.5?5:1:r?6:t===`idle`&&n>=.5?2:1,a={w:`#ece4d0`,k:sd,r:ud,b:fd,y:dd,m:`#3a2436`,t:ld},o=bc.middle-8+(t===`act`?3:0),s=bc.height-8;e.box(o+1,s-i,15,i,`#3a2436`),(r||i>3)&&e.put(o+2,s-3,[`rbyrbryb`,`rbyrbryb`,`rbyrbryb`],a),e.put(o,s,[`wtwtwtwtwtwtwtww`,`Wwwwwwwwwwwwwwww`,`Wwwwwrrrrrwwwwww`,`Wwwwwrrrrrwwwwww`,`Wwwwwwwwwwwwwwww`,`Wwwwwkkkkwwwwwww`,`WwwwwwwwwwwwwwwW`,`WWWWWWWWWWWWWWWW`],a),e.put(o,s-i-5,r?[`.wwwwwwwwwwwww..`,`Wwwwwwwwwwwwwww.`,`WwwKwKwwKwKwwww.`,`WwwwKwwwwKwwwww.`,`WWWWWWWWWWWWWWW.`]:[`wwwwwwwwwwwwwwww`,`Wwwkkwwwwkkwwwww`,`Wwwwkkwwkkwwwwww`,`WwwwwwwwwwwwwwwW`,`WtWtWtWtWtWtWtWW`],a)}),Td=(e,t)=>e.put(bc.middle-7,bc.height-20,[`.ppppwwppppp.`,`Pppppppppppppp`,`Prrrrrrrrrrrrp`,`Pryyryryryyrrp`,`Prrrrrrrrrrrrp`,`Ppggggggggggpp`,`Pgggkkkkkkgggp`,`Pggkksss${t?`k`:`s`}kgggp`.slice(0,14),`Pggkssssssgggp`,`Pgggrrrrrggggp`,`Pggsrryrrsgggp`,`Pggsrrrrrsgggp`,`Pgggkkkkkggggp`,`Pgggkkgkkggggp`,`Pgggkkgkkggggp`,`Pgggrrgrrgyyyp`,`Ppggggggggyyyp`,`Pppppppppppppp`,`PPPPPPPPPPPPPP`],{p:`#8a4fc7`,r:ud,y:dd,g:`#bfe0ee`,k:sd,s:`#e0a880`,w:`#3a2436`}),Ed=xc(e=>Td(e,!1)),ef=_d({skin:`#e0a880`,hair:`#22202e`,shirt:ud,legs:`#3a3550`,shoes:ud,tall:2,eyes:ld,top:[`..hhhhhhh.`,`.hhhhhhhh.`,`.hhhhhhhhh`,`.hhkkkkkkk`,`.hh.......`,`.hhkkkkkkk`,`.hh..w..w.`],front:[`yy....yy`,`..kyyk..`,`...yy...`,`k..kk..k`,`yyyyyyyy`],prop:(e,t,n,{out:r})=>e.put(t,n-(r?1:4),r?[`kkttttttt`,`kkkkkkk..`,`.k..kk...`]:[`..tt`,`..tt`,`..tt`,`.kkk`,`kkkk`,`kkk.`],{k:`#4b5563`,t:pd}),back:(e,t,n)=>e.put(t-3,n-1,[`kk`,`kkk`,`.kkk`],{k:`#4b5563`})}),tf=(e,t)=>(t.mood===`rest`?xc(e=>Td(e,!0)):ef)(e,t),nf=_d({skin:`#e0a880`,shirt:fd,legs:`#2f5aa0`,shoes:dd,tall:2,eyes:ld,inks:{u:`#46a55c`},top:[`..bbbuuu..`,`.bbbbuuuu.`,`.bbbbuuuuu`,`.bbbbuuuuu`,`.bbbbuuuuu`,`.bbbbuuuuu`,`.bbbwbuwu.`,`.b......u.`],front:[`....uuuu`,`....uuuu`,`..yyyyuu`,`..ykkyuu`,`..yyyyuu`,`....uuuu`,`rrrrkkkk`],back:(e,t,n)=>e.put(t-4,n,[`..rrrr`,`.Rrrrr`,`.Rrrrr`,`RRrrrr`,`RRrrrr`,`RRRrrr`,`RRRrrr`],{r:ud}),prop:(e,t,n,{out:r})=>e.put(t,n-1,r?[`uuuu`,`Uuuu`,`UUuu`]:[`uu`,`Uu`,`UU`],{u:`#46a55c`})}),rf=xc(e=>e.put(bc.middle-9,bc.height-6,[`....yyyyyyy........`,`..Yyyyyyyyyy.hhhh..`,`rrwwwwtttttthhhhhh.`,`RrwwwwtttttthhhhhS.`,`rrwwwwTttttthhHhss.`,`RRWWWWTTTTTTssSSSS.`],{y:dd,r:ud,w:cd,t:`#1f9d94`,h:`#2a1d1a`,s:`#c98a5c`})),af=(e,t)=>_d({skin:`#e8b48c`,hair:`#4a3020`,shirt:`#22202e`,legs:`#33405f`,tall:5,inks:{v:`#22202e`},top:[`..hhhhhhh.`,`.hhhhhhhhh`,`.Hhhhhhhhh`,`.HHhHhhhhh`,`.HH......h`,`.HH.......`,`.HH.......`,`...hhhhhh.`,`...hhwwhh.`,`....hhhh..`],front:[`........`,`..wwww..`,`..w..w..`,`..wwww..`,`........`,`........`,`........`,`yyyyyyyy`],back:(e,n,r,{act:i,t:a})=>{let o=i?3:+(t.mood===`idle`&&a>=.5);for(let t=0;t<14-(o>>1);t++){let i=6+Math.round(t*.6)+o;if(e.box(n+5-i,r-1+t,i+5,1,t%4==3?`#a8242a`:`#d8232a`),t>9)for(let a=0;a<i;a+=4)e.box(n+5-i+a,r-1+t,1,1,`#7a1a26`)}e.box(n-3,r-2,4,3,pd),e.box(n+7,r-2,3,3,pd)},prop:t.mood===`rest`?void 0:vd(sd,pd,dd,11)})(e,t),of=[`#7a2436`,`#2f5a9e`,`#46a55c`,`#6b35b5`,`#d98e3a`],sf=(e,t)=>_d({skin:`#f0c4a4`,hair:`#3a2a22`,shirt:of[(t.cover??0)%of.length],legs:`#2a2433`,tall:5,top:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhhh`,`.HHh....h.`,`.HH.......`,`...gggggg.`,`..ggwggwg.`],inks:{g:sd},front:[`.wwwrwww`,`..wwrww.`,`...wr...`,`....r...`,`....r...`,`......y.`,`........`,`......y.`],prop:(e,t,n,r)=>{vd(ud,ld,dd,14)(e,t,n,r),r.out||e.box(t,n-13,2,1,ud)}})(e,t),cf=[_d({skin:`#c98a5c`,hair:`#3a2238`,shirt:`#1f9d94`,legs:`#17807a`,shoes:dd,tall:3,inks:{m:`#a8324a`},top:[`..hhhhhh..`,`.hhhhhhhh.`,`.Hhhhhhhh.`,`.HyyyyryyH`,`HHh.....hh`,`HHH.....hh`,`HHH......h`,`HHH..mm..h`,`HHHH....hh`,`HHHH....hh`,`.HHH....h.`,`..HH......`],front:[`..yyyy..`,`...yy...`,`........`,`........`,`........`,`yyyyyyyy`]}),_d({skin:`#f0cdb0`,hair:`#e8589c`,shirt:`#6b4fc0`,legs:`#4f3a9a`,shoes:pd,tall:3,inks:{m:`#c43d5c`,t:pd,o:ld},top:[`.hhhhhhhh.`,`hhhhhohhhh`,`Hhhhooohhh`,`HHhHhohHhh`,`HHh.....hh`,`HH......hh`,`HH......hh`,`.H...mm..h`,`.........h`],front:[`tt....tt`,`Tttttttt`,`.Tttttt.`,`..Tttt..`,`........`,`TTTTTTTT`]})],lf=e=>{let t=Cc(e,e=>[120+e*125,165+e*85,215+e*40]);return(n,r)=>(r.cover?t:e)(n,r)},uf={...bd,penciler:lf(bd.penciler),sidekick:((e,t)=>(n,r)=>(r.mood===`rest`?t:e)(n,r))(bd.sidekick,rf),ghost:xd,spill:Sd,issue:Cd,longbox:wd,figure:tf,crossover:nf,todd:af,gareb:sf,variant:sf},df={w:`#f6efdc`,k:`#1b1626`,r:`#d8392b`,y:`#ffcf3a`,b:`#3f7fd0`,n:`#8a5a35`,o:`#f08a2c`,p:`#8a4fc7`,s:`#e8b48c`,g:`#46a55c`,c:`#5fd0ff`,t:`#b4c2cf`,m:`#ff8fb0`,a:`#d9a566`},ff={bolt:{colour:`#2b5fae`,ink:`#ffe14d`,picture:[`....xx`,`..xx..`,`.xxxx.`,`..xx..`,`.xx...`,`.x....`]},route:{colour:`#8f3b2a`,ink:`#f6efdc`,picture:[`xxxxxx`,`x....x`,`xxxxxx`,`xxx..x`,`xxx.xx`,`xxxxxx`]},hide:{colour:`#3a3f5c`,ink:`#c9d4f2`,picture:[`......`,`.xxxx.`,`xx..xx`,`x....x`,`xxxxxx`,`......`]},draw:{colour:`#2f8f7a`,ink:`#ffe9a8`,picture:[`....xx`,`...xxx`,`..xxx.`,`.xxx..`,`xxx...`,`xx....`]},kick:{colour:`#c9502a`,ink:`#ffffff`,picture:[`xxx...`,`xxx...`,`xxx...`,`xxxxx.`,`xxxxxx`,`x.x.xx`]},bribe:{colour:`#2f7d4a`,ink:`#e9ffd6`,picture:[`..xx..`,`.xxxxx`,`.xx...`,`.xxxx.`,`...xx.`,`xxxxx.`]},prank:{colour:`#c43d86`,ink:`#fff3a8`,picture:[`xxxxxx`,`x.xx.x`,`xxxxxx`,`x.xx.x`,`xx..xx`,`xxxxxx`]},identify:{colour:`#5a3fa0`,ink:`#ffd23f`,picture:[`.xxxx.`,`x....x`,`x.xx.x`,`x.xx.x`,`x....x`,`.xxxx.`]},frost:{colour:`#3f9fd0`,ink:`#ffffff`,picture:[`x..x.x`,`.xxxx.`,`.x..xx`,`xx..x.`,`.xxxx.`,`x.x..x`]},blink:{colour:`#8a4fc7`,ink:`#ffd9f5`,picture:[`..xx..`,`.xxxx.`,`xxxxxx`,`xxxxxx`,`.xx.xx`,`......`]},fireball:{colour:`#d8402a`,ink:`#ffd23f`,picture:[`x..x..`,`.xxxxx`,`xxxxx.`,`.xxxxx`,`xxxxx.`,`..x..x`]},ward:{colour:`#2b8c86`,ink:`#d9fff2`,picture:[`xxxxxx`,`xxxxxx`,`xxxxxx`,`xxxxxx`,`.xxxx.`,`..xx..`]}},pf=(e,t=!1)=>{let{colour:n,ink:r,picture:i}=ff[e];return K([t?`kkkkkkkkkk.`:`yyyyyyyyyy.`,t?`kyykyykyykw`:`yrryrryrryw`,t?`kkkkkkkkkkw`:`yyyyyyyyyyw`,`dddddddddDw`,...i.map(e=>`dd${e.replaceAll(`.`,`d`)}dDw`),t?`dddddddrrrw`:`dddddddddDw`,t?`DDDDDDDrrrw`:`DDDDDDDDDDw`,`.wwwwwwwwww`],{...df,d:t?`#c99a2c`:n,x:r})},mf=[`.nnnnnn.`,`nnnnnnnn`,`.Wwwwww.`,`.Aaaaaa.`,`.Aawwaa.`,`.Aawwaa.`,`.Aaaaaa.`,`.Wwwwww.`,`..Wwww..`,`..WWWW..`],hf={healing:(e,t)=>K(t<.5?[`...t....`,`....t...`,...mf]:[`....t...`,`...t....`,...mf],df)(e),mana:K([`...wwwwww...`,`.wwwwpwwwww.`,`wwwwwpwwwwww`,`wwwpppppwwww`,`WwwwpppwwwwW`,`.WwwpwpwwwW.`,`..WWWwwWWW..`,`............`,`..ww........`,`..wW........`,`w...........`],df),thunder:K([`w.r...r...r.`,`wwrrw.rrwrr.`,`wrrooorroor.`,`rrooyyyyoorr`,`.rroyykyyorr`,`wrooyykyyor.`,`rrooyyyyyorr`,`.rroyykyyor.`,`wrrooyyyoorr`,`wrrrooroorr.`,`wrwwrrwrrwr.`,`wwwwwrwwwwww`],df),map:K([`cccccccccccc`,`cckkkkkkkccc`,`cckyykrrkccc`,`cckyykrrkccc`,`cckkkkkkkccc`,`cckggkookrcc`,`cckggkookrrr`,`cckkkkkkkrcc`,`cckmmkyykccc`,`cckmmkyykccC`,`cckkkkkkkCww`,`cccccccccCw.`],df)},gf=K([`....pp......`,`..ppppp.....`,`..p.pppp....`,`....ppypp...`,`...Pppppp...`,`...Ppypppp..`,`...yyyyyyy..`,`.Pppppppppp.`,`..PPPPPPPP..`,`.rrrrrrrrrr.`,`yrrrrrrrrrry`,`.RRRRRRRRRR.`],df),_f={change:K([`....yyy....`,`...yyyyy...`,`...YyyyY...`,`.yyyYYyyyy.`,`yyyyyyyyyyy`,`YyyyYYyyyYY`,`.YYY..YYYY.`],df),hat:(e,t)=>{e.fill(ac(36,34,40+4*Math.sin(t*Math.PI*2),8,.6),`rgba(255, 226, 120, 0.3)`),gf(e,t)},cape:K([`.tt....tt.`,`.ttrrrrtt.`,`.rrrRrrrr.`,`RrrrRrrrrr`,`RrrRrrRrrr`,`RrrRrrRrrr`,`RrrRrrRrrr`,`RrRrrrrRrr`,`RrRrrrrRrr`,`R.RR.rR.rr`],df)};function vf(e){let t=be(e);return t?pf(t,!0):_e(e)?pf(e):e in hf?hf[e]:_f[e]}var yf={toughness:K([`.......sss..`,`......ssss..`,`......Sss...`,`......Sss...`,`..sss.Sss...`,`.sssssSsss..`,`ssssssssss..`,`Sssssssssss.`,`SSssssssss..`,`..SSSSSSS...`],df),lore:K([`pppppppppp.`,`Pyyyyyyyypw`,`Pykykyykypw`,`Pyyyyyyyypw`,`Pppppppppp.`,`Pppwwpppppw`,`Pppwwpppppw`,`Ppwwwwppppw`,`Ppwrwwppppw`,`PPPPPPPPPPw`,`.wwwwwwwwww`],df),sports:K([`bb.bbbb.bb`,`bbbbbbbbbb`,`Bbbbyybbbb`,`B.byyyyb.b`,`..Bbyybb..`,`..Bbbbbb..`,`..yyyyyy..`,`..Rrrrrr..`,`...RrrR...`,`....RR....`],df),homework:K([`ooooooooo..`,`Owwwwwwwo.y`,`Owwbbbwwoyy`,`Owbwwwbwyy.`,`Owbbbbbyyo.`,`Owbwwwyyoo.`,`Owwbbyywo..`,`Owwwbkwwo..`,`Owbbbbbwo..`,`OOOOOOOOO..`],df),padding:K([`aaaaaaa....`,`Awwwwwwww..`,`AWwwwwwwwww`,`AWWwwwwwwww`,`AWWwwwwwwww`,`AWWwrrrrrww`,`AWWwrwrwrww`,`AWWwrrrrrww`,`AWWwwwwwwww`,`.WWwwwwwwww`,`..WWWWWWWWW`],df),thrift:K([`..rrrrrr..`,`.rwwkwwwr.`,`rwkwwwwkwr`,`rwwwyywwwr`,`rkwwyywwkr`,`RwkwwwwkwR`,`.RwwkwwwR.`,`..RRRRRR..`,`..yy..yy..`,`..Y....Y..`,`..YY..YY..`,`...YYYY...`],df),bookmark:K([`wwwwwwwwww..`,`Wkkkwkwwbbb.`,`Wwkwwkwbbbbb`,`Wwkwwkbbbbb.`,`Wwwwwmmbbbw.`,`Wkkwmmmmbw..`,`Wkwwwmmmww..`,`Wkkwwwmwww..`,`WWWWWWWWWW..`],df),recycling:K([`.t.t.t.t.t.`,`wtwtwtwtwtw`,`wwwwwwwwwww`,`Wwbbwwwwbww`,`Wbwwbwwbwbw`,`Wwwbwwbwwww`,`Wwbwwbwwbww`,`Wbbbbwwbbbw`,`Wwwwwwwwwww`,`ggggggggggg`],df),static:K([`.....t......`,`.t...t...t..`,`.tt.ttt.tt..`,`..t.ttt.t...`,`..kkkkkkk.tt`,`ttkkkkkkkkt.`,`.kkykkykkyk.`,`.kkkkkkkkkk.`,`kkkkkkkkkkkk`,`kkk......kkk`],{...df,k:`#6d6a86`}),sweep:K([`wwww...rrr..`,`.....rrrrrr.`,`yyyyyRrrrrrr`,`.....RrrRRRR`,`wwwwwRrrrrrr`,`.....RrrRRRR`,`yyyyyRrrrrrr`,`.....RRrrrr.`,`wwww..RRRR..`],df),lunch:K([`...tttttt...`,`...t....t...`,`rrrrrrrrrrrr`,`RbbbbbbbbbbR`,`RbbbssssbbbR`,`RbbbkkkkbbbR`,`RbbyyyyyybbR`,`RbbyyrryybbR`,`RRRRRRRRRRRR`],df),dodge:K([`tttttttttt`,`tbbbppprrt`,`tbbwwwprrt`,`tbwwwwwryt`,`tpwkwkwyyt`,`tpwwwwwygt`,`trrwwwyggt`,`trwwwwwgbt`,`twwwwwwwbt`,`tttttttttt`],df),crit:K([`..ss.ss.ss..`,`.sssssssss..`,`.sSssSssSss.`,`ssSssSssSss.`,`ssssssssssS.`,`sssSSSSSSs..`,`.sssssssSS..`,`..ssssssS...`,`..rrrrrrr...`,`..rrrrrrr...`,`..RRRRRRR...`],df),fanmail:K([`WWWWWWWWWWWW`,`WwwwwwwwwwwW`,`WWwwwwwwwwWW`,`WwWwwwwwwWwW`,`WwwWwrrwWwwW`,`WwwwrrrrwwwW`,`WwwWwrrwWwwW`,`WwWwwwwwwWwW`,`WWWWWWWWWWWW`],df),wages:K([`...yyyyyy...`,`.yyyyyyyyyy.`,`.yyyykkyyyy.`,`yyykkkkkkyyy`,`yyykkyyyyyyy`,`yyykkkkkkyyy`,`yyyyyyykkyyy`,`yyykkkkkkyyy`,`.yyyykkyyyy.`,`.yyyyyyyyyY.`,`...YYYYYY...`],df),armor:K([`...tttttt...`,`..t......t..`,`.tt.t..t.tt.`,`tt.t....t.tt`,`t.t..ww..t.t`,`t.t.w....t.t`,`ttt.w....ttt`,`..t......t..`,`..t..tt..t..`,`..t.t..t.t..`,`..ttt..ttt..`],df)},bf=K([`tkkkkkkkkt`,`kkkkkkkkkk`,`kkrrrrrrkk`,`krrwwwwrrk`,`krrrrrwrrk`,`krrrwwrrrk`,`krrrrrrrrk`,`krrrwwrrrk`,`kkrrrrrrkk`,`kkkkkkkkkk`,`tkkkkkkkkt`],df),xf=K([`yyyyyyyyyy.`,`yrrrrrrryyw`,`bbbbbbbbbbw`,`Bbbbwwbbbbw`,`Bbbwwwbbbbw`,`Bbbbwwbbbbw`,`Bbbbwwbbbbw`,`Bbbbwwbbbbw`,`Bbbwwwwbbbw`,`BBBBBBBBBBw`,`.wwwwwwwwww`],df),Sf=(e,t)=>{let n=[`...hhhhh..`,`..hhhhhhh.`,`..hssssss.`,`..skkskks.`,`..Shhhhhs.`,`..hhwwhhh.`,`...hhhh...`],r=[`..vvoovvv.....`,`.Vvvooovvv....`],i=[`ybrrwbbkyyrrbb`,`ybrrwbbkyyrrbb`,`nnnnnnnnnnnnnn`,`yyyyyyyyyyyyyy`,`yrryyryryryryy`,`yryryryryryryy`,`yrryyryryyryyy`,`yryryryryyryyy`,`yrryyrrryyryyy`,`YYYYYYYYYYYYYY`];K([...(t<.5?n:[`..........`,...n.slice(0,6)]).map(e=>`..${e}`),...r.map(e=>`.${e}`.slice(0,14)),...i],{...df,h:`#5a3a28`,v:`#3c3f63`})(e)},Cf=K([`.yyyy.`,`yyyyyy`,`yy..yy`,`...yyy`,`..yyy.`,`..yy..`,`......`,`..yy..`,`..yy..`],df),wf=`#f6efdc`,Tf=`#ffffff`,Ef=`#d8392b`,ep=`#ffcf3a`,tp=`#f08a2c`,np=`#3f7fd0`,rp=`#46a55c`,ip=`#8a4fc7`,ap=`#b4c2cf`,op=`#3a55b0`,sp={k:W,r:Ef,y:ep,p:ip,n:`#b07a45`,x:Tf},cp=[Ef,ep,np,rp,tp,ip,`#e8589c`],lp=`#101b3a`,up=`#7a2436`,dp=`#f0c4a4`,fp=({look:e,kind:t,hat:n,cape:r})=>id(e,t,n||t===`wizard`,r),pp=(e,t)=>(e%t+t)%t,mp=({heads:e={},keep:t=[]})=>[...Object.values(e),...t],hp={kid:17,fan:21,man:23},gp=(e,t,n,r=2)=>[t-5*r,n-hp[e]*r,10*r,9*r];function _p(e,t,n,r){let i=Tc(r*17+3),a=()=>cp[Math.floor(i()*cp.length)],[o,s]=[a(),a()];e.box(t-1,n-1,17,12,W),e.box(t,n,15,10,o);let c=s===o?wf:s,l=r%4;if(l===0)e.shape([[t,n+10],[t,n+4],[t+9,n],[t+13,n]],c);else if(l===1)e.oval(t+5,n+5,4.5,4.5,c);else if(l===2)for(let r=0;r<4;r++)e.box(t+r*4,n,2,10,c);else e.shape([[t+5,n],[t+7,n+3],[t+10,n+4],[t+7,n+6],[t+5,n+10],[t+3,n+6],[t,n+4],[t+3,n+3]],c);e.box(t+7,n+5,7,4,Tf),e.box(t+8,n+6,5,1,op),e.box(t+8,n+7,3,1,op)}function vp(e,t,n,r,i,a){let o=Tc(a);M.forEach(({half:a},s)=>{let c=2*Math.round(i*a/M[0].half/2),l=Math.round(c*.26),u=t-c/2-Math.round(l/2),d=n-(s+1)*r;if(e.box(u,d,c,r,`#4f76c4`),e.box(u+c,d,l,r,`#2b4687`),e.box(u,d,c,1,`#86a8e6`),e.box(u+c,d,l,1,`#3c5ba6`),s===M.length-1){e.box(u+2,d+2,c-4,r-2,`#e2432b`),e.box(u+2,d+2,c-4,1,`#ff7a4a`);let t=u+Math.round(c*.6);e.box(t,d+2,2,2,lp),e.box(t-1,d+4,4,r-4,lp)}else if(s===0){e.box(u+3,d+2,c-6,r-2,`#ffe9a8`);for(let t=7;t<c-6;t+=5)e.box(u+t,d+2,1,r-2,`#4f76c4`)}else{for(let t=2;t+2<c;t+=4)e.box(u+t,d+2,3,r-3,o()<.45?`#ffd23f`:`#24365f`);for(let t=2;t+1<l;t+=4)e.box(u+c+t,d+2,2,r-3,o()<.3?`#d9a83a`:`#1a2a52`)}})}var yp=({look:e})=>t=>{let{skin:n,hairColour:r}=xu(e);t.swap([n,G(n,.38),`#1b1626`,`#3a3550`,`#e8f4fa`],r,14,20)},bp={room:[74,48],keep:[[10,8,57,33]],paint(e,t){let{skin:n}=xu(t.look);e.fill(`#9a683e`),e.every(1,(t,n)=>{n%3==0&&e.box(t,e.top+n*29%Math.max(1,e.bottom-e.top),9,1,`#8a5a35`)});for(let t=-8;t<e.bottom;t+=19)e.band(t,t+1,`#744a2a`);e.box(8,8,62,38,`rgba(40, 20, 20, 0.35)`),e.box(5,4,64,40,W),e.within(6,5,62,38,()=>{e.fill(tp),e.rays(24,26,ep,11,{left:6,top:5,right:68,bottom:43});for(let[t,n,r]of[[38,12,12],[42,16,9],[8,9,8]])e.box(t,n,r,1,Tf);e.figure(od(t.look),22,50,{times:2,pose:{mood:`act`,t:.6}})}),e.box(42,25,24,16,W),e.box(43,26,22,14,Tf);for(let[t,n]of[[28,14],[31,18],[34,11],[37,16]])e.box(45,t,n,1,op);e.typed(56,7,[`x.x.x.x.x.`,`xxxxxxxxxx`,`.xccpcccx.`,`xxccppccxx`,`.xcpppccx.`,`xxcyyyccxx`,`.xpppppcx.`,`xxccccccxx`,`.xxxxxxxx.`,`x.x.x.x.x.`],{...sp,c:`#bfe0ee`});for(let t of[9,12,15])for(let n=45;n<58;n++)e.box(n,t+(n>>1&1),1,1,lp);e.line(63,41,72,50,W,5),e.line(64,42,73,51,Ef,3),e.box(61,39,3,3,W),e.oval(73,50,7,6,W),e.oval(73,50,6,5,n);for(let[t,r]of[[69,47],[71,50],[73,53]])e.box(t,r,4,1,G(n,.4));e.shape([[74,58],[80,50],[e.right+9,66],[e.right,80]],G(np,.2));for(let[t,n]of[[-6,rp],[2,ip]])e.box(t-1,47,22,5,W),e.box(t,48,17,3,n),e.box(t+17,48,3,3,wf)}},xp=[`........nnnnnn......`,`......nnnnnnnnnn....`,`.....nnnnnnnnNnnn...`,`....nnnnnnnnnnnnnn..`,`...rnxxxnnxxxnnnnn..`,`..rrnxkknnxkknnnnnn.`,`.rrrnxkknnxkknnNnnn.`,`rrrrnnnnnnnnnnnnnnn.`,`rrrrnnnnnnnnnnnnnnn.`,`rrrrnnkkkkkknnnnnnn.`,`RrrrNnnxxxxnnnnnNnn.`,`RrrrNnnnnnnnnnnnnnn.`,`RRrr.NnnNnnnnnnnnn..`,`.RRrrNNnnnnnnnnnNn..`,`..RRrr.NNnnnnnNNN...`,`...RR...NNNNNNN.....`,`........kk...kk.....`,`.......kkk..kkk.....`],Sp={room:[104,56],heads:{reader:gp(`kid`,21,56)},keep:[[69,10,28,30]],paint(e,t){e.fill(`#3f8f8a`),e.rays(66,28,`#58aaa0`,18),e.shape([[e.left,e.bottom],[e.left,52],[e.right,52],[e.right,e.bottom]],`#2f6f70`),e.figure(fp(t),17,56,{times:2,pose:{mood:`act`,t:.6,unarmed:!0},retouch:e=>{e.box(16,16,2,1,W),e.box(19,15.5,2,1,W)}});let n=(t,n,r)=>{e.shape([[32+t,4+n],[66+t,7+n],[66+t,53+n],[32+t,50+n]],r),e.shape([[66+t,7+n],[100+t,4+n],[100+t,50+n],[66+t,53+n]],r)};for(let[e,t]of[[-1,0],[1,0],[0,-1],[-1,3],[1,3],[0,4]])n(e,t,W);n(0,3,Ef),n(0,1,`#cfc3a6`),n(0,0,wf),e.box(65,8,2,45,`#cfc3a6`),e.word(`BEST`,36,9,ip);for(let[t,[n,r]]of[[36,20],[36,34]].entries()){_p(e,n,r,t+9);for(let[t,i]of[[0,9],[3,7],[6,9],[9,5]])e.box(n+18,r+t,i,1,`#a89f8c`)}e.box(69,10,28,30,W),e.box(70,11,26,28,`#bfe0ee`),e.rays(83,25,`#e2f2f8`,9,{left:70,top:11,right:96,bottom:39}),e.typed(73,16,xp,sp,W);for(let[t,n]of[[43,24],[46,27],[49,17]])e.box(70,t,n,1,`#a89f8c`);e.shape([[91,14],[95,14],[97,22],[93,20],[89,22]],np),e.oval(93,11,6,6,W),e.oval(93,11,5,5,ep),e.box(92,8,2,6,Ef),e.box(91,9,1,1,Ef),e.oval(31,44,4,3,W),e.oval(31,44,3,2,xu(t.look).skin)}};function Cp(e,t){for(let n=Math.floor(e.top/19)-1;n*19<e.bottom+3;n++)e.every(65/3,(e,r)=>{let[i,a]=[Math.round(e)-pp(r+n,2),n*19+pp(r*4+n*3,7)-3];i>21&&i<80&&a>-12&&a<42||i>-5&&i<36&&a>23||t(i,a,pp(r*3+n*7,89))},18)}var wp={room:[92,62],stands:!0,heads:{reader:gp(`kid`,24,70)},keep:[[42,0,32,40]],paint(e,t){e.fill(`#b98a56`);let n=Tc(4);for(let t=0;t<500;t++)e.box(e.left+Math.floor(n()*(e.right-e.left)),e.top+Math.floor(n()*(e.bottom-e.top)),1,1,n()<.6?`#a37646`:`#cfa26c`);e.oval(58,20,42,38,`#c79a64`),Cp(e,(t,n)=>{let[r,i]=[t+7-58,n-20],a=1-1/Math.max(1,Math.hypot(r/21,i/21));e.line(t+7,n+1,Math.round(t+7-r*a),Math.round(n+1-i*a),`#8f2a20`),e.line(t+7,n,Math.round(t+7-r*a),Math.round(n-i*a),`#e23a2c`)}),e.box(44,1,28,38,W),e.box(45,2,26,36,Tf),e.box(47,4,22,29,lp),e.within(47,4,22,29,()=>{e.oval(64,10,4,4,`#ffe9a8`),vp(e,59,33,2,14,3)}),e.typed(54,5,[`..pp....`,`...pp...`,`..yyyy..`,`.pppppp.`],sp),e.box(48,35,14,1,`#a89f8c`),e.where((e,t)=>Math.abs(Math.hypot((e-58)/20,(t-20)/21)-1)<.045,`#e23a2c`,{left:36,top:-4,right:80,bottom:44}),Cp(e,(t,n,r)=>{r%6==5?function(e,t,n){e.box(t-1,n-1,17,14,W),e.box(t,n,15,12,Tf);for(let r=0;r<4;r++)e.box(t+1,n+2+r*3,13,1,`#d5dbe6`);for(let[r,i,a,o]of[[1,10,5,7],[5,7,8,8],[8,8,12,2]])e.line(t+r,n+i,t+a,n+o,Ef);e.box(t+10,n+2,3,1,Ef),e.box(t+12,n+2,1,3,Ef)}(e,t,n):_p(e,t,n,r),e.box(t+6,n-1,3,2,ep)}),e.box(56,0,4,3,ep),e.figure(fp(t),20,70,{times:2,pose:{mood:`act`,t:.6,unarmed:!0}})}},Tp={room:[78,100],stands:!0,heads:{reader:gp(`kid`,17,98)},keep:[[28,4,36,30]],paint(e,t){e.fade([lp,`#152452`,`#1b3068`,`#25407f`],-40,84),e.shape([[33,26],[36,26],[-14,-70],[-44,-70]],`#24407c`),e.shape([[52,26],[55,26],[122,-70],[88,-70]],`#24407c`),e.stars(t.look+9,70),e.oval(58,18,16,16,`#33509a`),e.oval(58,18,14,14,`#ffe9a8`);for(let[t,n,r]of[[52,12,3],[64,22,4],[55,26,2]])e.oval(t,n,r,r,`#f2d488`);let n=Tc(t.look+2);for(let[t,r,i,a]of[[`#1d2f66`,17,26,20],[`#142350`,13,14,16]])e.every(r,(o,s)=>{let c=i+(s*37+1e3)%a;e.box(o,86-c,r-1,c,t);for(let t=89-c;t<82;t+=4)for(let i=2;i<r-3;i+=3)n()<.1&&e.box(o+i,t,1,2,`#c9a13f`)});vp(e,45,86,5,40,t.look+1),e.box(32,25,22,1,`#2b4687`),e.still(gf,43,26),e.band(86,92,`#6f86bd`),e.band(86,87,`#8fa4d4`),e.band(92,94,`#4a62a0`),e.band(94,e.bottom,`#1a2850`),e.every(14,t=>e.box(t,100,8,1,`#6f86bd`)),e.figure(fp(t),17,98,{times:2,retouch:e=>{yp(t)(e),e.box(12,20,13,12,W),e.box(12.5,20.5,11,10,`#46a55c`),e.box(12.5,23,11,1,`#2f7d4a`),e.box(13.5,19,9,5,Tf),e.box(14,19.5,5,1,op),e.box(16.5,19.5,2,2,Ef)}})}};function Ep(e,t,n){for(let[n,r]of[[-1,0],[1,0],[0,-1],[0,1]])e.shape(t.map(([e,t])=>[e+n,t+r]),W);e.shape(t,n)}function em(e,t,n,r=8){for(let[i,a]of[[r+2,W],[r,n]])t.slice(1).forEach(([n,r],o)=>e.line(t[o][0]-i/2,t[o][1]-i/2,n-i/2,r-i/2,a,i))}var tm=e=>{e.box(12,10.25,28,2,W),e.box(12.75,9.75,27,9,W),e.box(13,10,25,7,`#d8392b`),e.box(13,10,25,4,tp),e.box(13,10,25,2,ep),e.box(15.25,11.25,4,3,W),e.box(13.5,10.25,5,1,Tf),e.box(17,10.25,3,1,Tf)},nm={room:[128,152],heads:{todd:gp(`man`,78,109,4)},keep:[[1,63,40,40]],paint(e){e.fill(`#5a6f9e`),e.rays(78,60,`#6379ab`,22),e.glow(78,56,90,70,`#7d93c4`,.9),e.within(e.left,e.top,e.right-e.left,126-e.top,()=>{e.every(62,(t,n)=>{e.box(t,58,48,46,`#3c4d73`),e.box(t+2,60,44,42,n%2?`#1c2c58`:`#182650`),e.box(t+23,58,2,46,`#3c4d73`),e.box(t+8+pp(n*11,24),76,3,4,`#ffd23f`)},146)}),e.band(126,128,`#a5b2d2`),e.band(128,142,`#7f8fb8`),e.band(142,e.bottom,`#6b5a86`),e.tint(`#5a4a74`,142,212),e.oval(88,152,96,6,`#4a3b66`);let t=Math.min(e.right+8,196);Ep(e,[[70,58],[84,48],[106,40],[126,24],[t-16,30],[t,20],[t-10,42],[t+2,54],[t-14,66],[t,82],[t-22,88],[t-30,100],[116,94],[96,106],[66,104]],`#d8232a`);for(let n of[[[84,54],[124,30],[108,50]],[[88,60],[t-12,40],[t-26,54]],[[90,68],[t-16,66],[t-30,76]],[[86,76],[t-34,98],[118,92]],[[78,82],[100,102],[84,104]]])e.shape(n,`#8f1a26`);(function(e,t,n){let[r,i]=[`#40325c`,`#7a64a3`],a=(...e)=>e.map(([e,r])=>[t+e,n-r]);Ep(e,a([4,24],[-8,52],[10,42],[36,26]),Ef),e.shape(a([8,26],[-4,46],[6,38],[14,26]),`#a8232a`),Ep(e,a([-4,8],[0,26],[42,27],[56,43],[84,43],[100,28],[156,21],[170,12],[168,4],[0,4]),r),e.shape(a([0,26],[42,27],[100,27],[156,20],[156,17],[100,23],[2,22]),i),e.shape(a([57,42],[83,42],[81,40],[59,40]),i),Ep(e,a([52,28],[61,38],[79,38],[90,28]),rp),e.shape(a([57,28],[66,38],[71,38],[62,28]),`#a4e08a`),e.box(78,113,2,11,W),e.box(113,117,28,11,W);for(let t=0;t<5;t++)e.box(114+t*5,109,5,18,W),e.box(115+t*5,110,3,16,t%2?ap:Tf);for(let t=0;t<4;t++)Ep(e,a([136+t*6,24-t],[139+t*6,34-t],[142+t*6,23-t]),ap);e.word(`BRAWN`,65,131,ep),e.box(165,133,9,7,W),e.box(166,134,7,5,`#a4ff6a`);for(let t=0;t<4;t++)e.shape(a([146+t*6,11],[151+t*6,11],[148.5+t*6,3]),Tf);for(let n of[28,130]){e.oval(t+n,139,18,18,W),e.oval(t+n,139,15.5,15.5,`#2f2c42`),e.oval(t+n,139,11,11,W),e.oval(t+n,139,10,10,ap);for(let r=0;r<6;r++)e.oval(t+n+Math.cos(r*Math.PI/3)*6.5,139+Math.sin(r*Math.PI/3)*6.5,2,2,W);e.oval(t+n,139,3.5,3.5,Ef)}for(let t=0;t<13;t++){let n=Math.round(Math.sin(t%6.5/6.5*Math.PI)*4);e.box(57+t*5,141+n,6,4,W),e.box(58+t*5,142+n,4,2,t%2?ap:Tf)}})(e,8,152),e.line(12,125,-8,134,W,2),e.line(-8,134,e.left-4,128,W,2),function(e,t,n){e.box(18,106,6,18,W),e.box(20,106,2,18,ap),e.box(9,121,24,5,W),e.box(10,122,22,3,ap),e.oval(t,89,20,20,W),e.oval(t,89,18.5,18.5,`#dfe8f0`),e.oval(t,89,16.5,16.5,`#8fa3b8`),e.where((e,n)=>((Math.atan2(n-89,e-t)/Math.PI*1.5+Math.hypot(e-t,n-89)*.03)%1+1)%1<.5&&Math.hypot(e-t,n-89)<15,Tf,{left:5,top:73,right:37,bottom:105});for(let n of[6,11,16.5])e.where((e,r)=>Math.abs(Math.hypot(e-t,r-89)-n)<.5,`#4b5a70`,{left:3,top:71,right:39,bottom:107});e.oval(t,89,4,4,W),e.oval(t,89,3,3,Ef)}(e,21,126),e.figure(uf.todd,78,109,{times:4,pose:{mood:`rest`,t:0},retouch:tm});for(let[t,n,r]of[[74,44,7],[97,43,17],[104,39,9]])e.box(n,t,r,1,Tf);for(let t of[-1,1]){em(e,[[78+t*16,62],[78+t*29,74],[78+t*15,86]],`#2f2c42`),e.box(78+t*13-5,82,10,8,W),e.box(78+t*13-4,83,8,6,`#e8b48c`),Ep(e,[[78+t*9,58],[78+t*13,50],[78+t*24,49],[78+t*26,60]],ap);for(let n of[14,20])Ep(e,[[78+t*n,50],[78+t*(n+4),41],[78+t*(n+5),50]],Tf)}for(let t of[62,71,80,89])e.box(t-1,82,9,10,W),e.box(t,83,7,8,`#a8713d`),e.box(t,83,7,3,`#c98f58`),e.box(t+3,86,1,2,ep)}},rm=(e,t,n)=>r=>{let i=G(e,.22);r.box(11,12.25,20,13,e);for(let[e,n]of[[11.25,11.75],[14.25,11.25]])r.box(e,13,8,5,Tf),r.box(e+1,13,4,5,W),r.box(e+1.75,13.5,1,1,Tf),r.box(e-.25,12.25,10,4,i),r.box(e-.25,13.25,10,1,W),r.box(e,n,8,1,t);r.box(13.5,14,2,3,i),r.box(12.75,15.25,9,2,n),r.box(12.5,15.5,1,2,G(n,.3))},im=(e,t,n)=>r=>{r.box(7.75,17.25,38,15,W),r.box(7.5,17.5,40,13,W),r.box(8,19.25,36,6,G(e,.25)),r.box(7.75,19.5,5,4,G(n,.2)),r.box(9,19.25,3,6,G(t,.25)),r.box(7.75,17.5,38,6,e),r.box(14,17.5,3,6,t),r.box(14.75,17.25,10,8,W),r.box(14.75,17.5,9,6,n);for(let e of[18,18.5])r.box(15.5,e,6,1,G(n,.3))},am=e=>{e.box(12,10,27,2,W);for(let t of[12.25,15.75])e.box(t,10.25,12,8,W),e.box(t+.25,10.5,10,6,`#2b2340`),e.box(t+.5,10.5,4,2,Tf),e.box(t+.5,11,2,2,Tf),e.box(t+2,11.5,2,1,`#8a7fc0`);e.box(13,9,8,1,`#241a16`),e.box(16.5,8.75,8,1,`#241a16`),e.box(16,11.75,3,3,G(dp,.3)),e.box(13.5,12.75,18,5,W),e.box(13.75,13,16,3,Tf);for(let t=1;t<6;t++)e.box(13.75+t*.75,13,1,3,`#c9d2e4`)},om={envelope:bp,potato:Sp,board:wp,tower:Tp,todd:nm,gareb:{room:[124,110],heads:{gareb:gp(`man`,60,114,4),guest:gp(`fan`,102,114,4)},keep:[gp(`fan`,22,114,4),[44,62,34,26]],paint(e){e.fill(`#2a2f52`),e.tint(`#1c2040`,40,-50),e.band(100,e.bottom,`#232746`);let[t,n]=[-36,156];e.box(t-2,e.top,n-t+4,104-e.top,W),e.shape([[t,e.top],[n,e.top],[n,100],[n+14,124],[t-14,124],[t,100]],`#a9cfe6`),e.rays(60,60,`#bddcec`,18,{left:t,top:e.top,right:n,bottom:100}),e.shape([[t,100],[n,100],[n+14,124],[t-14,124]],`#d2e8f2`);for(let t of[-1,1]){let n=(...e)=>e.map(([e,n])=>[60+t*e,n]);e.shape(n([36,6],[58,18],[40,116],[-16,116]),`#e4f3f6`),e.box(60+t*74-1,0,3,120,W),Ep(e,n([44,-8],[66,-14],[76,4],[58,20]),`#2f2c42`),Ep(e,n([44,-8],[58,20],[52,23],[36,-6]),`#fff6c8`),e.shape(n([42,-4],[54,19],[52,20],[39,-4]),Tf)}for(let t of[22,60,102])e.oval(t,114,24,4,`#8fb9d0`);let r={mood:`hurt`,t:0,unarmed:!0};e.figure(cf[0],30,114,{times:4,pose:r,retouch:e=>{rm(`#c98a5c`,`#241529`,`#a8324a`)(e),im(`#1f9d94`,ep,`#c98a5c`)(e)}}),e.figure(cf[1],94,114,{times:4,flip:!0,pose:r,retouch:e=>{rm(`#f0cdb0`,`#a83a6c`,`#c43d5c`)(e),im(`#6b4fc0`,ap,`#f0cdb0`)(e)}}),e.figure(uf.gareb,60,114,{times:4,pose:{unarmed:!0},retouch:am});for(let t of[-1,1])em(e,[[60+t*17,66],[60+t*21,84],[60+t*16,90]],up,7);e.box(43,63,36,42,W),e.box(44,64,34,40,ep),e.box(44,64,34,11,Ef),e.word(`PRICE`,48,66,Tf),e.box(47,78,28,23,Tf);for(let t=0;t<4;t++)e.box(47,82+t*5,28,1,`#d5dbe6`);for(let[t,n,r,i]of[[49,97,55,91],[55,91,60,94],[60,94,70,82]])e.line(t,n,r,i,Ef,2);e.shape([[64,80],[74,78],[73,88]],Ef);for(let t of[40,74]){e.box(t,84,9,15,W);for(let n=0;n<3;n++)e.box(t+1,85+n*5,7,4,dp)}}}};function q(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!==void 0&&n!==!1&&(e===`onclick`?r.addEventListener(`click`,n):e===`label`?r.setAttribute(`aria-label`,String(n)):n===!0?r.setAttribute(e,``):r.setAttribute(e,String(n)));return e===`button`&&!t.type&&r.setAttribute(`type`,`button`),r.append(...n.flat().filter(e=>e!=null&&e!==!1)),r}function sm(e,t){let n=q(`input`,{class:`signature`,type:`text`,value:e,label:`Your name`});return n.maxLength=18,n.placeholder=u,n.autocomplete=`off`,n.spellcheck=!1,n.enterKeyHint=`done`,n.addEventListener(`input`,()=>t(n.value.trim())),n.addEventListener(`keydown`,e=>e.key===`Enter`&&n.blur()),n}var cm=(e,t,n=``)=>q(`button`,{class:`button ${n}`,onclick:t},e),lm=(e,t)=>Math.max(0,Math.min(e.x+e.width,t.x+t.width)-Math.max(e.x,t.x))*Math.max(0,Math.min(e.y+e.height,t.y+t.height)-Math.max(e.y,t.y)),um=[4,2,1,1],dm=3,fm={share:.6,least:12};function pm({x:e,y:t,width:n,height:r},i){let a=e+n,o=t+r,s=(n,r)=>{let i=Math.min(n-e,a-1-n),s=Math.min(r-t,o-1-r);return i>=0&&s>=0&&i>=(um[s]??0)};if(!i)return s;let c={x:i.x+i.width/2,y:i.y+i.height*.75},l=(e,t,n)=>Math.max(t,Math.min(Math.max(t,n),e)),u=c.y>t&&c.y<o?{x:c.x>a?a-3:e+3,y:l(c.y,t+5,o-5)}:{x:l(c.x+(c.x<(e+a)/2?4:-4),e+7,a-7),y:c.y>o?o-2:t+2},d=Math.hypot(c.x-u.x,c.y-u.y),f={x:(c.x-u.x)/d,y:(c.y-u.y)/d},p=e=>Math.hypot((u.x+f.x*e-i.x)/i.width-.5,(u.y+f.y*e-i.y)/i.height-.5)<=.5,m=0;for(;m<d&&!p(m);)m++;let h=Math.min(m-dm,Math.max(fm.least,m*fm.share));return(e,t)=>{if(s(e,t))return!0;let n=e+.5-u.x,r=t+.5-u.y,i=n*f.x+r*f.y;return i>=0&&i<=h&&Math.abs(n*f.y-r*f.x)<=Math.max(.75,3.4*(1-i/h))}}var mm=e=>700+45*e.reduce((e,{text:t,role:n=``})=>e+t.length+n.length,0),hm=450,gm=({areas:e,heights:t})=>{let n=t?.split(` `)??e.map(()=>`1fr`),r=e[0].split(` `).map(()=>`minmax(0, 1fr)`);return`${e.map((e,t)=>`"${e}" minmax(0, ${n[t]})`).join(` `)} / ${r.join(` `)}`};function _m({panels:e,tall:t,wide:n,last:r},i,{done:a,sound:o}){let s=e.map(vm),c=q(`div`,{class:`comic-page`,"aria-live":`polite`},s.map(e=>e.element));c.style.setProperty(`--tall`,gm(t)),c.style.setProperty(`--wide`,gm(n));let l=0,u=0,d=0,f=cm(`Skip`,a,`comic-skip`),p=cm(`Next`,()=>l<e.length?g():a(),`button-main comic-next`);f.disabled=p.disabled=!0;let m=q(`div`,{class:`comic`,tabindex:`-1`,onclick:()=>l<e.length&&g()},c,q(`div`,{class:`comic-foot`},f,p));for(let e of[f,p])e.addEventListener(`click`,e=>e.stopPropagation());let h=()=>m.getClientRects().length>0;function g(t=!1){if(performance.now()<d)return;clearTimeout(u);let n=l;l=matchMedia(`(prefers-reduced-motion: reduce)`).matches?e.length:n+1,o(e[n].cue??`panel`),t&&(d=performance.now()+300),l===e.length&&(p.textContent=r,document.activeElement===f&&p.focus(),f.style.visibility=`hidden`),v(n),l<e.length&&_(mm(e[n].words))}function _(e){u=window.setTimeout(()=>{h()&&(document.hidden?_(e):g(!0))},e)}function v(t=0){for(let n=t;n<l;n++)s[n].element.classList.add(`is-drawn`),s[n].draw(om[e[n].shot],i)}return m.addEventListener(`keydown`,e=>{if(e.repeat)return e.preventDefault();let t=e.target instanceof HTMLButtonElement;e.code!==`ArrowRight`&&e.code!==`KeyX`&&(t||e.code!==`Space`&&e.code!==`Enter`)||(e.preventDefault(),performance.now()>=d&&p.click())}),new ResizeObserver(()=>h()&&(l>0?v():(g(),d=performance.now()+hm,window.setTimeout(()=>{f.disabled=p.disabled=!1,h()&&p.focus()},hm),void 0))).observe(c),document.fonts.ready.then(()=>h()&&v()),m}function vm({shows:e,words:t},n){let r=q(`canvas`,{class:`panel-art`,"aria-hidden":`true`}),i=q(`canvas`,{class:`panel-balloons`,"aria-hidden":`true`}),a=t.map(e=>{let[,t=`middle`]=e.at.split(` `);return q(`p`,{class:`${e.kind} at-${t}`},e.role?[q(`strong`,{},e.text),q(`span`,{},e.role)]:e.text)}),o=e=>q(`div`,{class:`words-${e}`},a.filter((n,r)=>t[r].at.startsWith(e))),s=q(`section`,{class:`panel`},q(`p`,{class:`unseen`},e),r,i,q(`div`,{class:`words`},o(`top`),o(`bottom`)));return s.style.gridArea=`abcdefgh`[n],{element:s,draw:function(e,n){let o={width:s.clientWidth,height:s.clientHeight};if(o.width===0)return;{let e=a.filter((e,n)=>t[n].kind!==`name`&&t[n].kind!==`sound`);for(let t of e)t.style.width=``;let n=e.map(e=>{let t=document.createRange();t.selectNodeContents(e);let{paddingLeft:n,paddingRight:r,borderLeftWidth:i,borderRightWidth:a}=getComputedStyle(e);return t.getBoundingClientRect().width+[n,r,i,a].reduce((e,t)=>e+parseFloat(t),0)});e.forEach((e,t)=>e.style.width=`${Math.ceil(n[t])+1}px`)}let c=s.clientLeft||2,l={x:s.getBoundingClientRect().left+s.clientLeft,y:s.getBoundingClientRect().top+s.clientTop},u=a.map((e,n)=>{let{left:r,top:i,width:a,height:o}=e.getBoundingClientRect(),s=t[n].kind===`say`?c:0;return{x:r-l.x-s,y:i-l.y-s,width:a+s*2,height:o+s*2}}),{zoom:d,left:f,top:p,columns:m,rows:h}=function(e,t,n,r){let[i,a]=n.room,o=mp(n),s=(e,t)=>({left:Math.round((i-e)/2),top:n.stands?Math.ceil(a-t):Math.round((a-t)/2)}),c=Math.max(1,Math.floor(Math.min(e.width/i,e.height/a)*r)),l={size:c,...s(e.width*r/c,e.height*r/c),score:0};for(let n=c;n>l.score;n--){let c=n/r,[u,d]=[e.width/c,e.height/c],f=s(u,d),p={x:Math.min(0,Math.ceil(i-u)),y:Math.min(0,Math.ceil(a-d))},m={x:Math.max(1,Math.floor(-p.x/24)),y:Math.max(1,Math.floor(-p.y/24))};for(let e=p.y;e<=0;e+=m.y)for(let r=p.x;r<=0;r+=m.x){let s=t.map(({x:t,y:n,width:i,height:a})=>({x:t/c+r,y:n/c+e,width:i/c,height:a/c})),[p,m]=o.reduce(([e,t],[n,r,i,a])=>[e+s.reduce((e,t)=>e+lm(t,{x:n,y:r,width:i,height:a}),0),t+i*a],[0,1]),h=s.reduce((e,t)=>e+lm(t,{x:0,y:0,width:i,height:a}),0)/(i*a),g=Math.abs(r-f.left)/u+Math.abs(e-f.top)/d,_=n*(1-.7*h-.05*g)*(p>0?.1*Math.max(0,1-p/m):1);_>l.score&&(l={size:n,left:r,top:e,score:_})}}let u=l.size/r;return{zoom:u,left:l.left,top:l.top,columns:Math.ceil(e.width/u)+1,rows:Math.ceil(e.height/u)+1}}(o,u,e,window.devicePixelRatio||1),g=ym(r,m,h,d);g.translate(-f,-p),e.paint(new gu(g,{left:f,top:p,right:f+m,bottom:p+h}),n);let _=Math.ceil(o.width/c),v=Math.ceil(o.height/c),y=ym(i,_,v,c);t.forEach(({who:t},n)=>{if(!t)return;let{x:r,y:i,width:a,height:o}=u[n],s=e.heads?.[t],l=d/c,m=pm({x:Math.round(r/c)+1,y:Math.round(i/c)+1,width:Math.round(a/c)-2,height:Math.round(o/c)-2},s?{x:(s[0]-f)*l,y:(s[1]-p)*l,width:s[2]*l,height:s[3]*l}:null);for(let e=0;e<v;e++)for(let t=0;t<_;t++){let n=m(t,e);(n||m(t-1,e)||m(t+1,e)||m(t,e-1)||m(t,e+1))&&(y.fillStyle=n?`#ffffff`:W,y.fillRect(t,e,1,1))}})}}}function ym(e,t,n,r){return e.width=t,e.height=n,e.style.width=`${t*r}px`,e.style.height=`${n*r}px`,e.getContext(`2d`)}var bm=new Map;function xm(e,t,n,r){let i=`${e} ${n}`,a=bm.get(i);if(!a){let[e,o,s,c]=r,l=n*Math.min(3,Math.max(1,window.devicePixelRatio||1))/Math.max(s,c),{canvas:u,ctx:d}=sc(Math.ceil(s*l),Math.ceil(c*l),!0);d.scale(l,l),d.translate(-e,-o),t(new fc(d,l),.2),a=u.toDataURL(),bm.set(i,a)}let o=q(`img`,{class:`picture`});return o.src=a,o.alt=``,o.draggable=!1,o.style.width=`${n*r[2]/Math.max(r[2],r[3])}px`,o}var Sm=[-6,-6,84,84];function Cm(e,t=48){let n=be(e);if(n)return wm(n,!0,t);if(_e(e))return wm(e,!1,t);if(e===`polybag`)return xm(e,bf,t,Sm);if(e===`rare first issue`)return xm(e,xf,t,Sm);if(e===`hat`)return xm(e,gf,t,Sm);if(e===`cape`||e===`change`)return xm(e,vf(e),t,Sm);if(ve(e))return xm(`item ${e}`,hf[e],t,Sm);if(ye(e))return xm(e,yf[e],t,Sm);throw Error(`no picture of ${String(e)}`)}var wm=(e,t,n)=>xm(`${e} ${t}`,pf(e,t),n,Sm),Tm={w:`#f3ecdc`,k:`#22202e`,r:`#d8453a`,y:`#f2c14a`,b:`#4a86c5`,g:`#46a55c`,p:`#8a5fc0`,o:`#e08a45`,n:`#9a6a40`,c:`#79c3d8`,m:`#d86a9f`,a:`#c9945a`,t:`#93a3b5`,e:`#d6cdb6`,d:`#4b5270`},Em=[Tm.r,Tm.b,Tm.y,Tm.g,Tm.p,Tm.o,Tm.w,Tm.w];function eh(e,t,n){let r=e.width-2;e.box(2,n+4,2,e.height-n-5,G(t,.4)),e.box(r-2,n+4,2,e.height-n-5,G(t,.4)),e.box(1,n,r,3,lc(t,.16)),e.box(1,n+3,r,2,G(t,.16))}var th=(e,t,n,r,i,a=Tm.a)=>{e.box(t,n,r,i,a),e.box(t,n,r,1,lc(a,.25)),e.box(t,n,1,i,G(a,.25)),e.box(t+Math.floor(r/2)-1,n,2,Math.ceil(i/2),lc(a,.42))},nh=(e,t,n,r,i,a)=>{let o=Tc(a);for(let a=0;a<i;a++){let i=Em[Math.floor(o()*Em.length)],s=Math.floor(o()*2);e.box(t+s,n-a,r,1,a%2?i:G(i,.16))}e.box(t+Math.floor(r/2),n-i+1,1,i,Tm.n)},rh={reception:K([`..yy......wwww..`,`.yyyy....wbbww..`,`eeeeeeeeeeeeeeee`,`EEEEEEEEEEEEEEEE`,`NnnnNnnnnNnnnnnN`,`NnnnNnnnnNnnnnnN`,`NnnnNnyynNnnnnnN`,`NnnnNnyynNnnnnnN`,`NnnnNnnnnNnnnnnN`,`NNNNNNNNNNNNNNNN`],Tm),plant:K([`.....g......`,`..g..gg..g..`,`..gg.gG.gg..`,`g..gGgGgg..g`,`ggg.GgGg.ggg`,`.GggGgGggGG.`,`...GgGGgG...`,`.gggGgGggg..`,`gGG..GG..GGg`,`...wwwwww...`,`...Wwwwww...`,`....Wwww....`,`....WWww....`],Tm),sofa:K([`..rrrrrrrrrrrr..`,`.rrrrrrrrrrrrrr.`,`.rrrrrrrRrrrrrr.`,`rRRRRRRRRRRRRRRr`,`rrrrrrrrRrrrrrrr`,`rrRrrrrrRrrrrRrr`,`rrRRRRRRRRRRRRrr`,`RRRRRRRRRRRRRRRR`,`.kk..........kk.`],Tm),table:Sc(16,13,e=>{eh(e,`#d8d2c4`,4),e.put(4,1,[`ww....`,`wwW.yy`,`ww..rr`],Tm),e.put(12,3,[`oo`,`OO`],Tm)}),vending:K([`rrrrrrrrrrrrr`,`rwwwwwwwwrrrr`,`rkkkkkkkkrttr`,`rkykgkokkrkkr`,`rkkkkkkkkryyr`,`rkbkykmkkryyr`,`rkkkkkkkkrrrr`,`rkokrkgkkrtrr`,`rkkkkkkkkrrrr`,`rkpkbkykkrrrr`,`rkkkkkkkkrrrr`,`rrrrrrrrrrrrr`,`RRkkkkkkkRRRR`,`RRkkkkkkkRRRR`,`RRRRRRRRRRRRR`,`.kk.......kk.`],Tm),cooler:K([`..cccc..`,`.cwccccC`,`.cwccccC`,`.cccwccC`,`.cccccCC`,`..cccc..`,`wwwwwwww`,`wwbwwrww`,`wWWWWWWw`,`wwwwwwwW`,`wwwwwwwW`,`wwwwwwwW`,`WWWWWWWW`],Tm),boxes:Sc(16,16,e=>{th(e,1,9,9,8),th(e,9,10,8,7,`#b98350`),th(e,4,2,9,7,`#d4a66c`),e.box(9,6,3,2,Tm.w),e.box(6,12,3,2,Tm.r)}),trolley:Sc(15,15,e=>{let t=Tc(7);for(let n of[2,8]){for(let r=2;r<15;r++)e.box(r,n+ +(t()<.3),1,5,Em[Math.floor(t()*7)]);e.box(1,n+5,15,1,Tm.t)}e.box(1,1,1,14,Tm.t),e.box(15,1,1,14,G(Tm.t,.3)),e.box(2,14,2,2,Tm.k),e.box(13,14,2,2,Tm.k)}),stacks:Sc(16,17,e=>{nh(e,6,13,8,12,5),nh(e,1,17,8,9,3),nh(e,10,17,6,5,9)}),mailbags:K([`....ww..........`,`...wwrw.ww......`,`...EwwwEww......`,`..eeeeeeee......`,`.eeeeeeeee.wrw..`,`.EeebbeeeeewwE..`,`.EeebbeeeeEeeee.`,`EeeebbeeeEeebeee`,`EeeeeeeeeEebbeee`,`EeeeeeeeeEeeeeee`,`.EEEEEEEEEEEEEE.`],Tm),board:K([`...........yy.`,`..wwwwwwww.yk.`,`..wwtwwwwwyy..`,`.wwtttwwtwwy..`,`.wwwtwwtttww..`,`.wwttwwwtwww..`,`nnnnnnnnnnnnnn`,`NNNNNNNNNNNNNN`,`.nn........nn.`,`..nn......nn..`,`..nNNNNNNNNn..`,`..nn......nn..`,`..NN......NN..`],Tm),bin:K([`..ww..w...`,`.wwWwwwW..`,`.WwwWwwww.`,`tttttttttt`,`.tTtTtTtT.`,`.tTtTtTtT.`,`.tTtTtTtT.`,`..tTtTtT..`,`..TTTTTT..`],Tm),lightbox:K([`kkkkkkkkkkkkkk`,`kwwwcccccccckk`,`kwkwcccckkcckk`,`kwwkwcckkkkckk`,`kwkkwccckkcckk`,`kwwwwcccccccck`,`kkkkkkkkkkkkkk`,`DDDDDDDDDDDDDD`,`.dd........dd.`,`.dd........dd.`,`.DD........DD.`],Tm),typewriter:Sc(16,16,e=>{eh(e,`#8a5a35`,8),e.put(4,1,[`..wwwww..`,`..wkkww..`,`..wwwww..`,`.kkkkkkk.`,`kgggggggk`,`gGkGkGkGg`,`gkGkGkGkg`,`GGGGGGGGG`],Tm)}),paints:Sc(16,14,e=>{eh(e,`#a8a29a`,6),e.put(2,3,[`ccc.mmm.yyy.kk`,`tttCtttMtttYtt`,`tttCtttMtttYtt`,`TTTcTTT.TTT.TT`],Tm),e.put(6,7,[`..m`,`.mm`],Tm)}),desk:Sc(16,15,e=>{eh(e,`#b99463`,7),e.put(3,1,[`eeeeeee...`,`eccccce...`,`eccwcce...`,`eccccce.rr`,`EEEEEEE.rr`,`.eeeee....`],Tm)}),copier:K([`.dddddddddddd...`,`eeeeeeeeeeeeee..`,`eegccceeeeeree..`,`EEEEEEEEEEEEEEww`,`eeeeeeeeeeeeeeww`,`eeeeeeeeeeeeEE..`,`eEEEEEEEEEEeEE..`,`eeeeeeeeeeeeEE..`,`eEEEEEEEEEEeEE..`,`eeeeeeeeeeeeEE..`,`EEEEEEEEEEEEEE..`,`.kk........kk...`],Tm),flipchart:K([`tttttttttttt`,`wwwwwwwwwwww`,`wkwwwwwwwwww`,`wkwwwwwwrrww`,`wkwwwwwrrwww`,`wkwwrwrwwwww`,`wkwrwrwwwwww`,`wkkkkkkkkkkw`,`wwwwwwwwwwww`,`WWWWWWWWWWWW`,`..t......t..`,`..t......t..`,`.t........t.`,`.T........T.`],Tm),boss:Sc(16,16,e=>{e.put(1,1,[`................`,`.yy.......kkkk..`,`yyyy.www..kbbk..`,`.kk..wbw..kkkk..`,`.kk.wwww...kk...`],Tm),e.box(1,6,16,3,`#8a4a38`),e.box(1,9,16,7,`#6a352c`),e.box(1,16,16,1,`#472320`),e.put(3,10,[`yyyyyyyyyyyy`,`y..........y`,`y..........y`,`y..........y`,`yyyyyyyyyyyy`],{y:`#b98a3c`})}),safe:K([`dddddddddddddd`,`dDDDDDDDDDDDDd`,`dDddddddddddDd`,`dDdddtttddddDd`,`dDddttkttdddDd`,`dDddtkwkttydDd`,`dDddttkttdydDd`,`dDdddtttddydDd`,`dDddddddddddDd`,`dDDDDDDDDDDDDd`,`dddddddddddddd`,`.kk........kk.`],Tm),shredder:K([`..wwwwww..`,`..wbbbww..`,`..wwwwww..`,`kkkkkkkkkk`,`kkrkkkkgkk`,`dddddddddd`,`dwDwDwDwDd`,`dwDwDwDwDd`,`dDwDwDwDwd`,`dwDwDwDwDd`,`DDDDDDDDDD`,`.k......k.`],Tm)},ih={x:64,y:126},ah=(e,t={idle:6,act:3,hurt:1})=>({draw:e,box:rc,foot:ih,moods:t,tile:72,rim:!1}),oh=[`figure`,`todd`,`inker`,`longbox`,`sidekick`,`creditor`],sh=e=>oh.includes(e),ch=(e,t)=>ah((n,r)=>uf[e](n,{...r,cover:t}),{idle:6,act:3,hurt:1,...sh(e)?{rest:1}:{}});function lh(e,t){if(e.kind===`penciler`)return+(e.money===0);if(e.kind!==`gareb`&&e.kind!==`variant`)return 0;let n=t.monsters.find(e=>e.kind===`gareb`)?.prints??0;return n===0?0:1+(e.id*7+n*3+t.seed)%4}var uh=(e,t=1,n=80)=>({draw:(t,{t:n})=>e(t,n),box:{left:-14,top:-36,width:100,height:110},foot:{x:36,y:64},moods:{idle:t},tile:n,rim:!1}),dh=(e,t,n,r)=>ah(id(e,t,n,r));function fh(e,t,n,r){let i=e.getContext(`2d`);i.clearRect(0,0,e.width,e.height);let a=r?81:58.5,o=e.width/a,s=64-a/2,c=r?24:49;i.save(),i.scale(o,o),i.translate(-s,-c),dh(t,n,r,!1).draw(new fc(i,o),{mood:`idle`,t:0}),i.restore()}function ph(e){let t=e.getContext(`2d`),n=e.width/58.5;t.clearRect(0,0,e.width,e.height),t.save(),t.scale(n,n),t.translate(-6.75,-15.75),Cf(new fc(t,n),0),t.restore()}var mh=class{element=q(`dialog`);closed=null;constructor(){this.element.addEventListener(`close`,()=>{if(this.element.open)return;let e=this.closed;this.closed=null,e?.()}),this.element.addEventListener(`cancel`,e=>{this.element.dataset.stay&&e.preventDefault()}),this.element.addEventListener(`click`,e=>{e.target===this.element&&!this.element.dataset.stay&&this.close()})}get isOpen(){return this.element.open}open(e,{stay:t=!1,name:n=``,label:r=``,closed:i=null}={}){let a=this.element.open&&n!==``&&this.element.dataset.page===n?this.element.scrollTop:0;this.closed=i,this.element.dataset.page=n,t?this.element.dataset.stay=`yes`:delete this.element.dataset.stay,this.element.setAttribute(`aria-label`,r),this.element.replaceChildren(e),this.element.open||(this.element.showModal(),document.activeElement?.matches(`.cross`)&&this.element.querySelector(`button:enabled:not(.cross)`)?.focus()),this.element.scrollTop=a}close(){this.element.open&&this.element.close()}},hh=(e,t,n=null)=>q(`div`,{class:`page-top`},q(`h2`,{},e),n,q(`button`,{class:`cross`,label:`Close`,onclick:t},`×`));function gh(e){return q(`dl`,{class:`marks`},Object.keys(d).map(t=>q(`div`,{class:`mark`,title:d[t].text},q(`dt`,{},d[t].name),q(`dd`,{class:`mark-boxes`,"aria-hidden":`true`},Array.from({length:Math.max(7,e[t])},(n,r)=>q(`i`,{class:r<e[t]?`is-on`:``}))),q(`output`,{},String(e[t])))))}var _h=({what:e,foil:t})=>{if(e===`polybag`)return`Sealed bag`;let{name:n}=ve(e)?a[e]:O[e];return t?`${n}, foil cover`:n},vh=({what:e,foil:t})=>e===`polybag`?`Could be anything. Could be $${k.prize}. Could be a card you already have.`:t?`Exactly the same thing. Shiny.`:(ve(e)?a[e]:O[e]).text,yh=e=>e.startsWith(`Rare `)?[q(`em`,{},`Rare`),e.slice(4)]:[e],bh=e=>`${e}${e===1?`st`:e===2?`nd`:e===3?`rd`:`th`}`;function xh({state:e,place:t,name:n,sign:r,again:i,ascend:a,leave:o}){let{player:s}=e,c=e.status===`won`,{lines:l,total:u}=Eo(e),d=Math.max(.05,s.bought*.05).toFixed(2);return q(`div`,{class:`page end ${c?`end-won`:`end-lost`}`},q(`h2`,{},c?`Your letter, in full`:`Returned to sender`),c?q(`p`,{class:`said`},`Dear Wizard, I have read every issue twice. I climbed up to say so. Your price guide is wrong about nearly everything. Yours,`):q(`p`,{},`${Sh(e.beatenBy)?v[e.beatenBy].beatsYou:`You were thrown out.`} You got as far as ${Ch(e)}, and it was ${wo(e.turn)}.`),q(`label`,{class:`sign`},c?null:`Signed`,sm(n,r)),q(`p`,{},`You spent $${s.spent} on the way up. Guide value today: $${d}.`),q(`table`,{class:`score`},q(`tbody`,{},l.map(({what:e,points:t})=>q(`tr`,{},q(`td`,{},e),q(`td`,{},t.toLocaleString(`en`))))),q(`tfoot`,{},e.volume>1?q(`tr`,{},q(`td`,{},`Volume ${e.volume}`),q(`td`,{},`times ${e.volume}`)):null,e.banked>0?q(`tr`,{},q(`td`,{},`From the volume before`),q(`td`,{},e.banked.toLocaleString(`en`))):null,q(`tr`,{class:`total`},q(`td`,{},t?`Total, ${bh(t)} in the top ten`:`Total`),q(`td`,{},u.toLocaleString(`en`))))),c?q(`div`,{class:`offer-climb`},q(`p`,{},`They have made you a Wizard. There is a harder tower next door, and your score goes with you.`),cm(`Climb again as a Wizard`,a,`button-main`)):null,q(`div`,{class:`row`},cm(c?`Start over`:`Try again`,i,c?``:`button-main`),cm(`Back to the cover`,o)))}var Sh=e=>e!==null&&e in v,Ch=e=>{let{name:t}=M[e.floor-1];return t.startsWith(`The `)?`the ${t.slice(4)}`:t};function wh(e,t){return q(`div`,{class:`page top-ten`},hh(`Top ten Readers`,t),e.length===0?q(`p`,{},`Nobody has made the list yet. Climb a floor or two and sign your name.`):q(`ol`,{},e.map((e,t)=>{let n=q(`canvas`);return n.width=n.height=110,fh(n,e.look,e.kind,e.hat),q(`li`,{},q(`b`,{},String(t+1)),n,q(`div`,{},q(`strong`,{},e.name||`The Reader`),q(`p`,{},`${p[e.kind].name}. ${e.won?`Got the letter printed`:`Thrown out of floor ${e.floor}`}${e.volume>1?`, volume ${e.volume}`:``}.`)),q(`span`,{class:`points`},e.score.toLocaleString(`en`)))})),cm(`Close`,t,`button-main`))}function Th(e){return q(`div`,{class:`page`},hh(`How to play`,e),q(`p`,{},`You are 13. You have sent Wizard magazine 31 letters, in envelopes you drew on yourself, and they have printed none of it. This has to be a conspiracy. Take letter 32 to the Editor-in-Chief on floor ${M.length} yourself, and make sure it gets published.`),q(`p`,{},`This is a simplified traditional roguelike. Nothing moves until you do. You can move or attack any adjacent space, even diagonally past a corner, and so can the staff. Defeating them earns you money, and there is a speculator near the stairs on nearly every floor who will take it off you. Everything you buy makes future purchases cost more.`),q(`p`,{},`If the floor under you is striped, move. Something is about to land there.`),q(`h3`,{},`On a phone or tablet`),q(`p`,{},`Tap where you want to go, or swipe any of eight ways and hold to keep walking. Tap an enemy to aim, and again to go for it. The magnifying glass tells you about the next thing you tap. What there is to know about whoever you are aiming at is at the top. Hold a comic or anything in your backpack to read what it does.`),q(`h3`,{},`On a keyboard`),q(`dl`,{class:`keys`},[[`Arrow keys or WASD`,`Walk. Walk into something to hit it. Hold two at once to go diagonally.`],[`Y, U, B and N`,`Walk diagonally with one key. So do 7, 9, 1 and 3 on a number pad.`],[`X`,`Do the next thing: explore, attack, wait, shop or climb.`],[`R`,`Resume whatever was interrupted.`],[`I`,`Inspect. Then point at anything to read about it.`],[`1 to 5`,`Use a power. 1 is your own. The rest you have to find.`],[`6 to 9`,`Use something from your backpack.`],[`E`,`Aim at the next enemy, and read about them. Pointing at one with the mouse works too.`],[`Space`,`Wait a turn.`],[`C`,`Your report card.`],[`G`,`Switch between Graphical mode and ASCII mode.`],[`M`,`Sound on or off.`],[`Escape`,`Menu.`]].map(([e,t])=>q(`div`,{},q(`dt`,{},e),q(`dd`,{},t)))),q(`h3`,{},`With a gamepad`),q(`p`,{},`The stick or the cross walks. A does the next thing, B waits, Y aims. LB and RB pick a power or something from your backpack, and X uses it. The right trigger resumes whatever was interrupted.`),cm(`Close`,e,`button-main`))}var Eh={fight:`Wait`,explore:`Explore`,shop:`Go shopping`,climb:`Go upstairs`},eg=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h11v11H4zM15 15l6 6"/></svg>`,tg=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,ng=class{element;face=q(`canvas`);name=q(`b`,{class:`who-name`});money=q(`b`);place=q(`span`);nerve=this.gauge(`hp`,rr.hp.name);mana=this.gauge(`mana`,rr.mana.name);boss=this.gauge(`boss`,``);foe={element:q(`section`,{class:`foe`,label:`What this is`}),face:q(`canvas`),health:this.gauge(`foe`,``),hits:q(`b`),hint:q(`p`),notes:q(`span`,{class:`foe-notes`}),shows:``};log=q(`div`,{class:`log`,"aria-live":`polite`});shelf=m(`subscriber`);spells;items=new Map;go;resume;inspect;dock;tip=q(`div`,{class:`tip`,"aria-hidden":`true`});looks=``;chosen=-1;constructor(e){this.go=q(`button`,{class:`go`,onclick:()=>e.go()}),this.resume=q(`button`,{class:`go resume`,title:`Carry on with what you were doing (R)`,onclick:()=>e.resume()},`Resume`),this.inspect=q(`button`,{class:`square inspect`,label:`Inspect`,title:`Inspect: then point at anything (I)`,"aria-pressed":`false`,onclick:()=>e.inspect()}),this.inspect.innerHTML=eg,this.spells=this.shelf.map((t,n)=>this.slot(String(n+1),`slot-cost`,()=>e.cast(this.shelf[n]),()=>_r[this.shelf[n]])),o.forEach((t,n)=>this.items.set(t,this.slot(String(n+6),``,()=>e.use(t),()=>a[t]))),this.face.width=this.face.height=160;let{foe:t}=this;t.face.width=t.face.height=112,t.element.hidden=!0,t.element.append(t.face,q(`div`,{class:`foe-lines`},t.health.element,q(`p`,{},t.hits,` `,t.notes),t.hint));let n=q(`button`,{class:`square`,label:`Menu`,onclick:()=>e.menu()});n.innerHTML=tg;let r=e=>q(`div`,{class:`windows`},[...e].map(e=>e.button));this.dock=q(`div`,{class:`dock`},r(this.spells),r(this.items.values()),q(`div`,{class:`orders`},this.inspect,this.resume,this.go)),this.element=q(`div`,{class:`hud`},q(`div`,{class:`vitals`},q(`button`,{class:`who`,title:rr.sheet.name,onclick:()=>e.report()},this.face,q(`span`,{class:`who-lines`},q(`span`,{class:`who-top`},this.name,this.money),this.nerve.element,this.mana.element,q(`span`,{class:`where`},this.place))),this.boss.element,t.element),q(`div`,{class:`corner-buttons`},n),this.log,this.dock),this.tip.hidden=!0,this.element.append(this.tip)}gauge(e,t){let n=q(`i`),r=q(`span`,{},t),i=q(`span`);return{element:q(`span`,{class:`gauge gauge-${e}`},n,q(`b`,{},r,i)),fill:n,label:r,amount:i}}slot(e,t,n,r){let i=q(`span`,{class:`slot-picture`}),a=q(`span`,{class:`slot-count`}),o=q(`button`,{class:`slot ${t}`},i,a,q(`span`,{class:`slot-key`,"aria-hidden":`true`},e)),s=0,c=!1,l=()=>{clearTimeout(s),this.tip.hidden=!0};o.addEventListener(`pointerdown`,()=>{c=!1,s=window.setTimeout(()=>{c=!0;let{name:e,text:t}=r();this.tip.replaceChildren(q(`b`,{},e),t),this.tip.hidden=!1},380)});for(let e of[`pointerup`,`pointerleave`,`pointercancel`])o.addEventListener(e,l);return o.addEventListener(`contextmenu`,e=>e.preventDefault()),o.addEventListener(`click`,()=>{c||n(),c=!1}),{button:o,picture:i,count:a,shows:``}}update(e,{shopped:t,picked:n,canResume:r}){let{player:i}=e,o=`${e.look} ${i.kind} ${i.hat} ${i.cape}`;o!==this.looks&&(this.looks=o,fh(this.face,e.look,i.kind,i.hat)),this.name.textContent=R(e),this.money.textContent=`$${i.money}`,this.place.textContent=`${e.volume>1?`Vol. ${e.volume}, `:``}${e.floor}. ${M[e.floor-1].name}`;let s=Se(i);this.fill(this.nerve,i.hp,s),this.nerve.element.classList.toggle(`is-low`,i.hp<=s*.3),this.fill(this.mana,i.mana,Ce(i));let c=e.monsters.find(e=>e.kind===`gareb`||e.kind===`todd`&&!e.dormant);this.boss.element.hidden=!c,c&&(this.boss.label.textContent=v[c.kind].name,this.fill(this.boss,c.hp,c.maxHp)),this.shelf=m(i.kind);for(let[t,n]of this.spells.entries()){let r=this.shelf[t],a=i.spells.includes(r),o=i.second.includes(r),s=hn(e,r);this.show(n,a?`${r} ${o}`:``,()=>Cm(o?`second-${r}`:r,54));let c=i.struck[r]??0;n.count.textContent=String(s),n.count.hidden=!a,n.button.disabled=!a,n.button.classList.toggle(`is-out`,a&&i.mana<s),n.button.classList.toggle(`is-struck`,a&&c>0),n.button.classList.toggle(`is-missing`,!a);let{name:l,text:u}=a&&o?Ee(`second-${r}`):_r[r],d=a?`${l}, takes ${s} imagination. ${_r[r].text}${o?` ${u}`:``}${c>0?` Crossed out for ${c} more turns.`:``}`:`A comic you have not found yet`;n.button.setAttribute(`aria-label`,d),n.button.title=d}for(let[e,t]of this.items){let n=i.items[e];this.show(t,e,()=>Cm(e,50)),t.count.textContent=String(n),t.button.disabled=n<1,t.button.classList.toggle(`is-out`,n<1);let r=`${a[e].name}, ${n} left. ${a[e].text}`;t.button.setAttribute(`aria-label`,r),t.button.title=r}let l=dr(e,t),u=l===`fight`&&pr(e,n)!==void 0;this.go.textContent=u?`Attack`:l?Eh[l]:`Explore`,this.go.dataset.chore=u?`attack`:l??``,this.resume.hidden=!r,this.go.disabled=l===null}study(e,t){let{foe:n}=this,r=t&&er(e,t);if(n.element.hidden=!r,n.element.classList.remove(`is-thing`,`has-no-face`),this.boss.element.classList.toggle(`is-told`,!!r&&(En(t.kind)||t.kind===`todd`&&!t.dormant)),!r)return;let i=`${t.kind} ${lh(t,e)}`;i!==n.shows&&(n.shows=i,function(e,t,n){let r=e.getContext(`2d`),i=e.width/112;r.clearRect(0,0,e.width,e.height),r.save(),r.scale(i,i),r.translate(-8,-20),ch(t,n).draw(new fc(r,i),{mood:`idle`,t:0}),r.restore()}(n.face,t.kind,lh(t,e))),n.health.label.textContent=r.name,this.fill(n.health,r.hp,r.maxHp);let[a,o]=r.hits;n.hits.textContent=`Hits for ${a===o?a:`${a} to ${o}`}.`,n.hint.textContent=r.hint,n.notes.textContent=r.notes.join(` `)}explain({name:e,text:t,icon:n}){let{foe:r}=this;r.element.hidden=!1,r.element.classList.add(`is-thing`),r.element.classList.toggle(`has-no-face`,!n),this.boss.element.classList.remove(`is-told`),r.shows=``,n&&function(e,t){let n=e.getContext(`2d`),r=e.width/96;n.clearRect(0,0,e.width,e.height),n.save(),n.scale(r,r),n.translate(12,8),vf(t)(new fc(n,r),0),n.restore()}(r.face,n),r.hits.textContent=e,r.notes.textContent=``,r.hint.textContent=t}set inspecting(e){this.inspect.setAttribute(`aria-pressed`,String(e))}fill(e,t,n){e.element.style.setProperty(`--share`,String(n>0?Math.max(0,t/n):0)),e.amount.textContent=`${t}/${n}`}show(e,t,n){e.shows!==t&&(e.shows=t,e.picture.replaceChildren(t?n():``))}choose(e){let t=[...this.spells,...this.items.values()];t[this.chosen]?.button.classList.remove(`is-chosen`),this.chosen=(Math.max(this.chosen,e>0?-1:0)+e+t.length)%t.length,t[this.chosen].button.classList.add(`is-chosen`)}useChosen(){this.chosen<0&&this.choose(1),[...this.spells,...this.items.values()][this.chosen].button.click()}tell(e){if(e.length!==0){for(let e of this.log.children)e.classList.add(`is-old`);for(this.log.append(...e.map(e=>q(`p`,{},e)));this.log.childElementCount>4;)this.log.firstElementChild.remove()}}clear(){this.log.replaceChildren()}covers(){let e=this.element.getBoundingClientRect(),t=this.element.querySelector(`.who`).getBoundingClientRect();return{top:t.width>e.width*.6?t.bottom-e.top:0,bottom:Math.max(0,e.bottom-this.dock.getBoundingClientRect().top)}}},rg={width:300,height:330},ig={width:300,height:420},ag=[`issue`,`ghost`],og=Object.keys(v).filter(e=>!ag.includes(e)&&![`gareb`,`variant`,`todd`].includes(e));function sg(e){let t=Tc(e+1),n=[];for(let e=0;e<ig.height;e+=30)for(let r=0;r<ig.width;r+=30){let i={x:r+Math.floor(t()*30),y:e+Math.floor(t()*30)},a=t();a<.12||(a<.62?n.push({...i,size:1,colour:`#7f9bd8`}):a<.84?n.push({...i,size:1,colour:`#e8efff`}):a<.95?n.push({...i,size:2,colour:`#e8efff`}):n.push({...i,size:3,colour:`#ffe9a8`}))}return n}var cg=`#0e1833`,lg=`#24365f`,ug=`#ffd23f`,dg=300,fg=15;function pg(e,t,n,r){let{width:i,height:a}=rg,o=e.width/i,s=e.getContext(`2d`);s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,e.width,e.height),s.save(),s.scale(o,o);let c=new fc(s,o);(function(e,t){let n=Tc(7),r=Tc(t+2);for(let[t,i,a,o]of[[`#1d2f5e`,70,128,34],[`#182650`,34,86,28]])for(let s=-12;s<306;){let c=o*(.7+n()*.7),l=dg-i-n()*(a-i);e.fill(wc(s,l,c,dg-l),t);for(let t=l+6;t<286;t+=8)for(let n=4;n<c-5;n+=7)r()<.13&&e.fill(wc(s+n,t,3,3.6),`#c9a13f`);s+=c+1.4}})(c,r),function(e,t){let n=`#4f76c4`,r=`#2b4687`,i=M[0].half,a=Tc(t+3),o=dg;M.forEach(({half:t},s)=>{let c=t/i,l=106*c,u=30*c,d=126+(106-l)/2;if(o=dg-(s+1)*fg,e.fill(wc(d,o,l,15.4),n),e.fill(wc(d+l,o,u,15.4),r),e.fill(wc(d,o,l,2.2),`#86a8e6`),e.fill(wc(d+l,o,u,2.2),`#3c5ba6`),s===M.length-1){e.fill(wc(d+5,o+4.4,l-10,9),`#e2432b`);let t=d+l*.6;e.fill(`M${t-6.6} ${o+13.4} C${t-6.6} ${o+9} ${t-3} ${o+8.6} ${t} ${o+8.6} C${t+3} ${o+8.6} ${t+6.6} ${o+9} ${t+6.6} ${o+13.4} Z`,cg),e.fill(e.circle(t,o+6.6,2.4),cg)}else if(s===0){e.fill(wc(d+6,o+5,l-12,10),`#ffe9a8`);for(let t=1;t<5;t++)e.fill(wc(d+6+(l-12)/5*t-.8,o+5,1.6,10),n);e.fill(wc(d+l/2-17,o+1,34,5.4),`#e2432b`),e.text(`NO KIDS`,d+l/2,o+4,4.4,oc)}else{for(let t=0;t<7;t++){let n=(l-8)/7;e.fill(wc(d+4+t*n+1.5,o+4.4,n-3,7.6),a()<.5?ug:lg)}for(let t=0;t<2;t++){let n=(u-4)/2;e.fill(wc(d+l+2+t*n+1.4,o+4.4,n-2.8,7.6),a()<.36?`#d9a83a`:`#1a2a52`)}}});for(let[t,n]of[[-26,-14],[26,14]])e.line(`M${186+t} ${o} L${186+n} ${o-15}`,3,r);e.line(`M162 ${o-5} H210`,3,r),e.at(186,o-9,0,()=>e.at(-36,-66,0,()=>gf(e,0)),.8)}(c,r),c.fill(wc(0,dg,i,14),`#6f86bd`),c.fill(wc(0,314,i,3),`#4a62a0`),c.fill(wc(0,317,i,20),`#1a2850`),s.restore();let l=(e,t,n,r,c=!1,l=0)=>mc(s,0,0,i,a,o,i=>i.at(t,n,l,()=>i.at(-64,-126,0,()=>e(i)),c?-r:r,r),{ink:0,paper:0}),[u,d,f]=function(e){let t=Tc(e),n=Math.floor(t()*og.length),r=(n+1+Math.floor(t()*(og.length-1)))%og.length;return[ag[Math.floor(t()*ag.length)],og[n],og[r]]}(r);l(e=>uf[u](e,{mood:`act`,t:.4}),256,206,.8,!0),l(e=>uf[d](e,{mood:`idle`,t:.2}),262,314,1.1,!0),l(e=>uf[f](e,{mood:`idle`,t:.1}),206,320,1.05,!0);let p=n===`random`?Cc(id(t,`subscriber`,!1,!1),()=>[20,33,63]):id(t,n,n===`wizard`,!1);l(e=>p(e,{mood:`idle`,t:0}),78,324,2.3),n===`random`&&l(e=>Cf(e,0),116,281,1.5)}var mg=`http://www.w3.org/2000/svg`,hg=[3,1,1,2,1,3,2,1,1,1,2,3,1,2,1,1,3,1,2,2,1,1,3,1,1,2,1,3],gg=1e3,_g=1001,vg=1002,yg=1003,bg=1004,xg=1005,Sg=1006,Cg=1007,wg=1008,Tg=1009,Eg=1010,e_=1011,t_=1012,n_=1013,r_=1014,i_=1015,a_=1016,o_=1017,s_=1018,c_=1020,l_=35902,u_=35899,d_=1021,f_=1022,p_=1023,m_=1026,h_=1027,g_=1028,__=1029,v_=1030,y_=1031,b_=1033,x_=33776,S_=33777,C_=33778,w_=33779,T_=35840,E_=35841,e1=35842,t1=35843,n1=36196,r1=37492,i1=37496,a1=37488,o1=37489,s1=37490,c1=37491,l1=37808,u1=37809,d1=37810,f1=37811,p1=37812,m1=37813,h1=37814,g1=37815,_1=37816,v1=37817,y1=37818,b1=37819,x1=37820,S1=37821,C1=36492,w1=36494,T1=36495,E1=36283,e0=36284,t0=36285,n0=36286,r0=2300,i0=2301,a0=2302,o0=2303,s0=2400,c0=2401,l0=2402,u0=3200,d0=`srgb`,f0=`srgb-linear`,p0=`linear`,m0=`srgb`,h0=7680,g0=35044,_0=35048,v0=2e3;function y0(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var b0={};function x0(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function S0(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function J(...e){e=S0(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Y(...e){e=S0(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function C0(...e){let t=e.join(` `);t in b0||(b0[t]=!0,J(...e))}var w0={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},T0=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},E0=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ev=Math.PI/180,tv=180/Math.PI;function nv(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(E0[e&255]+E0[e>>8&255]+E0[e>>16&255]+E0[e>>24&255]+`-`+E0[t&255]+E0[t>>8&255]+`-`+E0[t>>16&15|64]+E0[t>>24&255]+`-`+E0[n&63|128]+E0[n>>8&255]+`-`+E0[n>>16&255]+E0[n>>24&255]+E0[r&255]+E0[r>>8&255]+E0[r>>16&255]+E0[r>>24&255]).toLowerCase()}function rv(e,t,n){return Math.max(t,Math.min(n,e))}function iv(e,t,n){return(1-n)*e+n*t}function av(e){return 2**Math.floor(Math.log2(e))}function ov(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var sv=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rv(this.x,e.x,t.x),this.y=rv(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rv(this.x,e,t),this.y=rv(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rv(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rv(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cv=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:J(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rv(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rv(this.x,e.x,t.x),this.y=rv(this.y,e.y,t.y),this.z=rv(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rv(this.x,e,t),this.y=rv(this.y,e,t),this.z=rv(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rv(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lv.copy(this).projectOnVector(e),this.sub(lv)}reflect(e){return this.sub(lv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rv(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lv=new X,uv=new cv,Z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return C0(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dv.makeScale(e,t)),this}rotate(e){return C0(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dv.makeRotation(-e)),this}translate(e,t){return C0(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dv.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dv=new Z,fv=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pv=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mv=function(){let e={enabled:!0,workingColorSpace:f0,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hv(e.r),e.g=hv(e.g),e.b=hv(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gv(e.r),e.g=gv(e.g),e.b=gv(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?p0:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[f0]:{primaries:t,whitePoint:r,transfer:p0,toXYZ:fv,fromXYZ:pv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:d0},outputColorSpaceConfig:{drawingBufferColorSpace:d0}},[d0]:{primaries:t,whitePoint:r,transfer:m0,toXYZ:fv,fromXYZ:pv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:d0}}}),e}();function hv(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gv(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _v,vv=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_v===void 0&&(_v=y0(`canvas`)),_v.width=e.width,_v.height=e.height;let t=_v.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_v}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=y0(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hv(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hv(t[e]/255)*255):t[e]=hv(t[e]);return{data:t,width:e.width,height:e.height}}return J(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yv=0,bv=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=nv(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xv(r[t].image)):e.push(xv(r[t]))}else e=xv(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xv(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(J(`Texture: Unable to serialize Texture.`),{})}var Sv=0,Cv=new X,wv=class e extends T0{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_g,i=_g,a=Sg,o=wg,s=p_,c=Tg,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=nv(),this.name=``,this.source=new bv(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new sv(0,0),this.repeat=new sv(1,1),this.center=new sv(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cv).x}get height(){return this.source.getSize(Cv).y}get depth(){return this.source.getSize(Cv).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){J(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gg:e.x-=Math.floor(e.x);break;case _g:e.x=e.x<0?0:1;break;case vg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gg:e.y-=Math.floor(e.y);break;case _g:e.y=e.y<0?0:1;break;case vg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wv.DEFAULT_IMAGE=null,wv.DEFAULT_MAPPING=300,wv.DEFAULT_ANISOTROPY=1;var Tv=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rv(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rv(this.x,e.x,t.x),this.y=rv(this.y,e.y,t.y),this.z=rv(this.z,e.z,t.z),this.w=rv(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rv(this.x,e,t),this.y=rv(this.y,e,t),this.z=rv(this.z,e,t),this.w=rv(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rv(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ev=class extends T0{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sg,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tv(0,0,e,t),this.scissorTest=!1,this.viewport=new Tv(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wv({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sg,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bv(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ey=class extends Ev{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ty=class extends wv{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yg,this.minFilter=yg,this.wrapR=_g,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ny=class extends wv{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yg,this.minFilter=yg,this.wrapR=_g,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ry=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/iy.setFromMatrixColumn(e,0).length(),i=1/iy.setFromMatrixColumn(e,1).length(),a=1/iy.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oy,e,sy)}lookAt(e,t,n){let r=this.elements;return uy.subVectors(e,t),uy.lengthSq()===0&&(uy.z=1),uy.normalize(),cy.crossVectors(n,uy),cy.lengthSq()===0&&(Math.abs(n.z)===1?uy.x+=1e-4:uy.z+=1e-4,uy.normalize(),cy.crossVectors(n,uy)),cy.normalize(),ly.crossVectors(uy,cy),r[0]=cy.x,r[4]=ly.x,r[8]=uy.x,r[1]=cy.y,r[5]=ly.y,r[9]=uy.y,r[2]=cy.z,r[6]=ly.z,r[10]=uy.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=iy.set(r[0],r[1],r[2]).length(),o=iy.set(r[4],r[5],r[6]).length(),s=iy.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ay.copy(this);let c=1/a,l=1/o,u=1/s;return ay.elements[0]*=c,ay.elements[1]*=c,ay.elements[2]*=c,ay.elements[4]*=l,ay.elements[5]*=l,ay.elements[6]*=l,ay.elements[8]*=u,ay.elements[9]*=u,ay.elements[10]*=u,t.setFromRotationMatrix(ay),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=v0,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=v0,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},iy=new X,ay=new ry,oy=new X(0,0,0),sy=new X(1,1,1),cy=new X,ly=new X,uy=new X,dy=new ry,fy=new cv,py=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rv(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rv(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rv(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rv(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rv(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rv(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:J(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dy,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fy.setFromEuler(this),this.setFromQuaternion(fy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};py.DEFAULT_ORDER=`XYZ`;var my=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hy=0,gy=new X,_y=new cv,vy=new ry,yy=new X,by=new X,xy=new X,Sy=new cv,Cy=new X(1,0,0),wy=new X(0,1,0),Ty=new X(0,0,1),Ey={type:`added`},e2={type:`removed`},t2={type:`childadded`,child:null},n2={type:`childremoved`,child:null},r2=!0,i2=!0,a2=class e extends T0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=nv(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new py,r=new cv,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ry},normalMatrix:{value:new Z}}),this.matrix=new ry,this.matrixWorld=new ry,this.matrixAutoUpdate=r2,this.matrixWorldAutoUpdate=i2,this.matrixWorldNeedsUpdate=!1,this.layers=new my,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _y.setFromAxisAngle(e,t),this.quaternion.multiply(_y),this}rotateOnWorldAxis(e,t){return _y.setFromAxisAngle(e,t),this.quaternion.premultiply(_y),this}rotateX(e){return this.rotateOnAxis(Cy,e)}rotateY(e){return this.rotateOnAxis(wy,e)}rotateZ(e){return this.rotateOnAxis(Ty,e)}translateOnAxis(e,t){return gy.copy(e).applyQuaternion(this.quaternion),this.position.add(gy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cy,e)}translateY(e){return this.translateOnAxis(wy,e)}translateZ(e){return this.translateOnAxis(Ty,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vy.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yy.copy(e):yy.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),by.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vy.lookAt(by,yy,this.up):vy.lookAt(yy,by,this.up),this.quaternion.setFromRotationMatrix(vy),r&&(vy.extractRotation(r.matrixWorld),_y.setFromRotationMatrix(vy),this.quaternion.premultiply(_y.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Y(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ey),t2.child=e,this.dispatchEvent(t2),t2.child=null):Y(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e2),n2.child=e,this.dispatchEvent(n2),n2.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vy.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vy.multiply(e.parent.matrixWorld)),e.applyMatrix4(vy),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ey),t2.child=e,this.dispatchEvent(t2),t2.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(by,e,xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(by,Sy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return C0(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),r2}static set DEFAULT_MATRIX_AUTO_UPDATE(e){C0(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),r2=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return C0(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),i2}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){C0(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),i2=e}};a2.DEFAULT_UP=new X(0,1,0);var o2=class extends a2{constructor(){super(),this.isGroup=!0,this.type=`Group`}},s2={type:`move`},c2=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new o2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new o2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new o2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new o2;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l2={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},u2={h:0,s:0,l:0},d2={h:0,s:0,l:0};function f2(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var p2=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=d0){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mv.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mv.workingColorSpace){return this.r=e,this.g=t,this.b=n,mv.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mv.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=rv(t,0,1),n=rv(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=f2(i,r,e+1/3),this.g=f2(i,r,e),this.b=f2(i,r,e-1/3)}return mv.colorSpaceToWorking(this,r),this}setStyle(e,t=d0){function n(t){t!==void 0&&parseFloat(t)<1&&J(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:J(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);J(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=d0){let n=l2[e.toLowerCase()];return n===void 0?J(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hv(e.r),this.g=hv(e.g),this.b=hv(e.b),this}copyLinearToSRGB(e){return this.r=gv(e.r),this.g=gv(e.g),this.b=gv(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=d0){return mv.workingToColorSpace(m2.copy(this),e),Math.round(rv(m2.r*255,0,255))*65536+Math.round(rv(m2.g*255,0,255))*256+Math.round(rv(m2.b*255,0,255))}getHexString(e=d0){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mv.workingColorSpace){mv.workingToColorSpace(m2.copy(this),t);let n=m2.r,r=m2.g,i=m2.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mv.workingColorSpace){return mv.workingToColorSpace(m2.copy(this),t),e.r=m2.r,e.g=m2.g,e.b=m2.b,e}getStyle(e=d0){mv.workingToColorSpace(m2.copy(this),e);let t=m2.r,n=m2.g,r=m2.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(u2),this.setHSL(u2.h+e,u2.s+t,u2.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(u2),e.getHSL(d2),u2.s===0&&(u2.h=d2.h),d2.s===0&&(d2.h=u2.h);let n=iv(u2.h,d2.h,t),r=iv(u2.s,d2.s,t),i=iv(u2.l,d2.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},m2=new p2;p2.NAMES=l2;var h2=class extends a2{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new py,this.environmentIntensity=1,this.environmentRotation=new py,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},g2=new X,_2=new X,v2=new X,y2=new X,b2=new X,x2=new X,S2=new X,C2=new X,w2=new X,T2=new X,E2=new Tv,e4=new Tv,t4=new Tv,n4=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),g2.subVectors(e,t),r.cross(g2);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){g2.subVectors(r,t),_2.subVectors(n,t),v2.subVectors(e,t);let a=g2.dot(g2),o=g2.dot(_2),s=g2.dot(v2),c=_2.dot(_2),l=_2.dot(v2),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,y2)!==null&&y2.x>=0&&y2.y>=0&&y2.x+y2.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,y2)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,y2.x),s.addScaledVector(a,y2.y),s.addScaledVector(o,y2.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return E2.setScalar(0),e4.setScalar(0),t4.setScalar(0),E2.fromBufferAttribute(e,t),e4.fromBufferAttribute(e,n),t4.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(E2,i.x),a.addScaledVector(e4,i.y),a.addScaledVector(t4,i.z),a}static isFrontFacing(e,t,n,r){return g2.subVectors(n,t),_2.subVectors(e,t),g2.cross(_2).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return g2.subVectors(this.c,this.b),_2.subVectors(this.a,this.b),g2.cross(_2).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;b2.subVectors(r,n),x2.subVectors(i,n),C2.subVectors(e,n);let s=b2.dot(C2),c=x2.dot(C2);if(s<=0&&c<=0)return t.copy(n);w2.subVectors(e,r);let l=b2.dot(w2),u=x2.dot(w2);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(b2,a);T2.subVectors(e,i);let f=b2.dot(T2),p=x2.dot(T2);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(x2,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return S2.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(S2,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(b2,a).addScaledVector(x2,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},r4=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(a4.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(a4.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=a4.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,a4):a4.fromBufferAttribute(r,t),a4.applyMatrix4(e.matrixWorld),this.expandByPoint(a4);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),o4.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),o4.copy(e.boundingBox)),o4.applyMatrix4(e.matrixWorld),this.union(o4)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,a4),a4.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(p4),m4.subVectors(this.max,p4),s4.subVectors(e.a,p4),c4.subVectors(e.b,p4),l4.subVectors(e.c,p4),!v4(_4,s4,c4,l4,m4)))return!1;u4.subVectors(c4,s4),d4.subVectors(l4,c4),f4.subVectors(s4,l4);let t=[0,-u4.z,u4.y,0,-d4.z,d4.y,0,-f4.z,f4.y,u4.z,0,-u4.x,d4.z,0,-d4.x,f4.z,0,-f4.x,-u4.y,u4.x,0,-d4.y,d4.x,0,-f4.y,f4.x,0];return v4(t,s4,c4,l4,m4)?(h4.crossVectors(u4,d4),t=[h4.x,h4.y,h4.z],v4(t,s4,c4,l4,m4)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,a4).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(a4).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(i4[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),i4[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),i4[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),i4[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),i4[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),i4[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),i4[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),i4[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(i4)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},i4=[new X,new X,new X,new X,new X,new X,new X,new X],a4=new X,o4=new r4,s4=new X,c4=new X,l4=new X,u4=new X,d4=new X,f4=new X,p4=new X,m4=new X,h4=new X,g4=new X,_4=[1,0,0,0,1,0,0,0,1];function v4(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){g4.fromArray(e,a);let o=i.x*Math.abs(g4.x)+i.y*Math.abs(g4.y)+i.z*Math.abs(g4.z),s=t.dot(g4),c=n.dot(g4),l=r.dot(g4);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var y4=new X,b4=new sv,x4=0,S4=class extends T0{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x4++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=g0,this.updateRanges=[],this.gpuType=i_,this.version=0,this._normalizationScale=e===void 0?void 0:ov(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)b4.fromBufferAttribute(this,t),b4.applyMatrix3(e),this.setXY(t,b4.x,b4.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)y4.fromBufferAttribute(this,t),y4.applyMatrix3(e),this.setXYZ(t,y4.x,y4.y,y4.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)y4.fromBufferAttribute(this,t),y4.applyMatrix4(e),this.setXYZ(t,y4.x,y4.y,y4.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)y4.fromBufferAttribute(this,t),y4.applyNormalMatrix(e),this.setXYZ(t,y4.x,y4.y,y4.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)y4.fromBufferAttribute(this,t),y4.transformDirection(e),this.setXYZ(t,y4.x,y4.y,y4.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ov(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ov(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},C4=class extends S4{constructor(e,t,n){super(new Uint16Array(e),t,n)}},w4=class extends S4{constructor(e,t,n){super(new Uint32Array(e),t,n)}},T4=class extends S4{constructor(e,t,n){super(new Float32Array(e),t,n)}},E4=new r4,e3=new X,t3=new X,n3=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?E4.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;e3.subVectors(e,this.center);let t=e3.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(e3,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(t3.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(e3.copy(e.center).add(t3)),this.expandByPoint(e3.copy(e.center).sub(t3)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r3=0,i3=new ry,a3=new a2,o3=new X,s3=new r4,c3=new r4,l3=new X,u3=new X,d3=new X,f3=class e extends T0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r3++}),this.uuid=nv(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?w4:C4)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return i3.makeRotationFromQuaternion(e),this.applyMatrix4(i3),this}rotateX(e){return i3.makeRotationX(e),this.applyMatrix4(i3),this}rotateY(e){return i3.makeRotationY(e),this.applyMatrix4(i3),this}rotateZ(e){return i3.makeRotationZ(e),this.applyMatrix4(i3),this}translate(e,t,n){return i3.makeTranslation(e,t,n),this.applyMatrix4(i3),this}scale(e,t,n){return i3.makeScale(e,t,n),this.applyMatrix4(i3),this}lookAt(e){return a3.lookAt(e),a3.updateMatrix(),this.applyMatrix4(a3.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(o3).negate(),this.translate(o3.x,o3.y,o3.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new T4(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&J(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new r4);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];s3.setFromBufferAttribute(n),this.morphTargetsRelative?(u3.addVectors(this.boundingBox.min,s3.min),d3.addVectors(this.boundingBox.max,s3.max),this.boundingBox.expandByPoint(u3),this.boundingBox.expandByPoint(d3)):(this.boundingBox.expandByPoint(s3.min),this.boundingBox.expandByPoint(s3.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Y(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new n3);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(s3.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];c3.setFromBufferAttribute(n),this.morphTargetsRelative?(u3.addVectors(s3.min,c3.min),d3.addVectors(s3.max,c3.max),s3.expandByPoint(u3),s3.expandByPoint(d3)):(s3.expandByPoint(c3.min),s3.expandByPoint(c3.max))}s3.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)l3.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(l3));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)l3.fromBufferAttribute(a,t),o&&(o3.fromBufferAttribute(e,t),l3.add(o3)),r=Math.max(r,n.distanceToSquared(l3))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Y(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Y(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new S4(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new sv,p=new sv,m=new sv,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new S4(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)l3.fromBufferAttribute(e,t),l3.normalize(),e.setXYZ(t,l3.x,l3.y,l3.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new S4(a,r,i)}if(this.index===null)return J(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},p3=new X,m3=new X,h3=new Z,g3=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=p3.subVectors(n,t).cross(m3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(p3),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||h3.getNormalMatrix(e),r=this.coplanarPoint(p3).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_3=0,v3=class extends T0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_3++}),this.uuid=nv(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new p2(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=h0,this.stencilZFail=h0,this.stencilZPass=h0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){J(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new p2().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new g3().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new sv().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new sv().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},y3=new X,b3=new X,x3=new X,S3=new X,C3=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,y3)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=y3.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(y3.copy(this.origin).addScaledVector(this.direction,t),y3.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){b3.copy(e).add(t).multiplyScalar(.5),x3.copy(t).sub(e).normalize(),S3.copy(this.origin).sub(b3);let i=e.distanceTo(t)*.5,a=-this.direction.dot(x3),o=S3.dot(this.direction),s=-S3.dot(x3),c=S3.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(b3).addScaledVector(x3,d),f}intersectSphere(e,t){if(e.radius<0)return null;y3.subVectors(e.center,this.origin);let n=y3.dot(this.direction),r=y3.dot(y3)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,y3)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,F=1/w,te=T-ee*D,ne=E-P*D,re=O-ee*A,ie=k-P*A,ae=j-ee*N,I=M-P*N,L=ae*ie-I*re,oe=te*I-ne*ae,se=re*ne-ie*te;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=F*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},w3=class extends v3{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new p2(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new py,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},T3=new ry,E3=new C3,e6=new n3,t6=new X,n6=new X,r6=new X,i6=new X,a6=new X,o6=new X,s6=new X,c6=new sv,l6=new sv,u6=new sv,d6=new Tv,f6=new Tv,p6=new X,m6=new X,h6=class extends a2{constructor(e=new f3,t=new w3){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){f6.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(d6.fromBufferAttribute(a[e],t),o?f6.addScaledVector(d6,r):f6.addScaledVector(d6.sub(n),r))}n.add(f6)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),e6.copy(n.boundingSphere),e6.applyMatrix4(i),E3.copy(e.ray).recast(e.near),e6.containsPoint(E3.origin)===!1&&(E3.intersectSphere(e6,t6)===null||E3.origin.distanceToSquared(t6)>(e.far-e.near)**2)||(T3.copy(i).invert(),E3.copy(e.ray).applyMatrix4(T3),(n.boundingBox===null||E3.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,E3)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=g6(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=g6(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=g6(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=g6(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function g6(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,n6),e.getVertexAttribute(`position`,c,r6),e.getVertexAttribute(`position`,l,i6);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;m6.copy(s),m6.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(m6);return c<n.near||c>n.far?null:{distance:c,point:m6.clone(),object:e}}(e,t,n,r,n6,r6,i6,p6);if(u){let t=new X;n4.getBarycoord(p6,n6,r6,i6,t),i&&(e.getVertexAttribute(`uv`,s,c6),e.getVertexAttribute(`uv`,c,l6),e.getVertexAttribute(`uv`,l,u6),u.uv=new sv().addScaledVector(c6,t.x).addScaledVector(l6,t.y).addScaledVector(u6,t.z)),a&&(e.getVertexAttribute(`uv1`,s,c6),e.getVertexAttribute(`uv1`,c,l6),e.getVertexAttribute(`uv1`,l,u6),u.uv1=new sv().addScaledVector(c6,t.x).addScaledVector(l6,t.y).addScaledVector(u6,t.z)),o&&(e.getVertexAttribute(`normal`,s,a6),e.getVertexAttribute(`normal`,c,o6),e.getVertexAttribute(`normal`,l,s6),u.normal=new X().addScaledVector(a6,t.x).addScaledVector(o6,t.y).addScaledVector(s6,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new X,materialIndex:0};n4.getNormal(n6,r6,i6,n.normal),u.face=n,u.barycoord=t}return u}var _6=class extends wv{constructor(e=null,t=1,n=1,r,i,a,o,s,c=yg,l=yg,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},v6=class extends S4{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},y6=new ry,b6=new ry,x6=[],S6=new r4,C6=new ry,w6=new h6,T6=new n3,E6=class extends h6{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new v6(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,C6)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new r4),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,y6),S6.copy(e.boundingBox).applyMatrix4(y6),this.boundingBox.union(S6)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new n3),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,y6),T6.copy(e.boundingSphere).applyMatrix4(y6),this.boundingSphere.union(T6)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(w6.geometry=this.geometry,w6.material=this.material,w6.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),T6.copy(this.boundingSphere),T6.applyMatrix4(n),e.ray.intersectsSphere(T6)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,y6),b6.multiplyMatrices(n,y6),w6.matrixWorld=b6,w6.raycast(e,x6);for(let e=0,n=x6.length;e<n;e++){let n=x6[e];n.instanceId=i,n.object=this,t.push(n)}x6.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new v6(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _6(new Float32Array(r*this.count),r,this.count,g_,i_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eb=new n3,tb=new sv(.5,.5),nb=new X,rb=class{constructor(e=new g3,t=new g3,n=new g3,r=new g3,i=new g3,a=new g3){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=v0,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eb.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eb.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eb)}intersectsSprite(e){return eb.center.set(0,0,0),eb.radius=.7071067811865476+tb.distanceTo(e.center),eb.applyMatrix4(e.matrixWorld),this.intersectsSphere(eb)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nb.x=r.normal.x>0?e.max.x:e.min.x,nb.y=r.normal.y>0?e.max.y:e.min.y,nb.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nb)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ib=new ry,ab=class e{constructor(){this.coordinateSystem=v0,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ib.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rb),n[e].setFromProjectionMatrix(ib,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rb),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ob=class extends wv{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sb=class extends wv{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cb=class extends wv{constructor(e,t,n=r_,r,i,a,o=yg,s=yg,c,l=m_,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bv(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lb=class extends cb{constructor(e,t=r_,n=301,r,i,a=yg,o=yg,s,c=m_){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ub=class extends wv{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},db=class e extends f3{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new T4(c,3)),this.setAttribute(`normal`,new T4(l,3)),this.setAttribute(`uv`,new T4(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fb=class e extends f3{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new T4(p,3)),this.setAttribute(`normal`,new T4(m,3)),this.setAttribute(`uv`,new T4(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function pb(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hb(i))i.isRenderTargetTexture?(J(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hb(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mb(e){let t={};for(let n=0;n<e.length;n++){let r=pb(e[n]);for(let e in r)t[e]=r[e]}return t}function hb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gb(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mv.workingColorSpace}var _b={clone:pb,merge:mb},vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bb=class extends v3{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vb,this.fragmentShader=yb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pb(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new p2().setHex(r.value);break;case`v2`:this.uniforms[n].value=new sv().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tv().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ry().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xb=class extends bb{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sb=class extends v3{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cb=class extends v3{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wb(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Tb(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eb=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},e8=class extends Eb{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:s0,endingEnd:s0}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case c0:i=e,o=2*t-n;break;case l0:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case c0:a=e,s=2*n-t;break;case l0:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},t8=class extends Eb{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},n8=class extends Eb{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},r8=class extends Eb{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=o8(n,t,g,y,r);i[p]=i8(x,o,_,b,m)}return i}};function i8(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function a8(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function o8(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=i8(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=a8(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var s8=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wb(t,this.TimeBufferType),this.values=wb(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wb(e.times,Array),values:wb(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Tb(e.settings)&&(n.settings={inTangents:wb(e.settings.inTangents,Array),outTangents:wb(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new n8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new t8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new e8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new r8(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case r0:t=this.InterpolantFactoryMethodDiscrete;break;case i0:t=this.InterpolantFactoryMethodLinear;break;case a0:t=this.InterpolantFactoryMethodSmooth;break;case o0:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return J(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return r0;case this.InterpolantFactoryMethodLinear:return i0;case this.InterpolantFactoryMethodSmooth:return a0;case this.InterpolantFactoryMethodBezier:return o0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Tb(this.settings)&&(c8(this.settings.inTangents,e),c8(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Tb(this.settings)&&(l8(this.settings.inTangents,e),l8(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Y(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Y(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Y(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Y(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Y(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===a0,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Tb(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function c8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function l8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}s8.prototype.ValueTypeName=``,s8.prototype.TimeBufferType=Float32Array,s8.prototype.ValueBufferType=Float32Array,s8.prototype.DefaultInterpolation=i0;var u8=class extends s8{constructor(e,t,n){super(e,t,n)}};u8.prototype.ValueTypeName=`bool`,u8.prototype.ValueBufferType=Array,u8.prototype.DefaultInterpolation=r0,u8.prototype.InterpolantFactoryMethodLinear=void 0,u8.prototype.InterpolantFactoryMethodSmooth=void 0;var d8=class extends s8{constructor(e,t,n,r){super(e,t,n,r)}};d8.prototype.ValueTypeName=`color`;var f8=class extends s8{constructor(e,t,n,r){super(e,t,n,r)}};f8.prototype.ValueTypeName=`number`;var p8=class extends Eb{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cv.slerpFlat(i,0,a,c-o,a,c,s);return i}},m8=class extends s8{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new p8(this.times,this.values,this.getValueSize(),e)}};m8.prototype.ValueTypeName=`quaternion`,m8.prototype.InterpolantFactoryMethodSmooth=void 0;var h8=class extends s8{constructor(e,t,n){super(e,t,n)}};h8.prototype.ValueTypeName=`string`,h8.prototype.ValueBufferType=Array,h8.prototype.DefaultInterpolation=r0,h8.prototype.InterpolantFactoryMethodLinear=void 0,h8.prototype.InterpolantFactoryMethodSmooth=void 0;var g8=class extends s8{constructor(e,t,n,r){super(e,t,n,r)}};g8.prototype.ValueTypeName=`vector`;var _8=new X,v8=new cv,y8=new X,b8=class extends a2{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ry,this.projectionMatrix=new ry,this.projectionMatrixInverse=new ry,this.coordinateSystem=v0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_8,v8,y8),y8.x===1&&y8.y===1&&y8.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_8,v8,y8.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_8,v8,y8),y8.x===1&&y8.y===1&&y8.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_8,v8,y8.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},x8=new X,S8=new sv,C8=new sv,w8=class extends b8{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tv*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ev*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tv*2*Math.atan(Math.tan(ev*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){x8.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(x8.x,x8.y).multiplyScalar(-e/x8.z),x8.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(x8.x,x8.y).multiplyScalar(-e/x8.z)}getViewSize(e,t){return this.getViewBounds(e,S8,C8),t.subVectors(C8,S8)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ev*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},T8=class extends b8{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},E8=class extends f3{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ex=-90,tx=1,nx=class extends a2{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new w8(ex,tx,e,t);r.layers=this.layers,this.add(r);let i=new w8(ex,tx,e,t);i.layers=this.layers,this.add(i);let a=new w8(ex,tx,e,t);a.layers=this.layers,this.add(a);let o=new w8(ex,tx,e,t);o.layers=this.layers,this.add(o);let s=new w8(ex,tx,e,t);s.layers=this.layers,this.add(s);let c=new w8(ex,tx,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rx=class extends w8{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ix=RegExp(`[\\[\\]\\.:\\/]`,`g`),ax=`[^\\[\\]\\.:\\/]`,ox=`((?:WC+[\\/:])*)`.replace(`WC`,ax),sx=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ax),cx=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ax),lx=RegExp(`^`+ox+`([^\\[\\]:\\/]+)?`+sx+cx+`$`),ux=[`material`,`materials`,`bones`,`map`],dx=[`__proto__`,`constructor`,`prototype`],fx=class{constructor(e,t,n){let r=n||px.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},px=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ix,``)}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ux.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){J(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(dx.includes(r)||dx.includes(n.objectIndex)||dx.includes(i)||dx.includes(a)){Y(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Y(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Y(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Y(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Y(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Y(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Y(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){Y(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function mx(e,t,n,r){let i=function(e){switch(e){case Tg:case Eg:return{byteLength:1,components:1};case t_:case e_:case a_:return{byteLength:2,components:1};case o_:case s_:return{byteLength:2,components:4};case r_:case n_:case i_:return{byteLength:4,components:1};case l_:case u_:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case d_:return e*t;case g_:case __:return e*t/i.components*i.byteLength;case v_:case y_:return e*t*2/i.components*i.byteLength;case f_:return e*t*3/i.components*i.byteLength;case p_:case b_:return e*t*4/i.components*i.byteLength;case x_:case S_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case C_:case w_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case E_:case t1:return Math.max(e,16)*Math.max(t,8)/4;case T_:case e1:return Math.max(e,8)*Math.max(t,8)/2;case n1:case r1:case a1:case o1:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case i1:case s1:case c1:case l1:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case u1:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case d1:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case f1:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case p1:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case m1:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case h1:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case g1:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _1:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case v1:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case y1:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case b1:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case x1:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case S1:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case C1:case w1:case T1:return Math.ceil(e/4)*Math.ceil(t/4)*16;case E1:case e0:return Math.ceil(e/4)*Math.ceil(t/4)*8;case t0:case n0:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}px.Composite=fx,px.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},px.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},px.prototype.GetterByBindingType=[px.prototype._getValue_direct,px.prototype._getValue_array,px.prototype._getValue_arrayElement,px.prototype._getValue_toArray],px.prototype.SetterByBindingTypeAndVersioning=[[px.prototype._setValue_direct,px.prototype._setValue_direct_setNeedsUpdate,px.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[px.prototype._setValue_array,px.prototype._setValue_array_setNeedsUpdate,px.prototype._setValue_array_setMatrixWorldNeedsUpdate],[px.prototype._setValue_arrayElement,px.prototype._setValue_arrayElement_setNeedsUpdate,px.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[px.prototype._setValue_fromArray,px.prototype._setValue_fromArray_setNeedsUpdate,px.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?J(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hx(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gx(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},_x=class extends ey{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ob(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new db(5,5,5),i=new bb({name:`CubemapFromEquirect`,uniforms:pb(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new h6(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Sg),new nx(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vx=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nx(1,10,null),this._boxMesh=new h6(new db(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yx(e,t,n){return new _x(e,{minFilter:wg,generateMipmaps:t,type:a_,colorSpace:f0,depthBuffer:n})}function bx(e,t,n){return new bb({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xx(e){return bx(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sx(e){return bx(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cx=256,wx=256,Tx=512,Ex=class{constructor(e){this._cubeMapGenerator=new vx(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(av(6/i),16),Cx),o=Math.min(2*a,wx),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yx(a,!1,!1),n.texture.minFilter=Sg);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bx(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(av(n),wx),Tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yx(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new p2(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new sv(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new p2(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new p2(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new p2(0xffffff)},opacity:{value:1},center:{value:new sv(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},e5={basic:{uniforms:mb([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:mb([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new p2(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:mb([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new p2(0)},specular:{value:new p2(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:mb([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new p2(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:mb([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new p2(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:mb([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:mb([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:mb([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:mb([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:mb([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:mb([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:mb([$.common,$.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:mb([$.lights,$.fog,{color:{value:new p2(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};e5.physical={uniforms:mb([e5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new sv(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new p2(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new sv},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new p2(0)},specularColor:{value:new p2(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new sv},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var t5={r:0,b:0,g:0},n5=new ry,r5=new Z;r5.set(-1,0,0,0,1,0,0,0,1);function i5(e,t,n,r,i,a){let o=new p2(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ex(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(t5,gb(e)),n.buffers.color.setClear(t5.r,t5.g,t5.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new h6(new db(1,1,1),new bb({name:`BackgroundCubeMaterial`,uniforms:pb(e5.backgroundCube.uniforms),vertexShader:e5.backgroundCube.vertexShader,fragmentShader:e5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n5.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(r5),l.material.toneMapped=mv.getTransfer(i.colorSpace)!==m0,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new h6(new fb(2,2),new bb({name:`BackgroundMaterial`,uniforms:pb(e5.background.uniforms),vertexShader:e5.background.vertexShader,fragmentShader:e5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mv.getTransfer(i.colorSpace)!==m0,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function a5(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function o5(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function s5(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(J(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&J(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function c5(e){let t=this,n=null,r=0,i=!1,a=!1,o=new g3,s=new Z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var l5=256,u5=3,d5=20,f5=256,p5=16,m5=3,h5=new X,g5=new p2,_5=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vx(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=h5}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(g5));let h=new nx(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l5,av(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?l5:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yx(e,!1,!1),n=Math.log2(e)-u5;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yx(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f5}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=bx(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p5}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/p5);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-m5)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(f5*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bx(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d5}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function v5(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _5(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _5(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _x(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function y5(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&C0(`WebGLRenderer: `+e+` extension not supported.`),t}}}function b5(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?w4:C4)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function x5(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function S5(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Y(`WebGLInfo: Unknown draw mode:`,r)}}}}function C5(e,t,n){let r=new WeakMap,i=new Tv;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ty(h,p,m,u);g.type=i_,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new sv(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function w5(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var T5={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function E5(e,t,n,r,i,a){let o=new ey(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new f3;u.setAttribute(`position`,new T4([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new T4([0,2,0,0,2,0],2));let d=new xb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new h6(u,d),p=new T8(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ey(t,n,{type:a_,depthBuffer:!1,stencilBuffer:!1}),c=new ey(t,n,{type:a_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cb(t,n),a===!0&&(l.format=h_,l.type=c_)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mv.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=T5[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var e7=new wv,t7=new cb(1,1),n7=new lb(1),r7=new ty,i7=new ny,a7=new ob,o7=[],s7=[],c7=new Float32Array(16),l7=new Float32Array(9),u7=new Float32Array(4);function d7(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o7[i];if(a===void 0&&(a=new Float32Array(i),o7[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f7(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p7(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m7(e,t){let n=s7[t];n===void 0&&(n=new Int32Array(t),s7[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h7(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g7(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f7(n,t))return;e.uniform2fv(this.addr,t),p7(n,t)}}function _7(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f7(n,t))return;e.uniform3fv(this.addr,t),p7(n,t)}}function v7(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f7(n,t))return;e.uniform4fv(this.addr,t),p7(n,t)}}function y7(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f7(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p7(n,t)}else{if(f7(n,r))return;u7.set(r),e.uniformMatrix2fv(this.addr,!1,u7),p7(n,r)}}function b7(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f7(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p7(n,t)}else{if(f7(n,r))return;l7.set(r),e.uniformMatrix3fv(this.addr,!1,l7),p7(n,r)}}function x7(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f7(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p7(n,t)}else{if(f7(n,r))return;c7.set(r),e.uniformMatrix4fv(this.addr,!1,c7),p7(n,r)}}function S7(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C7(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f7(n,t))return;e.uniform2iv(this.addr,t),p7(n,t)}}function w7(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f7(n,t))return;e.uniform3iv(this.addr,t),p7(n,t)}}function T7(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f7(n,t))return;e.uniform4iv(this.addr,t),p7(n,t)}}function E7(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f7(n,t))return;e.uniform2uiv(this.addr,t),p7(n,t)}}function t9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f7(n,t))return;e.uniform3uiv(this.addr,t),p7(n,t)}}function n9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f7(n,t))return;e.uniform4uiv(this.addr,t),p7(n,t)}}function r9(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i9(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r9(t7):e7,n.setTexture2D(t||a,i)}function a9(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i7,i)}function o9(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r9(n7):a7,n.setTextureCube(t||a,i)}function s9(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r7,i)}function c9(e,t){e.uniform1fv(this.addr,t)}function l9(e,t){let n=d7(t,this.size,2);e.uniform2fv(this.addr,n)}function u9(e,t){let n=d7(t,this.size,3);e.uniform3fv(this.addr,n)}function d9(e,t){let n=d7(t,this.size,4);e.uniform4fv(this.addr,n)}function f9(e,t){let n=d7(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p9(e,t){let n=d7(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m9(e,t){let n=d7(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h9(e,t){e.uniform1iv(this.addr,t)}function g9(e,t){e.uniform2iv(this.addr,t)}function _9(e,t){e.uniform3iv(this.addr,t)}function v9(e,t){e.uniform4iv(this.addr,t)}function y9(e,t){e.uniform1uiv(this.addr,t)}function b9(e,t){e.uniform2uiv(this.addr,t)}function x9(e,t){e.uniform3uiv(this.addr,t)}function S9(e,t){e.uniform4uiv(this.addr,t)}function C9(e,t,n){let r=this.cache,i=t.length,a=m7(n,i),o;f7(r,a)||(e.uniform1iv(this.addr,a),p7(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r9(t7):e7;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w9(e,t,n){let r=this.cache,i=t.length,a=m7(n,i);f7(r,a)||(e.uniform1iv(this.addr,a),p7(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i7,a[e])}function T9(e,t,n){let r=this.cache,i=t.length,a=m7(n,i),o;f7(r,a)||(e.uniform1iv(this.addr,a),p7(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r9(n7):a7;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E9(e,t,n){let r=this.cache,i=t.length,a=m7(n,i);f7(r,a)||(e.uniform1iv(this.addr,a),p7(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r7,a[e])}var eS=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return h7;case 35664:return g7;case 35665:return _7;case 35666:return v7;case 35674:return y7;case 35675:return b7;case 35676:return x7;case 5124:case 35670:return S7;case 35667:case 35671:return C7;case 35668:case 35672:return w7;case 35669:case 35673:return T7;case 5125:return E7;case 36294:return e9;case 36295:return t9;case 36296:return n9;case 35678:case 36198:case 36298:case 36306:case 35682:return i9;case 35679:case 36299:case 36307:return a9;case 35680:case 36300:case 36308:case 36293:return o9;case 36289:case 36303:case 36311:case 36292:return s9}}(t.type)}},tS=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return c9;case 35664:return l9;case 35665:return u9;case 35666:return d9;case 35674:return f9;case 35675:return p9;case 35676:return m9;case 5124:case 35670:return h9;case 35667:case 35671:return g9;case 35668:case 35672:return _9;case 35669:case 35673:return v9;case 5125:return y9;case 36294:return b9;case 36295:return x9;case 36296:return S9;case 35678:case 36198:case 36298:case 36306:case 35682:return C9;case 35679:case 36299:case 36307:return w9;case 35680:case 36300:case 36308:case 36293:return T9;case 36289:case 36303:case 36311:case 36292:return E9}}(t.type)}},nS=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rS=/(\w+)(\])?(\[|\.)?/g;function iS(e,t){e.seq.push(t),e.map[t.id]=t}function aS(e,t,n){let r=e.name,i=r.length;for(rS.lastIndex=0;;){let a=rS.exec(r),o=rS.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){iS(n,l===void 0?new eS(s,e,t):new tS(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nS(s),iS(n,e)),n=e}}}var oS=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);aS(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sS(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cS=37297,lS=0,uS=new Z;function dS(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var fS={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},pS=new X;function mS(e){return e!==``}function hS(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gS(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _S=/^[ \t]*#include +<([\w\d./]+)>/gm;function vS(e){return e.replace(_S,yS)}function yS(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vS(n)}var bS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xS(e){return e.replace(bS,SS)}function SS(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function CS(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var wS={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},TS={302:`ENVMAP_MODE_REFRACTION`},ES={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function eC(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wS[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:TS[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ES[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mS).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mS).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mS).join(`
`)).length>0&&(g+=`
`)):(h=[CS(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mS).join(`
`),g=[CS(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fS[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){mv._getMatrix(uS,mv.workingColorSpace,e);let t=`mat3( ${uS.elements.map(e=>e.toFixed(4))} )`;switch(mv.getTransfer(e)){case p0:return[t,`LinearTransferOETF`];case m0:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mv.getLuminanceCoefficients(pS),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pS.x.toFixed(4)}, ${pS.y.toFixed(4)}, ${pS.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mS).join(`
`)),o=vS(o),o=hS(o,n),o=gS(o,n),s=vS(s),s=hS(s,n),s=gS(s,n),o=xS(o),s=xS(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sS(i,i.VERTEX_SHADER,v),x=sS(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dS(i,b,`vertex`),n=dS(i,x,`fragment`);Y(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new oS(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,cS)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lS++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tC=0,nC=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rC(e),t.set(e,n)),n}},rC=class{constructor(e){this.id=tC++,this.code=e,this.usedTimes=0}};function iC(e,t,n,r,i,a){let o=new my,s=new nC,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=e5[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,V=!!i.specularIntensityMap,Te=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,H=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mv.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?at.length-1:null,envMapSize:ne?at[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:V,transmission:ge,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:H,alphaHash:nt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&mv.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&mv.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=e5[t];n=_b.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new eC(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function aC(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function oC(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sC(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cC(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||oC),r.length>1&&r.sort(t||sC),i.length>1&&i.sort(t||sC)}}}function lC(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cC,e.set(t,[i])):n>=r.length?(i=new cC,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new p2};break;case`SpotLight`:n={position:new X,direction:new X,color:new p2,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new p2,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new p2,groundColor:new p2};break;case`RectAreaLight`:n={color:new p2,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}var dC=0;function fC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pC(e){let t=new uC,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new sv};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new sv,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,a=new ry,o=new ry;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(fC);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=dC++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mC(e){let t=new pC(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hC(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mC(e),t.set(n,[a])):r>=i.length?(a=new mC(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_C=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vC=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],yC=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],bC=new ry,xC=new X,SC=new X;function CC(e,t,n){let r=new rb,i=new sv,a=new sv,o=new Tv,s=new Sb,c=new Cb,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bb({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new sv},radius:{value:4}},vertexShader:gC,fragmentShader:_C}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new f3;m.setAttribute(`position`,new S4(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new h6(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ey(i.x,i.y,{format:v_,type:a_,minFilter:Sg,magFilter:Sg,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cb(i.x,i.y,i_),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=m_,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=yg,d.map.depthTexture.magFilter=yg}else l.isPointLight?(d.map=new _x(i.x),d.map.depthTexture=new lb(i.x,r_)):(d.map=new ey(i.x,i.y),d.map.depthTexture=new cb(i.x,i.y,r_)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=m_,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Sg,d.map.depthTexture.magFilter=Sg):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=yg,d.map.depthTexture.magFilter=yg);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xC.setFromMatrixPosition(l.matrixWorld),e.position.copy(xC),SC.copy(e.position),SC.add(vC[t]),e.up.copy(yC[t]),e.lookAt(SC),e.updateMatrixWorld(),n.makeTranslation(-xC.x,-xC.y,-xC.z),bC.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(bC,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ey(i.x,i.y,{format:v_,type:a_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wC(e,t){let n=new function(){let t=!1,n=new Tv,r=null,i=new Tv(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=w0[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new p2(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new Tv().fromArray(P),ne=new Tv().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Y(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Y(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Y(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Y(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new p2(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function TC(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new sv,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):y0(`canvas`)}function v(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?p0:mv.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mv.getPrimaries(mv.workingColorSpace),r=o.colorSpace===``?null:mv.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=de(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===h_,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[gg]:e.REPEAT,[_g]:e.CLAMP_TO_EDGE,[vg]:e.MIRRORED_REPEAT},F={[yg]:e.NEAREST,[bg]:e.NEAREST_MIPMAP_NEAREST,[xg]:e.NEAREST_MIPMAP_LINEAR,[Sg]:e.LINEAR,[Cg]:e.LINEAR_MIPMAP_NEAREST,[wg]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&C0(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=yg,s=s!==1003&&s!==1006&&a.mipmaps.length>0?bg:yg),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mv.getPrimaries(mv.workingColorSpace),r=o.colorSpace===``?null:mv.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=de(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===h_,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=mx(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=mx(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=fe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=fe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function L(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)oe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?oe(i.__webglFramebuffer[0],t,0):oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),L(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),L(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mv.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Y(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),L(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=I,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function EC(e,t){return{convert:function(n,r=``){let i,a=mv.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nw=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ub(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bb({vertexShader:ew,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new h6(new fb(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rw=class extends T0{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new nw,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new sv,C=null,w=null,T=new w8;T.viewport=new Tv;let E=new w8;E.viewport=new Tv;let D=[T,E],O=new rx,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new c2,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new c2,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new c2,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?h_:m_,a=_.stencil?c_:r_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ey(d.textureWidth,d.textureHeight,{format:p_,type:Tg,depthTexture:new cb(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ey(f.framebufferWidth,f.framebufferHeight,{format:p_,type:Tg,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tv*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,F=new hx;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new w8,o.layers.enable(n),o.viewport=new Tv,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ub,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},iw=new ry,aw=new Z;aw.set(-1,0,0,0,1,0,0,0,1);function ow(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iw.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(aw),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gb(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sw(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lw=null,uw=class{constructor(e={}){let{canvas:t=function(){let e=y0(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tg}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([b_,y_,__]),g=new Set([Tg,r_,t_,c_,o_,s_]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=d0;let j=0,M=0,N=null,ee=-1,P=null,F=new Tv,te=new Tv,ne=null,re=new p2(0),ie=0,ae=t.width,I=t.height,L=1,oe=null,se=null,ce=new Tv(0,0,ae,I),le=new Tv(0,0,ae,I),ue=!1,de=new rb,fe=new ab,pe=!1,me=!1,he=new ry,ge=new X,_e=new Tv,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?L:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,V,Te,Ee,et,tt,H,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mt()}catch(e){throw t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),Y(`WebGLRenderer: `+e.message),e}function mt(){Se=new y5(R),Se.init(),dt=new EC(R,Se),Ce=new s5(R,Se,e,dt),z=new wC(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new S5(R),B=new aC,V=new TC(R,Se,z,B,Ce,dt,we),Te=new v5(T),Ee=new gx(R),ft=new a5(R,Ee),et=new b5(R,Ee,we,ft),tt=new w5(R,et,Ee,ft,we),ct=new C5(R,Ce,V),at=new c5(B),H=new iC(T,Te,Se,Ce,ft,at),nt=new ow(T,B),rt=new lC,it=new hC(Se),st=new i5(T,Te,z,tt,p,s),ot=new CC(T,tt,Ce),pt=new sw(R,we,Ce,z),lt=new o5(R,Se,we),ut=new x5(R,Se,we),we.programs=H.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=rt,T.shadowMap=ot,T.state=z,T.info=we}m!==1009&&(w=new E5(m,t.width,t.height,o,r,i));let ht=new rw(T,R);function gt(e){e.preventDefault(),x0(`WebGLRenderer: Context Lost.`),E=!0}function _t(){x0(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),we.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function vt(e){Y(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){H.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&H.releaseShaderCache(e)})(e),B.remove(e)}(t)}function bt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.xr=ht,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){ht.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Y(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(F.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(te.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),w!==null&&w.dispose(),st.dispose(),rt.dispose(),it.dispose(),V.dispose(),B.dispose(),Te.dispose(),tt.dispose(),et.dispose(),ft.dispose(),pt.dispose(),H.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,St),ht.removeEventListener(`sessionend`,Ct),wt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ve),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:mv.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==P)){let t=e===P&&r.id===ee;at.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ct.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(lw===null&&(lw=new _6(cw,16,16,v_,a_),lw.name=`DFG_LUT`,lw.minFilter=Sg,lw.magFilter=Sg,lw.wrapS=_g,lw.wrapT=_g,lw.generateMipmaps=!1,lw.needsUpdate=!0),lw)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}oS.upload(R,on(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(oS.upload(R,on(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,w),pt.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=et.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Ee.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=at.init(this.clippingPlanes,me))===!0&&at.setGlobalState(this.clippingPlanes,t),D!==null&&ot.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(){wt.stop()}function Ct(){wt.start()}let wt=new hx;function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=tt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&at.setGlobalState(T.clippingPlanes,n),r&&z.viewport(F.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ey(1,1,{generateMipmaps:!0,type:e?a_:Tg,minFilter:wg,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mv.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&st.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&at.setGlobalState(T.clippingPlanes,r),tn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=H.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=H.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return sn(e,s),d}else s.uniforms=H.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=H.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=oS.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}wt.setAnimationLoop(function(e){xt&&xt(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){xt=e,ht.setAnimationLoop(e),e===null?wt.stop():wt.start()},ht.addEventListener(`sessionstart`,St),ht.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Y(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=it.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,v0,t.reversedDepth),me=this.localClippingEnabled,pe=at.init(this.clippingPlanes,me),b=rt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&st.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),pe===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);ye&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),ye&&st.render(e),Et(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),pe===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,z.viewport(F),z.scissor(te),z.setScissorTest(ne),ee=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(ce).multiplyScalar(L).round(),te.copy(le).multiplyScalar(L).round(),ne=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(F),z.scissor(te),z.setScissorTest(ne),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=cn(o);if(u.__formatReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=cn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,dt.convert(u),dt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return v0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mv._getDrawingBufferColorSpace(e),t.unpackColorSpace=mv._getUnpackColorSpace()}},dw=`#d8392b`,fw=`#ffcf3a`,pw=`#fff6e0`,mw=(e,t,n,r=36,i=36,a=1,o=1)=>s=>{let c=new vc(e,t);n(c),s.ctx.globalAlpha=a;let l=hc*o;c.stamp(s,r-e*l/2,i-t*l/2,l),s.ctx.globalAlpha=1},hw=(e,t)=>mw(e[0].length+2,e.length+2,n=>{n.put(1,1,e,t),n.rim()}),gw=(e,t,n,r=pw)=>mw(17,17,i=>{i.blast(8.5,8.5,8.5,8.5,n,.62,e),i.blast(8.5,8.5,6,6,n,.62,t),i.oval(8.5,8.5,2.6,2.6,r)}),_w=(e,t)=>mw(_c(e)+3,10,n=>{n.word(e,2,2,G(t,.45)),n.word(e,1,1,t),n.rim()},36,36,1,1.5),vw=(e,t,n)=>{let r=_c(e),i=r+20;return mw(i,22,a=>{let o=i/2;a.blast(o,11.5,o,10.5,10,.74,G(n,.45)),a.blast(o,10.5,o,10.5,10,.74,n),a.word(e,Math.floor(o-r/2)+1,8,G(n,.65),-1),a.word(e,Math.floor(o-r/2),7,t,-1)})},yw=(e,t=ff[e].colour,n=_r[e].name)=>vw(`${n.toUpperCase()}!`,ff[e].ink,t),bw={boom:gw(dw,`#f59a35`,9),pow:gw(`#f59a35`,fw,7),zap:gw(`#2b5fae`,`#8fd8ff`,8,`#ffffff`),slap:gw(dw,fw,6,fw),flake:hw([`.....x.....`,`..x..x..x..`,`...x.x.x...`,`.x..xxx..x.`,`..xxwwwxx..`,`xxxxwwwxxxx`,`..xxwwwxx..`,`.x..xxx..x.`,`...x.x.x...`,`..x..x..x..`,`.....x.....`],{x:`#8fd8f2`,w:`#ffffff`}),crossed:hw([`rr........rr`,`rrr......rrr`,`.rrr....rrr.`,`..rrr..rrr..`,`...rrrrrr...`,`....rrrr....`,`....rrrr....`,`...rrrrrr...`,`..rrr..rrr..`,`.rrr....rrr.`,`rrr......rrr`,`rr........rr`],{r:`#e2202c`}),brush:hw([`.....iiiiii...`,`...iiillliiii.`,`..iilliiiiiii.`,`.iiliii...iii.`,`.iiii......i..`,`iiii.....i....`,`iii...........`,`.i...i........`],{i:`#2a2350`,l:`#6f7fd0`}),kick:hw([`..wwwwwwww.....`,`...............`,`yyyyyyyrryyy...`,`......rrrrrr...`,`..wwwrryyyrrww.`,`.....rryyyrr...`,`yyyyyyrrrrrryyy`,`.......rrr.....`,`...wwwwwwww....`],{w:pw,y:fw,r:dw}),puff:hw([`....ww..www...`,`..wwwwwwwwww..`,`.wwwwwwwwwwww.`,`wwwwwwwwwwwwww`,`Wwwwwwwwwwwwww`,`.Wwwwwwwwwwww.`,`..WWwwWWwwWW..`,`....WW..WW....`],{w:`#ece6da`}),dab:hw([`.ccc..mmm.`,`cwcccmwmmm`,`cccccmmmmm`,`Ccccyymmmm`,`.CCywyyMM.`,`...yyyyy..`,`...Yyyyy..`,`....YYY...`],{c:`#2fb0d0`,m:`#e0508f`,y:fw,w:`#ffffff`}),cup:(e=>hf.healing(e,.1)),letterK:_w(`K`,dw),letterO:_w(`O`,`#58b4dd`),letterW:_w(`W`,fw),paper:hw([`ggwwwwwwgg`,`gwwkkwkkwg`,`gwwwwwwwwg`,`gwkkkwkkwg`,`ggwwwwwwgg`],{w:`#f6efdc`,k:`#8c8a94`,g:`#c9bfa6`}),bill:hw([`gggggggggg`,`gllllllllg`,`glllggGllg`,`gllllllllg`,`gggggggggg`],{g:`#3f8f57`,l:`#bfe6b4`,G:`#3f8f57`}),signed:hw([`wwwwwwwwwwwww`,`wrwrwrwrrwrwr`,`wrrwwrwrwwrrw`,`wrwrwrwrrwrwr`,`wwwwwwwwwwwww`,`wwrwrwwrrrwww`,`wwrrrwwrrwwww`,`wwrwrwwrrrwww`,`wwwwwwwwwwwww`],{w:`#fffbe8`,r:dw}),exposed:hw([`..rrrrr..`,`.rwwwwwr.`,`rwwrrrwwr`,`rwrrwrrwr`,`rwrwwwrwr`,`rwrrwrrwr`,`rwwrrrwwr`,`.rwwwwwr.`,`..rrrrr..`],{r:`#ff3b2a`,w:`#ffffff`}),dazed:hw([`..y.......y..`,`.yyy.....yyy.`,`..y...y...y..`,`.....yyy.....`,`......y......`],{y:fw}),ice:mw(18,22,e=>{e.put(1,1,[`....xxxxxxx.....`,`..xxxxxxxxxxx...`,`.xxwwxxxxxxxxxx.`,`.xwwxxxxxxxxxxx.`],{x:`#9fe0f7`,w:`#ffffff`}),e.box(1,5,16,16,`#9fe0f7`),e.box(3,6,2,8,`#ffffff`),e.box(12,12,2,5,`#ffffff`),e.box(1,5,1,16,`#5fb2d6`),e.box(1,20,16,1,`#5fb2d6`),e.box(16,5,1,16,`#5fb2d6`)},36,22,.66),bubble:mw(24,26,e=>{let t=(e,t,n)=>((e-12)/n)**2+((t-13)/(n+1))**2;e.where((e,n)=>t(e,n,11.5)<=1,`rgba(127, 227, 214, 0.24)`),e.where((e,n)=>t(e,n,11.5)<=1&&t(e,n,10.3)>1,`#8ff0e2`),e.put(4,5,[`...www`,`.ww...`,`.w....`,`w.....`],{w:`#ffffff`})},36,14)},xw={bolt:yw(`bolt`),route:yw(`route`,dw,`Thwap`),hide:yw(`hide`,`#3a3f5c`,`Shh`),draw:yw(`draw`,`#2f8f7a`,`Ta-da`),kick:yw(`kick`),bribe:yw(`bribe`,`#2f7d4a`,`Ching`),prank:yw(`prank`,`#c43d86`,`Ha ha`),identify:yw(`identify`,`#5a3fa0`,`Ahem`),frost:yw(`frost`,`#2b6fae`),blink:yw(`blink`),fireball:yw(`fireball`),ward:yw(`ward`,`#1f6f6a`),splash:vw(`KRAKOOM!`,fw,dw),pow:vw(`POW!`,fw,dw),biff:vw(`BIFF!`,pw,`#1f7fb8`),whap:vw(`WHAP!`,dw,fw)},Sw=2.4,Cw=1,ww=.85,Tw=-.12,Ew=e=>Cw+(e-1)*Sw,eT=[`#101d47`,`#1b2459`,`#3a2f74`,`#7d4a86`,`#e59a86`],tT=e=>{let t=(e-1)/(M.length-1)*(eT.length-1),n=Math.min(eT.length-2,Math.floor(t));return new p2(eT[n]).lerp(new p2(eT[n+1]),t-n)},nT=13.4,rT=25,iT=e=>e===0?0:Math.sign(e)*(22.8+(Math.abs(e)-1)*17),aT=3,oT=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`,sT=`
  attribute vec3 aAt;
  attribute vec3 aSize;
  attribute float aPaint;
  varying vec3 vPos;
  varying vec3 vLocal;
  varying vec3 vSize;
  varying vec3 vFace;
  varying float vPaint;
  void main() {
    vPos = position * aSize + aAt;
    vLocal = (position + vec3(0.5, 0.0, 0.5)) * aSize;
    vSize = aSize;
    vFace = normal;
    vPaint = aPaint;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vPos, 1.0);
  }
`,cT=`
  uniform float uLevel;
  uniform float uDawn;
  uniform vec3 uHaze;
  varying vec3 vPos;
  varying vec3 vLocal;
  varying vec3 vSize;
  varying vec3 vFace;
  varying float vPaint;
  ${oT}
  const vec3 INK = vec3(0.09, 0.075, 0.122);

  vec3 paintOf(float which) {
    if (which < 0.5) return vec3(0.31, 0.463, 0.769);
    if (which < 1.5) return vec3(0.26, 0.31, 0.56);
    if (which < 2.5) return vec3(0.35, 0.29, 0.54);
    if (which < 3.5) return vec3(0.18, 0.4, 0.52);
    return vec3(0.44, 0.3, 0.42);
  }

  void main() {
    bool bare = vPaint > 9.5;
    float which = bare ? vPaint - 10.0 : vPaint;
    vec3 wall = paintOf(which) * (1.0 + uDawn * 0.25);
    vec3 c;
    if (vFace.y > 0.5) {
      vec2 e = min(vLocal.xz, vSize.xz - vLocal.xz);
      float edge = min(e.x, e.y);
      c = mix(wall * 0.72, wall * 1.3, bare ? 0.6 : 1.0 - step(0.3, edge));
      if (edge < 0.07) c = INK;
    } else {
      bool side = abs(vFace.x) > 0.5;
      float u = side ? vLocal.z : vLocal.x;
      float wide = side ? vSize.z : vSize.x;
      c = wall * (side ? 0.56 : 1.0);
      if (!bare) {
        float pitch = wide / max(1.0, floor(wide / 1.02 + 0.5));
        float storey = (vPos.y - ${Cw.toFixed(1)}) / ${Sw.toFixed(1)};
        vec2 cell = vec2(floor(u / pitch), floor(storey));
        vec2 q = vec2(fract(u / pitch), fract(storey));
        float seed = hash(cell + vec2(which * 7.0 + floor(vPos.x - vLocal.x) * 0.37, side ? 31.0 : 3.0));
        bool shop = storey < 0.0;
        if (q.x > 0.13 && q.x < 0.87 && q.y > 0.2 && q.y < 0.8) {
          bool lit = seed < 0.36 - uDawn * 0.24;
          c = lit ? mix(vec3(1.0, 0.82, 0.25), vec3(1.0, 0.93, 0.68), step(0.18, seed)) : wall * (side ? 0.26 : 0.42);
          // Some of them have the blinds down.
          if (hash(cell + 5.0) < 0.3 && q.y > 0.5) c = mix(c, lit ? vec3(0.93, 0.62, 0.2) : wall * 0.62, 0.8);
          if (side) c *= 0.8;
        } else if (q.y > 0.94 && !shop) c *= 1.28;
        if (shop) c = wall * (side ? 0.4 : 0.6);
      }
      if (min(u, wide - u) < 0.06 || vSize.y - vLocal.y < 0.1) c = INK;
    }
    float deep = clamp((uLevel - vPos.y) * 0.03, 0.0, 0.8);
    c = mix(c, uHaze, deep);
    gl_FragColor = vec4(c, 1.0);
  }
`,lT=`
  varying vec2 vAt;
  void main() {
    vAt = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,uT=`
  uniform float uLevel;
  uniform float uTime;
  uniform float uDawn;
  uniform vec3 uHaze;
  varying vec2 vAt;
  ${oT}

  /** How far from the middle of the nearest avenue, and which avenue that is. */
  vec2 avenue(float at) {
    float pitch = ${17 .toFixed(2)};
    float first = ${14.3.toFixed(2)};
    float n = max(0.0, floor((abs(at) - first) / pitch + 0.5));
    return vec2((abs(at) - first - n * pitch) * sign(at), (n + 1.0) * sign(at));
  }

  /** Headlights one way and tail lights the other. */
  vec3 cars(vec3 c, float across, float along, float which) {
    float way = across > 0.0 ? 1.0 : -1.0;
    float lane = abs(across) - 0.85;
    float gap = 5.2;
    float place = along * way + uTime * (1.7 + hash(vec2(which, way)) * 1.2);
    float n = floor(place / gap);
    float seen = step(0.45, hash(vec2(n, which + way * 9.0)));
    float x = fract(place / gap) * gap - gap * 0.5;
    if (seen > 0.0 && abs(x) < 0.62 && abs(lane) < 0.3) {
      c = mix(vec3(0.3, 0.36, 0.6), vec3(0.62, 0.3, 0.42), hash(vec2(n, 4.0)));
      if (abs(lane) > 0.1 && x < -0.44) c = vec3(1.0, 0.93, 0.62);
      if (abs(lane) > 0.1 && x > 0.48) c = vec3(0.95, 0.2, 0.17);
    }
    return c;
  }

  void main() {
    vec2 a = avenue(vAt.x);
    vec2 b = avenue(vAt.y);
    float road = ${1.5.toFixed(2)};
    bool down = abs(a.x) < road;
    bool across = abs(b.x) < road;
    vec3 c = vec3(0.27, 0.33, 0.54);
    if (down || across) {
      c = vec3(0.1, 0.13, 0.27);
      if (down && !across) {
        if (abs(a.x) < 0.06 && fract(vAt.y * 0.6) < 0.5) c = vec3(0.5, 0.56, 0.75);
        c = cars(c, a.x, vAt.y, a.y);
      }
      if (across && !down) {
        if (abs(b.x) < 0.06 && fract(vAt.x * 0.6) < 0.5) c = vec3(0.5, 0.56, 0.75);
        c = cars(c, b.x, -vAt.x, b.y + 20.0);
      }
    }
    c *= 1.0 + uDawn * 0.3;
    c = mix(c, uHaze, clamp(uLevel * 0.03, 0.0, 0.8));
    gl_FragColor = vec4(c, 1.0);
  }
`;function dT(e,t){let n=new db(1,1,1);n.translate(0,.5,0);let r=new E8;r.index=n.index,r.setAttribute(`position`,n.getAttribute(`position`)),r.setAttribute(`normal`,n.getAttribute(`normal`)),r.instanceCount=e.length;let i=(e,t)=>new v6(new Float32Array(t),e);r.setAttribute(`aAt`,i(3,e.flatMap(e=>[e.x,e.low,e.z]))),r.setAttribute(`aSize`,i(3,e.flatMap(e=>[e.wide,e.high-e.low,e.deep]))),r.setAttribute(`aPaint`,i(1,e.map(e=>e.paint)));let a=new h6(r,t);return a.frustumCulled=!1,a}var fT=class extends o2{uniforms;material;street;town=new o2;tower=null;level=0;constructor(e){super(),this.uniforms={...e,uLevel:{value:0},uDawn:{value:0},uHaze:{value:tT(1)}},this.material=new bb({vertexShader:sT,fragmentShader:cT,uniforms:this.uniforms});let t=new fb(260,260);t.rotateX(-Math.PI/2),this.street=new h6(t,new bb({vertexShader:lT,fragmentShader:uT,uniforms:this.uniforms})),this.street.frustumCulled=!1,this.town.add(this.street,dT(function(){let e=Tc(1991),t=[];for(let n=-3;n<=aT;n++)for(let r=-3;r<=aT;r++){if(n===0&&r===0)continue;let i=n===0?rT:nT,a=r===0?rT:nT,o=Math.max(1,Math.round(i/(6+e()*6))),s=Math.max(1,Math.round(a/(6+e()*6)));for(let c=0;c<o;c++)for(let l=0;l<s;l++){let u=i/o,d=a/s,f=iT(n)-i/2+(c+.5)*u,p=iT(r)-a/2+(l+.5)*d,m=r===1?2:r>1?7:11,h=Cw+(1+Math.floor(e()**1.6*m))*Sw,g=1+Math.floor(e()*4);t.push({x:f,z:p,wide:u-.7,deep:d-.7,low:0,high:h,paint:g});for(let n=e()*3;n>1;n--){let n=1+e()*1.4;t.push({x:f+(e()-.5)*(u-3.4),z:p+(e()-.5)*(d-3.4),wide:n,deep:n*(.7+e()*.5),low:h,high:h+.5+e()*1.2,paint:g+10})}}}return t}(),this.material)),this.add(this.town)}climb(e,t,n){this.level=Ew(e),this.tower&&(this.remove(this.tower),this.tower.geometry.dispose()),this.tower=dT(function(e){let t=M.slice(0,e).map(({half:e})=>e);return[...new Set(t)].map(n=>{let r=t.lastIndexOf(n)+1,i=n*2+1+ww*2,a=Ew(e)+Tw;return{x:0,z:0,wide:i,deep:i,low:0,high:r===e?a-.02:Math.min(Ew(r+1),a-.06),paint:0}})}(e),this.material),this.tower.position.y=-this.level,this.add(this.tower),this.position.set((t-1)/2,0,(t-1)/2),this.uniforms.uLevel.value=this.level,this.uniforms.uHaze.value=tT(e),this.uniforms.uDawn.value=Math.max(0,(e-7)/5),n&&this.town.position.set(0,-this.level,0)}shift(e,t){this.town.position.x+=e,this.town.position.z+=t}frame(e){let t=1-Math.exp(-e*6),{position:n}=this.town;n.x-=n.x*t,n.z-=n.z*t,n.y+=(-this.level-n.y)*t}dispose(){this.tower?.geometry.dispose();for(let e of this.town.children)e.geometry.dispose();this.street.material.dispose(),this.material.dispose()}},pT=`
  vec3 oneInk(vec3 c) {
    float l = dot(c, vec3(0.3, 0.59, 0.11));
    return mix(vec3(0.055, 0.075, 0.19), vec3(0.36, 0.47, 0.72), l * l * 0.75 + l * 0.12);
  }

  vec3 print(vec3 c, float lit) {
    vec3 warm = c * mix(vec3(0.86, 0.84, 1.0), vec3(1.05, 1.02, 0.95), lit);
    return mix(oneInk(c), warm, smoothstep(0.0, 0.7, lit));
  }
`,mT=`
  ${pT}
  uniform sampler2D uLight;
  uniform vec2 uLightSize;

  /** Between 0 and 1, from a small pattern that repeats every four pixels. */
  float weave(vec2 pixel) {
    vec2 p = mod(floor(pixel), 4.0);
    vec2 q = mod(p, 2.0);
    vec2 r = floor(p / 2.0);
    float fine = mod(q.x * 2.0 + q.y * 3.0, 4.0);
    float coarse = mod(r.x * 2.0 + r.y * 3.0, 4.0);
    return (fine * 4.0 + coarse + 0.5) / 16.0;
  }

  /** Smooth light, cut into a few flat steps that melt into each other pixel by pixel. */
  float stepped(float lit, vec2 pixel) {
    const float STEPS = 5.0;
    return floor(lit * STEPS + 0.25 + 0.5 * weave(pixel)) / STEPS;
  }

  /** x: how lit this place is, y: how well you know it. */
  vec2 lightAt(vec2 xz) {
    return texture2D(uLight, (xz + 1.5) / uLightSize).rg;
  }
`,hT=class{uniforms;side;now;goal;bytes;texture;settled=!1;constructor(e){this.side=e+2;let t=this.side*this.side*2;this.now=new Float32Array(t),this.goal=new Float32Array(t),this.bytes=new Uint8Array(t),this.texture=new _6(this.bytes,this.side,this.side,v_,Tg),this.texture.unpackAlignment=1,this.texture.minFilter=this.texture.magFilter=Sg,this.uniforms={uLight:{value:this.texture},uLightSize:{value:new sv(this.side,this.side)}}}look({size:e,seen:t,visible:n,player:r}){for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a,s=((i+1)*this.side+a+1)*2,c=Math.hypot(a-r.x,i-r.y)/10;this.goal[s]=n[o]?1-.34*c*c:0,this.goal[s+1]=+!!t[o]}this.settled=!1}at(e,t){return this.now[((Math.round(t)+1)*this.side+Math.round(e)+1)*2]??0}frame(e){if(this.settled)return;let t=1-Math.exp(-e*11),n=!1;for(let e=0;e<this.now.length;e++){let r=this.goal[e]-this.now[e];Math.abs(r)>.004?(this.now[e]+=r*t,n=!0):this.now[e]=this.goal[e],this.bytes[e]=this.now[e]*255}this.texture.needsUpdate=!0,this.settled=!n}dispose(){this.texture.dispose()}},gT=.7,_T=.95,vT=.8,yT=.022,bT=1e9,xT=1,ST=2,CT=4,wT=8,TT=16,ET=32,eE=64,tE=128,nE=`
  attribute vec3 aAt;
  attribute vec3 aSize;
  attribute vec4 aLook;
  uniform float uTime;
  varying vec2 vUv;
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec3 vFace;
  varying vec2 vPaint;
  varying float vTall;
  
  float spring(float t) {
    t = clamp(t, 0.0, 1.0) - 1.0;
    return t * t * (2.3 * t + 1.3) + 1.0;
  }

  void main() {
    float grown = spring((uTime - aLook.w) / 0.34);
    vec3 p = position * aSize + aAt;
    p.y -= (1.0 - grown) * (aSize.y + 0.9);
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = p;
    vFace = normal;
    vTall = aSize.y;
    if (normal.y > 0.5) {
      vUv = p.xz + 0.5;
      vLocal = position.xz + 0.5;
      vPaint = vec2(aLook.x, aLook.z);
    } else {
      vUv = vec2(abs(normal.x) > 0.5 ? p.z + 0.5 : p.x + 0.5, 1.0 - position.y * aSize.y - aAt.y);
      vLocal = vec2(abs(normal.x) > 0.5 ? position.z + 0.5 : position.x + 0.5, position.y);
      vPaint = vec2(aLook.y, aLook.z);
    }
    gl_Position = uTime < aLook.w ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * world;
  }
`,rE=`
  precision highp sampler2DArray;
  uniform sampler2DArray uTiles;
  varying vec2 vUv;
  varying vec2 vLocal;
  varying vec3 vWorld;
  varying vec3 vFace;
  varying vec2 vPaint;
  varying float vTall;
  ${mT}

  bool has(float mask, float bit) {
    return mod(floor(mask / bit), 2.0) > 0.5;
  }
  float near(float d, float w) {
    float soft = fwidth(d);
    return 1.0 - smoothstep(w - soft, w + soft, d);
  }

  void main() {
    // Hard pixels, with just enough blur at their edges to keep still while the camera moves.
    vec2 pixel = vUv * 16.0;
    vec2 wide = max(fwidth(pixel), 1e-4);
    vec2 part = fract(pixel);
    vec2 crisp = (floor(pixel) + clamp(part / wide, 0.0, 0.5) + clamp((part - 1.0) / wide + 0.5, 0.0, 0.5)) / 16.0;
    vec3 c = texture(uTiles, vec3(wide.x > 1.0 ? vUv : crisp, floor(vPaint.x + 0.5))).rgb;
    float mask = floor(vPaint.y + 0.5);
    float line = 0.0;
    float shadow = 0.0;
    vec2 l = vLocal;
    vec2 lamp = (floor(vWorld.xz * 16.0) + 0.5) / 16.0;
    if (vFace.y > 0.5) {
      if (vTall > 0.2) {
        const float w = 0.0625;
        if (has(mask, 1.0)) line = max(line, near(l.y, w));
        if (has(mask, 2.0)) line = max(line, near(1.0 - l.x, w));
        if (has(mask, 4.0)) line = max(line, near(1.0 - l.y, w));
        if (has(mask, 8.0)) line = max(line, near(l.x, w));
        if (has(mask, 16.0)) line = max(line, near(max(1.0 - l.x, l.y), w));
        if (has(mask, 32.0)) line = max(line, near(max(1.0 - l.x, 1.0 - l.y), w));
        if (has(mask, 64.0)) line = max(line, near(max(l.x, 1.0 - l.y), w));
        if (has(mask, 128.0)) line = max(line, near(max(l.x, l.y), w));
      } else {
        // The light comes from the top left, so whatever stands there throws a shadow this way.
        if (has(mask, 8.0) && l.x < 0.25) shadow = 1.0;
        if (has(mask, 1.0) && l.y < 0.1875) shadow = 1.0;
        if (has(mask, 128.0) && !has(mask, 8.0) && !has(mask, 1.0) && l.x < 0.25 && l.y < 0.1875) shadow = 1.0;
      }
    } else {
      c *= abs(vFace.x) > 0.5 ? vec3(0.62, 0.6, 0.74) : vec3(0.94, 0.92, 0.97);
      lamp += vFace.xz * 0.6;
    }
    c = mix(c, c * vec3(0.5, 0.46, 0.68), shadow * 0.42);
    c = mix(c, min(c * 1.45 + 0.05, 1.0), line);
    float lit = max(lightAt(lamp).x, vFace.y > 0.5 ? 0.0 : lightAt(vWorld.xz).x * 0.9);
    gl_FragColor = vec4(print(c, stepped(lit, vFace.y > 0.5 ? vWorld.xz * 16.0 : pixel)), 1.0);
  }
`,iE=`
  varying vec2 vAt;
  void main() {
    vAt = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,aE=`
  uniform float uHalf;
  varying vec2 vAt;
  void main() {
    vec2 g = abs(fract(vAt + 0.5) - 0.5);
    float w = fwidth(vAt.x) * 0.8;
    float grid = 1.0 - smoothstep(0.0, w, 0.5 - max(g.x, g.y));
    float edge = uHalf - max(abs(vAt.x), abs(vAt.y));
    vec3 c = mix(vec3(0.085, 0.11, 0.25), vec3(0.15, 0.21, 0.42), grid * 0.7);
    if (edge < 0.4) c = vec3(0.31, 0.463, 0.769) * 1.2;
    if (edge < 0.07 || abs(edge - 0.4) < 0.035) c = vec3(0.09, 0.075, 0.122);
    gl_FragColor = vec4(c, 1.0);
  }
`,oE=class{group=new o2;light;theme;tiles;material;page;mesh=null;born;known=``;layers;constructor(e,t){this.theme=function(e){let t=Math.min(Math.max(e,1),uu.length)-1,n=du.get(t);if(!n){let{floor:e,wall:r,cap:i,hung:a,pillar:o,furniture:s}=uu[t],c=t+1;n={floors:[0,1,2,3].map(t=>Ec(e,c,t)),walls:[0,1,2,3].map(e=>Ec((t,n)=>{r(t,n,e),e>=2&&a[e-2](t,n)},c+50,e)),cap:i,pillar:{top:o.top,faces:[0,1].map(e=>Ec(o.face,c+90,e))},furniture:s},du.set(t,n)}return n}(e.floor);let{floors:n,walls:r,pillar:i}=this.theme,a=[],o=(...e)=>a.push(...e)-e.length;this.layers={floor:o(...n),wall:o(...r),cap:o(pu(this.theme.cap)),pillarTop:o(pu(i.top)),pillar:o(...i.faces),door:o(fu.door()),doorTop:o(fu.doorTop()),step:o(fu.step()),stepFace:o(fu.stepFace())},this.tiles=function(e){let{width:t,height:n}=e[0],r=t*n*4,i=new Uint8Array(r*e.length);e.forEach((e,a)=>i.set(e.getContext(`2d`).getImageData(0,0,t,n).data,a*r));let a=new ty(i,t,n,e.length);return a.wrapS=a.wrapT=gg,a.magFilter=Sg,a.minFilter=wg,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}(a),this.light=new hT(e.size),this.born=new Float32Array(e.size*e.size).fill(bT),this.material=new bb({vertexShader:nE,fragmentShader:rE,uniforms:{uTiles:{value:this.tiles},uTime:t,...this.light.uniforms}});let s=(e.size-1)/2,c=e.size+ww*2,l=new fb(c,c);l.rotateX(-Math.PI/2),this.page=new h6(l,new bb({vertexShader:iE,fragmentShader:aE,uniforms:{uHalf:{value:c/2}}})),this.page.position.set(s,Tw,s),this.group.add(this.page)}show(e,t){this.light.look(e);let n=e.tiles.map((t,n)=>e.seen[n]?t:`.`).join(``);n!==this.known&&(this.known=n,e.seen.forEach((n,r)=>{if(!n||this.born[r]!==bT)return;let i=Math.hypot(r%e.size-e.player.x,Math.floor(r/e.size)-e.player.y);this.born[r]=t+i*yT}),this.build(this.blocks(e)))}blocks(e){let{size:t}=e,n=(n,r)=>n>=0&&r>=0&&n<t&&r<t&&e.seen[r*t+n]?e.tiles[r*t+n]:L.Void,r=(e,t)=>n(e,t)===L.Wall,i=(e,t,n)=>(n(e,t-1)?xT:0)|(n(e+1,t)?ST:0)|(n(e,t+1)?CT:0)|(n(e-1,t)?wT:0)|(n(e+1,t-1)?TT:0)|(n(e+1,t+1)?ET:0)|(n(e-1,t+1)?eE:0)|(n(e-1,t-1)?tE:0),a=(e,t)=>{let r=n(e,t);return r===L.Wall||r===L.Pillar||r===L.Door},{layers:o}=this,s=[];for(let c=0;c<t;c++)for(let l=0;l<t;l++){let u=n(l,c);if(u===L.Void)continue;let d=c*t+l,f=Tc(e.seed+e.floor*997+d)(),p=(e,t,n,r,i)=>s.push({cell:d,at:e,size:t,top:n,side:r,lines:i});if(u===L.Wall){let e=o.wall+(f<.8?f<.4?0:1:f<.9?2:3);p([l,Tw,c],[1,gT-Tw,1],o.cap,e,i(l,c,(e,t)=>!r(e,t)));continue}let m=o.floor+(l+c)%2*2+(f<.5?0:1);if(p([l,Tw,c],[1,-Tw,1],m,o.stepFace,i(l,c,a)),u===L.Pillar)p([l,0,c],[.84,_T,.84],o.pillarTop,o.pillar+(f<.5?0:1),255);else if(u===L.Door||u===L.OpenDoor){let e=!oe(n(l,c-1))||!oe(n(l,c+1));u===L.Door?p([l,0,c],e?[1,vT,.18]:[.18,vT,1],o.doorTop,o.door,255):e?p([l-.44,0,c-.3],[.12,vT,.8],o.doorTop,o.door,255):p([l+.1,0,c-.44],[.8,vT,.12],o.doorTop,o.door,255)}else if(u===L.Stairs)for(let e=0;e<4;e++)p([l,0,c+.36-e*.24],[.9,.16+e*.17,.25],o.step,o.stepFace,255)}return s}build(e){this.mesh?.geometry.dispose(),this.mesh&&this.group.remove(this.mesh);let t=new db(1,1,1);t.translate(0,.5,0);let n=new E8;n.index=t.index,n.setAttribute(`position`,t.getAttribute(`position`)),n.setAttribute(`normal`,t.getAttribute(`normal`)),n.instanceCount=e.length;let r=e.flatMap(e=>[e.top,e.side,e.lines,this.born[e.cell]]);n.setAttribute(`aAt`,new v6(new Float32Array(e.flatMap(e=>e.at)),3)),n.setAttribute(`aSize`,new v6(new Float32Array(e.flatMap(e=>e.size)),3)),n.setAttribute(`aLook`,new v6(new Float32Array(r),4)),this.mesh=new h6(n,this.material),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}dispose(){this.mesh?.geometry.dispose(),this.material.dispose(),this.tiles.dispose(),this.light.dispose(),this.page.geometry.dispose(),this.page.material.dispose()}},sE=new Float32Array([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5]),cE=class extends h6{a;b;most;used=0;constructor(e,t){let n=new E8;n.setAttribute(`position`,new S4(sE,3)),n.setIndex([0,2,1,0,3,2]);let r=new v6(new Float32Array(e*4),4),i=new v6(new Float32Array(e*4),4);r.setUsage(_0),i.setUsage(_0),n.setAttribute(`aA`,r),n.setAttribute(`aB`,i),n.instanceCount=0,super(n,t),this.a=r,this.b=i,this.most=e,this.frustumCulled=!1}begin(){this.used=0}put(e,t){this.used>=this.most||(this.a.array.set(e,this.used*4),this.b.array.set(t,this.used*4),this.used++)}flush(){this.geometry.instanceCount=this.used,this.visible=this.used>0,this.a.needsUpdate=this.b.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},lE={brush:4152288,kick:0xff8a1f,ink:0xe2202c,opinion:0xffc21f,chart:0xe2202c,elephant:7170694},uE=0,dE=1,fE=2,pE=3,mE=class extends cE{constructor(e){super(420,new bb({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
          attribute vec4 aA;
          attribute vec4 aB;
          varying vec2 vUv;
          varying vec2 vSize;
          varying vec4 vB;
          void main() {
            vUv = position.xz;
            vSize = aA.zw;
            vB = aB;
            vec3 p = vec3(aA.x + position.x * aA.z, 0.012 + aB.x * 0.004, aA.y + position.z * aA.w);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          varying vec2 vUv;
          varying vec2 vSize;
          varying vec4 vB;
          float hue(float packed, float shift) { return mod(floor(packed / shift), 256.0) / 255.0; }
          void main() {
            int kind = int(vB.x + 0.5);
            vec3 colour = vec3(hue(vB.y, 65536.0), hue(vB.y, 256.0), hue(vB.y, 1.0));
            // Everything here is drawn on the same grid as the tiles.
            vec2 at = (floor(vUv * vSize * 16.0) + 0.5) / (vSize * 16.0);
            float edge = max(abs(at.x), abs(at.y));
            float a = 0.0;
            if (kind == ${uE}) {
              a = length(at) * 2.0 < 1.0 ? 0.36 * vB.z : 0.0;
              colour = vec3(0.07, 0.05, 0.16);
            } else if (kind == ${dE}) {
              float soon = vB.z;
              float stripe = step(0.5, fract((at.x + at.y) * 2.0 - floor(uTime * (6.0 + 8.0 * soon)) / 16.0));
              float border = step(0.43, edge);
              float beat = 0.8 + 0.2 * step(0.0, sin(uTime * (6.0 + 8.0 * soon)));
              a = max(border * 0.95, mix(0.14, 0.46, soon) + stripe * mix(0.14, 0.32, soon)) * beat;
            } else if (kind == ${fE}) {
              float inside = min(abs(at.x), abs(at.y));
              float reach = 0.47 - 0.05 * step(0.0, sin(uTime * 5.0));
              a = step(reach - 0.06, edge) * step(edge, reach) * step(0.22, inside);
              colour = vec3(1.0, 0.82, 0.25);
            } else {
              a = step(0.43, edge) * step(0.26, min(abs(at.x), abs(at.y))) * 0.9;
              colour = vec3(1.0, 0.98, 0.9);
            }
            if (a < 0.01) discard;
            gl_FragColor = vec4(colour, a);
          }
        `})),this.renderOrder=1}shadow(e,t,n,r){this.put([e,t,n,n*.62],[uE,0,r,0])}mark(e,t,n,r){this.put([e,t,1,1],[dE,lE[n],r,0])}ring(e,t){this.put([e,t,1.25,1.25],[fE,0,0,0])}hover(e,t){this.put([e,t,1,1],[pE,0,0,0])}},hE=class extends cE{constructor(){super(64,new bb({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{},vertexShader:`
          attribute vec4 aA;
          attribute vec4 aB;
          varying vec2 vUv;
          varying vec4 vB;
          void main() {
            vUv = vec2(position.x, -position.z) + 0.5;
            vB = aB;
            vec4 at = modelViewMatrix * vec4(aA.xyz, 1.0);
            at.xy += vec2(position.x * aB.y, -position.z * 0.17 + aA.w);
            gl_Position = projectionMatrix * at;
          }
        `,fragmentShader:`
          varying vec2 vUv;
          varying vec4 vB;
          void main() {
            vec2 px = vec2(vUv.x * vB.y, vUv.y * 0.17);
            float rim = min(min(px.x, vB.y - px.x), min(px.y, 0.17 - px.y));
            float share = (px.x - 0.045) / (vB.y - 0.09);
            vec3 full = vB.z > 0.5 ? vec3(1.0, 0.76, 0.12) : vec3(0.89, 0.2, 0.17);
            vec3 c = share < vB.x ? full : vec3(0.3, 0.26, 0.38);
            if (rim < 0.04) c = vec3(0.09, 0.075, 0.122);
            gl_FragColor = vec4(c, vB.w);
          }
        `})),this.renderOrder=900}bar(e,t,n,r,i,a,o){this.put([e,0,t,n],[r,i,+!!a,o])}},gE={say:2600,alarm:700,word:900},_E=class{element=document.createElement(`div`);live=[];constructor(){this.element.className=`pops`,this.element.setAttribute(`aria-hidden`,`true`)}add(e,t,n,r,i=1.1){let a=document.createElement(`div`);a.className=`pop pop-${t}`;let o=document.createElement(`span`);o.textContent=e,a.append(o),this.element.append(a);let s=this.live.filter(e=>Math.abs(e.x-n)<.4&&Math.abs(e.z-r)<.4&&e.ends-performance.now()>350).length;this.live.push({node:a,x:n+(s%2?.34:-.34)*Math.min(s,1),z:r,up:i+s*.2,ends:performance.now()+(gE[t]??800)})}frame(e){let t=performance.now();for(let n=this.live.length-1;n>=0;n--){let{node:r,x:i,z:a,up:o,ends:s}=this.live[n];if(t>=s){r.remove(),this.live.splice(n,1);continue}let c=e(i,o,a);r.style.transform=`translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`}}clear(){for(let{node:e}of this.live)e.remove();this.live.length=0}},vE=140,yE=9,bE=class extends E6{live=[];matrix4=new ry;twist=new cv;scale3=new X;colours=[];constructor(){super(new fb(1,.7),new w3({side:2}),vE),this.count=0,this.frustumCulled=!1,this.renderOrder=700;for(let e=0;e<vE;e++)this.setColorAt(e,new p2(`#ffffff`))}burst(e,t,n,r,i){for(let a=0;a<r&&this.live.length<vE;a++){let r=Math.random()*Math.PI*2,o=.8+Math.random()*2.2;this.live.push({at:new X(e,.5+Math.random()*.5,t),speed:new X(Math.cos(r)*o,2+Math.random()*2.6,Math.sin(r)*o),spin:new X(Math.random()*12-6,Math.random()*12-6,Math.random()*12-6),turn:new X(Math.random()*6,Math.random()*6,0),size:.09+Math.random()*.12,ends:i+.65+Math.random()*.3}),this.colours.push(new p2(n[a%n.length]))}}frame(e,t){for(let t=this.live.length-1;t>=0;t--)this.live[t].ends<e&&(this.live.splice(t,1),this.colours.splice(t,1));this.live.forEach((n,r)=>{n.speed.y-=yE*t,n.at.addScaledVector(n.speed,t),n.at.y<.03?(n.at.y=.03,n.speed.set(0,0,0)):n.turn.addScaledVector(n.spin,t),this.twist.setFromAxisAngle(new X(Math.sin(n.turn.x),Math.cos(n.turn.y),.3).normalize(),n.turn.x+n.turn.y);let i=n.size*Math.min(1,(n.ends-e)*6);this.setMatrixAt(r,this.matrix4.compose(n.at,this.twist,this.scale3.set(i,i,i))),this.setColorAt(r,this.colours[r])}),this.count=this.live.length,this.visible=this.count>0,this.instanceMatrix.needsUpdate=!0,this.instanceColor&&(this.instanceColor.needsUpdate=!0)}},xE=[],SE=5;function CE(e=SE){let t=performance.now();for(;xE.length>0&&performance.now()-t<e;)xE.shift()()}var wE=class{figure;scale;drawn=new Map;gone=!1;constructor(e,t){this.figure=e,this.scale=t,this.drawn.set(`idle 0`,this.draw(`idle`,0));for(let[t,n]of Object.entries(e.moods))for(let e=0;e<n;e++)this.want(t,e)}want(e,t){let n=`${e} ${t}`;this.drawn.has(n)||(this.drawn.set(n,null),xE.push(()=>{this.gone||this.drawn.set(n,this.draw(e,t))}))}at(e,t){let n=this.figure.moods[e],r=n?Math.min(n-1,Math.floor(t*n)):0;return n&&(this.drawn.get(`${e} ${r}`)??this.drawn.get(`${e} 0`))||this.drawn.get(`idle 0`)}draw(e,t){let{box:n,moods:r,rim:i=!0,draw:a}=this.figure,{canvas:o,ctx:s}=sc(n.width*this.scale,n.height*this.scale),c=t/(r[e]??1);return mc(s,0,0,n.width,n.height,this.scale,t=>{t.ctx.translate(-n.left,-n.top),a(t,{mood:e,t:c})},i?{}:{ink:0,paper:0}),function(e){let t=new sb(e);return t.minFilter=wg,t.magFilter=Sg,t.premultiplyAlpha=!0,t.anisotropy=2,t}(o)}dispose(){this.gone=!0;for(let e of this.drawn.values())e?.dispose()}},TE=.84,EE=`
  uniform vec4 uBox;
  uniform vec2 uSquash;
  uniform float uFlip;
  uniform float uTilt;
  uniform float uLift;
  uniform float uForward;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec2 p = (uBox.xy + uv * uBox.zw) * uSquash;
    p.x *= uFlip;
    float s = sin(uTilt);
    float c = cos(uTilt);
    p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
    vec4 foot = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec4 at = foot;
    at.xy += p + vec2(0.0, uLift);
    gl_Position = projectionMatrix * at;
    vec4 depth = projectionMatrix * (foot + vec4(0.0, 0.0, uForward, 0.0));
    gl_Position.z = depth.z / depth.w * gl_Position.w;
  }
`,eD=`
  uniform sampler2D uMap;
  uniform float uLit;
  uniform float uFade;
  uniform float uFoil;
  uniform float uBright;
  uniform float uTime;
  uniform vec4 uFlash;
  varying vec2 vUv;
  ${pT}
  void main() {
    vec4 c = texture2D(uMap, vUv);
    if (c.a < 0.01) discard;
    vec3 rgb = c.rgb / c.a;
    if (uFoil > 0.0) {
      float band = fract((vUv.x + vUv.y * 0.6) * 2.2 - uTime * 0.35);
      vec3 rainbow = 0.5 + 0.5 * cos(6.2832 * (band + vec3(0.0, 0.33, 0.67)));
      float l = dot(rgb, vec3(0.3, 0.59, 0.11));
      rgb = mix(rgb, rainbow * (0.35 + 0.8 * l), 0.42 * smoothstep(0.12, 0.3, l));
      rgb += vec3(0.55) * smoothstep(0.93, 1.0, band) * smoothstep(0.12, 0.3, l);
    }
    if (uBright > 0.0) {
      // Still wet: whatever was white is now one of three inks, and the rest is stronger.
      float white = 1.0 - smoothstep(0.1, 0.3, distance(rgb, vec3(0.96, 0.93, 0.86)));
      float band = floor(fract((vUv.x - vUv.y * 0.7) * 1.7 + uTime * 0.6) * 3.0);
      vec3 ink = band < 0.5 ? vec3(0.0, 0.74, 0.93) : band < 1.5 ? vec3(0.95, 0.2, 0.58) : vec3(1.0, 0.8, 0.05);
      float l = dot(rgb, vec3(0.3, 0.59, 0.11));
      rgb = mix(clamp(mix(vec3(l), rgb, 1.5), 0.0, 1.0), ink, white);
    }
    rgb = print(rgb, uLit);
    rgb = mix(rgb, uFlash.rgb, uFlash.a);
    gl_FragColor = vec4(rgb, 1.0) * c.a * uFade;
  }
`,tD=new fb(1,1),nD=class extends h6{u;constructor(e){let t={uMap:{value:null},uBox:{value:new Tv(-.5,0,1,1)},uSquash:{value:new sv(1,1)},uFlip:{value:1},uTilt:{value:0},uLift:{value:0},uForward:{value:TE},uLit:{value:1},uFade:{value:1},uFoil:{value:0},uBright:{value:0},uFlash:{value:new Tv(1,1,1,0)},...e};super(tD,new bb({vertexShader:EE,fragmentShader:eD,uniforms:t,side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})),this.u=t,this.frustumCulled=!1}wear({box:e,foot:t,tile:n}){this.u.uBox.value.set((e.left-t.x)/n,(t.y-e.top-e.height)/n,e.width/n,e.height/n)}dispose(){this.material.dispose()}};mv.enabled=!1;var rD=56*Math.PI/180,iD=26,aD=new X(0,Math.cos(rD),-Math.sin(rD)),oD=.13,sD=.16,cD=(e,t,n)=>Math.min(n,Math.max(t,e)),lD=e=>{let t=cD(e,0,1)-1;return t*t*(2.7*t+1.7)+1},uD=[`letterK`,`letterO`,`letterW`],dD=[`pow`,`biff`,`whap`],fD=e=>sh(e.kind)&&(e.dormant||e.resting||e.stolen>0),pD=[`exposed`,`signed`,`dazed`],mD={fireball:`pow`,frost:`flake`,brush:`brush`,kick:`kick`,ink:`crossed`,opinion:`boom`,chart:`boom`,elephant:`puff`},hD=class{element=document.createElement(`div`);renderer;scene=new h2;camera=new w8(iD,1,1,200);shared={uTime:{value:0}};city=new fT(this.shared);ground=new mE(this.shared);bars=new hE;scraps=new bE;popups=new _E;sheets=new Map;actors=new Map;props=[];loot=new Map;flashes=[];bolts=[];clouds=[];bubble=null;ice=new Map;badges=new Map;state=null;floor=null;pending=[];focus=new X;shake=0;target=null;pointed=null;inset={top:0,right:0,bottom:0,left:0};magnify=1;tilePixels=64;detail=1.5;ratio=Math.min(2,window.devicePixelRatio||1);slow=0;now=0;last=0;request=0;watcher;calm=window.matchMedia(`(prefers-reduced-motion: reduce)`);constructor(){this.renderer=new uw({antialias:!0,powerPreference:`high-performance`}),this.renderer.outputColorSpace=f0,this.renderer.sortObjects=!0,this.element.className=`stage`,this.element.append(this.renderer.domElement,this.popups.element),this.scene.add(this.city,this.ground,this.bars,this.scraps);for(let e=0;e<9;e++)this.addCloud(e);this.watcher=new ResizeObserver(()=>this.resize()),this.watcher.observe(this.element),this.renderer.domElement.addEventListener(`webglcontextrestored`,()=>this.state&&this.show(this.state)),this.request=requestAnimationFrame(this.frame)}show(e){this.pending=[],this.state=e,this.clearFloor(),this.floor?.dispose(),this.floor&&this.scene.remove(this.floor.group),this.arrive(e,!0),this.focus.set(e.player.x,0,e.player.y)}aim(e){this.target=e}hover(e){this.pointed=e}zoom(e){this.magnify=cD(this.magnify*e,.55,1.9),this.frameUp()}margins(e){this.inset=e,this.resize()}pick(e,t){let n=this.state;if(!n)return null;let r=this.element.getBoundingClientRect(),i=e-r.left,a=t-r.top,o=null,s=.62;for(let e of n.monsters){if(!H(n,e))continue;let t=this.project(e.x,0,e.y),r=Math.hypot((t.x-i)/this.tilePixels,(t.y-.5*this.tilePixels-a)/this.tilePixels/1.25);r>=s||(o={x:e.x,y:e.y},s=r)}if(o)return o;let c=new X(i/r.width*2-1,1-a/r.height*2,.5).unproject(this.camera);if(c.sub(this.camera.position),c.y>=0)return null;let l=-this.camera.position.y/c.y;return{x:Math.round(this.camera.position.x+c.x*l),y:Math.round(this.camera.position.z+c.z*l)}}dispose(){cancelAnimationFrame(this.request),this.watcher.disconnect(),this.clearFloor(),this.floor?.dispose();for(let e of this.sheets.values())e.dispose();this.city.dispose(),this.ground.dispose(),this.bars.dispose(),this.renderer.dispose(),this.element.remove()}play(e,t){this.hurry(),this.state=e;let n=.1,r=0,i=!1,a=!1,o=!1;for(let s of t)switch(s.type){case`step`:{let e=this.actors.get(s.who);e&&this.hop(e,s.to,s.who===0?0:.04,s.who===0?oD:oD*1.25,.2);break}case`strike`:{a=s.who===0;let e=s.who===0?0:n;r=e+.07,s.who!==0&&(n+=.11),this.after(e,()=>this.strike(s.who,s.at)),this.after(r,()=>this.flashAt(`slap`,s.at.x,s.at.y,.62,.16));break}case`throw`:{let e=n;r=e+.16,n+=.12,this.after(e,()=>{this.strike(s.who,s.to,.12),this.throwAt(uD[Math.floor(Math.random()*uD.length)],s.from,s.to,.16)});break}case`cast`:{a=!1;let t=s.from?s.spell===`route`?.04:r+.09:0;r=t+(s.spell===`fireball`||s.spell===`route`?.18:s.spell===`kick`?.12:.05),this.after(t,()=>this.cast(s.spell,s.from??e.player,s.to,s.spell!==`route`||!s.from));break}case`thunder`:r=.12,this.after(0,()=>{this.mood(0,`act`,.3),this.shout(`splash`,e.player.x,e.player.y,1.5);for(let t of e.monsters)H(e,t)&&!t.dormant&&this.flashAt(`boom`,t.x,t.y,1.3,.35);this.shake=.24});break;case`blast`:{let t=mD[s.kind];s.kind!==`fireball`&&s.kind!==`frost`&&(r=n+.05,n+=.12);let i=r;this.after(i,()=>{for(let n of s.cells)H(e,n)&&this.flashAt(t,n.x,n.y,s.kind===`elephant`?1.4:1.05,.32);(s.kind===`opinion`||s.kind===`elephant`||s.kind===`fireball`)&&(this.shake=Math.max(this.shake,.16))});break}case`hurt`:this.after(r,()=>this.hurt(s));break;case`laugh`:this.after(n,()=>this.say(s.who,`Ha ha ha!`,`word`));break;case`miss`:this.after(n,()=>this.pop(`Miss`,`word`,e.player));break;case`charged`:this.after(r,()=>this.pop(`-$${s.amount}`,`money`,e.player));break;case`bribed`:this.after(.2,()=>this.pop(`-$${s.amount}`,`money`,s.at)),this.after(.3,()=>this.flashAt(`puff`,s.at.x,s.at.y,.9,.3));break;case`freeze`:this.after(r,()=>{let e=this.actors.get(s.who);e&&(e.frozen=!0)});break;case`die`:this.after(r+.03,()=>{a&&!o&&this.shout(dD[Math.floor(Math.random()*dD.length)],s.at.x,s.at.y,.72),o=!0,this.fallApart(s.who,s.kind)});break;case`coffee`:case`colored`:this.after(n,()=>{let e=this.actors.get(s.by),t=this.actors.get(s.who);e&&t&&(e.shown||t.shown)&&(this.strike(s.by,s.at,.4),this.throwAt(s.type===`coffee`?`cup`:`dab`,{x:e.x,y:e.z},s.at,.2),this.after(.2,()=>{if(s.type===`colored`)return void(t.sprite.u.uBright.value=1);t.hp=Math.min(t.maxHp,t.hp+s.amount),t.shown&&this.pop(`+${s.amount}`,`heal`,s.at)}))});break;case`struck`:this.after(r,()=>this.flashAt(`crossed`,e.player.x,e.player.y,1,.45));break;case`talk`:this.after(n,()=>{this.say(s.who,w.lines[s.line],`say`),s.amount>0&&this.pop(`-${s.amount}`,`mana`,e.player)});break;case`erased`:this.after(r+.05,()=>this.flashAt(`puff`,s.at.x,s.at.y,1,.35));break;case`split`:case`copy`:case`delivered`:this.after(r+.04,()=>{let t=e.monsters.find(e=>e.id===s.who);if(!t)return;let n=this.actor(t,e);n.x=s.from.x,n.z=s.from.y,this.hop(n,s.to,0,.2,.45),s.type!==`split`&&H(e,s.to)&&this.flashAt(`puff`,s.to.x,s.to.y,.8,.3)});break;case`notice`:this.after(.05,()=>this.say(s.who,`!`,`alarm`));break;case`wake`:this.after(r,()=>{let e=this.actors.get(s.who);e&&(e.still=!1,this.scraps.burst(e.x,e.z,[`#8a4fc7`,`#e2432b`,`#dff0fa`],12,this.now),this.say(s.who,`!`,`alarm`))});break;case`summon`:this.after(n,()=>this.flashAt(`puff`,s.at.x,s.at.y,1.1,.35));break;case`variants`:this.after(n,()=>{for(let t of e.monsters)(t.kind===`gareb`||t.kind===`variant`)&&this.flashAt(`puff`,t.x,t.y,1.3,.4);this.shake=.12});break;case`line`:this.after(.05,()=>this.say(s.who,E[s.line],`say`));break;case`blink`:this.after(0,()=>{let e=this.actors.get(s.who);e&&(this.flashAt(`puff`,s.from.x,s.from.y,.9,.3),e.hop=null,e.x=s.to.x,e.z=s.to.y,this.flashAt(`zap`,s.to.x,s.to.y,.9,.22))});break;case`pickup`:this.after(oD*.6,()=>this.collect(s.at));break;case`earned`:this.after(r+.1,()=>this.pop(`+$${s.amount}`,`money`,s.at));break;case`allowance`:this.after(.4,()=>this.pop(`+$${s.amount}`,`money`,e.player));break;case`heal`:this.after(i?.45:.04,()=>this.pop(`+${s.amount}`,`heal`,e.player));break;case`mana`:this.after(.04,()=>this.pop(`+${s.amount}`,`mana`,e.player));break;case`bookmark`:this.after(r+.1,()=>this.say(0,`I have a note!`,`say`));break;case`climb`:this.climb(e),i=!0;break;case`won`:this.after(r+.1,()=>{for(let t=0;t<4;t++)this.after(t*.16,()=>this.scraps.burst(e.player.x,e.player.y,[`#ffd23f`,`#e2432b`,`#1f7fb8`,`#fbf3df`,`#6b35b5`],34,this.now))});break;case`lost`:this.after(r+.12,()=>this.throwOut())}this.after(.02,()=>this.settle(e))}after(e,t){this.pending.push({at:this.now+e,run:t})}hurry(){let e=this.pending.sort((e,t)=>e.at-t.at);this.pending=[];for(let{run:t}of e)t();this.pending.length>0&&this.hurry()}sheet(e,t,n=this.detail){let r=this.sheets.get(e);return r||(r=new wE(t(),n),this.sheets.set(e,r)),r}sprite(e){let t=new nD(this.shared);return t.wear(e.figure),t.u.uMap.value=e.at(`idle`,0),this.scene.add(t),t}actor(e,t){let n=this.actors.get(e.id);if(n)return n;let r=lh(e,t),i=this.sheet(`${e.kind} ${r}`,()=>ch(e.kind,r));return n=this.enter(e.id,e.kind,i,e),n.hp=e.hp,n.maxHp=e.maxHp,n.still=fD(e),n.shown=H(t,e),n.fade=+!!n.shown,n.sprite.u.uFoil.value=+!!e.foil,this.actors.set(e.id,n),n}enter(e,t,n,r){return{id:e,kind:t,sheet:n,sprite:this.sprite(n),x:r.x,z:r.y,hop:null,lunge:null,mood:`idle`,moodStart:0,moodEnds:0,flash:0,shown:!0,fade:1,hp:1,maxHp:1,still:!1,frozen:!1,gone:null,phase:Tc(e+1)()}}heroActor(e){let t=e.hero,n=this.actors.get(t.id);return n||(n=this.enter(t.id,`hero`,this.sheet(`hero ${e.look}`,()=>(e=>ah(od(e)))(e.look)),t),n.hp=t.hp,n.maxHp=t.maxHp,this.actors.set(t.id,n),n)}dressReader(e){let{kind:t,hat:n,cape:r}=e.player,i=this.actors.get(0),a=this.sheet(`reader ${e.look} ${t} ${n} ${r}`,()=>dh(e.look,t,n,r),Math.max(this.detail,1.6));if(i?.sheet===a)return;let o=this.enter(0,`reader`,a,e.player);i&&(o.x=i.x,o.z=i.z,o.hop=i.hop,this.scene.remove(i.sprite),i.sprite.dispose()),this.actors.set(0,o)}settle(e){if(e!==this.state)return;this.dressReader(e),this.floor?.show(e,this.now);let t=new Set([0]);for(let n of e.monsters){t.add(n.id);let r=this.actor(n,e);r.shown=H(e,n)||n.dormant&&e.seen[n.y*e.size+n.x],r.still=fD(n),r.sprite.u.uBright.value=+!!n.bright,r.frozen=n.frozen>0,r.maxHp=n.maxHp,r.hop||r.x===n.x&&r.z===n.y||this.hop(r,n,0,.1,0),(n.kind===`gareb`||n.kind===`variant`)&&this.redress(r,n,e)}if(e.hero){t.add(e.hero.id);let n=this.heroActor(e);n.shown=H(e,e.hero),n.hop||n.x===e.hero.x&&n.z===e.hero.y||this.hop(n,e.hero,0,.1,0)}let n=this.actors.get(0);n.hop||n.gone!==null||n.x===e.player.x&&n.z===e.player.y||this.hop(n,e.player,0,.1,0);for(let e of this.actors.values())!t.has(e.id)&&e.gone===null&&this.fallApart(e.id,e.kind,!1);this.furnish(e),this.layOut(e)}redress(e,t,n){let r=lh(t,n);e.sheet=this.sheet(`${t.kind} ${r}`,()=>ch(t.kind,r))}furnish(e){let t=new Set(this.props.map(t=>t.cell.y*e.size+t.cell.x));e.tiles.forEach((n,r)=>{if(!e.seen[r]||t.has(r)||n!==L.Furniture&&n!==L.Counter)return;let i={x:r%e.size,y:Math.floor(r/e.size)},{furniture:a}=this.floor.theme,o=a[Math.floor(Tc(e.seed+e.floor*131+r)()*a.length)],s=n===L.Counter?this.sheet(`speculator`,()=>uh(Sf,6,76)):this.sheet(`furniture ${o}`,()=>(e=>e===`toy`?ah(Ed,{idle:1}):uh((e=>rh[e])(e),1,72))(o));this.props.push(this.prop(s,i,n===L.Counter))})}prop(e,t,n){let r=this.state,i=Math.hypot(t.x-r.player.x,t.y-r.player.y);return{sprite:this.sprite(e),sheet:e,cell:t,born:this.now+.06+i*.022,moving:n,gone:null}}layOut(e){let t=new Set;for(let{x:n,y:r,what:i}of e.loot){if(!e.seen[r*e.size+n])continue;let a=`${n} ${r} ${i}`;if(t.add(a),this.loot.has(a))continue;let o=i===`hat`||i===`cape`,s=this.sheet(`loot ${i}`,()=>uh(vf(i),o||i===`change`?4:1,o?76:112));this.loot.set(a,this.prop(s,{x:n,y:r},!0))}for(let[e,n]of this.loot)!t.has(e)&&n.gone===null&&(n.gone=this.now)}collect(e){for(let t of this.loot.values())t.cell.x===e.x&&t.cell.y===e.y&&t.gone===null&&(t.gone=this.now)}arrive(e,t=!1){this.floor=new oE(e,this.shared.uTime),this.scene.add(this.floor.group),this.city.climb(e.floor,e.size,t),this.dressReader(e);let n=this.actors.get(0);n.x=e.player.x,n.z=e.player.y,n.hop=null,this.settle(e),this.frameUp(),this.scatterClouds(e)}climb(e){let t=this.floor,n=this.actors.get(0),r=n?{x:n.x,z:n.z}:{x:e.player.x,z:e.player.y};this.clearFloor(!0);let i={x:e.player.x-r.x,z:e.player.y-r.z};t&&(this.scene.remove(t.group),t.dispose()),this.focus.x+=i.x,this.focus.z+=i.z;let a=this.city.position.clone();this.arrive(e),this.city.shift(a.x+i.x-this.city.position.x,a.z+i.z-this.city.position.z);let o=this.actors.get(0);o.hop={fromX:e.player.x,fromZ:e.player.y,toX:e.player.x,toZ:e.player.y,start:this.now,length:.36,height:.9}}clearFloor(e=!1){for(let t of[...this.actors.values()])e&&t.id===0||(this.scene.remove(t.sprite),t.sprite.dispose(),this.actors.delete(t.id));for(let{sprite:e}of[...this.props,...this.loot.values(),...this.flashes,...[...this.ice.values()].map(e=>({sprite:e})),...this.badges.values()])this.scene.remove(e),e.dispose();this.props=[],this.loot.clear(),this.flashes=[],this.ice.clear(),this.badges.clear(),this.popups.clear();for(let e of[...this.sheets.keys()])/^(reader|loot|effect|cloud|speculator)/.test(e)||(this.sheets.get(e).dispose(),this.sheets.delete(e))}throwOut(){let e=this.actors.get(0);e&&(e.gone=this.now),this.shake=.2}fallApart(e,t,n=!0){let r=this.actors.get(e);r&&r.gone===null&&(r.gone=this.now,n&&r.shown&&(this.scraps.burst(r.x,r.z,{henchman:[`#7bbf5a`,`#6b35b5`,`#fbf3df`],spill:[`#2a2350`,`#6f7fd0`],longbox:[`#fbf3df`,`#c99a5f`],inker:[`#22222e`,`#fbf3df`],penciler:[`#fdfaf0`,`#c5d1e4`,`#6f83ab`],ghost:[`#d5e8f0`,`#7396b8`],figure:[`#8a4fc7`,`#ffd23f`,`#e2432b`],intern:[`#8fcdf0`,`#c98a4a`],colorist:[`#00a0c6`,`#e0218a`,`#f5c400`],letterer:[`#ffd23f`,`#58b4dd`,`#e2432b`],creditor:[`#7bbf5a`,`#dff0d0`],sidekick:[`#1f9d94`,`#ffd23f`,`#e2432b`],distributor:[`#c99a5f`,`#fbf3df`],todd:[`#d8232a`,`#22222e`]}[t]??[`#fbf3df`,`#e2432b`,`#dfe6f5`],t===`gareb`||t===`todd`?60:13,this.now),t===`gareb`||t===`todd`)&&(this.shake=.3))}hop(e,t,n,r,i){let a=()=>{e.hop={fromX:e.x,fromZ:e.z,toX:t.x,toZ:t.y,start:this.now,length:r,height:i},t.x!==e.x&&this.face(e,t.x-e.x)};n>0?this.after(n,a):a()}face(e,t){t!==0&&(e.sprite.u.uFlip.value=t>0?1:-1)}mood(e,t,n){let r=this.actors.get(e);r&&(r.mood=t,r.moodStart=this.now,r.moodEnds=this.now+n)}strike(e,t,n=1){let r=this.actors.get(e);if(!r)return;let i=t.x-r.x,a=t.y-r.z,o=Math.hypot(i,a)||1;this.face(r,i),r.lunge={x:i/o*.42*n,z:a/o*.42*n,start:this.now},this.mood(e,`act`,.26)}hurt({who:e,amount:t,soaked:n,at:r}){let i=this.actors.get(e);if(n>0&&this.pop(`${n}`,`soaked`,r),t>0||n===0){let n=e===0?`hurt`:t>=10?`big`:`hit`;this.pop(`${t}`,n,r)}i&&(i.hp-=t,i.frozen=!1,i.flash=1,this.mood(e,`hurt`,.2),e===0&&t>0&&(this.shake=Math.max(this.shake,Math.min(.22,.05+t*.012))))}cast(e,t,n,r=!0){this.mood(0,`act`,.26);let i=this.actors.get(0);if(i&&n&&this.face(i,n.x-i.x),e===`bolt`&&n){let e=function(e,t,n){let r=new X(1,0,0),i=t.clone().sub(e),a=r.clone().multiplyScalar(-i.dot(n)).addScaledVector(n,i.dot(r)).normalize(),o=Math.max(4,Math.ceil(i.length()*1.7)+2),s=Array.from({length:o},(t,n)=>{let r=n/(o-1),s=n===0||n===o-1?0:(n%2?1:-1)*(.1+Math.random()*.16);return e.clone().addScaledVector(i,r).addScaledVector(a,s)}),c=(e,t,n)=>{let r=s.flatMap((t,n)=>{let r=e*(n===o-1?.25:1);return[...t.clone().addScaledVector(a,r).toArray(),...t.clone().addScaledVector(a,-r).toArray()]}),i=s.slice(1).flatMap((e,t)=>[t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2]),c=new f3;c.setAttribute(`position`,new T4(r,3)),c.setIndex(i);let l=new h6(c,new w3({color:t,depthTest:!1,side:2,transparent:!0}));return l.renderOrder=n,l.frustumCulled=!1,l},l=new o2;return l.add(c(.15,`#17131f`,800),c(.09,`#ffe14d`,801),c(.035,`#ffffff`,802)),l}(new X(t.x,.75,t.y),new X(n.x,.6,n.y),aD);this.scene.add(e),this.bolts.push({group:e,ends:this.now+.15}),this.after(.05,()=>this.flashAt(`zap`,n.x,n.y,.9,.2))}else e===`fireball`&&n?this.throwAt(`pow`,t,n,.18):e===`route`&&n?this.throwAt(`paper`,t,n,.18):e===`bribe`&&n?this.throwAt(`bill`,t,n,.2):e===`draw`&&n?this.flashAt(`puff`,n.x,n.y,1.1,.35):e===`prank`&&n?this.throwAt(`signed`,t,n,.12):e===`identify`&&n?this.flashAt(`exposed`,n.x,n.y,1.3,.35):e===`hide`?this.flashAt(`puff`,t.x,t.y,1.2,.35):e===`kick`&&n?(this.strike(0,n,1.2),this.after(.06,()=>this.flashAt(`kick`,n.x,n.y,.9,.22))):e===`ward`&&this.flashAt(`zap`,t.x,t.y,1.2,.25);let a=n??t;r&&this.after(n?.08:0,()=>this.shout(e,a.x,a.y))}effectSheet(e){return this.sheet(`effect ${e}`,()=>({draw:t=>bw[e](t,0),box:{left:-22,top:-50,width:116,height:126},foot:{x:36,y:36},rim:!1,moods:{idle:1},tile:72}),1.4)}flashAt(e,t,n,r,i){let a=new X(t,.42,n);this.addFlash(e,{from:a,to:a,size:r,length:i,spin:0,grow:!0})}throwAt(e,t,n,r){this.addFlash(e,{from:new X(t.x,.7,t.y),to:new X(n.x,.55,n.y),size:.5,length:r,spin:14,grow:!1})}addFlash(e,t){let n=this.sprite(this.effectSheet(e));n.renderOrder=750,n.u.uForward.value=1.6,this.flashes.push({...t,sprite:n,start:this.now})}shout(e,t,n,r=1){let i=this.sheet(`effect noise ${e}`,()=>({draw:t=>xw[e](t,0),box:{left:-130,top:-20,width:332,height:112},foot:{x:36,y:36},rim:!1,moods:{idle:1},tile:72}),1.6),a=this.sprite(i);a.renderOrder=800,a.u.uForward.value=4;let o=new X(t,1.15,n);this.flashes.push({sprite:a,start:this.now,length:.55,from:o,to:o.clone().setY(1.4),size:r,spin:0,grow:!0})}pop(e,t,{x:n,y:r}){this.popups.add(e,t,n,r)}say(e,t,n){let r=this.actors.get(e);r?.shown&&this.popups.add(t,n,r.x,r.z,1.45)}frame=e=>{this.request=requestAnimationFrame(this.frame);let t=e/1e3,n=Math.min(.05,Math.max(.001,t-this.last));this.last=t,this.now+=n,this.shared.uTime.value=this.now,CE();let r=this.pending.filter(e=>e.at<=this.now).sort((e,t)=>e.at-t.at);if(r.length>0){this.pending=this.pending.filter(e=>e.at>this.now);for(let{run:e}of r)e()}this.ground.begin(),this.bars.begin(),this.floor?.light.frame(n),this.markThreats();for(let e of this.actors.values())this.pose(e,n);this.standProps(n),this.fly(),this.scraps.frame(this.now,n),this.city.frame(n),this.drift(n),this.ground.flush(),this.bars.flush(),this.follow(n),this.popups.frame((e,t,n)=>this.project(e,t,n)),this.renderer.render(this.scene,this.camera),this.pace(n)};pose(e,t){let{sprite:n,sheet:r,hop:i}=e,{u:a}=n,o=0,s=1;if(i){let t=cD((this.now-i.start)/i.length,0,1),n=(e=>1-(1-e)*(1-e))(t);e.x=i.fromX+(i.toX-i.fromX)*n,e.z=i.fromZ+(i.toZ-i.fromZ)*n,o=Math.sin(t*Math.PI)*i.height,s=1+Math.sin(t*Math.PI*2)*.05,t>=1&&(e.hop=null)}let c=e.x,l=e.z;if(e.lunge){let t=(this.now-e.lunge.start)/sD;if(t>=1)e.lunge=null;else{let n=Math.sin(t*Math.PI);c+=e.lunge.x*n,l+=e.lunge.z*n}}e.fade+=(+!!e.shown-e.fade)*(1-Math.exp(-t*16)),e.flash=Math.max(0,e.flash-t*7);let u=e.fade,d=0,f=1;if(e.gone!==null){let t=this.now-e.gone;if(e.id===0)o+=t*7-t*t*5,c+=t*5,d=-t*13,f=s=Math.max(.05,1-t*.7),u=t>1.3?0:1;else if(d=-t*3.4,s=Math.max(.05,1-t*3),u*=Math.max(0,1-t*3.6),t>.3){this.scene.remove(n),n.dispose(),this.actors.delete(e.id),this.ice.get(e.id)?.removeFromParent(),this.ice.delete(e.id),this.pin(e,c,l,0);return}}e.id===0&&this.state.player.hidden>0&&(u*=.68);let p=this.now<e.moodEnds,m=p?e.mood:e.still?`rest`:`idle`,h=p?(this.now-e.moodStart)/(e.moodEnds-e.moodStart):e.frozen||e.still?0:(this.now*.85+e.phase)%1;n.position.set(c,0,l+.2),n.renderOrder=10+l*2,n.visible=u>.02,a.uMap.value=r.at(m,h),a.uLift.value=o,a.uSquash.value.set(f*(2-s),s),a.uTilt.value=d,a.uFade.value=u,a.uFlash.value.set(1,1,1,e.flash*.85);let g=this.floor?.light.at(e.x,e.z)??1;if(a.uLit.value=e.id===0?1:Math.min(1,g*1.3),u>.1&&e.gone===null&&this.ground.shadow(c,l+.16,e.kind===`gareb`||e.kind===`variant`||e.kind===`todd`?1.25:.86,u*(1-o*.5)),this.chill(e,c,l,u),this.pin(e,c,l,u),e.id===0)this.shield(c,l);else if(e.gone===null&&e.hp<e.maxHp&&e.shown&&e.kind!==`gareb`){let t=e.kind===`todd`;this.bars.bar(c,l,t?1.95:1.5,cD(e.hp/e.maxHp,0,1),t?1.5:.86,a.uFoil.value>0||e.kind===`hero`,u)}e.id===this.target&&e.shown&&e.gone===null&&this.ground.ring(c,l+.1)}chill(e,t,n,r){let i=this.ice.get(e.id);e.frozen?(i||(i=this.sprite(this.effectSheet(`ice`)),this.ice.set(e.id,i)),i.position.set(t,0,n+.2),i.renderOrder=10.5+n*2,i.u.uLift.value=.42,i.u.uSquash.value.set(1.12,1.12),i.u.uFade.value=r):i&&(this.scene.remove(i),i.dispose(),this.ice.delete(e.id),this.scraps.burst(t,n,[`#9fe0f7`,`#ffffff`],7,this.now))}pin(e,t,n,r){let i=e.id===0||e.gone!==null?void 0:this.state?.monsters.find(t=>t.id===e.id),a=i?pD.filter(e=>i[e]>0&&(e!==`dazed`||i.signed===0)):[];pD.forEach(i=>{let o=`${e.id} ${i}`,s=this.badges.get(o),c=a.indexOf(i);if(c<0){if(!s)return;this.scene.remove(s.sprite),s.sprite.dispose(),this.badges.delete(o);return}s||(s={sprite:this.sprite(this.effectSheet(i)),who:e.id},this.badges.set(o,s));let{sprite:l}=s,u=i===`dazed`;l.position.set(t+(u?Math.sin(this.now*5)*.08:(c-(a.length-1)/2)*.5),0,n+.22),l.renderOrder=10.7+n*2,l.u.uLift.value=u?1.05:.3,l.u.uSquash.value.set(.8,.8),l.u.uFade.value=r})}shield(e,t){let n=this.state;if(n.player.ward<=0){this.bubble&&(this.bubble.visible=!1);return}this.bubble??=this.sprite(this.effectSheet(`bubble`));let{u:r}=this.bubble,i=1+Math.sin(this.now*3)*.02;this.bubble.visible=!0,this.bubble.position.set(e,0,t+.2),this.bubble.renderOrder=10.6+t*2,r.uLift.value=.44,r.uSquash.value.set(1.02*i,1.02/i),r.uFade.value=.45+.55*cD(n.player.ward/Math.max(1,_n(n)),0,1)}standProps(e){let{light:t}=this.floor??{},n=(e,n)=>{let{sprite:r,sheet:i,cell:a,born:o,moving:s}=e,c=lD((this.now-o)/.3),l=t?.at(a.x,a.y)??1;if(r.position.set(a.x,0,a.y+(n?.1:.24)),r.renderOrder=9.6+a.y*2,r.visible=this.now>=o,r.u.uSquash.value.set(1,Math.max(.01,c)),r.u.uLit.value=Math.min(1,l*1.15),s&&(r.u.uMap.value=i.at(`idle`,(this.now*.6+a.x*.37)%1)),n&&(r.u.uLift.value=.07+Math.abs(Math.sin(this.now*2.4+a.x+a.y*2))*.09),e.gone!==null){let t=(this.now-e.gone)/.28;if(r.u.uLift.value+=t*.9,r.u.uFade.value=Math.max(0,1-t),t>=1)return this.scene.remove(r),r.dispose(),!1}else this.now>=o&&this.ground.shadow(a.x,a.y+(n?.1:.2),n?.5:1,l*.9);return!0};for(let e of this.props)n(e,!1);for(let[e,t]of this.loot)n(t,!0)||this.loot.delete(e)}fly(){this.flashes=this.flashes.filter(({sprite:e,start:t,length:n,from:r,to:i,size:a,spin:o,grow:s})=>{let c=(this.now-t)/n;if(c>=1)return this.scene.remove(e),e.dispose(),!1;e.position.lerpVectors(r,i,c);let l=s?a*(.45+.75*lD(Math.min(1,c*2.4))):a;return e.u.uSquash.value.set(l,l),e.u.uTilt.value=o*c,e.u.uFade.value=s?cD((1-c)*2.6,0,1):1,!0}),this.bolts=this.bolts.filter(({group:e,ends:t})=>{if(this.now<t)return!0;this.scene.remove(e);for(let t of e.children)t.geometry.dispose(),t.material.dispose();return!1})}markThreats(){let e=this.state;if(e){for(let{cells:t,kind:n,fuse:r}of e.threats)for(let i of t)H(e,i)&&this.ground.mark(i.x,i.y,n,r<=1?1:.25);this.pointed&&e.seen[this.pointed.y*e.size+this.pointed.x]&&this.ground.hover(this.pointed.x,this.pointed.y)}}project(e,t,n){let r=new X(e,0,n).addScaledVector(aD,t).project(this.camera);return{x:(r.x+1)/2*this.element.clientWidth,y:(1-r.y)/2*this.element.clientHeight}}follow(e){let t=this.actors.get(0);if(t&&t.gone===null){let n=1-Math.exp(-e*8);this.focus.x+=(t.x-this.focus.x)*n,this.focus.z+=(t.z-this.focus.z)*n}this.shake=this.calm.matches?0:Math.max(0,this.shake-e*.7);let n=this.shake*this.shake*5,r=this.element.clientHeight/this.tilePixels/2/Math.tan(iD*Math.PI/360);this.camera.position.set(this.focus.x+Math.sin(this.now*71)*n,r*Math.sin(rD),this.focus.z+r*Math.cos(rD)+Math.cos(this.now*83)*n),this.camera.rotation.set(-rD,0,0),this.camera.updateMatrixWorld()}frameUp(){let{clientWidth:e,clientHeight:t}=this.element,n=e-this.inset.left-this.inset.right,r=t-this.inset.top-this.inset.bottom;this.tilePixels=cD(Math.min(n/9.2,r/7.4),38,88)*this.magnify,this.detail=cD(this.tilePixels*this.ratio/72,1,2.2)}resize(){let{clientWidth:e,clientHeight:t}=this.element;if(e===0||t===0)return;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t),this.camera.aspect=e/t;let{top:n,right:r,bottom:i,left:a}=this.inset;this.camera.setViewOffset(e,t,(r-a)/2,(i-n)/2,e,t),this.camera.updateProjectionMatrix(),this.frameUp()}pace(e){xE.length>0||document.hidden||(this.slow=this.slow*.97+e*.03,this.slow>.024&&this.ratio>1&&(this.ratio=Math.max(1,this.ratio*.8),this.slow=.012,this.resize()))}addCloud(e){let t=this.sheet(`cloud ${e%3}`,()=>({draw:t=>(e=>t=>{let n=new vc(26,12),r=[[[6,8,6],[13,6,6],[20,8,5]],[[7,8,5],[15,7,5],[20,9,4]],[[5,9,4],[11,7,6],[19,7,5]]][e%3];for(let[e,t,i]of r)n.oval(e,t,i,i*.75,`#aebbd8`);for(let[e,t,i]of r)n.oval(e,t-1,i*.9,i*.6,`#dfe6f5`);n.stamp(t,-8,8)})(e%3)(t),box:{left:-20,top:-4,width:140,height:80},foot:{x:48,y:40},moods:{idle:1},tile:17}),1.5),n=this.sprite(t);n.renderOrder=-5,n.u.uForward.value=0,n.u.uFade.value=.92,this.clouds.push({sprite:n,speed:.12+e%4*.07})}scatterClouds(e){let t=Tc(e.floor+5);for(let{sprite:n}of this.clouds){n.visible=e.floor>5;let r=t()*Math.PI*2,i=e.size*(.75+t()*.7);n.position.set(e.size/2+Math.cos(r)*i,-5-t()*4,e.size/2+Math.sin(r)*i)}}drift(e){let t=this.state;if(t)for(let{sprite:n,speed:r}of this.clouds)n.position.x+=r*e,n.position.x>t.size*2.2&&(n.position.x=-t.size*1.2)}},gD={henchman:`h`,spill:`o`,issue:`w`,longbox:`b`,penciler:`p`,inker:`i`,ghost:`g`,figure:`f`,letterer:`l`,colorist:`c`,sidekick:`s`,crossover:`x`,intern:`n`,editor:`e`,creditor:`r`,columnist:`m`,distributor:`d`,todd:`T`,gareb:`G`,variant:`G`},_D={henchman:`#6fd08a`,spill:`#9aa6ff`,issue:`#ff7d6b`,longbox:`#dba868`,penciler:`#ffd23f`,inker:`#b7a6ff`,ghost:`#dfe8ff`,figure:`#ff9ed0`,letterer:`#ff9a4d`,colorist:`#63d8f2`,sidekick:`#ffe38a`,crossover:`#ff6f9f`,intern:`#a5dcff`,editor:`#ff5a48`,creditor:`#7fe08d`,columnist:`#e6b3ff`,distributor:`#e0a35e`,todd:`#ff4a33`,gareb:`#ffd23f`,variant:`#ffd23f`},vD={brush:[`#27316f`,`#3f5be0`],kick:[`#5e3a1a`,`#c4660d`],ink:[`#5c1c2a`,`#c81f2c`],opinion:[`#5a4717`,`#a87a0c`],chart:[`#5c1c2a`,`#c81f2c`],elephant:[`#3b3a55`,`#6d6a86`]},yD=`#5470b0`,bD=e=>e===`change`?[`$`,`#ffd23f`]:e===`hat`?[`^`,`#c79bff`]:e===`cape`?[`[`,`#ff6a55`]:_e(e)||be(e)?[`?`,`#8fd8ff`]:[`!`,`#ffb066`],xD=[`&`,`#c9a27a`],SD={[L.Void]:[` `,`#000`],[L.Floor]:[`.`,`#6d7da6`],[L.Wall]:[`#`,`#8ea4dc`],[L.Door]:[`+`,`#e8b36a`],[L.OpenDoor]:[`'`,`#e8b36a`],[L.Stairs]:[`<`,`#ffd23f`],[L.Furniture]:xD,[L.Pillar]:[`O`,`#8ea4dc`],[L.Counter]:[`=`,`#ffd23f`]};function CD(e,t,n){let r=n*e.size+t;if(t<0||n<0||t>=e.size||n>=e.size||!e.seen[r])return null;let i=e.visible[r],a=i?e.threats.filter(e=>e.cells.some(e=>e.x===t&&e.y===n)).sort((e,t)=>e.fuse-t.fuse)[0]:void 0,o=([e,t])=>({letter:e,colour:i?t:yD,back:a?vD[a.kind][+(a.fuse<=1)]:null});if(e.player.x===t&&e.player.y===n)return o([`@`,`#ffffff`]);let s=i?nt(e,t,n):void 0;if(s)return o(wD(s));if(e.hero&&i&&e.hero.x===t&&e.hero.y===n)return o([`@`,`#5fd0ff`]);let c=e.loot.find(e=>e.x===t&&e.y===n);return c?o(bD(c.what)):e.tiles[r]===L.Void?null:o(SD[e.tiles[r]])}function wD({kind:e,dormant:t,frozen:n,bright:r,exposed:i,signed:a}){return e===`figure`&&t?xD:[gD[e],n>0?`#8fe4ff`:i||a?`#ffd23f`:r?`#ffffff`:_D[e]]}var TD=(e,t,n)=>Math.min(n,Math.max(t,e)),ED=.26,eO=`"Martian Mono Variable", ui-monospace, monospace`,tO=class{element=document.createElement(`div`);canvas=document.createElement(`canvas`);popups=new _E;watcher;state=null;flashes=[];target=null;pointed=null;inset={top:0,right:0,bottom:0,left:0};magnify=1;tile=24;focus={x:0,y:0};request=0;last=0;constructor(){this.element.className=`stage stage-typed`,this.element.append(this.canvas,this.popups.element),this.watcher=new ResizeObserver(()=>this.resize()),this.watcher.observe(this.element),this.request=requestAnimationFrame(this.frame)}show(e){this.state=e,this.flashes=[],this.popups.clear(),this.focus.x=e.player.x,this.focus.y=e.player.y}play(e,t){this.state=e;let n=t=>t===0?e.player:e.monsters.find(e=>e.id===t),r=(t,n)=>{H(e,t)&&this.flashes.push({at:{x:t.x,y:t.y},colour:n,ends:performance.now()/1e3+ED})};for(let i of t)switch(i.type){case`hurt`:r(i.at,i.who===0?`#d63a26`:`#ffffff`),i.amount>0&&this.popups.add(String(i.amount),i.who===0?`hurt`:`hit`,i.at.x,i.at.y,.5);break;case`blast`:for(let e of i.cells)r(e,i.kind===`frost`?`#8fd8ff`:`#ff9a3d`);break;case`cast`:i.to&&r(i.to,`#ffd23f`);break;case`bribed`:this.popups.add(`-$${i.amount}`,`money`,i.at.x,i.at.y,.5);break;case`thunder`:for(let t of e.monsters)r(t,`#ffd23f`);break;case`heal`:this.popups.add(`+${i.amount}`,`heal`,e.player.x,e.player.y,.5);break;case`mana`:this.popups.add(`+${i.amount}`,`mana`,e.player.x,e.player.y,.5);break;case`earned`:this.popups.add(`+$${i.amount}`,`money`,i.at.x,i.at.y,.5);break;case`charged`:this.popups.add(`-$${i.amount}`,`money`,e.player.x,e.player.y,.5);break;case`notice`:case`wake`:{let t=n(i.who);t&&H(e,t)&&this.popups.add(`!`,`alarm`,t.x,t.y,.7);break}case`line`:case`talk`:{let t=n(i.who);t&&H(e,t)&&this.popups.add(i.type===`line`?E[i.line]:w.lines[i.line],`say`,t.x,t.y,.8);break}case`climb`:this.show(e)}}aim(e){this.target=e}hover(e){this.pointed=e}zoom(e){this.magnify=TD(this.magnify*e,.5,2.2),this.resize()}margins(e){this.inset=e,this.resize()}pick(e,t){let n=this.element.getBoundingClientRect(),r=this.corner();return{x:Math.floor((e-n.left-r.x)/this.tile),y:Math.floor((t-n.top-r.y)/this.tile)}}dispose(){cancelAnimationFrame(this.request),this.watcher.disconnect(),this.element.remove()}corner(){let{clientWidth:e,clientHeight:t}=this.element,{top:n,right:r,bottom:i,left:a}=this.inset;return{x:Math.round(a+(e-a-r)/2-(this.focus.x+.5)*this.tile),y:Math.round(n+(t-n-i)/2-(this.focus.y+.5)*this.tile)}}resize(){let{clientWidth:e,clientHeight:t}=this.element,n=window.devicePixelRatio||1;this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.tile=Math.round(TD(Math.min(e/13,(t-this.inset.bottom)/13),24,42)*this.magnify)}frame=e=>{this.request=requestAnimationFrame(this.frame);let t=this.state;if(!t)return;let n=e/1e3,r=1-Math.exp(-Math.min(.05,n-this.last)*12);this.last=n,this.focus.x+=(t.player.x-this.focus.x)*r,this.focus.y+=(t.player.y-this.focus.y)*r,this.type(t,n);let{x:i,y:a}=this.corner();this.popups.frame((e,t,n)=>({x:i+(e+.5)*this.tile,y:a+(n+.5-t)*this.tile}))};type(e,t){let{tile:n}=this,r=this.canvas.getContext(`2d`),i=window.devicePixelRatio||1;r.setTransform(1,0,0,1,0,0),r.fillStyle=`#0e1730`,r.fillRect(0,0,this.canvas.width,this.canvas.height),r.scale(i,i);let a=this.corner();r.translate(a.x,a.y),r.font=`700 ${Math.round(n*.86)}px ${eO}`,r.textAlign=`center`,r.textBaseline=`middle`,this.flashes=this.flashes.filter(e=>e.ends>t);for(let t=0;t<e.size;t++)for(let i=0;i<e.size;i++){let a=CD(e,i,t);if(!a)continue;let o=this.flashes.find(e=>e.at.x===i&&e.at.y===t),s=o?.colour??a.back;s&&(r.fillStyle=s,r.fillRect(i*n,t*n,n,n)),r.fillStyle=o?`#14213f`:s?`#ffffff`:a.colour,r.fillText(a.letter,(i+.5)*n,(t+.54)*n)}let o=Math.max(2,Math.round(n/12));for(let t of e.monsters)H(e,t)&&!t.dormant&&(t.hp<t.maxHp&&t.kind!==`gareb`&&(r.fillStyle=`#4a4468`,r.fillRect(t.x*n+2,t.y*n,n-4,o+1),r.fillStyle=`#ff5a48`,r.fillRect(t.x*n+2,t.y*n,(n-4)*(t.hp/t.maxHp),o+1)),t.id===this.target&&this.box(r,t,`#ffd23f`,o));this.pointed&&CD(e,this.pointed.x,this.pointed.y)&&this.box(r,this.pointed,`#ffffff`,1)}box(e,t,n,r){e.strokeStyle=n,e.lineWidth=r,e.strokeRect(t.x*this.tile+r/2,t.y*this.tile+r/2,this.tile-r,this.tile-r)}},nO=82,rO=()=>Math.floor(Math.random()*2**31),iO=class{asked=new URLSearchParams(location.search);root;store;pages=new mh;hud;sound;title=null;view=null;state=null;run=``;isTest=!1;aim=null;pointed=null;isInspecting=!1;thing=null;isPinned=!1;errand=null;paused=null;shopped=0;walking=0;patter=``;constructor(e,t){this.root=e,this.store=t,this.sound=new nc(this.hasSound),this.sound.music(this.hasMusic),this.hud=new ng({cast:e=>this.do({type:`cast`,spell:e,target:this.aim??void 0}),use:e=>this.do({type:`use`,item:e}),go:()=>this.carryOn(),resume:()=>this.resume(),inspect:()=>this.inspect(!this.isInspecting),report:()=>this.openReport(),menu:()=>this.openMenu()}),e.append(this.pages.element),vi({isListening:()=>this.state!==null&&this.title===null&&!this.pages.isOpen,walk:e=>this.do({type:`move`,dx:e.x,dy:e.y}),press:e=>this.press(e)}),function(e){let t=0,n=new Set,r=null,i=0,a=!1,o=e=>{let r=navigator.getGamepads().find(e=>e!==null);if(t=r?requestAnimationFrame(o):0,!r||document.hidden)return;let i=new Set(r.buttons.flatMap((e,t)=>e.pressed?[t]:[]));for(let e of i)n.has(e)||u(e);n=i,c(s(r,i),e/1e3)},s=(e,t)=>{let n={x:Number(t.has(pi))-Number(t.has(fi)),y:Number(t.has(di))-Number(t.has(ui))};if(n.x!==0||n.y!==0)return n;let[r=0,i=0]=e.axes;return Math.hypot(r,i)>.55?ei(r,i):null},c=(e,t)=>{e?(r?P(r,e)||(i=t+(a&&Er(r)&&!Er(e)?mi:.045)):(a=!1,i=t+.045),r=e,t<i||(l(r),i=t+(a?hi:mi),a=!0)):(r&&!a&&l(r),r=null)},l=t=>e.isPlaying()?e.walk(t):e.move(t.y||t.x),u=t=>{e.isPlaying()?t===ti?e.press(`KeyX`):t===ni?e.press(`Space`):t===ri?e.useChosen():t===ii?e.press(`KeyE`):t===ai?e.choose(-1):t===oi?e.choose(1):t===si?e.press(`KeyR`):t===li?e.press(`Escape`):t===ci&&e.press(`KeyC`):t===ti?e.confirm():(t===ni||t===li)&&e.back()};window.addEventListener(`gamepadconnected`,()=>{t||=requestAnimationFrame(o)})}({isPlaying:()=>this.state!==null&&this.title===null&&!this.pages.isOpen,walk:e=>this.do({type:`move`,dx:e.x,dy:e.y}),press:e=>void this.press(e),choose:e=>this.hud.choose(e),useChosen:()=>this.hud.useChosen(),move:e=>this.moveFocus(e),confirm:()=>document.activeElement?.click(),back:()=>this.pages.isOpen&&!this.pages.element.dataset.stay&&this.pages.close()}),new ResizeObserver(()=>this.fit()).observe(e),window.addEventListener(`pagehide`,()=>this.save()),this.showTitle(),this.asked.has(`boss`)&&this.start(os(this.asked.get(`boss`))??this.lastKind,this.store.get(`look`,0)||rO());let n=this.asked.get(`scene`);n!==null&&Object.hasOwn(ys,n)&&this.showScene(n)}get skin(){return this.store.get(`skin`,`comic`)}get name(){return this.store.get(`name`,``)}get hasSound(){return this.store.get(`sound`,!0)}get hasMusic(){return this.store.get(`music`,!1)}get canBeWizard(){return this.store.get(`won`,!1)||this.asked.has(`wizard`)}get lastKind(){return os(this.store.get(`kind`,``))??h[rO()%h.length]}showTitle(e=rO()){this.stopWalking(),this.pages.close(),this.view?.dispose(),this.view=null,this.state=null,this.hud.element.remove(),this.title?.remove();let t=this.store.get(`kind`,`subscriber`);this.title=function(e){let{kind:t,look:n}=e,r=[...h,`wizard`,`random`],i=t=>t===`wizard`&&!e.hasWon,a=q(`canvas`,{class:`cover-stars`,"aria-hidden":`true`});{let t=e.night;a.width=ig.width,a.height=ig.height;let n=a.getContext(`2d`);for(let{x:e,y:r,size:i,colour:a}of sg(t))n.fillStyle=a,i<3?n.fillRect(e,r,i,i):(n.fillRect(e-2,r,5,1),n.fillRect(e,r-2,1,5))}let o=q(`canvas`,{class:`cover-art`});o.width=900,o.height=900*rg.height/rg.width;let s=q(`div`,{class:`quiz-card`}),c=new Map,l=q(`div`,{class:`options`,"aria-label":`Kinds of Reader`},r.map(r=>{let a=q(`canvas`);return a.width=a.height=120,c.set(r,a),q(`button`,{class:`option`,"data-kind":r,disabled:i(r),title:i(r)?`Get to the top once`:``,onclick:()=>function(r){r!==t&&(t=r,e.pick(t,n),pg(o,n,t,e.night),d())}(r)},a,q(`span`,{},i(r)?`Win first`:r===`random`?`Random`:p[r].name))})),u=()=>{pg(o,n,t,e.night);for(let[e,t]of c)e===`random`?ph(t):fh(t,n,e,e===`wizard`)},d=()=>{for(let e of l.children)e.setAttribute(`aria-pressed`,String(e.dataset.kind===t));if(t===`random`){s.replaceChildren(q(`h3`,{},`Random`),q(`p`,{},`Could be anybody. You find out when you get there.`));return}let{name:e,comment:n,perk:r,wields:i,money:a,items:o,spells:c}=p[t],u=`Armed with a ${i}. $${a} in pocket${o.thunder>0?`, and a splash page`:``}.`;s.replaceChildren(q(`h3`,{},e),gh(p[t].stats),q(`p`,{class:`comment`},n),q(`p`,{},q(`strong`,{},_r[c[0]].name),`. ${_r[c[0]].text}`),q(`p`,{},q(`strong`,{},r.name),`. ${r.text}`),q(`p`,{},u))};return d(),u(),q(`main`,{class:`title`},q(`div`,{class:`spread`},q(`section`,{class:`cover`},a,function(){let e=document.createElementNS(mg,`svg`);e.setAttribute(`viewBox`,`0 0 600 274`),e.setAttribute(`class`,`masthead`),e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,`Wizard’s Tower`);let t=(e,t,n,r,i)=>`<text x="${r}" y="${e}" font-family="Martian Mono Variable" font-stretch="75%" font-weight="800" font-size="${n}" fill="#ffd23f" textLength="${i}">${t}</text>`;return e.innerHTML=t(108,`Wizard’s`,118,22,556)+t(262,`Tower`,180,16,562),e}(),o,q(`div`,{class:`cover-foot`},q(`p`,{class:`cover-price`},`$2.95`),q(`p`,{class:`cover-line`},`Gareb S. Shameless will not see you now`),q(`div`,{class:`barcode`,"aria-hidden":`true`},q(`div`,{},hg.map((e,t)=>{let n=q(`i`);return n.style.width=`${e*1.5}px`,t%2&&(n.style.background=`transparent`),n})),q(`span`,{},`0 71993 00013 7`)))),q(`section`,{class:`quiz`},e.saved?q(`div`,{class:`saved`},q(`p`,{},`${e.saved.name?`${e.saved.name} the`:`Your`} ${p[e.saved.player.kind].name} is still on floor ${e.saved.floor} of ${M.length}.`),cm(`Carry on`,()=>e.resume(),`button-main`)):null,q(`h2`,{},`Which Reader are you?`),q(`label`,{class:`sign`},`Your name`,sm(e.name,e.rename)),l,s,q(`div`,{class:`row quiz-start`},cm(`Climb the tower`,()=>{if(t!==`random`)return e.start(t,n);e.start(h[Math.floor(Math.random()*h.length)],Math.floor(Math.random()*2**31))},e.saved?``:`button-main`),cm(`Look like somebody else`,()=>{n=Math.floor(Math.random()*2**31),e.pick(t,n),u()})),q(`div`,{class:`row quiz-more`},cm(e.best>0?`Top ten (best ${e.best.toLocaleString(`en`)})`:`Top ten`,()=>e.scores(),`button-plain`),cm(`How to play`,()=>e.help(),`button-plain`),cm(e.isAscii?`Graphical mode`:`ASCII mode`,()=>e.skin(),`button-plain`),cm(e.hasSound?`Sound off`:`Sound on`,()=>e.sound(),`button-plain`),e.fullScreen?cm(`Full screen or window`,e.fullScreen,`button-plain`):null,e.quit?cm(`Quit`,e.quit,`button-plain`):null))))}({name:this.name,kind:t===`random`?t:os(t)??`subscriber`,look:this.store.get(`look`,0)||rO(),night:e,hasWon:this.canBeWizard,saved:this.savedRun(),best:xs(this.store)[0]?.score??0,isAscii:this.skin===`ascii`,hasSound:this.hasSound,pick:(e,t)=>{this.store.set(`kind`,e),this.store.set(`look`,t)},rename:e=>this.store.set(`name`,e),start:(e,t)=>{this.start(e,t),e!==`wizard`&&!this.isTest&&this.showScene(`opening`)},resume:()=>{let e=this.savedRun();e&&this.enter(e,this.store.get(`run-id`,String(rO())))},scores:()=>this.pages.open(wh(xs(this.store),()=>this.pages.close())),help:()=>this.pages.open(Th(()=>this.pages.close())),skin:()=>{this.store.set(`skin`,this.skin===`ascii`?`comic`:`ascii`),this.showTitle(e)},sound:()=>{this.switchSound(),this.showTitle(e)},fullScreen:nr?.fullScreen,quit:nr?.quit}),this.root.prepend(this.title)}savedRun(){let e=function(e){if(!e)return null;let t;try{(t=JSON.parse(e.replaceAll(`"grade"`,`"identify"`).replaceAll(`"second-grade"`,`"second-identify"`)))&&(t.name=ss(JSON.parse(e)))}catch{return null}if(!t||t.version!==3||!t.size||!t.player)return null;let n=os(t.player.kind);if(!n||(t.player.kind=n,t.hero??=null,t.met??=[],!t.status||t.status===`lost`||t.status===`won`))return null;let r=t.size*t.size;return t.tiles?.length!==r||t.seen?.length!==r||t.visible?.length!==r?null:function(e){let{player:t}=e;if(t.hidden!==void 0)return e;t.hidden=0;for(let t of e.monsters)for(let e of[`dazed`,`exposed`,`signed`])t[e]??=0;let n=p[t.kind].spells[0];if(n===`bolt`||t.spells.includes(n))return e;let r=e=>e===`bolt`?n:e;t.spells=[n,...t.spells.filter(e=>e!==`bolt`)],t.second=t.second.map(r),t.struck.bolt&&(t.struck[n]=t.struck.bolt),delete t.struck.bolt;let i=`second-${n}`;for(let t of e.loot)(t.what===`bolt`||t.what===`second-bolt`)&&(t.what=i);return e}(t)}(this.store.get(`run`,null));return e&&(e.name||=this.name),e}start(e,t){let n=this.asked.has(`boss`),r=(n?ds:es)(rO(),e,{name:this.name,look:t,volume:e===`wizard`?2:1});this.enter(r,String(Date.now()),n),this.hud.tell([n?`The elevator works after all. This run is for testing: it is not saved and does not count.`:`Nothing moves until you do.`])}enter(e,t,n=!1){this.title?.remove(),this.title=null,this.pages.close(),this.run=t,this.isTest=n,n||this.store.set(`run-id`,t),this.state=e,this.shopped=0,this.aim=null,this.errand=this.paused=null,this.isInspecting=!1,this.hud.clear(),this.root.prepend(this.hud.element),this.openView(),this.hud.tell(et([{type:`climb`,floor:e.floor}],e)),this.refresh(),this.save(),this.converse([])}showScene(e,t=()=>{}){this.stopWalking();let n=this.lastKind,r=ps(this.state??es(1,n,{look:this.store.get(`look`,0)||rO()})),i=ys[e],a=_m(i,r,{done:()=>this.pages.close(),sound:e=>this.sound.make(e)});this.pages.open(a,{name:`scene`,label:i.name,closed:t})}openView(){this.view?.dispose(),this.view=this.newView(),this.root.prepend(this.view.element),Si(this.view.element,{tap:(e,t)=>this.tap(e,t),walk:e=>this.do({type:`move`,dx:e.x,dy:e.y}),hover:(e,t)=>this.point(this.view?.pick(e,t)??null),leave:()=>this.point(null),zoom:e=>this.view?.zoom(e)}),this.fit(),this.view.show(this.state),this.inspect(!1)}newView(){if(this.skin===`ascii`)return new tO;try{return new hD}catch{return this.hud.tell([`No 3D graphics here, so this is ASCII mode.`]),new tO}}switchSound(){this.store.set(`sound`,!this.hasSound),this.sound.on=this.hasSound}moveFocus(e){let t=[...(this.pages.isOpen?this.pages.element:this.title)?.querySelectorAll(`button:not(:disabled), input`)??[]];t.length!==0&&t[(t.indexOf(document.activeElement)+e+t.length)%t.length].focus()}switchSkin(){this.store.set(`skin`,this.skin===`ascii`?`comic`:`ascii`),this.openView(),this.refresh()}fit(){if(!this.view)return;let{top:e,bottom:t}=this.hud.covers();this.view.margins({top:e,right:0,bottom:t,left:0})}do(e){this.pages.isOpen||(this.stopWalking(),this.errand=null,this.turn(e))}turn(e){let t=this.state;if(!t||rt(t))return[];let n=function(e,t){let n=[],r=e.status===`playing`,i=e.floor,a=r?function(e,t,n){switch(t.type){case`wait`:return null;case`move`:return rs(e,t.dx,t.dy,n);case`cast`:return bn(e,t.spell,t.target,n);case`use`:return Tn(e,t.item,n);default:return`blocked`}}(e,t,n):function(e,t,n){if(e.status===`shopping`)switch(t.type){case`buy`:return on(e,t.offer,n);case`invest`:return ln(e,n);case`sell`:return un(e,n);case`leave`:e.status=`playing`}else e.status===`talking`&&t.type===`say`&&function(e,t,n){let r=E.answers[t];if(!r)return;if(e.status=`playing`,n.push({type:`answered`,answer:t}),r.friendly){e.player.autograph=!0,e.player.firsts+=E.autograph;return}let i=e.monsters.find(e=>e.kind===`todd`);i&&(i.dormant=!1,i.alert=8,n.push({type:`wake`,who:i.id}),e.player.kind===`clown`&&n.push({type:`line`,who:i.id,line:`clown`}))}(e,t.answer,n);return null}(e,t,n);return a?[{type:`refused`,why:a,...t.type===`move`?{dx:t.dx,dy:t.dy}:{}}]:(!r||e.status===`shopping`||e.status===`talking`||(t.type!==`move`&&(e.player.runUp=null),e.turn++,ns(e),ut(e),e.floor===i&&e.status===`playing`&&(function(e,t){let{hero:n}=e;if(!n)return;if(n.left===0)return wt(e,t);n.left--;let r=e.monsters.filter(e=>!e.dormant&&it(n,e)).sort((e,t)=>e.hp-t.hp||e.id-t.id);if(r.length===0)return function(e,t){let n=e.hero,r=mt(e);if(r.length===0&&it(n,e.player))return;let i=te(e.size,r.length>0?r:[e.player],(t,n)=>{let r=tt(e,t,n);return!oe(r)&&r!==L.Stairs&&r!==L.Door&&!nt(e,t,n)},!0),a=t=>i[t.y*e.size+t.x],o=e=>+(e.x!==n.x&&e.y!==n.y),s=ot(n).filter(t=>lt(e,t.x,t.y)&&a(t)>0&&(a(n)<0||a(t)<a(n))).sort((e,t)=>a(e)-a(t)||o(e)-o(t))[0];if(!s)return;let c={x:n.x,y:n.y};Object.assign(n,s),t.push({type:`step`,who:n.id,from:c,to:s})}(e,t);t.push({type:`strike`,who:n.id,kind:null,at:{x:r[0].x,y:r[0].y}});for(let i of n.isColored?r:r.slice(0,1))!rt(e)&&e.monsters.includes(i)&&gt(e,i,n.power+re(e.rng,0,1),t,`hero`)}(e,n),rt(e)||function(e,t){t.push({type:`monsters`});let n=function(e,t){let n=new Set;for(let t of e.threats)t.fuse--;let r=e.threats.filter(e=>e.fuse<=0);e.threats=e.threats.filter(e=>e.fuse>0);for(let i of r){if(rt(e))break;let r=e.monsters.find(e=>e.id===i.owner);r&&(ua.has(i.kind)||(r.resting=!0,n.add(r.id)),i.kind===`kick`?ma(e,r,i.cells,t):pa(e,r,i,t))}return n}(e,t),r=[...e.monsters].sort((t,n)=>F(t,e.player)-F(n,e.player)||t.id-n.id);for(let i of r){if(rt(e))return;e.monsters.includes(i)&&(i.frozen>0?i.frozen--:i.dazed>0?i.dazed--:n.has(i.id)||ha(e,i,t))}}(e,n),function(e){e.player.hidden=Math.max(0,e.player.hidden-1);for(let t of e.monsters)for(let e of[`exposed`,`signed`])t[e]=Math.max(0,t[e]-1)}(e),ut(e)),function(e,t){let n=e.monsters.find(e=>e.kind===`todd`);n?.dormant&&e.status===`playing`&&H(e,n)&&mt(e).length===0&&ts(e,`todd`,t)}(e,n)),n)}(t,e);return this.hud.tell(et(n,t)),this.view?.play(t,n),this.sound.where=t.floor,this.sound.play(n),n.some(e=>e.type===`climb`)&&(this.aim=null),this.refresh(),this.save(),this.converse(n),n}refresh(){let e=this.state;e.status===`shopping`&&(this.shopped=e.floor);let t=mt(e);t.some(e=>e.id===this.aim)||(this.aim=t[0]?.id??null),this.pointed=null,this.thing=null,this.isPinned=!1,this.isInspecting&&this.inspect(!1),this.showAim(),this.showOrders()}showOrders(){let e=this.state,t=this.shopped===e.floor;this.hud.update(e,{shopped:t,picked:this.aim,canResume:this.walking===0&&hr(e,this.paused,t)})}inspect(e){e&&this.stopWalking(),e&&(this.isPinned=!1),this.isInspecting=e,this.hud.inspecting=e,this.view?.element.classList.toggle(`is-inspecting`,e),e&&this.hud.tell([`Point at anything to read about it.`])}point(e){let t=this.state;t&&(this.view?.hover(e),!this.isPinned||this.isInspecting)&&(this.thing=e&&this.isInspecting?function(e,t){if(t.x<0||t.y<0||t.x>=e.size||t.y>=e.size||!e.seen[t.y*e.size+t.x])return null;if(e.hero&&P(e.hero,t))return{name:`Your superhero`,text:`Has ${e.hero.hp} of ${e.hero.maxHp} nerve and lasts ${e.hero.left} more turns. Walk into them to change places.`};if(e.threats.some(e=>e.cells.some(e=>P(e,t)))&&H(e,t))return{name:`Marked floor`,text:`Something is about to land here. Be somewhere else.`};let n=e.loot.find(e=>P(e,t));return n?{...Ee(n.what),icon:n.what}:tr[e.monsters.some(e=>e.kind===`figure`&&e.dormant&&P(e,t))?L.Furniture:tt(e,t.x,t.y)]}(t,e):null,this.pointed=(e&&nt(t,e.x,e.y)?.id)??null,this.showAim())}showAim(){let e=this.state;this.view?.aim(this.aim);let t=t=>e.monsters.find(e=>e.id===t),n=t(this.pointed),r=n&&er(e,n)!==null;this.thing&&!r?this.hud.explain(this.thing):this.hud.study(e,(r?n:t(this.aim))??null)}save(){let e=this.state;e&&!this.isTest&&(rt(e)?this.store.remove(`run`):this.store.set(`run`,(e=>JSON.stringify(e))(e)))}converse(e){let t=this.state,n=e.find(e=>e.type===`meet`);if(n)return this.showScene(n.kind,()=>this.converse([]));if(t.status===`shopping`){if(this.pages.element.dataset.page!==`shop`||!this.pages.isOpen){let e=t.market.crashed?j.crashed:j.patter;this.patter=e[Math.floor(Math.random()*e.length)]}let n=et(e.filter(e=>e.type===`bag`||e.type===`sold`||e.type===`refused`||e.type===`invested`),t).join(` `);this.pages.open(function(e,t,n,r){let{offers:i,firsts:a}=e.shop,{player:o,market:s}=e,{guide:c}=s,l=rn(e);return q(`div`,{class:`page shop`},hh(j.name,()=>r({type:`leave`}),q(`p`,{class:`money`,label:`${o.money} dollars`},`$${o.money}`)),q(`p`,{class:`said`},`“${t}”`),q(`ul`,{class:`offers`},i.map((t,n)=>{let i=nn(e,t);return q(`li`,{class:`offer ${t.sold?`is-sold`:``} ${t.foil?`is-foil`:``}`},Cm(t.what,50),q(`div`,{},q(`strong`,{},_h(t)),q(`p`,{},vh(t))),q(`button`,{class:`button`,disabled:t.sold||i>o.money,label:t.sold?`Sold`:`Buy ${_h(t)} for ${i} dollars`,onclick:()=>r({type:`buy`,offer:n})},t.sold?`Sold`:`$${i}`))}),q(`li`,{class:`offer`},Cm(`rare first issue`,50),q(`div`,{},q(`strong`,{},q(`em`,{},`Rare`),` first issues`),q(`p`,{},s.crashed?`Not worth the paper they are printed on.`:`These will definitely go up in value. The speculator buys them back at half price.${o.firsts>0?` You have ${o.firsts}.`:``}`)),q(`div`,{class:`offer-pair`},q(`button`,{class:`button`,disabled:s.crashed||a<1||c>o.money,label:`Buy a rare first issue for ${c} dollars`,onclick:()=>r({type:`invest`})},s.crashed?`Sold`:`$${c}`),o.firsts>0?q(`button`,{class:`button button-sell`,disabled:l<1,onclick:()=>r({type:`sell`})},`Sell for $${l}`):null))),q(`div`,{class:`row shop-foot`},n?q(`p`,{class:`note`,"aria-live":`polite`},n):q(`p`,{},`Everything you buy makes everything else cost more.`),cm(`Leave`,()=>r({type:`leave`}))))}(t,this.patter,n,e=>this.turn(e)),{name:`shop`,closed:()=>this.state?.status===`shopping`&&this.turn({type:`leave`})})}else t.status===`talking`?this.pages.open(function(e){return q(`div`,{class:`page`},q(`h2`,{},v.todd.name),q(`p`,{},E.greeting),q(`p`,{class:`said`},`“${E.question}”`),q(`div`,{class:`answers`},E.answers.map(({say:t},n)=>cm(t,()=>e({type:`say`,answer:n})))))}(e=>this.turn(e)),{name:`question`,stay:!0}):(this.pages.element.dataset.page===`shop`||this.pages.element.dataset.page===`question`)&&this.pages.close();rt(t)&&e.some(e=>e.type===`lost`||e.type===`won`)&&this.finish(t)}finish(e){e.status===`won`&&!this.isTest&&this.store.set(`won`,!0);let{name:t}=e,n=t=>(e.name=t,this.store.set(`name`,t),this.isTest?null:Ss(this.store,{id:this.run,name:t,state:e,date:new Date().toISOString().slice(0,10)})),r=n(t);window.setTimeout(()=>{this.state===e&&this.pages.open(xh({state:e,place:r,name:t,sign:n,again:()=>this.start(e.player.kind===`wizard`&&!this.canBeWizard?`subscriber`:e.player.kind,e.look),ascend:()=>{let{run:t,isTest:n}=this;this.enter(function(e){if(e.status!==`won`)throw Error(`Only somebody who has won can ascend.`);return es(re(e.rng,0,2**31),`wizard`,{volume:e.volume+1,name:e.name,look:e.look,banked:Eo(e).total})}(e),t,n)},leave:()=>this.showTitle()}),{stay:!0,name:`end`})},e.status===`won`?1500:1300)}stopWalking(){this.walking&&(clearTimeout(this.walking),this.walking=0,this.paused=this.errand,this.state&&this.showOrders())}carryOn(){let e=this.state;if(!e||e.status!==`playing`)return;if(this.walking)return this.stopWalking();let t=dr(e,this.shopped===e.floor);if(t===`fight`){let n=pr(e,this.aim);n&&(this.aim=n.id),this.turn((n&&fr(e,t,n.id))??{type:`wait`})}else t&&this.walk({what:t,floor:e.floor})}resume(){let e=this.state;e&&hr(e,this.paused,this.shopped===e.floor)&&this.walk(this.paused)}walk(e){this.stopWalking(),this.errand=e,this.paused=null;let t=()=>{this.walking=0;let n=this.state,r=n&&mr(n,e);if(!r)return n?this.showOrders():void 0;let i=this.turn(r);if(n.status===`playing`&&mr(n,e)){if(i.some(e=>gr.includes(e.type))||mt(n).length>0)return this.paused=e,this.showOrders();this.walking=window.setTimeout(t,nO)}};t()}tap(e,t){let n=this.state,r=this.view?.pick(e,t);if(!n||!r||n.status!==`playing`||this.pages.isOpen)return;if(this.stopWalking(),this.isInspecting)return P(r,n.player)?(this.inspect(!1),this.openReport()):(this.point(r),!this.thing&&this.pointed===null?this.hud.tell([`You have not been there yet.`]):this.isPinned=!0,this.inspect(!1));if(P(r,n.player))return void this.turn({type:`wait`});let i=nt(n,r.x,r.y);if(i&&H(n,i)){if(at(n,i))return void this.turn({type:`move`,dx:i.x-n.player.x,dy:i.y-n.player.y});if(!i.dormant&&this.aim!==i.id){this.aim=i.id,this.showAim();return}if(!i.dormant){let e=fr(n,`fight`,i.id);e&&this.turn(e);return}return this.walk({what:`travel`,to:{x:i.x,y:i.y},floor:n.floor})}let a=function(e,t){let n=null,r=1.5;for(let i=t.y-1;i<=t.y+1;i++)for(let a=t.x-1;a<=t.x+1;a++){if(!ir(e,a,i)||!or(tt(e,a,i)))continue;let o=Math.hypot(a-t.x,i-t.y);o>=r||(n={x:a,y:i},r=o)}return n}(n,r);a&&this.walk({what:`travel`,to:a,floor:n.floor})}back(){return this.pages.isOpen?(this.pages.element.dataset.stay||this.pages.close(),!0):!this.state||this.title?!1:(this.isInspecting?this.inspect(!1):this.openMenu(),!0)}press(e){let t=/^(?:Digit|Numpad)([1-9])$/.exec(e);if(t&&e.startsWith(`Digit`)){let e=Number(t[1]),n=m(this.state.player.kind);return e<=n.length?this.do({type:`cast`,spell:n[e-1],target:this.aim??void 0}):this.do({type:`use`,item:o[e-6]}),!0}switch(e){case`KeyX`:case`Enter`:return this.carryOn(),!0;case`KeyR`:return this.resume(),!0;case`KeyI`:return this.inspect(!this.isInspecting),!0;case`Space`:case`Period`:case`Numpad5`:return this.do({type:`wait`}),!0;case`KeyE`:case`Tab`:return this.aimAtNext(),!0;case`KeyC`:return this.openReport(),!0;case`KeyG`:return this.stopWalking(),this.switchSkin(),!0;case`KeyM`:return this.switchSound(),this.hud.tell([this.hasSound?`Sound on.`:`Sound off.`]),!0;case`Slash`:return this.pages.open(Th(()=>this.pages.close())),!0;case`Escape`:return this.isInspecting?this.inspect(!1):this.openMenu(),!0;default:return!1}}aimAtNext(){let e=mt(this.state);if(e.length===0)return;let t=e.findIndex(e=>e.id===this.aim);this.aim=e[(t+1)%e.length].id,this.pointed=null,this.showAim()}openReport(){this.stopWalking(),this.pages.open(function(e,t){let{player:n}=e,{name:r,perk:i,comment:s,wields:c}=p[n.kind],l=q(`canvas`,{class:`report-face`});return l.width=l.height=220,fh(l,e.look,n.kind,n.hat),q(`div`,{class:`page report`},hh(rr.sheet.name,t),q(`div`,{class:`report-top`},l,q(`div`,{},q(`h3`,{class:`report-name`},R(e)),q(`p`,{},q(`strong`,{},`Level ${xe(e)} ${r}, with a ${c}`)),q(`p`,{},`Age 13. Floor ${e.floor} of ${M.length}. It is ${wo(e.turn)}, and bedtime was at 9.`))),gh(n.stats),q(`p`,{class:`comment`},s),q(`p`,{},q(`strong`,{},i.name),`. ${i.text}`),q(`dl`,{class:`facts`},...[[rr.hp.name,`${n.hp} of ${Se(n)}`],[rr.mana.name,`${n.mana} of ${Ce(n)}`],[rr.money.name,`$${n.money}, after spending $${n.spent}`],[[q(`em`,{},`Rare`),` first issues`],n.firsts>0?`${n.firsts}, worth $${rn(e)} today`:`None`],[`Staff beaten`,String(e.kills)]].map(([e,t])=>q(`div`,{},q(`dt`,{},e),q(`dd`,{},t)))),function(e){let t=q(`div`,{class:`belongings-card`,"aria-live":`polite`}),n=function(e){let{player:t}=e,n=e=>({what:e,name:Ee(e).name,text:Ee(e).text,count:1});return[...t.spells.map(e=>{if(!t.second.includes(e))return n(e);let r=n(`second-${e}`);return{...r,text:`${_r[e].text} ${r.text}`}}),...t.hat?[n(`hat`)]:[],...t.cape?[n(`cape`)]:[],...[...new Set(t.upgrades)].map(e=>({what:e,name:O[e].name,text:O[e].text,count:z(t,e)})),...o.filter(e=>t.items[e]>0).map(e=>({what:e,name:a[e].name,text:a[e].text,count:t.items[e]})),...t.firsts>0?[function(e){let t=e.player.firsts,[n,r,i]=t>1?[`Rare first issues`,`These`,`them`]:[`Rare first issue`,`This`,`it`];return{what:`rare first issue`,name:n,text:e.market.crashed?`Not worth the paper they are printed on.`:`${r} will definitely go up in value. The speculator would give you $${rn(e)} for ${i} today.`,count:t}}(e)]:[]]}(e),r=n.map(({what:e,name:n,count:r},a)=>q(`button`,{class:`option`,label:r>1?`${n}, ${r} of them`:n,onclick:()=>function(e){i(e),t.scrollIntoView({block:`nearest`})}(a)},Cm(e,54),q(`span`,{},yh(n.replace(`, second printing`,``))),r>1?q(`b`,{class:`option-count`},String(r)):null));function i(e){for(let[t,n]of r.entries())n.setAttribute(`aria-pressed`,String(t===e));let{name:i,text:a,count:o}=n[e];t.replaceChildren(q(`h3`,{},yh(o>1?`${i} (${o})`:i)),q(`p`,{},a))}return i(0),q(`section`,{class:`belongings`},q(`h3`,{},`What you have on you`),q(`div`,{class:`options`},r),t)}(e),cm(`Back to the tower`,t,`button-main`))}(this.state,()=>this.pages.close()))}openMenu(){var e;this.stopWalking();let t=()=>this.openMenu();this.pages.open((e={isAscii:this.skin===`ascii`,hasSound:this.hasSound,hasMusic:this.hasMusic,isKept:!this.isTest,resume:()=>this.pages.close(),help:()=>this.pages.open(Th(t)),scores:()=>this.pages.open(wh(xs(this.store),t)),skin:()=>{this.switchSkin(),this.pages.close()},sound:()=>{this.switchSound(),this.openMenu()},music:()=>{this.store.set(`music`,!this.hasMusic),this.sound.music(this.hasMusic),this.openMenu()},quit:()=>{this.save(),this.showTitle()},fullScreen:nr?.fullScreen,leave:nr?()=>{this.save(),nr.quit()}:void 0},q(`div`,{class:`page menu`},hh(`Bookmarked`,e.resume),cm(`Back to the tower`,e.resume,`button-main`),cm(e.isAscii?`Graphical mode`:`ASCII mode`,e.skin),cm(e.hasSound?`Turn sound off`:`Turn sound on`,e.sound),cm(e.hasMusic?`Turn music off`:`Turn music on`,e.music),e.fullScreen?cm(`Full screen or window`,e.fullScreen):null,cm(`How to play`,e.help),cm(`Top ten`,e.scores),cm(e.isKept?`Save and go back to the cover`:`Go back to the cover`,e.quit),e.leave?cm(e.isKept?`Save and quit`:`Quit`,e.leave):null)))}},aO=`wizards-tower:`,oO=document.querySelector(`#app`),sO=Promise.all([`800`,`500`,`700`].map(e=>document.fonts.load(`${e} condensed 16px "Martian Mono Variable"`)));await Promise.race([sO.catch(()=>null),new Promise(e=>setTimeout(e,1500))]);var cO=new iO(oO,function(e){let t=new Map;return{get(n,r){if(t.has(n))return t.get(n);try{let t=e?.getItem(aO+n);return t==null?r:JSON.parse(t)}catch{return r}},set(n,r){t.set(n,r);try{e?.setItem(aO+n,JSON.stringify(r))}catch{}},remove(n){t.delete(n);try{e?.removeItem(aO+n)}catch{}}}}(nr?t(nr):function(){try{return window.localStorage}catch{return null}}()));`Capacitor`in window?e(async()=>{let{settleIn:e}=await import(`./native-PkS5YBJM.js`);return{settleIn:e}},__vite__mapDeps([0,1,2]),import.meta.url).then(({settleIn:e})=>e(cO)):!nr&&`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>null);