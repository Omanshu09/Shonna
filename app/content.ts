export const letter={title:"A letter for you",image:"/dear-pihu-letter.jpg",file:"dear-pihu-letter.jpg",alt:"A handwritten New Year letter to Pihu",revealSeconds:5};
export type S={t:string[];p?:number;kind?:"ask"|"plans"|"gift"|"wish"|"glimpse"|"letter"|"end"};
const caps:Record<number,string>={1: 'The hills behind you, the slate roof above you, and my eyes still find you first.', 2: 'Pink on pink, you won, Panda.', 3: 'A mirror, a phone and a whole fashion shoot.', 4: "Even the simplest moments look styled when it's you.", 5: 'Black jacket, easy jeans. You carry that look so effortlessly.', 6: 'That little head tilt. My Panda, I noticed.', 7: 'Your smile has its own charm. It genuinely makes my day.', 8: 'Two cuties in one frame. The blue one is trying hard.', 9: 'The white suit is elegance, and that pout has a plan.', 10: "Your eyes have a charm that's difficult to put into words.", 11: 'Salute accepted. Cuteness overload.', 12: 'Looking absolutely gorgeous, as always.', 13: "You, a railing and the night lights. Even turned away, that's so you.", 14: "That's the pout, that's the selfie and that's the glow. What am I supposed to do?", 15: 'Hands together, chin up. Quiet confidence looks graceful on you.', 16: 'A proper model moment. You make it look effortless.', 17: 'Soft colours, soft light. Traditional looks beautiful on you.', 19: 'Hair mid-swing, camera a second late. I still like this one a lot.', 20: 'Long black outfit, evening sky behind you. You look so graceful here.', 21: 'That smile says more than you probably realise.', 22: 'Purple lights everywhere, and the whole frame still belongs to you.', 23: 'Main normal behave karne wala tha, phir tumne ek aur picture upload kar di.', 25: 'Looking up like the whole day belongs to you.', 28: 'Those earrings suit you. The way you carry yourself and that smile finish the look.'};
const say=(t:string,p?:number):S=>({t:[t],p});
const full:S[]=[
say("This is for you, Pihu, my precious person.",30),
say("A beautiful New Year deserves something beautiful for my Shonna, my Pihu.",24),
say("This little corner of the internet is just for you, made with all my love.",26),
say("We first connected in February 2026.",29),
say("No meetings, no coffee dates and no photographs together.",27),
say("Yet you became the most familiar part of my days.",18),
say("All my good moments this year had you in them.",30),
...Object.keys(caps).map(Number).map(i=>say(caps[i],i)),
{t:["This is just a glimpse of the beautiful moments we shared in 2026.","And there's so much more I'd love to create with you."],p:8,kind:"glimpse"},
say("You listened when my head was full of noise and made everything feel a little lighter. You made me feel blessed.",2),
say("You encouraged me to take my work seriously and believe in what I could build.",5),
say("My better moments this year came from knowing I had you cheering me on.",9),
say("You made me want to do better, always.",12),
say("Thank you for your time, your care and your support. They meant more to me than you probably realise.",17),
{t:["Things we still haven't done."],kind:"plans"},
{t:["One picture I kept just for this moment."],kind:"gift"},
{t:["Our 2027 Checklist ❤️"],kind:"wish"},
{t:[],kind:"letter"},
{t:["Thank you so much for everything, my dear Shona. ❤️","Here's to making 2027 our year, creating countless beautiful memories and turning those little dreams into moments we can cherish together."],kind:"end"}];
export const scenes=full;
export const plans=[["🤝","Our first meeting"],["☕","Coffee together"],["🍗","Butter chicken"],["🛍️","Shopping together"],["🏎️","Go-karting"],["🚗","A long car ride"],["🌌","Stargazing"],["⛰️","Dehradun and Mussoorie"],["😄","More laughter"],["🌷","Countless ordinary moments"]];
export const wishes=['Our first meet', 'Coffee time with cookies', 'Matching Speedcats', 'Exploring cafes in Dehradun', 'Exploring Mussoorie', 'Go-karting together', 'A long car ride', 'Stargazing together', 'Shopping together', 'Finding the perfect bag', 'Watching the sunset together', 'Sharing smiles', 'A photo booth visit', 'Trying different street foods', 'Visiting a bookstore', 'The Weeknd concert', 'Matching sneakers', 'Matching hoodies'];
