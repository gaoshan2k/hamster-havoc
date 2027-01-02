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

  // --- 50 BRAND-NEW PLAYABLE ARTICULATED 3D ANIMALS (TOTAL: 90 ANIMALS · 450 UNIQUE MOVES!) ---
  (function append50NewPlayableAnimals() {
    const mk = (id, name, icon, title, baseCoat, belly, earCol, hp, speed, atk, opts, mNames, mIcons, mCol) => {
      const tag = opts.isBird
        ? '🪽 TRUE FLIGHT · High Sky Kingdom'
        : opts.isOceanOnly
        ? '🌊 PURE OCEAN · 💦 Water Jet'
        : opts.isAquatic
        ? '🫧 AMPHIBIOUS · 💦 Water Jet'
        : opts.canPounce
        ? `⚡ POUNCE ${opts.pounceMax}m · Hold P`
        : `🛡️ ${hp} HP TITAN`;
      const d1 = Math.round(21 * atk), d2 = Math.round(35 * atk), d3 = Math.round(26 * atk), d4 = Math.round(28 * atk), d5 = Math.round(58 * atk);
      PLAYABLE.push({
        id, name, icon, title,
        ...opts,
        desc: `${title}! Unlock 5 unique survival moves and dominate the 5× 3D Wild World & 10× Pawville Metropolis!`,
        baseCoat, belly, earCol,
        stats: { hp, speed, atk },
        perk: tag,
        moves: [
          { id: 'm1', key: 'Space', label: mNames[0], icon: mIcons[0], kind: 'melee', unlockLvl: 1, cd: 0.36, cost: 3,  dmg: d1, color: mCol[0], desc: `${name} primary strike!` },
          { id: 'm2', key: 'Q',     label: mNames[1], icon: mIcons[1], kind: 'lunge', unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: d2, color: mCol[1], desc: `${name} turbo ambush dash!` },
          { id: 'm3', key: 'E',     label: mNames[2], icon: mIcons[2], kind: 'nova',  unlockLvl: 3, cd: 3.4,  cost: 12, dmg: d3, rad: 235, color: mCol[2], desc: `${name} shockwave burst!` },
          { id: 'm4', key: 'R',     label: mNames[3], icon: mIcons[3], kind: 'spin',  unlockLvl: 4, cd: 4.4,  cost: 14, dmg: d4, color: mCol[3], desc: `${name} cyclone frenzy!` },
          { id: 'm5', key: 'F',     label: mNames[4], icon: mIcons[4], kind: 'surge', unlockLvl: 5, cd: 8.2,  cost: 18, dmg: d5, color: mCol[4], desc: `${name} ultimate apex power!` }
        ]
      });
    };

    // 15 NEW AGILE POUNCERS (Total Pouncers: 30)
    mk('panther',    'Black Panther',    '🐈‍⬛', 'Shadow Jungle Stalker',  '#1e293b', '#475569', '#0f172a', 124, 1.24, 1.24, { canPounce: true, pounceMax: 39 }, ['Shadow Claw','Night Pounce','Umbra Roar','Eclipse Spin','Phantom Apex'],       ['🐾','🌑','⚡','🌀','👑'], ['#6366f1','#a855f7','#818cf8','#c084fc','#facc15']);
    mk('cougar',     'Mountain Cougar',  '🦁',  'Cliff Ambush Hunter',    '#c28b59', '#f5e1c8', '#78350f', 128, 1.22, 1.20, { canPounce: true, pounceMax: 38 }, ['Ridge Slash','Canyon Leap','Cliff Scream','Crag Whirl','Apex Stalker'],        ['🐾','🏔️','🔊','🌀','🔥'], ['#d97706','#f59e0b','#fbbf24','#ea580c','#facc15']);
    mk('lynx',       'Arctic Lynx',      '🐱',  'Tufted Frost Stalker',   '#cbd5e1', '#f8fafc', '#64748b', 112, 1.22, 1.16, { canPounce: true, pounceMax: 35 }, ['Frost Swipe','Snow Ambush','Blizzard Howl','Ice Pirouette','Glacier Fang'],    ['❄️','🐾','🌨️','🌀','💎'], ['#38bdf8','#7dd3fc','#bae6fd','#0ea5e9','#67e8f9']);
    mk('hyena',      'Spotted Hyena',    '🐺',  'Cackling Pack Crusher',  '#a16207', '#fde68a', '#451a03', 132, 1.18, 1.22, { canPounce: true, pounceMax: 31 }, ['Bone Crunch','Pack Rush','Maniac Cackle','Dust Devil','Alpha Cackle'],         ['🦷','💨','🔊','🌀','🔥'], ['#ca8a04','#eab308','#f59e0b','#b45309','#facc15']);
    mk('coyote',     'Desert Coyote',    '🦊',  'Canyon Trickster Runner','#d97706', '#fef3c7', '#92400e', 108, 1.25, 1.12, { canPounce: true, pounceMax: 32 }, ['Sand Snap','Dune Dash','Mesa Howl','Mirage Spin','Canyon Spirit'],             ['🐾','🏜️','🌙','🌀','⚡'], ['#f59e0b','#fb923c','#fbbf24','#ea580c','#fde047']);
    mk('jackal',     'Golden Jackal',    '🐕',  'Solar Dune Sprinter',    '#eab308', '#fef9c3', '#854d0e', 110, 1.24, 1.14, { canPounce: true, pounceMax: 33 }, ['Gold Fang','Sun Sprint','Desert Bark','Solar Whirl','Anubis Rush'],            ['✨','💨','☀️','🌀','👑'], ['#eab308','#facc15','#f59e0b','#fbbf24','#fef08a']);
    mk('lemur',      'Ring-Tail Lemur',  '🐒',  'Acrobatic Tree Leaper',  '#94a3b8', '#f8fafc', '#1e293b', 100, 1.26, 1.06, { canPounce: true, pounceMax: 34 }, ['Tail Whip','Branch Vault','Ring Chatter','Canopy Twirl','King Julien'],        ['🐾','🌿','🔊','🌀','👑'], ['#94a3b8','#38bdf8','#a78bfa','#22c55e','#facc15']);
    mk('monkey',     'Jungle Monkey',    '🐵',  'Canopy Parkour Ace',     '#92400e', '#fde68a', '#451a03', 106, 1.28, 1.10, { canPounce: true, pounceMax: 36 }, ['Vine Slap','Tree Swing','Coconut Bomb','Banana Spin','Jungle King'],           ['🍌','🌴','💥','🌀','👑'], ['#f59e0b','#22c55e','#eab308','#84cc16','#facc15']);
    mk('chimpanzee', 'Alpha Chimp',      '🦍',  'Tactical Jungle Brawler','#3f3f46', '#d4d4d8', '#18181b', 142, 1.16, 1.24, { canPounce: true, pounceMax: 30 }, ['Power Knuckle','Branch Charge','Jungle Rally','Ape Tornado','Primate Fury'],   ['👊','💨','🔊','🌀','🔥'], ['#71717a','#f97316','#ef4444','#a855f7','#facc15']);
    mk('ferret',     'Shadow Ferret',    '🦡',  'Tunnel Ninja Zipster',   '#78350f', '#fef3c7', '#292524',  98, 1.30, 1.08, { canPounce: true, pounceMax: 30 }, ['Quick Nip','Burrow Zip','Dook Shock','Slinky Spin','Turbo Weasel'],            ['⚡','💨','✨','🌀','🔥'], ['#a16207','#f59e0b','#38bdf8','#fb923c','#facc15']);
    mk('meerkat',    'Desert Meerkat',   '🐿️',  'Lookout Burrow Scout',   '#d6a16b', '#fef3c7', '#573619',  94, 1.26, 1.06, { canPounce: true, pounceMax: 29 }, ['Sand Scratch','Tunnel Pop','Sentry Alarm','Mob Spin','Dune Watch'],            ['🐾','🏜️','🔔','🌀','☀️'], ['#d97706','#f59e0b','#fbbf24','#fb923c','#fde047']);
    mk('squirrel',   'Acorn Squirrel',   '🐿️',  'Hyper Tree Glider',      '#b45309', '#ffedd5', '#78350f',  92, 1.32, 1.04, { canPounce: true, pounceMax: 33 }, ['Acorn Bonk','Tree Glide','Nut Barrage','Tail Cyclone','Hyper Acorn'],          ['🌰','💨','💥','🌀','⚡'], ['#ea580c','#f59e0b','#fbbf24','#f97316','#facc15']);
    mk('bobcat',     'Forest Bobcat',    '🐱',  'Brush Ambush Predator',  '#b47b4a', '#fef3c7', '#5c3a21', 118, 1.21, 1.18, { canPounce: true, pounceMax: 35 }, ['Timber Claw','Bush Ambush','Wildcat Shriek','Brush Spin','Apex Bobcat'],       ['🐾','🌿','🔊','🌀','🔥'], ['#c2410c','#ea580c','#f59e0b','#d97706','#facc15']);
    mk('caracal',    'Ear-Tuft Caracal', '🐆',  'Sky-High Leap Cat',      '#d98b52', '#fef3c7', '#18181b', 114, 1.26, 1.18, { canPounce: true, pounceMax: 39 }, ['Tuft Strike','Sky Leap','Savanna Hiss','Aero Twister','Jet Caracal'],          ['⚡','🚀','🔊','🌀','👑'], ['#f97316','#fb923c','#f59e0b','#eab308','#facc15']);
    mk('wolverine',  'Iron Wolverine',   '🦡',  'Fearless Claw Bruiser',  '#3f2e21', '#d6b38c', '#1c1917', 148, 1.14, 1.28, { canPounce: true, pounceMax: 29 }, ['Adamant Slash','Berserk Charge','Feral Snarl','Razor Cyclone','Unstoppable'],  ['⚔️','💥','🔊','🌀','🔥'], ['#dc2626','#ef4444','#f97316','#b91c1c','#facc15']);

    // 10 NEW TRUE FLYING SKY RULERS (Total Fliers: 18)
    mk('raven',      'Midnight Raven',   '🐦‍⬛', 'Shadow Sky Scout',       '#18181b', '#3f3f46', '#09090b', 108, 1.26, 1.14, { isBird: true }, ['Shadow Peck','Night Dive','Caw Shockwave','Feather Vortex','Nevermore'],        ['🪶','🌑','🔊','🌀','💜'], ['#6366f1','#818cf8','#a855f7','#4f46e5','#c084fc']);
    mk('flamingo',   'Coral Flamingo',   '🦩',  'Neon Lagoon Glider',     '#f472b6', '#fce7f3', '#db2777', 106, 1.22, 1.08, { isBird: true }, ['Coral Kick','Pink Swoop','Lagoon Wave','Plume Spin','Flamingo Flare'],          ['🦩','💨','🌊','🌀','✨'], ['#f472b6','#ec4899','#fb7185','#f43f5e','#fda4af']);
    mk('peacock',    'Royal Peacock',    '🦚',  'Dazzling Fan Flier',     '#0d9488', '#2dd4bf', '#1d4ed8', 112, 1.20, 1.14, { isBird: true }, ['Plume Slash','Emerald Glide','Dazzle Flash','Prism Fan','Royal Radiance'],      ['🦚','✨','💫','🌀','👑'], ['#14b8a6','#38bdf8','#a855f7','#22c55e','#facc15']);
    mk('pelican',    'Harbor Pelican',   '🦢',  'Mega-Pouch Sky Diver',   '#f1f5f9', '#ffffff', '#f59e0b', 126, 1.18, 1.14, { isBird: true }, ['Bill Scoop','Bay Dive','Tidal Splash','Harbor Gust','Gull Storm'],              ['🌊','💨','💦','🌀','⚡'], ['#38bdf8','#0ea5e9','#f59e0b','#7dd3fc','#facc15']);
    mk('albatross',  'Ocean Albatross',  '🕊️',  'Endless Wind Soarer',    '#f8fafc', '#e2e8f0', '#334155', 118, 1.30, 1.12, { isBird: true }, ['Wing Slice','Jetstream Dive','Gale Boom','Tempest Roll','Sky Sovereign'],       ['🪽','💨','🌪️','🌀','⚡'], ['#38bdf8','#bae6fd','#60a5fa','#0ea5e9','#facc15']);
    mk('condor',     'Canyon Condor',    '🦅',  'Colossal Peak Raptor',   '#27272a', '#d4d4d8', '#dc2626', 132, 1.24, 1.22, { isBird: true }, ['Titan Talon','Canyon Plunge','Peak Roar','Thermal Cyclone','Apex Condor'],      ['🦅','⚡','💥','🌀','🔥'], ['#ef4444','#f97316','#f59e0b','#dc2626','#facc15']);
    mk('bat',        'Shadow Fruit Bat', '🦇',  'Sonar Night Flier',      '#312e81', '#6366f1', '#1e1b4b', 102, 1.30, 1.12, { isBird: true }, ['Fang Swoop','Night Blitz','Sonic Screech','Echo Vortex','Midnight Swarm'],      ['🦇','💨','🔊','🌀','💜'], ['#818cf8','#a855f7','#6366f1','#c084fc','#38bdf8']);
    mk('griffin',    'Golden Griffin',   '🦁',  'Mythic Sky Monarch',     '#f59e0b', '#fef3c7', '#92400e', 148, 1.26, 1.28, { isBird: true }, ['Griffin Rend','Sun Dive','Golden Roar','Celestial Spin','Sky Emperor'],         ['👑','⚡','☀️','🌀','🔥'], ['#facc15','#f59e0b','#fb923c','#eab308','#fef08a']);
    mk('hummingbird','Ruby Hummingbird', '🐦',  'Hyper-Speed Sky Dart',   '#10b981', '#f43f5e', '#047857',  88, 1.38, 1.08, { isBird: true }, ['Needle Dart','Mach Zip','Nectar Pulse','Blur Tornado','Hyper Hover'],           ['⚡','🚀','✨','🌀','💎'], ['#10b981','#f43f5e','#34d399','#fb7185','#facc15']);
    mk('swan',       'Crystal Swan',     '🦢',  'Graceful Sky-Lake Bird', '#ffffff', '#e0f2fe', '#f97316', 114, 1.22, 1.10, { isBird: true }, ['Wing Buffet','Glide Charge','Crystal Song','Feather Waltz','Swan Radiance'],    ['🦢','✨','💎','🌀','☀️'], ['#e0f2fe','#38bdf8','#bae6fd','#818cf8','#facc15']);

    // 12 NEW AQUATIC DIVERS & WATER SHOOTERS (7 Pure Ocean + 5 Amphibious · Total Aquatics: 22)
    mk('bluewhale',  'Blue Whale',       '🐋',  'Colossal Ocean Titan',   '#1d4ed8', '#bfdbfe', '#1e3a8a', 230, 1.10, 1.34, { isAquatic: true, isOceanOnly: true }, ['Fluke Slam','Abyssal Breach','Sonar Boom','Ocean Maelstrom','Leviathan Song'], ['🐋','🌊','🔊','🌀','👑'], ['#2563eb','#38bdf8','#60a5fa','#1d4ed8','#67e8f9']);
    mk('hammerhead', 'Hammerhead Shark', '🦈',  'Radar Ocean Predator',   '#475569', '#e2e8f0', '#334155', 165, 1.22, 1.30, { isAquatic: true, isOceanOnly: true }, ['Hammer Bash','Torpedo Bite','Electro Pulse','Shark Cyclone','Apex Hammer'],    ['🦈','⚡','💥','🌀','🔥'], ['#64748b','#38bdf8','#0ea5e9','#f97316','#facc15']);
    mk('narwhal',    'Arctic Narwhal',   '🐳',  'Unicorn Horn Lancer',    '#3b82f6', '#e0f2fe', '#1e40af', 146, 1.24, 1.24, { isAquatic: true, isOceanOnly: true }, ['Tusk Lance','Frost Torpedo','Glacier Ring','Spiral Drill','Polar Crown'],      ['🦄','❄️','💎','🌀','⚡'], ['#38bdf8','#7dd3fc','#818cf8','#0ea5e9','#facc15']);
    mk('swordfish',  'Turbo Swordfish',  '🐟',  'Mach-Speed Ocean Blade', '#0284c7', '#e0f2fe', '#0369a1', 124, 1.36, 1.24, { isAquatic: true, isOceanOnly: true }, ['Bill Thrust','Mach Spear','Riptide Burst','Blade Spin','Hydro Saber'],         ['⚔️','🚀','🌊','🌀','⚡'], ['#0ea5e9','#38bdf8','#22d3ee','#0284c7','#facc15']);
    mk('squid',      'Giant Kraken Squid','🦑', 'Abyssal Tentacle Terror','#be123c', '#fda4af', '#881337', 150, 1.20, 1.24, { isAquatic: true, isOceanOnly: true }, ['Tentacle Lash','Jet Rocket','Blackout Ink','Kraken Vortex','Abyssal Wrath'],   ['🦑','💨','🌑','🌀','🔥'], ['#e11d48','#f43f5e','#a855f7','#be123c','#facc15']);
    mk('jellyfish',  'Neon Jellyfish',   '🪼',  'Electric Reef Drifter',  '#ec4899', '#38bdf8', '#a855f7', 112, 1.16, 1.22, { isAquatic: true, isOceanOnly: true }, ['Volt Sting','Pulse Glide','Plasma Dome','Shock Bloom','Supernova Jelly'],      ['⚡','✨','💥','🌀','💜'], ['#ec4899','#38bdf8','#a855f7','#f472b6','#67e8f9']);
    mk('seahorse',   'Royal Seahorse',   '🐠',  'Coral Reef Trickster',   '#f59e0b', '#fef08a', '#d97706', 102, 1.22, 1.10, { isAquatic: true, isOceanOnly: true }, ['Coral Snap','Bubble Dash','Reef Halo','Tide Twirl','Golden Current'],          ['🐠','🫧','✨','🌀','👑'], ['#f59e0b','#facc15','#38bdf8','#fb923c','#fde047']);
    mk('seal',       'Harbor Seal',      '🦭',  'Acrobatic Splash Diver', '#64748b', '#e2e8f0', '#334155', 132, 1.18, 1.12, { isAquatic: true }, ['Flipper Slap','Slide Dash','Bark Wave','Aqua Barrel','Harbor Champ'],                           ['🦭','💨','🌊','🌀','✨'], ['#38bdf8','#94a3b8','#0ea5e9','#60a5fa','#facc15']);
    mk('walrus',     'Tusked Walrus',    '🦭',  'Glacial Ivory Tank',     '#785a46', '#d6c1b0', '#443225', 178, 1.06, 1.26, { isAquatic: true }, ['Ivory Gore','Belly Slide','Iceberg Slam','Blubber Roll','Arctic Monarch'],                      ['🦷','❄️','💥','🌀','👑'], ['#92400e','#38bdf8','#7dd3fc','#d97706','#facc15']);
    mk('frog',       'Poison Dart Frog', '🐸',  'Neon Toxic Hopper',      '#06b6d4', '#facc15', '#0e7490', 102, 1.28, 1.18, { isAquatic: true }, ['Tongue Whip','Spring Leap','Venom Splash','Lily Spin','Toxic Surge'],                           ['🐸','💦','☠️','🌀','⚡'], ['#06b6d4','#22c55e','#a855f7','#facc15','#34d399']);
    mk('platypus',   'Cyber Platypus',   '🦫',  'Secret Agent Swimmer',   '#0d9488', '#f59e0b', '#115e59', 120, 1.22, 1.16, { isAquatic: true }, ['Bill Smack','Jet Swim','Electro Sense','Paddle Whirl','Agent P'],                               ['🕵️','💦','⚡','🌀','👑'], ['#14b8a6','#f59e0b','#38bdf8','#0d9488','#facc15']);
    mk('beaver',     'Dam-Builder Beaver','🦫', 'River Timber Brawler',   '#854d0e', '#e7cfa6', '#451a03', 136, 1.14, 1.18, { isAquatic: true }, ['Tail Clap','Log Charge','Timber Quake','Dam Cyclone','River Architect'],                        ['🪵','🌊','💥','🌀','🔥'], ['#a16207','#d97706','#38bdf8','#b45309','#facc15']);

    // 13 NEW COLOSSAL LAND TITANS, ARMORED BEASTS & FAVORITES (Total Titans & More: 20)
    mk('buffalo',    'Thunder Buffalo',  '🐃',  'Horned Stampede Tank',   '#451a03', '#78350f', '#1c1917', 190, 1.08, 1.28, {}, ['Horn Ram','Thunder Stampede','Plains Quake','Bison Whirl','Herd Sovereign'],                     ['🐃','⚡','💥','🌀','👑'], ['#92400e','#f59e0b','#ef4444','#d97706','#facc15']);
    mk('moose',      'Giant Moose',      '🫎',  'Colossal Antler King',   '#5c3a21', '#a68265', '#3b2414', 175, 1.12, 1.24, {}, ['Antler Sweep','Timber Charge','Tundra Stomp','Rack Cyclone','Northern King'],                    ['🫎','💨','❄️','🌀','👑'], ['#78350f','#d97706','#38bdf8','#b45309','#facc15']);
    mk('camel',      'Desert Camel',     '🐪',  'Endurance Dune Titan',   '#d4a359', '#fef3c7', '#92400e', 160, 1.14, 1.14, {}, ['Sand Kick','Caravan Charge','Dune Storm','Hump Spin','Oasis King'],                              ['🐪','🏜️','🌪️','🌀','☀️'], ['#d97706','#f59e0b','#fbbf24','#ea580c','#fde047']);
    mk('koala',      'Eucalyptus Koala', '🐨',  'Tree-Clinging Tank',     '#94a3b8', '#f1f5f9', '#64748b', 124, 1.08, 1.10, {}, ['Leaf Slap','Branch Drop','Sleepy Shock','Fuzzy Roll','Outback Chill'],                           ['🐨','🌿','💥','🌀','✨'], ['#94a3b8','#22c55e','#4ade80','#64748b','#facc15']);
    mk('sloth',      'Chill Giant Sloth','🦥',  'Heavy-Hitting Megaclaw', '#78624f', '#e7dfd5', '#44362a', 156, 0.98, 1.26, {}, ['Mega Claw','Slow-Mo Crush','Zen Quake','Vine Swing','Ancient Sloth'],                            ['🦥','💥','🌿','🌀','👑'], ['#a16207','#22c55e','#f59e0b','#78716c','#facc15']);
    mk('hedgehog',   'Spiky Hedgehog',   '🦔',  'Supersonic Spike Ball',  '#785a46', '#fde68a', '#3b2414', 112, 1.32, 1.16, {}, ['Quill Jab','Spin Dash','Spike Burst','Sonic Cyclone','Hyper Quills'],                            ['🦔','💨','⚡','🌀','🔥'], ['#38bdf8','#f59e0b','#eab308','#0ea5e9','#facc15']);
    mk('porcupine',  'Quill Porcupine',  '🦔',  'Living Needle Fortress', '#44403c', '#d6d3d1', '#1c1917', 138, 1.08, 1.24, {}, ['Needle Swipe','Quill Charge','Thorn Nova','Barbed Spin','Iron Fortress'],                        ['🌵','💥','⚡','🌀','🔥'], ['#78716c','#f97316','#ef4444','#a8a29e','#facc15']);
    mk('armadillo',  'Armored Armadillo','🛡️',  'Rolling Shell Tank',     '#a88b73', '#e7dccf', '#6b5344', 150, 1.16, 1.16, {}, ['Shell Bash','Bowling Roll','Plate Quake','Cannonball','Titanium Shell'],                         ['🛡️','💨','💥','🌀','⚡'], ['#94a3b8','#f59e0b','#eab308','#64748b','#facc15']);
    mk('boar',       'Tusked Razor Boar','🐗',  'Relentless Forest Tank', '#6b3e26', '#c29b7a', '#3b1f10', 152, 1.16, 1.26, {}, ['Tusk Gore','Wild Stampede','Mud Quake','Bristle Spin','King Hog'],                               ['🐗','💨','💥','🌀','🔥'], ['#b45309','#ef4444','#f97316','#dc2626','#facc15']);
    mk('llama',      'Mountain Llama',   '🦙',  'High-Peak Wool Brawler', '#f5f0e6', '#ffffff', '#d6c5b3', 134, 1.18, 1.14, {}, ['Wool Kick','Peak Prance','Sonic Spit','Alpaca Spin','Andes Legend'],                             ['🦙','💦','🔊','🌀','👑'], ['#e2e8f0','#38bdf8','#f59e0b','#a855f7','#facc15']);
    mk('ostrich',    'Turbo Ostrich',    '🦤',  'Mach-Speed Desert Bird', '#1e293b', '#f8fafc', '#fda4af', 124, 1.36, 1.18, {}, ['Turbo Kick','Mach Sprint','Dust Boom','Feather Drift','Roadrunner'],                             ['⚡','💨','💥','🌀','🔥'], ['#f97316','#facc15','#ef4444','#38bdf8','#fde047']);
    mk('chameleon',  'Neon Chameleon',   '🦎',  'Stealth Prism Lizard',   '#10b981', '#a7f3d0', '#047857', 108, 1.20, 1.16, {}, ['Tongue Snap','Prism Dash','Chroma Flash','Tail Whip','Ghost Reptile'],                           ['🦎','🌈','✨','🌀','💎'], ['#10b981','#a855f7','#38bdf8','#ec4899','#facc15']);
    mk('trex',       'Crystal T-Rex',    '🦖',  'Apex Prehistoric Titan', '#059669', '#a7f3d0', '#065f46', 210, 1.12, 1.42, {}, ['Rex Crunch','Meteor Charge','Jurassic Roar','Tail Devastator','Extinction King'],                ['🦖','☄️','💥','🌀','👑'], ['#10b981','#f97316','#ef4444','#a855f7','#facc15']);
  })();

  // --- 100 BRAND-NEW PLAYABLE ARTICULATED 3D ANIMALS (TOTAL: 190 ANIMALS · 950 UNIQUE MOVES!) ---
  (function append100NewPlayableAnimals() {
    const mk = (id, name, icon, title, baseCoat, belly, earCol, hp, speed, atk, opts, mNames, mIcons, mCol) => {
      const perks = [];
      if (opts.isBird) perks.push('🪽 FLY');
      if (opts.isOceanOnly) perks.push('🌊 OCEAN · 💦 WATER');
      else if (opts.isAquatic) perks.push('🫧 DIVE · 💦 WATER');
      if (opts.canSlide) perks.push('🛷 BELLY SLIDE');
      if (opts.canBurrow) perks.push('🕳️ BURROW');
      if (opts.canRoll) perks.push('🌀 CURL & ROLL');
      if (opts.canPounce) perks.push(`⚡ POUNCE ${opts.pounceMax || 32}m`);
      if (!perks.length) perks.push(`🛡️ ${hp} HP TITAN`);
      const d1 = Math.round(21 * atk), d2 = Math.round(35 * atk), d3 = Math.round(26 * atk), d4 = Math.round(28 * atk), d5 = Math.round(58 * atk);
      PLAYABLE.push({
        id, name, icon, title,
        ...opts,
        desc: `${title}! ${perks.join(' · ')} — unlock 5 unique survival moves!`,
        baseCoat, belly, earCol,
        stats: { hp, speed, atk },
        perk: perks.join(' · '),
        moves: [
          { id: 'm1', key: 'Space', label: mNames[0], icon: mIcons[0], kind: 'melee', unlockLvl: 1, cd: 0.36, cost: 3,  dmg: d1, color: mCol[0], desc: `${name} primary strike!` },
          { id: 'm2', key: 'Q',     label: mNames[1], icon: mIcons[1], kind: 'lunge', unlockLvl: 2, cd: 1.9,  cost: 9,  dmg: d2, color: mCol[1], desc: `${name} turbo ambush dash!` },
          { id: 'm3', key: 'E',     label: mNames[2], icon: mIcons[2], kind: 'nova',  unlockLvl: 3, cd: 3.4,  cost: 12, dmg: d3, rad: 235, color: mCol[2], desc: `${name} shockwave burst!` },
          { id: 'm4', key: 'R',     label: mNames[3], icon: mIcons[3], kind: 'spin',  unlockLvl: 4, cd: 4.4,  cost: 14, dmg: d4, color: mCol[3], desc: `${name} cyclone frenzy!` },
          { id: 'm5', key: 'F',     label: mNames[4], icon: mIcons[4], kind: 'surge', unlockLvl: 5, cd: 8.2,  cost: 18, dmg: d5, color: mCol[4], desc: `${name} ultimate apex power!` }
        ]
      });
    };

    // A) 12 BELLY-SLIDING PENGUINS, SEALS & ICE GLIDERS (canSlide: true!)
    mk('kingpenguin',  'King Penguin',      '🐧', 'Royal Belly Slider',     '#0f172a', '#ffffff', '#f59e0b', 124, 1.18, 1.12, { isAquatic: true, canSlide: true }, ['Flipper Slap','Royal Belly Slide','Frost Trumpet','Ice Pirouette','Emperor Tide'],        ['🐧','🛷','❄️','🌀','👑'], ['#38bdf8','#f59e0b','#7dd3fc','#0ea5e9','#facc15']);
    mk('rockhopper',   'Rockhopper Penguin','🐧', 'Spiky-Crest Ice Hopper', '#1e293b', '#f8fafc', '#facc15', 112, 1.24, 1.14, { isAquatic: true, canSlide: true }, ['Crest Peck','Turbo Toboggan','Cliff Bounce','Glacier Spin','Surf Sovereign'],              ['🐧','🛷','⚡','🌀','🔥'], ['#facc15','#38bdf8','#f97316','#0ea5e9','#fde047']);
    mk('adelie',       'Adelie Penguin',    '🐧', 'Feisty Ice Torpedo',     '#0f172a', '#f8fafc', '#334155', 108, 1.26, 1.16, { isAquatic: true, canSlide: true }, ['Snowball Peck','Ice Rocket Slide','Pebble Blast','Tuxedo Whirl','Antarctic Fury'],        ['🐧','🛷','❄️','🌀','💥'], ['#38bdf8','#60a5fa','#bae6fd','#2563eb','#facc15']);
    mk('gentoo',       'Gentoo Penguin',    '🐧', 'Fastest Swimmer Penguin','#1e293b', '#ffffff', '#ea580c', 116, 1.30, 1.12, { isAquatic: true, canSlide: true }, ['Rapid Flipper','Mach Belly Glide','Hydro Splash','Jetstream Spin','Polar Express'],        ['🐧','🛷','🌊','🌀','⚡'], ['#0ea5e9','#f97316','#38bdf8','#0284c7','#facc15']);
    mk('harpseal',     'Harp Seal',         '🦭', 'Snowy Glacier Slider',   '#e2e8f0', '#ffffff', '#64748b', 128, 1.20, 1.10, { isAquatic: true, canSlide: true }, ['Snow Flipper','Blizzard Belly Slide','Ice Bark','Drift Roll','Arctic Halo'],              ['🦭','🛷','❄️','🌀','✨'], ['#bae6fd','#38bdf8','#e0f2fe','#60a5fa','#facc15']);
    mk('leopardseal',  'Leopard Seal',      '🦭', 'Apex Ice-Floe Hunter',   '#475569', '#cbd5e1', '#1e293b', 158, 1.22, 1.28, { isAquatic: true, canSlide: true }, ['Glacier Bite','Predator Belly Slide','Iceberg Crush','Riptide Spin','Polar Apex'],        ['🦭','🛷','🦷','🌀','🔥'], ['#64748b','#38bdf8','#ef4444','#0ea5e9','#facc15']);
    mk('elephantseal', 'Elephant Seal',     '🦭', 'Colossal Blubber Tank',  '#78716c', '#d6d3d1', '#44403c', 205, 1.06, 1.30, { isAquatic: true, canSlide: true }, ['Titan Belly Flop','Avalanche Slide','Booming Roar','Tidal Roll','Beach King'],            ['🦭','🛷','💥','🌀','👑'], ['#a8a29e','#38bdf8','#f97316','#0ea5e9','#facc15']);
    mk('weddellseal',  'Weddell Seal',      '🦭', 'Deep Ice-Hole Diver',    '#64748b', '#f1f5f9', '#334155', 142, 1.18, 1.16, { isAquatic: true, canSlide: true }, ['Ice Fin Slap','Frosty Slide','Sonar Chirp','Sub-Zero Spin','Abyssal Chill'],              ['🦭','🛷','🔊','🌀','❄️'], ['#38bdf8','#94a3b8','#22d3ee','#0284c7','#facc15']);
    mk('furseal',      'Arctic Fur Seal',   '🦭', 'Acrobatic Surf Slider',  '#57534e', '#e7e5e4', '#292524', 130, 1.24, 1.16, { isAquatic: true, canSlide: true }, ['Swift Flipper','Wave Belly Slide','Surf Bark','Barrel Spin','Coastal Legend'],            ['🦭','🛷','🌊','🌀','⚡'], ['#78716c','#38bdf8','#0ea5e9','#f59e0b','#facc15']);
    mk('sealion',      'Sea Lion',          '🦭', 'Showtime Wave Cruiser',  '#92400e', '#fde68a', '#451a03', 144, 1.24, 1.20, { isAquatic: true, canSlide: true }, ['Mane Slap','Turbo Coast Slide','Sea Roar','Riptide Twirl','Harbor Sovereign'],            ['🦭','🛷','🔊','🌀','👑'], ['#d97706','#38bdf8','#f59e0b','#0ea5e9','#facc15']);
    mk('seaotter',     'Giant Sea Otter',   '🦦', 'Kelp Forest Slider',     '#713f12', '#fef3c7', '#422006', 126, 1.22, 1.16, { isAquatic: true, canSlide: true }, ['Shell Smash','Kelp Belly Slide','Splash Pop','Otter Barrel','Tide Guardian'],             ['🦦','🛷','💦','🌀','✨'], ['#a16207','#38bdf8','#22c55e','#0ea5e9','#facc15']);
    mk('puffin',       'Arctic Puffin',     '🐧', 'Flying & Sliding Ace',   '#0f172a', '#ffffff', '#f97316', 106, 1.26, 1.12, { isBird: true, canSlide: true },    ['Rainbow Beak','Snow-Skid Slide','Sea Cliff Cry','Wing Whirl','North Star'],               ['🐧','🛷','🪽','🌀','⚡'], ['#f97316','#38bdf8','#facc15','#0ea5e9','#ef4444']);

    // B) 24 LITTLE BURROWERS & CURL-UP ROLLERS (canBurrow: true, canRoll: true!)
    mk('goldenhamster','Golden Hamster',    '🐹', 'Burrow & Roll Legend',   '#f59e0b', '#fef3c7', '#b45309', 110, 1.22, 1.12, { canBurrow: true, canRoll: true }, ['Seed Swipe','Cheddar Cannonball','Cheek Burst','Turbo Wheel','Golden Burrow'],             ['🐹','🌀','💥','⚡','👑'], ['#f59e0b','#facc15','#fb923c','#eab308','#fef08a']);
    mk('robohamster',  'Robo Hamster',      '🐹', 'Hyper-Speed Mini Ball',  '#cbd5e1', '#ffffff', '#38bdf8', 102, 1.34, 1.10, { canBurrow: true, canRoll: true }, ['Spark Nibble','Mach Pinball','Volt Squeak','Gyro Spin','Hyper Overdrive'],                ['🐹','🌀','⚡','💨','🔥'], ['#38bdf8','#22d3ee','#a855f7','#0ea5e9','#facc15']);
    mk('dwarfrabbit',  'Dwarf Bunny',       '🐰', 'Tunnel Hopper & Roller', '#f5f5f4', '#ffffff', '#fda4af', 100, 1.28, 1.08, { canBurrow: true, canRoll: true }, ['Cotton Kick','Fluffball Roll','Thump Quake','Bunny Cyclone','Carrot Surge'],              ['🐰','🌀','🕳️','⚡','✨'], ['#f472b6','#fb7185','#facc15','#a855f7','#fda4af']);
    mk('arctichare',   'Arctic Snow Hare',  '🐇', 'Snow-Tunnel Sprinter',   '#f8fafc', '#e0f2fe', '#94a3b8', 106, 1.34, 1.12, { canBurrow: true, canRoll: true }, ['Frost Kick','Snowball Roll','Drift Thump','Blizzard Spin','Winter Flash'],                ['🐇','🌀','❄️','💨','⚡'], ['#e0f2fe','#38bdf8','#bae6fd','#60a5fa','#facc15']);
    mk('jackrabbit',   'Turbo Jackrabbit',  '🐇', 'Desert Tunnel Rocket',   '#b48a64', '#fef3c7', '#5c3a21', 108, 1.36, 1.14, { canBurrow: true, canRoll: true, canPounce: true, pounceMax: 35 }, ['Canyon Kick','Tumbleweed Roll','Mesa Thump','Dust Tornado','Sonic Hare'], ['🐇','🌀','🏜️','⚡','🔥'], ['#f59e0b','#ea580c','#fbbf24','#d97706','#facc15']);
    mk('pangolin',     'Armored Pangolin',  '🛡️', 'Scale-Armor Roll Tank',  '#92400e', '#d6c1b0', '#451a03', 162, 1.18, 1.22, { canBurrow: true, canRoll: true }, ['Scale Slash','Iron Wrecking Ball','Quake Curl','Blade Wheel','Diamond Scales'],           ['🛡️','🌀','💥','⚔️','👑'], ['#b45309','#f59e0b','#ef4444','#eab308','#facc15']);
    mk('prairiedog',   'Prairie Dog',       '🐿️', 'Master Tunnel Network',  '#c28b59', '#fef3c7', '#78350f', 106, 1.22, 1.08, { canBurrow: true, canRoll: true }, ['Dig Claw','Burrow Bowling','Yip Alarm','Dirt Vortex','Tunnel King'],                      ['🕳️','🌀','🔊','💨','👑'], ['#d97706','#f59e0b','#eab308','#b45309','#facc15']);
    mk('groundhog',    'Mega Groundhog',    '🦫', 'Shadow-Day Excavator',   '#78522d', '#e7cfa6', '#443225', 136, 1.14, 1.16, { canBurrow: true, canRoll: true }, ['Earth Bash','Boulder Roll','Shadow Quake','Mud Cyclone','Spring Titan'],                  ['🦫','🌀','💥','🕳️','☀️'], ['#92400e','#d97706','#f59e0b','#78350f','#facc15']);
    mk('mole',         'Star-Nosed Mole',   '🐾', 'Subterranean Speedster', '#3f3f46', '#fda4af', '#18181b', 114, 1.26, 1.16, { canBurrow: true, canRoll: true }, ['Drill Claw','Tunnel Torpedo','Tremor Sense','Earth Drill','Subterranean'],                ['🕳️','🌀','⚡','💥','🔥'], ['#71717a','#f472b6','#a855f7','#f59e0b','#facc15']);
    mk('chipmunk',     'Hyper Chipmunk',    '🐿️', 'Striped Acorn Roller',   '#b45309', '#fef3c7', '#451a03',  96, 1.36, 1.08, { canBurrow: true, canRoll: true }, ['Acorn Jab','Turbo Nut Roll','Hyper Chirp','Stripe Blur','Caffeine Rush'],                 ['🐿️','🌀','⚡','💨','🔥'], ['#ea580c','#facc15','#f97316','#fbbf24','#ef4444']);
    mk('redsquirrel',  'Red Squirrel',      '🐿️', 'Tuft-Ear Canopy Roller', '#c2410c', '#ffedd5', '#7c2d12',  98, 1.32, 1.10, { canBurrow: true, canRoll: true, canPounce: true, pounceMax: 33 }, ['Pinecone Smack','Fireball Roll','Chatter Wave','Tail Twister','Forest Flash'], ['🐿️','🌀','🔥','⚡','✨'], ['#ea580c','#f97316','#f59e0b','#ef4444','#facc15']);
    mk('flyingsquirrel','Flying Squirrel',  '🐿️', 'Gliding Sky Burrower',   '#854d0e', '#fef3c7', '#422006', 100, 1.30, 1.10, { isBird: true, canBurrow: true, canRoll: true }, ['Glide Swipe','Aero Ball Roll','Night Squeak','Wing Spin','Canopy Phantom'],  ['🐿️','🪽','🌀','⚡','✨'], ['#a16207','#38bdf8','#f59e0b','#22c55e','#facc15']);
    mk('guineapig',    'Turbo Guinea Pig',  '🐹', 'Wheeking Roll Champion', '#f97316', '#ffffff', '#78350f', 112, 1.22, 1.10, { canBurrow: true, canRoll: true }, ['Veggie Bonk','Potato Cannonball','Mega Wheek','Popcorn Spin','Cavy King'],                ['🐹','🌀','🔊','⚡','👑'], ['#f97316','#22c55e','#facc15','#fb923c','#fde047']);
    mk('chinchilla',   'Cloud Chinchilla',  '🐭', 'Velvet Dust-Bath Roller','#cbd5e1', '#f8fafc', '#94a3b8', 104, 1.30, 1.10, { canBurrow: true, canRoll: true }, ['Velvet Kick','Dust-Cloud Roll','Silver Squeak','Puff Cyclone','Andes Mist'],              ['🐭','🌀','💨','✨','⚡'], ['#cbd5e1','#38bdf8','#a5b4fc','#94a3b8','#facc15']);
    mk('gerbil',       'Desert Gerbil',     '🐭', 'Sand-Tunnel Jumper',     '#d4a359', '#fef9c3', '#92400e',  96, 1.32, 1.08, { canBurrow: true, canRoll: true }, ['Sand Flick','Dune Marble Roll','Foot Drum','Sandstorm Spin','Oasis Dash'],                ['🐭','🌀','🏜️','⚡','☀️'], ['#eab308','#f59e0b','#fbbf24','#d97706','#fde047']);
    mk('gopher',       'Pocket Gopher',     '🦫', 'Lawn-Tunnel Boss',       '#92400e', '#fde68a', '#451a03', 118, 1.20, 1.14, { canBurrow: true, canRoll: true }, ['Bucktooth Bite','Tunnel Bowling','Dirt Geyser','Clod Tornado','Turf King'],               ['🕳️','🌀','💥','🌿','👑'], ['#b45309','#22c55e','#f59e0b','#78350f','#facc15']);
    mk('wombat',       'Cube Wombat',       '🐻', 'Armored Burrow Bulldozer','#78624f','#d6c7b8', '#44362a', 154, 1.14, 1.22, { canBurrow: true, canRoll: true }, ['Armor Bump','Bulldozer Roll','Outback Quake','Cube Spin','Burrow Fortress'],              ['🛡️','🌀','💥','🕳️','👑'], ['#a16207','#f59e0b','#ef4444','#78716c','#facc15']);
    mk('capybara',     'Chill Capybara',    '🦫', 'Zen River Burrower',     '#9a6b44', '#e7cfa6', '#5c3a21', 150, 1.16, 1.14, { isAquatic: true, canBurrow: true, canRoll: true }, ['Chill Bump','Coconut Roll','Zen Aura','Spa Whirlpool','Maximum Chill'],    ['🦫','🌀','🫧','✨','👑'], ['#22c55e','#38bdf8','#f59e0b','#10b981','#facc15']);
    mk('quokka',       'Happy Quokka',      '🐹', 'Smiling Selfie Roller',  '#b47b4a', '#fef3c7', '#78350f', 114, 1.26, 1.10, { canBurrow: true, canRoll: true }, ['Happy Hop','Smile Ball Roll','Flash Pop','Joy Twister','Island Star'],                    ['😊','🌀','✨','⚡','👑'], ['#facc15','#f97316','#22c55e','#38bdf8','#fbbf24']);
    mk('jerboa',       'Spring Jerboa',     '🐭', 'Rocket-Leg Sand Hopper', '#e2b77d', '#fffbeb', '#a16207',  94, 1.38, 1.08, { canBurrow: true, canRoll: true, canPounce: true, pounceMax: 36 }, ['Spring Kick','Ricochet Roll','Dune Boing','Tail Helix','Desert Rocket'], ['🐭','🌀','🚀','⚡','☀️'], ['#f59e0b','#facc15','#fb923c','#ea580c','#fde047']);
    mk('marmot',       'Alpine Marmot',     '🦫', 'Screaming Peak Burrower','#7c5838', '#e7d3be', '#3f2a18', 132, 1.16, 1.16, { canBurrow: true, canRoll: true }, ['Peak Paw','Snowball Roll','Alpine Yell','Boulder Spin','Summit King'],                    ['🏔️','🌀','🔊','❄️','👑'], ['#92400e','#38bdf8','#f59e0b','#64748b','#facc15']);
    mk('pika',         'Mountain Pika',     '🐰', 'Tiny Lightning Roller',  '#a89279', '#f5f0e6', '#574a3c',  96, 1.34, 1.14, { canBurrow: true, canRoll: true }, ['Spark Nip','Volt Ball Roll','Thunder Eep','Static Spin','Peak Lightning'],                ['⚡','🌀','🔊','💨','🔥'], ['#facc15','#38bdf8','#f59e0b','#eab308','#fde047']);
    mk('echidna',      'Spiky Echidna',     '🦔', 'Spine-Ball Tunnel Tank', '#573619', '#d6b38c', '#1c1917', 142, 1.18, 1.24, { canBurrow: true, canRoll: true }, ['Spine Punch','Needle Cannonball','Quill Quake','Spike Drill','Iron Echidna'],             ['🦔','🌀','⚔️','💥','🔥'], ['#ef4444','#f97316','#f59e0b','#b91c1c','#facc15']);
    mk('honeybadger',  'Iron Honey Badger', '🦡', 'Fearless Burrow Brawler','#18181b', '#f8fafc', '#3f3f46', 160, 1.20, 1.30, { canBurrow: true, canRoll: true }, ['Badger Rend','Honey Wrecking Roll','Zero-Fear Roar','Fury Cyclone','Unbreakable'],        ['🦡','🌀','🔥','💥','👑'], ['#ef4444','#facc15','#f97316','#dc2626','#fde047']);

    // C) 20 AGILE POUNCERS, BIG CATS, CANINES & PRIMATES
    mk('ocelot',       'Jungle Ocelot',     '🐆', 'Spotted Canopy Pouncer', '#eab308', '#fef9c3', '#713f12', 114, 1.28, 1.18, { canPounce: true, pounceMax: 37 }, ['Spot Slash','Vine Pounce','Rainforest Hiss','Rosette Spin','Jungle Phantom'],             ['🐆','⚡','🌿','🌀','✨'], ['#eab308','#22c55e','#f59e0b','#16a34a','#facc15']);
    mk('serval',       'Tall-Ear Serval',   '🐆', 'Sky-Vertical Leap Cat',  '#d99b43', '#fef3c7', '#451a03', 112, 1.30, 1.18, { canPounce: true, pounceMax: 40 }, ['High Swipe','Vertical Rocket','Radar Chirp','Savanna Spin','Apex Leaper'],                ['🐆','🚀','⚡','🌀','👑'], ['#f59e0b','#facc15','#fb923c','#ea580c','#fde047']);
    mk('cloudleopard', 'Clouded Leopard',   '🐆', 'Misty Peak Stalker',     '#94a3b8', '#f1f5f9', '#475569', 122, 1.26, 1.22, { canPounce: true, pounceMax: 39 }, ['Cloud Fang','Mist Pounce','Summit Snarl','Fog Cyclone','Sky Stalker'],                    ['🐆','☁️','⚡','🌀','💎'], ['#94a3b8','#38bdf8','#a5b4fc','#64748b','#facc15']);
    mk('whitetiger',   'Royal White Tiger', '🐯', 'Glacier Stripe Monarch', '#f8fafc', '#ffffff', '#0f172a', 152, 1.22, 1.30, { canPounce: true, pounceMax: 38 }, ['Frost Claw','Royal Ice Leap','Palace Roar','Snow Stripe Spin','White Emperor'],           ['🐯','❄️','⚡','🌀','👑'], ['#38bdf8','#e0f2fe','#60a5fa','#0ea5e9','#facc15']);
    mk('whitelion',    'Solar White Lion',  '🦁', 'Radiant Savanna King',   '#f5f5f4', '#ffffff', '#d97706', 156, 1.20, 1.30, { canPounce: true, pounceMax: 36 }, ['Sun Fang','Radiant Pounce','Golden Roar','Mane Nova','Legend King'],                      ['🦁','☀️','⚡','🌀','👑'], ['#facc15','#fef08a','#f59e0b','#fbbf24','#fde047']);
    mk('liger',        'Colossal Liger',    '🦁', 'Hybrid Apex Giant Cat',  '#d97706', '#fef3c7', '#78350f', 176, 1.18, 1.34, { canPounce: true, pounceMax: 36 }, ['Titan Claw','Mega Hybrid Leap','Earth Roar','Apex Cyclone','Ultimate Cat'],               ['🦁','💥','⚡','🌀','👑'], ['#f97316','#ef4444','#f59e0b','#dc2626','#facc15']);
    mk('sabertooth',   'Sabertooth Cat',    '🐯', 'Prehistoric Fang Legend','#b47b4a', '#fef3c7', '#451a03', 164, 1.24, 1.36, { canPounce: true, pounceMax: 39 }, ['Saber Rend','Ice-Age Pounce','Primal Roar','Fang Tempest','Smilodon King'],               ['🦷','❄️','⚡','🌀','🔥'], ['#ef4444','#f97316','#38bdf8','#dc2626','#facc15']);
    mk('direwolf',     'Frost Dire Wolf',   '🐺', 'Colossal Pack Sovereign','#cbd5e1', '#ffffff', '#334155', 154, 1.22, 1.30, { canPounce: true, pounceMax: 34 }, ['Dire Bite','Blizzard Pounce','Alpha Howl','Frost Pack Spin','Winter King'],               ['🐺','❄️','🌙','🌀','👑'], ['#38bdf8','#818cf8','#60a5fa','#0ea5e9','#facc15']);
    mk('arcticfox',    'Snow Arctic Fox',   '🦊', 'Snow-Burrowing Sprinter','#f8fafc', '#ffffff', '#bae6fd', 106, 1.30, 1.14, { canPounce: true, pounceMax: 32, canBurrow: true }, ['Snow Nip','Glacier Dive','Frost Yip','Blizzard Tail','Aurora Fox'],       ['🦊','❄️','🕳️','🌀','✨'], ['#e0f2fe','#38bdf8','#7dd3fc','#2dd4bf','#facc15']);
    mk('fennec',       'Fennec Fox',        '🦊', 'Mega-Ear Sand Burrower', '#fde68a', '#fffbeb', '#d97706',  98, 1.34, 1.10, { canPounce: true, pounceMax: 33, canBurrow: true, canRoll: true }, ['Ear Flap','Sand Burrow Leap','Radar Yip','Dune Roll','Sun Spirit'], ['🦊','🏜️','🕳️','🌀','☀️'], ['#facc15','#f59e0b','#fbbf24','#ea580c','#fde047']);
    mk('manedwolf',    'Maned Wolf',        '🦊', 'Stilt-Legged Sprinter',  '#c2410c', '#18181b', '#09090b', 120, 1.28, 1.16, { canPounce: true, pounceMax: 36 }, ['Long-Leg Kick','Grassland Vault','Roar Bark','Crimson Spin','Pampas King'],               ['🦊','⚡','🔊','🌀','🔥'], ['#ea580c','#ef4444','#f97316','#dc2626','#facc15']);
    mk('dingo',        'Outback Dingo',     '🐕', 'Red-Earth Pack Hunter',  '#d97706', '#fef3c7', '#92400e', 122, 1.24, 1.18, { canPounce: true, pounceMax: 32 }, ['Outback Snap','Red-Dust Lunge','Desert Howl','Dingo Whirl','Wild Alpha'],                 ['🐕','🏜️','🌙','🌀','🔥'], ['#d97706','#f97316','#f59e0b','#ea580c','#facc15']);
    mk('wilddog',      'Painted Wild Dog',  '🐕', 'Relentless Pack Chaser', '#92400e', '#facc15', '#18181b', 126, 1.28, 1.20, { canPounce: true, pounceMax: 33 }, ['Pack Fang','Relay Pounce','Painted Rally','Savanna Spin','Endurance King'],               ['🐕','💨','⚡','🌀','👑'], ['#f59e0b','#ef4444','#eab308','#f97316','#facc15']);
    mk('mongoose',     'Cobra Mongoose',    '🦡', 'Lightning Reflex Hunter','#85684e', '#e7dfd5', '#3f2e21', 108, 1.34, 1.22, { canPounce: true, canBurrow: true, pounceMax: 31 }, ['Venom Dodge','Viper Counter','Reflex Pop','Blur Spin','Rikki-Tikki'],    ['⚡','🐍','🕳️','🌀','🔥'], ['#22c55e','#facc15','#38bdf8','#10b981','#f97316']);
    mk('tasdevil',     'Tasmanian Devil',   '🦡', 'Spinning Tornado Beast', '#18181b', '#f8fafc', '#dc2626', 132, 1.24, 1.28, { canPounce: true, pounceMax: 29, canRoll: true }, ['Bone Chomp','Taz Charge','Devil Screech','Mega Tornado','Whirlwind King'],  ['🌪️','🦷','🔊','🌀','🔥'], ['#ef4444','#f97316','#a855f7','#dc2626','#facc15']);
    mk('mandrill',     'Prism Mandrill',    '🐒', 'Rainbow Jungle Brawler', '#475569', '#38bdf8', '#ef4444', 140, 1.18, 1.24, { canPounce: true, pounceMax: 31 }, ['Color Smash','Canopy Charge','Tribe Roar','Prism Spin','Jungle Chief'],                   ['🐒','🌈','💥','🌀','👑'], ['#ef4444','#38bdf8','#facc15','#a855f7','#22c55e']);
    mk('baboon',       'Savanna Baboon',    '🐒', 'Cliff Troop Warrior',    '#78624f', '#d6c7b8', '#44362a', 134, 1.20, 1.20, { canPounce: true, pounceMax: 32 }, ['Troop Slap','Rock Leap','Cliff Bark','Troop Cyclone','Alpha Baboon'],                     ['🐒','🏔️','🔊','🌀','🔥'], ['#a16207','#f59e0b','#ea580c','#d97706','#facc15']);
    mk('gibbon',       'Acrobat Gibbon',    '🐒', 'High-Fly Tree Swinger',  '#27272a', '#e4e4e7', '#09090b', 106, 1.32, 1.12, { canPounce: true, pounceMax: 40 }, ['Long-Arm Slap','Mega Swing Leap','Echo Song','Acrobat Spin','Canopy Ace'],                ['🐒','🚀','🔊','🌀','✨'], ['#38bdf8','#22c55e','#a855f7','#0ea5e9','#facc15']);
    mk('orangutan',    'Canopy Orangutan',  '🦧', 'Wise Rainforest Titan',  '#c2410c', '#fb923c', '#7c2d12', 162, 1.12, 1.26, { canPounce: true, pounceMax: 30 }, ['Heavy Knuckle','Branch Slam','Forest Boom','Treetop Whirl','Rainforest Sage'],            ['🦧','🌿','💥','🌀','👑'], ['#ea580c','#22c55e','#f97316','#16a34a','#facc15']);
    mk('velociraptor', 'Velociraptor',      '🦖', 'Feathered Pack Pouncer', '#15803d', '#fde047', '#052e16', 136, 1.32, 1.32, { canPounce: true, pounceMax: 40 }, ['Sickle Claw','Jurassic Pounce','Raptor Call','Pack Cyclone','Clever Girl'],               ['🦖','⚡','🔊','🌀','🔥'], ['#22c55e','#facc15','#ef4444','#10b981','#f97316']);

    // D) 14 TRUE FLYING SKY RULERS (isBird: true!)
    mk('baldeagle',    'Bald Eagle',        '🦅', 'Freedom Peak Sovereign', '#451a03', '#ffffff', '#facc15', 124, 1.28, 1.24, { isBird: true }, ['Liberty Talon','Summit Dive','Eagle Screech','Wind Vortex','Sky Sovereign'],              ['🦅','⚡','🔊','🌀','👑'], ['#facc15','#38bdf8','#ef4444','#f59e0b','#fde047']);
    mk('harpyeagle',   'Harpy Eagle',       '🦅', 'Colossal Jungle Raptor', '#334155', '#f8fafc', '#0f172a', 138, 1.24, 1.30, { isBird: true }, ['Crown Talon','Canopy Crush','Harpy Shriek','Gale Tempest','Apex Raptor'],                 ['🦅','⚔️','💥','🌀','🔥'], ['#64748b','#22c55e','#ef4444','#0ea5e9','#facc15']);
    mk('osprey',       'River Osprey',      '🦅', 'Water-Diving Sky Fisher','#475569', '#ffffff', '#1e293b', 114, 1.28, 1.18, { isBird: true, isAquatic: true }, ['Hydro Talon','River Plunge','Splash Gust','Wave Cyclone','Tide Hawk'],      ['🦅','💦','🌊','🌀','⚡'], ['#0ea5e9','#38bdf8','#60a5fa','#0284c7','#facc15']);
    mk('bluejay',      'Cobalt Blue Jay',   '🐦', 'Bold Electric Sky Dart', '#2563eb', '#f8fafc', '#1e3a8a',  96, 1.34, 1.12, { isBird: true }, ['Cobalt Peck','Spark Swoop','Jay Mimic','Blue Cyclone','Sky Bolt'],                        ['🐦','⚡','🔊','🌀','✨'], ['#2563eb','#38bdf8','#60a5fa','#1d4ed8','#facc15']);
    mk('cardinal',     'Crimson Cardinal',  '🐦', 'Blazing Forest Flier',   '#dc2626', '#ef4444', '#18181b',  98, 1.32, 1.14, { isBird: true }, ['Ruby Beak','Flame Dart','Scarlet Song','Red Whirl','Crimson Nova'],                       ['🐦','🔥','🔊','🌀','✨'], ['#dc2626','#ef4444','#f97316','#b91c1c','#facc15']);
    mk('cockatoo',     'Crested Cockatoo',  '🦜', 'Party Punk Rock Flier',  '#ffffff', '#fef9c3', '#facc15', 108, 1.24, 1.12, { isBird: true }, ['Crest Bonk','Stage Dive','Mega Squawk','Mohawk Spin','Rockstar Surge'],                   ['🦜','🎸','🔊','🌀','⚡'], ['#facc15','#f472b6','#38bdf8','#f97316','#fde047']);
    mk('kingfisher',   'Sapphire Kingfisher','🐦','Bullet-Dive Sky Jewel',  '#0284c7', '#f97316', '#0369a1',  98, 1.36, 1.16, { isBird: true, isAquatic: true }, ['Jewel Spear','Mach Splash','Sapphire Pulse','River Spin','Azure Flash'],    ['💎','🚀','💦','🌀','⚡'], ['#0ea5e9','#f97316','#38bdf8','#22d3ee','#facc15']);
    mk('stork',        'Sky Stork',         '🦢', 'High-Cloud Express Bird','#f8fafc', '#18181b', '#ef4444', 118, 1.24, 1.12, { isBird: true }, ['Long Bill','Cloud Express','Wing Clap','Thermal Spin','Sky Courier'],                     ['🦢','☁️','💨','🌀','✨'], ['#f8fafc','#ef4444','#38bdf8','#facc15','#bae6fd']);
    mk('heron',        'Great Blue Heron',  '🦢', 'Silent Marsh Sky Lancer','#64748b', '#cbd5e1', '#1e293b', 118, 1.24, 1.18, { isBird: true }, ['Marsh Spear','Silent Glide','Reeds Gust','Feather Slash','Lagoon King'],                  ['🦢','⚔️','🌊','🌀','💎'], ['#64748b','#38bdf8','#22c55e','#0ea5e9','#facc15']);
    mk('crane',        'Crowned Crane',     '🦢', 'Golden-Crest Sky Dancer','#475569', '#f8fafc', '#facc15', 116, 1.26, 1.16, { isBird: true }, ['Crane Kick','Golden Swoop','Royal Call','Sky Ballet','Crown Radiance'],                   ['👑','🪽','✨','🌀','☀️'], ['#facc15','#38bdf8','#f59e0b','#a855f7','#fde047']);
    mk('hornbill',     'Great Hornbill',    '🦜', 'Helmet-Beak Sky Crusher','#18181b', '#facc15', '#f97316', 128, 1.20, 1.20, { isBird: true }, ['Casque Bash','Jungle Ram','Booming Call','Canopy Whirl','Titan Bill'],                    ['🦜','💥','🔊','🌀','🔥'], ['#facc15','#f97316','#ef4444','#eab308','#fde047']);
    mk('pterodactyl',  'Sky Pterodactyl',   '🦖', 'Prehistoric Sky Tyrant', '#7c3aed', '#ddd6fe', '#4c1d95', 148, 1.30, 1.28, { isBird: true }, ['Beak Skewer','Jurassic Swoop','Prehistoric Cry','Wing Storm','Sky Dino'],                 ['🦖','🪽','⚡','🌀','🔥'], ['#8b5cf6','#a855f7','#ec4899','#7c3aed','#facc15']);
    mk('frostdragon',  'Glacier Frost Dragon','🐉','Ice-Breathing Sky King','#38bdf8', '#e0f2fe', '#0284c7', 168, 1.26, 1.34, { isBird: true }, ['Frost Claw','Ice-Breath Dive','Blizzard Nova','Crystal Vortex','Glacier Lord'],           ['🐉','❄️','💎','🌀','👑'], ['#38bdf8','#22d3ee','#818cf8','#0ea5e9','#facc15']);
    mk('thunderroc',   'Thunder Roc',       '🦅', 'Mythic Storm Colossus',  '#1e3a8a', '#facc15', '#38bdf8', 162, 1.30, 1.32, { isBird: true }, ['Lightning Talon','Storm Dive','Thunderclap','Tempest Cyclone','Sky Titan'],               ['⚡','🌩️','💥','🌀','👑'], ['#facc15','#38bdf8','#6366f1','#eab308','#fde047']);

    // E) 15 DEEP OCEAN & ATLANTEAN AQUATICS (isAquatic: true!)
    mk('tigershark',   'Tiger Shark',       '🦈', 'Striped Ocean Crusher',  '#475569', '#f1f5f9', '#1e293b', 175, 1.24, 1.32, { isAquatic: true, isOceanOnly: true }, ['Striped Jaws','Reef Torpedo','Chomp Quake','Frenzy Spin','Ocean Terror'],      ['🦈','🦷','🌊','🌀','🔥'], ['#64748b','#f97316','#38bdf8','#ef4444','#facc15']);
    mk('whaleshark',   'Whale Shark',       '🐋', 'Star-Spotted Sea Giant', '#1e40af', '#bae6fd', '#1e3a8a', 225, 1.12, 1.26, { isAquatic: true, isOceanOnly: true }, ['Star Tail','Ocean Vacuum','Deep Hum','Galaxy Swirl','Abyssal Giant'],          ['🐋','✨','🌊','🌀','👑'], ['#2563eb','#38bdf8','#818cf8','#0ea5e9','#facc15']);
    mk('megalodon',    'Ancient Megalodon', '🦈', 'Colossal Prehistoric Shark','#334155','#e2e8f0','#0f172a', 240, 1.20, 1.44, { isAquatic: true, isOceanOnly: true }, ['Mega Jaws','Abyssal Breach','Tsunami Roar','Maelstrom Bite','Apex Meg'],       ['🦈','💥','🌊','🌀','👑'], ['#ef4444','#38bdf8','#f97316','#0284c7','#facc15']);
    mk('beluga',       'Arctic Beluga',     '🐳', 'Sonar Snow-White Whale', '#f8fafc', '#ffffff', '#bae6fd', 165, 1.20, 1.18, { isAquatic: true, isOceanOnly: true }, ['Melon Bump','Ice Surge','Sonar Pulse','Frost Barrel','Arctic Canary'],         ['🐳','🔊','❄️','🌀','✨'], ['#e0f2fe','#38bdf8','#bae6fd','#60a5fa','#facc15']);
    mk('electriceel',  'Volt Electric Eel', '⚡', 'High-Voltage Reef Zap',  '#1e293b', '#facc15', '#38bdf8', 118, 1.30, 1.28, { isAquatic: true, isOceanOnly: true }, ['Shock Whip','Bolt Dash','EMP Discharge','Tesla Coil','1000-Volt Surge'],       ['⚡','💥','🌊','🌀','🔥'], ['#facc15','#38bdf8','#eab308','#22d3ee','#fde047']);
    mk('barracuda',    'Razor Barracuda',   '🐟', 'Silver Reef Interceptor','#94a3b8', '#f8fafc', '#334155', 112, 1.38, 1.24, { isAquatic: true, isOceanOnly: true }, ['Silver Fang','Torpedo Dart','Flash Burst','Chrome Spin','Mach Fish'],          ['🐟','🚀','⚡','🌀','✨'], ['#94a3b8','#38bdf8','#e2e8f0','#0ea5e9','#facc15']);
    mk('sailfish',     'Jet Sailfish',      '🐟', 'Fastest Ocean Sprinter', '#0369a1', '#bae6fd', '#facc15', 122, 1.40, 1.24, { isAquatic: true, isOceanOnly: true }, ['Sail Spear','Supersonic Swim','Riptide Slice','Ocean Drill','Poseidon Jet'],   ['🐟','🚀','🌊','🌀','👑'], ['#0284c7','#38bdf8','#facc15','#22d3ee','#fde047']);
    mk('clownfish',    'Anemone Clownfish', '🐠', 'Coral Reef Speedster',   '#f97316', '#ffffff', '#18181b',  96, 1.30, 1.10, { isAquatic: true, isOceanOnly: true }, ['Coral Fin','Anemone Dash','Bubble Ring','Reef Twirl','Nemo Turbo'],            ['🐠','🫧','✨','🌀','⚡'], ['#f97316','#ffffff','#38bdf8','#fb923c','#facc15']);
    mk('pufferfish',   'Spiky Pufferfish',  '🐡', 'Inflatable Spike Ball',  '#eab308', '#fef9c3', '#a16207', 138, 1.14, 1.24, { isAquatic: true, isOceanOnly: true, canRoll: true }, ['Spine Puff','Spiky Sea Ball','Puff Nova','Needle Spin','Mega Inflate'], ['🐡','🌀','💥','☠️','⚡'], ['#facc15','#f97316','#38bdf8','#eab308','#ef4444']);
    mk('anglerfish',   'Abyssal Anglerfish','🐟', 'Glowing Deep-Sea Hunter','#312e81', '#22d3ee', '#1e1b4b', 142, 1.16, 1.30, { isAquatic: true, isOceanOnly: true }, ['Lantern Chomp','Abyss Lunge','Biolume Flash','Trench Spin','Deep Terror'],     ['💡','🦷','🌊','🌀','🔥'], ['#22d3ee','#818cf8','#a855f7','#06b6d4','#facc15']);
    mk('kingcrab',     'Armored King Crab', '🦀', 'Titan Pincer Fortress',  '#dc2626', '#fecaca', '#7f1d1d', 162, 1.12, 1.28, { isAquatic: true }, ['Crusher Claw','Sideways Scuttle','Shell Shock','Pincer Cyclone','Crustacean King'],        ['🦀','⚔️','💥','🌀','👑'], ['#dc2626','#ef4444','#f97316','#38bdf8','#facc15']);
    mk('lobster',      'Royal Reef Lobster','🦞', 'Claw-Snapping Sea Knight','#b91c1c','#fca5a5', '#7f1d1d', 144, 1.16, 1.24, { isAquatic: true, isOceanOnly: true }, ['Sonic Snap','Tail Jet','Bubble Shock','Shell Spin','Reef Knight'],             ['🦞','💥','🫧','🌀','👑'], ['#ef4444','#f97316','#38bdf8','#dc2626','#facc15']);
    mk('manatee',      'Gentle Manatee',    '🦭', 'Atlantean Sea Cow Tank', '#64748b', '#cbd5e1', '#475569', 188, 1.08, 1.14, { isAquatic: true, isOceanOnly: true }, ['Paddle Bump','Lagoon Glide','Gentle Wave','Seagrass Spin','Ocean Spirit'],     ['🦭','🌊','🌿','🌀','✨'], ['#64748b','#22c55e','#38bdf8','#94a3b8','#facc15']);
    mk('axolotl',      'Neon Axolotl',      '🦎', 'Regenerating Water Gem', '#f472b6', '#fce7f3', '#db2777', 124, 1.24, 1.16, { isAquatic: true }, ['Frill Splash','Axo Dash','Regen Pulse','Neon Twirl','Crystal Salamander'],                 ['🦎','💖','💦','🌀','✨'], ['#f472b6','#ec4899','#38bdf8','#a855f7','#facc15']);
    mk('alligator',    'Bayou Alligator',   '🐊', 'Armored Swamp Ambush',   '#166534', '#bbf7d0', '#052e16', 168, 1.12, 1.30, { isAquatic: true }, ['Bayou Clamp','Swamp Torpedo','Marsh Quake','Gator Roll','Apex Reptile'],                   ['🐊','🦷','💥','🌀','🔥'], ['#16a34a','#22c55e','#4ade80','#15803d','#facc15']);

    // F) 15 COLOSSAL LAND TITANS, DINOSAURS & WILD LEGENDS
    mk('triceratops',  'Horned Triceratops','🦕', '3-Horn Dino Juggernaut', '#0d9488', '#ccfbf1', '#115e59', 220, 1.08, 1.36, {}, ['Triple Gore','Dino Stampede','Shield Quake','Horn Cyclone','Cretaceous King'],                   ['🦕','⚔️','💥','🌀','👑'], ['#14b8a6','#f59e0b','#ef4444','#0d9488','#facc15']);
    mk('stegosaurus',  'Spike Stegosaurus', '🦕', 'Tail-Spike Plate Titan', '#65a30d', '#ecfccb', '#f59e0b', 208, 1.06, 1.34, {}, ['Thagomizer','Plate Charge','Jurassic Quake','Spike Tail Spin','Armor Dino'],                     ['🦕','💥','⚡','🌀','🔥'], ['#84cc16','#f59e0b','#22c55e','#eab308','#facc15']);
    mk('spinosaurus',  'Sail Spinosaurus',  '🦖', 'Amphibious River Dino',  '#0f766e', '#fde047', '#dc2626', 225, 1.14, 1.40, { isAquatic: true }, ['River Jaws','Sail Torpedo','Tsunami Roar','Titan Roll','Apex Spino'],                      ['🦖','🌊','💥','🌀','👑'], ['#0d9488','#ef4444','#38bdf8','#f59e0b','#facc15']);
    mk('ankylosaurus', 'Mace Ankylosaurus', '🦕', 'Club-Tail Rolling Tank', '#78716c', '#e7e5e4', '#d97706', 235, 1.04, 1.36, { canRoll: true }, ['Tail Club','Armored Meteor Roll','Shell Quake','Mace Tornado','Living Tank'],                ['🛡️','🌀','💥','⚔️','👑'], ['#a8a29e','#f59e0b','#ef4444','#d97706','#facc15']);
    mk('mammoth',      'Woolly Mammoth',    '🦣', 'Ice-Age Tusk Colossus',  '#78350f', '#d6c1b0', '#451a03', 240, 1.04, 1.38, {}, ['Ivory Sweep','Glacier Stampede','Ice-Age Quake','Tusk Tempest','Mammoth King'],                  ['🦣','❄️','💥','🌀','👑'], ['#92400e','#38bdf8','#f59e0b','#78350f','#facc15']);
    mk('grizzlybear',  'Timber Grizzly',    '🐻', 'Forest Powerhouse Titan','#78350f', '#d6b38c', '#451a03', 195, 1.08, 1.32, {}, ['Timber Maul','Grizzly Charge','Forest Quake','Bear Cyclone','Apex Grizzly'],                     ['🐻','💥','🌿','🌀','🔥'], ['#92400e','#f97316','#ef4444','#b45309','#facc15']);
    mk('bison',        'Prairie Bison',     '🦬', 'Shaggy Stampede Tank',   '#573619', '#a88b73', '#291a0d', 200, 1.12, 1.30, {}, ['Horn Ram','Prairie Stampede','Thunder Hoof','Dust Cyclone','Plains King'],                       ['🦬','💨','💥','🌀','👑'], ['#78350f','#f59e0b','#ef4444','#d97706','#facc15']);
    mk('yak',          'Himalayan Yak',     '🐃', 'High-Peak Frost Tank',   '#27272a', '#71717a', '#09090b', 188, 1.10, 1.26, {}, ['Frost Horn','Summit Charge','Avalanche Stomp','Wool Whirl','Peak Monarch'],                      ['🐃','❄️','💥','🌀','👑'], ['#52525b','#38bdf8','#7dd3fc','#f59e0b','#facc15']);
    mk('reindeer',     'Arctic Reindeer',   '🦌', 'Aurora Antler Sprinter', '#85583a', '#f5f0e6', '#4a301e', 148, 1.28, 1.20, { canPounce: true, pounceMax: 34 }, ['Antler Dash','Sleigh Leap','Aurora Ring','Snow Gallop','North Legend'],        ['🦌','❄️','✨','🌀','👑'], ['#a16207','#38bdf8','#2dd4bf','#facc15','#ef4444']);
    mk('muskox',       'Tundra Musk Ox',    '🐃', 'Frozen Shield Charger',  '#3f2e21', '#a68265', '#1c1917', 194, 1.08, 1.28, {}, ['Shield Bash','Tundra Ram','Permafrost Quake','Oxen Ring','Ice Fortress'],                        ['🐃','🛡️','❄️','🌀','🔥'], ['#78350f','#38bdf8','#60a5fa','#a16207','#facc15']);
    mk('komodo',       'Komodo Dragon',     '🦎', 'Venomous Island Titan',  '#57534e', '#a8a29e', '#292524', 166, 1.14, 1.32, {}, ['Venom Bite','Tail Whip Lunge','Toxic Hiss','Dragon Thrash','Island Apex'],                       ['🦎','☠️','💥','🌀','🔥'], ['#65a30d','#84cc16','#22c55e','#78716c','#facc15']);
    mk('anteater',     'Giant Anteater',    '🐾', 'Razor-Claw Striker',     '#52525b', '#e4e4e7', '#18181b', 146, 1.16, 1.22, { canBurrow: true }, ['Sabre Claw','Snout Rush','Mound Smash','Plume Tail Spin','Termite Titan'],            ['🐾','🕳️','💥','🌀','⚡'], ['#71717a','#f59e0b','#a8a29e','#52525b','#facc15']);
    mk('gazelle',      'Turbo Gazelle',     '🦌', 'Supersonic Savanna Leap','#d4a359', '#ffffff', '#78350f', 114, 1.38, 1.14, { canPounce: true, pounceMax: 39 }, ['Horn Flick','Mach Pronk','Savanna Gust','Wind Stride','Golden Flash'],         ['🦌','🚀','💨','🌀','⚡'], ['#f59e0b','#facc15','#fbbf24','#38bdf8','#fde047']);
    mk('cassowary',    'Armored Cassowary', '🦤', 'Helmeted Jungle Kicker', '#0f172a', '#2563eb', '#dc2626', 144, 1.32, 1.28, {}, ['Dagger Kick','Casque Charge','Booming Drum','Feather Fury','Dino Bird'],                         ['🦤','⚡','💥','🌀','🔥'], ['#2563eb','#ef4444','#0ea5e9','#f97316','#facc15']);
    mk('skunk',        'Shadow Skunk',      '🦨', 'Stink-Cloud Burrower',   '#18181b', '#ffffff', '#09090b', 112, 1.20, 1.18, { canBurrow: true, canRoll: true }, ['Stripe Swipe','Spray Dash','Mega Stink Bomb','Tail Fog','Bio-Hazard'],        ['🦨','💨','☠️','🌀','⚡'], ['#22c55e','#a855f7','#84cc16','#facc15','#34d399']);

    // =========================================================================
    // G) 50 BRAND-NEW PLAYABLE ANIMALS (190 -> 240 TOTAL · 1,200 UNIQUE MOVES!)
    //    15 New Extinct Legends + 15 Tree Climbers + 10 Chill Animals + 10 Prey!
    // =========================================================================
    // G1) 15 NEW EXTINCT PREHISTORIC LEGENDS (Unlock by discovering Lost Extinct Island in the Ocean!)
    mk('dodo',             'Island Dodo',         '🦤', 'Lost Island Oddball',      '#94a3b8', '#e2e8f0', '#475569',  98, 1.22, 1.04, { isExtinct: true, ecoRole: 'prey' },     ['Hooked Peck','Waddle Charge','Feather Fluff','Plume Spin','Dodo Dash'],             ['🦤','💨','🪶','🌀','✨'], ['#94a3b8','#f59e0b','#38bdf8','#facc15','#fb923c']);
    mk('brachiosaurus',    'Brachiosaurus',       '🦕', 'Cloud-Neck Giant Dino',    '#4d7c0f', '#d9f99d', '#365314', 270, 0.98, 1.38, { isExtinct: true, ecoRole: 'chill' },    ['Sky-Neck Slam','Titan Stomp','Canopy Quake','Long-Tail Sweep','Jurassic Giant'],    ['🦕','🌳','💥','🌀','👑'], ['#65a30d','#84cc16','#f59e0b','#22c55e','#facc15']);
    mk('diplodocus',       'Diplodocus',          '🦕', 'Sonic Whip-Tail Sauropod', '#0f766e', '#99f6e4', '#134e4a', 250, 1.04, 1.36, { isExtinct: true, ecoRole: 'chill' },    ['Sonic Whip','Sauropod Surge','Earth Tremor','Tail Cyclone','Prehistoric Titan'],    ['🦕','⚡','💥','🌀','👑'], ['#14b8a6','#2dd4bf','#facc15','#0d9488','#38bdf8']);
    mk('parasaurolophus',  'Parasaurolophus',     '🦕', 'Crested Horn Sprinter',    '#b45309', '#fef3c7', '#78350f', 140, 1.30, 1.14, { isExtinct: true, ecoRole: 'prey', canPounce: true, pounceMax: 32 }, ['Crest Bash','Herd Sprint','Trumpet Boom','Canyon Spin','Dino Anthem'], ['🦕','🔊','💨','🌀','✨'], ['#f59e0b','#facc15','#ea580c','#fb923c','#fde047']);
    mk('carnotaurus',      'Carnotaurus',         '🦖', 'Bull-Horned Speed Dino',   '#991b1b', '#fecaca', '#450a0a', 195, 1.30, 1.40, { isExtinct: true, ecoRole: 'predator', canPounce: true, pounceMax: 36 }, ['Bull Horn Gore','Cretaceous Blitz','Apex Bellow','Horn Cyclone','Meat-Eater Bull'], ['🦖','🔥','💥','🌀','👑'], ['#dc2626','#ef4444','#f97316','#b91c1c','#facc15']);
    mk('dimetrodon',       'Sail Dimetrodon',     '🦎', 'Permian Sun-Sail Hunter',  '#15803d', '#fde047', '#dc2626', 175, 1.16, 1.34, { isExtinct: true, ecoRole: 'predator' }, ['Permian Clamp','Sail Charge','Solar Heatwave','Fang Thrash','Ancient Apex'],        ['🦎','☀️','🔥','🌀','💥'], ['#16a34a','#ef4444','#facc15','#f97316','#22c55e']);
    mk('plesiosaur',       'Deep Plesiosaur',     '🦕', 'Long-Neck Ocean Legend',   '#0369a1', '#bae6fd', '#0c4a6e', 210, 1.24, 1.30, { isExtinct: true, ecoRole: 'chill', isAquatic: true, isOceanOnly: true }, ['Flipper Sweep','Loch Surge','Abyssal Song','Whirlpool Coil','Ancient Sea'], ['🦕','🌊','💦','🌀','✨'], ['#0284c7','#38bdf8','#22d3ee','#0ea5e9','#facc15']);
    mk('mosasaurus',       'Colossal Mosasaurus', '🐊', 'Cretaceous Sea Monarch',   '#1e3a8a', '#93c5fd', '#0f172a', 255, 1.22, 1.46, { isExtinct: true, ecoRole: 'predator', isAquatic: true, isOceanOnly: true }, ['Abyssal Jaws','Breach Slam','Tidal Crush','Maelstrom Bite','Ocean Sovereign'], ['🐊','🌊','💥','🌀','👑'], ['#1d4ed8','#38bdf8','#ef4444','#0284c7','#facc15']);
    mk('quetzalcoatlus',   'Quetzalcoatlus',      '🦅', 'Colossal Sky Pterosaur',   '#7c2d12', '#fed7aa', '#431407', 172, 1.34, 1.34, { isExtinct: true, ecoRole: 'predator', isBird: true }, ['Spear Beak','Stratosphere Dive','Titan Wingbeat','Sky Cyclone','Prehistoric Sky'], ['🦅','☁️','⚡','🌀','👑'], ['#ea580c','#f97316','#facc15','#38bdf8','#ef4444']);
    mk('megaloceros',      'Giant Irish Elk',     '🦌', 'Ice-Age Mega Antlers',     '#78350f', '#fef3c7', '#451a03', 198, 1.22, 1.32, { isExtinct: true, ecoRole: 'chill', canPounce: true, pounceMax: 33 }, ['Crown Antlers','Tundra Stampede','Rack Shockwave','Ice Gallop','Ice-Age King'], ['🦌','❄️','💥','🌀','👑'], ['#92400e','#f59e0b','#38bdf8','#d97706','#facc15']);
    mk('giantgroundsloth', 'Megatherium Sloth',   '🦥', 'Giant Prehistoric Claws',  '#57534e', '#e7e5e4', '#292524', 225, 1.02, 1.34, { isExtinct: true, ecoRole: 'chill', canClimb: true }, ['Colossal Claw','Bear-Hug Slam','Earth Roar','Mega Swipe','Ancient Titan'],    ['🦥','🌳','💥','🌀','👑'], ['#78716c','#a8a29e','#f59e0b','#57534e','#facc15']);
    mk('terrorbird',       'Titan Terror Bird',   '🦤', 'Apex Sprinting Beak',      '#334155', '#f1f5f9', '#dc2626', 166, 1.36, 1.36, { isExtinct: true, ecoRole: 'predator', canPounce: true, pounceMax: 36 }, ['Axe Beak','Mach Sprint','Prehistoric Shriek','Talon Fury','Cenozoic King'], ['🦤','⚡','🔥','🌀','👑'], ['#ef4444','#f97316','#64748b','#dc2626','#facc15']);
    mk('archelon',         'Giant Sea Archelon',  '🐢', 'Prehistoric Shell Titan',  '#15803d', '#bbf7d0', '#052e16', 235, 1.12, 1.26, { isExtinct: true, ecoRole: 'chill', isAquatic: true, isOceanOnly: true }, ['Titan Flipper','Shell Torpedo','Ocean Quake','Shell Cyclone','Ancient Reef'], ['🐢','🌊','🛡️','🌀','👑'], ['#16a34a','#22c55e','#38bdf8','#15803d','#facc15']);
    mk('woollyrhino',      'Woolly Rhino',        '🦏', 'Ice-Age Shaggy Tank',      '#5c4033', '#d6c1b0', '#2b1d16', 240, 1.06, 1.38, { isExtinct: true, ecoRole: 'chill' },    ['Glacier Horn','Blizzard Charge','Permafrost Quake','Wool Whirl','Ice Juggernaut'],  ['🦏','❄️','💥','🌀','👑'], ['#78350f','#38bdf8','#a8a29e','#f59e0b','#facc15']);
    mk('thylacine',        'Tasmanian Tiger',     '🐯', 'Striped Outland Stalker',  '#ca8a04', '#fef9c3', '#18181b', 142, 1.28, 1.28, { isExtinct: true, ecoRole: 'predator', canPounce: true, pounceMax: 35 }, ['Wide-Jaw Bite','Outback Pounce','Ghost Bark','Stripe Spin','Lost Legend'], ['🐯','⚡','🌙','🌀','🔥'], ['#eab308','#f59e0b','#18181b','#f97316','#facc15']);

    // G2) 15 NEW TREE CLIMBERS & CANOPY ACROBATS (canClimb: true!)
    mk('treefrog',         'Emerald Tree Frog',   '🐸', 'Sticky-Toe Canopy Climber','#16a34a', '#fef08a', '#ea580c',  90, 1.28, 1.06, { canClimb: true, canPounce: true, pounceMax: 34, isAquatic: true, ecoRole: 'prey' }, ['Tongue Whip','Leaf Vault','Rain Croak','Splash Spin','Canopy Hopper'], ['🐸','🌳','💦','🌀','✨'], ['#22c55e','#f97316','#38bdf8','#84cc16','#facc15']);
    mk('iguana',           'Canopy Green Iguana', '🦎', 'Sun-Basking Tree Lizard',  '#15803d', '#86efac', '#14532d', 124, 1.20, 1.16, { canClimb: true, isAquatic: true, ecoRole: 'chill' }, ['Tail Lash','Branch Sprint','Crest Flare','Scale Cyclone','Jungle King'],       ['🦎','🌳','💥','🌀','🌿'], ['#22c55e','#16a34a','#84cc16','#15803d','#facc15']);
    mk('sugarglider',      'Sugar Glider',        '🐿️', 'Treetop Sky-Glider',       '#94a3b8', '#f8fafc', '#334155',  92, 1.34, 1.06, { canClimb: true, isBird: true, canBurrow: true, canRoll: true, ecoRole: 'prey' }, ['Glider Tap','Canopy Swoop','Night Chirp','Fluff Ball','Starlight Glide'], ['🐿️','🌳','🪽','🌀','✨'], ['#cbd5e1','#38bdf8','#a5b4fc','#94a3b8','#facc15']);
    mk('tarsier',          'Big-Eye Tarsier',     '🐒', 'Night-Vision Tree Leaper', '#78624f', '#e7d5c2', '#44362a',  88, 1.32, 1.08, { canClimb: true, canPounce: true, pounceMax: 36, ecoRole: 'prey' }, ['Night Grab','Branch Rocket','Sonar Squeak','Grip Spin','Treetop Ghost'],       ['🐒','🌳','👀','🌀','✨'], ['#a16207','#facc15','#38bdf8','#f59e0b','#fde047']);
    mk('opossum',          'Tree Opossum',        '🐭', 'Prehensile Tail Climber',  '#cbd5e1', '#ffffff', '#64748b', 102, 1.20, 1.08, { canClimb: true, canBurrow: true, canRoll: true, ecoRole: 'prey' }, ['Tail Hang','Branch Roll','Hiss Bluff','Furball Spin','Midnight Bandit'],       ['🐭','🌳','🕳️','🌀','🌙'], ['#94a3b8','#cbd5e1','#f59e0b','#64748b','#facc15']);
    mk('pinemarten',       'Pine Marten',         '🦡', 'Lightning Canopy Hunter',  '#78350f', '#fde68a', '#451a03', 118, 1.34, 1.24, { canClimb: true, canPounce: true, pounceMax: 35, ecoRole: 'predator' }, ['Pine Slash','Treetop Pounce','Forest Snarl','Branch Cyclone','Timber Ace'], ['🦡','🌳','⚡','🌀','🔥'], ['#b45309','#22c55e','#f59e0b','#78350f','#facc15']);
    mk('kinkajou',         'Honey Kinkajou',      '🐒', 'Golden Rainforest Climber','#b47b4a', '#fef3c7', '#78350f', 116, 1.24, 1.14, { canClimb: true, ecoRole: 'chill' },     ['Honey Paw','Vine Swing','Night Bark','Tail Whirl','Sweet Canopy'],                  ['🐒','🌳','🍯','🌀','✨'], ['#d97706','#facc15','#22c55e','#f59e0b','#fde047']);
    mk('binturong',        'Bearcat Binturong',   '🐻', 'Popcorn-Scented Climber',  '#18181b', '#52525b', '#09090b', 152, 1.14, 1.22, { canClimb: true, ecoRole: 'chill' },     ['Bearcat Claw','Branch Drop','Canopy Growl','Tail Grip Spin','Shadow Bearcat'],      ['🐻','🌳','💥','🌀','🌙'], ['#3f3f46','#22c55e','#f59e0b','#71717a','#facc15']);
    mk('fossa',            'Madagascar Fossa',    '🐆', 'Apex Treetop Predator',    '#9a5b32', '#e7cfa6', '#5c341a', 136, 1.32, 1.30, { canClimb: true, canPounce: true, pounceMax: 38, ecoRole: 'predator' }, ['Canopy Fang','Tree-to-Tree Leap','Island Roar','Acrobat Cyclone','Apex Fossa'], ['🐆','🌳','⚡','🌀','🔥'], ['#c2410c','#ef4444','#f59e0b','#ea580c','#facc15']);
    mk('snowmonkey',       'Snow Macaque',        '🐒', 'Hot-Spring Mountain Ape',  '#d6c7b8', '#f5f0e6', '#ef4444', 124, 1.24, 1.16, { canClimb: true, canPounce: true, pounceMax: 32, ecoRole: 'chill' }, ['Snowball Toss','Pine Leap','Steam Howl','Winter Twirl','Mountain Troop'],      ['🐒','❄️','🌳','🌀','🔥'], ['#e2e8f0','#ef4444','#38bdf8','#f59e0b','#facc15']);
    mk('bushbaby',         'Night Bushbaby',      '🐒', 'Spring-Loaded Tree Sprite','#a8a29e', '#f5f5f4', '#57534e',  90, 1.36, 1.06, { canClimb: true, canPounce: true, pounceMax: 37, ecoRole: 'prey' }, ['Spring Tap','Super Boing','Night Cry','Fluff Vortex','Moon Leaper'],           ['🐒','🌳','🚀','🌀','🌙'], ['#a8a29e','#facc15','#38bdf8','#818cf8','#fde047']);
    mk('gecko',            'Neon Day Gecko',      '🦎', 'Wall & Tree Climbing Gem', '#22c55e', '#fef08a', '#ef4444',  92, 1.32, 1.08, { canClimb: true, ecoRole: 'prey' },      ['Sticky Zap','Bark Dash','Neon Flash','Emerald Spin','Sun Gecko'],                   ['🦎','🌳','✨','🌀','⚡'], ['#22c55e','#ef4444','#38bdf8','#4ade80','#facc15']);
    mk('tamandua',         'Tree Anteater',       '🐾', 'Vested Canopy Climber',    '#fde68a', '#18181b', '#78350f', 126, 1.18, 1.18, { canClimb: true, canBurrow: true, ecoRole: 'chill' }, ['Canopy Claw','Branch Rush','Mound Crack','Vest Spin','Tree Guardian'],          ['🐾','🌳','🕳️','🌀','⚡'], ['#eab308','#18181b','#22c55e','#f59e0b','#facc15']);
    mk('margay',           'Acrobat Margay',      '🐆', 'Upside-Down Tree Cat',     '#d99b43', '#fef3c7', '#451a03', 118, 1.32, 1.24, { canClimb: true, canPounce: true, pounceMax: 39, ecoRole: 'predator' }, ['Ankle-Twist Slash','High-Canopy Pounce','Forest Hiss','Spot Cyclone','Tree Ghost'], ['🐆','🌳','⚡','🌀','🔥'], ['#f59e0b','#22c55e','#ef4444','#eab308','#facc15']);
    mk('treeporcupine',    'Canopy Porcupine',    '🦔', 'Spiky Branch Climber',     '#57402a', '#d6c1b0', '#291e14', 138, 1.14, 1.20, { canClimb: true, canRoll: true, ecoRole: 'chill' }, ['Quill Jab','Spiky Drop Roll','Spine Burst','Needle Wheel','Bark Fortress'],      ['🦔','🌳','🌀','💥','🛡️'], ['#78350f','#f59e0b','#ef4444','#a16207','#facc15']);

    // G3) 10 NEW CHILL ANIMALS (Peaceful unless attacked — strong neutral defenders!)
    mk('waterbuffalo',     'Water Buffalo',       '🐃', 'Chill River Horn Tank',    '#334155', '#64748b', '#0f172a', 205, 1.10, 1.28, { isAquatic: true, ecoRole: 'chill' },    ['Wide Horn Ram','River Charge','Mud Quake','Tide Stampede','Marsh Titan'],           ['🐃','🌊','💥','🌀','👑'], ['#475569','#38bdf8','#f59e0b','#0ea5e9','#facc15']);
    mk('tapir',            'Malayan Tapir',       '🐾', 'Two-Tone Jungle Wanderer', '#18181b', '#f8fafc', '#27272a', 158, 1.16, 1.16, { isAquatic: true, ecoRole: 'chill' },    ['Snout Boop','River Trot','Forest Whistle','Tuxedo Spin','Rainforest Peace'],        ['🐾','🌿','💦','🌀','✨'], ['#27272a','#f8fafc','#22c55e','#38bdf8','#facc15']);
    mk('okapi',            'Forest Okapi',        '🦒', 'Zebra-Legged Jungle Ghost','#7c2d12', '#ffffff', '#431407', 150, 1.26, 1.16, { ecoRole: 'chill' },                     ['Stripe Kick','Canopy Stride','Quiet Echo','Forest Whirl','Hidden Legend'],          ['🦒','🌿','💨','🌀','✨'], ['#9a3412','#f8fafc','#22c55e','#f59e0b','#facc15']);
    mk('warthog',          'Savanna Warthog',     '🐗', 'Chill Tusked Sprinter',    '#785a46', '#d6c1b0', '#443225', 152, 1.24, 1.24, { canBurrow: true, ecoRole: 'chill' },    ['Up-Tusk Gore','Dust Stampede','Savanna Grunt','Hog Cyclone','Hakuna Charge'],       ['🐗','🏜️','💥','🌀','🔥'], ['#92400e','#f59e0b','#ea580c','#d97706','#facc15']);
    mk('dugong',           'Reef Dugong',         '🦭', 'Chill Seagrass Siren',     '#64748b', '#e2e8f0', '#334155', 184, 1.12, 1.14, { isAquatic: true, isOceanOnly: true, ecoRole: 'chill' }, ['Tail Fluke','Lagoon Drift','Ocean Hum','Kelp Swirl','Sea Serenity'], ['🦭','🌊','🌿','🌀','✨'], ['#64748b','#38bdf8','#22c55e','#0ea5e9','#facc15']);
    mk('sunbear',          'Honey Sun Bear',      '🐻', 'Golden-Chest Tree Bear',   '#18181b', '#facc15', '#09090b', 168, 1.16, 1.26, { canClimb: true, ecoRole: 'chill' },     ['Sun Claw','Honey Charge','Solar Roar','Canopy Spin','Golden Chest'],                ['🐻','☀️','🌳','🌀','🍯'], ['#18181b','#facc15','#f59e0b','#22c55e','#fde047']);
    mk('spectacledbear',   'Andean Bear',         '🐻', 'Cloud-Forest Climber',     '#27272a', '#fef3c7', '#09090b', 174, 1.14, 1.26, { canClimb: true, ecoRole: 'chill' },     ['Cloud Paw','Andes Lunge','Peak Growl','Mist Cyclone','Mountain Guardian'],          ['🐻','☁️','🌳','🌀','👑'], ['#3f3f46','#fef08a','#38bdf8','#f59e0b','#facc15']);
    mk('gianttortoise',    'Giant Tortoise',      '🐢', 'Unbreakable Island Tank',  '#57534e', '#a8a29e', '#292524', 245, 0.92, 1.20, { ecoRole: 'chill' },                     ['Shell Bash','Boulder Slide','Centurion Quake','Fortress Spin','Ancient Sage'],      ['🐢','🛡️','💥','🌀','👑'], ['#78716c','#22c55e','#f59e0b','#a8a29e','#facc15']);
    mk('alpaca',           'Fluffy Alpaca',       '🦙', 'Chill Cloud-Wool Hopper',  '#fef3c7', '#ffffff', '#d97706', 132, 1.24, 1.10, { ecoRole: 'chill' },                     ['Fluff Kick','Andes Prance','Spit Splash','Wool Twister','Cozy Sovereign'],          ['🦙','☁️','💦','🌀','✨'], ['#fef3c7','#f59e0b','#38bdf8','#22c55e','#facc15']);
    mk('wildhorse',        'Mustang Stallion',    '🐎', 'Thunder-Hoof Free Spirit', '#78350f', '#fef3c7', '#18181b', 162, 1.38, 1.24, { canPounce: true, pounceMax: 35, ecoRole: 'chill' }, ['Hoof Kick','Wild Gallop','Thunder Neigh','Mane Cyclone','Plains Spirit'],       ['🐎','💨','⚡','🌀','👑'], ['#92400e','#f59e0b','#eab308','#ef4444','#facc15']);

    // G4) 10 NEW AGILE PREY ANIMALS (Weaker in combat — dodge, hide, burrow, climb or flee!)
    mk('impala',           'Savanna Impala',      '🦌', 'High-Vault Prey Sprinter', '#c27a3a', '#ffffff', '#451a03', 102, 1.40, 1.06, { canPounce: true, pounceMax: 38, ecoRole: 'prey' }, ['Horn Tap','Sky-High Vault','Herd Alert','Gazelle Blur','Wind Runner'],           ['🦌','🚀','💨','🌀','⚡'], ['#f59e0b','#facc15','#22c55e','#fb923c','#fde047']);
    mk('springbok',        'Pronking Springbok',  '🦌', 'Bounce-Leap Plains Prey',  '#b47b4a', '#ffffff', '#78350f',  98, 1.42, 1.04, { canPounce: true, pounceMax: 40, ecoRole: 'prey' }, ['Pronk Kick','Rocket Bounce','Plains Call','Spiral Dash','Spring Flash'],         ['🦌','🚀','⚡','🌀','✨'], ['#d97706','#facc15','#38bdf8','#f59e0b','#fde047']);
    mk('dikdik',           'Tiny Dik-Dik',        '🦌', 'Pocket Bush-Dodging Deer', '#a17a58', '#fef3c7', '#5c4033',  84, 1.36, 1.00, { ecoRole: 'prey' },                      ['Tiny Hoof','Bush Zigzag','Whistle Sneeze','Leaf Blur','Mini Sprinter'],             ['🦌','🌿','💨','🌀','✨'], ['#c28b59','#22c55e','#facc15','#38bdf8','#fbbf24']);
    mk('cottontail',       'Cottontail Bunny',    '🐰', 'Meadow Bush-Hopping Prey', '#a88b73', '#ffffff', '#785a46',  86, 1.32, 1.02, { canBurrow: true, canRoll: true, ecoRole: 'prey' }, ['Fluff Kick','Cotton Ball Roll','Clover Thump','Burrow Spin','Meadow Flash'],    ['🐰','🕳️','🌀','🌿','✨'], ['#d6c1b0','#22c55e','#f472b6','#facc15','#ffffff']);
    mk('fieldmouse',       'Harvest Mouse',       '🐭', 'Tiny Grass-Climbing Prey', '#b47b4a', '#fef3c7', '#78522d',  78, 1.36, 0.98, { canBurrow: true, canRoll: true, canClimb: true, ecoRole: 'prey' }, ['Whisker Nip','Wheat Ball Roll','Squeak Dodge','Tail Twirl','Mini Escape'],      ['🐭','🕳️','🌳','🌀','⚡'], ['#d97706','#facc15','#22c55e','#fb923c','#fde047']);
    mk('dormouse',         'Sleepy Dormouse',     '🐭', 'Cozy Tree-Hollow Roller',  '#ca8a04', '#fef9c3', '#854d0e',  82, 1.28, 0.98, { canBurrow: true, canRoll: true, canClimb: true, ecoRole: 'prey' }, ['Acorn Bonk','Cozy Ball Roll','Yawn Wave','Hollow Spin','Dream Dash'],           ['🐭','🌳','🌀','🕳️','✨'], ['#eab308','#facc15','#a855f7','#22c55e','#fde047']);
    mk('lemming',          'Tundra Lemming',      '🐹', 'Snow-Tunnel Prey Ball',    '#a16207', '#fef3c7', '#18181b',  84, 1.30, 1.02, { canBurrow: true, canRoll: true, ecoRole: 'prey' }, ['Snow Nip','Ice Marble Roll','Tundra Squeak','Drift Spin','Arctic Burrow'],       ['🐹','❄️','🕳️','🌀','⚡'], ['#f59e0b','#38bdf8','#bae6fd','#eab308','#facc15']);
    mk('fawn',             'Spotted Fawn',        '🦌', 'Forest Meadow Prey',       '#c28b59', '#ffffff', '#78350f',  92, 1.34, 1.00, { ecoRole: 'prey' },                      ['Dainty Kick','Meadow Bound','Soft Bleat','Spot Twirl','Forest Spirit'],             ['🦌','🌿','✨','🌀','💚'], ['#d97706','#22c55e','#fef3c7','#facc15','#4ade80']);
    mk('parrotfish',       'Rainbow Parrotfish',  '🐠', 'Coral-Munching Reef Prey', '#06b6d4', '#f472b6', '#facc15',  88, 1.34, 1.02, { isAquatic: true, isOceanOnly: true, ecoRole: 'prey' }, ['Coral Nibble','Rainbow Dart','Bubble Shield','Reef Swirl','Prism Fish'],   ['🐠','🌈','🫧','🌀','✨'], ['#06b6d4','#f472b6','#facc15','#22c55e','#38bdf8']);
    mk('robin',            'Woodland Robin',      '🐦', 'Red-Breast Meadow Bird',   '#785a46', '#ef4444', '#443225',  82, 1.36, 1.00, { isBird: true, ecoRole: 'prey' },        ['Berry Peck','Breeze Swoop','Dawn Chirp','Wing Flutter','Spring Flight'],            ['🐦','🪽','🎵','🌀','✨'], ['#ef4444','#38bdf8','#22c55e','#f97316','#facc15']);
  })();

  // Tag Sliders (`canSlide`), Burrowers (`canBurrow`), Rollers (`canRoll`), Tree Climbers (`canClimb`),
  // Extinct Lost Island Unlocks (`isExtinct`), AND 3-Tier Ecosystem Roles (`ecoRole`: 'prey' | 'chill' | 'predator')!
  (function applySpecialMovementTraits() {
    const SLIDERS = new Set(['penguin', 'seal', 'walrus', 'otter', 'platypus']);
    const BURROWERS = new Set(['hamster', 'rabbit', 'hedgehog', 'armadillo', 'porcupine', 'meerkat', 'ferret', 'squirrel', 'beaver', 'wolverine', 'raccoon', 'fox']);
    const ROLLERS = new Set(['hamster', 'rabbit', 'hedgehog', 'armadillo', 'porcupine', 'meerkat', 'ferret', 'squirrel', 'panda', 'koala']);
    const CLIMBERS = new Set([
      'koala', 'squirrel', 'redsquirrel', 'flyingsquirrel', 'chipmunk', 'monkey', 'chimpanzee', 'chimp', 'spidermonkey',
      'lemur', 'orangutan', 'gibbon', 'baboon', 'mandrill', 'redpanda', 'raccoon', 'sloth', 'cat', 'jaguar',
      'snowleopard', 'cloudleopard', 'panther', 'lynx', 'ocelot', 'bobcat', 'chameleon', 'bear', 'grizzlybear',
      'treefrog', 'iguana', 'sugarglider', 'tarsier', 'opossum', 'pinemarten', 'kinkajou', 'binturong', 'fossa',
      'snowmonkey', 'bushbaby', 'gecko', 'tamandua', 'margay', 'treeporcupine', 'giantgroundsloth', 'sunbear',
      'spectacledbear', 'fieldmouse', 'dormouse', 'gorilla'
    ]);
    const EXTINCT = new Set([
      'trex', 'triceratops', 'stegosaurus', 'spinosaurus', 'ankylosaurus', 'velociraptor', 'mammoth', 'pterodactyl',
      'megalodon', 'sabertooth', 'direwolf', 'dodo', 'brachiosaurus', 'diplodocus', 'parasaurolophus', 'carnotaurus',
      'dimetrodon', 'plesiosaur', 'mosasaurus', 'quetzalcoatlus', 'megaloceros', 'giantgroundsloth', 'terrorbird',
      'archelon', 'woollyrhino', 'thylacine'
    ]);
    const PREY_IDS = new Set([
      'hamster', 'goldenhamster', 'robohamster', 'rabbit', 'dwarfrabbit', 'arctichare', 'jackrabbit', 'cottontail',
      'hedgehog', 'meerkat', 'squirrel', 'redsquirrel', 'flyingsquirrel', 'chipmunk', 'prairiedog', 'groundhog',
      'mole', 'guineapig', 'chinchilla', 'gerbil', 'gopher', 'quokka', 'jerboa', 'marmot', 'pika', 'koala', 'frog',
      'treefrog', 'sugarglider', 'tarsier', 'opossum', 'bushbaby', 'gecko', 'fieldmouse', 'dormouse', 'lemming',
      'stag', 'gazelle', 'reindeer', 'zebra', 'impala', 'springbok', 'dikdik', 'fawn', 'penguin', 'kingpenguin',
      'rockhopper', 'adelie', 'gentoo', 'puffin', 'harpseal', 'hummingbird', 'bluejay', 'cardinal',
      'robin', 'dodo', 'parasaurolophus',
      'clownfish', 'seahorse', 'parrotfish', 'axolotl', 'chameleon', 'lemur', 'monkey', 'spidermonkey'
    ]);
    const CHILL_IDS = new Set([
      'elephant', 'rhino', 'hippo', 'giraffe', 'panda', 'buffalo', 'bison', 'yak', 'muskox', 'moose', 'camel',
      'llama', 'alpaca', 'sloth', 'giantgroundsloth', 'gorilla', 'orangutan', 'chimpanzee', 'gibbon', 'baboon',
      'mandrill', 'snowmonkey', 'capybara', 'wombat', 'beaver', 'platypus', 'armadillo', 'porcupine', 'treeporcupine',
      'pangolin', 'echidna', 'anteater', 'tamandua', 'skunk', 'ostrich', 'cassowary', 'walrus', 'seal', 'elephantseal',
      'weddellseal', 'furseal', 'sealion', 'otter', 'seaotter', 'manatee', 'dugong', 'bluewhale', 'whaleshark',
      'beluga', 'narwhal', 'turtle', 'archelon', 'gianttortoise', 'mantaray', 'dolphin', 'pufferfish',
      'triceratops', 'stegosaurus', 'ankylosaurus', 'mammoth', 'brachiosaurus', 'diplodocus', 'plesiosaur',
      'megaloceros', 'woollyrhino', 'waterbuffalo', 'tapir', 'okapi', 'warthog', 'sunbear', 'spectacledbear',
      'wildhorse', 'iguana', 'kinkajou', 'binturong', 'kangaroo', 'boar', 'redpanda',
      'flamingo', 'swan', 'cockatoo', 'parrot', 'toucan', 'peacock', 'stork', 'crane'
    ]);
    // Only social animals (packs, herds, prides, pods, troops, flocks, colonies, mobs, clans & schools) can form Packs!
    const SOCIAL_IDS = new Set([
      // Pack hunters & social carnivores
      'dog', 'wolf', 'direwolf', 'coyote', 'jackal', 'dingo', 'wilddog', 'hyena', 'lion', 'whitelion', 'cheetah', 'velociraptor',
      // Herds & social grazers
      'zebra', 'elephant', 'giraffe', 'buffalo', 'waterbuffalo', 'bison', 'yak', 'muskox', 'stag', 'reindeer', 'gazelle',
      'impala', 'springbok', 'wildhorse', 'camel', 'llama', 'alpaca', 'hippo', 'warthog', 'boar', 'kangaroo', 'fawn',
      'mammoth', 'triceratops', 'brachiosaurus', 'diplodocus', 'parasaurolophus', 'megaloceros', 'stegosaurus',
      // Primate troops
      'monkey', 'chimpanzee', 'gorilla', 'baboon', 'mandrill', 'lemur', 'snowmonkey', 'gibbon',
      // Social colonies, mobs & families
      'meerkat', 'prairiedog', 'capybara', 'otter', 'seaotter', 'beaver', 'guineapig', 'chinchilla', 'gerbil',
      'marmot', 'rabbit', 'dwarfrabbit', 'cottontail', 'mongoose', 'bat', 'sugarglider', 'lemming', 'fieldmouse', 'quokka',
      // Social bird colonies & flocks
      'penguin', 'kingpenguin', 'rockhopper', 'adelie', 'gentoo', 'puffin', 'flamingo', 'parrot', 'cockatoo',
      'toucan', 'raven', 'pelican', 'swan', 'crane', 'stork', 'ostrich', 'peacock', 'dodo', 'bluejay', 'robin', 'pterodactyl',
      // Ocean pods, rookeries & schools
      'dolphin', 'orca', 'beluga', 'narwhal', 'seal', 'harpseal', 'elephantseal', 'weddellseal', 'furseal', 'sealion',
      'walrus', 'manatee', 'dugong', 'clownfish', 'parrotfish', 'mantaray', 'barracuda', 'squid', 'jellyfish', 'hammerhead', 'plesiosaur'
    ]);

    // Natural Habitat Biomes for ALL 240 playable animals (so each animal spawns right in its real natural home!)
    const HABITAT_SETS = {
      savanna: new Set([
        'lion', 'whitelion', 'liger', 'zebra', 'giraffe', 'elephant', 'rhino', 'cheetah', 'hyena', 'hippo',
        'ostrich', 'warthog', 'impala', 'springbok', 'dikdik', 'gazelle', 'serval', 'wilddog', 'baboon',
        'mongoose', 'honeybadger', 'jackal', 'caracal', 'buffalo', 'wildhorse'
      ]),
      jungle: new Set([
        'jaguar', 'tiger', 'panther', 'gorilla', 'monkey', 'chimpanzee', 'orangutan', 'gibbon', 'mandrill',
        'lemur', 'toucan', 'parrot', 'cockatoo', 'hornbill', 'harpyeagle', 'hummingbird', 'sloth', 'chameleon',
        'ocelot', 'margay', 'cloudleopard', 'fossa', 'kinkajou', 'binturong', 'tarsier', 'bushbaby', 'treefrog',
        'iguana', 'gecko', 'tapir', 'okapi', 'sunbear', 'spectacledbear', 'anteater', 'tamandua', 'capybara',
        'cassowary', 'koala', 'sugarglider', 'treeporcupine', 'gianttortoise', 'komodo'
      ]),
      arctic: new Set([
        'bear', 'snowleopard', 'penguin', 'kingpenguin', 'rockhopper', 'adelie', 'gentoo', 'seal', 'harpseal',
        'leopardseal', 'elephantseal', 'weddellseal', 'furseal', 'sealion', 'seaotter', 'walrus', 'puffin',
        'arcticfox', 'arctichare', 'reindeer', 'muskox', 'yak', 'moose', 'wolverine', 'lemming', 'pika',
        'whitetiger', 'frostdragon', 'snowmonkey', 'albatross'
      ]),
      desert: new Set([
        'camel', 'meerkat', 'fennec', 'coyote', 'kangaroo', 'dingo', 'armadillo', 'jackrabbit', 'jerboa',
        'gerbil', 'prairiedog', 'pangolin', 'echidna', 'quokka', 'wombat', 'tasdevil', 'condor', 'llama', 'alpaca'
      ]),
      bamboo: new Set(['panda', 'redpanda', 'crane', 'peacock', 'waterbuffalo']),
      swamp: new Set(['croc', 'alligator', 'frog', 'platypus', 'beaver', 'heron', 'stork', 'pelican', 'flamingo', 'kingfisher', 'axolotl', 'kingcrab', 'otter']),
      sakura: new Set(['fox', 'manedwolf', 'stag', 'fawn', 'bluejay', 'cardinal', 'swan', 'robin']),
      volcano: new Set(['dragon', 'phoenix', 'boar']),
      crystal: new Set(['griffin', 'thunderroc', 'bat', 'owl', 'raven', 'lynx', 'cougar', 'bobcat']),
      sky: new Set(['eagle', 'baldeagle', 'falcon', 'hawk', 'osprey'])
    };

    PLAYABLE.forEach(sp => {
      if (SLIDERS.has(sp.id)) sp.canSlide = true;
      if (BURROWERS.has(sp.id)) sp.canBurrow = true;
      if (ROLLERS.has(sp.id)) sp.canRoll = true;
      if (CLIMBERS.has(sp.id)) sp.canClimb = true;
      if (EXTINCT.has(sp.id)) sp.isExtinct = true;
      sp.isSocial = SOCIAL_IDS.has(sp.id);
      if (!sp.ecoRole) {
        if (PREY_IDS.has(sp.id)) sp.ecoRole = 'prey';
        else if (CHILL_IDS.has(sp.id)) sp.ecoRole = 'chill';
        else sp.ecoRole = 'predator';
      }
      if (sp.isOceanOnly) {
        sp.habitat = 'ocean';
      } else if (sp.isExtinct) {
        sp.habitat = 'extinct';
      } else {
        let found = 'meadow';
        for (const [hab, set] of Object.entries(HABITAT_SETS)) {
          if (set.has(sp.id)) { found = hab; break; }
        }
        sp.habitat = found;
      }
    });
  })();

  const COAT_TINTS = [
    { name: 'Natural',  body: null,      belly: null },
    { name: 'Golden',   body: '#f59e0b', belly: '#fef3c7' },
    { name: 'Midnight', body: '#334155', belly: '#cbd5e1' },
    { name: 'Snowy',    body: '#e2e8f0', belly: '#ffffff' },
    { name: 'Cinnamon', body: '#c2410c', belly: '#ffedd5' },
    { name: 'Emerald',  body: '#10b981', belly: '#d1fae5' },
    { name: 'Cyber',    body: '#0ea5e9', belly: '#e0f2fe' }
  ];

  // WILD ECOSYSTEM SPECIES — 3-TIER ECOSYSTEM: 'prey' (flee), 'chill' (peaceful unless provoked!), & 'predator' (MUCH STRONGER HP & DMG!)
  const WILD_SPECIES = {
    // --- PREY SPECIES (Abundant herds! Graze, roam, flee from Predators & Player, drop juicy Meat!) ---
    bunny:         { name: 'Meadow Bunny',       role: 'prey',     biome: 'meadow',   col: '#f5f5f4', belly: '#ffffff', hp: 32,  dmg: 0,  spd: 148, xp: 18, r: 15, hostile: false, shape: 'bunny' },
    meadow_deer:   { name: 'Meadow Deer',        role: 'prey',     biome: 'meadow',   col: '#c28b59', belly: '#fef3c7', hp: 56,  dmg: 0,  spd: 164, xp: 28, r: 21, hostile: false, shape: 'stag' },
    zebra_prey:    { name: 'Plains Zebra',       role: 'prey',     biome: 'savanna',  col: '#f8fafc', belly: '#e2e8f0', hp: 68,  dmg: 0,  spd: 174, xp: 34, r: 23, hostile: false, shape: 'zebra' },
    wild_squirrel: { name: 'Forest Squirrel',    role: 'prey',     biome: 'meadow',   col: '#c2410c', belly: '#ffedd5', hp: 30,  dmg: 0,  spd: 168, xp: 18, r: 14, hostile: false, shape: 'squirrel' },
    wild_impala:   { name: 'Savanna Impala',     role: 'prey',     biome: 'savanna',  col: '#d99b43', belly: '#ffffff', hp: 54,  dmg: 0,  spd: 178, xp: 28, r: 20, hostile: false, shape: 'gazelle' },
    savanna_wildebeest: { name: 'Savanna Wildebeest', role: 'prey', biome: 'savanna', col: '#574c45', belly: '#a89f96', hp: 82, dmg: 0, spd: 170, xp: 38, r: 25, hostile: false, shape: 'buffalo' },
    jungle_monkey: { name: 'Canopy Monkey',      role: 'prey',     biome: 'jungle',   col: '#92400e', belly: '#fde68a', hp: 48,  dmg: 0,  spd: 168, xp: 26, r: 18, hostile: false, shape: 'monkey' },
    wild_koala:    { name: 'Eucalyptus Koala',   role: 'prey',     biome: 'jungle',   col: '#94a3b8', belly: '#f1f5f9', hp: 52,  dmg: 0,  spd: 132, xp: 26, r: 18, hostile: false, shape: 'koala' },
    arctic_hare:   { name: 'Snow Hare',          role: 'prey',     biome: 'arctic',   col: '#f8fafc', belly: '#e0f2fe', hp: 36,  dmg: 0,  spd: 170, xp: 22, r: 16, hostile: false, shape: 'rabbit' },
    penguin:       { name: 'Emperor Penguin',    role: 'prey',     biome: 'arctic',   col: '#0f172a', belly: '#f8fafc', hp: 50,  dmg: 0,  spd: 140, xp: 26, r: 19, hostile: false, shape: 'penguin' },
    meerkat_prey:  { name: 'Desert Meerkat',     role: 'prey',     biome: 'desert',   col: '#d6a16b', belly: '#fef3c7', hp: 34,  dmg: 0,  spd: 162, xp: 20, r: 15, hostile: false, shape: 'meerkat' },
    wild_gazelle:  { name: 'Desert Gazelle',     role: 'prey',     biome: 'desert',   col: '#d4a359', belly: '#ffffff', hp: 56,  dmg: 0,  spd: 180, xp: 30, r: 20, hostile: false, shape: 'gazelle' },
    sakura_stag:   { name: 'Blossom Stag',       role: 'prey',     biome: 'sakura',   col: '#a16207', belly: '#fef3c7', hp: 68,  dmg: 0,  spd: 164, xp: 34, r: 23, hostile: false, shape: 'stag' },
    wild_quokka:   { name: 'Blossom Quokka',     role: 'prey',     biome: 'sakura',   col: '#b47b4a', belly: '#fef3c7', hp: 38,  dmg: 0,  spd: 156, xp: 22, r: 16, hostile: false, shape: 'quokka' },
    swamp_frog:    { name: 'Marsh Frog',         role: 'prey',     biome: 'swamp',    col: '#22c55e', belly: '#bbf7d0', hp: 36,  dmg: 0,  spd: 148, xp: 22, r: 16, hostile: false, shape: 'frog' },
    wild_flamingo: { name: 'Lagoon Flamingo',    role: 'prey',     biome: 'swamp',    col: '#f472b6', belly: '#fce7f3', hp: 46,  dmg: 0,  spd: 154, xp: 26, r: 19, hostile: false, shape: 'flamingo' },
    mush_koala:    { name: 'Spore Koala',        role: 'prey',     biome: 'mushroom', col: '#a78bfa', belly: '#f5f3ff', hp: 54,  dmg: 0,  spd: 134, xp: 28, r: 19, hostile: false, shape: 'koala' },
    crystal_hare:  { name: 'Amethyst Hare',      role: 'prey',     biome: 'crystal',  col: '#c084fc', belly: '#f5f3ff', hp: 48,  dmg: 0,  spd: 174, xp: 32, r: 17, hostile: false, shape: 'rabbit' },
    crystal_elk:   { name: 'Prism Crystal Elk',  role: 'prey',     biome: 'crystal',  col: '#38bdf8', belly: '#e0f2fe', hp: 82,  dmg: 0,  spd: 165, xp: 42, r: 25, hostile: false, shape: 'moose' },
    reef_fish:     { name: 'Tropical Reef Fish', role: 'prey',     biome: 'ocean',    col: '#f59e0b', belly: '#fef08a', hp: 28,  dmg: 0,  spd: 148, xp: 18, r: 16, hostile: false, aquatic: true, shape: 'fish' },
    manta:         { name: 'Giant Manta Ray',    role: 'prey',     biome: 'ocean',    col: '#0284c7', belly: '#e0f2fe', hp: 74,  dmg: 0,  spd: 158, xp: 36, r: 25, hostile: false, aquatic: true, shape: 'manta' },
    wild_turtle:   { name: 'Coral Sea Turtle',   role: 'prey',     biome: 'ocean',    col: '#15803d', belly: '#bbf7d0', hp: 72,  dmg: 0,  spd: 136, xp: 32, r: 22, hostile: false, aquatic: true, shape: 'turtle' },
    sky_owl:       { name: 'Cloud Owl',          role: 'prey',     biome: 'sky',      col: '#e0f2fe', belly: '#ffffff', hp: 56,  dmg: 0,  spd: 156, xp: 28, r: 20, hostile: false, flying: true, shape: 'owl' },
    sky_swan:      { name: 'Celestial Swan',     role: 'prey',     biome: 'sky',      col: '#ffffff', belly: '#bae6fd', hp: 64,  dmg: 0,  spd: 160, xp: 32, r: 21, hostile: false, flying: true, shape: 'swan' },

    // --- CHILL (NEUTRAL) SPECIES — DON'T ATTACK UNLESS YOU ATTACK THEM FIRST! ---
    chill_capybara:{ name: 'Chill Capybara',     role: 'chill',    biome: 'meadow',   col: '#9a6b44', belly: '#e7cfa6', hp: 135, dmg: 22, spd: 138, xp: 42, r: 22, hostile: false, shape: 'capybara' },
    chill_bison:   { name: 'Prairie Bison',      role: 'chill',    biome: 'meadow',   col: '#573619', belly: '#a88b73', hp: 210, dmg: 38, spd: 146, xp: 64, r: 28, hostile: false, shape: 'bison' },
    chill_elephant:{ name: 'Savanna Elephant',   role: 'chill',    biome: 'savanna',  col: '#94a3b8', belly: '#cbd5e1', hp: 260, dmg: 44, spd: 132, xp: 78, r: 32, hostile: false, shape: 'elephant' },
    chill_giraffe: { name: 'Gentle Giraffe',     role: 'chill',    biome: 'savanna',  col: '#f59e0b', belly: '#fef3c7', hp: 185, dmg: 32, spd: 154, xp: 56, r: 27, hostile: false, shape: 'giraffe' },
    savanna_ostrich:{ name: 'Savanna Ostrich',   role: 'chill',    biome: 'savanna',  col: '#1e293b', belly: '#f8fafc', hp: 120, dmg: 24, spd: 182, xp: 44, r: 22, hostile: false, shape: 'ostrich' },
    savanna_warthog:{ name: 'Savanna Warthog',   role: 'chill',    biome: 'savanna',  col: '#785a46', belly: '#d6c1b0', hp: 145, dmg: 30, spd: 158, xp: 48, r: 22, hostile: false, shape: 'warthog' },
    chill_gorilla: { name: 'Jungle Silverback',  role: 'chill',    biome: 'jungle',   col: '#334155', belly: '#94a3b8', hp: 215, dmg: 40, spd: 148, xp: 66, r: 27, hostile: false, shape: 'gorilla' },
    chill_hippo:   { name: 'River Hippo',        role: 'chill',    biome: 'swamp',    col: '#7c6f78', belly: '#d6ced4', hp: 240, dmg: 42, spd: 136, xp: 70, r: 30, hostile: false, shape: 'hippo' },
    chill_rhino:   { name: 'Armored Rhino',      role: 'chill',    biome: 'savanna',  col: '#64748b', belly: '#cbd5e1', hp: 255, dmg: 45, spd: 142, xp: 76, r: 31, hostile: false, shape: 'rhino' },
    chill_walrus:  { name: 'Arctic Walrus',      role: 'chill',    biome: 'arctic',   col: '#785a46', belly: '#d6c1b0', hp: 195, dmg: 36, spd: 126, xp: 58, r: 28, hostile: false, shape: 'walrus' },
    chill_moose:   { name: 'Tundra Moose',       role: 'chill',    biome: 'arctic',   col: '#573619', belly: '#a88b73', hp: 205, dmg: 38, spd: 150, xp: 62, r: 28, hostile: false, shape: 'moose' },
    desert_camel:  { name: 'Chill Dune Camel',   role: 'chill',    biome: 'desert',   col: '#d4a359', belly: '#fef3c7', hp: 155, dmg: 28, spd: 148, xp: 48, r: 25, hostile: false, shape: 'camel' },
    chill_kangaroo:{ name: 'Outback Kangaroo',   role: 'chill',    biome: 'desert',   col: '#c28b59', belly: '#fef3c7', hp: 145, dmg: 32, spd: 164, xp: 50, r: 23, hostile: false, shape: 'kangaroo' },
    bamboo_panda:  { name: 'Chill Bamboo Panda', role: 'chill',    biome: 'bamboo',   col: '#f8fafc', belly: '#18181b', hp: 175, dmg: 32, spd: 132, xp: 54, r: 26, hostile: false, shape: 'panda' },
    chill_yak:     { name: 'Alpine Yak',         role: 'chill',    biome: 'sakura',   col: '#27272a', belly: '#71717a', hp: 190, dmg: 35, spd: 140, xp: 58, r: 27, hostile: false, shape: 'yak' },
    chill_tortoise:{ name: 'Giant Tortoise',     role: 'chill',    biome: 'mushroom', col: '#57534e', belly: '#a8a29e', hp: 230, dmg: 26, spd: 102, xp: 56, r: 26, hostile: false, shape: 'gianttortoise' },
    chill_whale:   { name: 'Gentle Blue Whale',  role: 'chill',    biome: 'ocean',    col: '#1d4ed8', belly: '#bfdbfe', hp: 310, dmg: 42, spd: 136, xp: 85, r: 36, hostile: false, aquatic: true, shape: 'bluewhale' },

    // --- FIERCE PREDATOR SPECIES (MUCH HIGHER HEALTH & MUCH STRONGER ATTACKS!) ---
    raccoon:       { name: 'Feral Raccoon',      role: 'predator', biome: 'meadow',   col: '#52525b', belly: '#e4e4e7', hp: 155, dmg: 34, spd: 164, xp: 48, r: 20, hostile: true,  shape: 'raccoon' },
    timber_wolf:   { name: 'Timber Pack Wolf',   role: 'predator', biome: 'meadow',   col: '#64748b', belly: '#e2e8f0', hp: 215, dmg: 42, spd: 188, xp: 68, r: 23, hostile: true,  shape: 'wolf' },
    wild_cougar:   { name: 'Alpha Cougar',       role: 'predator', biome: 'meadow',   col: '#c28b59', belly: '#f5e1c8', hp: 235, dmg: 46, spd: 186, xp: 72, r: 24, hostile: true,  shape: 'cougar' },
    savanna_lion:  { name: 'Savanna Pride Lion', role: 'predator', biome: 'savanna',  col: '#d97706', belly: '#fef3c7', hp: 275, dmg: 52, spd: 182, xp: 86, r: 26, hostile: true,  shape: 'lion' },
    savanna_cheetah:{ name: 'Savanna Cheetah',   role: 'predator', biome: 'savanna',  col: '#f59e0b', belly: '#fef9c3', hp: 210, dmg: 44, spd: 208, xp: 76, r: 23, hostile: true,  shape: 'cheetah' },
    croc:          { name: 'Apex Swamp Croc',    role: 'predator', biome: 'jungle',   col: '#15803d', belly: '#bbf7d0', hp: 245, dmg: 48, spd: 150, xp: 76, r: 25, hostile: true,  shape: 'croc' },
    viper:         { name: 'Venom Viper',        role: 'predator', biome: 'jungle',   col: '#84cc16', belly: '#ecfccb', hp: 165, dmg: 42, spd: 178, xp: 58, r: 20, hostile: true,  shape: 'viper' },
    boar:          { name: 'Razor Tusk Boar',    role: 'predator', biome: 'jungle',   col: '#78350f', belly: '#d6d3d1', hp: 250, dmg: 48, spd: 162, xp: 74, r: 24, hostile: true,  shape: 'boar' },
    wild_panther:  { name: 'Shadow Panther',     role: 'predator', biome: 'jungle',   col: '#1e293b', belly: '#475569', hp: 265, dmg: 52, spd: 192, xp: 84, r: 24, hostile: true,  shape: 'panther' },
    icewolf:       { name: 'Dire Snow Wolf',     role: 'predator', biome: 'arctic',   col: '#cbd5e1', belly: '#ffffff', hp: 225, dmg: 44, spd: 186, xp: 70, r: 23, hostile: true,  shape: 'wolf' },
    grizzly:       { name: 'Titan Frost Grizzly',role: 'predator', biome: 'arctic',   col: '#475569', belly: '#cbd5e1', hp: 330, dmg: 58, spd: 148, xp: 98, r: 29, hostile: true,  shape: 'bear' },
    scorpion:      { name: 'Dread Scorpion',     role: 'predator', biome: 'desert',   col: '#b91c1c', belly: '#fca5a5', hp: 235, dmg: 48, spd: 166, xp: 74, r: 24, hostile: true,  shape: 'scorpion' },
    coyote:        { name: 'Pack Coyote',        role: 'predator', biome: 'desert',   col: '#d97706', belly: '#fef3c7', hp: 195, dmg: 40, spd: 188, xp: 64, r: 21, hostile: true,  shape: 'fox' },
    komodo:        { name: 'Apex Sand Komodo',   role: 'predator', biome: 'desert',   col: '#a16207', belly: '#fde047', hp: 275, dmg: 52, spd: 152, xp: 86, r: 26, hostile: true,  shape: 'croc' },
    wild_hyena:    { name: 'Spotted Hyena',      role: 'predator', biome: 'savanna',  col: '#a16207', belly: '#fde68a', hp: 225, dmg: 46, spd: 182, xp: 72, r: 22, hostile: true,  shape: 'hyena' },
    sakura_fox:    { name: 'Sakura Kitsune',     role: 'predator', biome: 'sakura',   col: '#f472b6', belly: '#fff1f2', hp: 210, dmg: 42, spd: 186, xp: 68, r: 22, hostile: true,  shape: 'fox' },
    lava_drake:    { name: 'Magma Komodo',       role: 'predator', biome: 'volcano',  col: '#dc2626', belly: '#fb923c', hp: 305, dmg: 58, spd: 164, xp: 94, r: 26, hostile: true,  shape: 'croc' },
    ember_lion:    { name: 'Obsidian Lion',      role: 'predator', biome: 'volcano',  col: '#991b1b', belly: '#facc15', hp: 295, dmg: 56, spd: 178, xp: 92, r: 26, hostile: true,  shape: 'lion' },
    swamp_gator:   { name: 'Colossal Bog Gator', role: 'predator', biome: 'swamp',    col: '#166534', belly: '#86efac', hp: 280, dmg: 52, spd: 152, xp: 86, r: 26, hostile: true,  shape: 'croc' },
    spore_boar:    { name: 'Venom Spore Boar',   role: 'predator', biome: 'mushroom', col: '#a855f7', belly: '#2dd4bf', hp: 255, dmg: 48, spd: 166, xp: 78, r: 24, hostile: true,  shape: 'boar' },
    glow_fox:      { name: 'Toadstool Stalker',  role: 'predator', biome: 'mushroom', col: '#ec4899', belly: '#fef08a', hp: 205, dmg: 42, spd: 186, xp: 66, r: 21, hostile: true,  shape: 'fox' },
    bamboo_tiger:  { name: 'Jade Bengal Tiger',  role: 'predator', biome: 'bamboo',   col: '#ea580c', belly: '#fef3c7', hp: 295, dmg: 56, spd: 184, xp: 90, r: 26, hostile: true,  shape: 'tiger' },
    crystal_wolf:  { name: 'Prism Crystal Wolf', role: 'predator', biome: 'crystal',  col: '#818cf8', belly: '#e0e7ff', hp: 270, dmg: 52, spd: 190, xp: 88, r: 24, hostile: true,  shape: 'wolf' },
    crystal_drake: { name: 'Amethyst Canyon Rex',role: 'predator', biome: 'crystal',  col: '#9333ea', belly: '#38bdf8', hp: 345, dmg: 62, spd: 170, xp: 108, r: 28, hostile: true,  shape: 'trex' },
    jellyfish:     { name: 'Volt Jellyfish',     role: 'predator', biome: 'ocean',    col: '#ec4899', belly: '#38bdf8', hp: 170, dmg: 42, spd: 112, xp: 58, r: 20, hostile: true,  aquatic: true, shape: 'jellyfish' },
    wild_shark:    { name: 'Apex Reef Shark',    role: 'predator', biome: 'ocean',    col: '#64748b', belly: '#f1f5f9', hp: 315, dmg: 58, spd: 184, xp: 98, r: 28, hostile: true,  aquatic: true, shape: 'shark' },
    wild_hammer:   { name: 'Hammerhead Hunter',  role: 'predator', biome: 'ocean',    col: '#475569', belly: '#e2e8f0', hp: 325, dmg: 60, spd: 186, xp: 102, r: 28, hostile: true,  aquatic: true, shape: 'hammerhead' },
    sea_octopus:   { name: 'Deep Sea Kraken',    role: 'predator', biome: 'ocean',    col: '#7e22ce', belly: '#e9d5ff', hp: 275, dmg: 52, spd: 156, xp: 88, r: 25, hostile: true,  aquatic: true, shape: 'octopus' },
    sky_hawk:      { name: 'Sky Guard Hawk',     role: 'predator', biome: 'sky',      col: '#38bdf8', belly: '#f8fafc', hp: 215, dmg: 44, spd: 192, xp: 74, r: 22, hostile: true,  flying: true, shape: 'falcon' },
    sky_griffin:   { name: 'Royal Sky Griffin',  role: 'predator', biome: 'sky',      col: '#f59e0b', belly: '#fef3c7', hp: 290, dmg: 54, spd: 188, xp: 94, r: 26, hostile: true,  flying: true, shape: 'griffin' },

    // --- 🦕 LOST EXTINCT ISLAND PREHISTORIC ECOSYSTEM (Far Out in the Deep Ocean!) ---
    ext_dodo:      { name: 'Lost Island Dodo',      role: 'prey',     biome: 'extinct', col: '#94a3b8', belly: '#e2e8f0', hp: 46,  dmg: 0,  spd: 144, xp: 28, r: 17, hostile: false, shape: 'dodo' },
    ext_para:      { name: 'Crested Parasaur',      role: 'prey',     biome: 'extinct', col: '#b45309', belly: '#fef3c7', hp: 92,  dmg: 0,  spd: 174, xp: 45, r: 24, hostile: false, shape: 'parasaurolophus' },
    ext_brachio:   { name: 'Titan Brachiosaurus',   role: 'chill',    biome: 'extinct', col: '#4d7c0f', belly: '#d9f99d', hp: 380, dmg: 54, spd: 118, xp: 115, r: 36, hostile: false, shape: 'brachiosaurus' },
    ext_tricera:   { name: 'Horned Triceratops',    role: 'chill',    biome: 'extinct', col: '#0d9488', belly: '#ccfbf1', hp: 285, dmg: 48, spd: 136, xp: 90, r: 30, hostile: false, shape: 'triceratops' },
    ext_stego:     { name: 'Spike Stegosaurus',     role: 'chill',    biome: 'extinct', col: '#65a30d', belly: '#ecfccb', hp: 265, dmg: 46, spd: 130, xp: 86, r: 29, hostile: false, shape: 'stegosaurus' },
    ext_mammoth:   { name: 'Woolly Mammoth',        role: 'chill',    biome: 'extinct', col: '#78350f', belly: '#d6c1b0', hp: 310, dmg: 52, spd: 126, xp: 96, r: 32, hostile: false, shape: 'mammoth' },
    ext_ankylo:    { name: 'Mace Ankylosaurus',     role: 'chill',    biome: 'extinct', col: '#78716c', belly: '#e7e5e4', hp: 300, dmg: 48, spd: 122, xp: 92, r: 28, hostile: false, shape: 'ankylosaurus' },
    ext_raptor:    { name: 'Island Velociraptor',   role: 'predator', biome: 'extinct', col: '#15803d', belly: '#fde047', hp: 245, dmg: 54, spd: 196, xp: 92, r: 22, hostile: true,  shape: 'velociraptor' },
    ext_sabertooth:{ name: 'Apex Sabertooth',       role: 'predator', biome: 'extinct', col: '#b47b4a', belly: '#fef3c7', hp: 285, dmg: 58, spd: 190, xp: 102, r: 25, hostile: true,  shape: 'sabertooth' },
    ext_carno:     { name: 'Horned Carnotaurus',    role: 'predator', biome: 'extinct', col: '#991b1b', belly: '#fecaca', hp: 335, dmg: 64, spd: 184, xp: 118, r: 29, hostile: true,  shape: 'carnotaurus' },
    ext_spino:     { name: 'Sail Spinosaurus',      role: 'predator', biome: 'extinct', col: '#0f766e', belly: '#fde047', hp: 380, dmg: 68, spd: 168, xp: 132, r: 33, hostile: true,  shape: 'spinosaurus' },
    ext_trex:      { name: 'Island T-Rex',          role: 'predator', biome: 'extinct', col: '#4d7c0f', belly: '#fef08a', hp: 410, dmg: 72, spd: 174, xp: 145, r: 34, hostile: true,  shape: 'trex' },
    ext_ptero:     { name: 'Sky Quetzalcoatlus',    role: 'predator', biome: 'extinct', col: '#7c2d12', belly: '#fed7aa', hp: 260, dmg: 52, spd: 194, xp: 96, r: 26, hostile: true,  flying: true, shape: 'quetzalcoatlus' },
    ext_megalodon: { name: 'Ancient Megalodon',     role: 'predator', biome: 'ocean',   col: '#334155', belly: '#e2e8f0', hp: 420, dmg: 70, spd: 186, xp: 148, r: 35, hostile: true,  aquatic: true, shape: 'megalodon' },
    ext_plesio:    { name: 'Deep Plesiosaur',       role: 'chill',    biome: 'ocean',   col: '#0369a1', belly: '#bae6fd', hp: 280, dmg: 44, spd: 164, xp: 90, r: 30, hostile: false, aquatic: true, shape: 'plesiosaur' },

    // --- 8 COLOSSAL ALPHA BOSSES (Including Pride Rock's Savanna Emperor Lion!) ---
    boss_jungle:  { name: '👑 KING JUNGLE TIGER',    role: 'predator', biome: 'jungle',  col: '#f97316', belly: '#fef3c7', hp: 580, dmg: 64, spd: 176, xp: 240, r: 38, hostile: true, boss: true, shape: 'tiger' },
    boss_arctic:  { name: '👑 ARCTIC YETI BEAR',     role: 'predator', biome: 'arctic',  col: '#e0f2fe', belly: '#ffffff', hp: 660, dmg: 68, spd: 160, xp: 260, r: 42, hostile: true, boss: true, shape: 'bear' },
    boss_desert:  { name: '👑 SCORPION EMPEROR',     role: 'predator', biome: 'desert',  col: '#dc2626', belly: '#fde047', hp: 620, dmg: 66, spd: 170, xp: 250, r: 40, hostile: true, boss: true, shape: 'scorpion' },
    boss_savanna: { name: '👑 SAVANNA EMPEROR LION', role: 'predator', biome: 'savanna', col: '#d97706', belly: '#fde68a', hp: 680, dmg: 68, spd: 184, xp: 285, r: 42, hostile: true, boss: true, shape: 'lion' },
    boss_sky:     { name: '👑 SKY SOVEREIGN PHOENIX',role: 'predator', biome: 'sky',     col: '#f59e0b', belly: '#fef08a', hp: 640, dmg: 64, spd: 190, xp: 280, r: 40, hostile: true, boss: true, flying: true, shape: 'phoenix' },
    boss_ocean:   { name: '👑 KRAKEN LEVIATHAN',     role: 'predator', biome: 'ocean',   col: '#7c3aed', belly: '#38bdf8', hp: 720, dmg: 70, spd: 172, xp: 295, r: 44, hostile: true, boss: true, aquatic: true, shape: 'octopus' },
    boss_crystal: { name: '👑 CRYSTAL T-REX TITAN',  role: 'predator', biome: 'crystal', col: '#06b6d4', belly: '#c084fc', hp: 780, dmg: 74, spd: 174, xp: 320, r: 45, hostile: true, boss: true, shape: 'trex' },
    boss_extinct: { name: '👑 PRIMEVAL OMEGA REX',   role: 'predator', biome: 'extinct', col: '#991b1b', belly: '#facc15', hp: 880, dmg: 82, spd: 178, xp: 380, r: 48, hostile: true, boss: true, shape: 'trex' }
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

    // Bird / Sky Drake / Griffin / Bat / Pterodactyl Flapping 3D Wings!
    const isBirdDraw = !!(sp && sp.isBird);
    if (isBirdDraw) {
      const flap = Math.sin(performance.now() / 85) * 14;
      ctx.fillStyle = speciesId === 'phoenix' ? '#f97316' : speciesId === 'parrot' ? '#2563eb' : speciesId === 'dragon' ? '#10b981' : speciesId === 'peacock' ? '#0d9488' : speciesId === 'griffin' ? '#facc15' : body;
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.ellipse(-18, -4 + flap * 0.5, 16, 8, -0.4 + flap * 0.03, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(16, -4 - flap * 0.5, 16, 8, 0.4 - flap * 0.03, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Peacock Fan / Hedgehog, Porcupine, Echidna, Pufferfish & Stegosaurus Spines behind body!
    if (speciesId === 'peacock') {
      ctx.fillStyle = '#0d9488'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      for (let i = -3; i <= 3; i++) {
        const a = -Math.PI / 2 + i * 0.34;
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * 20, -2 + Math.sin(a) * 20, 6, 12, a + Math.PI / 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (['hedgehog', 'porcupine', 'treeporcupine', 'echidna', 'pufferfish', 'stegosaurus', 'ankylosaurus'].includes(speciesId)) {
      ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 16, Math.sin(a) * 16);
        ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 30);
        ctx.lineTo(Math.cos(a + 0.25) * 16, Math.sin(a + 0.25) * 16);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }

    // Lion / White Lion / Liger / Griffin Fluffy Mane behind body!
    if (['lion', 'whitelion', 'liger', 'griffin'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'whitelion' ? '#e7e5e4' : '#92400e'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 19, Math.sin(a) * 18, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    // Elephant / Mammoth Giant Flapping Ears behind body!
    if (speciesId === 'elephant' || speciesId === 'mammoth') {
      ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(-20, -2, 13, 17, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(18, -2, 11, 15, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Aquatic Tails / Tentacles / Dorsal Fins / Manta Wings / Armored Shells for Picker Portraits!
    if (['dolphin', 'shark', 'orca', 'bluewhale', 'hammerhead', 'narwhal', 'swordfish', 'tigershark', 'whaleshark', 'megalodon', 'beluga', 'barracuda', 'sailfish', 'spinosaurus', 'dimetrodon', 'mosasaurus', 'parrotfish'].includes(speciesId)) {
      ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-4, -14); ctx.lineTo(-10, ['orca', 'bluewhale', 'megalodon', 'spinosaurus', 'dimetrodon', 'mosasaurus'].includes(speciesId) ? -36 : -32); ctx.lineTo(8, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'mantaray') {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(0, -14); ctx.lineTo(28, 2); ctx.lineTo(0, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'octopus' || speciesId === 'squid' || speciesId === 'jellyfish') {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      for (let t = -2; t <= 2; t++) {
        ctx.beginPath(); ctx.ellipse(t * 7, 19 + Math.abs(t) * 1.5, 4, 8, t * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (['turtle', 'archelon', 'gianttortoise', 'armadillo', 'pangolin'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'armadillo' ? '#78716c' : speciesId === 'pangolin' ? '#92400e' : speciesId === 'gianttortoise' ? '#57534e' : '#166534'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(-2, -10, 17, 11, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'axolotl') {
      ctx.strokeStyle = '#db2777'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      [-1, 1].forEach(sd => {
        ctx.beginPath(); ctx.moveTo(sd * 16, -8); ctx.lineTo(sd * 27, -14); ctx.moveTo(sd * 16, -2); ctx.lineTo(sd * 28, -2); ctx.moveTo(sd * 16, 4); ctx.lineTo(sd * 26, 9); ctx.stroke();
      });
    }

    // 3D Bouncy Paws
    const step = Math.sin(run) * 4.5;
    ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(-10 + step, 19, 8.5, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10 - step, 19, 8.5, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 3D Cel-Shaded Volumetric Body
    const rx = ['croc', 'alligator', 'viper', 'trex', 'spinosaurus', 'velociraptor', 'carnotaurus', 'dimetrodon', 'mosasaurus', 'komodo', 'chameleon', 'iguana', 'gecko'].includes(speciesId) ? 26
      : ['bear', 'grizzlybear', 'sunbear', 'spectacledbear', 'elephant', 'mammoth', 'rhino', 'woollyrhino', 'hippo', 'gorilla', 'panda', 'buffalo', 'waterbuffalo', 'bison', 'yak', 'muskox', 'bluewhale', 'whaleshark', 'megalodon', 'walrus', 'elephantseal', 'moose', 'megaloceros', 'camel', 'triceratops', 'stegosaurus', 'ankylosaurus', 'brachiosaurus', 'diplodocus', 'giantgroundsloth', 'archelon', 'gianttortoise'].includes(speciesId) ? 24 : 21;
    const ry = ['croc', 'alligator', 'viper', 'chameleon', 'komodo', 'iguana', 'gecko'].includes(speciesId) ? 17
      : ['bear', 'grizzlybear', 'sunbear', 'spectacledbear', 'elephant', 'mammoth', 'rhino', 'woollyrhino', 'hippo', 'gorilla', 'panda', 'buffalo', 'waterbuffalo', 'bison', 'yak', 'muskox', 'bluewhale', 'whaleshark', 'megalodon', 'walrus', 'elephantseal', 'trex', 'carnotaurus', 'triceratops', 'brachiosaurus', 'diplodocus'].includes(speciesId) ? 23 : 20;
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
    if (['jaguar', 'cheetah', 'snowleopard', 'giraffe', 'hyena', 'ocelot', 'margay', 'serval', 'cloudleopard', 'leopardseal', 'whaleshark', 'wilddog', 'fawn'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'whaleshark' || speciesId === 'fawn' ? '#fef3c7' : speciesId === 'snowleopard' || speciesId === 'cloudleopard' ? '#475569' : '#713f12';
      for (const [sx, sy] of [[-11, -4], [-8, 8], [12, -5], [-2, -13]]) {
        ctx.beginPath(); ctx.arc(sx, sy, speciesId === 'giraffe' ? 4.2 : 3.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (['tiger', 'whitetiger', 'liger', 'thylacine', 'zebra', 'okapi', 'lemur', 'chipmunk', 'clownfish', 'tigershark', 'skunk', 'honeybadger'].includes(speciesId)) {
      ctx.strokeStyle = speciesId === 'clownfish' || speciesId === 'skunk' || speciesId === 'honeybadger' || speciesId === 'okapi' ? '#ffffff' : '#18181b'; ctx.lineWidth = 3;
      for (const sx of [-13, -7, 13]) {
        ctx.beginPath(); ctx.moveTo(sx, -12); ctx.lineTo(sx - 2, 10); ctx.stroke();
      }
    } else if (speciesId === 'panda') {
      ctx.fillStyle = '#18181b';
      ctx.beginPath(); ctx.ellipse(-4, -5, 6.2, 5.2, -0.2, 0, Math.PI * 2); ctx.ellipse(10, -5, 6.2, 5.2, 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'orca') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(-10, -6, 6, 3.4, -0.25, 0, Math.PI * 2); ctx.fill();
    } else if (['raccoon', 'ferret', 'meerkat'].includes(speciesId)) {
      ctx.fillStyle = '#18181b';
      window.HH.GFX.roundRect(ctx, -13, -11, 28, 10, 5); ctx.fill();
    } else if (speciesId === 'redpanda') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-9, -1, 5, 0, Math.PI * 2); ctx.arc(14, -1, 5, 0, Math.PI * 2); ctx.fill();
    }

    // Species Ears / Antlers / Horns / Crests!
    ctx.fillStyle = earCol; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.8;
    if (['stag', 'moose', 'reindeer', 'megaloceros'].includes(speciesId)) {
      ctx.strokeStyle = '#451a03'; ctx.lineWidth = speciesId === 'moose' || speciesId === 'megaloceros' ? 4.4 : 3.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7, -15); ctx.lineTo(-19, -33); ctx.moveTo(-11, -23); ctx.lineTo(-5, -29);
      ctx.moveTo(7, -15); ctx.lineTo(19, -33); ctx.moveTo(11, -23); ctx.lineTo(5, -29);
      ctx.stroke();
    } else if (['buffalo', 'waterbuffalo', 'bison', 'yak', 'muskox', 'triceratops', 'carnotaurus', 'gazelle', 'impala', 'springbok'].includes(speciesId)) {
      ctx.strokeStyle = '#e7e5e4'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-12, -14); ctx.quadraticCurveTo(-24, -18, -18, -30);
      ctx.moveTo(12, -14); ctx.quadraticCurveTo(24, -18, 18, -30);
      ctx.stroke();
      if (speciesId === 'triceratops') {
        ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, -29); ctx.stroke();
      }
    } else if (speciesId === 'giraffe' || speciesId === 'okapi') {
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(-9, -29); ctx.moveTo(6, -15); ctx.lineTo(9, -29); ctx.stroke();
      ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.arc(-9, -29, 3.2, 0, Math.PI * 2); ctx.arc(9, -29, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (['dragon', 'frostdragon', 'bat', 'pterodactyl', 'quetzalcoatlus'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'bat' ? earCol : '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(-19, -31); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, -14); ctx.lineTo(19, -31); ctx.lineTo(4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (['phoenix', 'chameleon', 'cockatoo', 'crane', 'cassowary', 'rockhopper', 'parasaurolophus', 'iguana'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'chameleon' || speciesId === 'iguana' ? '#047857' : '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(0, -30); ctx.lineTo(6, -15); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'owl') {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-18, -24); ctx.lineTo(-7, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -14); ctx.lineTo(18, -24); ctx.lineTo(7, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'dog') {
      ctx.beginPath(); ctx.ellipse(-17, -4, 7, 13, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(15, -4, 6, 12, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (['cat', 'fox', 'arcticfox', 'fennec', 'wolf', 'direwolf', 'manedwolf', 'dingo', 'wilddog', 'jaguar', 'raccoon', 'redpanda', 'tiger', 'whitetiger', 'thylacine', 'cheetah', 'snowleopard', 'zebra',
        'panther', 'cougar', 'lynx', 'hyena', 'coyote', 'jackal', 'bobcat', 'caracal', 'ocelot', 'margay', 'serval', 'cloudleopard', 'sabertooth', 'fossa', 'pinemarten', 'squirrel', 'redsquirrel', 'flyingsquirrel', 'sugarglider', 'llama', 'alpaca', 'wildhorse', 'tasdevil'].includes(speciesId)) {
      const h = ['fox', 'fennec', 'caracal', 'lynx', 'serval'].includes(speciesId) ? 18 : 13;
      ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-17, -15 - h); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, -16); ctx.lineTo(17, -15 - h); ctx.lineTo(15, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath(); ctx.moveTo(-13, -14); ctx.lineTo(-14, -12 - h * 0.65); ctx.lineTo(-7, -15); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(7, -15); ctx.lineTo(14, -12 - h * 0.65); ctx.lineTo(13, -14); ctx.closePath(); ctx.fill();
    } else if (['bunny', 'rabbit', 'dwarfrabbit', 'arctichare', 'jackrabbit', 'jerboa', 'kangaroo'].includes(speciesId)) {
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.ellipse(-7, -26, 5, 13, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(7, -26, 5, 13, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (['hamster', 'goldenhamster', 'robohamster', 'guineapig', 'chinchilla', 'gerbil', 'gopher', 'chipmunk', 'prairiedog', 'groundhog', 'marmot', 'pika', 'quokka', 'wombat', 'capybara', 'mole', 'skunk', 'honeybadger', 'mongoose', 'anteater',
        'otter', 'seaotter', 'bear', 'grizzlybear', 'boar', 'lion', 'whitelion', 'liger', 'panda', 'gorilla', 'hippo', 'rhino',
        'lemur', 'monkey', 'chimpanzee', 'mandrill', 'baboon', 'gibbon', 'orangutan', 'ferret', 'meerkat', 'wolverine', 'koala', 'sloth', 'beaver', 'camel', 'seal', 'harpseal', 'leopardseal', 'elephantseal', 'weddellseal', 'furseal', 'sealion', 'walrus'].includes(speciesId)) {
      const er = ['bear', 'grizzlybear', 'panda', 'gorilla', 'koala', 'chinchilla'].includes(speciesId) ? 8.5 : 6.5;
      ctx.beginPath(); ctx.arc(-14, -14, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, -14, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath(); ctx.arc(-14, -14, er * 0.5, 0, Math.PI * 2); ctx.arc(14, -14, er * 0.5, 0, Math.PI * 2); ctx.fill();
    }

    // Special Front Features (Elephant/Mammoth Trunk, Rhino Horn, Narwhal/Swordfish/Sailfish Spear, Walrus/Sabertooth Tusks, Anglerfish Lure, Crab/Lobster Pincers!)
    if (speciesId === 'elephant' || speciesId === 'mammoth') {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 8.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(6, 2); ctx.quadraticCurveTo(22, 10, 18, 22); ctx.stroke();
      ctx.strokeStyle = body; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(6, 2); ctx.quadraticCurveTo(22, 10, 18, 22); ctx.stroke();
      ctx.fillStyle = '#fefce8'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(12, 4); ctx.lineTo(speciesId === 'mammoth' ? 28 : 24, speciesId === 'mammoth' ? -4 : 1); ctx.lineTo(16, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'rhino') {
      ctx.fillStyle = '#e7e5e4'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(25, -12); ctx.lineTo(18, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (['narwhal', 'swordfish', 'sailfish'].includes(speciesId)) {
      ctx.fillStyle = speciesId === 'narwhal' ? '#fef3c7' : '#bae6fd'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(14, -2); ctx.lineTo(35, -8); ctx.lineTo(14, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'walrus' || speciesId === 'sabertooth') {
      ctx.fillStyle = '#fefce8'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(-2, 22); ctx.lineTo(4, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, 6); ctx.lineTo(12, 22); ctx.lineTo(6, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (speciesId === 'anglerfish') {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(4, -14); ctx.quadraticCurveTo(18, -28, 24, -12); ctx.stroke();
      ctx.fillStyle = '#22d3ee'; ctx.beginPath(); ctx.arc(24, -12, 4.8, 0, Math.PI * 2); ctx.fill();
    } else if (speciesId === 'boar' || speciesId === 'hippo') {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(24, -4); ctx.lineTo(18, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (['scorpion', 'kingcrab', 'lobster'].includes(speciesId)) {
      ctx.fillStyle = body; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(22, -6, 7, 0.4, Math.PI * 1.7); ctx.lineTo(22, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 10, 7, 0.4, Math.PI * 1.7); ctx.lineTo(22, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Glossy Cartoon Eyes
    ctx.fillStyle = angry ? '#ef4444' : speciesId === 'owl' ? '#facc15' : '#18181b';
    ctx.beginPath(); ctx.arc(-4, -5, speciesId === 'owl' || speciesId === 'frog' ? 5 : 3.8, 0, Math.PI * 2); ctx.arc(10, -5, speciesId === 'owl' || speciesId === 'frog' ? 5 : 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = speciesId === 'owl' ? '#18181b' : '#ffffff';
    ctx.beginPath(); ctx.arc(-4.5, -5.5, 1.8, 0, Math.PI * 2); ctx.arc(9.5, -5.5, 1.8, 0, Math.PI * 2); ctx.fill();

    if (angry) {
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(-1, -8); ctx.moveTo(15, -11); ctx.lineTo(7, -8); ctx.stroke();
    }

    // Snout / Beak / Whiskers
    if (['toucan', 'parrot', 'pelican', 'platypus', 'hornbill', 'puffin'].includes(speciesId)) {
      ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(4, -6); ctx.quadraticCurveTo(26, -5, 25, 6); ctx.lineTo(4, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (['penguin', 'kingpenguin', 'rockhopper', 'adelie', 'gentoo', 'ostrich', 'cassowary'].includes(speciesId) || (isBirdDraw && !['dragon', 'frostdragon', 'bat', 'flyingsquirrel'].includes(speciesId))) {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(2, -2); ctx.lineTo(15, 3); ctx.lineTo(2, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (['croc', 'alligator', 'dragon', 'frostdragon', 'trex', 'spinosaurus', 'velociraptor', 'megalodon', 'tigershark'].includes(speciesId)) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(10, 4, 4, 5); ctx.fillRect(16, 4, 4, 5);
    } else if (speciesId !== 'elephant' && speciesId !== 'mammoth') {
      ctx.fillStyle = ['hamster', 'goldenhamster', 'robohamster', 'rabbit', 'bunny', 'dwarfrabbit', 'arctichare', 'jackrabbit', 'mole', 'axolotl', 'guineapig', 'chinchilla'].includes(speciesId) ? '#f472b6' : '#18181b';
      ctx.beginPath(); ctx.ellipse(4, 1, 4.2, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(1.5, 4, 3, 0, Math.PI * 0.85); ctx.stroke();
      ctx.beginPath(); ctx.arc(6.5, 4, 3, Math.PI * 0.15, Math.PI); ctx.stroke();
      if (['cat', 'otter', 'seaotter', 'hamster', 'goldenhamster', 'robohamster', 'jaguar', 'tiger', 'whitetiger', 'cheetah', 'snowleopard', 'panther', 'cougar', 'lynx', 'bobcat', 'caracal', 'ocelot', 'serval', 'cloudleopard', 'seal', 'harpseal', 'leopardseal', 'elephantseal', 'weddellseal', 'furseal', 'sealion', 'walrus'].includes(speciesId)) {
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
