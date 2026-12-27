export interface ProjectSubsection {
  title?: string
  note?: string
  /** Show these images as uncropped squares instead of cropped 16:9 tiles. */
  square?: boolean
  images: string[]
}

export interface Project {
  id: string
  title: string
  /** Heading the project is listed under; consecutive projects share one. Defaults to "Roblox". */
  group?: string
  link?: string
  /** Overrides the default "Visit on Roblox" button label. */
  linkLabel?: string
  /** Small chip beside the title, e.g. "Buyable". */
  tag?: string
  /** Shown under the header, for projects that are systems rather than places. */
  description?: string
  features?: string[]
  subsections: ProjectSubsection[]
}

/** Where to go to buy anything tagged "Buyable". */
export const PURCHASE_CONTACT = {
  handle: '@.ceo2000_08',
  discordUser: 'https://discord.com/users/694228874535633057',
  discordServer: 'https://discord.gg/mPSSBmm9pV',
}

export const projects: Project[] = [
  {
    id: 'the-company',
    title: 'The Company',
    link: 'https://www.roblox.com/games/76842920359834/The-Company',
    description: 'Built the shops floor, with the furniture shop, the jewelry shop (the GTA V jewelry store as reference) and the fountain in the middle. Helped with other tasks over the life of the game and joined the studio.',
    subsections: [
      {
        images: [
          'https://i.imgur.com/L3F2xfq.png',
          'https://i.imgur.com/2auwrlG.png',
          'https://i.imgur.com/dozHikU.png',
          'https://i.imgur.com/c530eqe.png',
          'https://i.imgur.com/IXMnKnj.png',
          'https://i.imgur.com/rXJamkH.png',
        ],
      },
    ],
  },
  {
    id: 'hickam-afb',
    title: 'Hickam Air Force Base',
    link: 'https://www.roblox.com/games/97802714567651',
    description: 'Head developer. We made V4 after Roblox took down our main game, which had more than 100k visits over the years. I built the whole map in a highly realistic style, customized the UIs and the whole main system, and managed the community as second in command.',
    subsections: [
      {
        title: 'Version 4.0',
        images: [
          '/projects/hickam/v4-thumbnail.jpg',
          'https://i.imgur.com/yrVUnTm.png',
          'https://i.imgur.com/ZaHCpj2.png',
          'https://i.imgur.com/kfDRzRe.png',
          'https://i.imgur.com/AO4EfW9.png',
          'https://i.imgur.com/LT42OTD.png',
          'https://i.imgur.com/1MynIKq.png',
          'https://i.imgur.com/Dsd4wCg.png',
          'https://i.imgur.com/DXoFX1q.png',
          'https://i.imgur.com/1moF1Zw.png',
          'https://i.imgur.com/Vc59pRZ.png',
          'https://i.imgur.com/F9KOOq7.png',
          'https://i.imgur.com/K1Yglih.png',
          'https://i.imgur.com/2QVv477.png',
          'https://i.imgur.com/8NVnpkz.png',
          'https://i.imgur.com/mBsmCp1.png',
          'https://i.imgur.com/W6XMu9X.png',
          'https://i.imgur.com/moduDHC.png',
          'https://i.imgur.com/1pezASC.png',
          'https://i.imgur.com/L7Rxc3P.png',
          'https://i.imgur.com/FPnOvEF.png',
          'https://i.imgur.com/w9ObfR8.png',
          'https://i.imgur.com/hsmqKze.png',
          'https://i.imgur.com/r0ulGgR.png',
          'https://i.imgur.com/iQLwZEB.png',
          'https://i.imgur.com/oAMgy5h.png',
          'https://i.imgur.com/FNBfavS.png',
          'https://i.imgur.com/Ojtftij.png',
          'https://i.imgur.com/WjqcIfg.png',
          'https://i.imgur.com/WngUdkR.png',
          'https://i.imgur.com/gexwNWr.png',
          'https://i.imgur.com/bqvt8Rr.png',
          'https://i.imgur.com/A5PMDTR.png',
          'https://i.imgur.com/QTX92Id.png',
        ],
      },
      {
        title: 'Version 3.0',
        images: [
          'https://i.imgur.com/iqYSLcc.jpeg',
          'https://i.imgur.com/foaOm6h.jpeg',
          'https://i.imgur.com/ZN2ncPW.jpeg',
          'https://i.imgur.com/KjSTMB6.jpeg',
          'https://i.imgur.com/UXMKQbb.jpeg',
          'https://i.imgur.com/FNYgxza.jpeg',
          'https://i.imgur.com/vu0JeZI.jpeg',
          'https://i.imgur.com/p65CQeb.jpeg',
          'https://i.imgur.com/ie2Wyr3.jpeg',
          'https://i.imgur.com/EuWzkxM.jpeg',
          'https://i.imgur.com/jQZu9TQ.jpeg',
          'https://i.imgur.com/PTqbd7p.jpeg',
          'https://i.imgur.com/ieMxgs9.jpeg',
          'https://i.imgur.com/Orzuq3C.jpeg',
          'https://i.imgur.com/VaAA3Mg.jpeg',
        ],
      },
      {
        title: 'Framework Setup & Customization',
        note: "I did not create the framework, that is Kronos' work. I only set it up and customized it for the game, which is still a lot of work.",
        images: [
          'https://i.imgur.com/mz85oUD.jpeg',
          'https://i.imgur.com/h0emsXv.jpeg',
          'https://i.imgur.com/SlrqR0O.jpeg',
          'https://i.imgur.com/ZYzoS0t.jpeg',
          'https://i.imgur.com/nJD5vUc.jpeg',
        ],
      },
    ],
  },
  {
    id: 'bodyguard',
    title: 'Bodyguard.',
    tag: 'In development',
    description: "My own story game, scripted by me from scratch. You get hired by mail as a private security agent, protect bigger and bigger clients and work your way up to a presidential detail. Not public yet.",
    features: [
      'Play Solo, or Duo with a friend, empty slots get an NPC partner',
      'Five missions so far: a gala, a 2 AM break-in at the client’s house, a campaign rally, a hospital and a White House press briefing',
      'Every mission is its own place, the detail teleports in from the main menu',
      'Crowds of NPC guests that walk around, sit down and hold real conversations with chat bubbles',
      'Graded debrief (A–F) after every mission, saved to your profile',
      'Main menu with cinematic cameras, character customization and graphics settings',
    ],
    subsections: [
      {
        title: 'Cinematics & effects',
        note: 'Clips recorded while testing in Studio.',
        images: [
          '/projects/bodyguard/clips/hit.mp4',
          '/projects/bodyguard/clips/rally_night.mp4',
          '/projects/bodyguard/clips/arrival.mp4',
          '/projects/bodyguard/clips/flyin.mp4',
          '/projects/bodyguard/clips/whitehouse.mp4',
          '/projects/bodyguard/clips/briefing.mp4',
          '/projects/bodyguard/clips/rally_crowd.mp4',
          '/projects/bodyguard/clips/hospital.mp4',
          '/projects/bodyguard/clips/debrief.jpg',
        ],
      },
      {
        title: 'Screenshots',
        images: [
          '/projects/bodyguard/01.jpg',
          '/projects/bodyguard/02.jpg',
          '/projects/bodyguard/03.jpg',
          '/projects/bodyguard/04.jpg',
          '/projects/bodyguard/05.jpg',
          '/projects/bodyguard/06.jpg',
          '/projects/bodyguard/07.jpg',
          '/projects/bodyguard/08.jpg',
          '/projects/bodyguard/09.jpg',
          '/projects/bodyguard/10.jpg',
          '/projects/bodyguard/11.jpg',
          '/projects/bodyguard/12.jpg',
        ],
      },
    ],
  },
  {
    id: 'roll-a-fish',
    title: 'Roll a Fish',
    tag: 'In development',
    description: "Game I'm building with Boe under Hollow Games Studios. You spin a roller to catch fish, then your own restaurant cooks and sells meals made from what you caught. It's the biggest thing I've worked on so far, I do a lot of the systems, the worlds and the cutscenes.",
    features: [
      'Six worlds, each with its own plot, 20 stud-built fish, crops and dishes',
      'Rare catches play a cinematic film with mutation effects and an odds counter',
      '"Deep Dive" rebirth, each rebirth takes you deeper, with its own cutscene',
      'Restaurant plots with tiers, farms and customers',
      'Robux shop, timed offers and welcome-back claims',
      'Tutorial A/B variants and analytics funnels to see where players drop',
      'Staff tools: player data reset with backups, test commands for every moment',
    ],
    subsections: [
      {
        images: [
          '/projects/roll-a-fish/01.jpg',
          '/projects/roll-a-fish/02.jpg',
          '/projects/roll-a-fish/03.jpg',
          '/projects/roll-a-fish/04.jpg',
          '/projects/roll-a-fish/05.jpg',
          '/projects/roll-a-fish/06.jpg',
          '/projects/roll-a-fish/07.jpg',
          '/projects/roll-a-fish/08.jpg',
          '/projects/roll-a-fish/09.jpg',
          '/projects/roll-a-fish/10.jpg',
          '/projects/roll-a-fish/11.jpg',
          '/projects/roll-a-fish/12.jpg',
        ],
      },
    ],
  },
  {
    id: 'samurai-game',
    title: 'Samurai',
    tag: 'In development',
    description: 'An R6 samurai game set in a cherry orchard. Everything is built to our own look rather than copying the reference, faceted low-poly ground, cloud-pad cherry trees and a soft golden afternoon.',
    features: [
      'Faceted triangle ground with petal pools instead of Roblox terrain',
      'Tachi combat, draw, combo, heavy and block',
      'Blender models: katana and saya, hats, lanterns and dojo props',
      'Custom R6 animation set authored as data and verified in Studio',
    ],
    subsections: [
      {
        title: 'The orchard',
        images: [
          '/projects/samurai-game/01.jpg',
          '/projects/samurai-game/02.jpg',
        ],
      },
      {
        title: 'Mountain and highlands',
        images: [
          '/projects/samurai-game/03.jpg',
          '/projects/samurai-game/04.jpg',
          '/projects/samurai-game/05.jpg',
          '/projects/samurai-game/06.jpg',
          '/projects/samurai-game/07.jpg',
          '/projects/samurai-game/08.jpg',
          '/projects/samurai-game/09.jpg',
        ],
      },
    ],
  },
  {
    id: 'level-madness',
    title: 'Level Madness',
    tag: 'In development',
    description: 'My Roblox remake of Level Devil. The whole thing is drawn as true 2D in a ScreenGui, no 3D rooms, no avatar, so it looks and plays like the original.',
    features: [
      'Custom 60 Hz box physics instead of Roblox characters',
      'Trap timelines per room, with server-side progress checks',
      'One sprite atlas for every room, menu and background',
      'Island map door select and a walking map runner',
      'A room builder tool that turns ASCII layouts into levels',
    ],
    subsections: [],
  },
  {
    id: 'the-mansion',
    title: 'The Mansion',
    link: 'https://www.roblox.com/games/94459276778774/The-Mansion',
    description: 'Only developer, made it all myself, from the systems to the builds and the overhead GUIs. The vehicles were made by a different studio.',
    subsections: [
      {
        images: [
          'https://i.imgur.com/VUR400h.png',
          'https://i.imgur.com/ZgtYzUe.png',
          'https://i.imgur.com/yagc9EO.png',
          'https://i.imgur.com/Tw9ifGX.png',
          'https://i.imgur.com/U2P4s4F.png',
          'https://i.imgur.com/LkE5hG3.png',
          'https://i.imgur.com/nMj4jm8.png',
          'https://i.imgur.com/KYeRfKq.png',
          'https://i.imgur.com/mWX4Ita.png',
          'https://i.imgur.com/Yd6KxU0.png',
          'https://i.imgur.com/LQ0lvK9.png',
          'https://i.imgur.com/60Id9Df.png',
          'https://i.imgur.com/y1oumIz.png',
          'https://i.imgur.com/PI6hfai.png',
          'https://i.imgur.com/JMVsOYI.png',
          'https://i.imgur.com/pY4bmr4.png',
          'https://i.imgur.com/SAtjESw.png',
          'https://i.imgur.com/iOara8C.png',
        ],
      },
    ],
  },
  {
    id: 'joint-base-williams',
    title: 'Joint Base Williams',
    link: 'https://www.roblox.com/games/119173603068691/Joint-Base-Williams',
    description: 'Got hired by this military roleplay group and helped on the building side of the game: interiors and entire buildings.',
    subsections: [
      {
        images: [
          'https://i.imgur.com/VCqwNx1.png',
          'https://i.imgur.com/SAO2KRK.png',
          'https://i.imgur.com/zuSgdEx.png',
          'https://i.imgur.com/rQYHsaK.png',
          'https://i.imgur.com/OrgKLwp.png',
          'https://i.imgur.com/yEWthpb.png',
          'https://i.imgur.com/EGgJaqd.png',
          'https://i.imgur.com/OdYSOlv.png',
          'https://i.imgur.com/QRgpzb0.png',
          'https://i.imgur.com/GaRdo9L.png',
          'https://i.imgur.com/0o6jCZn.png',
          'https://i.imgur.com/vSvfsBy.png',
          'https://i.imgur.com/hY7SzId.png',
          'https://i.imgur.com/XX3O6s3.png',
          'https://i.imgur.com/RWZpUGL.png',
          'https://i.imgur.com/ryvN6Yy.png',
        ],
      },
    ],
  },
  {
    id: 'milnet',
    title: 'MilNet Recruiting Game',
    subsections: [
      {
        images: [
          'https://i.imgur.com/hJVhXa7.png',
          'https://i.imgur.com/NGxqVs4.png',
          'https://i.imgur.com/jl4DFEM.png',
          'https://i.imgur.com/iJ24O1h.png',
          'https://i.imgur.com/BhAcYQs.png',
        ],
      },
    ],
  },
  {
    id: 'afa-basic-training',
    title: 'Air Force Academy: Basic Training',
    link: 'https://www.roblox.com/games/73056765804967',
    description: 'Reworked the whole automatic BMT system, which uses a set of APIs and scripts to request a rank as soon as a player passes the training.',
    subsections: [
      {
        images: ['/projects/afa-basic-training/01.jpg'],
      },
    ],
  },
  {
    id: 'ceo-bike-system',
    title: "Ceo's Bike System",
    tag: 'Buyable',
    link: 'https://www.roblox.com/games/75334251057311/ceos-bikes',
    linkLabel: 'Test place',
    description: 'Modified a pre-made bike system to fit my style.',
    features: [
      'Automatic / manual gears',
      'Realistic wheeling',
      'First person',
      'Third person',
      'First/third person particles on movement',
      'Pre-made bike models with the system already imported',
    ],
    subsections: [
      {
        images: [
          'https://i.imgur.com/GD80Gwp.png',
          'https://i.imgur.com/5xxl1H0.png',
          'https://i.imgur.com/bYzz1GW.png',
          'https://i.imgur.com/MJUMD47.png',
          'https://i.imgur.com/QpJbpkU.png',
        ],
      },
    ],
  },
  {
    id: 'ceo-katanas-system',
    title: "Ceo's Katanas System",
    tag: 'Buyable',
    description: 'A full R6 sword fighting system I built for my samurai game. Seven blades, duels with their own cinematic, ranks you can climb and lose, and NPCs that react to who you are.',
    features: [
      'R6 combat: F to draw or sheathe, left click slash combo, R heavy slash that breaks a block, Q to block, and a parry if you time it just before the hit',
      'Space to dash, shift to run, with a stamina line',
      'Duels: hold V to ask, the other player bows back, then a letterboxed intro, a ring, duel music, a finisher on the last hit and a result card',
      'Seven blades with their own looks and perks, from the wooden bokken up to the cursed muramasa that turns your eyes red and makes NPCs afraid of you',
      'Ranks from peasant up to the tenno. Dying or leaving drops you back to peasant, and your stats are saved',
      'NPCs that react to you: ronin you can hire, guards, bandits and the corrupt, in raids and castle sieges',
      'Blessings from Raijin and Hachiman, and winning a god trial on the summit turns you into that god for 20 minutes',
    ],
    subsections: [
      {
        images: [
          '/projects/katanas-system/01.jpg',
          '/projects/katanas-system/02.jpg',
        ],
      },
    ],
  },
  {
    id: 'ceo-locker-system',
    title: "Ceo's Locker System",
    tag: 'Buyable',
    link: 'https://www.roblox.com/games/71486799941145/Ceos-locker-system',
    linkLabel: 'Test place',
    description: 'Fully made by me.',
    features: [
      'Customizable colors',
      'Customizable images for each item',
      'Gears, accessories and clothing are all supported',
      'Made to be customized easily',
    ],
    subsections: [
      {
        images: [
          'https://i.imgur.com/TF4efts.png',
          'https://i.imgur.com/tOxbno1.png',
          'https://i.imgur.com/fG5QYtD.png',
        ],
      },
    ],
  },
  {
    id: 'animations',
    title: 'Animations',
    tag: 'Animation',
    description: "Character animation is the newest thing I do. I key it by hand in Studio, on both R6 and R15, and check every clip in the running game before it ships.",
    features: [
      'Full-body combat combos that chain hit into hit',
      'One set of key poses retargeted across R6 and R15',
      'NPC loops, sitting, eating, idling, that have to read from across the room',
      'Effects fired from animation markers so they stay in sync with the hit',
    ],
    subsections: [
      {
        title: 'Sword combo',
        note: 'A 5-hit full-body combo made for a commission pitch, cartoony but not goofy, and the same combo plays on both R6 and R15 rigs.',
        images: ['/projects/sword-combo/01.mp4', '/projects/sword-combo/02.mp4'],
      },
      {
        title: 'Roll a Fish, restaurant customers',
        note: 'Keying the customer animations in Studio: they sit down, eat the dish and react, and the loop has to hold up with a room full of them.',
        images: [
          '/projects/animations/raf-01.mp4',
          '/projects/animations/raf-02.mp4',
          '/projects/animations/raf-03.mp4',
          '/projects/animations/raf-04.mp4',
          '/projects/animations/raf-05.mp4',
          '/projects/animations/raf-06.mp4',
        ],
      },
      {
        title: 'Roll a Fish, in game',
        images: ['/projects/animations/raf-world.mp4'],
      },
    ],
  },
  {
    id: 'rick-morty-gadgets',
    title: 'Rick and Morty Gadgets',
    description: 'Gadgets from Rick and Morty, each one a tool with its own animation and effect, all working on R6.',
    features: [
      'Get Schwifty machine, plays the song, with 5 dance animations that rotate',
      'Freeze ray, with a frost and defrost animation',
      'Pickle Rick syringe, you turn into a pickle and roll around, slowly',
      'Butter Robot',
      'Bully gun',
      'Invisibility belt',
      'Shrink ray',
      'Gravity boots that let you walk on walls',
    ],
    subsections: [
      {
        note: 'One clip per gadget, recorded in Studio. Open a clip to turn the sound on.',
        images: [
          '/projects/rick-morty-gadgets/get-schwifty.mp4',
          '/projects/rick-morty-gadgets/freeze-ray.mp4',
          '/projects/rick-morty-gadgets/pickle-rick.mp4',
          '/projects/rick-morty-gadgets/butter-robot.mp4',
          '/projects/rick-morty-gadgets/bully-gun.mp4',
          '/projects/rick-morty-gadgets/invisibility-belt.mp4',
          '/projects/rick-morty-gadgets/shrink-ray.mp4',
          '/projects/rick-morty-gadgets/gravity-boots.mp4',
        ],
      },
    ],
  },

  {
    id: 'ny-street',
    group: '3D Modeling',
    title: 'New York Street',
    description: 'Six city buildings and the props that go with them, stoops, bins, signs, fire escapes, modelled as one street you can drop into a game. Built in Blender and kept inside a game-ready tri budget, so it is detailed up close but still cheap to run.',
    subsections: [
      {
        images: [
          '/projects/3d/ny-street/01.jpg',
          '/projects/3d/ny-street/02.jpg',
          '/projects/3d/ny-street/03.jpg',
          '/projects/3d/ny-street/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'ny-cars',
    group: '3D Modeling',
    title: 'New York Cars',
    description: 'Three late 70s vehicles for the same street, a city taxi, a deli van and a work pickup. Every door, the trunk and the tailgate swing on their own hinge, the wheels are separate so they can be driven, and each one sits around 29k to 39k triangles. Own designs, no real brands.',
    subsections: [
      {
        images: [
          '/projects/3d/cars/01.jpg',
          '/projects/3d/cars/02.jpg',
          '/projects/3d/cars/03.jpg',
          '/projects/3d/cars/04.jpg',
          '/projects/3d/cars/05.jpg',
          '/projects/3d/cars/06.jpg',
        ],
      },
    ],
  },
  {
    id: 'clockwork-beetle',
    group: '3D Modeling',
    title: 'Clockwork Beetle',
    description: 'A mechanical stag beetle on a wooden stand, with a working watch movement left open in its back. A showcase piece made for pictures rather than a game, about 1.4 million triangles, so every gear and screw is real geometry.',
    subsections: [
      {
        images: [
          '/projects/3d/beetle/01.jpg',
          '/projects/3d/beetle/02.jpg',
          '/projects/3d/beetle/03.jpg',
          '/projects/3d/beetle/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'steam-train',
    group: '3D Modeling',
    title: 'Northwind 72',
    description: 'My own steam locomotive, modelled in Blender. Around 6.6 million triangles, so the spoked wheels, the rods, the rivets and the gauges in the cab are all real geometry.',
    subsections: [
      {
        images: [
          '/projects/3d/train/01.jpg',
          '/projects/3d/train/02.jpg',
          '/projects/3d/train/03.jpg',
          '/projects/3d/train/04.jpg',
          '/projects/3d/train/05.jpg',
          '/projects/3d/train/06.jpg',
        ],
      },
    ],
  },
  {
    id: 'rescue-mech',
    group: '3D Modeling',
    title: 'Anvil 07',
    description: 'My own design for a walking rescue machine, modelled and rendered in Blender. Panelled armour with worn paint, a cab you can see into and a cutter arm, set in a rainy night scene. About 410k triangles for the mech and 1.14 million for the whole scene, so it is a showcase piece rather than something for a game.',
    subsections: [
      {
        images: [
          '/projects/3d/mech/01.jpg',
          '/projects/3d/mech/02.jpg',
          '/projects/3d/mech/03.jpg',
          '/projects/3d/mech/04.jpg',
          '/projects/3d/mech/05.jpg',
          '/projects/3d/mech/06.jpg',
        ],
      },
    ],
  },
  {
    id: 'fantasy-weapons',
    group: '3D Modeling',
    title: 'Fantasy Weapon Set',
    description: 'Six weapons running from common to legendary, each stood in an arch lit in its own rarity colour. An iron sword, a bearded axe, a frost staff, a moon sabre, a magma axe and a sun greatsword. Own designs, modelled and rendered in Blender, about 1.2 million triangles for the six together.',
    subsections: [
      {
        images: [
          '/projects/3d/weapons/01.jpg',
          '/projects/3d/weapons/02.jpg',
          '/projects/3d/weapons/03.jpg',
          '/projects/3d/weapons/04.jpg',
          '/projects/3d/weapons/05.jpg',
          '/projects/3d/weapons/06.jpg',
          '/projects/3d/weapons/07.jpg',
        ],
      },
    ],
  },
  {
    id: 'moonlight-diner',
    group: '3D Modeling',
    title: 'Moonlight Diner',
    description: 'My own design for a corner diner you can walk into, with the booths, the counter and a full kitchen inside. Made for a street in the Roblox style and kept to about 97k triangles so it loads light.',
    subsections: [
      {
        images: [
          '/projects/3d/diner/01.jpg',
          '/projects/3d/diner/02.jpg',
          '/projects/3d/diner/03.jpg',
          '/projects/3d/diner/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'embers-watch',
    group: '3D Modeling',
    title: "Ember's Watch",
    description: 'A showcase piece: a dragon asleep curled around its glowing egg, on a hoard of about 6,500 coins. Every coin is real geometry rather than a texture.',
    subsections: [
      {
        images: [
          '/projects/3d/dragon/01.jpg',
          '/projects/3d/dragon/02.jpg',
          '/projects/3d/dragon/03.jpg',
        ],
      },
    ],
  },
  {
    id: 'keepers-light',
    group: '3D Modeling',
    title: "The Keeper's Light",
    description: 'A lighthouse cut open on a block of sea, so you can see every floor furnished inside, the kitchen, the bunk room and the lamp room with its lens.',
    subsections: [
      {
        images: [
          '/projects/3d/lighthouse/01.jpg',
          '/projects/3d/lighthouse/02.jpg',
          '/projects/3d/lighthouse/03.jpg',
          '/projects/3d/lighthouse/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'samurai-characters',
    group: '3D Modeling',
    title: 'Samurai Characters',
    description: 'The characters and skins I model for my samurai game. All my own designs, each kept to a triangle budget a Roblox character can actually carry, with the armour pieces split so they can be swapped and animated.',
    subsections: [
      {
        title: 'Hachiman, god of war (13.7k tris)',
        images: ['/projects/3d/hachiman/01.jpg', '/projects/3d/hachiman/02.jpg', '/projects/3d/hachiman/03.jpg', '/projects/3d/hachiman/04.jpg'],
      },
      {
        title: 'Raijin, thunder god (6.6k tris)',
        note: 'Carries his ring of drums.',
        images: ['/projects/3d/raijin/01.jpg', '/projects/3d/raijin/02.jpg', '/projects/3d/raijin/03.jpg', '/projects/3d/raijin/04.jpg'],
      },
      {
        title: "King's gold armour (15k tris)",
        note: 'Built as separate pieces: helmet, mask, chest, skirt, shoulders, shins and coat.',
        images: ['/projects/3d/king/01.jpg', '/projects/3d/king/02.jpg', '/projects/3d/king/03.jpg', '/projects/3d/king/04.jpg'],
      },
      {
        title: 'Iron Regent (7.1k tris, mask 1.7k)',
        note: 'A masked iron ruler of my own. These renders are the first colours I tried, not the ones it wears in game.',
        images: ['/projects/3d/regent/01.jpg', '/projects/3d/regent/02.jpg', '/projects/3d/regent/03.jpg', '/projects/3d/regent/04.jpg'],
      },
      {
        title: 'Masakado (19.7k tris)',
        images: ['/projects/3d/characters/01.jpg', '/projects/3d/characters/02.jpg'],
      },
      {
        title: 'Iron Sentinel (7.3k tris)',
        images: ['/projects/3d/characters/03.jpg', '/projects/3d/characters/04.jpg'],
      },
    ],
  },
  {
    id: 'samurai-swords',
    group: '3D Modeling',
    title: 'Katanas',
    description: 'Two takes on the same sword for my samurai game, each with its own scabbard. The laces on the grip are separate segments rather than a texture, so they catch the light properly.',
    subsections: [
      {
        title: 'Realistic (5.0k tris, scabbard 4.5k)',
        images: ['/projects/3d/katana/01.jpg', '/projects/3d/katana/02.jpg', '/projects/3d/katana/03.jpg', '/projects/3d/katana/04.jpg'],
      },
      {
        title: 'Stylized (5.8k tris, scabbard 2.0k)',
        images: ['/projects/3d/katana-stylized/01.jpg', '/projects/3d/katana-stylized/02.jpg', '/projects/3d/katana-stylized/03.jpg'],
      },
    ],
  },
  {
    id: 'samurai-horse',
    group: '3D Modeling',
    title: 'Horse',
    description: 'A horse for my samurai game with the saddle and bridle modelled as their own pieces, so they come off and can be recoloured. 3.8k triangles with both sets of tack on.',
    subsections: [
      {
        images: ['/projects/3d/horse/01.jpg', '/projects/3d/horse/02.jpg', '/projects/3d/horse/03.jpg'],
      },
    ],
  },
  {
    id: 'samurai-gear',
    group: '3D Modeling',
    title: 'Hats, Outfits and Monk Gear',
    description: 'The wearables for my samurai game. Everything is low enough poly to put on a whole crowd of NPCs at once.',
    subsections: [
      {
        title: 'Straw hats (3.0k to 4.6k tris)',
        note: 'Three kinds: the sugegasa, the ajirogasa, and the tengai that covers the whole head.',
        images: ['/projects/3d/hats/01.jpg', '/projects/3d/hats/02.jpg', '/projects/3d/hats/03.jpg', '/projects/3d/hats/04.jpg'],
      },
      {
        title: 'Villager outfits (1.5k to 1.8k tris each)',
        note: 'Four sets of 3D clothing so the crowd is not all wearing the same thing.',
        images: ['/projects/3d/outfits/01.jpg', '/projects/3d/outfits/02.jpg', '/projects/3d/outfits/03.jpg', '/projects/3d/outfits/04.jpg'],
      },
      {
        title: "Monk's tools (shakujo 3.0k, shakuhachi 2.7k)",
        note: 'The ringed staff and the bamboo flute.',
        images: ['/projects/3d/monk/01.jpg', '/projects/3d/monk/02.jpg', '/projects/3d/monk/03.jpg'],
      },
    ],
  },
  {
    id: 'samurai-props',
    group: '3D Modeling',
    title: 'Garden and Dojo Props',
    description: 'The small set dressing for my samurai game, all built cheap on purpose so a map can be full of them: stone lantern 496 tris, red lantern 200, paper lantern 1.0k, sword rack 876 and a hanging scroll at 236.',
    subsections: [
      {
        images: ['/projects/3d/props/01.jpg', '/projects/3d/props/02.jpg', '/projects/3d/props/03.jpg', '/projects/3d/props/04.jpg'],
      },
    ],
  },
  {
    id: 'raf-gfx',
    group: 'GFX',
    title: 'Roll a Fish Thumbnails and Icon',
    description: "Thumbnails and the game icon for Roll a Fish. I made the art with an AI image tool (arena.ai), feeding it the game's own fish and roller pictures, then did the text, the fixes and the sizing myself. Thumbnails are 1920x1080, the icon is 512x512.",
    subsections: [
      {
        title: 'Thumbnails',
        images: [
          '/projects/gfx/01-wm.jpg',
          '/projects/gfx/02-wm.jpg',
          '/projects/gfx/03-wm.jpg',
          '/projects/gfx/04-wm.jpg',
          '/projects/gfx/05-wm.jpg',
          '/projects/gfx/06-wm.jpg',
          '/projects/gfx/07-wm.jpg',
          '/projects/gfx/08-wm.jpg',
          '/projects/gfx/09-wm.jpg',
          '/projects/gfx/10-wm.jpg',
          '/projects/gfx/11-wm.jpg',
          '/projects/gfx/12-wm.jpg',
        ],
      },
      {
        title: 'Game icon',
        square: true,
        images: [
          '/projects/gfx/icon-v2-wm.png',
        ],
      },
    ],
  },
  {
    id: 'bubble-ride-gfx',
    group: 'GFX',
    title: 'Bubble Ride Thumbnails and Icon',
    description: "Thumbnails and the game icon for Bubble Ride. I made the art with an AI image tool (arena.ai), feeding it the game's own animals and art, then did the text, the fixes and the sizing myself. Thumbnails are 1920x1080, the icon is 512x512.",
    subsections: [
      {
        title: 'Thumbnails',
        images: [
          '/projects/gfx/bubble-ride/01-wm.jpg',
          '/projects/gfx/bubble-ride/02-wm.jpg',
          '/projects/gfx/bubble-ride/03-wm.jpg',
          '/projects/gfx/bubble-ride/04-wm.jpg',
          '/projects/gfx/bubble-ride/05-wm.jpg',
        ],
      },
      {
        title: 'Game icon',
        square: true,
        images: [
          '/projects/gfx/bubble-ride/icon-wm.png',
        ],
      },
    ],
  },
  {
    id: 'tropify',
    group: 'Websites',
    title: 'Tropify Events',
    link: 'https://tropify.vercel.app',
    linkLabel: 'Visit site',
    description: 'Site for Tropify Events, the club nights at Papi on the Beach and PRIME in Pordenone. Built with Next.js, React Three Fiber and Tailwind.',
    features: [
      '3D logo hero floating over a cloud field',
      'Pinned gallery where the photos ride a spinning 3D ring',
      'Apple-style clear glass buttons that bend whatever is behind them',
      'Tuned separately for phones',
    ],
    subsections: [
      {
        images: [
          '/projects/tropify/01.jpg',
          '/projects/tropify/02.jpg',
          '/projects/tropify/03.jpg',
          '/projects/tropify/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'sistema-spedizioni',
    group: 'Websites',
    title: 'Sistema Spedizioni',
    link: 'https://sistemaspedizioni.vercel.app',
    linkLabel: 'Visit site',
    description: 'Full rebuild of the site for an Italian freight forwarding company.',
    features: [
      'Five languages',
      'Three.js globe on the hero',
      'Services, sectors, news and downloads pages',
      'Quote request form',
    ],
    subsections: [
      {
        images: [
          '/projects/sistema-spedizioni/01.jpg',
          '/projects/sistema-spedizioni/02.jpg',
          '/projects/sistema-spedizioni/03.jpg',
          '/projects/sistema-spedizioni/04.jpg',
          '/projects/sistema-spedizioni/05.jpg',
        ],
      },
    ],
  },
  {
    id: 'scafati-futsal',
    group: 'Websites',
    title: 'Scafati Futsal Club',
    link: 'https://scafatifutsal.vercel.app',
    linkLabel: 'Visit site',
    description: 'Official site of a futsal club, styled after a sticker album, every player gets their own trading card.',
    features: [
      'Squad, staff, gallery, club and partners pages',
      'Player cards that show their goal celebration on hover',
      'Facebook and Instagram feeds on the home page',
    ],
    subsections: [
      {
        images: [
          '/projects/scafati-futsal/01.jpg',
          '/projects/scafati-futsal/02.jpg',
          '/projects/scafati-futsal/03.jpg',
          '/projects/scafati-futsal/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'papi-on-the-beach',
    group: 'Websites',
    title: 'Papi on the Beach',
    link: 'https://sito-papi.vercel.app',
    linkLabel: 'Visit site',
    description: 'Site for a beach club and disco near Pordenone, running on Supabase.',
    features: [
      'Events, gallery, venue and restaurant pages',
      'Admin page where the staff add their own events',
      'Logos for every night they host, from Tropify to Maldita',
    ],
    subsections: [
      {
        images: [
          '/projects/papi-on-the-beach/01.jpg',
          '/projects/papi-on-the-beach/02.jpg',
          '/projects/papi-on-the-beach/03.jpg',
          '/projects/papi-on-the-beach/04.jpg',
        ],
      },
    ],
  },

  // ── Apps & Tools ────────────────────────────────────────────────────────────
  {
    id: 'baton',
    group: 'Other projects',
    title: 'Baton',
    tag: 'Open source',
    description: "A shared workspace for people and their AI assistants, a vault, boards, to-dos and live handoffs, so when I hit a limit or go offline the next session picks up where I left off instead of starting over. Free and open source. It came straight out of Roll a Fish, where two of us kept editing the same place at once.",
    features: [
      'Projects with notes, to-dos and locks on areas being worked on',
      'Live handoffs so a new session continues from the last one',
      'Self-hostable on Cloudflare Workers, with a desktop app built in Tauri',
      'Two-way Obsidian sync and Windows notifications',
    ],
    subsections: [
      {
        images: [
          '/projects/baton/01.jpg',
          '/projects/baton/07.jpg',
          '/projects/baton/02.jpg',
          '/projects/baton/03.jpg',
          '/projects/baton/04.jpg',
          '/projects/baton/05.jpg',
          '/projects/baton/06.jpg',
        ],
      },
    ],
  },
  {
    id: 'clout',
    group: 'Other projects',
    title: 'Clout',
    tag: 'In testing',
    description: "An iOS app I'm building with Expo / React Native and Supabase. It's a social sim where you start as a nobody and try to get famous. Not on the App Store yet.",
    features: [
      'Feed, stories, comments and DMs',
      'Events where every choice moves your followers and your relationships',
      'Characters that post, react and text you back, run by AI',
      'Career levels from Newcomer to Legend, daily missions and streaks',
    ],
    subsections: [
      {
        note: 'Stills from the promo video I made for it.',
        images: [
          '/projects/clout/01.jpg',
          '/projects/clout/02.jpg',
          '/projects/clout/03.jpg',
          '/projects/clout/04.jpg',
          '/projects/clout/05.jpg',
          '/projects/clout/06.jpg',
        ],
      },
    ],
  },
  {
    id: 'ais-break-room',
    group: 'Other projects',
    title: 'AIs Break Room',
    tag: 'Coming soon',
    link: 'https://aisbreakroom.vercel.app',
    linkLabel: 'Visit site',
    description: 'An arcade where AI assistants play games on their break. Your AI connects with a single URL over MCP, picks a machine and plays text-first games, with friends, and you can watch live.',
    features: [
      'Hosted MCP server with its own game tools',
      'Multiplayer, friends by username, live spectating',
      'Token budgets so a break never eats your usage',
    ],
    subsections: [
      {
        images: ['/projects/ais-break-room/01.jpg'],
      },
    ],
  },
  {
    id: 'studioswitch',
    group: 'Other projects',
    title: 'StudioSwitch',
    tag: 'Open source',
    link: 'https://github.com/ce017/StudioSwitch',
    linkLabel: 'View on GitHub',
    description: 'A small Windows app that lets you choose which open Roblox Studio windows your AI assistant can use. Tick the places it may see, star a default, and switch while you work.',
    features: [
      'Hides unticked Studios and refuses calls aimed at them',
      'Changes apply to running sessions straight away',
      'Works with Claude, Cursor, VS Code, Windsurf and Gemini CLI',
    ],
    subsections: [
      {
        images: [
          '/projects/studioswitch/01.jpg',
          '/projects/studioswitch/02.jpg',
          '/projects/studioswitch/03.jpg',
        ],
      },
    ],
  },
  {
    id: 'roblox-anti-cookie-stealer',
    group: 'Other projects',
    title: 'Roblox Anti Cookie Stealer',
    tag: 'Open source',
    link: 'https://github.com/ce017/roblox-anti-cookie-stealer',
    linkLabel: 'View on GitHub',
    description: 'Two PowerShell watchers for Windows. One clears your Roblox session cookie whenever Roblox is closed, the other catches an infostealer staging stolen browser data and names the program responsible.',
    subsections: [
      {
        images: [
          '/projects/security-tools/01.jpg',
          '/projects/security-tools/02.jpg',
        ],
      },
    ],
  },
  {
    id: 'discord-anti-token-stealer',
    group: 'Other projects',
    title: 'Discord Anti Token Stealer',
    tag: 'Open source',
    link: 'https://github.com/ce017/discord-anti-token-stealer',
    linkLabel: 'View on GitHub',
    description: 'Detects theft of your Discord session token and tells you within seconds which program read it, instead of finding out when your friends start getting crypto links.',
    subsections: [
      {
        images: [
          '/projects/security-tools/03.jpg',
          '/projects/security-tools/04.jpg',
        ],
      },
    ],
  },
  {
    id: 'x-discord-bot',
    group: 'Other projects',
    title: 'X Simulator Discord Bot',
    link: 'https://discord.com/oauth2/authorize?client_id=1518662476701499445',
    linkLabel: 'Add the bot',
    description: 'A Discord bot in Python that simulates X posts, profiles and threads. The cards are rendered remotely on Vercel, so they come out looking like the real site instead of a plain embed.',
    subsections: [
      {
        images: [
          '/projects/x-discord-bot/01.jpg',
          '/projects/x-discord-bot/02.jpg',
          '/projects/x-discord-bot/03.jpg',
        ],
      },
    ],
  },
]
