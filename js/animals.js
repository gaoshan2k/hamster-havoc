// 3D Cel-Shaded Cartoon Animal Roster (12 Playable Animals — Each With Unique 5-Move Kit!),
// 3D Cartoon Humans (including City Guards & Provokable Humans!), Hostile NPC Wildlife & Alpha Bosses!
window.HH = window.HH || {};

window.HH.ANIMALS = (() => {
  // 12 Distinct Playable Animals — every animal unlocks its OWN unique 5 moves (LV 1 to LV 5)!
  const PLAYABLE = [
    {
      id: 'dog', name: 'Dog', icon: '🐶', title: 'Loyal Pack Runner', canPounce: true, pounceMax: 28,
      desc: 'Fast runner with chargeable Pounce, booming Sonic Bark, and pack-lunge power!',
      baseCoat: '#d97706', belly: '#fef3c7', earCol: '#92400e',
      stats: { hp: 120, speed: 1.12, atk: 1.06 }, perk: '⚡ CHARGE POUNCE (28m) · +12% Speed',
      moves: [
        { id: 'm1', key: 'Space', label: 'Paw Swipe',     icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.42, cost: 4,  dmg: 22, color: '#facc15', desc: 'Fast paw swipe right in front of you!' },
        { id: 'm2', key: 'Q',     label: 'Pack Lunge',    icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 2.1,  cost: 10, dmg: 38, color: '#38bdf8', desc: 'Rocket lunge forward with stun bite!' },
        { id: 'm3', key: 'E',     label: 'Sonic Bark',    icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.8,  cost: 13, dmg: 26, rad: 245, color: '#f97316', desc: 'Giant shockwave bark knocks back & stuns foes!' },
        { id: 'm4', key: 'R',     label: 'Zoomies Spin',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 15, dmg: 28, color: '#a855f7', desc: 'Invincible turbo zoomies whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Alpha Howl',    icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 60, color: '#ef4444', desc: 'Golden Pack Leader aura + massive nova!' }
      ]
    },
    {
      id: 'cat', name: 'Cat', icon: '🐱', title: 'Shadow Claw Hunter', canPounce: true, pounceMax: 34,
      desc: 'Lightning-fast scratches, distance-controlled Pounce (34m), and razor claw combos!',
      baseCoat: '#f97316', belly: '#ffedd5', earCol: '#ea580c',
      stats: { hp: 100, speed: 1.17, atk: 1.20 }, perk: '⚡ CHARGE POUNCE (34m) · +20% Claw Power',
      moves: [
        { id: 'm1', key: 'Space', label: 'Razor Scratch', icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 26, color: '#facc15', desc: 'Twin razor claws slash super fast!' },
        { id: 'm2', key: 'Q',     label: 'Shadow Pounce', icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 42, color: '#38bdf8', desc: 'High 3D pounce leap slamming onto prey!' },
        { id: 'm3', key: 'E',     label: 'Fierce Hiss',   icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 24, rad: 205, color: '#f97316', desc: 'Startles and stuns nearby predators!' },
        { id: 'm4', key: 'R',     label: 'Claw Flurry',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 32, color: '#ec4899', desc: '360° invincible razor claw storm!' },
        { id: 'm5', key: 'F',     label: '9-Lives Fury',  icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 64, color: '#ef4444', desc: 'Apex feline speed + mega nova!' }
      ]
    },
    {
      id: 'otter', name: 'Otter', icon: '🦦', title: 'River Torpedo', isAquatic: true,
      desc: 'True water animal! Dive deep underwater without drowning & heal extra from Meat!',
      baseCoat: '#854d0e', belly: '#fde68a', earCol: '#713f12',
      stats: { hp: 115, speed: 1.14, atk: 1.08 }, perk: '🫧 NEVER DROWNS · +30% Meat Heal',
      moves: [
        { id: 'm1', key: 'Space', label: 'Tail Slap',     icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.42, cost: 4,  dmg: 22, color: '#facc15', desc: 'Heavy splashing tail slap!' },
        { id: 'm2', key: 'Q',     label: 'River Torpedo', icon: '🌊', kind: 'lunge',  unlockLvl: 2, cd: 2.0,  cost: 9,  dmg: 38, color: '#0ea5e9', desc: 'Hydro-boost torpedo slide across land or water!' },
        { id: 'm3', key: 'E',     label: 'Splash Wave',   icon: '💦', kind: 'nova',   unlockLvl: 3, cd: 3.8,  cost: 13, dmg: 26, rad: 220, color: '#38bdf8', desc: 'Crashing water ring shoves foes away!' },
        { id: 'm4', key: 'R',     label: 'Whirlpool',     icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 15, dmg: 28, color: '#06b6d4', desc: 'Spinning water vortex shreds attackers!' },
        { id: 'm5', key: 'F',     label: 'Tidal Surge',   icon: '🌊', kind: 'surge',  unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 60, color: '#0284c7', desc: 'Giant tsunami shockwave + hydro aura!' }
      ]
    },
    {
      id: 'fox', name: 'Fox', icon: '🦊', title: 'Clever Trickster', canPounce: true, pounceMax: 30,
      desc: 'Ultra-fast sprinter with chargeable Pounce (30m), quick cooldowns, and fiery tail moves!',
      baseCoat: '#ea580c', belly: '#fff7ed', earCol: '#1c1917',
      stats: { hp: 105, speed: 1.19, atk: 1.10 }, perk: '⚡ CHARGE POUNCE (30m) · 25% Faster CDs',
      moves: [
        { id: 'm1', key: 'Space', label: 'Quick Nip',     icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.34, cost: 4,  dmg: 21, color: '#facc15', desc: 'Snap-fast trickster fang strike!' },
        { id: 'm2', key: 'Q',     label: 'Mirage Dash',   icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.7,  cost: 9,  dmg: 36, color: '#f97316', desc: 'Blazing sprint dash through foes!' },
        { id: 'm3', key: 'E',     label: 'Trickster Yip', icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.2,  cost: 12, dmg: 24, rad: 215, color: '#eab308', desc: 'Sonic yip confuses & stuns predators!' },
        { id: 'm4', key: 'R',     label: 'Firetail Spin', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.0,  cost: 14, dmg: 30, color: '#f97316', desc: 'Flaming tail whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Mirage Storm',  icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 7.5,  cost: 19, dmg: 62, color: '#dc2626', desc: 'Blazing desert mirage nova!' }
      ]
    },
    {
      id: 'wolf', name: 'Wolf', icon: '🐺', title: 'Timber Apex Stalker', canPounce: true, pounceMax: 31,
      desc: 'Heavy pack predator with chargeable Dire Pounce (31m) built to hunt Alpha Bosses!',
      baseCoat: '#64748b', belly: '#e2e8f0', earCol: '#334155',
      stats: { hp: 130, speed: 1.11, atk: 1.22 }, perk: '⚡ CHARGE POUNCE (31m) · +22% Bite',
      moves: [
        { id: 'm1', key: 'Space', label: 'Fang Bite',     icon: '🦷', kind: 'melee',  unlockLvl: 1, cd: 0.42, cost: 4,  dmg: 27, color: '#facc15', desc: 'Crushing timber wolf chomp!' },
        { id: 'm2', key: 'Q',     label: 'Dire Pounce',   icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 2.1,  cost: 10, dmg: 45, color: '#38bdf8', desc: 'Long-range apex leap slam!' },
        { id: 'm3', key: 'E',     label: 'Pack Howl',     icon: '🌙', kind: 'nova',   unlockLvl: 3, cd: 3.9,  cost: 13, dmg: 28, rad: 230, color: '#818cf8', desc: 'Echoing moon howl freezes enemies!' },
        { id: 'm4', key: 'R',     label: 'Frost Shred',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 15, dmg: 32, color: '#38bdf8', desc: '360° icy claw rip!' },
        { id: 'm5', key: 'F',     label: 'Blood Moon',    icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 68, color: '#ef4444', desc: 'Unleashes Dire Alpha fury!' }
      ]
    },
    {
      id: 'bear', name: 'Polar Bear', icon: '🐻‍❄️', title: 'Arctic Ice Titan',
      desc: 'Colossal arctic tank with giant HP and earthquake stomps!',
      baseCoat: '#e2e8f0', belly: '#ffffff', earCol: '#cbd5e1',
      stats: { hp: 165, speed: 0.98, atk: 1.25 }, perk: '165 Max HP · Mega Knockback',
      moves: [
        { id: 'm1', key: 'Space', label: 'Heavy Paw',     icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.48, cost: 4,  dmg: 30, color: '#38bdf8', desc: 'Massive frost-paw smash!' },
        { id: 'm2', key: 'Q',     label: 'Glacier Charge',icon: '🧊', kind: 'lunge',  unlockLvl: 2, cd: 2.3,  cost: 10, dmg: 48, color: '#0ea5e9', desc: 'Unstoppable arctic tackle!' },
        { id: 'm3', key: 'E',     label: 'Ice Quake',     icon: '❄️', kind: 'nova',   unlockLvl: 3, cd: 4.0,  cost: 14, dmg: 34, rad: 245, color: '#38bdf8', desc: 'Ground stomp sends an ice shockwave!' },
        { id: 'm4', key: 'R',     label: 'Blizzard Spin', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 5.0,  cost: 16, dmg: 34, color: '#60a5fa', desc: 'Snowstorm maul spin!' },
        { id: 'm5', key: 'F',     label: 'Avalanche',     icon: '❄️', kind: 'surge',  unlockLvl: 5, cd: 8.8,  cost: 20, dmg: 74, color: '#0284c7', desc: 'Colossal arctic avalanche blast!' }
      ]
    },
    {
      id: 'jaguar', name: 'Jaguar', icon: '🐆', title: 'Jungle Apex', canPounce: true, pounceMax: 38,
      desc: 'Golden spotted speed demon with the longest chargeable Pounce (38m) in the wild!',
      baseCoat: '#eab308', belly: '#fef9c3', earCol: '#713f12',
      stats: { hp: 112, speed: 1.20, atk: 1.22 }, perk: '⚡ MAX POUNCE (38m) · +22% Attack',
      moves: [
        { id: 'm1', key: 'Space', label: 'Jungle Claw',   icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 26, color: '#facc15', desc: 'Rapid spotted predator strike!' },
        { id: 'm2', key: 'Q',     label: 'Canopy Leap',   icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 46, color: '#22c55e', desc: 'Ultra-long airborne pounce slam!' },
        { id: 'm3', key: 'E',     label: 'Predator Roar', icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.7,  cost: 13, dmg: 26, rad: 215, color: '#f59e0b', desc: 'Jungle roar terrifies foes!' },
        { id: 'm4', key: 'R',     label: 'Vine Cyclone',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 32, color: '#16a34a', desc: 'High-speed jungle tornado!' },
        { id: 'm5', key: 'F',     label: 'Apex Ambush',   icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 66, color: '#eab308', desc: 'Golden predator overdrive!' }
      ]
    },
    {
      id: 'hamster', name: 'Hamster', icon: '🐹', title: 'Original Hero',
      desc: 'Iconic Hamster Havoc star — earns +25% faster XP & unlocks!',
      baseCoat: '#e8983b', belly: '#fce5c0', earCol: '#b45309',
      stats: { hp: 108, speed: 1.15, atk: 1.08 }, perk: '+25% Faster XP & Move Unlocks!',
      moves: [
        { id: 'm1', key: 'Space', label: 'Turbo Nibble',  icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 22, color: '#facc15', desc: 'Hyper-speed cheddar nibble!' },
        { id: 'm2', key: 'Q',     label: 'Battle Roll',   icon: '🟠', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 38, color: '#f97316', desc: 'Roll forward like a cannonball!' },
        { id: 'm3', key: 'E',     label: 'Mega Squeak',   icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 25, rad: 225, color: '#facc15', desc: 'Supersonic squeak wave!' },
        { id: 'm4', key: 'R',     label: 'Wheel Spin',    icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.4,  cost: 14, dmg: 30, color: '#38bdf8', desc: 'Blazing hamster-wheel whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Cheese Nova',   icon: '🧀', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 64, color: '#eab308', desc: 'Ultimate golden cheddar explosion!' }
      ]
    },
    {
      id: 'raccoon', name: 'Raccoon', icon: '🦝', title: 'Midnight Bandit', canPounce: true, pounceMax: 27,
      desc: 'Clever city-edge trickster with chargeable Pounce (27m), smoke clouds & bandit swipes!',
      baseCoat: '#52525b', belly: '#e4e4e7', earCol: '#18181b',
      stats: { hp: 110, speed: 1.15, atk: 1.12 }, perk: '⚡ CHARGE POUNCE (27m) · City Survivor',
      moves: [
        { id: 'm1', key: 'Space', label: 'Bandit Swipe',  icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 23, color: '#a1a1aa', desc: 'Quick masked-bandit claw swipe!' },
        { id: 'm2', key: 'Q',     label: 'Scramble Dash', icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 38, color: '#a855f7', desc: 'Zips through trouble in a flash!' },
        { id: 'm3', key: 'E',     label: 'Smoke Screech', icon: '💨', kind: 'nova',   unlockLvl: 3, cd: 3.5,  cost: 12, dmg: 26, rad: 225, color: '#9333ea', desc: 'Purple smoke pop stuns attackers!' },
        { id: 'm4', key: 'R',     label: 'Tail Tornado',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.3,  cost: 14, dmg: 31, color: '#c084fc', desc: 'Striped-tail tornado spin!' },
        { id: 'm5', key: 'F',     label: 'Heist Surge',   icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 64, color: '#7e22ce', desc: 'Midnight bandit overdrive blast!' }
      ]
    },
    {
      id: 'eagle', name: 'Golden Eagle', icon: '🦅', title: 'Sky Swooper', isBird: true,
      desc: 'True flying bird! Soar freely up to the Floating Sky Kingdom & Sky Dive onto prey!',
      baseCoat: '#92400e', belly: '#fef3c7', earCol: '#f59e0b',
      stats: { hp: 105, speed: 1.24, atk: 1.16 }, perk: '🪽 TRUE FLIGHT · Sky Kingdom Access',
      moves: [
        { id: 'm1', key: 'Space', label: 'Talon Strike',  icon: '🦅', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 25, color: '#facc15', desc: 'Sharp golden talon slash!' },
        { id: 'm2', key: 'Q',     label: 'Sky Dive',      icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 44, color: '#38bdf8', desc: 'High-altitude dive-bomb strike!' },
        { id: 'm3', key: 'E',     label: 'Gust Wing',     icon: '🌬️', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 26, rad: 240, color: '#7dd3fc', desc: 'Gale-force wingbeat blows foes back!' },
        { id: 'm4', key: 'R',     label: 'Feather Storm', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 30, color: '#f59e0b', desc: 'Spinning sky-cyclone!' },
        { id: 'm5', key: 'F',     label: 'Thunder Swoop', icon: '⚡', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 66, color: '#eab308', desc: 'Lightning sky-king nova!' }
      ]
    },
    {
      id: 'croc', name: 'River Croc', icon: '🐊', title: 'Armored Jaw Snapper', isAquatic: true,
      desc: 'Armored underwater hunter! Dive deep without drowning & unleash Death Roll!',
      baseCoat: '#15803d', belly: '#bbf7d0', earCol: '#14532d',
      stats: { hp: 150, speed: 1.04, atk: 1.24 }, perk: '🫧 NEVER DROWNS · 150 Max HP',
      moves: [
        { id: 'm1', key: 'Space', label: 'Jaw Chomp',     icon: '🦷', kind: 'melee',  unlockLvl: 1, cd: 0.44, cost: 4,  dmg: 29, color: '#4ade80', desc: 'Bone-crunching alligator snap!' },
        { id: 'm2', key: 'Q',     label: 'Swamp Lunge',   icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 2.2,  cost: 10, dmg: 46, color: '#22c55e', desc: 'Explosive river ambush lunge!' },
        { id: 'm3', key: 'E',     label: 'Tail Smash',    icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.9,  cost: 13, dmg: 30, rad: 225, color: '#16a34a', desc: 'Massive armored tail slam!' },
        { id: 'm4', key: 'R',     label: 'Death Roll',    icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 16, dmg: 36, color: '#15803d', desc: 'Spinning croc roll crushes foes!' },
        { id: 'm5', key: 'F',     label: 'Swamp King',    icon: '🐊', kind: 'surge',  unlockLvl: 5, cd: 8.6,  cost: 20, dmg: 70, color: '#22c55e', desc: 'Armored mega-surge shockwave!' }
      ]
    },
    {
      id: 'redpanda', name: 'Red Panda', icon: '🐼', title: 'Bamboo Acrobat', canPounce: true, pounceMax: 29,
      desc: 'Fluffy reddish-orange acrobat with chargeable Pounce (29m), flips & emerald aura!',
      baseCoat: '#c2410c', belly: '#18181b', earCol: '#ffffff',
      stats: { hp: 112, speed: 1.16, atk: 1.12 }, perk: '⚡ CHARGE POUNCE (29m) · Acrobat Leap',
      moves: [
        { id: 'm1', key: 'Space', label: 'Bamboo Chop',   icon: '🎋', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 24, color: '#4ade80', desc: 'Crisp martial-arts paw chop!' },
        { id: 'm2', key: 'Q',     label: 'Acrobat Flip',  icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 40, color: '#f97316', desc: 'High 3D somersault pounce!' },
        { id: 'm3', key: 'E',     label: 'Stand-Up Pose', icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 26, rad: 220, color: '#facc15', desc: 'Dramatic stand-up roar stuns predators!' },
        { id: 'm4', key: 'R',     label: 'Zen Spin',      icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 30, color: '#22c55e', desc: 'Fluffy tail cyclone!' },
        { id: 'm5', key: 'F',     label: 'Emerald Surge', icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 64, color: '#10b981', desc: 'Radiant bamboo-spirit nova!' }
      ]
    },
    {
      id: 'owl', name: 'Snowy Owl', icon: '🦉', title: 'Silent Sky Hunter', isBird: true,
      desc: 'Silent Arctic flier that glides through snowstorms & rules the Sky Kingdom by night!',
      baseCoat: '#f1f5f9', belly: '#ffffff', earCol: '#94a3b8',
      stats: { hp: 110, speed: 1.22, atk: 1.16 }, perk: '🪽 TRUE FLIGHT · Silent Frost Stun',
      moves: [
        { id: 'm1', key: 'Space', label: 'Silent Talon',  icon: '🦉', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 25, color: '#e0f2fe', desc: 'Whisper-silent icy talon slash!' },
        { id: 'm2', key: 'Q',     label: 'Frost Swoop',   icon: '❄️', kind: 'lunge',  unlockLvl: 2, cd: 1.85, cost: 9,  dmg: 42, color: '#38bdf8', desc: 'Gliding midnight frost strike!' },
        { id: 'm3', key: 'E',     label: 'Moon Screech',  icon: '🌙', kind: 'nova',   unlockLvl: 3, cd: 3.5,  cost: 12, dmg: 28, rad: 245, color: '#a5b4fc', desc: 'Echoing moon screech freezes foes!' },
        { id: 'm4', key: 'R',     label: 'Feather Vortex',icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.4,  cost: 14, dmg: 31, color: '#7dd3fc', desc: 'Swirling blizzard feather cyclone!' },
        { id: 'm5', key: 'F',     label: 'Aurora Dive',   icon: '✨', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 68, color: '#2dd4bf', desc: 'Northern lights celestial nova!' }
      ]
    },
    {
      id: 'toucan', name: 'Jungle Toucan', icon: '🦜', title: 'Tropical Sky Striker', isBird: true,
      desc: 'Vibrant rainforest flyer with a giant rainbow beak & agile Sky Kingdom loops!',
      baseCoat: '#18181b', belly: '#facc15', earCol: '#f97316',
      stats: { hp: 102, speed: 1.25, atk: 1.14 }, perk: '🪽 TRUE FLIGHT · +30% Energy Regen',
      moves: [
        { id: 'm1', key: 'Space', label: 'Beak Snap',     icon: '🦜', kind: 'melee',  unlockLvl: 1, cd: 0.34, cost: 3,  dmg: 24, color: '#fb923c', desc: 'Heavy tropical beak slam!' },
        { id: 'm2', key: 'Q',     label: 'Canopy Dash',   icon: '🌿', kind: 'lunge',  unlockLvl: 2, cd: 1.75, cost: 8,  dmg: 40, color: '#4ade80', desc: 'Darting rainforest jet-swoop!' },
        { id: 'm3', key: 'E',     label: 'Jungle Squawk', icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.4,  cost: 11, dmg: 25, rad: 230, color: '#facc15', desc: 'Booming canopy squawk shockwave!' },
        { id: 'm4', key: 'R',     label: 'Rainbow Spin',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.2,  cost: 14, dmg: 30, color: '#f43f5e', desc: 'Prismatic feather tornado!' },
        { id: 'm5', key: 'F',     label: 'Monsoon Gale',  icon: '🌈', kind: 'surge',  unlockLvl: 5, cd: 7.8,  cost: 18, dmg: 64, color: '#22c55e', desc: 'Tropical storm super-surge!' }
      ]
    },
    {
      id: 'falcon', name: 'Peregrine Falcon', icon: '🦅', title: 'Supersonic Sky Jet', isBird: true,
      desc: 'Fastest animal on Earth! Rocket-dive from the Sky Kingdom at Mach speed!',
      baseCoat: '#475569', belly: '#f1f5f9', earCol: '#1e293b',
      stats: { hp: 98, speed: 1.32, atk: 1.22 }, perk: '🪽 FASTEST FLIER · Supersonic Dive',
      moves: [
        { id: 'm1', key: 'Space', label: 'Razor Talon',   icon: '⚔️', kind: 'melee',  unlockLvl: 1, cd: 0.32, cost: 4,  dmg: 26, color: '#38bdf8', desc: 'Lightning-fast falcon strike!' },
        { id: 'm2', key: 'Q',     label: 'Mach Dive',     icon: '💨', kind: 'lunge',  unlockLvl: 2, cd: 1.65, cost: 9,  dmg: 48, color: '#0ea5e9', desc: 'Supersonic rocket swoop!' },
        { id: 'm3', key: 'E',     label: 'Sonic Boom',    icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.4,  cost: 12, dmg: 29, rad: 250, color: '#60a5fa', desc: 'Sound-barrier shockwave blast!' },
        { id: 'm4', key: 'R',     label: 'Jet Cyclone',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.1,  cost: 14, dmg: 33, color: '#0284c7', desc: 'Turbo slipstream spiral!' },
        { id: 'm5', key: 'F',     label: 'Sky Sovereign', icon: '⚡', kind: 'surge',  unlockLvl: 5, cd: 7.8,  cost: 19, dmg: 70, color: '#facc15', desc: 'Apex sky-king overdrive!' }
      ]
    },
    {
      id: 'phoenix', name: 'Solar Phoenix', icon: '🔥', title: 'Volcanic Flame Bird', isBird: true,
      desc: 'Mythic firebird of the Volcanic Badlands & Sky Kingdom with blazing flame wings!',
      baseCoat: '#dc2626', belly: '#facc15', earCol: '#f97316',
      stats: { hp: 118, speed: 1.26, atk: 1.26 }, perk: '🪽 TRUE FLIGHT · Blazing Fire Nova',
      moves: [
        { id: 'm1', key: 'Space', label: 'Ember Claw',    icon: '🔥', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 28, color: '#f97316', desc: 'Scorching flame talon slash!' },
        { id: 'm2', key: 'Q',     label: 'Flame Swoop',   icon: '☄️', kind: 'lunge',  unlockLvl: 2, cd: 1.85, cost: 9,  dmg: 48, color: '#ef4444', desc: 'Meteor dive wreathed in fire!' },
        { id: 'm3', key: 'E',     label: 'Solar Flare',   icon: '☀️', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 13, dmg: 32, rad: 250, color: '#facc15', desc: 'Blinding solar ring blasts foes!' },
        { id: 'm4', key: 'R',     label: 'Fire Tornado',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 35, color: '#f97316', desc: 'Incinerating wildfire vortex!' },
        { id: 'm5', key: 'F',     label: 'Supernova',     icon: '💥', kind: 'surge',  unlockLvl: 5, cd: 8.4,  cost: 20, dmg: 76, color: '#fbbf24', desc: 'Legendary phoenix rebirth burst!' }
      ]
    },
    {
      id: 'lion', name: 'Golden Lion', icon: '🦁', title: 'Canyon King', canPounce: true, pounceMax: 35,
      desc: 'Mighty maned predator with chargeable Pounce (35m) & earth-shaking roars!',
      baseCoat: '#d97706', belly: '#fef3c7', earCol: '#78350f',
      stats: { hp: 145, speed: 1.14, atk: 1.26 }, perk: '⚡ CHARGE POUNCE (35m) · 145 HP',
      moves: [
        { id: 'm1', key: 'Space', label: 'Lion Mauler',   icon: '🐾', kind: 'melee',  unlockLvl: 1, cd: 0.40, cost: 4,  dmg: 29, color: '#f59e0b', desc: 'Crushing heavy lion paw strike!' },
        { id: 'm2', key: 'Q',     label: 'Savanna Leap',  icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 2.0,  cost: 10, dmg: 47, color: '#fbbf24', desc: 'Mighty golden canyon pounce!' },
        { id: 'm3', key: 'E',     label: "King's Roar",   icon: '🦁', kind: 'nova',   unlockLvl: 3, cd: 3.8,  cost: 13, dmg: 32, rad: 260, color: '#f97316', desc: 'Thunderous roar stuns all nearby foes!' },
        { id: 'm4', key: 'R',     label: 'Mane Cyclone',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.6,  cost: 15, dmg: 34, color: '#d97706', desc: 'Golden storm claw flurry!' },
        { id: 'm5', key: 'F',     label: 'Pride Overdrive',icon: '👑', kind: 'surge',  unlockLvl: 5, cd: 8.4,  cost: 20, dmg: 72, color: '#eab308', desc: 'Royal predator aura & mega nova!' }
      ]
    },
    {
      id: 'stag', name: 'Forest Stag', icon: '🦌', title: 'Antlered Sprinter', canPounce: true, pounceMax: 33,
      desc: 'Graceful woodland elk with chargeable Spirit Leap (33m), antlers & blazing speed!',
      baseCoat: '#92400e', belly: '#fde68a', earCol: '#451a03',
      stats: { hp: 135, speed: 1.24, atk: 1.15 }, perk: '⚡ CHARGE POUNCE (33m) · +24% Sprint',
      moves: [
        { id: 'm1', key: 'Space', label: 'Antler Gore',   icon: '🦌', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 25, color: '#4ade80', desc: 'Sweeping branching-antler strike!' },
        { id: 'm2', key: 'Q',     label: 'Forest Charge', icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 44, color: '#22c55e', desc: 'Unstoppable woodland bull-charge!' },
        { id: 'm3', key: 'E',     label: 'Timber Stomp',  icon: '🌿', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 28, rad: 235, color: '#84cc16', desc: 'Shockwave hoof stomp shakes the ground!' },
        { id: 'm4', key: 'R',     label: 'Horn Whirl',    icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.4,  cost: 14, dmg: 31, color: '#10b981', desc: 'Spinning antler windstorm!' },
        { id: 'm5', key: 'F',     label: 'Spirit Stampede',icon: '🌸', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 19, dmg: 68, color: '#f472b6', desc: 'Sakura forest guardian overdrive!' }
      ]
    },
    {
      id: 'dolphin', name: 'Dolphin', icon: '🐬', title: 'Ocean Sonar Speedster', isAquatic: true, isOceanOnly: true,
      desc: 'Fastest underwater diver! Shoots water jets & breathes infinitely in water — suffocates if stranded on land!',
      baseCoat: '#38bdf8', belly: '#e0f2fe', earCol: '#0284c7',
      stats: { hp: 125, speed: 1.24, atk: 1.15 }, perk: '🌊 OCEAN ONLY · 💦 Water Jet · Fastest Swim',
      moves: [
        { id: 'm1', key: 'Space', label: 'Tail Whip',     icon: '🐬', kind: 'melee',  unlockLvl: 1, cd: 0.34, cost: 4,  dmg: 25, color: '#38bdf8', desc: 'Lightning underwater fluke slap!' },
        { id: 'm2', key: 'Q',     label: 'Aqua Torpedo',  icon: '🌊', kind: 'lunge',  unlockLvl: 2, cd: 1.75, cost: 9,  dmg: 44, color: '#0ea5e9', desc: 'Jet-speed deep-sea torpedo lunge!' },
        { id: 'm3', key: 'E',     label: 'Sonar Echo',    icon: '📡', kind: 'nova',   unlockLvl: 3, cd: 3.4,  cost: 12, dmg: 28, rad: 255, color: '#22d3ee', desc: 'Underwater sonar pulse stuns sea foes!' },
        { id: 'm4', key: 'R',     label: 'Hydro Spiral',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.2,  cost: 14, dmg: 32, color: '#06b6d4', desc: 'Spinning corkscrew water vortex!' },
        { id: 'm5', key: 'F',     label: 'Ocean Surge',   icon: '🌊', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 68, color: '#0284c7', desc: 'Colossal ocean-wave shockwave!' }
      ]
    },
    {
      id: 'shark', name: 'Great White Shark', icon: '🦈', title: 'Abyssal Apex Predator', isAquatic: true, isOceanOnly: true,
      desc: 'Colossal deep-sea hunter! Shoots water blasts & rules the ocean — must stay in water or suffocates on land!',
      baseCoat: '#64748b', belly: '#f8fafc', earCol: '#334155',
      stats: { hp: 160, speed: 1.18, atk: 1.30 }, perk: '🌊 OCEAN ONLY · 💦 Water Jet · Apex Bite',
      moves: [
        { id: 'm1', key: 'Space', label: 'Jaws Chomp',    icon: '🦈', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 32, color: '#94a3b8', desc: 'Crushing Great White bite!' },
        { id: 'm2', key: 'Q',     label: 'Torpedo Bite',  icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 10, dmg: 52, color: '#38bdf8', desc: 'High-speed underwater shark charge!' },
        { id: 'm3', key: 'E',     label: 'Fin Quake',     icon: '🌊', kind: 'nova',   unlockLvl: 3, cd: 3.7,  cost: 13, dmg: 32, rad: 245, color: '#0ea5e9', desc: 'Shockwave tail slam rocks the reef!' },
        { id: 'm4', key: 'R',     label: 'Maelstrom Spin',icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.6,  cost: 16, dmg: 38, color: '#0284c7', desc: 'Sharknado spinning jaw frenzy!' },
        { id: 'm5', key: 'F',     label: 'Megalodon Fury',icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 78, color: '#ef4444', desc: 'Ancient ocean-king apex surge!' }
      ]
    },
    {
      id: 'turtle', name: 'Sea Turtle', icon: '🐢', title: 'Armored Reef Diver', isAquatic: true, isOceanOnly: true,
      desc: 'Ancient armored ocean voyager! Shoots water jets & rules the sea — suffocates if left too long on dry land!',
      baseCoat: '#15803d', belly: '#fde68a', earCol: '#14532d',
      stats: { hp: 175, speed: 1.06, atk: 1.14 }, perk: '🌊 OCEAN ONLY · 💦 Water Jet · 175 HP',
      moves: [
        { id: 'm1', key: 'Space', label: 'Shell Bash',    icon: '🐢', kind: 'melee',  unlockLvl: 1, cd: 0.42, cost: 4,  dmg: 26, color: '#4ade80', desc: 'Heavy armored carapace slam!' },
        { id: 'm2', key: 'Q',     label: 'Current Dash',  icon: '🌊', kind: 'lunge',  unlockLvl: 2, cd: 2.0,  cost: 9,  dmg: 42, color: '#22c55e', desc: 'Rides the ocean jetstream forward!' },
        { id: 'm3', key: 'E',     label: 'Bubble Pulse',  icon: '🫧', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 28, rad: 240, color: '#38bdf8', desc: 'Giant bubble wave knocks foes away!' },
        { id: 'm4', key: 'R',     label: 'Reef Spin',     icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 34, color: '#10b981', desc: 'Invincible spinning armored shell!' },
        { id: 'm5', key: 'F',     label: 'Tidal Titan',   icon: '🌊', kind: 'surge',  unlockLvl: 5, cd: 8.4,  cost: 20, dmg: 70, color: '#0ea5e9', desc: 'Unbreakable deep-sea guardian aura!' }
      ]
    },
    {
      id: 'octopus', name: 'Deep Octopus', icon: '🐙', title: 'Abyssal Ink Trickster', isAquatic: true, isOceanOnly: true,
      desc: 'Eight-armed ocean master! Fires pressurized water jets & ink clouds — suffocates if stranded on dry land!',
      baseCoat: '#9333ea', belly: '#e9d5ff', earCol: '#581c87',
      stats: { hp: 132, speed: 1.18, atk: 1.20 }, perk: '🌊 OCEAN ONLY · 💦 Water Jet · Ink Stun',
      moves: [
        { id: 'm1', key: 'Space', label: 'Tentacle Whip', icon: '🐙', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 27, color: '#c084fc', desc: 'Multi-arm tentacle lash!' },
        { id: 'm2', key: 'Q',     label: 'Jet Propulsion',icon: '💨', kind: 'lunge',  unlockLvl: 2, cd: 1.85, cost: 9,  dmg: 44, color: '#a855f7', desc: 'Rocket-jet underwater propulsion dash!' },
        { id: 'm3', key: 'E',     label: 'Ink Cloud',     icon: '🖤', kind: 'nova',   unlockLvl: 3, cd: 3.5,  cost: 12, dmg: 29, rad: 255, color: '#7e22ce', desc: 'Huge ink blast stuns nearby predators!' },
        { id: 'm4', key: 'R',     label: 'Kraken Whirl',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.4,  cost: 15, dmg: 34, color: '#a855f7', desc: '8-tentacle spinning reef storm!' },
        { id: 'm5', key: 'F',     label: 'Abyssal Surge', icon: '🌊', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 72, color: '#9333ea', desc: 'Summons ancient Kraken power!' }
      ]
    },
    {
      id: 'tiger', name: 'Bengal Tiger', icon: '🐯', title: 'Striped Jungle Titan', canPounce: true, pounceMax: 37,
      desc: 'Fierce orange-and-black striped apex cat with massive 37m Pounce & roaring claw power!',
      baseCoat: '#f97316', belly: '#fef3c7', earCol: '#18181b',
      stats: { hp: 142, speed: 1.18, atk: 1.28 }, perk: '⚡ CHARGE POUNCE (37m) · +28% Attack',
      moves: [
        { id: 'm1', key: 'Space', label: 'Tiger Slash',   icon: '🐯', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 30, color: '#f97316', desc: 'Rending striped-tiger claw slash!' },
        { id: 'm2', key: 'Q',     label: 'Ambush Pounce', icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 48, color: '#facc15', desc: 'Explosive jungle leap strike!' },
        { id: 'm3', key: 'E',     label: 'Thunder Roar',  icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.7,  cost: 13, dmg: 30, rad: 255, color: '#ea580c', desc: 'Jungle-shaking roar stuns predators!' },
        { id: 'm4', key: 'R',     label: 'Stripe Storm',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 35, color: '#f59e0b', desc: 'Blazing tiger-claw whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Apex Emperor',  icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.3,  cost: 20, dmg: 74, color: '#dc2626', desc: 'Ultimate Bengal Tiger overdrive!' }
      ]
    },
    {
      id: 'cheetah', name: 'Cheetah', icon: '🐆', title: 'Fastest Land Sprinter', canPounce: true, pounceMax: 40,
      desc: 'Fastest land animal on Earth! 132% top speed & record-breaking 40m chargeable Pounce!',
      baseCoat: '#facc15', belly: '#fef9c3', earCol: '#451a03',
      stats: { hp: 102, speed: 1.32, atk: 1.18 }, perk: '⚡ 40m MAX POUNCE · Fastest Land Runner',
      moves: [
        { id: 'm1', key: 'Space', label: 'Flash Claw',    icon: '⚡', kind: 'melee',  unlockLvl: 1, cd: 0.30, cost: 3,  dmg: 24, color: '#facc15', desc: 'Supersonic rapid swipe!' },
        { id: 'm2', key: 'Q',     label: 'Nitro Sprint',  icon: '💨', kind: 'lunge',  unlockLvl: 2, cd: 1.55, cost: 8,  dmg: 44, color: '#38bdf8', desc: 'Mach-speed savanna dash!' },
        { id: 'm3', key: 'E',     label: 'Sonic Chirp',   icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.2,  cost: 11, dmg: 25, rad: 225, color: '#eab308', desc: 'Shockwave dash-brake stuns foes!' },
        { id: 'm4', key: 'R',     label: 'Dust Devil',    icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.0,  cost: 14, dmg: 32, color: '#f59e0b', desc: 'High-speed savanna tornado!' },
        { id: 'm5', key: 'F',     label: 'Warp Blitz',    icon: '⚡', kind: 'surge',  unlockLvl: 5, cd: 7.6,  cost: 19, dmg: 68, color: '#facc15', desc: 'Lightning-fast golden overdrive!' }
      ]
    },
    {
      id: 'snowleopard', name: 'Snow Leopard', icon: '❄️', title: 'Ghost of the Peaks', canPounce: true, pounceMax: 36,
      desc: 'Stealthy Arctic mountain stalker with frost-spotted fur & 36m glacial Pounce leaps!',
      baseCoat: '#cbd5e1', belly: '#ffffff', earCol: '#475569',
      stats: { hp: 118, speed: 1.22, atk: 1.22 }, perk: '⚡ CHARGE POUNCE (36m) · Frost Crit',
      moves: [
        { id: 'm1', key: 'Space', label: 'Ice Claw',      icon: '❄️', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 27, color: '#7dd3fc', desc: 'Razor frost-tipped swipe!' },
        { id: 'm2', key: 'Q',     label: 'Peak Pounce',   icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.85, cost: 9,  dmg: 46, color: '#38bdf8', desc: 'Soaring alpine cliff leap!' },
        { id: 'm3', key: 'E',     label: 'Frost Snarl',   icon: '🧊', kind: 'nova',   unlockLvl: 3, cd: 3.5,  cost: 12, dmg: 28, rad: 235, color: '#bae6fd', desc: 'Chilling blast freezes attackers!' },
        { id: 'm4', key: 'R',     label: 'Flurry Spin',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.3,  cost: 15, dmg: 33, color: '#60a5fa', desc: 'Swirling mountain snowstorm!' },
        { id: 'm5', key: 'F',     label: 'Glacier Ghost', icon: '❄️', kind: 'surge',  unlockLvl: 5, cd: 8.1,  cost: 20, dmg: 70, color: '#0ea5e9', desc: 'Legendary alpine phantom surge!' }
      ]
    },
    {
      id: 'kangaroo', name: 'Kangaroo', icon: '🦘', title: 'Outback Mega-Bouncer', canPounce: true, pounceMax: 39,
      desc: 'Spring-loaded desert boxer with towering 39m super-hops & knockout Drop-Kicks!',
      baseCoat: '#b45309', belly: '#fde68a', earCol: '#78350f',
      stats: { hp: 132, speed: 1.22, atk: 1.20 }, perk: '⚡ 39m MEGA HOP · Heavy Kick KO',
      moves: [
        { id: 'm1', key: 'Space', label: 'Boxing Jab',    icon: '🥊', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 26, color: '#facc15', desc: 'One-two kangaroo boxing combo!' },
        { id: 'm2', key: 'Q',     label: 'Drop Kick',     icon: '🦘', kind: 'lunge',  unlockLvl: 2, cd: 1.8,  cost: 9,  dmg: 46, color: '#f97316', desc: 'Flying twin-foot drop-kick lunge!' },
        { id: 'm3', key: 'E',     label: 'Outback Stomp', icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 29, rad: 240, color: '#d97706', desc: 'Seismic landing shockwave!' },
        { id: 'm4', key: 'R',     label: 'Tail Whipspin', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.4,  cost: 14, dmg: 32, color: '#eab308', desc: 'Balanced on tail for a 360° kick spin!' },
        { id: 'm5', key: 'F',     label: 'Red Dust Fury', icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 70, color: '#ea580c', desc: 'Outback champion mega-nova!' }
      ]
    },
    {
      id: 'gorilla', name: 'Silverback Gorilla', icon: '🦍', title: 'Jungle Brawler King', canPounce: true, pounceMax: 26,
      desc: 'Colossal 170-HP muscular titan with chest-beating shockwaves & chargeable 26m Ground Slam!',
      baseCoat: '#27272a', belly: '#94a3b8', earCol: '#18181b',
      stats: { hp: 170, speed: 1.06, atk: 1.30 }, perk: '⚡ SLAM POUNCE (26m) · 170 HP',
      moves: [
        { id: 'm1', key: 'Space', label: 'Titan Smash',   icon: '🦍', kind: 'melee',  unlockLvl: 1, cd: 0.44, cost: 4,  dmg: 32, color: '#a855f7', desc: 'Bone-rattling silverback fist smash!' },
        { id: 'm2', key: 'Q',     label: 'Knuckle Charge',icon: '💥', kind: 'lunge',  unlockLvl: 2, cd: 2.1,  cost: 10, dmg: 50, color: '#f97316', desc: 'Unstoppable barrel-chest rush!' },
        { id: 'm3', key: 'E',     label: 'Chest Drum',    icon: '🥁', kind: 'nova',   unlockLvl: 3, cd: 3.8,  cost: 13, dmg: 34, rad: 265, color: '#facc15', desc: 'Booming silverback beat knocks everyone back!' },
        { id: 'm4', key: 'R',     label: 'Kong Cyclone',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 16, dmg: 36, color: '#ef4444', desc: 'Twin-arm spinning smash hurricane!' },
        { id: 'm5', key: 'F',     label: 'King of Jungle',icon: '👑', kind: 'surge',  unlockLvl: 5, cd: 8.6,  cost: 20, dmg: 78, color: '#eab308', desc: 'Earthquake mega-slam overdrive!' }
      ]
    },
    {
      id: 'rabbit', name: 'Shadow Hare', icon: '🐇', title: 'Turbo Meadow Hopper', canPounce: true, pounceMax: 32,
      desc: 'Hyper-agile long-eared speedster with 32m springy Pounce & rapid cooldown hops!',
      baseCoat: '#e7e5e4', belly: '#ffffff', earCol: '#fda4af',
      stats: { hp: 96, speed: 1.28, atk: 1.10 }, perk: '⚡ CHARGE POUNCE (32m) · Ultra Agile',
      moves: [
        { id: 'm1', key: 'Space', label: 'Quick Kick',    icon: '🐇', kind: 'melee',  unlockLvl: 1, cd: 0.30, cost: 3,  dmg: 22, color: '#f472b6', desc: 'Rapid lucky-foot thump!' },
        { id: 'm2', key: 'Q',     label: 'Rocket Hop',    icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.55, cost: 8,  dmg: 38, color: '#38bdf8', desc: 'High-arcing spring dash!' },
        { id: 'm3', key: 'E',     label: 'Thump Quake',   icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.2,  cost: 11, dmg: 26, rad: 230, color: '#facc15', desc: 'Mighty hind-foot ground thump!' },
        { id: 'm4', key: 'R',     label: 'Cotton Tornado',icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 3.9,  cost: 13, dmg: 30, color: '#c084fc', desc: 'Dizzying turbo hop whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Moon Leap',     icon: '🌙', kind: 'surge',  unlockLvl: 5, cd: 7.5,  cost: 18, dmg: 64, color: '#818cf8', desc: 'Celestial speed-hare surge!' }
      ]
    },
    {
      id: 'elephant', name: 'Elephant', icon: '🐘', title: 'Colossal Trunk Titan',
      desc: 'Mightiest land giant (195 HP!) with sculpted 3D Trunk, Ivory Tusks & Earthquake Stomp!',
      baseCoat: '#64748b', belly: '#94a3b8', earCol: '#475569',
      stats: { hp: 195, speed: 0.96, atk: 1.32 }, perk: '🐘 195 MAX HP · Massive Trunk Smash',
      moves: [
        { id: 'm1', key: 'Space', label: 'Trunk Slam',    icon: '🐘', kind: 'melee',  unlockLvl: 1, cd: 0.48, cost: 4,  dmg: 34, color: '#94a3b8', desc: 'Heavy ivory tusk & trunk wallop!' },
        { id: 'm2', key: 'Q',     label: 'Stampede Rush', icon: '💥', kind: 'lunge',  unlockLvl: 2, cd: 2.3,  cost: 10, dmg: 54, color: '#f59e0b', desc: 'Unstoppable 6-ton bull charge!' },
        { id: 'm3', key: 'E',     label: 'Trumpet Blast', icon: '🎺', kind: 'nova',   unlockLvl: 3, cd: 3.9,  cost: 13, dmg: 36, rad: 280, color: '#38bdf8', desc: 'Ear-splitting trumpet shockwave!' },
        { id: 'm4', key: 'R',     label: 'Ivory Cyclone', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 5.0,  cost: 16, dmg: 38, color: '#eab308', desc: 'Giant spinning tusk sweep!' },
        { id: 'm5', key: 'F',     label: 'Earthquake',    icon: '🌋', kind: 'surge',  unlockLvl: 5, cd: 8.8,  cost: 20, dmg: 82, color: '#f97316', desc: 'Tectonic titan stomp nova!' }
      ]
    },
    {
      id: 'rhino', name: 'Armored Rhino', icon: '🦏', title: 'Horned Living Tank',
      desc: 'Unstoppable 185-HP armored juggernaut with twin 3D nose horns & shattering Horn Charge!',
      baseCoat: '#57534e', belly: '#a8a29e', earCol: '#292524',
      stats: { hp: 185, speed: 1.04, atk: 1.30 }, perk: '🦏 185 HP · Armored Horn Charge',
      moves: [
        { id: 'm1', key: 'Space', label: 'Horn Uppercut', icon: '🦏', kind: 'melee',  unlockLvl: 1, cd: 0.44, cost: 4,  dmg: 32, color: '#d6d3d1', desc: 'Launches foes skyward on your horn!' },
        { id: 'm2', key: 'Q',     label: 'Juggernaut Ram',icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 2.1,  cost: 10, dmg: 54, color: '#f97316', desc: 'Armored bulldozer ramming charge!' },
        { id: 'm3', key: 'E',     label: 'Boulder Stomp', icon: '🪨', kind: 'nova',   unlockLvl: 3, cd: 3.8,  cost: 13, dmg: 35, rad: 255, color: '#a8a29e', desc: 'Cracks the earth with shockwaves!' },
        { id: 'm4', key: 'R',     label: 'Steel Spin',    icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 16, dmg: 36, color: '#facc15', desc: 'Armored drill-horn whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Titan Crash',   icon: '💥', kind: 'surge',  unlockLvl: 5, cd: 8.6,  cost: 20, dmg: 80, color: '#ef4444', desc: 'Shattering savanna tank nova!' }
      ]
    },
    {
      id: 'giraffe', name: 'Giraffe', icon: '🦒', title: 'Sky-Neck Lookout',
      desc: 'Towering spotted giant with a sky-high 3D neck, huge reach & sweeping Neck Whip!',
      baseCoat: '#f59e0b', belly: '#fef3c7', earCol: '#78350f',
      stats: { hp: 148, speed: 1.18, atk: 1.16 }, perk: '🦒 TALLEST ANIMAL · Huge Sweeping Reach',
      moves: [
        { id: 'm1', key: 'Space', label: 'Neck Whip',     icon: '🦒', kind: 'melee',  unlockLvl: 1, cd: 0.40, cost: 4,  dmg: 27, color: '#fbbf24', desc: 'Long-range sweeping headbutt!' },
        { id: 'm2', key: 'Q',     label: 'Strider Gallop',icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 44, color: '#f59e0b', desc: 'Giant-stride savanna sprint!' },
        { id: 'm3', key: 'E',     label: 'High Stomp',    icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.7,  cost: 12, dmg: 30, rad: 250, color: '#eab308', desc: 'Towering hoof stomp knocks foes back!' },
        { id: 'm4', key: 'R',     label: 'Canopy Spin',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 33, color: '#84cc16', desc: 'Sweeping treetop whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Sun Strider',   icon: '☀️', kind: 'surge',  unlockLvl: 5, cd: 8.2,  cost: 20, dmg: 70, color: '#facc15', desc: 'Radiant savanna giant aura!' }
      ]
    },
    {
      id: 'panda', name: 'Giant Panda', icon: '🐼', title: 'Kung-Fu Bamboo Master',
      desc: 'Heavy black-and-white Bamboo Forest champion with Belly Bounce & Rolling Smash!',
      baseCoat: '#f8fafc', belly: '#ffffff', earCol: '#18181b',
      stats: { hp: 158, speed: 1.04, atk: 1.22 }, perk: '🐼 158 HP · +30% Meat Heal',
      moves: [
        { id: 'm1', key: 'Space', label: 'Kung-Fu Palm',  icon: '🐼', kind: 'melee',  unlockLvl: 1, cd: 0.40, cost: 4,  dmg: 28, color: '#4ade80', desc: 'Powerful bamboo-master palm strike!' },
        { id: 'm2', key: 'Q',     label: 'Panda Roll',    icon: '⚫', kind: 'lunge',  unlockLvl: 2, cd: 1.95, cost: 9,  dmg: 46, color: '#22c55e', desc: 'Tuck & bowl straight through enemies!' },
        { id: 'm3', key: 'E',     label: 'Belly Bounce',  icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 12, dmg: 31, rad: 245, color: '#facc15', desc: 'Bouncy seismic belly slam!' },
        { id: 'm4', key: 'R',     label: 'Wuxi Spin',     icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 34, color: '#10b981', desc: 'Unstoppable martial-arts cyclone!' },
        { id: 'm5', key: 'F',     label: 'Dragon Warrior',icon: '🐉', kind: 'surge',  unlockLvl: 5, cd: 8.4,  cost: 20, dmg: 74, color: '#eab308', desc: 'Golden bamboo chi explosion!' }
      ]
    },
    {
      id: 'zebra', name: 'Thunder Zebra', icon: '🦓', title: 'Dazzle-Stripe Sprinter',
      desc: 'Blazing black-and-white striped racer with dazzling speed & twin Hoof Kick!',
      baseCoat: '#f8fafc', belly: '#ffffff', earCol: '#18181b',
      stats: { hp: 126, speed: 1.26, atk: 1.15 }, perk: '🦓 +26% Speed · Dazzle Kick',
      moves: [
        { id: 'm1', key: 'Space', label: 'Hoof Kick',     icon: '🦓', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 26, color: '#38bdf8', desc: 'Snappy twin-hoof back kick!' },
        { id: 'm2', key: 'Q',     label: 'Stripe Bolt',   icon: '⚡', kind: 'lunge',  unlockLvl: 2, cd: 1.75, cost: 9,  dmg: 43, color: '#facc15', desc: 'Blinding gallop dash!' },
        { id: 'm3', key: 'E',     label: 'Dazzle Flash',  icon: '✨', kind: 'nova',   unlockLvl: 3, cd: 3.4,  cost: 12, dmg: 27, rad: 235, color: '#e2e8f0', desc: 'Hypnotic stripe burst stuns foes!' },
        { id: 'm4', key: 'R',     label: 'Gallop Storm',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.2,  cost: 14, dmg: 31, color: '#38bdf8', desc: 'Spinning hoof whirlwind!' },
        { id: 'm5', key: 'F',     label: 'Thunder Herd',  icon: '⚡', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 68, color: '#60a5fa', desc: 'Electric stampede surge!' }
      ]
    },
    {
      id: 'hawk', name: 'Red-Tail Hawk', icon: '🦅', title: 'Canyon Wing Hunter', isBird: true,
      desc: 'Sharp-eyed canyon raptor that rules the high thermals & dives from the Sky Kingdom!',
      baseCoat: '#b45309', belly: '#fef3c7', earCol: '#7f1d1d',
      stats: { hp: 108, speed: 1.26, atk: 1.20 }, perk: '🪽 TRUE FLIGHT · High Canyon Dive',
      moves: [
        { id: 'm1', key: 'Space', label: 'Hawk Claw',     icon: '🦅', kind: 'melee',  unlockLvl: 1, cd: 0.34, cost: 4,  dmg: 26, color: '#f97316', desc: 'Keen canyon talon strike!' },
        { id: 'm2', key: 'Q',     label: 'Thermal Dive',  icon: '💨', kind: 'lunge',  unlockLvl: 2, cd: 1.75, cost: 9,  dmg: 45, color: '#ef4444', desc: 'Blistering canyon swoop!' },
        { id: 'm3', key: 'E',     label: 'Raptor Cry',    icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.5,  cost: 12, dmg: 28, rad: 240, color: '#facc15', desc: 'Piercing sky cry stuns prey!' },
        { id: 'm4', key: 'R',     label: 'Red Cyclone',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.2,  cost: 14, dmg: 32, color: '#dc2626', desc: 'Crimson feather storm!' },
        { id: 'm5', key: 'F',     label: 'Apex Raptor',   icon: '🔥', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 70, color: '#f97316', desc: 'Sky-king crimson overdrive!' }
      ]
    },
    {
      id: 'parrot', name: 'Scarlet Macaw', icon: '🦜', title: 'Rainbow Sky Acrobat', isBird: true,
      desc: 'Bright scarlet, blue & gold tropical flyer with supersonic squawks & rapid sky loops!',
      baseCoat: '#ef4444', belly: '#facc15', earCol: '#2563eb',
      stats: { hp: 104, speed: 1.27, atk: 1.15 }, perk: '🪽 TRUE FLIGHT · Fast Sky Loops',
      moves: [
        { id: 'm1', key: 'Space', label: 'Macaw Peck',    icon: '🦜', kind: 'melee',  unlockLvl: 1, cd: 0.32, cost: 3,  dmg: 24, color: '#ef4444', desc: 'Snappy scarlet beak strike!' },
        { id: 'm2', key: 'Q',     label: 'Prism Swoop',   icon: '🌈', kind: 'lunge',  unlockLvl: 2, cd: 1.7,  cost: 8,  dmg: 42, color: '#38bdf8', desc: 'Dazzling rainbow sky dash!' },
        { id: 'm3', key: 'E',     label: 'Mega Squawk',   icon: '🔊', kind: 'nova',   unlockLvl: 3, cd: 3.3,  cost: 11, dmg: 27, rad: 245, color: '#facc15', desc: 'Echoing jungle squawk blast!' },
        { id: 'm4', key: 'R',     label: 'Tropical Spin', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.1,  cost: 14, dmg: 31, color: '#22c55e', desc: 'Vibrant color tornado!' },
        { id: 'm5', key: 'F',     label: 'Carnival Gale', icon: '✨', kind: 'surge',  unlockLvl: 5, cd: 7.8,  cost: 18, dmg: 66, color: '#ec4899', desc: 'Rainbow hurricane burst!' }
      ]
    },
    {
      id: 'dragon', name: 'Sky Drake', icon: '🐉', title: 'Winged Sky-Kingdom Dragon', isBird: true,
      desc: 'Legendary horned flying dragon with glowing flame wings & massive Sky Kingdom dominance!',
      baseCoat: '#059669', belly: '#fde047', earCol: '#10b981',
      stats: { hp: 142, speed: 1.25, atk: 1.30 }, perk: '🪽 TRUE FLIGHT · Dragon Flame Nova',
      moves: [
        { id: 'm1', key: 'Space', label: 'Dragon Claw',   icon: '🐉', kind: 'melee',  unlockLvl: 1, cd: 0.38, cost: 4,  dmg: 30, color: '#4ade80', desc: 'Razor emerald drake slash!' },
        { id: 'm2', key: 'Q',     label: 'Meteor Swoop',  icon: '☄️', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: 50, color: '#f97316', desc: 'Blazing dragon sky-charge!' },
        { id: 'm3', key: 'E',     label: 'Flame Breath',  icon: '🔥', kind: 'nova',   unlockLvl: 3, cd: 3.6,  cost: 13, dmg: 34, rad: 265, color: '#ef4444', desc: 'Scorching dragon-fire ring!' },
        { id: 'm4', key: 'R',     label: 'Wing Tempest',  icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.5,  cost: 15, dmg: 36, color: '#10b981', desc: 'Colossal hurricane wing-spin!' },
        { id: 'm5', key: 'F',     label: 'Draco Nova',    icon: '💥', kind: 'surge',  unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 80, color: '#facc15', desc: 'Mythic sky-dragon explosion!' }
      ]
    },
    {
      id: 'orca', name: 'Orca Whale', icon: '🐋', title: 'Apex Ocean Leviathan', isAquatic: true, isOceanOnly: true,
      desc: 'Colossal 175-HP black-and-white ocean king! Fires massive Water Jets — suffocates on dry land!',
      baseCoat: '#0f172a', belly: '#f8fafc', earCol: '#1e293b',
      stats: { hp: 175, speed: 1.22, atk: 1.30 }, perk: '🌊 OCEAN ONLY · 💦 Water Jet · 175 HP',
      moves: [
        { id: 'm1', key: 'Space', label: 'Orca Chomp',    icon: '🐋', kind: 'melee',  unlockLvl: 1, cd: 0.40, cost: 4,  dmg: 32, color: '#38bdf8', desc: 'Apex killer-whale jaw slam!' },
        { id: 'm2', key: 'Q',     label: 'Breach Torpedo',icon: '🌊', kind: 'lunge',  unlockLvl: 2, cd: 1.9,  cost: 10, dmg: 52, color: '#0ea5e9', desc: 'Rocket breach charge through waves!' },
        { id: 'm3', key: 'E',     label: 'Wave Slam',     icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.7,  cost: 13, dmg: 34, rad: 265, color: '#0284c7', desc: 'Colossal fluke slam creates a tidal ring!' },
        { id: 'm4', key: 'R',     label: 'Pod Vortex',    icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.6,  cost: 16, dmg: 38, color: '#38bdf8', desc: 'Giant swirling ocean cyclone!' },
        { id: 'm5', key: 'F',     label: 'Leviathan Surge',icon: '🌊', kind: 'surge', unlockLvl: 5, cd: 8.5,  cost: 20, dmg: 80, color: '#0369a1', desc: 'Ultimate ruler of the deep sea!' }
      ]
    },
    {
      id: 'mantaray', name: 'Manta Ray', icon: '🌊', title: 'Gliding Ocean Wing', isAquatic: true, isOceanOnly: true,
      desc: 'Graceful wide-winged reef glider! Shoots pressurized Water Jets — must stay in water!',
      baseCoat: '#0369a1', belly: '#e0f2fe', earCol: '#0c4a6e',
      stats: { hp: 130, speed: 1.25, atk: 1.16 }, perk: '🌊 OCEAN ONLY · 💦 Water Jet · Wing Glide',
      moves: [
        { id: 'm1', key: 'Space', label: 'Wing Slap',     icon: '🌊', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 25, color: '#38bdf8', desc: 'Wide sweeping manta-wing strike!' },
        { id: 'm2', key: 'Q',     label: 'Jet Glide',     icon: '💨', kind: 'lunge',  unlockLvl: 2, cd: 1.75, cost: 9,  dmg: 43, color: '#22d3ee', desc: 'Silky high-speed reef torpedo glide!' },
        { id: 'm3', key: 'E',     label: 'Current Pulse', icon: '⚡', kind: 'nova',   unlockLvl: 3, cd: 3.4,  cost: 12, dmg: 28, rad: 250, color: '#06b6d4', desc: 'Electric reef current stuns predators!' },
        { id: 'm4', key: 'R',     label: 'Sting Cyclone', icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.3,  cost: 14, dmg: 32, color: '#0ea5e9', desc: 'Whirling ocean-wing spin!' },
        { id: 'm5', key: 'F',     label: 'Abyssal Glide', icon: '✨', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 70, color: '#38bdf8', desc: 'Bioluminescent reef-king surge!' }
      ]
    },
    {
      id: 'penguin', name: 'Emperor Penguin', icon: '🐧', title: 'Arctic Belly-Slider', isAquatic: true,
      desc: 'Amphibious Arctic diver! Thrives on BOTH ice/land & underwater, belly-slides & shoots Water Jets!',
      baseCoat: '#0f172a', belly: '#f8fafc', earCol: '#f59e0b',
      stats: { hp: 122, speed: 1.18, atk: 1.14 }, perk: '🫧 AMPHIBIOUS · 💦 Water Jet · Ice Slide',
      moves: [
        { id: 'm1', key: 'Space', label: 'Flipper Slap',  icon: '🐧', kind: 'melee',  unlockLvl: 1, cd: 0.36, cost: 4,  dmg: 24, color: '#38bdf8', desc: 'Snappy frosty flipper slap!' },
        { id: 'm2', key: 'Q',     label: 'Belly Rocket',  icon: '🧊', kind: 'lunge',  unlockLvl: 2, cd: 1.75, cost: 9,  dmg: 42, color: '#7dd3fc', desc: 'Turbo belly-slide torpedo!' },
        { id: 'm3', key: 'E',     label: 'Frost Honk',    icon: '❄️', kind: 'nova',   unlockLvl: 3, cd: 3.4,  cost: 12, dmg: 26, rad: 235, color: '#bae6fd', desc: 'Icy colony blast chills foes!' },
        { id: 'm4', key: 'R',     label: 'Ice Torpedo',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.2,  cost: 14, dmg: 31, color: '#0ea5e9', desc: 'Spinning arctic whirlpool!' },
        { id: 'm5', key: 'F',     label: 'Emperor Surge', icon: '👑', kind: 'surge',  unlockLvl: 5, cd: 8.0,  cost: 19, dmg: 68, color: '#facc15', desc: 'Royal Antarctic blizzard burst!' }
      ]
    },
    {
      id: 'hippo', name: 'River Hippo', icon: '🦛', title: 'Armored River Colossus', isAquatic: true,
      desc: 'Colossal 185-HP amphibious river tank! Walks on land, dives deep without drowning & shoots Water Jets!',
      baseCoat: '#6b7280', belly: '#d1d5db', earCol: '#4b5563',
      stats: { hp: 185, speed: 1.04, atk: 1.28 }, perk: '🫧 AMPHIBIOUS · 💦 Water Jet · 185 HP',
      moves: [
        { id: 'm1', key: 'Space', label: 'Mega Chomp',    icon: '🦛', kind: 'melee',  unlockLvl: 1, cd: 0.44, cost: 4,  dmg: 32, color: '#a855f7', desc: 'Massive tusked river-king chomp!' },
        { id: 'm2', key: 'Q',     label: 'River Charge',  icon: '🌊', kind: 'lunge',  unlockLvl: 2, cd: 2.1,  cost: 10, dmg: 52, color: '#38bdf8', desc: 'Unstoppable amphibious bulldozer dash!' },
        { id: 'm3', key: 'E',     label: 'Splash Quake',  icon: '💥', kind: 'nova',   unlockLvl: 3, cd: 3.8,  cost: 13, dmg: 34, rad: 260, color: '#0ea5e9', desc: 'Colossal belly-flop tidal wave!' },
        { id: 'm4', key: 'R',     label: 'Hippo Whirl',   icon: '🌀', kind: 'spin',   unlockLvl: 4, cd: 4.8,  cost: 16, dmg: 36, color: '#818cf8', desc: 'Heavyweight river spin!' },
        { id: 'm5', key: 'F',     label: 'River Sovereign',icon: '👑', kind: 'surge', unlockLvl: 5, cd: 8.6,  cost: 20, dmg: 78, color: '#6366f1', desc: 'Ultimate river-titan shockwave!' }
      ]
    }
  ];

  const COAT_TINTS = [
    { name: 'Natural',  body: null,      belly: null },
    { name: 'Golden',   body: '#f59e0b', belly: '#fef3c7' },
    { name: 'Midnight', body: '#334155', belly: '#cbd5e1' },
    { name: 'Snowy',    body: '#e2e8f0', belly: '#ffffff' },
    { name: 'Cinnamon', body: '#c2410c', belly: '#ffedd5' },
    { name: 'Emerald',  body: '#10b981', belly: '#d1fae5' },
    { name: 'Cyber',    body: '#0ea5e9', belly: '#e0f2fe' }
  ];

  // Hostile & Wild NPC Animal Species per Biome (+ Mushroom, Bamboo, Floating Sky Kingdom & Underwater Ocean!)
  const WILD_SPECIES = {
    croc:     { name: 'Swamp Croc',     biome: 'jungle',   col: '#15803d', belly: '#bbf7d0', hp: 58,  dmg: 14, spd: 120, xp: 32, r: 24, hostile: true,  shape: 'croc' },
    viper:    { name: 'Jungle Viper',   biome: 'jungle',   col: '#84cc16', belly: '#ecfccb', hp: 40,  dmg: 12, spd: 150, xp: 24, r: 19, hostile: true,  shape: 'viper' },
    boar:     { name: 'Wild Boar',      biome: 'jungle',   col: '#78350f', belly: '#d6d3d1', hp: 64,  dmg: 16, spd: 132, xp: 34, r: 24, hostile: true,  shape: 'boar' },
    icewolf:  { name: 'Snow Wolf',      biome: 'arctic',   col: '#cbd5e1', belly: '#ffffff', hp: 54,  dmg: 14, spd: 156, xp: 32, r: 22, hostile: true,  shape: 'wolf' },
    grizzly:  { name: 'Frost Grizzly',  biome: 'arctic',   col: '#475569', belly: '#cbd5e1', hp: 84,  dmg: 19, spd: 114, xp: 45, r: 28, hostile: true,  shape: 'bear' },
    penguin:  { name: 'Rogue Penguin',  biome: 'arctic',   col: '#0f172a', belly: '#f8fafc', hp: 38,  dmg: 11, spd: 142, xp: 24, r: 19, hostile: true,  shape: 'penguin' },
    scorpion: { name: 'Giant Scorpion', biome: 'desert',   col: '#b91c1c', belly: '#fca5a5', hp: 60,  dmg: 16, spd: 136, xp: 35, r: 23, hostile: true,  shape: 'scorpion' },
    coyote:   { name: 'Desert Coyote',  biome: 'desert',   col: '#d97706', belly: '#fef3c7', hp: 48,  dmg: 13, spd: 160, xp: 28, r: 21, hostile: true,  shape: 'fox' },
    komodo:   { name: 'Sand Komodo',    biome: 'desert',   col: '#a16207', belly: '#fde047', hp: 74,  dmg: 17, spd: 120, xp: 40, r: 26, hostile: true,  shape: 'croc' },
    raccoon:  { name: 'Wild Raccoon',   biome: 'meadow',   col: '#52525b', belly: '#e4e4e7', hp: 42,  dmg: 11, spd: 138, xp: 24, r: 20, hostile: true,  shape: 'raccoon' },
    bunny:    { name: 'Meadow Bunny',   biome: 'meadow',   col: '#f5f5f4', belly: '#ffffff', hp: 22,  dmg: 0,  spd: 124, xp: 14, r: 15, hostile: false, shape: 'bunny' },
    sakura_fox:{ name: 'Sakura Kitsune',biome: 'sakura',   col: '#f472b6', belly: '#fff1f2', hp: 52,  dmg: 13, spd: 155, xp: 30, r: 21, hostile: true,  shape: 'fox' },
    sakura_stag:{ name: 'Blossom Stag', biome: 'sakura',   col: '#a16207', belly: '#fef3c7', hp: 56,  dmg: 12, spd: 145, xp: 32, r: 23, hostile: false, shape: 'stag' },
    lava_drake:{ name: 'Magma Komodo',  biome: 'volcano',  col: '#dc2626', belly: '#fb923c', hp: 82,  dmg: 20, spd: 135, xp: 44, r: 26, hostile: true,  shape: 'croc' },
    ember_lion:{ name: 'Obsidian Lion', biome: 'volcano',  col: '#991b1b', belly: '#facc15', hp: 78,  dmg: 19, spd: 148, xp: 42, r: 25, hostile: true,  shape: 'lion' },
    swamp_gator:{ name: 'Bog Alligator',biome: 'swamp',    col: '#166534', belly: '#86efac', hp: 70,  dmg: 17, spd: 124, xp: 38, r: 26, hostile: true,  shape: 'croc' },
    spore_boar:{ name: 'Glowing Spore Boar', biome: 'mushroom', col: '#a855f7', belly: '#2dd4bf', hp: 66, dmg: 16, spd: 138, xp: 36, r: 24, hostile: true, shape: 'boar' },
    glow_fox:  { name: 'Toadstool Fox', biome: 'mushroom', col: '#ec4899', belly: '#fef08a', hp: 50,  dmg: 13, spd: 158, xp: 30, r: 21, hostile: true,  shape: 'fox' },
    bamboo_panda:{ name: 'Bamboo Panda',biome: 'bamboo',   col: '#18181b', belly: '#ffffff', hp: 78,  dmg: 15, spd: 122, xp: 38, r: 26, hostile: false, shape: 'bear' },
    bamboo_tiger:{ name: 'Jade Tiger',  biome: 'bamboo',   col: '#ea580c', belly: '#fef3c7', hp: 72,  dmg: 18, spd: 154, xp: 40, r: 24, hostile: true,  shape: 'jaguar' },
    // Underwater Creatures (Swim in 3D inside Deep River & Coral Ocean!)
    reef_fish:  { name: 'Tropical Reef Fish', biome: 'ocean', col: '#f59e0b', belly: '#fef08a', hp: 24, dmg: 0,  spd: 135, xp: 16, r: 16, hostile: false, aquatic: true, shape: 'fish' },
    jellyfish:  { name: 'Electric Jellyfish', biome: 'ocean', col: '#ec4899', belly: '#38bdf8', hp: 44, dmg: 15, spd: 86,  xp: 28, r: 20, hostile: true,  aquatic: true, shape: 'jellyfish' },
    manta:      { name: 'Giant Manta Ray',    biome: 'ocean', col: '#0284c7', belly: '#e0f2fe', hp: 64, dmg: 12, spd: 145, xp: 34, r: 25, hostile: false, aquatic: true, shape: 'manta' },
    wild_shark: { name: 'Reef Shark',         biome: 'ocean', col: '#64748b', belly: '#f1f5f9', hp: 86, dmg: 20, spd: 155, xp: 46, r: 27, hostile: true,  aquatic: true, shape: 'shark' },
    sea_octopus:{ name: 'Deep Sea Octopus',   biome: 'ocean', col: '#7e22ce', belly: '#e9d5ff', hp: 74, dmg: 17, spd: 128, xp: 40, r: 24, hostile: true,  aquatic: true, shape: 'octopus' },
    sky_hawk:  { name: 'Sky Guard Hawk',biome: 'sky',      col: '#38bdf8', belly: '#f8fafc', hp: 56,  dmg: 14, spd: 165, xp: 36, r: 22, hostile: true,  flying: true, shape: 'falcon' },
    sky_owl:   { name: 'Cloud Owl',     biome: 'sky',      col: '#e0f2fe', belly: '#ffffff', hp: 46,  dmg: 0,  spd: 145, xp: 24, r: 20, hostile: false, flying: true, shape: 'owl' },
    boss_jungle: { name: '👑 KING JUNGLE TIGER', biome: 'jungle', col: '#f97316', belly: '#fef3c7', hp: 230, dmg: 24, spd: 150, xp: 145, r: 38, hostile: true, boss: true, shape: 'cat' },
    boss_arctic: { name: '👑 ARCTIC YETI BEAR',  biome: 'arctic', col: '#e0f2fe', belly: '#ffffff', hp: 270, dmg: 26, spd: 134, xp: 155, r: 42, hostile: true, boss: true, shape: 'bear' },
    boss_desert: { name: '👑 SCORPION EMPEROR',  biome: 'desert', col: '#dc2626', belly: '#fde047', hp: 250, dmg: 25, spd: 145, xp: 150, r: 40, hostile: true, boss: true, shape: 'scorpion' },
    boss_sky:    { name: '👑 SKY SOVEREIGN PHOENIX', biome: 'sky', col: '#f59e0b', belly: '#fef08a', hp: 260, dmg: 24, spd: 168, xp: 180, r: 40, hostile: true, boss: true, flying: true, shape: 'phoenix' },
    boss_ocean:  { name: '👑 KRAKEN LEVIATHAN',  biome: 'ocean', col: '#7c3aed', belly: '#38bdf8', hp: 290, dmg: 26, spd: 148, xp: 190, r: 44, hostile: true, boss: true, aquatic: true, shape: 'octopus' }
  };

  // =========================================================================
  // 3D CEL-SHADED CARTOON ANIMAL RENDERER (3D Volume + Same Illustrated Look!)
  // =========================================================================
  function drawAnimal(ctx, x, y, speciesId, opts = {}) {
    const sp = PLAYABLE.find(a => a.id === speciesId) || PLAYABLE[0];
    const tint = opts.tintIdx ? COAT_TINTS[opts.tintIdx] : null;
    const body = opts.bodyCol || (tint && tint.body) || sp.baseCoat;
    const belly = opts.bellyCol || (tint && tint.belly) || sp.belly;
    const earCol = opts.earCol || sp.earCol;
    const scale = opts.scale ?? 1;
    const facing = opts.facing ?? 1;
    const run = opts.runCycle ?? 0;
    const zLift = opts.z ?? 0; // True 3D vertical height above ground!
    const angry = !!opts.angry;
    const surge = !!opts.surge;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // 3D Ground Drop-Shadow (shrinks slightly as animal jumps higher in 3D!)
    const shScale = Math.max(0.45, 1 - zLift * 0.006);
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath(); ctx.ellipse(0, 22, 23 * shScale, 9 * shScale, 0, 0, Math.PI * 2); ctx.fill();

    // Lift body vertically by 3D height z!
    const hover = speciesId === 'eagle' ? 8 + Math.sin(performance.now() / 130) * 4 : 0;
    ctx.translate(0, -(zLift + hover));

    if (surge) {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
      ctx.fillStyle = 'rgba(250,204,21,0.22)';
      ctx.beginPath(); ctx.arc(0, 0, 33 + Math.sin(performance.now() / 80) * 3, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    ctx.save();
    ctx.scale(facing, 1);

    // Animated 3D Tail
    const wag = Math.sin(run * 0.9 + performance.now() * 0.008) * 6;
    ctx.lineWidth = 3; ctx.strokeStyle = '#18181b';
    if (['dog', 'wolf', 'fox', 'raccoon', 'redpanda'].includes(speciesId)) {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-36, -5 + wag, -29, -15 + wag); ctx.quadraticCurveTo(-20, -4 + wag, -14, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (speciesId === 'fox') {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-29, -13 + wag, 5.2, 0, Math.PI * 2); ctx.fill();
      } else if (speciesId === 'raccoon' || speciesId === 'redpanda') {
        ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(-25, -4 + wag * 0.6); ctx.lineTo(-20, 2 + wag * 0.6); ctx.stroke();
      }
    } else if (speciesId === 'cat' || speciesId === 'jaguar') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, 10); ctx.quadraticCurveTo(-34, 2 + wag, -26, -16 + wag); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(-16, 10); ctx.quadraticCurveTo(-34, 2 + wag, -26, -16 + wag); ctx.stroke();
    } else if (speciesId === 'otter' || speciesId === 'croc') {
      ctx.fillStyle = earCol;
      ctx.beginPath(); ctx.moveTo(-14, 10); ctx.quadraticCurveTo(-38, 14 + wag * 0.5, -35, 22 + wag * 0.5); ctx.quadraticCurveTo(-22, 22, -12, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'scorpion') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-34, -14, -14, -28 + wag * 0.4); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-34, -14, -14, -28 + wag * 0.4); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-12, -28 + wag * 0.4, 5, 0, Math.PI * 2); ctx.fill();
    }

    // Bird / Sky Drake Flapping 3D Wings!
    const isBirdDraw = ['eagle', 'owl', 'toucan', 'falcon', 'phoenix', 'hawk', 'parrot', 'dragon'].includes(speciesId);
    if (isBirdDraw) {
      const flap = Math.sin(performance.now() / 85) * 14;
      ctx.fillStyle = speciesId === 'phoenix' ? '#f97316' : speciesId === 'parrot' ? '#2563eb' : speciesId === 'dragon' ? '#10b981' : body;
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.ellipse(-18, -4 + flap * 0.5, 16, 8, -0.4 + flap * 0.03, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(16, -4 - flap * 0.5, 16, 8, 0.4 - flap * 0.03, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Lion Fluffy Mane behind body!
    if (speciesId === 'lion') {
      ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 19, Math.sin(a) * 18, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    // Elephant Giant Flapping Ears behind body!
    if (speciesId === 'elephant') {
      ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(-20, -2, 13, 17, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(18, -2, 11, 15, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Aquatic Tails / Tentacles / Dorsal Fins / Manta Wings for Picker Portraits!
    if (speciesId === 'dolphin' || speciesId === 'shark' || speciesId === 'orca') {
      ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-4, -14); ctx.lineTo(-10, speciesId === 'orca' ? -36 : -32); ctx.lineTo(8, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'mantaray') {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(0, -14); ctx.lineTo(28, 2); ctx.lineTo(0, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'octopus') {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      for (let t = -2; t <= 2; t++) {
        ctx.beginPath(); ctx.ellipse(t * 7, 19 + Math.abs(t) * 1.5, 4, 8, t * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (speciesId === 'turtle') {
      ctx.fillStyle = '#166534'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(-2, -10, 17, 11, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // 3D Bouncy Paws
    const step = Math.sin(run) * 4.5;
    ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(-10 + step, 19, 8.5, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10 - step, 19, 8.5, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 3D Cel-Shaded Volumetric Body
    const rx = (speciesId === 'croc' || speciesId === 'viper') ? 26 : ['bear', 'elephant', 'rhino', 'hippo', 'gorilla', 'panda'].includes(speciesId) ? 24 : 21;
    const ry = (speciesId === 'croc' || speciesId === 'viper') ? 17 : ['bear', 'elephant', 'rhino', 'hippo', 'gorilla', 'panda'].includes(speciesId) ? 23 : 20;
    ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.ellipse(0, 2, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.ellipse(-7, -9, rx * 0.55, ry * 0.42, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(6, 13, rx * 0.85, ry * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 2, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();

    // Belly Patch
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(2, 7, 13, 11, 0, 0, Math.PI * 2); ctx.fill();

    // Species Markings (Spots, Stripes, Panda Eye Patches, Orca Eye Patch, Giraffe Patches!)
    if (['jaguar', 'cheetah', 'snowleopard', 'giraffe'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'snowleopard' ? '#475569' : '#713f12';
      for (const [sx, sy] of [[-11, -4], [-8, 8], [12, -5], [-2, -13]]) {
        ctx.beginPath(); ctx.arc(sx, sy, speciesId === 'giraffe' ? 4.2 : 3.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (speciesId === 'tiger' || speciesId === 'zebra') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 3;
      for (const sx of [-13, -7, 13]) {
        ctx.beginPath(); ctx.moveTo(sx, -12); ctx.lineTo(sx - 2, 10); ctx.stroke();
      }
    } else if (speciesId === 'panda') {
      ctx.fillStyle = '#18181b';
      ctx.beginPath(); ctx.ellipse(-4, -5, 6.2, 5.2, -0.2, 0, Math.PI * 2); ctx.ellipse(10, -5, 6.2, 5.2, 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'orca') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(-10, -6, 6, 3.4, -0.25, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'raccoon') {
      ctx.fillStyle = '#18181b';
      window.HH.GFX.roundRect(ctx, -13, -11, 28, 10, 5); ctx.fill();
    } else if (speciesId === 'redpanda') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-9, -1, 5, 0, Math.PI * 2); ctx.arc(14, -1, 5, 0, Math.PI * 2); ctx.fill();
    }

    // Species Ears / Antlers / Horns / Crests!
    ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.8;
    if (speciesId === 'stag') {
      ctx.strokeStyle = '#451a03'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7, -15); ctx.lineTo(-15, -31); ctx.moveTo(-11, -23); ctx.lineTo(-5, -28);
      ctx.moveTo(7, -15); ctx.lineTo(15, -31); ctx.moveTo(11, -23); ctx.lineTo(5, -28);
      ctx.stroke();
    } else if (speciesId === 'giraffe') {
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(-9, -29); ctx.moveTo(6, -15); ctx.lineTo(9, -29); ctx.stroke();
      ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.arc(-9, -29, 3.2, 0, Math.PI * 2); ctx.arc(9, -29, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'dragon') {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(-19, -31); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, -14); ctx.lineTo(19, -31); ctx.lineTo(4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'phoenix') {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(0, -30); ctx.lineTo(6, -15); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'owl') {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-18, -24); ctx.lineTo(-7, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -14); ctx.lineTo(18, -24); ctx.lineTo(7, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'dog') {
      ctx.beginPath(); ctx.ellipse(-17, -4, 7, 13, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(15, -4, 6, 12, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (['cat', 'fox', 'wolf', 'jaguar', 'raccoon', 'redpanda', 'tiger', 'cheetah', 'snowleopard', 'zebra'].includes(speciesId)) {
      const h = speciesId === 'fox' ? 16 : 13;
      ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-17, -15 - h); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, -16); ctx.lineTo(17, -15 - h); ctx.lineTo(15, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath(); ctx.moveTo(-13, -14); ctx.lineTo(-14, -12 - h * 0.65); ctx.lineTo(-7, -15); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(7, -15); ctx.lineTo(14, -12 - h * 0.65); ctx.lineTo(13, -14); ctx.closePath(); ctx.fill();
    } else if (speciesId === 'bunny' || speciesId === 'rabbit' || speciesId === 'kangaroo') {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.ellipse(-7, -26, 5, 13, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(7, -26, 5, 13, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (['hamster', 'otter', 'bear', 'boar', 'lion', 'panda', 'gorilla', 'hippo', 'rhino'].includes(speciesId)) {
      const er = ['bear', 'panda', 'gorilla'].includes(speciesId) ? 8 : 6.5;
      ctx.beginPath(); ctx.arc(-14, -14, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, -14, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath(); ctx.arc(-14, -14, er * 0.5, 0, Math.PI * 2); ctx.arc(14, -14, er * 0.5, 0, Math.PI * 2); ctx.fill();
    }

    // Special Front Features (Elephant Trunk & Tusks, Rhino Horn, Boar Tusks, Hippo Snout!)
    if (speciesId === 'elephant') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 8.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(6, 2); ctx.quadraticCurveTo(22, 10, 18, 22); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(6, 2); ctx.quadraticCurveTo(22, 10, 18, 22); ctx.stroke();
      ctx.fillStyle = '#fefce8'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(12, 4); ctx.lineTo(24, 1); ctx.lineTo(16, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'rhino') {
      ctx.fillStyle = '#e7e5e4'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(25, -12); ctx.lineTo(18, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'boar' || speciesId === 'hippo') {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(24, -4); ctx.lineTo(18, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'scorpion') {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(22, -6, 7, 0.4, Math.PI * 1.7); ctx.lineTo(22, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 10, 7, 0.4, Math.PI * 1.7); ctx.lineTo(22, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Glossy Cartoon Eyes
    ctx.fillStyle = angry ? '#ef4444' : speciesId === 'owl' ? '#facc15' : '#18181b';
    ctx.beginPath(); ctx.arc(-4, -5, speciesId === 'owl' ? 5 : 3.8, 0, Math.PI * 2); ctx.arc(10, -5, speciesId === 'owl' ? 5 : 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = speciesId === 'owl' ? '#18181b' : '#ffffff';
    ctx.beginPath(); ctx.arc(-4.5, -5.5, 1.8, 0, Math.PI * 2); ctx.arc(9.5, -5.5, 1.8, 0, Math.PI * 2); ctx.fill();

    if (angry) {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(-1, -8); ctx.moveTo(15, -11); ctx.lineTo(7, -8); ctx.stroke();
    }

    // Snout / Beak / Whiskers
    if (speciesId === 'toucan' || speciesId === 'parrot') {
      ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(4, -6); ctx.quadraticCurveTo(26, -5, 25, 6); ctx.lineTo(4, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'penguin' || (isBirdDraw && speciesId !== 'dragon')) {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(2, -2); ctx.lineTo(15, 3); ctx.lineTo(2, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'croc' || speciesId === 'dragon') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(10, 4, 4, 5); ctx.fillRect(16, 4, 4, 5);
    } else if (speciesId !== 'elephant') {
      ctx.fillStyle = ['hamster', 'rabbit', 'bunny'].includes(speciesId) ? '#f472b6' : '#18181b';
      ctx.beginPath(); ctx.ellipse(4, 1, 4.2, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(1.5, 4, 3, 0, Math.PI * 0.85); ctx.stroke();
      ctx.beginPath(); ctx.arc(6.5, 4, 3, Math.PI * 0.15, Math.PI); ctx.stroke();
      if (['cat', 'otter', 'hamster', 'jaguar', 'tiger', 'cheetah', 'snowleopard'].includes(speciesId)) {
        ctx.strokeStyle = 'rgba(24,24,27,0.6)'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-10, 1); ctx.lineTo(-19, -1); ctx.moveTo(-10, 4); ctx.lineTo(-19, 5);
        ctx.moveTo(15, 1); ctx.lineTo(24, -1); ctx.moveTo(15, 4); ctx.lineTo(24, 5);
        ctx.stroke();
      }
    }

    if (opts.boss) window.HH.GFX.drawCrownIcon(ctx, 0, -28, 0.9);
    ctx.restore();

    if (opts.nameTag) {
      ctx.font = '800 11px -apple-system, sans-serif';
      const tw = ctx.measureText(opts.nameTag).width + 14;
      ctx.fillStyle = 'rgba(9,11,18,0.84)';
      window.HH.GFX.roundRect(ctx, -tw / 2, -46, tw, 18, 6); ctx.fill();
      ctx.strokeStyle = opts.tagCol || '#facc15'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(opts.nameTag, 0, -37);
    }

    ctx.restore();
  }

  // 3D Cel-Shaded Cartoon Human (Peaceful Citizens & Guard/Hostile Humans with Stick!)
  function drawHuman(ctx, x, y, h, t) {
    ctx.save(); ctx.translate(x, y);
    const bob = Math.abs(Math.sin(t * 7 + h.seed)) * 2.5;
    const isHostile = !!(h.guard || h.angryT > 0);

    // 3D Ground Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath(); ctx.ellipse(0, 18, 13, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    // Legs
    ctx.strokeStyle = '#18181b'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(-5, 16); ctx.moveTo(4, 6); ctx.lineTo(5, 16); ctx.stroke();
    // 3D Shaded Torso
    ctx.fillStyle = h.guard ? '#1e3a8a' : h.shirt; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
    window.HH.GFX.roundRect(ctx, -10, -8 - bob, 20, 18, 6); ctx.fill(); ctx.stroke();
    // Guard Baton / Stick when hostile!
    if (isHostile) {
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(10, -2 - bob); ctx.lineTo(22, -14 - bob + Math.sin(t * 14) * 5); ctx.stroke();
    }
    // 3D Cartoon Head with top highlight
    ctx.fillStyle = h.skin;
    ctx.beginPath(); ctx.arc(0, -17 - bob, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.arc(-3, -20 - bob, 4, 0, Math.PI * 2); ctx.fill();
    // Hair or Guard Cap
    ctx.fillStyle = h.guard ? '#1d4ed8' : h.hair;
    ctx.beginPath(); ctx.arc(0, -20 - bob, 10.6, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Eyes & Expression
    ctx.fillStyle = isHostile ? '#dc2626' : '#18181b';
    ctx.beginPath(); ctx.arc(-3.5, -16 - bob, 1.8, 0, Math.PI * 2); ctx.arc(3.5, -16 - bob, 1.8, 0, Math.PI * 2); ctx.fill();
    if (isHostile) {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-7, -20 - bob); ctx.lineTo(-1, -18 - bob); ctx.moveTo(7, -20 - bob); ctx.lineTo(1, -18 - bob); ctx.stroke();
    } else {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, -14 - bob, 3.2, 0.15, Math.PI - 0.15); ctx.stroke();
    }

    if (h.bubbleT > 0 && h.say) {
      window.HH.GFX.drawComicBubble(ctx, 0, -36 - bob, h.say, 9999);
    }
    ctx.restore();
  }

  function drawAnimalAvatar(canvas, speciesId, tintIdx = 0) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sz = canvas.clientWidth || 56;
    canvas.width = sz * dpr; canvas.height = sz * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, sz, sz);
    ctx.fillStyle = 'rgba(56,189,248,0.12)';
    window.HH.GFX.roundRect(ctx, 0, 0, sz, sz, 10); ctx.fill();
    drawAnimal(ctx, sz / 2, sz * 0.58, speciesId, { scale: sz / 66, tintIdx });
  }

  return { PLAYABLE, COAT_TINTS, WILD_SPECIES, drawAnimal, drawHuman, drawAnimalAvatar };
})();
