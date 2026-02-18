import { defineStore } from 'pinia'
import { parsePokepasteText } from 'pokemon-dev-utils'
import type { PokemonTeamMember } from 'pokemon-dev-utils'

export interface TeamSlotData {
  species_id: number | null
  name: string
  ability: string
  item: string
  nature: string
  moves: string[]
  evs: { hp: number, attack: number, defense: number, specialAttack: number, specialDefense: number, speed: number }
  ivs: { hp: number, attack: number, defense: number, specialAttack: number, specialDefense: number, speed: number }
  teraType: string
  primaryType: string
  secondaryType: string
}

export interface SavedTeam {
  id: string
  name: string
  slots: TeamSlotData[]
  updatedAt: string
}

const STORAGE_KEY = 'ivycudgel-saved-teams'

function createEmptySlot(): TeamSlotData {
  return {
    species_id: null, name: '', ability: '', item: '', nature: 'Adamant',
    moves: ['', '', '', ''],
    evs: { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 },
    ivs: { hp: 31, attack: 31, defense: 31, specialAttack: 31, specialDefense: 31, speed: 31 },
    teraType: '', primaryType: '', secondaryType: '',
  }
}

const STAT_SHORT: Record<string, string> = {
  hp: 'HP', attack: 'Atk', defense: 'Def',
  specialAttack: 'SpA', specialDefense: 'SpD', speed: 'Spe',
}

export const useTeamBuilderStore = defineStore('teamBuilder', () => {
  const slots = ref<TeamSlotData[]>(Array.from({ length: 6 }, createEmptySlot))
  const savedTeams = ref<SavedTeam[]>([])

  function loadSavedTeams() {
    if (import.meta.server) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) savedTeams.value = JSON.parse(raw)
    }
    catch {}
  }

  function persistSavedTeams() {
    if (import.meta.server) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTeams.value))
  }

  function setSlot(index: number, data: Partial<TeamSlotData>) {
    const slot = slots.value[index]
    if (slot) Object.assign(slot, data)
  }

  function clearSlot(index: number) {
    slots.value[index] = createEmptySlot()
  }

  function clearAll() {
    slots.value = Array.from({ length: 6 }, createEmptySlot)
  }

  // EV validation: single ≤252, total ≤510
  function setEv(slotIndex: number, stat: keyof TeamSlotData['evs'], value: number) {
    const clamped = Math.max(0, Math.min(252, value))
    const slot = slots.value[slotIndex]
    if (!slot) return
    const currentTotal = Object.values(slot.evs).reduce((a, b) => a + b, 0)
    const diff = clamped - slot.evs[stat]
    if (currentTotal + diff > 510) {
      slot.evs[stat] = Math.max(0, 510 - (currentTotal - slot.evs[stat]))
    }
    else {
      slot.evs[stat] = clamped
    }
  }

  function evTotal(slotIndex: number): number {
    const slot = slots.value[slotIndex]
    if (!slot) return 0
    return Object.values(slot.evs).reduce((a, b) => a + b, 0)
  }

  // Save / Load / Delete
  function saveTeam(name: string) {
    savedTeams.value.push({
      id: Date.now().toString(36),
      name,
      slots: JSON.parse(JSON.stringify(slots.value)),
      updatedAt: new Date().toISOString(),
    })
    persistSavedTeams()
  }

  function loadTeam(id: string) {
    const team = savedTeams.value.find(t => t.id === id)
    if (team) slots.value = JSON.parse(JSON.stringify(team.slots))
  }

  function deleteTeam(id: string) {
    savedTeams.value = savedTeams.value.filter(t => t.id !== id)
    persistSavedTeams()
  }

  // Showdown export (generator)
  function toShowdownText(): string {
    return slots.value
      .filter(s => s.name)
      .map((s) => {
        const lines: string[] = []
        lines.push(s.item ? `${s.name} @ ${s.item}` : s.name)
        if (s.ability) lines.push(`Ability: ${s.ability}`)
        if (s.teraType) lines.push(`Tera Type: ${s.teraType}`)

        const evParts = Object.entries(s.evs)
          .filter(([, v]) => v > 0)
          .map(([k, v]) => `${v} ${STAT_SHORT[k]}`)
        if (evParts.length) lines.push(`EVs: ${evParts.join(' / ')}`)

        if (s.nature) lines.push(`${s.nature} Nature`)

        const ivParts = Object.entries(s.ivs)
          .filter(([, v]) => v !== 31)
          .map(([k, v]) => `${v} ${STAT_SHORT[k]}`)
        if (ivParts.length) lines.push(`IVs: ${ivParts.join(' / ')}`)

        s.moves.filter(Boolean).forEach(m => lines.push(`- ${m}`))
        return lines.join('\n')
      })
      .join('\n\n')
  }

  // Showdown import (using pokemon-dev-utils parser)
  function importShowdown(text: string): boolean {
    const result = parsePokepasteText(text)
    if (!result.success || !result.data) return false

    clearAll()
    result.data.pokemon.forEach((p: PokemonTeamMember, i: number) => {
      if (i >= 6) return
      setSlot(i, {
        name: p.name,
        ability: p.ability ?? '',
        item: p.item ?? '',
        nature: p.nature ?? 'Adamant',
        moves: [...p.moves, '', '', '', ''].slice(0, 4),
        evs: p.evs,
        ivs: p.ivs,
        teraType: p.teraType ?? '',
      })
    })
    return true
  }

  loadSavedTeams()

  return {
    slots, savedTeams,
    setSlot, clearSlot, clearAll,
    setEv, evTotal,
    saveTeam, loadTeam, deleteTeam,
    toShowdownText, importShowdown,
  }
})
