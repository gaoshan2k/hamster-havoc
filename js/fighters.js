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
        act1: 'Welcome to the Floating Neon Sumo Deck! Every hamster & NPC locks into a titanium-grade Battle Ball!',
        act2: 'WATCH THE EDGES! The arena shrinks every 6 seconds — grab Heavy Power Cores and detonate TNT barrels to launch rivals!',
        act3: 'RAM RIVALS OFF THE EDGE (+60 KO) · GRAB CROWNS & HEAVY CORES!',
        say1: 'Locking battle ball!!', say2: 'See ya over the edge!'
      }
    },
    {
      id: 'boss', name: 'Robo-Cat Mech Raid', tagline: '3-Phase Boss + Spread Shot',
      shortRule: 'Battle Dr. Whiskers’ 40-ft Robo-Cat Boss! Move (WASD), Aim & Shoot Plasma Seeds (Click / Auto-Fire), grab Spread-Shot crates, Dash (Space) through Twin Lasers & Yarn Missiles!',
      controls: 'WASD / Arrows to Move · Aim & Hold Click to Shoot · Space = Dodge Roll',
      award: 'Boss Slayer', music: 'boss',
      story: {
        act1: 'CODE RED! Dr. Whiskers deployed his Giant Robo-Cat Mech and mini drone swarm to guard the Golden Seed Vault!',
        act2: 'Grab green Rapid-Fire & blue Spread-Shot crates! Dodge homing yarn missiles and twin sweeping lasers!',
        act3: 'SHATTER ALL 3 BOSS PHASES (+120) · DODGE ROLL (SPACE)!',
        say1: 'Plasma blasters hot!', say2: 'Take down that mech!!'
      }
    },
    {
      id: 'obby', name: 'Volcano Obby Run', tagline: 'Parkour + Stomp Chains + Rings',
      shortRule: 'Race live against rival hamsters across a volcanic parkour course! Chain-stomp slimes & beetles (+35/+55), dash through Golden Rings (+45), hit Spring Pads, Double-Jump (Space) & Air-Dash (E)!',
      controls: 'Space / Tap = Double-Jump · E / Shift = Air-Dash · Stomp Enemies!',
      award: 'Volcano Legend', music: 'action',
      story: {
        act1: 'The Golden Volcano is erupting! All racers sprint across the high-altitude Magma Obby to reach the summit arch!',
        act2: 'Chain-stomp slimes Mario-style for mega combos, fly through Golden Rings, and Air-Dash over lava geysers!',
        act3: 'CHAIN STOMPS · FLY THROUGH GOLD RINGS (+45) · REACH THE SUMMIT!',
        say1: 'First to the top wins!', say2: 'Stomp those slimes!!'
      }
    },
    {
      id: 'wheel', name: 'Turbo Wheel Grand Prix', tagline: 'Kart Weapons + Sky Track!',
      shortRule: 'Kart-combat speedway! Grab Mystery Item Boxes (?) for Homing Cheese Shells, Rockets & Lightning Zaps (E), launch off Stunt Ramps onto the Elevated Sky Coin Track, dodge Rolling Boulders & Oil Slicks, and blast rivals!',
      controls: 'W / S or ↑ / ↓ = Switch Lanes · Space = Jump · E / Shift = Fire Weapon / Nitro',
      award: 'Grand Prix Ace', music: 'action',
      story: {
        act1: 'Engines roaring on the Mega-Wheel Combat Speedway! Mystery Item Boxes & Stunt Ramps line all 3 neon tracks!',
        act2: 'Smash ? Boxes for Homing Cheese Shells & Lightning Zaps — launch off ramps onto the Sky Coin Track during FINAL LAP!',
        act3: 'GRAB ? WEAPONS (E) · JUMP RAMPS TO SKY TRACK · SPIN OUT RIVALS!',
        say1: 'Homing Cheese Shell locked!!', say2: 'See ya on the Sky Track!'
      }
    },
    {
      id: 'heist', name: 'Laser Vault Break-In', tagline: 'Stealth + Terminals + Smoke',
      shortRule: 'Infiltrate the 2D Cheese Museum! Hack cyan Security Terminals to shut down lasers & stun Robo-Cats, pop Smoke Bombs (E) to vanish, Roll (Space) past laser beams, and haul the Mega-Cheddar & Vault Diamond!',
      controls: 'WASD / Arrows (or Drag) = Sneak · Space = Roll · E = Smoke Bomb',
      award: 'Vault Phantom', music: 'boss',
      story: {
        act1: 'Midnight heist at the High-Security Cheese Museum! The Mega-Cheddar & Vault Diamond gleam behind moving lasers!',
        act2: 'Step on cyan Security Terminals to stun Robo-Cat guards & disable lasers — pop purple Smoke Bombs (E) to vanish!',
        act3: 'HACK TERMINALS · STEAL ARTIFACTS → DELIVER TO GREEN EXIT PAD!',
        say1: 'Hacking the laser grid!', say2: 'Pop the smoke bomb!'
      }
    },
    {
      id: 'ufo', name: 'Alien Skatepark Havoc', tagline: 'Multi-Platform Parkour + UFOs',
      shortRule: 'Shred a multi-level alien-invaded skatepark! Leap across 5 Floating Platforms, Moving Hover-Decks, Bounce Springs & High Grind Rails while dodging Laser Drones, Rolling Plasma Mines, Meteors & UFO Beams — smash EMPs!',
      controls: 'A / D or ← / → (or Drag) = Skate · Space = Double-Ollie / 360 Flip',
      award: 'Skate Legend', music: 'action',
      story: {
        act1: 'Alien Saucers & Laser Drones invaded the Multi-Tier Neon Skatepark — grab your rocket skateboard and climb high!',
        act2: 'Leap across floating sky-platforms, bounce springs & moving rails while dodging rolling plasma mines and falling meteors!',
        act3: 'CHAIN PLATFORM & RAIL COMBOS (×5) · EMP-BLAST THE MOTHERSHIP!',
        say1: 'Hit that spring pad to the top deck!', say2: 'Watch out for plasma mines!'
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
        act1: 'The roaring crowd shakes the Golden Colosseum! Your hamster draws a glowing Plasma Blade at center stage!',
        act2: 'Waves of Clockwork Rats and Rival Gladiators charge in — time your sword slash to PARRY red energy bolts right back!',
        act3: 'CHAIN SWORD COMBOS · PARRY BOLTS (+45) · UNLEASH FURY SPIN (E)!',
        say1: 'My blade is charged!', say2: 'Time to parry that shot!'
      }
    },
    {
      id: 'jetpack', name: 'Jetpack Asteroid Blitz', tagline: 'Zero-G Space Combat + Cruiser',
      shortRule: 'Fire up your Rocket Jetpack in deep space! Fly in 360° (WASD/Drag), blast splitting Crystal Asteroids & Alien Drones (Auto-Fire/Click), Hyper-Dash (Space) through rocks, and wreck the Space Cat Cruiser!',
      controls: 'WASD / Arrows (or Drag) = Jetpack Thrust · Space = Hyper Shield Dash',
      award: 'Star Commander', music: 'action',
      story: {
        act1: '3... 2... 1... LIFTOFF! The Hamster Star-Squad launches into the Neon Asteroid Belt with dual turbo jetpacks!',
        act2: 'Crystal meteors shatter into glowing star gems — and the Space-Cat Cruiser warps in firing plasma barrages!',
        act3: 'SHATTER ASTEROIDS · HYPER-DASH (SPACE) · DESTROY THE CRUISER!',
        say1: 'Jetpacks at 100%!!', say2: 'Incoming Space-Cat Cruiser!'
      }
    },
    {
      id: 'dungeon', name: 'Lava Dungeon Pinball Boss', tagline: 'Twin Flippers + 3-Ball Multiball',
      shortRule: 'Your armored Battle Hamster IS the pinball! Flip Left (A/←) & Right (D/→) flippers, Boost-Slam (Space) to smash Treasure Bumpers, unlock 3-BALL MULTIBALL, and KO the Dragon-Cat Boss!',
      controls: 'A / ← = Left Flipper · D / → = Right Flipper · Space = Boost Slam / Launch',
      award: 'Pinball Wizard', music: 'boss',
      story: {
        act1: 'Deep inside Dragon-Cat Keep lies the Giant Lava Pinball Table — and your squad rolls straight into the shooter lane!',
        act2: 'Smack all 3 glowing Drop Targets to trigger 3-BALL MULTIBALL Chaos and open the Dragon-Cat Boss’s magma shield!',
        act3: 'FLIP LEFT/RIGHT (A/D) · TRIGGER MULTIBALL · SMASH THE BOSS!',
        say1: 'Rolling into the bumper zone!', say2: 'MULTIBALL INCOMING!!'
      }
    },
    {
      id: 'tanks', name: 'Hamster Tank Royale', tagline: 'GIANT 1800px World + Minimap',
      shortRule: 'Command an armored Hamster Battle Tank across a MASSIVE scrolling battlefield! Drive (WASD), rotate turret & fire (Mouse/Space), smash Supply Crates, launch Mega Mortar Shells (E), and hunt Rival Tanks!',
      controls: 'WASD / Arrows = Drive Tank · Aim & Click / Space = Fire Cannon · E = Mega Mortar',
      award: 'Tank Commander', music: 'boss',
      story: {
        act1: 'Rolling out into the GIANT Iron Canyon Battlefield! Every squad member deploys inside a custom turret-mounted Tank!',
        act2: 'A shrinking Plasma Storm closes around the canyon! Blast crates for Triple-Shells and fire Mega Mortars (E) over walls!',
        act3: 'WRECK RIVAL TANKS (+85) · BLAST CRATES · STAY INSIDE THE STORM RING!',
        say1: 'Turret locked & loaded!', say2: 'Watch that Mega Mortar!!'
      }
    },
    {
      id: 'zombies', name: 'Zombie Cheese Survival', tagline: 'GIANT Arena + XP Level-Ups',
      shortRule: 'Survive massive swarms of Robo-Zombie Mice & Giant Brute Cats across a huge scrolling graveyard! Auto-fire blasters, scoop XP Gems to LEVEL UP (Orbiting Sawblades + Twin Cannons!), and drop Auto-Turrets (E)!',
      controls: 'WASD / Arrows (or Drag) = Move & Auto-Shoot · Space = Shockwave · E = Auto-Turret',
      award: 'Swarm Survivor', music: 'boss',
      story: {
        act1: 'OH NO! Someone spilled radioactive cheddar in the Old Cheese Factory — now swarms of Robo-Zombie Mice are loose!',
        act2: 'Collect glowing blue XP Gems to LEVEL UP mid-match! Unlock Orbiting Sawblades, Twin Blasters & deploy Auto-Turrets (E)!',
        act3: 'SCOOP XP TO LEVEL UP · DEPLOY TURRETS (E) · SURVIVE THE SWARM!',
        say1: 'Leveling up to Sawblades!!', say2: 'Drop an Auto-Turret now!'
      }
    },
    {
      id: 'derby', name: 'Monster Truck Derby', tagline: 'GIANT Stadium + Stunt Ramps',
      shortRule: 'Tear up a MASSIVE Monster Truck Stadium! Drift & steer (WASD), hit Nitro Boost (Space) to T-Bone Rival Monster Trucks (+75 KO), launch off Stunt Jump Ramps (+50), and crush Junk Cars!',
      controls: 'WASD / Arrows (or Drag) = Drive & Drift · Space = Nitro Ram Boost',
      award: 'Derby Destroyer', music: 'action',
      story: {
        act1: 'START YOUR ENGINES! 60,000 cheering hamsters pack the Giant Dirt-Bowl Stadium for Monster Truck Demolition Derby!',
        act2: 'Launch off flaming Stunt Jump Ramps, grab Spiked Grill Power-Ups, and Nitro-Slam Rival Trucks into scrap metal!',
        act3: 'NITRO T-BONE RIVALS (+75) · LAUNCH STUNT RAMPS (+50) · CRUSH CARS!',
        say1: 'CRUSHING TIME!!', say2: 'Hit that flaming stunt ramp!'
      }
    },
    {
      id: 'dogfight', name: 'Sky Jet Dogfight Aces', tagline: 'GIANT 2000px Sky + Missiles',
      shortRule: 'Pilot a supersonic Hamster Fighter Jet through a MASSIVE cloud sky world! Fly (WASD/Mouse), fire Vulcan Cannons, launch Lock-On Homing Missiles (Space), Barrel Roll (E), and destroy the Sky-Cat Blimp!',
      controls: 'WASD / Arrows (or Mouse) = Fly Jet · Space = Homing Missiles · E = Barrel Roll',
      award: 'Top Gun Ace', music: 'action',
      story: {
        act1: 'Afterburners engaged! The Hamster Air-Squad blasts through the clouds into a GIANT open-sky dogfight!',
        act2: 'Bandits on radar! Lock onto Rival Ace Jets with Homing Missiles (Space) and hunt down the Giant Sky-Cat Blimp!',
        act3: 'FIRE HOMING MISSILES (SPACE) · BARREL ROLL (E) · SINK THE BLIMP!',
        say1: 'Fox Two — missiles away!!', say2: 'Do a barrel roll!!'
      }
    },
    {
      id: 'ninjadojo', name: 'Ninja Rooftop Hook & Slash', tagline: 'Grapple Hook + Katana Dash',
      shortRule: 'Leap across midnight cyber-skyscrapers! Latch onto Lantern Grapple Hooks (Space) to swing over gaps, throw auto-Shurikens, Katana Dash-Slash (E) through Robo-Ninjas & Kunai, and duel the Shogun Mech-Cat!',
      controls: 'Space / Tap = Double-Jump & Grapple Swing · E / Shift = Katana Dash-Slash',
      award: 'Shadow Shogun', music: 'action',
      story: {
        act1: 'Midnight in Neon Tokyo! The Shogun Mech-Cat stole the Golden Scroll and fled across the skyscraper rooftops!',
        act2: 'Latch onto glowing Lantern Hooks (Space) to swing over neon chasms and slice straight through Robo-Ninjas with Katana Dash (E)!',
        act3: 'GRAPPLE SWING (SPACE) · KATANA DASH (E) · DEFEAT THE SHOGUN!',
        say1: 'Grapple hook locked!!', say2: 'Feel my plasma katana!'
      }
    },
    {
      id: 'mechbrawl', name: 'Giant Mecha Kaiju Stomp', tagline: 'GIANT 1800px Destructible City',
      shortRule: 'Pilot a 50-ft Hamster Battle-Mech across a MASSIVE destructible neon city! Smash skyscrapers for power cores, Seismic Ground-Pound (Space) rival Kaiju Cats, and fire Shoulder Rocket Salvos (E)!',
      controls: 'WASD / Arrows = Stomp & Smash · Space = Seismic Pound · E = Rocket Salvo',
      award: 'Kaiju Crusher', music: 'boss',
      story: {
        act1: 'ALERT!! Giant Robo-Kaiju Cats just landed in Downtown Cheese-City — deploy the 50-ft Hamster Mechs!',
        act2: 'Crash straight through glowing skyscrapers for power cells, slam Seismic Shockwaves (Space) & launch 6-Rocket Salvos (E)!',
        act3: 'SMASH SKYSCRAPERS · SEISMIC POUND (SPACE) · WRECK KAIJU BOSSES!',
        say1: 'Mech reactor at 100%!!', say2: 'TIMBER — skyscraper down!'
      }
    },
    {
      id: 'lavafloor', name: 'Crumbling Sky-Hexagon Royale', tagline: '3-Layer Hex-a-Gone Survival!',
      shortRule: 'Sprint, Jump (Space) & Air-Dash (E) across a giant 3-Layer Honeycomb Sky Arena! Every hexagon crumbles right after you step on it — cut off live Rival Hamsters to drop them into the void (+65 ELIM) and grab Sky Crowns!',
      controls: 'WASD / Arrows (or Drag) = Run · Space = Jump Gaps · E = Air-Dash',
      award: 'Hexagon King', music: 'action',
      story: {
        act1: 'Three towering floors of glowing glass hexagons float high above the clouds — and all racers just dropped onto Floor 3!',
        act2: 'DON’T STOP MOVING! Every tile cracks and vanishes after one step — cut off rival hamsters and leap across missing gaps!',
        act3: 'CUT OFF RIVALS (+65 ELIM) · JUMP GAPS (SPACE) · STAY ALOFT!',
        say1: 'The floor is disappearing!!', say2: 'Cutting off your path!'
      }
    },
    {
      id: 'bomber', name: 'Mega Bomb Maze Showdown', tagline: 'Chain Blasts + Bomb Kick!',
      shortRule: 'Classic grid-blasting chaos! Drop Timed Cross-Bombs (Space) to blow up destructible crates, collect 🔥 Fire-Range+ & 💣 Extra-Bomb+ upgrades, Kick Bombs across lanes (E), and blast Rival Hamsters & Maze Golems!',
      controls: 'WASD / Arrows = Move Maze · Space = Drop Bomb · E = Kick Bomb Forward',
      award: 'Demolition Ace', music: 'action',
      story: {
        act1: 'Locked inside the Golden Block Labyrinth! Destructible treasure crates hide explosive Fire+ and Extra-Bomb upgrades!',
        act2: 'Drop timed bombs (Space) to trigger huge chain-reaction cross-blasts — then KICK bombs (E) straight at Rival Hamsters!',
        act3: 'COLLECT 🔥/💣 UPGRADES · CHAIN-BLAST RIVALS (+75) · DODGE BLASTS!',
        say1: 'Fire in the hole!!', say2: 'Kicking this bomb right at ya!'
      }
    },
    {
      id: 'cyberdrift', name: 'Neon Cyber-Circuit Kart Race', tagline: 'GIANT 1800px Looping Track!',
      shortRule: 'Race full laps around a MASSIVE top-down Neon Speedway Circuit! Steer & Drift (WASD), fire Drift Turbo (Space), hit glowing Checkpoint Gates & Shortcut Boost Pads, and zap Rival Karts with EMP Pulse (E)!',
      controls: 'WASD / Arrows (or Drag) = Steer & Drift · Space = Turbo Boost · E = EMP Zap',
      award: 'Circuit Champion', music: 'action',
      story: {
        act1: 'Lights out at the Neon Cyber-Circuit! A full 1800px looping racetrack with boost strips, hairpin turns & rival karts!',
        act2: 'Hit every numbered Checkpoint Gate in order, fire Drift Turbo (Space) on straightaways, and EMP-Zap rivals (E) in tight corners!',
        act3: 'CLEAR CHECKPOINTS (+40) · COMPLETE LAPS (+140) · EMP RIVALS (E)!',
        say1: 'Taking the inside shortcut!!', say2: 'Full turbo through the apex!'
      }
    },
    {
      id: 'dragonclimb', name: 'Dragon Tower Vertical Climb', tagline: 'Vertical Castle Parkour!',
      shortRule: 'Scale the towering Dragon-Cat Fortress before the rising lava catches you! Leap across moving drawbridges, crumbling ledges & Spring Mushrooms (Space), grab Winged Boots, dodge Dragon Fireballs & grab the Hoard!',
      controls: 'A / D or ← / → = Run · Space = Double-Jump · E = Dash-Vault',
      award: 'Tower Conqueror', music: 'boss',
      story: {
        act1: 'The moat just turned into rising magma! Sprint up the towering Dragon-Cat Castle to reach the Sky Treasure Hoard!',
        act2: 'Bounce off purple Spring Mushrooms, leap across moving drawbridges & dodge fireballs breathed by the Dragon-Cat!',
        act3: 'CLIMB HIGHER · BOUNCE MUSHROOMS · DODGE LAVA & FIREBALLS!',
        say1: 'Lava’s rising — climb faster!!', say2: 'Winged Boots — I’m flying!'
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
    { id: 'tower_hero',    icon: '🏰', name: 'Tower Conqueror', desc: 'Score 250+ in Dragon Tower Vertical Climb!' }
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
