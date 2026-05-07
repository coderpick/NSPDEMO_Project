const documents = [
  {
    id: 1,
    title: "Declaration of Independence of Bangladesh",
    type: "declaration",
    date: "March 26, 1971",
    description:
      "The official declaration of independence proclaimed by Sheikh Mujibur Rahman, announcing the birth of the sovereign nation of Bangladesh.",
    source: "Government of Bangladesh Archives",
    content:
      "This may be my last message, from today Bangladesh is independent. I call upon the people of Bangladesh wherever you might be and with whatever you have, to resist the army of occupation to the last. Your fight must go on until the last soldier of the Pakistan occupation army is expelled from the soil of Bangladesh and final victory is achieved.",
    significance:
      "This declaration marked the formal beginning of the Bangladesh Liberation War and the birth of a new nation. It was broadcast via radio and inspired millions to join the freedom movement.",
  },
  {
    id: 2,
    title: "The Proclamation of Independence Order",
    type: "declaration",
    date: "April 10, 1971",
    description:
      "The formal proclamation issued by the Mujibnagar government establishing the provisional government of Bangladesh.",
    source: "Mujibnagar Government Records",
    content:
      "We, the elected representatives of the people of Bangladesh, as honour bound by the mandate given to us by the people of Bangladesh whose will is supreme, duly constituted ourselves into a Constituent Assembly, and having held mutual consultations, and in order to ensure for the people of Bangladesh equality, human dignity and social justice, declare and constitute Bangladesh to be a sovereign People's Republic.",
    significance:
      "This proclamation established the legal framework for the provisional government and provided international legitimacy to the independence movement.",
  },
  {
    id: 3,
    title: "The Simla Agreement",
    type: "treaty",
    date: "July 2, 1972",
    description:
      "The peace treaty signed between India and Pakistan following the conclusion of the 1971 war, addressing the repatriation of prisoners of war and other post-war issues.",
    source: "Ministry of External Affairs, India",
    content:
      "The two countries are resolved to settle their differences by peaceful means through bilateral negotiations. Pending the final settlement of any of the problems between the two countries, neither side shall unilaterally alter the situation.",
    significance:
      "The Simla Agreement established the framework for India-Pakistan relations post-1971 and addressed critical issues like POW repatriation and territorial disputes.",
  },
  {
    id: 4,
    title: "Sheikh Mujibur Rahman's 7th March Speech",
    type: "speech",
    date: "March 7, 1971",
    description:
      "The historic speech delivered by Sheikh Mujibur Rahman at the Ramna Race Course (now Suhrawardy Udyan), considered one of the most important speeches in Bangladesh's history.",
    source: "Bangladesh National Archives",
    content:
      "The struggle this time is a struggle for emancipation, the struggle this time is a struggle for independence. Joy Bangla! Since we have given blood, we will give more blood. God willing, the people of this country will be liberated. Ebarer Sangram Amader Muktir Sangram, Ebarer Sangram Swadhinatar Sangram.",
    significance:
      "This speech is recognized by UNESCO as a documentary heritage and effectively served as the call for independence, galvanizing the Bengali people for the upcoming struggle.",
  },
  {
    id: 5,
    title: "Instrument of Surrender",
    type: "correspondence",
    date: "December 16, 1971",
    description:
      "The document signed by the Pakistani military commander Lt. Gen. A.A.K. Niazi, officially surrendering to the joint forces of India and Bangladesh.",
    source: "Military Archives, Bangladesh & India",
    content:
      "The Pakistan Eastern Command agree to surrender all Pakistan Armed Forces in Bangladesh to Lieutenant-General Jagjit Singh Aurora, General Officer Commanding in Chief of Indian and Bangladesh Forces in the Eastern Theatre.",
    significance:
      "This instrument formally ended the Liberation War and marked the birth of Bangladesh as a free and sovereign nation. December 16 is celebrated annually as Victory Day (Bijoy Dibosh).",
  },
  {
    id: 6,
    title: "UN General Assembly Resolution on Bangladesh",
    type: "report",
    date: "September 17, 1974",
    description:
      "The resolution by which Bangladesh was admitted as a member state of the United Nations, completing its recognition as a sovereign nation on the world stage.",
    source: "United Nations Archives",
    content:
      "The General Assembly, having received the recommendation of the Security Council, decides to admit the People's Republic of Bangladesh to membership in the United Nations.",
    significance:
      "Bangladesh's admission to the UN solidified its international recognition and marked a new chapter in its diplomacy and global engagement.",
  },
  {
    id: 7,
    title: "Operation Searchlight – Declassified Reports",
    type: "report",
    date: "March 25, 1971",
    description:
      "Declassified military reports detailing the Pakistani Army's planned military operation to curb the Bengali independence movement, which resulted in widespread atrocities.",
    source: "Declassified Military Archives",
    content:
      "Reports document the systematic targeting of Bengali intellectuals, students, and political leaders during the night of March 25, 1971. The operation was designed to crush the independence movement through overwhelming military force.",
    significance:
      "Operation Searchlight triggered the full-scale Liberation War and led to one of the worst genocides of the 20th century. These documents serve as crucial evidence of the atrocities committed.",
  },
  {
    id: 8,
    title: "Telegram from Archer Blood – The Blood Telegram",
    type: "correspondence",
    date: "April 6, 1971",
    description:
      "A dissent cable sent by US Consul General Archer Blood from Dhaka to the State Department, protesting American policy of supporting Pakistan during the genocide.",
    source: "US State Department Archives (Declassified)",
    content:
      "Our government has failed to denounce the suppression of democracy. Our government has failed to denounce atrocities. Our government has evidenced what many will consider moral bankruptcy.",
    significance:
      "The Blood Telegram is a landmark document in diplomatic history, representing one of the largest dissent cables in US State Department history and highlighting the international awareness of the atrocities.",
  },
];

