// Game Catalog, 6 Hamster Classes + Arcade NPC, Vector Renderer, & Particle System
window.HH = window.HH || {};

window.HH.DATA = (() => {
  const SLOT_COLORS = [
    { id: 'blaze',    hex: '#f05228', soft: 'rgba(240,82,40,0.18)',  border: 'rgba(240,82,40,0.58)',  label: 'Blaze' },
    { id: 'cyber',    hex: '#0fa39f', soft: 'rgba(15,163,159,0.18)', border: 'rgba(15,163,159,0.58)', label: 'Cyber' },
    { id: 'volt',     hex: '#e8a80c', soft: 'rgba(232,168,12,0.18)', border: 'rgba(232,168,12,0.58)', label: 'Volt' },
    { id: 'turbo',    hex: '#2eb85c', soft: 'rgba(46,184,92,0.18)',  border: 'rgba(46,184,92,0.58)',  label: 'Turbo' },
    { id: 'cobalt',   hex: '#3b82f6', soft: 'rgba(59,130,246,0.18)', border: 'rgba(59,130,246,0.58)', label: 'Cobalt' },
    { id: 'crimson',  hex: '#e11d48', soft: 'rgba(225,29,72,0.18)',  border: 'rgba(225,29,72,0.58)',  label: 'Crimson' },
    { id: 'emerald',  hex: '#10b981', soft: 'rgba(16,185,129,0.18)', border: 'rgba(16,185,129,0.58)', label: 'Emerald' },
    { id: 'titanium', hex: '#a855f7', soft: 'rgba(168,85,247,0.18)', border: 'rgba(168,85,247,0.58)', label: 'Titanium' }
  ];

  // 8 Distinct Hamster Classes + 1 Arcade NPC (Zero Noobs!)
  const CLASSES = [
    { id: 'street', label: 'Street Hamster',      short: 'Street Ham',  perk: '+14% speed & acceleration', isNpc: false },
    { id: 'cyber',  label: 'Cyber Hamster',       short: 'Cyber Ham',   perk: '+1 Armor Shield every mini-game', isNpc: false },
    { id: 'ninja',  label: 'Ninja Hamster',       short: 'Ninja Ham',   perk: '35% faster Dash / Roll / Boost cooldown', isNpc: false },
    { id: 'tank',   label: 'Tank Hamster',        short: 'Tank Ham',    perk: 'Heavier knockback & 35% less damage', isNpc: false },
    { id: 'wizard', label: 'Wizard Hamster',      short: 'Wizard Ham',  perk: '+25% bonus points from Gold & Bosses', isNpc: false },
    { id: 'pirate', label: 'Pirate Hamster',      short: 'Pirate Ham',  perk: '+30% extra Coins from board & rounds', isNpc: false },
    { id: 'knight', label: 'Mecha-Knight Ham',    short: 'Knight Ham',  perk: '+1 Shield & 30% less knockback/damage', isNpc: false },
    { id: 'rocket', label: 'Rocket-Ace Hamster',  short: 'Rocket Ham',  perk: '+16% speed & +15% Boss/KO bonus', isNpc: false },
    { id: 'npc',    label: 'Arcade NPC',          short: 'Arcade NPC',  perk: 'Starts with 2 free Tactical Items', isNpc: true }
  ];

  const CONTROLLERS = [
    { id: 'human',    label: 'Human',     isBot: false },
    { id: 'bot_rook', label: 'Chill NPC', isBot: true, skill: 0.45 },
    { id: 'bot_pro',  label: 'Pro NPC',   isBot: true, skill: 0.78 }
  ];

  const FUR_COATS = [
    { name: 'Rust',    body: '#df823b', dark: '#8c4412', belly: '#f7d9b0' },
    { name: 'Ash',     body: '#8b95a5', dark: '#465060', belly: '#dde3ec' },
    { name: 'Mocha',   body: '#8d5b3a', dark: '#4d2d18', belly: '#dfbfa3' },
    { name: 'Gold',    body: '#e5b12f', dark: '#8f6709', belly: '#faebba' },
    { name: 'Arctic',  body: '#e4e7ec', dark: '#7c8594', belly: '#ffffff' },
    { name: 'Shadow',  body: '#4b5563', dark: '#1f2937', belly: '#9ca3af' },
    { name: 'Crimson', body: '#c84b31', dark: '#7a2515', belly: '#f5ccb8' },
    { name: 'Slate',   body: '#5c6b7a', dark: '#27313b', belly: '#cbd5e1' }
  ];

  const GEAR = [
    { id: 'bandana', name: 'Ninja Band' },
    { id: 'visor',   name: 'Cyber Visor' },
    { id: 'viking',  name: 'Viking Helm' },
    { id: 'goggles', name: 'Pilot Goggles' },
    { id: 'shades',  name: 'Cool Shades' },
    { id: 'hardhat', name: 'Hard Hat' },
    { id: 'mohawk',  name: 'Spike Mohawk' },
    { id: 'pirate',  name: 'Pirate Patch' }
  ];

  const SHOP_ITEMS = {
    turbo_dice:  { id: 'turbo_dice',  name: 'Turbo Dice',   cost: 25, color: '#e8a80c', icon: '🎲', scope: 'board', short: 'Roll 2–10 on the Island Board!' },
    coin_boost:  { id: 'coin_boost',  name: 'Coin Doubler', cost: 25, color: '#10b981', icon: '💰', scope: 'board', short: '2× Coins on your next board landing!' },
    trap:        { id: 'trap',        name: 'Prank Bomb',   cost: 35, color: '#dc2626', icon: '💣', scope: 'board', short: 'Blast the leader for -15 Coins!' },
    swap_remote: { id: 'swap_remote', name: 'Swap Remote',  cost: 45, color: '#9333ea', icon: '📡', scope: 'board', short: 'Swap board spots with whoever is closest to the Crown!' },
    shield:      { id: 'shield',      name: 'Mega Shield',  cost: 30, color: '#2563eb', icon: '🛡️', scope: 'mini',  short: 'Blocks 2 hits in your next mini-game!' },
    magnet:      { id: 'magnet',      name: 'Loot Magnet',  cost: 30, color: '#0fa39f', icon: '🧲', scope: 'mini',  short: 'Auto-pulls nearby loot & power cells!' },
    double:      { id: 'double',      name: '2× Chip',      cost: 40, color: '#d97706', icon: '⚡', scope: 'mini',  short: 'Doubles your next mini-game score!' },
    hyper_star:  { id: 'hyper_star',  name: 'Hyper Star',   cost: 45, color: '#eab308', icon: '🌟', scope: 'mini',  short: 'Start your mini-game with 8s of Invincible Rainbow Turbo!' }
  };

  const DEFAULT_ROSTER = [
    { name: 'Turbo',    classIdx: 0, ctrlIdx: 0, furIdx: 0, gearIdx: 0 },
    { name: 'MechaHam', classIdx: 1, ctrlIdx: 0, furIdx: 1, gearIdx: 1 },
    { name: 'Shadow',   classIdx: 2, ctrlIdx: 2, furIdx: 5, gearIdx: 6 },
    { name: 'Crusher',  classIdx: 3, ctrlIdx: 1, furIdx: 2, gearIdx: 2 },
    { name: 'NPC_9000', classIdx: 8, ctrlIdx: 2, furIdx: 4, gearIdx: 4 },
    { name: 'Vortex',   classIdx: 7, ctrlIdx: 2, furIdx: 6, gearIdx: 3 },
    { name: 'Titan',    classIdx: 6, ctrlIdx: 1, furIdx: 7, gearIdx: 5 },
    { name: 'Capt_Fur', classIdx: 5, ctrlIdx: 2, furIdx: 3, gearIdx: 7 }
  ];

  // 14 Complete, Deep, Full-Viewport Real-Time Arcade Mini-Games (including 4 Giant Scrolling Worlds!)
  const GAMES = [
    {
      id: 'smash', name: 'Battle Ball Smash', tagline: 'Sumo Physics + TNT KOs',
      shortRule: 'Roll inside your Battle Hamster Ball! Charge & Ram (Space) to knock rival Hamsters off the shrinking arena, grab Giant Ball boosts, and blast TNT barrels!',
      controls: 'WASD / Arrows (or Drag) to Roll · Space / Click to Boost-Ram!',
      award: 'Arena Wrecker', music: 'action',
      story: {
        chapter: "EPISODE 7 · CURSE OF SKULL VOLCANO STRAIT",
        backstory: "A legendary Golden Ghost Galleon appeared off Skull Volcano — and the booming cannons woke up the giant Sea-Cat Kraken sleeping beneath the waves!",
        villain: "ADMIRAL KRAKEN-BEARD",
        villainSay: "Arrr! My Sea-Fort powder towers and Kraken tentacles will send yer galleon to the deep!",
        stakes: "Blast Sea-Fort towers, sink the Ghost Galleon & survive the stormy Kraken ambush!",
        chapter: "EPISODE 1 · THE SKY-DECK CHAMPIONSHIP",
        backstory: "Every year, the bravest hamsters on Volcano Island ride the sky-elevator 12,000 feet up to the Floating Sumo Deck to settle who has the strongest Battle Ball!",
        villain: "IRON CRUSHER BOT",
        villainSay: "Ha! My titanium Battle Ball will bounce your whole squad straight into the clouds!",
        stakes: "Stay on the shrinking deck & rack up ring-out KOs before the plasma floor vanishes!",
        location: "SKULL VOLCANO STRAIT · STORMY TREASURE SEAS",
        threat: "GIANT SEA-CAT KRAKEN & GOLDEN GHOST GALLEON",
        structures: "Bobbing Sea-Fort Cannon Towers · Treasure Whirlpools · Powder-Keg Reefs · Broadside Cannons",
        act1: "All hands on deck! Rival pirate crews just spotted the Floating Gold Armada sailing past Skull Volcano under a thunderstorm!",
        act2: "SPLASH!! A Giant Sea-Cat Kraken and the cursed Golden Ghost Galleon rise from the waves while armored Sea-Fort Towers open fire!",
        act3: "ARENA TECH: Blast the Sea-Fort Powder-Keg Towers for massive chain booms (+90), ride Whirlpool treasure tosses, and fire Triple Broadside (E)!",
        act4: "DESTROY SEA-FORTS (+90) · SINK GHOST GALLEON · BLAST KRAKEN TENTACLES!",
        say1: "Load the cheddar cannons — full broadside!", say2: "Aim for the powder keg on that Sea-Fort!", say3: "Kraken dead ahead — fire everything!!"
      }
    },
    {
      id: 'boss', name: 'Robo-Cat Mech Raid', tagline: '3-Phase Boss + Spread Shot',
      shortRule: 'Battle Dr. Whiskers’ 40-ft Robo-Cat Boss! Move (WASD), Aim & Shoot Plasma Seeds (Click / Auto-Fire), grab Spread-Shot crates, Dash (Space) through Twin Lasers & Yarn Missiles!',
      controls: 'WASD / Arrows to Move · Aim & Hold Click to Shoot · Space = Dodge Roll',
      award: 'Boss Slayer', music: 'boss',
      story: {
        chapter: "EPISODE 2 · RAID ON THE GOLDEN SEED VAULT",
        backstory: "Minutes before the island festival, Dr. Whiskers blasted open Sector 7 Hangar in his 40-ft Robo-Cat Mech to vacuum up the entire Golden Seed Vault!",
        villain: "DR. WHISKERS",
        villainSay: "Too slow, furballs! Once my 3-phase Mech charges its twin lasers, these Golden Seeds are MINE!",
        stakes: "Shatter all 3 Mech armor phases before Dr. Whiskers escapes with the island’s seeds!",
        location: "GOLDEN SEED VAULT · SECTOR 7 HANGAR",
        threat: "DR. WHISKERS’ 40-FT ROBO-CAT MECH (3 PHASES)",
        structures: "Blast-Proof Cover Bunkers · 2 Hackable Auto-Turret Towers · Spread-Shot Supply Crates",
        act1: "CODE RED! Dr. Whiskers crashed through the Vault ceiling in his 40-ft Robo-Cat Mech to steal the island’s entire Golden Seed stash!",
        act2: "Twin sweeping lasers and Homing Yarn Missiles lock onto the squad — duck behind the concrete Cover Bunkers before the blast hits!",
        act3: "ARENA TECH: Step onto the glowing green Turret Pads on either flank to power up Friendly Plasma Turrets that automatically barrage the Mech!",
        act4: "POWER UP FLANK TURRETS · USE BUNKER COVER · SHATTER ALL 3 BOSS PHASES (+120)!",
        say1: "Dr. Whiskers broke into the Seed Vault!", say2: "Take cover behind those bunkers!!", say3: "Powering up the flank plasma turrets!"
      }
    },
    {
      id: 'obby', name: 'Volcano Obby Run', tagline: 'Parkour + Stomp Chains + Rings',
      shortRule: 'Race live against rival hamsters across a volcanic parkour course! Chain-stomp slimes & beetles (+35/+55), dash through Golden Rings (+45), hit Spring Pads, Double-Jump (Space) & Air-Dash (E)!',
      controls: 'Space / Tap = Double-Jump · E / Shift = Air-Dash · Stomp Enemies!',
      award: 'Volcano Legend', music: 'action',
      story: {
        chapter: "EPISODE 3 · ESCAPE FROM MOUNT CHEDDAR",
        backstory: "A sudden rumble shook Mount Cheddar — molten lava flooded the valley below, leaving only the ancient high-altitude Sky-Obby bridge to the safe summit!",
        villain: "KING MAGMA SLIME",
        villainSay: "Bloop-ha-ha! Nobody crosses my lava ledges without getting bounced by my wrecking balls!",
        stakes: "Outrun the eruption across moving ledges, ziplines & slimes to claim the Summit Crown!",
        location: "MOUNT CHEDDAR VOLCANO · HIGH-ALTITUDE LAVA TRAIL",
        threat: "ERUPTING MAGMA GEYSERS & SWINGING WRECKING BALLS",
        structures: "Overhead Cyber Ziplines · Swinging Lava Pendulums · Spring Pads · Gold Checkpoint Arches",
        act1: "Mount Cheddar is blowing its top! To escape the rising eruption, the squad must sprint across the floating Volcanic Sky-Obby!",
        act2: "Patrol slimes, lava geysers, and swinging Iron Wrecking Balls guard the narrow stone ledges high above the bubbling magma!",
        act3: "ARENA TECH: Jump up to latch onto glowing cyan Overhead Ziplines, chain-stomp slimes Mario-style (×4!), and sprint through Gold Checkpoint Arches!",
        act4: "RIDE OVERHEAD ZIPLINES · CHAIN-STOMP SLIMES · FLY THROUGH GOLD RINGS (+45)!",
        say1: "The volcano floor is cracking beneath us!", say2: "Jump onto that cyan Zipline cable!!", say3: "Chain-stomp those slimes to the summit!"
      }
    },
    {
      id: 'wheel', name: 'Turbo Wheel Grand Prix', tagline: 'Kart Weapons + Sky Track!',
      shortRule: 'Kart-combat speedway! Grab Mystery Item Boxes (?) for Homing Cheese Shells, Rockets & Lightning Zaps (E), launch off Stunt Ramps onto the Elevated Sky Coin Track, dodge Rolling Boulders & Oil Slicks, and blast rivals!',
      controls: 'W / S or ↑ / ↓ = Switch Lanes · Space = Jump · E / Shift = Fire Weapon / Nitro',
      award: 'Grand Prix Ace', music: 'action',
      story: {
        chapter: "EPISODE 4 · THE NEON GRAND PRIX SHOWDOWN",
        backstory: "The Mega-Wheel Combat Speedway just opened its legendary Elevated Sky Coin Track — and every rival racer loaded up on sneaky Mystery Box weapons!",
        villain: "CAPTAIN NITRO-CLAW",
        villainSay: "Eat my dust and dodge these boulders! The Sky Coin Track trophy already has MY name on it!",
        stakes: "Blast rivals with ? Weapons and launch onto the Sky Track before the Final Lap ends!",
        location: "MEGA-WHEEL COMBAT SPEEDWAY · 3-LANE NEON CIRCUIT",
        threat: "ROLLING BOULDERS, OIL SLICKS & ARMED RIVAL KARTS",
        structures: "Mystery ? Weapon Boxes · Stunt Ramps → Sky Coin Track · Breakable Barricades · Overpass Gates",
        act1: "Engines screaming at the Mega-Wheel Combat Speedway! All racers tear down 3 neon turbo lanes packed with Mystery ? Item Boxes and highway structures!",
        act2: "CHAOS ON THE TRACK! Rolling Boulders, purple Oil Slicks, and wooden Barricade Fences just dropped straight across the highway!",
        act3: "ARENA TECH: Launch off yellow Stunt Ramps onto the Elevated Sky Coin Track, smash barricades with Nitro/Weapons, and charge through Pit-Stop Refill Pads!",
        act4: "FIRE ? WEAPONS (E) · LAUNCH TO SKY TRACK · SMASH BARRICADES & SPIN OUT RIVALS!",
        say1: "Mystery Box grabbed — Homing Cheese Shell!", say2: "Hit the yellow ramp to the Sky Track!!", say3: "Smash right through that barricade!"
      }
    },
    {
      id: 'heist', name: 'Laser Vault Break-In', tagline: 'Stealth + Terminals + Smoke',
      shortRule: 'Infiltrate the 2D Cheese Museum! Hack cyan Security Terminals to shut down lasers & stun Robo-Cats, pop Smoke Bombs (E) to vanish, Roll (Space) past laser beams, and haul the Mega-Cheddar & Vault Diamond!',
      controls: 'WASD / Arrows (or Drag) = Sneak · Space = Roll · E = Smoke Bomb',
      award: 'Vault Phantom', music: 'boss',
      story: {
        chapter: "EPISODE 5 · MIDNIGHT AT THE CHEESE MUSEUM",
        backstory: "The villainous Cat Syndicate locked the island’s priceless Mega-Cheddar and Vault Diamond inside their laser-guarded museum — time for a sneaky midnight rescue!",
        villain: "CHIEF ROBO-GUARD",
        villainSay: "Laser grid at maximum power! No tiny hamster can slip past my sweeping spotlights!",
        stakes: "Hack the security terminal, sneak past Robo-Cats & haul the artifacts to the green Exit Pad!",
        location: "GRAND CHEESE MUSEUM · HIGH-SECURITY LASER VAULT",
        threat: "ROBO-CAT GUARDS & SWEEPING LASER GRIDS",
        structures: "Cyan Security Hack Terminals · Paired Teleport Air-Vents · Glass Relic Cases · Exit Pad",
        act1: "Midnight stealth mission! The priceless Mega-Cheddar and Vault Diamond sit locked behind laser walls inside the Grand Cheese Museum!",
        act2: "SECURITY TRIPPED! Patrol Robo-Cats sweep the marble halls with red spotlights while triple laser beams seal off the treasure wing!",
        act3: "ARENA TECH: Hack the cyan Security Terminal to disable lasers, dive through Paired Teleport Air-Vents (🌀) to skip guards, and smash side Display Cases!",
        act4: "USE TELEPORT VENTS · HACK TERMINALS · POP SMOKE (E) · EXTRACT ARTIFACTS!",
        say1: "Spotlights sweeping the main hall!", say2: "Dive into that Air-Vent to warp across!", say3: "Terminal hacked — grab the Mega-Cheddar!"
      }
    },
    {
      id: 'ufo', name: 'Alien Skatepark Havoc', tagline: 'Multi-Platform Parkour + UFOs',
      shortRule: 'Shred a multi-level alien-invaded skatepark! Leap across 5 Floating Platforms, Moving Hover-Decks, Bounce Springs & High Grind Rails while dodging Laser Drones, Rolling Plasma Mines, Meteors & UFO Beams — smash EMPs!',
      controls: 'A / D or ← / → (or Drag) = Skate · Space = Double-Ollie / 360 Flip',
      award: 'Skate Legend', music: 'action',
      story: {
        chapter: "EPISODE 6 · ALIEN INVASION AT THE SKATEPARK",
        backstory: "Right in the middle of the Neon Skatepark Championship, a fleet of UFOs warped into the sky and dropped rolling plasma mines across the half-pipes!",
        villain: "COMMANDER ZORP-CAT",
        villainSay: "Greetings, skaters! Our tractor beams and laser drones will abduct every trophy in this park!",
        stakes: "Shred the floating decks, fire the Sonic Boombox & smash EMP orbs to chase off the Mothership!",
        location: "NEON SKY-SKATEPARK · ALIEN INVASION ZONE",
        threat: "MOTHERSHIP BEAMS, LASER DRONES & PLASMA MINES",
        structures: "5 Floating Decks · Moving Hover-Deck · Quarter-Pipes · Trick Hoops · Sonic Boombox · Springs",
        act1: "Alien Saucers just descended over the Multi-Tier Neon Skatepark — grab your rocket skateboard and climb above the street!",
        act2: "INVASION WAVE! Rolling Plasma Mines, hovering Laser Drones, and falling Space Meteors rain across the ramps while UFO tractor beams sweep below!",
        act3: "ARENA TECH: Blast up Quarter-Pipe walls, jump through Floating Trick Hoops (+50), bounce off Springs, and grind past the Mega Boombox to blast enemies away!",
        act4: "CHAIN PLATFORM & HOOP COMBOS (×5) · TRIGGER BOOMBOX BLAST · EMP THE UFO!",
        say1: "Launch off the quarter-pipe to the top rail!", say2: "Jump through that glowing Trick Hoop!!", say3: "Hit the Boombox — clear the plasma mines!"
      }
    },
    {
      id: 'pirate', name: 'Pirate Ship Cannon Clash', tagline: 'Naval Battles + Kraken Boss',
      shortRule: 'Captain your Hamster Galleon across stormy waves! Sail left/right (A/D), aim & blast Rival Pirate Ships, Treasure Barrels & Giant Kraken Tentacles (Click/Space), and unleash Triple Broadside (E)!',
      controls: 'A / D or ← / → = Sail Ship · Aim & Click / Space = Fire Cannon · E = Broadside',
      award: 'Kraken Admiral', music: 'boss',
      story: {
        act1: 'All hands on deck! Rival hamster pirate ships just spotted the Floating Gold Armada off Skull Volcano!',
        act2: 'SPLASH! A Giant Sea-Cat Kraken rises from the waves — dodge flying cannonballs and blast its glowing tentacles!',
        act3: 'SINK RIVAL SHIPS (+50) · BLAST KRAKEN TENTACLES (+85) · BROADSIDE (E)!',
        say1: 'Load the cheddar cannons!', say2: 'Watch out — KRAKEN!!'
      }
    },
    {
      id: 'gladiator', name: 'Gladiator Sword Arena', tagline: '360° Blade + Parry + Fury Spin',
      shortRule: 'Step into the Hamster Colosseum! Move (WASD), swing your Energy Blade (Click/Space) to slice Clockwork Rats & Shield Knights, PARRY incoming fireballs back, and unleash Whirlwind Fury (E)!',
      controls: 'WASD / Arrows = Move · Click / Space = Sword Slash & Parry · E = Fury Spin',
      award: 'Arena Champion', music: 'boss',
      story: {
        chapter: "EPISODE 8 · CHAMPIONS OF THE GOLDEN COLOSSEUM",
        backstory: "Trumpets blare across the ancient Golden Colosseum! The Emperor challenged your hamster squad to survive the Clockwork Arena Gauntlet with only Plasma Blades!",
        villain: "EMPEROR MECHA-LION",
        villainSay: "Release the Clockwork Rats and arm the center Spike Trap! Show the crowd what you’ve got!",
        stakes: "Parry incoming bolts, use the marble pillars & rule the Colosseum sand to win glory!",
        location: "GOLDEN HAMSTER COLOSSEUM · CHAMPIONSHIP SAND",
        threat: "CLOCKWORK RATS, SHIELD KNIGHTS & FIREBALL MAGES",
        structures: "4 Marble Colosseum Pillars · Center Retractable Spike Trap · Lightning Blade Forge Runes",
        act1: "60,000 hamsters roar in the Golden Colosseum! The arena gates slam shut and your fighter ignites a glowing Plasma Energy Blade!",
        act2: "Wave after wave of Clockwork Rats and armored Shield Knights charge in — firing scorching red bolts across the arena floor!",
        act3: "ARENA TECH: Use the 4 Marble Pillars to block shots, lure enemies onto the glowing Center Spike Trap (+50 KO), and grab Lightning Blade Runes!",
        act4: "PARRY FIREBALLS (+45) · LURE FOES ONTO SPIKE TRAP · WHIRLWIND FURY (E)!",
        say1: "Energy blade humming — bring on the wave!", say2: "Use the marble pillars for cover!", say3: "Lure them right over the center spikes!!"
      }
    },
    {
      id: 'jetpack', name: 'Jetpack Asteroid Blitz', tagline: 'Zero-G Space Combat + Cruiser',
      shortRule: 'Fire up your Rocket Jetpack in deep space! Fly in 360° (WASD/Drag), blast splitting Crystal Asteroids & Alien Drones (Auto-Fire/Click), Hyper-Dash (Space) through rocks, and wreck the Space Cat Cruiser!',
      controls: 'WASD / Arrows (or Drag) = Jetpack Thrust · Space = Hyper Shield Dash',
      award: 'Star Commander', music: 'action',
      story: {
        chapter: "EPISODE 9 · DEEP SPACE ASTEROID AMBUSH",
        backstory: "While patrolling the Crystal Asteroid Belt in Zero-G jetpacks, long-range radar lit up — the Space-Cat War Cruiser just jumped out of hyperspace!",
        villain: "GENERAL ASTRO-CLAW",
        villainSay: "All plasma batteries lock on! Turn those jetpack hamsters into stardust!",
        stakes: "Hack the orbiting Defense Satellites, shatter crystal meteors & wreck the War Cruiser!",
        location: "CRYSTAL ASTEROID BELT · ZERO-G ORBIT",
        threat: "SPACE-CAT WAR CRUISER & SPLITTING METEORS",
        structures: "2 Hyper Warp-Ring Gates · Hackable Defense Satellite Turrets · Crystal Meteor Clusters",
        act1: "3... 2... 1... LIFTOFF! The Hamster Star-Squad blasts into Zero-G Orbit with twin turbo jetpacks and dual plasma blasters!",
        act2: "WARP SIGNATURE DETECTED! A heavily armored Space-Cat Cruiser drops out of hyperspace flanked by splitting crystal asteroids!",
        act3: "ARENA TECH: Fly through glowing Warp-Ring Gates (+40 speed burst), bump Defense Satellites to hack them friendly, and fire EMP Nova Bombs (E)!",
        act4: "FLY THROUGH WARP RINGS · HACK SATELLITES · EMP NOVA (E) · WRECK THE CRUISER!",
        say1: "Jetpacks burning hot in Zero-G!", say2: "Fly through that Warp Ring for boost!", say3: "Defense Satellite hacked — lighting up the Cruiser!"
      }
    },
    {
      id: 'dungeon', name: 'Lava Dungeon Pinball Boss', tagline: 'Twin Flippers + 3-Ball Multiball',
      shortRule: 'Your armored Battle Hamster IS the pinball! Flip Left (A/←) & Right (D/→) flippers, Boost-Slam (Space) to smash Treasure Bumpers, unlock 3-BALL MULTIBALL, and KO the Dragon-Cat Boss!',
      controls: 'A / ← = Left Flipper · D / → = Right Flipper · Space = Boost Slam / Launch',
      award: 'Pinball Wizard', music: 'boss',
      story: {
        chapter: "EPISODE 10 · DRAGON-CAT’S LAVA PINBALL KEEP",
        backstory: "Deep inside Dragon-Cat Keep, the dungeon floor is a gigantic mechanical Lava Pinball machine — and the only way to break the Dragon’s shield is to become the pinball!",
        villain: "DRAGON-CAT OVERLORD",
        villainSay: "Roar!! My magma shield is unbreakable — unless you dare trigger 5-Ball Super-Multiball!",
        stakes: "Light all 3 Drop Targets, unleash 5-Ball Multiball & KO the Dragon-Cat Boss!",
        location: "DRAGON-CAT KEEP · GIANT LAVA PINBALL HALL",
        threat: "MAGMA-SHIELDED DRAGON-CAT BOSS",
        structures: "Twin Flippers · Side Slingshot Kickers · Treasure Spinner Lanes · 5-Ball Super-Multiball",
        act1: "Deep beneath Dragon-Cat Keep lies a colossal mechanical Lava Pinball Table — and your armored hamster rolls straight into the shooter lane!",
        act2: "The Dragon-Cat Boss guards the top magma vault behind 3 Drop Targets while lava bumpers crackle across the steel playfield!",
        act3: "ARENA TECH: Ricochet off twin Slingshot Kickers, rip through Side Spinner Gates (+25), and smash all Drop Targets to unleash 5-Ball SUPER-MULTIBALL!",
        act4: "FLIP (A/D) · BOOST SLAM (SPACE) · TRIGGER 5-BALL MULTIBALL · KO THE DRAGON!",
        say1: "Launching into the pinball launcher!", say2: "Hit those side spinner gates for mega pts!", say3: "FIVE-BALL MULTIBALL CHAOS UNLOCKED!!"
      }
    },
    {
      id: 'tanks', name: 'Hamster Tank Royale', tagline: 'GIANT 1800px World + Minimap',
      shortRule: 'Command an armored Hamster Battle Tank across a MASSIVE scrolling battlefield! Drive (WASD), rotate turret & fire (Mouse/Space), smash Supply Crates, launch Mega Mortar Shells (E), and hunt Rival Tanks!',
      controls: 'WASD / Arrows = Drive Tank · Aim & Click / Space = Fire Cannon · E = Mega Mortar',
      award: 'Tank Commander', music: 'boss',
      story: {
        chapter: "EPISODE 11 · BATTLE OF IRON CANYON",
        backstory: "Six rival tank divisions rolled into the massive 1800px Iron Canyon just as a giant purple Plasma Storm began closing in from every ridge!",
        villain: "COLONEL IRON-PAW",
        villainSay: "All tank squads move in! Hold the radar bunkers and pin them inside the canyon!",
        stakes: "Capture the flank Bunker Turrets, bounce ricochet shells & dominate the Radar Map!",
        location: "IRON CANYON BATTLEFIELD · 1800PX GIANT WARZONE",
        threat: "SHRINKING PLASMA STORM & 6 RIVAL BATTLE TANKS",
        structures: "Capturable Bunker Turrets · Canyon Lava Bridges · Ricochet Stone Walls · Repair Depots",
        act1: "Engines rumbling across the massive 1800px Iron Canyon! Every fighter deploys inside an armored Turret Tank with live Radar tracking!",
        act2: "STORM CLOSING IN! A purple Plasma Storm shrinks around the canyon while rival tanks lob heavy shells over the stone bunkers!",
        act3: "ARENA TECH: Capture glowing Bunker Turrets so they auto-fire at rivals, bounce Ricochet Shells off walls, and cross the Iron Bridges over lava trenches!",
        act4: "CAPTURE BUNKER TURRETS · BOUNCE RICOCHETS · FIRE MEGA MORTARS (E)!",
        say1: "Radar online — 6 enemy tanks spotted!", say2: "Capture that Bunker Turret on the flank!", say3: "Bank a ricochet shot off the bunker wall!!"
      }
    },
    {
      id: 'zombies', name: 'Zombie Cheese Survival', tagline: 'GIANT Arena + XP Level-Ups',
      shortRule: 'Survive massive swarms of Robo-Zombie Mice & Giant Brute Cats across a huge scrolling graveyard! Auto-fire blasters, scoop XP Gems to LEVEL UP (Orbiting Sawblades + Twin Cannons!), and drop Auto-Turrets (E)!',
      controls: 'WASD / Arrows (or Drag) = Move & Auto-Shoot · Space = Shockwave · E = Auto-Turret',
      award: 'Swarm Survivor', music: 'boss',
      story: {
        chapter: "EPISODE 12 · NIGHT OF THE CHEDDAR ZOMBIES",
        backstory: "A top-secret cheese experiment bubbled over at the Old Factory! Now glowing green Robo-Zombie Mice and Brute Cats are rising across the 1800px graveyard!",
        villain: "DR. MOLDY-WHISKERS",
        villainSay: "Mwahahaha! My radioactive swarm grows stronger every second — let’s see your blasters stop them!",
        stakes: "Scoop XP Gems to level up Sawblades, fire up the Tesla Coils & survive the swarm!",
        location: "OLD CHEDDAR FACTORY GRAVEYARD · 1800PX SWARM ZONE",
        threat: "RADIOACTIVE ROBO-ZOMBIE MICE & GIANT BRUTE CATS",
        structures: "3 Activatable Tesla Coil Towers · Explosive Cheese-Vats · Stone Mausoleums · Supply Crates",
        act1: "BIOHAZARD ALERT! Radioactive cheddar spilled inside the Old Factory — now hundreds of Robo-Zombie Mice are swarming the graveyard!",
        act2: "Giant Brute Cats stomp through the fog! Scoop blue XP Gems to level up mid-match into Orbiting Sawblades and Twin Plasma Cannons!",
        act3: "ARENA TECH: Step near dormant Tesla Coil Towers to zap swarms with chain lightning, shoot Explosive Cheese-Vats (+60), and grab LVL+ Supply Crates!",
        act4: "ACTIVATE TESLA COILS · DETONATE CHEESE-VATS · DEPLOY TURRETS (E) · LEVEL UP!",
        say1: "Radioactive mice coming from every side!", say2: "Power up that Tesla Coil Tower — ZAP!!", say3: "Shoot the Explosive Cheese-Vat now!!"
      }
    },
    {
      id: 'derby', name: 'Monster Truck Derby', tagline: 'GIANT Stadium + Stunt Ramps',
      shortRule: 'Tear up a MASSIVE Monster Truck Stadium! Drift & steer (WASD), hit Nitro Boost (Space) to T-Bone Rival Monster Trucks (+75 KO), launch off Stunt Jump Ramps (+50), and crush Junk Cars!',
      controls: 'WASD / Arrows (or Drag) = Drive & Drift · Space = Nitro Ram Boost',
      award: 'Derby Destroyer', music: 'action',
      story: {
        chapter: "EPISODE 13 · THUNDERBOWL MONSTER SMASH",
        backstory: "60,000 fans packed Thunderbowl Stadium for the wildest Monster Truck Demolition Derby ever — complete with flaming Circus Rings, Crusher Pillars & TNT Barrels!",
        villain: "BARON CRUSH-TRUCK",
        villainSay: "Rev those engines!! I’m gonna flatten every rival truck into pancake metal!",
        stakes: "Nitro T-Bone rival Monster Trucks, leap through Rings of Fire & own the Thunderbowl!",
        location: "THUNDERBOWL DIRT STADIUM · 1800PX MONSTER ARENA",
        threat: "RIVAL MONSTER TRUCKS & EXPLOSIVE TNT BARRELS",
        structures: "Flaming Stunt Ramps + Circus Fire Rings · Giant Spinning Bumper Pillars · Nitro Fuel Depots",
        act1: "START YOUR ENGINES! 60,000 fans shake the massive 1800px Thunderbowl Stadium for Monster Truck Demolition Derby!",
        act2: "Red TNT Fuel Barrels, flaming Stunt Ramps, and massive spinning Bumper Pillars fill the dirt bowl as 5 rival Monster Trucks rev to ram you!",
        act3: "ARENA TECH: Launch off Stunt Ramps through Floating Rings of Fire (+65), smash TNT Barrels (+65 BOOM), and top off boost at Nitro Fuel Depots!",
        act4: "NITRO T-BONE RIVALS (+75) · JUMP RINGS OF FIRE (+65) · SMASH TNT BARRELS!",
        say1: "Monster tires spinning — CRUSHING TIME!!", say2: "Launch right through that Ring of Fire!", say3: "Nitro-slam him into the TNT barrels!!"
      }
    },
    {
      id: 'dogfight', name: 'Sky Jet Dogfight Aces', tagline: 'GIANT 2000px Sky + Missiles',
      shortRule: 'Pilot a supersonic Hamster Fighter Jet through a MASSIVE cloud sky world! Fly (WASD/Mouse), fire Vulcan Cannons, launch Lock-On Homing Missiles (Space), Barrel Roll (E), and destroy the Sky-Cat Blimp!',
      controls: 'WASD / Arrows (or Mouse) = Fly Jet · Space = Homing Missiles · E = Barrel Roll',
      award: 'Top Gun Ace', music: 'action',
      story: {
        chapter: "EPISODE 14 · BATTLE FOR CLOUD CITADEL",
        backstory: "High above the peaks, the Giant Sky-Cat Blimp built floating Island Fortresses with anti-air radar dishes — the Hamster Air-Squad scrambled supersonic jets to intercept!",
        villain: "RED BARON MEOW",
        villainSay: "Bandits at twelve o’clock! My Ace Squadron and Sky-Blimp own these clouds!",
        stakes: "Bomb the Floating Island Radars, fire 3-Missile Salvos & bring down the Sky-Cat Blimp!",
        location: "CLOUD CITADEL SKIES · 2000PX OPEN-AIR ZONE",
        threat: "GIANT SKY-CAT BLIMP & RIVAL ACE SQUADRONS",
        structures: "3 Floating Sky-Island Fortresses · Destructible Radar Dishes · Glowing Ace Sky-Rings",
        act1: "AFTERBURNERS ENGAGED! The Hamster Air-Squad rockets above the clouds into a colossal 2000px sky battlefield!",
        act2: "BANDITS ON RADAR! The Giant Sky-Cat Blimp cruises between Floating Sky-Islands escorted by rival fighter jets!",
        act3: "ARENA TECH: Dive through glowing Ace Sky-Rings (+45 turbo bonus), bomb Enemy Radar Dishes (+75) on the Floating Islands, and fire 3-Missile Salvos (Space)!",
        act4: "BOMB ISLAND RADARS (+75) · FLY ACE RINGS · 3-MISSILE SALVOS (SPACE) · SINK BLIMP!",
        say1: "Fox Two — 3-missile cluster away!!", say2: "Bomb the radar dish on that floating island!", say3: "Barrel roll through the Ace Sky-Ring!!"
      }
    },
    {
      id: 'ninjadojo', name: 'Ninja Rooftop Hook & Slash', tagline: 'Grapple Hook + Katana Dash',
      shortRule: 'Leap across midnight cyber-skyscrapers! Latch onto Lantern Grapple Hooks (Space) to swing over gaps, throw auto-Shurikens, Katana Dash-Slash (E) through Robo-Ninjas & Kunai, and duel the Shogun Mech-Cat!',
      controls: 'Space / Tap = Double-Jump & Grapple Swing · E / Shift = Katana Dash-Slash',
      award: 'Shadow Shogun', music: 'action',
      story: {
        chapter: "EPISODE 15 · SHADOWS OVER NEON TOKYO",
        backstory: "Under a crimson midnight moon, the Shogun Mech-Cat raided the Neon Tokyo Dojo and leapt across the glowing skyscraper rooftops with the sacred Golden Scroll!",
        villain: "SHOGUN MECH-CAT",
        villainSay: "Foolish ninjas! You’ll never catch me across these neon chasms — unleash the Kunai storm!",
        stakes: "Swing from Lantern Hooks, dash through Torii Shrine Gates & duel the Shogun Boss!",
        location: "NEON TOKYO SKYLINE · MIDNIGHT ROOFTOP CHASE",
        threat: "SHOGUN MECH-CAT & CYBER-NINJA CLAN",
        structures: "Lantern Grapple Hooks · Glowing Neon Torii Shrine Gates · Explosive Paper-Lantern Bombs",
        act1: "Midnight in Neon Tokyo! The Shogun Mech-Cat raided the Dojo and fled across the high-rise skyscraper rooftops with the Golden Scroll!",
        act2: "Cyber-Ninjas ambush from the neon towers while the hovering Shogun Mech-Cat rains triple red Kunai blades across the skyline!",
        act3: "ARENA TECH: Latch onto Lantern Grapple Hooks (Space), dash through glowing Neon Torii Shrine Gates (+35 + instant Katana recharge!), and parry Kunai (E)!",
        act4: "GRAPPLE SWING (SPACE) · DASH TORII GATES (+35) · KATANA SLASH & PARRY (E)!",
        say1: "Shogun Mech-Cat spotted on the skyline!", say2: "Dash through that glowing Torii Gate!!", say3: "Grapple swing locked — Katana Dash!"
      }
    },
    {
      id: 'mechbrawl', name: 'Giant Mecha Kaiju Stomp', tagline: 'GIANT 1800px Destructible City',
      shortRule: 'Pilot a 50-ft Hamster Battle-Mech across a MASSIVE destructible neon city! Smash skyscrapers for power cores, Seismic Ground-Pound (Space) rival Kaiju Cats, and fire Shoulder Rocket Salvos (E)!',
      controls: 'WASD / Arrows = Stomp & Smash · Space = Seismic Pound · E = Rocket Salvo',
      award: 'Kaiju Crusher', music: 'boss',
      story: {
        chapter: "EPISODE 16 · KAIJU ATTACK ON CHEESE-CITY",
        backstory: "Emergency sirens echoed through Downtown Cheese-City as four 50-ft Kaiju Robo-Cats landed on Main Street — only the Giant Hamster Battle-Mechs can stop them!",
        villain: "MEGA-KAIJU ALPHA",
        villainSay: "SKREEE-MEOW!! Downtown Cheese-City is our playground now — stomp it flat!!",
        stakes: "Detonate Reactor Cooling Towers for EMP blasts, reload at Helipads & KO every Kaiju!",
        location: "DOWNTOWN CHEESE-CITY · 1800PX DESTRUCTIBLE METRO",
        threat: "4 GIANT KAIJU ROBO-CATS",
        structures: "26 Destructible Skyscrapers · Nuclear Reactor Cooling Towers · Highway Bridges · Repair Helipads",
        act1: "EMERGENCY SIREN!! Four towering Kaiju Robo-Cats just stomped into Downtown Cheese-City — launch the 50-ft Hamster Battle-Mechs!",
        act2: "Plasma fireballs light up the downtown skyline as Kaiju bosses converge on your Mech from every avenue!",
        act3: "ARENA TECH: Smash green Reactor Cooling Towers for a massive EMP Meltdown Blast (+80), recharge rockets at glowing Helipads, and flatten skyscrapers!",
        act4: "SMASH REACTOR TOWERS (+80) · SEISMIC POUND (SPACE) · 6-ROCKET SALVO (E)!",
        say1: "50-ft Battle-Mech reactor at 100%!!", say2: "Smash that green Reactor Tower for EMP!", say3: "TIMBER — skyscraper and Kaiju down!!"
      }
    },
    {
      id: 'lavafloor', name: 'Crumbling Sky-Hexagon Royale', tagline: '3-Layer Hex-a-Gone Survival!',
      shortRule: 'Sprint, Jump (Space) & Air-Dash (E) across a giant 3-Layer Honeycomb Sky Arena! Every hexagon crumbles right after you step on it — cut off live Rival Hamsters to drop them into the void (+65 ELIM) and grab Sky Crowns!',
      controls: 'WASD / Arrows (or Drag) = Run · Space = Jump Gaps · E = Air-Dash',
      award: 'Hexagon King', music: 'action',
      story: {
        chapter: "EPISODE 17 · SKY-HEXAGON SURVIVAL TOWER",
        backstory: "Three shimmering honeycomb glass decks hover miles above the clouds! Once the buzzer sounds, every single hexagon tile cracks and vanishes after one step!",
        villain: "SKY-MASTER VEX",
        villainSay: "Watch your paws! One wrong jump and you’re dropping straight down to Floor 1!",
        stakes: "Use permanent purple Trampoline Hexes, cut off rival lanes & stay aloft till the finish!",
        location: "STRATOSPHERE HEX-TOWER · 3-LAYER SKY ARENA",
        threat: "CRUMBLING GLASS HEXAGONS & CUT-THROAT RIVALS",
        structures: "3 Crumbling Honeycomb Floors · Permanent Purple Trampoline Hexes · Floating Repair Orbs",
        act1: "Three towering glass honeycomb floors float miles above the clouds — and the entire squad just parachuted onto Floor 3!",
        act2: "DON’T STAND STILL! Every hexagon cracks and vanishes 0.7 seconds after a single footstep while 4 rivals race to cut off your path!",
        act3: "ARENA TECH: Aim for permanent purple Sky-Trampoline Hexes that NEVER crumble and super-bounce you across massive gaps, plus Repair Orbs!",
        act4: "USE TRAMPOLINE HEXES · CUT OFF RIVALS (+65) · JUMP (SPACE) & AIR-DASH (E)!",
        say1: "Every tile we touch vanishes behind us!", say2: "Bounce off the purple Trampoline Hex!!", say3: "Cut off their lane — grab the Sky Crown!"
      }
    },
    {
      id: 'bomber', name: 'Mega Bomb Maze Showdown', tagline: 'Chain Blasts + Bomb Kick!',
      shortRule: 'Classic grid-blasting chaos! Drop Timed Cross-Bombs (Space) to blow up destructible crates, collect 🔥 Fire-Range+ & 💣 Extra-Bomb+ upgrades, Kick Bombs across lanes (E), and blast Rival Hamsters & Maze Golems!',
      controls: 'WASD / Arrows = Move Maze · Space = Drop Bomb · E = Kick Bomb Forward',
      award: 'Demolition Ace', music: 'action',
      story: {
        chapter: "EPISODE 18 · THE GOLDEN BLOCK LABYRINTH",
        backstory: "Rival demolition crews are trapped inside the Golden Block Labyrinth, where moving Conveyor Belts, Teleport Pads, and treasure crates hide mega explosive upgrades!",
        villain: "BLAST-KING GOLEM",
        villainSay: "Boom-ha-ha! Drop one bomb on those conveyors and watch the whole maze light up!",
        stakes: "Upgrade 🔥 Fire-Range & 💣 Bombs, kick bombs down corridors & crack the Golden Vaults!",
        location: "GOLDEN BLOCK LABYRINTH · BLAST DUNGEON",
        threat: "RIVAL BOMBER HAMSTERS & PATROL MAZE GOLEMS",
        structures: "Conveyor Belt Speed Lanes · Paired Teleport Pads (🌀) · Armored Treasure Vaults · Crates",
        act1: "Locked inside the Golden Block Labyrinth! Wooden crates hide blazing 🔥 Fire-Range+, 💣 Extra-Bomb+, and 👟 Turbo-Speed upgrades!",
        act2: "Rival hamsters and purple Maze Golems patrol the stone corridors — one bomb spark triggers massive cross-lane chain reactions!",
        act3: "ARENA TECH: Drop bombs on Conveyor Belts to launch them down corridors automatically, warp through Paired Teleport Pads (🌀), and crack Golden Vaults (+90)!",
        act4: "DROP BOMBS ON CONVEYORS · KICK BOMBS (E) · CRACK GOLD VAULTS (+90)!",
        say1: "Fire in the hole — chain blast incoming!", say2: "Drop that bomb right onto the Conveyor Belt!", say3: "Teleporting behind them — KICK BOMB!!"
      }
    },
    {
      id: 'cyberdrift', name: 'Neon Cyber-Circuit Kart Race', tagline: 'GIANT 1800px Looping Track!',
      shortRule: 'Race full laps around a MASSIVE top-down Neon Speedway Circuit! Steer & Drift (WASD), fire Drift Turbo (Space), hit glowing Checkpoint Gates & Shortcut Boost Pads, and zap Rival Karts with EMP Pulse (E)!',
      controls: 'WASD / Arrows (or Drag) = Steer & Drift · Space = Turbo Boost · E = EMP Zap',
      award: 'Circuit Champion', music: 'action',
      story: {
        chapter: "EPISODE 19 · CYBER-CIRCUIT NIGHT FINALS",
        backstory: "Neon lights blaze over the 1800px Cyber-Circuit Grand Prix Stadium! Six elite karts line up for a full-lap battle packed with Stunt Ramps and hairpin bumpers!",
        villain: "TURBO-CYBER X",
        villainSay: "Nobody beats my drift line through the chicane — prepare to get lapped!",
        stakes: "Hit every numbered Checkpoint Gate, launch off Stunt Ramps & EMP-zap rivals on the turns!",
        location: "NEON CYBER-CIRCUIT · 1800PX GRAND PRIX STADIUM",
        threat: "5 RIVAL SPEEDSTER KARTS & HAIRPIN CHICANES",
        structures: "8 Checkpoint Gates · Neon Stunt Jump Ramps · Hairpin Pinball Bumpers · Pit-Stop Turbo Arches",
        act1: "LIGHTS OUT at the 1800px Neon Cyber-Circuit! A full looping stadium speedway packed with sweeping chicanes, bleachers, and rival karts!",
        act2: "Five rival karts jostle bumper-to-bumper through the inner chicane — miss a gate or clip a hairpin wall and you lose the lead!",
        act3: "ARENA TECH: Hit glowing yellow Neon Stunt Ramps (+45 air-boost), roar under Pit-Stop Turbo Arches, and zap rival packs with EMP Pulse (E)!",
        act4: "HIT STUNT RAMPS (+45) · CLEAR GATES (+40) · LAP BONUS (+140) · EMP RIVALS (E)!",
        say1: "Full throttle into Gate 1 — apex locked!", say2: "Hit that yellow Stunt Ramp on the straight!", say3: "EMP Pulse ready — spinning out the pack!!"
      }
    },
    {
      id: 'dragonclimb', name: 'Dragon Tower Vertical Climb', tagline: 'Vertical Castle Parkour!',
      shortRule: 'Scale the towering Dragon-Cat Fortress before the rising lava catches you! Leap across moving drawbridges, crumbling ledges & Spring Mushrooms (Space), grab Winged Boots, dodge Dragon Fireballs & grab the Hoard!',
      controls: 'A / D or ← / → = Run · Space = Double-Jump · E = Dash-Vault',
      award: 'Tower Conqueror', music: 'boss',
      story: {
        chapter: "EPISODE 20 · ASCENT OF DRAGON-CAT SPIRE",
        backstory: "The Dragon-Cat woke up hungry and flooded its castle moat with rising molten lava! Grab the Iron Launch Cannons and Spring Mushrooms to climb to the Sky Hoard!",
        villain: "INFERNO DRAGON-CAT",
        villainSay: "FWOOSH!! Climb as fast as you like — my fireballs and rising magma are right behind you!",
        stakes: "Blast up 3 floors with Iron Cannons, soar with Winged Boots & outclimb the magma!",
        location: "DRAGON-CAT FORTRESS · RISING MAGMA SPIRE",
        threat: "RISING DRAGON MAGMA & HORIZONTAL FIREBALLS",
        structures: "Iron Launch Cannons · Spring Mushrooms · Moving Drawbridges · Crumbling Ledges · Winged Boots",
        act1: "The castle moat just erupted into rising molten magma! Sprint up the towering Dragon-Cat Fortress before the lava catches your tail!",
        act2: "Crumbling stone ledges give way beneath your paws while the Dragon-Cat breathes blazing fireballs straight across the spire!",
        act3: "ARENA TECH: Hop into Iron Launch Cannons mounted on tower ledges to rocket up 3 stories (+55!), bounce off Spring Mushrooms, and grab Winged Boots!",
        act4: "BLAST IRON CANNONS (+55) · BOUNCE SPRINGS · DODGE FIREBALLS · CLIMB HIGH!",
        say1: "Magma rising fast — keep climbing!!", say2: "Jump into that Iron Launch Cannon!!", say3: "Winged Boots grabbed — soaring past the lava!"
      }
    },
    {
      id: 'surf', name: 'Tidal Wave Lava-Surfing', tagline: '360° Wave Flips + Shark Smash',
      shortRule: 'Carve across massive curling volcano-ocean waves! Launch 360° Air-Flips (Space) for ×4 trick combos, fire Turbo-Carve (E) to smash Robo-Sharks (+55), hit Wave Ramps & fly through Tide Rings!',
      controls: 'W / S or ↑ / ↓ = Carve Wave · Space = 360° Air-Flip · E = Turbo Carve',
      award: 'Tidal Legend', music: 'action',
      story: {
        chapter: "EPISODE 21 · VOLCANO COAST TIDAL SURGE",
        backstory: "Giant volcano tremors just launched a 60-foot tidal wave toward Hamster Cove — grab your rocket surfboards and shred the crest!",
        villain: "CAPTAIN ROBO-SHARK",
        villainSay: "Chomp-ha-ha! My mechanical shark squad and sea mines rule these waves!",
        stakes: "Chain 360° wave flips & Turbo-Carve through Robo-Sharks to win the Cove Trophy!",
        location: "VOLCANO COVE · 60-FT TIDAL BREAK",
        threat: "ROBO-SHARKS & FLOATING SEA MINES",
        structures: "Curling 3D Wave Ramps · Golden Tide Rings · Pearls · Turbo Carve Boost",
        act1: "Grab your rocket surfboards! Massive curling ocean waves are rolling past Volcano Cove!",
        act2: "Dorsal fins spotted! Robo-Sharks and floating Sea Mines just surged onto the wave face!",
        act3: "ARENA TECH: Hit yellow Wave Ramps for huge 360° Air-Flips (×4!), fly through Tide Rings & Turbo-Carve (E)!",
        act4: "CHAIN 360° FLIPS (SPACE) · TURBO SMASH SHARKS (E) · GRAB TIDE RINGS (+40)!",
        say1: "Waxed my turbo board!", say2: "Watch those Robo-Shark fins!!", say3: "Hit that wave ramp for a 360 flip!"
      }
    },
    {
      id: 'brawler', name: 'Sky-Castle Smash Brawler', tagline: 'Platform Fighter + Ring-Out KOs!',
      shortRule: 'Smash-Bros-style floating castle platform battle! Double-Jump (Space) across 3 stone sky platforms, Smash-Punch (E/Click) 4 live Rival Hamsters to crank up their % and blast them off-screen (+85 KO!), and grab Golden Hammers!',
      controls: 'A / D or ← / → = Run · Space = Double-Jump · E / Click = Smash Punch',
      award: 'Sky-Castle Champ', music: 'boss',
      story: {
        chapter: "EPISODE 22 · BATTLE ATOP CLOUD CASTLE",
        backstory: "High above the clouds floats the ancient Sky-Castle Platform! Four rival fighters just challenged your squad to a Smash Ring-Out Rumble!",
        villain: "KNIGHT SMASH-CLAW",
        villainSay: "Once your knockback hits 100%, one uppercut sends you flying straight into the sky!",
        stakes: "Crank up rivals’ damage % and launch them off the floating castle for +85 KOs!",
        location: "SKY-CASTLE CITADEL · FLOATING PLATFORMS",
        threat: "4 RIVAL SMASH BRAWLERS",
        structures: "4 Floating 3D Stone Platforms · Spawning Golden Mega Hammer · Cloud Abyss",
        act1: "Welcome to the Sky-Castle floating arena — 4 stone platforms hovering miles above the clouds!",
        act2: "Four rival brawlers jump in swinging! Every punch builds knockback % until someone flies off-screen!",
        act3: "ARENA TECH: Climb the top castle ledge to grab the Golden Mega Hammer (+35 & massive launch power)!",
        act4: "BUILD RIVAL % · GRAB GOLDEN HAMMER · BLAST RIVALS OFF-SCREEN (+85 KO)!",
        say1: "Double-jumping to the top ledge!", say2: "Grab that Golden Hammer first!!", say3: "100% damage — RING-OUT UPPERCUT!"
      }
    },
    {
      id: 'sub', name: 'Deep Sea Submarine Hunt', tagline: 'Torpedoes + Electric Eel Boss!',
      shortRule: 'Pilot a yellow Hamster Battle-Sub into the glowing abyss! Steer (WASD), fire Torpedoes (Space), fire Sonar Pulses (E) to clear Jelly-Mines, scoop Sunken Treasure (+35), and KO the Giant Electric Eel Boss (+130)!',
      controls: 'WASD / Arrows (or Drag) = Pilot Sub · Space = Torpedo · E = Sonar Blast',
      award: 'Abyss Captain', music: 'boss',
      story: {
        chapter: "EPISODE 23 · TREASURE OF THE GLOWING ABYSS",
        backstory: "Sonar picked up a sunken treasure fleet at the bottom of Cheddar Trench — guarded by a 100-ft Giant Electric Eel!",
        villain: "VOLT-EEL LEVIATHAN",
        villainSay: "BZZZZT!! My electric coils and glowing jelly-mines guard every treasure chest down here!",
        stakes: "Fire Torpedoes, clear mines with Sonar Pulse & defeat the Electric Eel Boss!",
        location: "CHEDDAR TRENCH · 5,000 FT DEEP ABYSS",
        threat: "GIANT ELECTRIC EEL BOSS & JELLY-MINES",
        structures: "Glowing Coral Arches · Sunken Treasure Chests · Torpedo Tubes · Sonar Pulse",
        act1: "Dive, dive, dive! Your yellow Hamster Battle-Sub descends into the glowing Cheddar Trench!",
        act2: "VOLTAGE SPIKE! The Giant Electric Eel Boss slithers out from the sunken shipwreck!",
        act3: "ARENA TECH: Fire rapid Torpedoes (Space) and blast Sonar Pulses (E) to vaporize jelly-mines!",
        act4: "FIRE TORPEDOES (SPACE) · SONAR BLAST (E) · KO THE ELECTRIC EEL (+130)!",
        say1: "Periscope down — torpedoes loaded!", say2: "Giant Electric Eel straight ahead!!", say3: "Fire Sonar Pulse to clear those mines!"
      }
    },
    {
      id: 'snowboard', name: 'Avalanche Mountain Snowboard', tagline: 'Slalom Gates + Mega Air Flips!',
      shortRule: 'Carve down Mount Frostbite ahead of a roaring white avalanche! Weave through Slalom Gates (+35), launch off 3D Ice Kickers (Space) for backflips, trigger Nitro Tuck (E) to smash snowballs & pine trees!',
      controls: 'A / D or ← / → (or Drag) = Carve · Space = Air Flip · E = Nitro Tuck',
      award: 'Alpine Shredder', music: 'action',
      story: {
        chapter: "EPISODE 24 · AVALANCHE ON MOUNT FROSTBITE",
        backstory: "Someone shouted too loud at the ski lodge — now a gigantic white Avalanche is thundering straight down Mount Frostbite!",
        villain: "YETI SNOW-KING",
        villainSay: "ROAR!! Try dodging my rolling giant snowballs while carving through those gates!",
        stakes: "Outrun the avalanche, carve every Slalom Gate & nail Ice Kicker backflips!",
        location: "MOUNT FROSTBITE · ALPINE BLACK DIAMOND RUN",
        threat: "ROARING AVALANCHE & GIANT SNOWBALLS",
        structures: "Red/Blue Slalom Gates · 3D Ice Jump Kickers · Alpine Pines · Nitro Tuck",
        act1: "Strap in! A roaring white snow avalanche just broke loose at the top of Mount Frostbite!",
        act2: "Giant snowballs and icy pine trees block the slope while the avalanche closes in behind you!",
        act3: "ARENA TECH: Carve straight through Slalom Gates (+35), hit Ice Kickers (+40) & Nitro Tuck (E)!",
        act4: "CARVE SLALOM GATES (+35) · HIT ICE KICKERS · NITRO TUCK (E)!",
        say1: "Avalanche behind us — shred fast!!", say2: "Hit that blue Ice Kicker for mega air!", say3: "Nitro Tuck straight through the snowballs!"
      }
    },
    {
      id: 'spaceball', name: 'Zero-G Galaxy Rocket Soccer', tagline: 'Rocket League in Outer Space!',
      shortRule: 'Drive a glowing Hover-Kart in Zero-G Space Soccer! Steer (WASD), fire Rocket Boost (Space), unleash Sonic Power-Kick (E) to blast the giant Plasma Ball past 3 live Rival Goalies into the Energy Goal (+100 GOAL!!)!',
      controls: 'WASD / Arrows (or Drag) = Drive Kart · Space = Rocket Boost · E = Sonic Kick',
      award: 'Galaxy Striker', music: 'action',
      story: {
        chapter: "EPISODE 25 · GALAXY ROCKET SOCCER FINALS",
        backstory: "Orbiting Saturn’s rings is the Zero-G Galaxy Stadium — where turbo Hover-Karts clash for the Intergalactic Rocket Soccer Cup!",
        villain: "GOALIE-BOT SQUAD",
        villainSay: "Triple-goalie defense locked! Not a single Plasma Ball gets past our neon net!",
        stakes: "Blast past all 3 Rival Goalies and score mega +100 Plasma Goals before time runs out!",
        location: "ORBITAL SATURN STADIUM · ZERO-G PITCH",
        threat: "3 LIVE RIVAL HOVER-GOALIES",
        structures: "Neon Energy Goal Net · Pinball Pitch Walls · Rocket Boost · Sonic Power-Kick",
        act1: "Welcome to the Zero-G Galaxy Stadium! Turbo Hover-Karts rev up for Rocket Soccer Finals!",
        act2: "Three rival goalies lock down the neon goal — you’ll need full Rocket Boost to break through!",
        act3: "ARENA TECH: Charge the Plasma Ball with Rocket Boost (Space) and blast a Sonic Power-Kick (E)!",
        act4: "ROCKET BOOST (SPACE) · SONIC POWER-KICK (E) · SCORE +100 GALAXY GOALS!",
        say1: "Rocket boosters warmed up!", say2: "Line up the Sonic Power-Kick!!", say3: "Top corner — GOOOOAAAL!!"
      }
    },
    {
      id: 'hoverboard', name: 'Cyber-Hoverboard Canyon Grind', tagline: 'Neon Sky-Rails + Plasma Boost!',
      shortRule: 'Shred glowing plasma sky-rails over Neon Canyon! Double-Jump (Space) between multi-tier rails for ×5 Grind Combos, hit green Launch Pads, grab Energy Cells & Boost Rings, and Plasma-Boost (E) through Laser Drones (+65 KO)!',
      controls: 'Space / W = Double-Jump · S = Fast-Drop · E = Plasma Boost',
      award: 'Cyber Shredder', music: 'action',
      story: {
        chapter: "EPISODE 26 · NEON CANYON RAIL CIRCUIT",
        backstory: "High above Cyber-City, glowing plasma sky-rails weave through neon canyons! Grab your hoverboard and shred the multi-tier rails before the Laser Drones lock you down!",
        villain: "DRONE-LORD VOLT",
        villainSay: "My laser drone patrol owns these sky-rails — one zap and your grind combo is toast!",
        stakes: "Chain ×5 plasma rail grinds, hit green Launch Pads & smash Laser Drones for +65 KOs!",
        location: "NEON CANYON · MULTI-TIER SKY-RAIL HIGHWAY",
        threat: "LASER PATROL DRONES & HIGH-SPEED GAPS",
        structures: "Glowing Multi-Tier Grind Rails · Green Launch Pads · Boost Rings · Plasma Turbo",
        act1: "Strap onto your neon hoverboard! Multi-tier plasma rails stretch straight across Cyber-Canyon!",
        act2: "RED ALERT! Laser Patrol Drones swarm the upper rails to wreck your grind streak!",
        act3: "ARENA TECH: Snap onto colored rails to build ×5 Grind Combos, hit green Launch Pads, and Plasma-Boost (E) right through drones!",
        act4: "GRIND SKY-RAILS (×5) · DOUBLE-JUMP (SPACE) · PLASMA SMASH DRONES (E)!",
        say1: "Hover-jets locked — dropping onto rail one!", say2: "Watch out — Laser Drones dead ahead!", say3: "Plasma Boost engaged — SMASHING THROUGH!!"
      }
    },
    {
      id: 'wrestling', name: 'Thunder-Cage Mega Wrestling', tagline: 'Rope-Spring Slams + Steel Chairs!',
      shortRule: 'Step inside the Thunder-Cage Wrestling Ring against 4 live Rival Hamsters! Move (WASD/Drag), bounce off elastic ropes for Flying Elbow Slams (Space), grab Steel Chairs & Title Belts (+75), and unleash Cage Suplex (E)!',
      controls: 'WASD / Arrows (or Drag) = Move · Space = Rope Elbow Slam · E = Cage Suplex',
      award: 'Cage Champion', music: 'boss',
      story: {
        chapter: "EPISODE 27 · THUNDER-CAGE MAIN EVENT",
        backstory: "The crowd is roaring inside Thunder-Cage Stadium! Four heavyweight rival wrestlers just stormed the ring to claim the Golden Championship Belt!",
        villain: "EL SUPLEXO HAMSTER",
        villainSay: "Nobody survives four-on-one inside my Thunder-Cage — ring the bell!!",
        stakes: "Spring off elastic ropes for Flying Elbow Slams, grab Steel Chairs & score Pin-Fall KOs!",
        location: "THUNDER-CAGE STADIUM · HEAVYWEIGHT RING",
        threat: "4 LIVE RIVAL WRESTLERS & CLOTHESLINE RUSHES",
        structures: "Elastic Spring-Ropes · Spawning Steel Chairs (×3) · Golden Title Belt (+75) · Turnbuckles",
        act1: "DING DING DING!! Welcome to the Thunder-Cage Main Event with a roaring stadium crowd!",
        act2: "Four rival wrestlers charge from every turnbuckle trying to clothesline you across the mat!",
        act3: "ARENA TECH: Slam near the red ring ropes to launch a Rope-Spring Flying Elbow, grab Steel Chairs, and trigger Cage Suplex (E)!",
        act4: "SPRING OFF ROPES (SPACE) · GRAB STEEL CHAIRS & BELTS · CAGE SUPLEX (E)!",
        say1: "The crowd is going wild — let's rumble!", say2: "Bounce off the ropes for a Flying Elbow!", say3: "Grab the Title Belt — CAGE SUPLEX!!"
      }
    },
    {
      id: 'glider', name: 'Volcano Hang-Glider Ring Dash', tagline: 'Thermal Updrafts + Barrel Rolls!',
      shortRule: 'Soar on a turbo hang-glider through an erupting Volcano Canyon! Ride golden Thermal Updrafts for bonus altitude & points, swoop through Golden Sky-Rings (×5 streak), Barrel-Roll (Space) through Meteors & fire Wing Nitro (E)!',
      controls: 'W / S or ↑ / ↓ (or Drag) = Dive / Climb · Space = Barrel-Roll · E = Wing Nitro',
      award: 'Volcano Ace', music: 'action',
      story: {
        chapter: "EPISODE 28 · VOLCANO CANYON SKY RUSH",
        backstory: "Mount Magma just blew its top, blasting super-heated golden thermals across the sky! Launch your turbo hang-glider and thread the Golden Sky-Rings!",
        villain: "MAGMA-BAT SWARM",
        villainSay: "SCREECH!! Falling lava meteors and ash bats fill every inch of this canyon!",
        stakes: "Ride rising golden Thermal Updrafts, chain ×5 Sky-Rings & shatter meteors!",
        location: "MOUNT MAGMA CANYON · ERUPTING THERMAL SKIES",
        threat: "FALLING LAVA METEORS & SWOOPING MAGMA BATS",
        structures: "Rising Golden Thermal Updrafts · Sequential Sky-Rings · Star Crystals · Wing Nitro",
        act1: "Leap off the volcano rim! Giant golden thermal columns lift your turbo hang-glider sky-high!",
        act2: "INCOMING!! Flaming lava meteors rain down while Magma Bats swoop across the canyon!",
        act3: "ARENA TECH: Ride golden Thermal Updrafts for lift & points, Barrel-Roll (Space) to shatter hazards, and blast Solar Wing Nitro (E)!",
        act4: "RIDE THERMALS · CHAIN SKY-RINGS (×5) · BARREL-ROLL (SPACE) · NITRO (E)!",
        say1: "Caught a huge golden thermal updraft!", say2: "Lava meteors incoming — do a Barrel-Roll!!", say3: "Solar Wing Nitro lit — through the rings!"
      }
    },
    {
      id: 'paintball', name: 'Neon Paintball Turf War', tagline: 'Turf Grid + Paint Turrets + Bombs!',
      shortRule: 'Claim the neon grid in a fast Splatoon-style Paintball Turf War! Run & paint tiles (WASD/Drag), fire Triple-Splash Blasts (Space) to splat 3 live Rival Painters, capture Center Paint Turrets, and drop Mega Paint-Bombs (E)!',
      controls: 'WASD / Arrows (or Drag) = Move · Space = Triple-Blast · E = Mega Paint-Bomb',
      award: 'Turf Picasso', music: 'action',
      story: {
        chapter: "EPISODE 29 · NEON SPLASH TURF CHAMPIONSHIP",
        backstory: "The 84-tile Neon Paintball Arena is spotless — until four paint-blasting hamster crews drop in to cover every inch in glowing neon color!",
        villain: "CRIMSON SPLAT SQUAD",
        villainSay: "We're painting the whole stadium red — try keeping up with our triple-splashers!",
        stakes: "Paint the highest Turf %, capture both Center Paint Turrets & splat rivals for +55!",
        location: "NEON SPLASH ARENA · 12×7 GLOWING TURF GRID",
        threat: "3 LIVE RIVAL PAINTERS STEALING YOUR TURF",
        structures: "84 Paintable Neon Tiles · 2 Capturable Auto-Spray Paint Turrets · Mega Paint-Bombs",
        act1: "Load your neon paint blasters! Eighty-four glowing arena tiles are waiting to be claimed!",
        act2: "Three Crimson Rival Painters sprint across the grid spraying enemy paint everywhere!",
        act3: "ARENA TECH: Step onto the two Center Paint Turrets to flip them to your color (+45!) and detonate Mega Paint-Bombs (E)!",
        act4: "CAPTURE TURRETS (+45) · TRIPLE-BLAST (SPACE) · MEGA PAINT-BOMB (E)!",
        say1: "Blasters charged — paint the whole floor!", say2: "Grab both Center Paint Turrets fast!!", say3: "Dropping a Mega Paint-Bomb right now!!"
      }
    },
    {
      id: 'treasuresub', name: 'Sunken Kraken Gold Heist', tagline: 'Harpoon Claw + Kraken Tentacles!',
      shortRule: 'Pilot your diving bell over a sunken treasure reef! Move (A/D), launch your extendable Harpoon Claw (Space/Click) to reel in Royal Crowns (+85), Gold Chests & Pearls for ×5 streaks, and fire Sonic Stun (E) at Kraken Tentacles!',
      controls: 'A / D or ← / → = Pilot Sub · Space / Click = Launch Harpoon · E = Sonic Stun',
      award: 'Kraken Raider', music: 'boss',
      story: {
        chapter: "EPISODE 30 · THE SUNKEN KRAKEN VAULT",
        backstory: "Beneath Pirate Reef lies the legendary Sunken Kraken Vault overflowing with Royal Crowns and Gold Chests — guarded by sweeping Kraken Tentacles!",
        villain: "KING KRAKEN",
        villainSay: "BLUB-ROAR!! My sweeping tentacles and electric jellies guard every single crown down here!",
        stakes: "Reel in Royal Crowns (+85) & Gold Chests for ×5 streaks and Sonic-Stun the Kraken!",
        location: "PIRATE REEF ABYSS · SUNKEN KRAKEN VAULT",
        threat: "SWEEPING KRAKEN TENTACLES & ELECTRIC JELLIES",
        structures: "Extendable Harpoon Grapple Claw · Royal Crowns (+85) · Gold Chests · Sonic Repulsor",
        act1: "Lower the yellow diving bell! Royal Crowns, Giant Pearls, and Gold Chests glitter on the seabed!",
        act2: "TENTACLE ALERT! Giant purple Kraken Tentacles and Electric Jellies sweep across the treasure floor!",
        act3: "ARENA TECH: Line up the laser sight to reel back-to-back ×5 treasure hauls, and fire Sonic Stun (E) to freeze the Kraken!",
        act4: "HARPOON CROWNS (+85) · CHAIN ×5 HAULS · SONIC STUN KRAKEN (E)!",
        say1: "Harpoon winch calibrated — spotting a Royal Crown!", say2: "Watch those sweeping Kraken tentacles!!", say3: "Firing Sonic Stun — reel in the gold!!"
      }
    },
    {
      id: 'laserfloor', name: 'Laser-Grid Bumper Arena', tagline: '2–8P LIVE · Rotating Lasers + Bumpers!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Dodge sweeping laser beams, bounce off pinball Power Bumpers, Dash-Ram rivals into lasers (+45 KO), collect Plasma Gems (+25), and trigger Laser Flip Shockwave (Special)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Laser Tactician', music: 'action',
      story: {
        chapter: "EPISODE 31 · LIVE 2–8P LASER-GRID SHOWDOWN",
        backstory: "The Cyber-Arena doors just sealed shut with all 2–8 squad members trapped inside at once! Twin rotating plasma laser beams spin from the central turret!",
        villain: "OMEGA LASER TURRET",
        villainSay: "ALL PLAYERS LOCKED IN! Dodge my triple-beam overdrive or get blasted off the scoreboard!",
        stakes: "ALL 2–8 PLAYERS COMPETE LIVE! Ram rivals into lasers (+45) & grab Plasma Gems (+25)!",
        location: "CYBER-GRID CORE · 2–8P SIMULTANEOUS ARENA",
        threat: "SWEEPING TRIPLE LASER BEAMS & RIVAL RAMMERS",
        structures: "Central Rotating Laser Core · 4 Pinball Power Bumpers · Spawning Plasma Gems · Laser-Flip EMP",
        act1: "All 2–8 fighters drop into the Cyber-Grid Core AT THE EXACT SAME TIME — no waiting for turns!",
        act2: "The Omega Laser Turret revs up! Sweeping red plasma beams slice across the entire floor!",
        act3: "ARENA TECH: Ricochet off 4 blue Power Bumpers, Dash-Ram rivals into beams, and fire Special to REVERSE the laser spin!",
        act4: "ALL 2–8P LIVE · RAM RIVALS INTO LASERS (+45) · FLIP LASERS · GRAB GEMS!",
        say1: "Everybody is in at once — pure chaos!", say2: "Whoa — someone just reversed the laser spin!!", say3: "Bumper-ricochet Dash-Ram incoming!!"
      }
    },
    {
      id: 'hotpotato', name: 'Mega Bomb Tag Royale', tagline: '2–8P LIVE · Pass the Ticking Bomb!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Outrun the Bomb Holder through Teleporter Pads & Speed Belts — or tag a rival to pass the ticking Mega-Bomb (+24) before it explodes (+48 to survivors)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Bomb Dodger', music: 'action',
      story: {
        chapter: "EPISODE 32 · LIVE 2–8P MEGA BOMB TAG",
        backstory: "Someone lit a giant cartoon Mega-Bomb inside the Cyber-Warehouse — and now all 2–8 hamsters are playing the most explosive game of tag ever!",
        villain: "CAPTAIN BOOM-FUSE",
        villainSay: "TICK... TOCK... Whoever is holding my Mega-Bomb when it hits ZERO goes SKY-HIGH!",
        stakes: "Tag rivals to dump the bomb (+24), warp through Teleporters & survive every blast (+48)!",
        location: "CYBER-WAREHOUSE · 2–8P BOMB TAG ZONE",
        threat: "5-SECOND TICKING MEGA-BOMB & SPEEDY CHASERS",
        structures: "Paired Warp Teleporter Pads (🌀) · Center Speed Strip · Gold Coins · Random Warp Special",
        act1: "A sizzling Mega-Bomb just landed in the arena — and ALL 2–8 players scatter at once!",
        act2: "The bomb holder gets a 14% turbo speed boost — watch your back or you'll get tagged!",
        act3: "ARENA TECH: Dive into glowing cyan Teleporter Pads (🌀) to escape across the map, or trigger Special for an Emergency Warp!",
        act4: "DON'T HOLD THE BOMB · TAG RIVALS (+24) · SURVIVE BLASTS (+48)!",
        say1: "Get that ticking bomb away from me!!", say2: "Diving straight into the Warp Teleporter!", say3: "TAG — YOU'RE IT! RUN!!"
      }
    },
    {
      id: 'kinghill', name: 'Crown-Hill Volcano King', tagline: '2–8P LIVE · Shifting Golden Hill!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Race to stand inside the shifting Golden Volcano Crown Hill (+34 pts/sec), Body-Slam rivals off the hill (Action), and unleash Volcano Quake Push (Special)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Volcano Monarch', music: 'boss',
      story: {
        chapter: "EPISODE 33 · LIVE 2–8P CROWN-HILL RUMBLE",
        backstory: "Deep inside Volcano Caldera, four ancient stone mesas glow with Golden Crown Energy — only the hamsters standing inside the active hill claim the royal score!",
        villain: "MAGMA KING CRUSHER",
        villainSay: "Every 7 seconds the Golden Hill shifts — push all 7 rivals off or lose the crown!",
        stakes: "Hold the shifting Golden Crown Hill (+34/sec) & blast rivals away with Quake Push!",
        location: "VOLCANO CALDERA · 4-MESA CROWN ARENA",
        threat: "UP TO 7 RIVAL HAMSTERS BODY-SLAMMING FOR THE HILL",
        structures: "4 Shifting Golden Crown Mesas · Body-Slam Dash · Volcano Quake Shockwave",
        act1: "Four glowing stone mesas rise above the volcano! All 2–8 players charge for the Golden Crown!",
        act2: "Body-slams fly from every side — hold your ground inside the golden ring to stack points fast!",
        act3: "ARENA TECH: Watch the Hill-Shift timer and unleash Volcano Quake Push (Special) to send an entire crowd flying!",
        act4: "STAND IN THE GOLDEN HILL (+34/s) · BODY-SLAM RIVALS · QUAKE PUSH!",
        say1: "That Golden Crown Mesa is MINE!", say2: "The hill just shifted — sprint north!!", say3: "Volcano Quake Push — CLEAR THE HILL!!"
      }
    },
    {
      id: 'meteors', name: 'Meteor Shower Survival Dome', tagline: '2–8P LIVE · Falling Meteors + Star Pods!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Survive an intensifying meteor storm inside an Orbital Glass Dome! Dodge red impact rings with Dodge-Dash (Action), shove rivals with Shock-Shove (Special), and snag Star Pods (+38)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Meteor Survivor', music: 'boss',
      story: {
        chapter: "EPISODE 34 · LIVE 2–8P ORBITAL METEOR DOME",
        backstory: "Asteroid Belt Alpha just collided with the Orbital Hamster Space Dome! Flaming meteors and golden Star-Pods are raining down on all 2–8 players at once!",
        villain: "ASTRO-COMET SWARM",
        villainSay: "INCOMING IMPACT! Red target rings lock on faster every second — nowhere to hide!",
        stakes: "Dodge fiery impacts, shove rivals into craters & grab Golden Star-Pods (+38)!",
        location: "ORBITAL SPACE DOME · ASTEROID IMPACT ZONE",
        threat: "ACCELERATING METEOR IMPACTS & SHOCKWAVE SHOVES",
        structures: "Expanding Impact Target Rings · Dropping Golden Star-Pods · Invincible Dodge-Dash",
        act1: "WARNING! The Orbital Space Dome roof just cracked open above all 2–8 players!",
        act2: "Giant flaming meteors lock onto the floor with glowing red impact targets!",
        act3: "ARENA TECH: Time your invincible Dodge-Dash (Action) out of blast rings and Shock-Shove (Special) rivals off Star-Pods!",
        act4: "DODGE METEORS · GRAB STAR-PODS (+38) · SHOCK-SHOVE RIVALS!",
        say1: "Look up — giant flaming meteors!!", say2: "Grab that Golden Star-Pod before P2!", say3: "Dodge-Dash out of the red ring!!"
      }
    },
    {
      id: 'goldrush', name: 'Diamond Minecart Gold Rush', tagline: '2–8P LIVE · Runaway Minecarts + TNT!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Sprint across 3 roaring iron minecart tracks to collect Diamonds (+48), Rubies (+30) & Gold (+20), dodge runaway Minecarts, and blast TNT (Special) to steal gems from rivals!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Diamond Baron', music: 'action',
      story: {
        chapter: "EPISODE 35 · LIVE 2–8P CRYSTAL CAVERN RUSH",
        backstory: "Deep beneath Cheddar Mountain lies the glittering Diamond Cavern — three runaway iron minecart tracks thunder right through the richest treasure seam on Earth!",
        villain: "RUNAWAY MINECART EXPRESS",
        villainSay: "CHOO-CHOO!! No brakes on Track 1, 2, or 3 — watch out while you dig for diamonds!",
        stakes: "Mine Diamonds (+48) across 3 live tracks & detonate TNT (Special) to steal rival loot!",
        location: "CHEDDAR CRYSTAL CAVERN · 3-TRACK MINE",
        threat: "HIGH-SPEED RUNAWAY MINECARTS & TNT THIEVES",
        structures: "3 Iron Minecart Tracks · Spawning Diamonds/Rubies/Gold · Pick-Dash · Loot-Stealing TNT",
        act1: "Diamonds, rubies, and gold nuggets sparkle across the underground Crystal Cavern!",
        act2: "THREE runaway iron minecarts blast across the tracks at full speed!",
        act3: "ARENA TECH: Pick-Dash (Action) between minecarts for +48 Diamonds and trigger TNT Blast (Special) to swipe rival points!",
        act4: "GRAB DIAMONDS (+48) · DODGE MINECARTS · TNT STEAL (SPECIAL)!",
        say1: "Diamonds everywhere — I'm rich!!", say2: "Watch out — runaway minecart on Track 2!", say3: "TNT Blast — grabbing their gems!!"
      }
    },
    {
      id: 'dodgeball', name: 'Super-Charged Dodgeball Stadium', tagline: '2–8P LIVE · 5 Ricochet Dodgeballs!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Scoop up any of 5 ricocheting Dodgeballs (including the +75 Golden Super-Ball!), hurl auto-aimed Curve Throws (Action) to KO rivals (+52), and Deflect incoming shots (Special)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Dodgeball Ace', music: 'action',
      story: {
        chapter: "EPISODE 36 · LIVE 2–8P MEGA DODGEBALL FINALS",
        backstory: "Five turbo-charged dodgeballs line the center court of Hamster Gym Stadium — including one blazing Golden Super-Ball worth +75 points per hit!",
        villain: "THE GOLDEN SUPER-BALL",
        villainSay: "WHAM!! Ricochet off the walls at 660 mph — dodge, duck, dip, or deflect!",
        stakes: "Hurl ricochet throws (+52 / +75 KO) & land Perfect Deflects (+35) across all 2–8 players!",
        location: "HAMSTER GYM STADIUM · RICOCHET COURT",
        threat: "5 LIVE RICOCHETING DODGEBALLS & 7 RIVAL THROWERS",
        structures: "Ricochet Gym Walls · 4 Turbo Dodgeballs · 1 Golden Super-Ball (+75) · Deflect Shield",
        act1: "WHISTLE BLOWS! Five glowing dodgeballs wait on center court as all 2–8 players sprint in!",
        act2: "Balls bounce off every gym wall — one wrong turn and you're smacked across the court!",
        act3: "ARENA TECH: Grab the center Golden Super-Ball (+75 KO!) and time Special to DEFLECT incoming shots right back (+35)!",
        act4: "SCOOP BALLS · HURL RICOCHETS (+52/+75) · PERFECT DEFLECT (+35)!",
        say1: "Going straight for the Golden Super-Ball!", say2: "Watch the wall ricochet!!", say3: "PERFECT DEFLECT — RIGHT BACK AT YA!!"
      }
    },
    {
      id: 'iceknock', name: 'Slippery Iceberg Knockout', tagline: '2–8P LIVE · Shrinking Slippery Ice!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Drift across a shrinking slippery Arctic Iceberg! Charge Slide-Tackles (Action) and Blizzard Push (Special) to splash rivals into the freezing sea (+62 KO!) and snatch Golden Fish (+32)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Arctic Crusher', music: 'boss',
      story: {
        chapter: "EPISODE 37 · LIVE 2–8P ARCTIC ICEBERG KNOCKOUT",
        backstory: "A giant slippery glacier just broke off into the Arctic Sea — and it's shrinking every second while all 2–8 hamsters slide-tackle for survival!",
        villain: "SHRINKING GLACIER CRACK",
        villainSay: "CRACK!! The ice melts smaller every second — slide off the edge and you're going swimming!",
        stakes: "Slide-tackle rivals into the icy sea (+62 Ring-Out!) & grab Golden Fish (+32)!",
        location: "ARCTIC SEA · SHRINKING FLOATING ICEBERG",
        threat: "SLIPPERY ICE DRIFT & SHRINKING GLACIER EDGE",
        structures: "Low-Friction Ice Physics · Shrinking Ring Edge · Golden Fish · Blizzard Push Wave",
        act1: "All 2–8 players land on a glistening Arctic Iceberg floating in freezing blue seas!",
        act2: "Careful — zero-traction ice makes every turn a wild drift while the iceberg shrinks!",
        act3: "ARENA TECH: Chain Slide-Tackles (Action) with Blizzard Push (Special) to launch rivals straight into the splash zone (+62)!",
        act4: "STAY ON THE ICE · SLIDE-TACKLE RIVALS (+62 KO) · GRAB FISH (+32)!",
        say1: "Whoa — this ice is SO slippery!!", say2: "The iceberg is shrinking fast!", say3: "Blizzard Push — SPLASH RING-OUT!!"
      }
    },
    {
      id: 'ghosttag', name: 'Haunted Mansion Lantern Hunt', tagline: '2–8P LIVE · Ghost-Busting Lanterns!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Hunt glowing Ectoplasm Orbs (+28) in a Moonlit Haunted Mansion! Grab the Super Lantern (+55) to bust roaming Ghosts (+50) with Flash-Zap (Action) and Scare-Pulse rivals (Special)!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Ghost Buster', music: 'boss',
      story: {
        chapter: "EPISODE 38 · LIVE 2–8P HAUNTED LANTERN HUNT",
        backstory: "Midnight strikes at Spooky Hamster Manor! Neon ghosts and glowing ectoplasm orbs drift through the candlelit hall as all 2–8 players rush for the Golden Super Lantern!",
        villain: "KING PHANTOM BOO",
        villainSay: "BOOOOO!! Four neon ghosts prowl the manor — grab a Lantern or get spooked!",
        stakes: "Grab the Golden Super Lantern (+55), bust Ghosts (+50) & scoop Ectoplasm Orbs (+28)!",
        location: "SPOOKY HAMSTER MANOR · MOONLIT HALL",
        threat: "4 ROAMING NEON GHOSTS & RIVAL SCARE PULSES",
        structures: "Glowing Ectoplasm Orbs · Golden Super Lantern · Flash-Zap Beam · Scare-Pulse Wave",
        act1: "Welcome to Spooky Hamster Manor! Glowing orbs and flickering lanterns light the dark hall!",
        act2: "Four neon ghosts swoop out from the shadows hunting every player in the room!",
        act3: "ARENA TECH: Snatch the Golden Super Lantern (🏮) and fire Flash-Zap (Action) to bust ghosts for +50 points each!",
        act4: "GRAB SUPER LANTERN (+55) · BUST GHOSTS (+50) · SCOOP ORBS (+28)!",
        say1: "Spooky noises — grab that glowing Lantern!", say2: "Four neon ghosts right behind us!!", say3: "FLASH-ZAP — GHOST BUSTED!!"
      }
    },
    {
      id: 'sumotrain', name: 'Bullet-Train Rooftop Brawl', tagline: '2–8P LIVE · 300mph Train Rooftops!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Brawl atop 3 speeding 300mph Bullet Train Cars! Grab Turbo Briefcases (+38), Air-Vault (Special) over sweeping Tunnel Warning Signals, and Uppercut-Smash rivals (Action) for +36!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Express Brawler', music: 'action',
      story: {
        chapter: "EPISODE 39 · LIVE 2–8P BULLET-TRAIN SHOWDOWN",
        backstory: "Hurtling at 300 mph through Neon Mountain Pass, the Mega Bullet Train carries 4 golden Turbo Briefcases — and all 2–8 hamsters just jumped onto the roof!",
        villain: "EXPRESS SIGNAL GATE",
        villainSay: "300 MPH EXPRESS! Overhead warning signals sweep the roof — vault high or get flattened!",
        stakes: "Grab Turbo Briefcases (+38), Uppercut rivals (+36) & Air-Vault over tunnel signals!",
        location: "NEON MOUNTAIN PASS · 300MPH BULLET TRAIN",
        threat: "SWEEPING OVERHEAD TUNNEL SIGNALS & 7 RIVAL BRAWLERS",
        structures: "3 Speeding Bullet Train Cars · Turbo Briefcases · Overhead Signal Gates · Air-Vault",
        act1: "WHOOSH!! All 2–8 players drop straight onto the roof of the 300 mph Mega Bullet Train!",
        act2: "RED WARNING! Steel overhead tunnel signals rocket down the train lanes!",
        act3: "ARENA TECH: Hit Air-Vault (Special) to leap clean over incoming signals and chain Uppercuts (Action) for +36 smash hits!",
        act4: "VAULT SIGNALS (SPECIAL) · UPPERCUT RIVALS (+36) · GRAB CASES (+38)!",
        say1: "Hold onto your whiskers — 300 miles an hour!", say2: "Tunnel signal coming fast — AIR VAULT!!", say3: "Uppercut right across Car 2!!"
      }
    },
    {
      id: 'stargrab', name: 'Galactic Gravity Star-Grab', tagline: '2–8P LIVE · Black-Hole Vortex Arena!', simultaneous: true,
      shortRule: 'ALL 2–8 PLAYERS AT ONCE! Jet-Boost around a Zero-G orbital arena with a swirling Center Black-Hole! Grab Supernova Stars (+52) & Comet Gems (+26), and fire Tractor-Pulse (Special) to pull stars in & blast rivals!',
      controls: 'P1: WASD+Spc/E · P2: Arrows+Enter/RShift · P3: IJKL+U/O · P4: TFGH+R/Y · P5-8: Touch/5-8',
      award: 'Supernova Captain', music: 'action',
      story: {
        chapter: "EPISODE 40 · LIVE 2–8P GALACTIC GRAVITY FINALE",
        backstory: "At the edge of the Milky Way spins the swirling Purple Black-Hole Arena! Supernova Stars drift in zero gravity as all 2–8 players fire jetpacks at once!",
        villain: "PURPLE GRAVITY VORTEX",
        villainSay: "GRAVITY PULL ENGAGED! Orbit too close to my center black hole and get warped across space!",
        stakes: "Vacuum Supernova Stars (+52) with Tractor-Pulse & out-boost all rivals in Zero-G!",
        location: "ORBITAL VORTEX · ZERO-G STAR ARENA",
        threat: "SWIRLING CENTER BLACK HOLE & ZERO-G DRIFT",
        structures: "Center Black-Hole Gravity Well · Supernova Stars (+52) · Jet-Boost · Tractor-Pulse",
        act1: "ZERO GRAVITY! All 2–8 space-hamsters ignite their jetpacks around the Purple Vortex!",
        act2: "The center Black Hole pulls everything inward — use Jet-Boost to slingshot around it!",
        act3: "ARENA TECH: Trigger Tractor-Pulse (Special) to suck nearby Supernova Stars straight to you while blasting rivals away!",
        act4: "GRAB SUPERNOVAS (+52) · TRACTOR-PULSE (SPECIAL) · AVOID THE BLACK HOLE!",
        say1: "Zero-G jetpacks online — eyes on the Supernovas!", say2: "Pulling out of the Black Hole gravity well!!", say3: "Tractor-Pulse — ALL THOSE STARS ARE MINE!!"
      }
    }
  ];

  const GAME_BY_ID = Object.fromEntries(GAMES.map(g => [g.id, g]));

  const TROPHIES = [
    { id: 'first_match',   icon: '🎮', name: 'Arcade Rookie',   desc: 'Complete your first mini-game run!' },
    { id: 'high_roller',   icon: '🏆', name: 'Score Crusher',   desc: 'Score 350+ points in a single mini-game!' },
    { id: 'mega_legend',   icon: '🔥', name: '500-Point Legend',desc: 'Break 500+ points in any mini-game!' },
    { id: 'first_crown',   icon: '👑', name: 'Island Royalty',  desc: 'Claim a Golden Crown on Hamster Island!' },
    { id: 'shopaholic',    icon: '🛒', name: 'Black Market Pro',desc: 'Buy a tactical item from the Black Market!' },
    { id: 'squad_five',    icon: '🐹', name: 'Big Squad Chaos', desc: 'Launch a 5+ Player match!' },
    { id: 'squad_eight',   icon: '🏟️', name: '8-Player Mayhem', desc: 'Launch a massive full 8-Player match!' },
    { id: 'boss_buster',   icon: '🤖', name: 'Mech Wrecker',    desc: 'Score 200+ in Robo-Cat Mech Raid!' },
    { id: 'kraken_tamer',  icon: '🏴‍☠️', name: 'Pirate Captain',  desc: 'Score 200+ in Pirate Ship Cannon Clash!' },
    { id: 'blade_master',  icon: '⚔️', name: 'Colosseum Hero',  desc: 'Score 200+ in Gladiator Sword Arena!' },
    { id: 'pinball_wiz',   icon: '🐉', name: 'Pinball Wizard',  desc: 'Score 250+ in Lava Dungeon Pinball Boss!' },
    { id: 'tank_ace',      icon: '🪖', name: 'Tank Commander',  desc: 'Score 250+ in Hamster Tank Royale!' },
    { id: 'zombie_slayer', icon: '🧟', name: 'Swarm Survivor',  desc: 'Score 250+ in Zombie Cheese Survival!' },
    { id: 'sky_ace',       icon: '✈️', name: 'Top Gun Ace',     desc: 'Score 250+ in Sky Jet Dogfight Aces!' },
    { id: 'shogun_slayer', icon: '🥷', name: 'Shadow Shogun',   desc: 'Score 250+ in Ninja Rooftop Hook & Slash!' },
    { id: 'kaiju_king',    icon: '🦾', name: 'Kaiju Crusher',   desc: 'Score 250+ in Giant Mecha Kaiju Stomp!' },
    { id: 'hex_survivor',  icon: '⬡',  name: 'Hexagon King',    desc: 'Score 250+ in Crumbling Sky-Hexagon Royale!' },
    { id: 'bomb_master',   icon: '💣', name: 'Demolition Ace',  desc: 'Score 250+ in Mega Bomb Maze Showdown!' },
    { id: 'drift_champ',   icon: '🏎️', name: 'Circuit Legend',  desc: 'Score 250+ in Neon Cyber-Circuit Kart Race!' },
    { id: 'tower_hero',    icon: '🏰', name: 'Tower Conqueror', desc: 'Score 250+ in Dragon Tower Vertical Climb!' },
    { id: 'surf_king',     icon: '🏄', name: 'Tidal Legend',    desc: 'Score 250+ in Tidal Wave Lava-Surfing!' },
    { id: 'brawl_champ',   icon: '🥊', name: 'Sky-Castle Champ',desc: 'Score 250+ in Sky-Castle Smash Brawler!' },
    { id: 'sub_captain',   icon: '🚤', name: 'Abyss Captain',   desc: 'Score 250+ in Deep Sea Submarine Hunt!' },
    { id: 'snow_ace',      icon: '🏂', name: 'Alpine Shredder', desc: 'Score 250+ in Avalanche Mountain Snowboard!' },
    { id: 'soccer_star',   icon: '⚽', name: 'Galaxy Striker',  desc: 'Score 250+ in Zero-G Galaxy Rocket Soccer!' },
    { id: 'hover_pro',     icon: '🛹', name: 'Cyber Shredder',  desc: 'Score 250+ in Cyber-Hoverboard Canyon Grind!' },
    { id: 'cage_champ',    icon: '🥊', name: 'Cage Champion',   desc: 'Score 250+ in Thunder-Cage Mega Wrestling!' },
    { id: 'glider_ace',    icon: '🪂', name: 'Volcano Ace',     desc: 'Score 250+ in Volcano Hang-Glider Ring Dash!' },
    { id: 'paint_boss',    icon: '🎨', name: 'Turf Picasso',    desc: 'Score 250+ in Neon Paintball Turf War!' },
    { id: 'kraken_raider', icon: '🐙', name: 'Kraken Raider',   desc: 'Score 250+ in Sunken Kraken Gold Heist!' },
    { id: 'laser_ace',     icon: '⚡', name: 'Laser Tactician', desc: 'Score 220+ in Laser-Grid Bumper Arena (2–8P)!' },
    { id: 'bomb_dodger',   icon: '💣', name: 'Bomb Dodger',     desc: 'Score 220+ in Mega Bomb Tag Royale (2–8P)!' },
    { id: 'volcano_king',  icon: '👑', name: 'Volcano Monarch', desc: 'Score 220+ in Crown-Hill Volcano King (2–8P)!' },
    { id: 'meteor_hero',   icon: '☄️', name: 'Meteor Survivor', desc: 'Score 220+ in Meteor Shower Survival Dome (2–8P)!' },
    { id: 'diamond_baron', icon: '💎', name: 'Diamond Baron',   desc: 'Score 220+ in Diamond Minecart Gold Rush (2–8P)!' },
    { id: 'dodge_ace',     icon: '🏐', name: 'Dodgeball Ace',   desc: 'Score 220+ in Super-Charged Dodgeball Stadium (2–8P)!' },
    { id: 'arctic_crush',  icon: '🧊', name: 'Arctic Crusher',  desc: 'Score 220+ in Slippery Iceberg Knockout (2–8P)!' },
    { id: 'ghost_buster',  icon: '👻', name: 'Ghost Buster',    desc: 'Score 220+ in Haunted Mansion Lantern Hunt (2–8P)!' },
    { id: 'train_brawler', icon: '🚄', name: 'Express Brawler', desc: 'Score 220+ in Bullet-Train Rooftop Brawl (2–8P)!' },
    { id: 'star_captain',  icon: '🌌', name: 'Supernova Captain',desc: 'Score 220+ in Galactic Gravity Star-Grab (2–8P)!' }
  ];

  return { SLOT_COLORS, CLASSES, CONTROLLERS, FUR_COATS, GEAR, SHOP_ITEMS, DEFAULT_ROSTER, GAMES, GAME_BY_ID, TROPHIES };
})();

