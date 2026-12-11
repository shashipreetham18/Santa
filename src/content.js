// All the words Santa says live here. {name} is replaced with the visitor's name.

export const INTRO =
  "Ho ho ho! Merry Christmas! 🎅 I'm Santa Claus, all the way from the North Pole. Tell me your name, little one… and are you a girl or a boy?"

export const ASK = (name) =>
  `Ahh, ${name}! Yes, yes… my elves have told me ALL about you. 👀 Now look Santa in the eyes and answer honestly… have you been a good person this year?`

export const ROASTS = [
  "Nice try, {name}. Even my GPS can't find your good deeds. 🧭",
  "Bold of you to go for 'No', {name}. The Naughty List already has your seat reserved. 🪑",
  "This button is faster than you on a Monday morning. 🏃‍♂️💨",
  "Even the reindeer are laughing at you, {name}. Rudolph's nose just got brighter. 🦌",
  "You can't catch this button, same as you can't catch up on your deadlines. ⏰",
  "I checked the list twice. Your name was written in pencil. ✏️",
  "'No'? Even your WiFi has made fewer bad decisions. 📶",
  "Plot twist: the coal is already packed with your name on it. 🪨",
  "You're not naughty, {name}, you're just 'creatively disobedient'. Still no. 😏",
  "I'd run too if I were the 'No' button next to YOUR cursor. 🏃",
  "Keep chasing it. It's the only cardio you'll get this December. 🏋️",
  "Elf HR has filed a complaint about your attitude, {name}. 📄",
  "Hover harder! Maybe your motivation will show up too. 🫠",
  "The 'No' button has left the chat. Please press 'Yes' to continue. 👋",
  "Santa knows where you live, {name}. And what you did last summer. 🎅👀",
]

export const CLICK_ROASTS = [
  "WOW, you actually caught it?! Fine, but the answer is still YES. 🤨",
  "Clicking 'No' won't change your gift. It will only change the SIZE of the coal. 🪨",
  "Lucky click! Santa is pretending he didn't see that. 🙈",
]

// 12 for girls, 12 for boys. One is picked at random each time.
export const HYPE = {
  girl: [
    "{name}, you are pure sunshine in a world full of Monday mornings! ☀️ Even my list glowed when your name came up. Go on, shine, queen! 👑",
    "Ten out of ten elves voted {name} 'Most Likely to Make the World Better'. Heart of gold, spirit of fire! 🔥💛",
    "{name}, Rudolph's nose is not the brightest thing this season. You are! ✨ Kind, strong and absolutely unstoppable.",
    "The North Pole just held an emergency meeting: 'Is {name} really THAT amazing?' The verdict: YES. Standing ovation! 👏",
    "{name}, you are the kind of girl who makes the whole sleigh smile. 🛷 Santa is proud of you, and I don't say that to everyone!",
    "Breaking news from the North Pole: {name} has officially been promoted to Nicest Person of the Year. 🏆 Congratulations, legend!",
    "{name}, you are rare, like a snowflake that never melts under pressure. ❄️ Keep glowing, girl!",
    "My elves tried to find ONE naughty thing about {name}. They gave up after five minutes and ate cookies instead. 🍪 Respect!",
    "{name}, you light up every room like a Christmas tree on full power. 🎄 The world is lucky to have you!",
    "I checked the list twice, and {name} came out sparkling both times. 💎 Grace, grit and a great heart!",
    "Dear {name}, you are braver than you think and kinder than you know. 💖 Santa is your biggest fan this Christmas!",
    "{name}! A queen in the making… no wait, you already are one. 👸 Santa bows to you. Ho ho ho!",
  ],
  boy: [
    "{name}, you are a certified legend! 🏅 Even my reindeer asked for your autograph.",
    "The elves checked the list: {name}, 100 percent good, 0 percent coal. 🔥 Pure champion energy!",
    "{name}, strong heart, good soul, big dreams. 💪 Santa is proud of you, champ!",
    "Breaking news: {name} just outshone the North Star. 🌟 Keep leading the way, boss!",
    "My sleigh got heavier with all the goodness in {name}'s file. 🛷 What a gem of a guy!",
    "{name}, you are the real MVP of this Christmas. 🏆 Even Rudolph says 'respect, bro'.",
    "My elves tried to find ONE naughty thing about {name}. They found nothing and ordered pizza instead. 🍕 Legend status!",
    "{name}, you are the kind of guy who makes the whole team better. 🤝 Santa tips his hat to you!",
    "My list says: {name}. Kind, hardworking and ridiculously cool. 😎 Ho ho ho, keep it up!",
    "{name}, you are like fresh snow on Christmas morning: rare, awesome and loved by everyone. ❄️",
    "Dear {name}, the world needs more guys like you: honest, humble and hungry for greatness. 🚀 Go get it!",
    "{name}, you are not on the Nice List, you ARE the Nice List! 📜 Santa salutes you, champion!",
  ],
}