const interviews = [
  {
    id: 1,
    name: "Colonel (Retd.) Kazi Nuruzzaman",
    title: "Commander of Sector 7",
    role: "Sector Commander",
    date: "Recorded: February 14, 2005",
    location: "Dhaka, Bangladesh",
    bio: "Colonel Kazi Nuruzzaman served as the commander of Sector 7 during the Liberation War. He was instrumental in organizing guerrilla warfare operations in the Rajshahi, Pabna, and Bogra districts. A decorated freedom fighter, he continued to serve the nation after independence.",
    summary:
      "In this interview, Colonel Nuruzzaman recounts the strategic challenges of organizing resistance in the northwestern region. He describes the training of guerrilla fighters, coordination with Indian forces, and pivotal battles that shaped the course of the war in his sector.",
    topics: ["Military Strategy", "Guerrilla Warfare", "Sector Operations"],
    quotes: [
      "We had very few weapons but unlimited courage. Every villager became our intelligence network.",
      "The training camps across the border were crucial. We turned farmers and students into soldiers in weeks.",
    ],
    duration: "1 hour 45 minutes",
  },
  {
    id: 2,
    name: "Begum Mushtari Shafi",
    title: "Women's Rights Activist & Freedom Fighter",
    role: "Organizer & Activist",
    date: "Recorded: March 20, 2008",
    location: "Chittagong, Bangladesh",
    bio: "Begum Mushtari Shafi was a pioneering women's rights activist who played a vital role in organizing women during the Liberation War. She helped establish medical camps, shelter for refugees, and mobilized women for the resistance movement.",
    summary:
      "Begum Shafi discusses the often-overlooked contributions of women during the Liberation War. She details how women served as nurses, messengers, and in some cases, combatants. Her testimony provides a crucial gender perspective on the war.",
    topics: [
      "Women in War",
      "Medical Aid",
      "Refugee Support",
      "Social Mobilization",
    ],
    quotes: [
      "Women were the backbone of the resistance. While men fought at the front, women kept families alive and carried messages through enemy lines.",
      "We set up field hospitals with almost nothing — torn saris became bandages, kitchen spices became antiseptics.",
    ],
    duration: "1 hour 20 minutes",
  },
  {
    id: 3,
    name: "Professor Rafiqul Islam",
    title: "Survivor of March 25 Crackdown",
    role: "University Professor & Witness",
    date: "Recorded: December 10, 2010",
    location: "Dhaka University Campus",
    bio: "Professor Rafiqul Islam was a faculty member at Dhaka University during the fateful night of March 25, 1971, when the Pakistani Army launched Operation Searchlight. He survived the massacre at Jagannath Hall and became a key witness to the atrocities.",
    summary:
      "Professor Islam provides a harrowing first-person account of the attack on Dhaka University. He describes the terror of that night, the loss of colleagues and students, and how survivors managed to escape. His testimony is a vital record of the genocide.",
    topics: [
      "Operation Searchlight",
      "Dhaka University Massacre",
      "Intellectual Targeting",
    ],
    quotes: [
      "The sound of gunfire shattered the silence of the campus at midnight. By morning, the halls were filled with the bodies of my students.",
      "They specifically targeted teachers and intellectuals. It was a systematic effort to destroy the intellectual foundation of our nation.",
    ],
    duration: "2 hours 10 minutes",
  },
  {
    id: 4,
    name: "Abdul Kader Siddique",
    title: "The Tiger of Tangail",
    role: "Guerrilla Commander",
    date: "Recorded: July 5, 2012",
    location: "Tangail, Bangladesh",
    bio: "Abdul Kader Siddique, known as 'Bangabir' (Tiger of Bengal), was one of the most prominent guerrilla commanders during the Liberation War. He led the Kaderia Bahini, a formidable guerrilla force operating in the Tangail region, at the young age of 21.",
    summary:
      "Siddique narrates his journey from a young student to a guerrilla commander. He recounts daring raids, ambushes on Pakistani convoys, and the liberation of Tangail before the arrival of regular forces. His story exemplifies the spirit of young freedom fighters.",
    topics: [
      "Youth in Combat",
      "Guerrilla Operations",
      "Liberation of Tangail",
    ],
    quotes: [
      "I was 21 years old when I picked up arms. We had no choice — it was fight or perish.",
      "Our intelligence was the people themselves. Every rickshaw puller, every tea seller was our eyes and ears.",
    ],
    duration: "1 hour 55 minutes",
  },
  {
    id: 5,
    name: "Dr. Nilima Ibrahim",
    title: "Documenter of Birangona Stories",
    role: "Author & Social Worker",
    date: "Recorded: September 15, 2001",
    location: "Dhaka, Bangladesh",
    bio: "Dr. Nilima Ibrahim was a renowned Bengali author and academic who dedicated years to documenting the stories of Birangonas — the brave women who survived wartime sexual violence during the 1971 war. Her book 'Ami Birangona Bolchi' remains a seminal work.",
    summary:
      "Dr. Ibrahim discusses her painstaking work of collecting testimonies from survivors of wartime violence against women. She speaks about the social stigma faced by these women, the importance of preserving their stories, and the need for national recognition of their sacrifice.",
    topics: [
      "Wartime Violence",
      "Women's Stories",
      "Social Justice",
      "Documentation",
    ],
    quotes: [
      "These women carried wounds invisible to the eye but heavier than any scar. Their stories must be told so history never forgets.",
      "Documenting their pain was the hardest thing I've ever done, but staying silent would have been a greater crime.",
    ],
    duration: "1 hour 30 minutes",
  },
  {
    id: 6,
    name: "Bir Uttam Quazi Sajjad Ali Zahir",
    title: "Naval Commando Operations Leader",
    role: "Naval Commander",
    date: "Recorded: November 20, 2015",
    location: "Dhaka, Bangladesh",
    bio: "Quazi Sajjad Ali Zahir was a key figure in organizing naval commando operations during the Liberation War. He led Operation Jackpot, a daring naval sabotage mission that destroyed Pakistani ships in Chittagong and Mongla ports.",
    summary:
      "Zahir provides detailed accounts of Operation Jackpot and other naval operations. He describes the training of naval commandos in India, the planning of synchronized attacks on multiple ports, and the devastating impact these operations had on Pakistan's supply lines.",
    topics: [
      "Naval Operations",
      "Operation Jackpot",
      "Commando Training",
      "Port Sabotage",
    ],
    quotes: [
      "Operation Jackpot was a turning point. We sank ships in Chittagong, Mongla, Chandpur and Narayanganj simultaneously. The enemy never expected it.",
      "We swam through dark waters carrying limpet mines. One mistake meant death, but we knew what we were fighting for.",
    ],
    duration: "1 hour 40 minutes",
  },
];

