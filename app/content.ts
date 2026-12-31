export const letter={title:"A letter for you",image:"/dear-pihu-letter.jpg",file:"dear-pihu-letter.jpg",alt:"A handwritten New Year letter to Pihu",revealSeconds:5};
export type S={t:string[];p?:number;kind?:"ask"|"plans"|"gift"|"wish"|"letter"|"end"};
const caps:Record<number,string>={1: 'The hills behind you, the slate roof above you, and somehow my eyes still find you first.', 2: 'Pink on pink. You win, Panda.', 3: 'A mirror, a phone and somehow a whole fashion shoot.', 4: "Even the simplest moments look styled when it's you.", 5: 'Black jacket, easy jeans. You carry that look so effortlessly.', 6: 'That little head tilt. Ha Panda, I noticed.', 7: 'Your smile has its own charm. It genuinely makes my day.', 8: 'Two cuties in one frame. The blue one is trying hard.', 9: 'The white suit is elegance, and that pout has a plan.', 10: "Your eyes have a charm that's difficult to put into words.", 11: 'Salute accepted. Cuteness overload.', 12: 'Looking absolutely gorgeous, as always.', 13: "You, a railing and the night lights. Even turned away, that's so you.", 14: "That's the pout, that's the selfie and that's the glow. What am I supposed to do?", 15: 'Hands together, chin up. Quiet confidence looks graceful on you.', 16: 'A proper model moment. You make it look effortless.', 17: 'Soft colours, soft light. Traditional looks beautiful on you.', 19: 'Hair mid-swing, camera a second late. I still like this one a lot.', 20: 'Long black outfit, evening sky behind you. You look so graceful here.', 21: 'That smile says more than you probably realise.', 22: 'Purple lights everywhere, and somehow the whole frame still belongs to you.', 23: 'Main normal behave karne wala tha, phir tumne ek aur picture upload kar di.', 25: 'Looking up like the whole day belongs to you.', 28: 'Those earrings suit you. The way you carry yourself and that smile finish the look.'};
const say=(t:string,p?:number):S=>({t:[t],p});
export const scenes:S[]=[
say("This is for you, Pihu, my precious person.",30),
say("A beautiful New Year deserves something beautiful for my Shonna, my Pihu.",24),
say("This little corner of the internet is just for you, made with all my love.",26),
say("We first connected in February 2026."),
say("No meetings, no coffee dates and no photographs together."),
say("Yet you became the most familiar part of my days."),
say("All my good moments this year had you in them."),
...Object.keys(caps).map(Number).map(i=>say(caps[i],i)),
{t:["Are you enjoying this so far?"],kind:"ask"},
say("You listened when my head was full of noise and somehow made everything feel a little lighter.",29),
say("You encouraged me to take my work seriously and believe in what I could build.",27),
say("Some of my better moments this year came from knowing I had someone like you cheering me on. You made me want to do better.",18),
say("Thank you for your time, your care and your support. They meant more than you probably realise."),
{t:["Things we still haven't done."],kind:"plans"},
{t:["One picture I kept just for this moment."],kind:"gift"},
{t:["A few things I'd still love to do, if you'd like that too."],kind:"wish"},
{t:[],kind:"letter"},
{t:["Thank you, my dear Pihu.","Take your time. No reply needed."],kind:"end"}];
export const plans=[["🤝","Our first meeting"],["☕","Coffee together"],["🍗","Butter chicken"],["🛍️","Shopping together"],["🏎️","Go-karting"],["🚗","A long car ride"],["🌌","Stargazing"],["⛰️","Dehradun and Mussoorie"],["😄","More laughter"],["🌷","Countless ordinary moments"]];
export const wishes=["Finally meet","A proper coffee date","Butter chicken together","Explore Dehradun","Little cafés in Dehradun","A day around Almora","Mussoorie","Go-karting","A long car ride","A bike ride with a view","Stargazing","A weekend concert","The Weeknd, if it works out","Shopping","Find the perfect heels","A bag-shopping day","Watch a sunset","Our first real photo","Somewhere new to us both","Laugh at something silly","A photo walk","Street food","A quiet weekend trip","A bookstore visit","A song for a real memory","________________","________________"];
