export const letter={title:"A letter for you",image:"/dear-pihu-letter.jpg",file:"dear-pihu-letter.jpg",alt:"A handwritten New Year letter to Pihu",revealSeconds:5};
// caption for photo 1..30, in order
export const captions=[
"Hills behind you, slate roof above you. I still looked at you first.",
"Pink on pink. You win.",
"A mirror, a phone and somehow a whole fashion shoot.",
"Even walking up stairs looks styled when it's you.",
"Black jacket, easy jeans. Simple suits you so well.",
"That little head tilt. Haan Panda, I noticed.",
"Aapki smile ki ek alag hi baat hai.",
"Two cuties in one frame. The blue one is trying hard.",
"The white suit is elegant. The pout has other plans.",
"Your eyes have a quiet charm I can't explain properly.",
"Salute accepted. Seriousness rejected.",
"Aap isme genuinely bahut sundar lag rahe ho.",
"A night view and you still make it your frame.",
"A whole crowd behind you. Your pout wants all the attention.",
"Sitting quietly, thinking something. I'd like to know what.",
"Helmet in hand, full confidence. Very Pihu.",
"Soft colours, soft light. Traditional suits you a little too well.",
"Sunlight clearly has favourites.",
"Hair mid-movement. Even your blur has personality.",
"Evening sky, long black outfit. So graceful.",
"This smile? It deserves extra screen time.",
"Purple lights everywhere. That look is still all yours.",
"Main normal behave karne wala tha. Phir yeh photo dekh li.",
"You, a blue door and another excellent pout.",
"Looking up like the day belongs to you.",
"Panda, how are you this cute without even trying?",
"The lights did a lot. You did more.",
"Those earrings, that ivory. Elegant and still completely you.",
"Eyes closed, smiling. I hope you feel this peaceful often.",
"You carry yourself in a way people remember."];
export type S={t:string[];p?:number[];f?:number;kind?:"ask"|"plans"|"gift"|"wish"|"letter"|"end"};
const say=(p:number[],...lines:string[]):S[]=>lines.map((l,f)=>({p,f:f%p.length,t:l.split("|")}));
const plain=(...l:string[]):S[]=>l.map(x=>({t:x.split("|")}));
const gallery:S[]=[];for(let i=0;i<30;i+=3){const p=[i+1,i+2,i+3];p.forEach((n,f)=>gallery.push({p,f,t:[captions[n-1]]}))}
export const scenes:S[]=[
...say([21,6,28],"This is for you, Pihu.|My precious person.","I could have sent a normal New Year message.|Normal never felt right with you.","So I made you a little world.|Open it whenever you want."),
...say([1,30,18],"We first connected in February 2026.","We never met.|No coffee. No photo together.","Still you became such a familiar part of my days.","Aur honestly?|A lot of my good moments this year had you in them."),
...say([29],"Okay, enough from me for a second.|Let's look at you."),
...gallery,
{t:["Little question.|Are you enjoying this so far?"],kind:"ask",p:[8]},
...say([15,29],"You were my comfort.|You stayed awake when I needed someone.","You listened when my head was full.|Some hard days felt lighter.","You pushed me to take my work seriously.|I wanted to do better.","There were moments I should have handled better.|I know that.","Thank you, Pihu.|For your time, your patience and your warmth."),
...plain("Things we still haven't done."),
{t:["So many plans.|Still waiting."],kind:"plans"},
...plain("Some of them would be really nice to live someday."),
{t:["There's one picture I kept away from everything else."],kind:"gift"},
{t:["2026 gave us conversations.|Maybe 2027 can give us a few real memories too."],kind:"wish"},
{t:[],kind:"letter"},
{t:["Thank you, my dear Pihu.","Take your time. No reply needed."],kind:"end"}];
export const plans=["Coffee together","Butter chicken","Shopping","A loud car ride"];
export const wishes=["Finally meet","A proper coffee date","Butter chicken together","Explore Dehradun","Little cafés in Dehradun","A day around Almora","Mussoorie","Go-karting","A long car ride","A bike ride with a view","Stargazing","A weekend concert","The Weeknd, if it works out","Shopping","Find the perfect heels","A bag-shopping day","Watch a sunset","Our first real photo","Somewhere new to us both","Laugh at something silly","A photo walk","Street food","A quiet weekend trip","A bookstore visit","A song for a real memory","________________","________________"];