const photographs = [
  {
    id: 1,
    title: "Freedom Fighters on the March",
    category: "events",
    date: "April 1971",
    description:
      "A column of Mukti Bahini freedom fighters marching through rural Bangladesh, armed and determined, heading towards their positions during the early months of the Liberation War.",
    photographer: "Unknown War Correspondent",
    location: "Mymensingh District",
    src: "images/gallery-1.jpg",
  },
  {
    id: 2,
    title: "Victory Celebrations — December 16, 1971",
    category: "events",
    date: "December 16, 1971",
    description:
      "Jubilant crowds celebrating the victory and independence of Bangladesh. People wave flags and embrace as the news of Pakistan's surrender spreads across the nation.",
    photographer: "Press Information Department",
    location: "Dhaka",
    src: "images/gallery-2.jpg",
  },
  {
    id: 3,
    title: "Shaheed Minar — Monument of Language Martyrs",
    category: "locations",
    date: "1971",
    description:
      "The Shaheed Minar (Martyr Monument) in Dhaka, originally built to commemorate the Language Movement of 1952, became a symbol of Bengali identity and resistance during the Liberation War.",
    photographer: "Archive Collection",
    location: "Dhaka University Area",
    src: "images/gallery-3.jpg",
  },
  {
    id: 4,
    title: "Refugee Camp During the War",
    category: "aftermath",
    date: "June 1971",
    description:
      "A refugee camp housing families displaced by the conflict. An estimated 10 million refugees crossed into India during the nine months of war, creating one of the largest humanitarian crises of the 20th century.",
    photographer: "International Press Corps",
    location: "India-Bangladesh Border Region",
    src: "images/gallery-4.jpg",
  },
  {
    id: 5,
    title: "National Martyrs' Memorial — Aerial View",
    category: "locations",
    date: "Present Day",
    description:
      "The Jatiyo Smriti Soudho (National Martyrs' Memorial) in Savar, built to honor the martyrs of the Liberation War. Designed by architect Syed Mainul Hossain, its seven triangular walls represent the seven key movements leading to independence.",
    photographer: "Somogro Bangladesh",
    location: "Savar, Dhaka",
    src: "https://images.pexels.com/photos/35258589/pexels-photo-35258589.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: 6,
    title: "Jatiyo Smriti Soudho — Close View",
    category: "locations",
    date: "Present Day",
    description:
      "A closer aerial perspective of the National Martyrs' Memorial showcasing its stunning geometric design. The monument stands 150 feet tall and is set amidst beautifully landscaped grounds.",
    photographer: "Somogro Bangladesh",
    location: "Savar, Dhaka",
    src: "https://images.pexels.com/photos/35258596/pexels-photo-35258596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: 7,
    title: "Victory Day Military Ceremony",
    category: "events",
    date: "December 16 (Annual)",
    description:
      "A military band performing during Victory Day celebrations in Dhaka. Every year on December 16, Bangladesh commemorates the victory of the Liberation War with national ceremonies.",
    photographer: "Tafsin Naeem",
    location: "Dhaka",
    src: "https://images.pexels.com/photos/35432713/pexels-photo-35432713.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: 8,
    title: "War Cemetery — Comilla",
    category: "locations",
    date: "Present Day",
    description:
      "The Mainamati War Cemetery in Comilla, a solemn resting place for soldiers who gave their lives. The well-maintained cemetery serves as a reminder of the ultimate sacrifice made for freedom.",
    photographer: "Syed Rifat Hossain",
    location: "Chittagong Division",
    src: "https://images.pexels.com/photos/6454410/pexels-photo-6454410.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];