// The funny Secret Santa gifts. Picked at random when the visitor plays Secret Santa.
export const GIFTS = [
  { emoji: '🥔', title: 'One Premium Potato', quip: "Santa's budget committee approved this personally. Plant it. Believe in it." },
  { emoji: '🧦', title: 'Socks. Just Socks.', quip: "Yes, again. It's tradition. Santa has a serious sock problem, and now so do you." },
  { emoji: '🦆', title: 'Debugging Rubber Duck', quip: 'Explain all your life problems to him. He will judge you silently.' },
  { emoji: '🎟️', title: "Coupon: 1 Free 'I'll Do It Tomorrow'", quip: 'Valid every single day. Redeemable never.' },
  { emoji: '☕', title: "Mug: 'World's Okayest Human'", quip: 'Engraved with love. Microwave safe. Ego not included.' },
  { emoji: '🪨', title: 'Premium Organic Coal', quip: "Just kidding! It's a very fancy rock. Handle it with feelings." },
  { emoji: '🍪', title: "Santa's Half-Eaten Cookie", quip: 'He said it was too good to finish. You are welcome.' },
  { emoji: '📜', title: "Certificate of 'Trust Me Bro'", quip: 'Notarised by Rudolph. Legally meaningless. Emotionally binding.' },
  { emoji: '🧸', title: 'A Teddy Who Judges Quietly', quip: 'Always supportive. Slightly disappointed. Just like family.' },
  { emoji: '🔋', title: 'One Dead AA Battery', quip: 'Like your phone at 1 percent. Relatable. Collectible.' },
  { emoji: '🎧', title: 'Headphones for Annoying Relatives', quip: "Cancels 'So when are you getting married?' with 100% efficiency." },
  { emoji: '🍰', title: 'Fruitcake From 1987', quip: 'Every family regifts this one. Congratulations, you are the chosen one.' },
  { emoji: '🕶️', title: 'Plastic Cool Shades', quip: '+10 confidence, -2 vision. Totally worth it.' },
  { emoji: '🛏️', title: 'A Nap, Gift-Wrapped', quip: 'Redeemable anytime. Santa insists you take it. Right now. Go.' },
  { emoji: '🍕', title: 'Free Pizza Slice (Imaginary)', quip: 'Delivered by reindeer. Arrives in 3 to 5 never.' },
  { emoji: '🪄', title: 'Magic Wand (Out of Batteries)', quip: 'Wish upon it. Results may vary. Mostly they vary a lot.' },
  { emoji: '🚀', title: 'Cardboard Ticket to Mars', quip: 'One way only. Free WiFi not included. Neither is Mars.' },
  { emoji: '📶', title: "Free WiFi: 'password123'", quip: "Santa hacked the neighbour's router for you. Ho ho ho!" },
  { emoji: '🧠', title: 'One Spare Brain Cell', quip: 'Found it in the sleigh. Use it wisely, or at least use it.' },
  { emoji: '🐧', title: 'Emotional Support Penguin', quip: "He doesn't exist, but he believes in you very much." },
  { emoji: '💸', title: '1 Million Santa Bucks', quip: 'Accepted only at the North Pole. Exchange rate: zero.' },
  { emoji: '🎤', title: 'Karaoke Mic (Only Jingle Bells)', quip: 'Your neighbours will love it. Santa has zero regrets.' },
  { emoji: '🍔', title: 'Burger Coupon (Expired 2019)', quip: "It's vintage now. Collectors go crazy for this stuff." },
  { emoji: '🧹', title: 'A Broom for Your Room', quip: 'A very subtle hint from Santa. Very, very subtle.' },
]

// What Santa says AFTER the gift: a funny "now go work" message. One is picked at random.
export const OFFICE = [
  "Ho ho ho! Gift received, vibes immaculate, {name}. But Santa has one more thing to say: come to the office tomorrow and DO SOME WORK. 💼 I deliver 2 billion gifts in one night, and you can't send one email? 📧",
  "Enjoy the gift, {name}! But the WiFi at the office will not fix itself, and neither will your pending tasks. Come in, sit down and work. 💻",
  "Gift opened, happiness unlocked! 🔓 Now unlock your laptop, {name}. The office misses you. Your chair has been asking about you. 🪑",
  "{name}, Santa works ONE night a year and still has KPIs. You work 365 days. Come to the office and do the work, champion! 📈",
  "Merry Christmas, {name}! 🎄 Now stop admiring the gift and start admiring your to-do list. See you at the office! 🏢",
  "Ho ho ho! The elves are in a stand-up meeting and YOUR name came up. Please come to the office and explain yourself. 🧝 Bring coffee. ☕",
  "Gifts are over, {name}. Plot twist: the work is NOT over. Report to the office. I'll be watching from the sleigh. 🛷👀",
  "{name}, even Rudolph shows up to work with a glowing red nose and zero complaints. Come to the office and do your work, bro. 🦌",
  "Ho ho ho! Santa has reviewed your leave application and approved exactly 0 days. 📄 See you at the office, {name}!",
  "Enjoy the gift now, {name}, because tomorrow morning the office is calling. And it will NOT go to voicemail. ☎️",
]
