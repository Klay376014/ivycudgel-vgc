import type { TypeEffectiveness, PokemonType, PokemonTypeMatchup, PokemonDefensiveProfile } from '~/types/pokemon'

export const TYPE_EFFECTIVENESS_CHART: TypeEffectiveness[] = [
  // Normal
  { defending_type: 'Normal', attacking_type: 'Fighting', multiplier: 2 },
  { defending_type: 'Normal', attacking_type: 'Ghost', multiplier: 0 },

  // Fire
  { defending_type: 'Fire', attacking_type: 'Fire', multiplier: 0.5 },
  { defending_type: 'Fire', attacking_type: 'Water', multiplier: 2 },
  { defending_type: 'Fire', attacking_type: 'Grass', multiplier: 0.5 },
  { defending_type: 'Fire', attacking_type: 'Ice', multiplier: 0.5 },
  { defending_type: 'Fire', attacking_type: 'Ground', multiplier: 2 },
  { defending_type: 'Fire', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Fire', attacking_type: 'Rock', multiplier: 2 },
  { defending_type: 'Fire', attacking_type: 'Steel', multiplier: 0.5 },
  { defending_type: 'Fire', attacking_type: 'Fairy', multiplier: 0.5 },

  // Water
  { defending_type: 'Water', attacking_type: 'Fire', multiplier: 0.5 },
  { defending_type: 'Water', attacking_type: 'Water', multiplier: 0.5 },
  { defending_type: 'Water', attacking_type: 'Electric', multiplier: 2 },
  { defending_type: 'Water', attacking_type: 'Grass', multiplier: 2 },
  { defending_type: 'Water', attacking_type: 'Ice', multiplier: 0.5 },
  { defending_type: 'Water', attacking_type: 'Steel', multiplier: 0.5 },

  // Electric
  { defending_type: 'Electric', attacking_type: 'Electric', multiplier: 0.5 },
  { defending_type: 'Electric', attacking_type: 'Ground', multiplier: 2 },
  { defending_type: 'Electric', attacking_type: 'Flying', multiplier: 0.5 },
  { defending_type: 'Electric', attacking_type: 'Steel', multiplier: 0.5 },

  // Grass
  { defending_type: 'Grass', attacking_type: 'Fire', multiplier: 2 },
  { defending_type: 'Grass', attacking_type: 'Water', multiplier: 0.5 },
  { defending_type: 'Grass', attacking_type: 'Electric', multiplier: 0.5 },
  { defending_type: 'Grass', attacking_type: 'Grass', multiplier: 0.5 },
  { defending_type: 'Grass', attacking_type: 'Ice', multiplier: 2 },
  { defending_type: 'Grass', attacking_type: 'Poison', multiplier: 2 },
  { defending_type: 'Grass', attacking_type: 'Ground', multiplier: 0.5 },
  { defending_type: 'Grass', attacking_type: 'Flying', multiplier: 2 },
  { defending_type: 'Grass', attacking_type: 'Bug', multiplier: 2 },

  // Ice
  { defending_type: 'Ice', attacking_type: 'Fire', multiplier: 2 },
  { defending_type: 'Ice', attacking_type: 'Ice', multiplier: 0.5 },
  { defending_type: 'Ice', attacking_type: 'Fighting', multiplier: 2 },
  { defending_type: 'Ice', attacking_type: 'Rock', multiplier: 2 },
  { defending_type: 'Ice', attacking_type: 'Steel', multiplier: 2 },

  // Fighting
  { defending_type: 'Fighting', attacking_type: 'Flying', multiplier: 2 },
  { defending_type: 'Fighting', attacking_type: 'Psychic', multiplier: 2 },
  { defending_type: 'Fighting', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Fighting', attacking_type: 'Rock', multiplier: 0.5 },
  { defending_type: 'Fighting', attacking_type: 'Dark', multiplier: 0.5 },
  { defending_type: 'Fighting', attacking_type: 'Fairy', multiplier: 2 },

  // Poison
  { defending_type: 'Poison', attacking_type: 'Grass', multiplier: 0.5 },
  { defending_type: 'Poison', attacking_type: 'Fighting', multiplier: 0.5 },
  { defending_type: 'Poison', attacking_type: 'Poison', multiplier: 0.5 },
  { defending_type: 'Poison', attacking_type: 'Ground', multiplier: 2 },
  { defending_type: 'Poison', attacking_type: 'Psychic', multiplier: 2 },
  { defending_type: 'Poison', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Poison', attacking_type: 'Fairy', multiplier: 0.5 },

  // Ground
  { defending_type: 'Ground', attacking_type: 'Water', multiplier: 2 },
  { defending_type: 'Ground', attacking_type: 'Electric', multiplier: 0 },
  { defending_type: 'Ground', attacking_type: 'Grass', multiplier: 2 },
  { defending_type: 'Ground', attacking_type: 'Ice', multiplier: 2 },
  { defending_type: 'Ground', attacking_type: 'Poison', multiplier: 0.5 },
  { defending_type: 'Ground', attacking_type: 'Rock', multiplier: 0.5 },

  // Flying
  { defending_type: 'Flying', attacking_type: 'Electric', multiplier: 2 },
  { defending_type: 'Flying', attacking_type: 'Ice', multiplier: 2 },
  { defending_type: 'Flying', attacking_type: 'Fighting', multiplier: 0.5 },
  { defending_type: 'Flying', attacking_type: 'Ground', multiplier: 0 },
  { defending_type: 'Flying', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Flying', attacking_type: 'Rock', multiplier: 2 },
  { defending_type: 'Flying', attacking_type: 'Grass', multiplier: 0.5 },

  // Psychic
  { defending_type: 'Psychic', attacking_type: 'Fighting', multiplier: 0.5 },
  { defending_type: 'Psychic', attacking_type: 'Psychic', multiplier: 0.5 },
  { defending_type: 'Psychic', attacking_type: 'Bug', multiplier: 2 },
  { defending_type: 'Psychic', attacking_type: 'Ghost', multiplier: 2 },
  { defending_type: 'Psychic', attacking_type: 'Dark', multiplier: 2 },

  // Bug
  { defending_type: 'Bug', attacking_type: 'Fire', multiplier: 2 },
  { defending_type: 'Bug', attacking_type: 'Grass', multiplier: 0.5 },
  { defending_type: 'Bug', attacking_type: 'Fighting', multiplier: 0.5 },
  { defending_type: 'Bug', attacking_type: 'Ground', multiplier: 0.5 },
  { defending_type: 'Bug', attacking_type: 'Flying', multiplier: 2 },
  { defending_type: 'Bug', attacking_type: 'Rock', multiplier: 2 },

  // Rock
  { defending_type: 'Rock', attacking_type: 'Normal', multiplier: 0.5 },
  { defending_type: 'Rock', attacking_type: 'Fire', multiplier: 0.5 },
  { defending_type: 'Rock', attacking_type: 'Water', multiplier: 2 },
  { defending_type: 'Rock', attacking_type: 'Grass', multiplier: 2 },
  { defending_type: 'Rock', attacking_type: 'Fighting', multiplier: 2 },
  { defending_type: 'Rock', attacking_type: 'Poison', multiplier: 0.5 },
  { defending_type: 'Rock', attacking_type: 'Ground', multiplier: 2 },
  { defending_type: 'Rock', attacking_type: 'Flying', multiplier: 0.5 },
  { defending_type: 'Rock', attacking_type: 'Steel', multiplier: 2 },

  // Ghost
  { defending_type: 'Ghost', attacking_type: 'Normal', multiplier: 0 },
  { defending_type: 'Ghost', attacking_type: 'Fighting', multiplier: 0 },
  { defending_type: 'Ghost', attacking_type: 'Poison', multiplier: 0.5 },
  { defending_type: 'Ghost', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Ghost', attacking_type: 'Ghost', multiplier: 2 },
  { defending_type: 'Ghost', attacking_type: 'Dark', multiplier: 2 },

  // Dragon
  { defending_type: 'Dragon', attacking_type: 'Fire', multiplier: 0.5 },
  { defending_type: 'Dragon', attacking_type: 'Water', multiplier: 0.5 },
  { defending_type: 'Dragon', attacking_type: 'Electric', multiplier: 0.5 },
  { defending_type: 'Dragon', attacking_type: 'Grass', multiplier: 0.5 },
  { defending_type: 'Dragon', attacking_type: 'Ice', multiplier: 2 },
  { defending_type: 'Dragon', attacking_type: 'Dragon', multiplier: 2 },
  { defending_type: 'Dragon', attacking_type: 'Fairy', multiplier: 2 },

  // Dark
  { defending_type: 'Dark', attacking_type: 'Fighting', multiplier: 2 },
  { defending_type: 'Dark', attacking_type: 'Psychic', multiplier: 0 },
  { defending_type: 'Dark', attacking_type: 'Bug', multiplier: 2 },
  { defending_type: 'Dark', attacking_type: 'Ghost', multiplier: 0.5 },
  { defending_type: 'Dark', attacking_type: 'Dark', multiplier: 0.5 },
  { defending_type: 'Dark', attacking_type: 'Fairy', multiplier: 2 },

  // Steel
  { defending_type: 'Steel', attacking_type: 'Normal', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Fire', multiplier: 2 },
  { defending_type: 'Steel', attacking_type: 'Grass', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Ice', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Fighting', multiplier: 2 },
  { defending_type: 'Steel', attacking_type: 'Poison', multiplier: 0 },
  { defending_type: 'Steel', attacking_type: 'Ground', multiplier: 2 },
  { defending_type: 'Steel', attacking_type: 'Flying', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Psychic', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Rock', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Dragon', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Steel', multiplier: 0.5 },
  { defending_type: 'Steel', attacking_type: 'Fairy', multiplier: 0.5 },

  // Fairy
  { defending_type: 'Fairy', attacking_type: 'Fire', multiplier: 0.5 },
  { defending_type: 'Fairy', attacking_type: 'Fighting', multiplier: 0.5 },
  { defending_type: 'Fairy', attacking_type: 'Poison', multiplier: 2 },
  { defending_type: 'Fairy', attacking_type: 'Bug', multiplier: 0.5 },
  { defending_type: 'Fairy', attacking_type: 'Dragon', multiplier: 0 },
  { defending_type: 'Fairy', attacking_type: 'Dark', multiplier: 0.5 },
  { defending_type: 'Fairy', attacking_type: 'Steel', multiplier: 2 },
]

export function calculateDefensiveEffectiveness(
  primaryType: PokemonType,
  secondaryType?: PokemonType | null,
): PokemonDefensiveProfile {
  const result: PokemonDefensiveProfile = {
    weaknesses: [],
    resistances: [],
    immunities: [],
    neutrals: [],
  }

  // Calculate effectiveness for all 18 types
  const allTypes: PokemonType[] = [
    'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
    'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
    'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy',
  ]

  for (const attackingType of allTypes) {
    // Get multiplier for primary type
    const primaryChart = TYPE_EFFECTIVENESS_CHART.find(
      entry => entry.defending_type === primaryType && entry.attacking_type === attackingType,
    )
    let totalMultiplier = primaryChart?.multiplier ?? 1

    // Get multiplier for secondary type if it exists
    if (secondaryType && secondaryType.trim() !== '') {
      const secondaryChart = TYPE_EFFECTIVENESS_CHART.find(
        entry => entry.defending_type === secondaryType && entry.attacking_type === attackingType,
      )
      const secondaryMultiplier = secondaryChart?.multiplier ?? 1
      totalMultiplier *= secondaryMultiplier
    }

    // Determine effectiveness category
    let effectiveness: PokemonTypeMatchup['effectiveness']
    if (totalMultiplier === 0) {
      effectiveness = 'immune'
    }
    else if (totalMultiplier === 0.25) {
      effectiveness = 'quarter'
    }
    else if (totalMultiplier === 0.5) {
      effectiveness = 'half'
    }
    else if (totalMultiplier === 1) {
      effectiveness = 'neutral'
    }
    else if (totalMultiplier === 2) {
      effectiveness = 'double'
    }
    else if (totalMultiplier === 4) {
      effectiveness = 'quadruple'
    }
    else {
      effectiveness = 'neutral' // fallback
    }

    const matchup: PokemonTypeMatchup = {
      type: attackingType,
      multiplier: totalMultiplier,
      effectiveness,
    }

    // Categorize the matchup
    if (totalMultiplier === 0) {
      result.immunities.push(matchup)
    }
    else if (totalMultiplier < 1) {
      result.resistances.push(matchup)
    }
    else if (totalMultiplier > 1) {
      result.weaknesses.push(matchup)
    }
    else {
      result.neutrals.push(matchup)
    }
  }

  // Sort each category by multiplier (descending)
  result.weaknesses.sort((a, b) => b.multiplier - a.multiplier)
  result.resistances.sort((a, b) => b.multiplier - a.multiplier)
  result.immunities.sort((a, b) => b.multiplier - a.multiplier)
  result.neutrals.sort((a, b) => b.multiplier - a.multiplier)

  return result
}