// Dice rolling engine for D&D combat

export interface DiceRoll {
  dice: string; // e.g., "1d10", "2d6"
  rolls: number[]; // Individual die results
  total: number;
}

export interface AttackRoll {
  d20: number;
  d20_second?: number; // Second die for advantage/disadvantage
  modifier: number;
  total: number;
  advantage?: boolean;
  disadvantage?: boolean;
  criticalHit?: boolean;
  criticalMiss?: boolean;
}

export interface DamageRoll {
  dice: string;
  rolls: number[];
  bonus: number;
  total: number;
  type: string;
  critical?: boolean;
}

// Roll a single die
export function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

// Parse dice notation (e.g., "2d6", "1d10")
export function parseDice(notation: string): { count: number; sides: number } {
  const match = notation.match(/^(\d+)d(\d+)$/i);
  if (!match) {
    throw new Error(`Invalid dice notation: ${notation}`);
  }
  return {
    count: parseInt(match[1], 10),
    sides: parseInt(match[2], 10),
  };
}

// Roll dice from notation
export function rollDice(notation: string): DiceRoll {
  const { count, sides } = parseDice(notation);
  const rolls = Array.from({ length: count }, () => rollDie(sides));
  const total = rolls.reduce((sum, roll) => sum + roll, 0);

  return {
    dice: notation,
    rolls,
    total,
  };
}

// Roll d20 for attack
export function rollAttack(
  modifier: number,
  advantage?: boolean,
  disadvantage?: boolean
): AttackRoll {
  let d20: number;
  let d20_second: number | undefined;

  if (advantage && !disadvantage) {
    // Roll twice, take higher
    const roll1 = rollDie(20);
    const roll2 = rollDie(20);
    d20 = Math.max(roll1, roll2);
    d20_second = Math.min(roll1, roll2);
  } else if (disadvantage && !advantage) {
    // Roll twice, take lower
    const roll1 = rollDie(20);
    const roll2 = rollDie(20);
    d20 = Math.min(roll1, roll2);
    d20_second = Math.max(roll1, roll2);
  } else {
    // Normal roll (advantage and disadvantage cancel out)
    d20 = rollDie(20);
  }

  const total = d20 + modifier;
  const criticalHit = d20 === 20;
  const criticalMiss = d20 === 1;

  return {
    d20,
    d20_second,
    modifier,
    total,
    advantage: advantage && !disadvantage,
    disadvantage: disadvantage && !advantage,
    criticalHit,
    criticalMiss,
  };
}

// Roll damage
export function rollDamage(
  dice: string,
  bonus: number,
  type: string,
  critical: boolean = false
): DamageRoll {
  let diceRoll: DiceRoll;

  if (critical) {
    // Critical hit: double the dice (not the bonus)
    const { count, sides } = parseDice(dice);
    const critDice = `${count * 2}d${sides}`;
    diceRoll = rollDice(critDice);
  } else {
    diceRoll = rollDice(dice);
  }

  const total = diceRoll.total + bonus;

  return {
    dice: critical ? `${dice} (crit)` : dice,
    rolls: diceRoll.rolls,
    bonus,
    total,
    type,
    critical,
  };
}

// Format dice roll for display
export function formatDiceRoll(roll: DiceRoll): string {
  return `${roll.dice} [${roll.rolls.join(', ')}] = ${roll.total}`;
}

// Format attack roll for display
export function formatAttackRoll(roll: AttackRoll): string {
  let result = '1d20 ';

  // Show both dice if advantage/disadvantage
  if (roll.d20_second !== undefined) {
    result += `(${roll.d20}|${roll.d20_second})`;
  } else {
    result += `(${roll.d20})`;
  }

  if (roll.advantage) result += ' [ADV]';
  if (roll.disadvantage) result += ' [DIS]';
  result += ` + ${roll.modifier} = ${roll.total}`;
  if (roll.criticalHit) result += ' ⚡ CRITICAL HIT!';
  if (roll.criticalMiss) result += ' 💀 CRITICAL MISS!';
  return result;
}

// Format damage roll for display
export function formatDamageRoll(roll: DamageRoll): string {
  const rolls = roll.rolls.join(', ');
  const bonus = roll.bonus >= 0 ? `+${roll.bonus}` : `${roll.bonus}`;
  let result = `${roll.dice} [${rolls}] ${bonus} = ${roll.total} ${roll.type}`;
  if (roll.critical) result += ' ⚡';
  return result;
}

// Format combined damage from multiple damage rolls (e.g., "19 damage (15 force + 4 necrotic)")
export function formatCombinedDamage(damageRolls: DamageRoll[]): string {
  if (damageRolls.length === 0) return '0 damage';

  const totalDamage = damageRolls.reduce((sum, roll) => sum + roll.total, 0);

  // If only one damage type, simple format
  if (damageRolls.length === 1) {
    return `${totalDamage} ${damageRolls[0].type}`;
  }

  // Multiple damage types: show breakdown
  const breakdown = damageRolls
    .map(roll => `${roll.total} ${roll.type}`)
    .join(' + ');

  return `${totalDamage} damage (${breakdown})`;
}