window.HH.GFX = (() => {
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // Reusable Particle Emitter for explosions, dust, coins, sparks, & shockwaves
  function createParticles() {
    const list = [];
    return {
      burst(x, y, color, count = 12, speed = 170, size = 4.5, life = 0.5) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const s = speed * (0.35 + Math.random() * 0.85);
          list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: size * (0.6 + Math.random() * 0.7), color, life, maxLife: life, grav: 220 });
        }
      },
      ring(x, y, color, maxR = 65, life = 0.4) {
        list.push({ kind: 'ring', x, y, r: 10, maxR, color, life, maxLife: life });
      },
      text(x, y, text, color = '#facc15', size = 16, life = 0.8) {
        list.push({ kind: 'text', x, y, text, color, size, life, maxLife: life });
      },
      update(dt) {
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.life -= dt;
          if (p.life <= 0) { list.splice(i, 1); continue; }
          if (p.kind === 'text') { p.y -= 42 * dt; }
          else if (p.kind !== 'ring') { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.grav * dt; }
        }
      },
      draw(ctx) {
        for (const p of list) {
          const alpha = Math.max(0, p.life / p.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          if (p.kind === 'ring') {
            const rad = p.r + (p.maxR - p.r) * (1 - alpha);
            ctx.strokeStyle = p.color; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.stroke();
          } else if (p.kind === 'text') {
            ctx.font = `900 ${p.size}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
            ctx.textAlign = 'center';
            ctx.lineWidth = 4; ctx.strokeStyle = '#09090b';
            ctx.strokeText(p.text, p.x, p.y);
            ctx.fillStyle = p.color;
            ctx.fillText(p.text, p.x, p.y);
          } else {
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r * alpha + 1, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      }
    };
  }

  function drawFaceEyes(ctx, x1, x2, ey, expression) {
    if (expression === 'dizzy') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      [x1, x2].forEach(ex => {
        ctx.beginPath(); ctx.moveTo(ex - 3, ey - 2.5); ctx.lineTo(ex + 3, ey + 2.5); ctx.moveTo(ex + 3, ey - 2.5); ctx.lineTo(ex - 3, ey + 2.5); ctx.stroke();
      });
    } else if (expression === 'sneaky') {
      ctx.fillStyle = '#18181b';
      [x1, x2].forEach(ex => { ctx.beginPath(); ctx.ellipse(ex, ey, 3.2, 1.7, 0, 0, Math.PI * 2); ctx.fill(); });
    } else if (expression === 'shocked') {
      [x1, x2].forEach(ex => {
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(ex, ey, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(ex + 0.5, ey, 1.7, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      [x1, x2].forEach(ex => {
        ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(ex, ey, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 0.9, ey - 1, 1, 0, Math.PI * 2); ctx.fill();
      });
    }
  }

  function drawMouth(ctx, mx, my, stroke, expression) {
    ctx.strokeStyle = stroke; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
    if (expression === 'shocked') {
      ctx.fillStyle = '#991b1b'; ctx.beginPath(); ctx.ellipse(mx, my + 0.5, 3, 3.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (expression === 'excited') {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx, my - 1.5, 4.4, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(mx - 3.5, my - 0.5); ctx.quadraticCurveTo(mx, my + 2.2, mx + 3.5, my - 0.5); ctx.stroke();
    }
  }

  function drawGear(ctx, gearId, accent, runCycle, topY) {
    ctx.save(); ctx.translate(0, topY);
    if (gearId === 'bandana') {
      ctx.fillStyle = accent; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.5;
      roundRect(ctx, -15, -2, 30, 5.5, 2.5); ctx.fill(); ctx.stroke();
      const fl = Math.sin(runCycle * 1.3) * 3;
      ctx.beginPath(); ctx.moveTo(-14, 0.5); ctx.lineTo(-25, -2 + fl); ctx.lineTo(-22, 4 + fl); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (gearId === 'visor') {
      ctx.fillStyle = '#06b6d4'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.6;
      roundRect(ctx, -12, 4, 24, 7, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(-9, 5.5, 10, 2);
    } else if (gearId === 'viking') {
      ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 1, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(-11, -3); ctx.quadraticCurveTo(-20, -8, -16, -16); ctx.quadraticCurveTo(-13, -9, -8, -7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(11, -3); ctx.quadraticCurveTo(20, -8, 16, -16); ctx.quadraticCurveTo(13, -9, 8, -7); ctx.fill(); ctx.stroke();
    } else if (gearId === 'goggles') {
      ctx.strokeStyle = '#451a03'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-14, 1); ctx.lineTo(14, 1); ctx.stroke();
      [-5.5, 6.5].forEach(gx => {
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(gx, 1, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (gearId === 'shades') {
      ctx.fillStyle = '#18181b'; ctx.strokeStyle = accent; ctx.lineWidth = 1.4;
      roundRect(ctx, -12, 6, 10.5, 6.5, 1.8); ctx.fill(); ctx.stroke();
      roundRect(ctx, 2, 6, 10.5, 6.5, 1.8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1.5, 9); ctx.lineTo(2, 9); ctx.stroke();
    } else if (gearId === 'hardhat') {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(0, 1, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -15, -1, 30, 4, 2); ctx.fill(); ctx.stroke();
    } else if (gearId === 'mohawk') {
      ctx.fillStyle = accent; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-8, 0); ctx.lineTo(-5, -13); ctx.lineTo(-1, -4); ctx.lineTo(2, -15); ctx.lineTo(6, -4); ctx.lineTo(10, -11); ctx.lineTo(9, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (gearId === 'pirate') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-13, 3); ctx.lineTo(13, 10); ctx.stroke();
      ctx.fillStyle = '#18181b'; ctx.beginPath(); ctx.arc(6.5, 8.5, 4.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawFighter(ctx, x, y, player, slotIdx, opts = {}) {
    const D = window.HH.DATA;
    const {
      scale = 1, facing = 1, runCycle = 0, expression = 'happy',
      inBall = false, onSkateboard = false, shieldCount = 0, magnetOn = false,
      tilt = 0, nameTag = null, alpha = 1
    } = opts;

    const cls = D.CLASSES[player.classIdx].id;
    const col = D.SLOT_COLORS[slotIdx % D.SLOT_COLORS.length].hex;
    const fur = D.FUR_COATS[player.furIdx] || D.FUR_COATS[0];
    const gearId = D.GEAR[player.gearIdx].id;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);

    // Optional crisp floating nameplate above fighter
    if (nameTag) {
      ctx.save();
      ctx.font = '800 11px -apple-system, sans-serif';
      const tw = ctx.measureText(nameTag).width;
      const ny = -34 * scale;
      ctx.fillStyle = 'rgba(10,11,16,0.82)';
      roundRect(ctx, -tw / 2 - 7, ny - 9, tw + 14, 17, 6); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(nameTag, 0, ny);
      ctx.restore();
    }

    if (tilt) ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Ground shadow
    if (!inBall) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.ellipse(0, onSkateboard ? 27 : 20, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
    }

    if (onSkateboard) {
      ctx.save(); ctx.translate(0, 21);
      ctx.fillStyle = col; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      roundRect(ctx, -26, -3, 52, 7, 4); ctx.fill(); ctx.stroke();
      [-15, 15].forEach(wx => {
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(wx, 6, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }

    ctx.save();
    ctx.scale(facing, 1);

    if (cls === 'npc') {
      const step = Math.sin(runCycle) * 4;
      ctx.lineWidth = 2; ctx.strokeStyle = '#18181b';
      ctx.fillStyle = '#334155';
      roundRect(ctx, -10, 10 + step * 0.45, 8.5, 10, 2.5); ctx.fill(); ctx.stroke();
      roundRect(ctx, 1.5, 10 - step * 0.45, 8.5, 10, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#475569'; roundRect(ctx, -13, -3, 26, 15, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; roundRect(ctx, -7, 1, 14, 7, 2); ctx.fill();
      ctx.fillStyle = '#64748b';
      roundRect(ctx, -18, -1 - step * 0.3, 5.5, 11, 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, 12.5, -1 + step * 0.3, 5.5, 11, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#cbd5e1'; roundRect(ctx, -12.5, -21, 25, 19, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a'; roundRect(ctx, -9.5, -17, 19, 11, 3); ctx.fill();
      ctx.fillStyle = expression === 'dizzy' ? '#ef4444' : expression === 'shocked' ? '#facc15' : '#38bdf8';
      ctx.beginPath(); ctx.arc(-4.5, -11.5, 2.5, 0, Math.PI * 2); ctx.arc(4.5, -11.5, 2.5, 0, Math.PI * 2); ctx.fill();
      drawGear(ctx, gearId, col, runCycle, -19);
    } else {
      const step = Math.sin(runCycle) * 5;
      const bw = cls === 'tank' ? 22 : cls === 'ninja' ? 17.5 : 19;
      const bh = cls === 'tank' ? 19 : 17.5;
      const bodyCol = cls === 'cyber' ? '#94a3b8' : cls === 'ninja' ? '#374151' : fur.body;
      const darkCol = cls === 'cyber' ? '#334155' : cls === 'ninja' ? '#111827' : fur.dark;
      const bellyCol = cls === 'cyber' ? '#e2e8f0' : cls === 'ninja' ? '#6b7280' : fur.belly;

      ctx.fillStyle = cls === 'street' ? col : cls === 'cyber' ? '#06b6d4' : '#475569';
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-9 + step, 18, 6.4, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(9 - step, 18, 6.4, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const ew = Math.sin(runCycle * 0.8) * 1.3;
      [-12, 12].forEach((ex, i) => {
        ctx.fillStyle = bodyCol; ctx.strokeStyle = darkCol; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ex, -15 + (i === 0 ? ew : -ew), 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = cls === 'cyber' ? '#38bdf8' : '#d99b8c';
        ctx.beginPath(); ctx.arc(ex, -15 + (i === 0 ? ew : -ew), 3.3, 0, Math.PI * 2); ctx.fill();
      });
      if (cls === 'cyber') {
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(12, -21); ctx.lineTo(15, -29); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(15, -29, 2.6, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = bodyCol; ctx.strokeStyle = darkCol; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.ellipse(0, 1, bw, bh, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = bellyCol; ctx.beginPath(); ctx.ellipse(1, 6, bw * 0.56, 10, 0, 0, Math.PI * 2); ctx.fill();

      if (cls === 'tank') {
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(-18, 2, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(18, 2, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (cls === 'ninja') {
        ctx.fillStyle = col; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.4;
        roundRect(ctx, -14, 1, 28, 8, 3); ctx.fill(); ctx.stroke();
        const fl = Math.sin(runCycle * 1.4) * 3;
        ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(-26, 2 + fl); ctx.lineTo(-24, 9 + fl); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (cls === 'wizard') {
        ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.5;
        roundRect(ctx, -13, 6, 26, 7, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(23, -6 + Math.sin(runCycle) * 4, 4, 0, Math.PI * 2); ctx.fill();
      } else if (cls === 'pirate') {
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-14, 12); ctx.lineTo(13, -1); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.fillRect(-2, 4, 5, 5);
      } else if (cls === 'cyber') {
        ctx.fillStyle = '#06b6d4'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(1, 8, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      ctx.fillStyle = cls === 'cyber' ? '#64748b' : '#e6a58e'; ctx.strokeStyle = darkCol; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(-7, 10 - step * 0.35, 3.6, 2.8, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(9, 10 + step * 0.35, 3.6, 2.8, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (cls === 'cyber') {
        ctx.fillStyle = '#0f172a'; roundRect(ctx, -11, -7, 23, 7.5, 3); ctx.fill();
        ctx.fillStyle = expression === 'dizzy' ? '#ef4444' : '#38bdf8';
        ctx.fillRect(-8, -4.5, 6, 2.5); ctx.fillRect(3, -4.5, 6, 2.5);
      } else {
        drawFaceEyes(ctx, -6, 8, -3.5, expression);
      }

      if (cls !== 'ninja') {
        ctx.fillStyle = '#3f2a1d'; ctx.beginPath(); ctx.ellipse(1.5, 1.3, 2.5, 1.7, 0, 0, Math.PI * 2); ctx.fill();
        drawMouth(ctx, 1.5, 4.8, darkCol, expression);
      }
      drawGear(ctx, gearId, col, runCycle, cls === 'tank' ? -17 : -15);
    }

    ctx.restore();

    if (inBall) {
      ctx.save();
      ctx.fillStyle = col + '28'; ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, 22, -2.35, -1.55); ctx.stroke();
      ctx.restore();
    }
    if (magnetOn) {
      ctx.save(); ctx.strokeStyle = '#14b8a6'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    if (shieldCount > 0) {
      ctx.save(); ctx.strokeStyle = '#38bdf8'; ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  function drawComicBubble(ctx, x, y, text, maxW = 900) {
    ctx.save();
    ctx.font = '800 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const tw = ctx.measureText(text).width;
    const bw = tw + 26, bh = 34;
    const bx = Math.max(16, Math.min(maxW - bw - 16, x - bw / 2));
    const by = Math.max(20, y - bh);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
    roundRect(ctx, bx, by, bw, bh, 14); ctx.fill(); ctx.stroke();
    const tx = Math.max(bx + 18, Math.min(bx + bw - 18, x));
    ctx.beginPath(); ctx.moveTo(tx - 6, by + bh - 1); ctx.lineTo(tx, by + bh + 9); ctx.lineTo(tx + 7, by + bh - 1); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(tx - 6, by + bh); ctx.lineTo(tx, by + bh + 9); ctx.lineTo(tx + 7, by + bh); ctx.stroke();
    ctx.fillStyle = '#18181b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
    ctx.restore();
  }

  function drawStarburst(ctx, cx, cy, r, text, fill) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = fill; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const rad = i % 2 === 0 ? r : r * 0.66, a = (i * Math.PI) / 8;
      i === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = '900 16px -apple-system, sans-serif'; ctx.fillStyle = '#18181b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 1);
    ctx.restore();
  }

  function drawCrownIcon(ctx, x, y, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, 8); ctx.lineTo(-14, -6); ctx.lineTo(-5, 0); ctx.lineTo(0, -11);
    ctx.lineTo(5, 0); ctx.lineTo(14, -6); ctx.lineTo(12, 8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawAvatarCanvas(canvas, player, slotIdx) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sz = canvas.clientWidth || 36;
    canvas.width = sz * dpr; canvas.height = sz * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, sz, sz);
    ctx.fillStyle = window.HH.DATA.SLOT_COLORS[slotIdx % window.HH.DATA.SLOT_COLORS.length].soft;
    roundRect(ctx, 0, 0, sz, sz, 8); ctx.fill();
    drawFighter(ctx, sz / 2, sz * 0.62, player, slotIdx, { scale: sz / 56 });
  }

  return { roundRect, createParticles, drawFighter, drawComicBubble, drawStarburst, drawCrownIcon, drawAvatarCanvas };
})();
