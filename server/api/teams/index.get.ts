import type { LocalizedName } from '~/types/pokemon'

interface TeamMember {
  species_id: number
  name: LocalizedName
}

interface TeamCombo {
  id: number
  usage_rate: number
  members: TeamMember[]
  examples: { members: TeamMember[], usage_rate: number }[]
}

interface DualCore {
  pokemon1: TeamMember
  pokemon2: TeamMember
  usage_rate: number
}

const n = (zhHant: string, en: string, ja: string): LocalizedName => ({ 'zh-Hant': zhHant, en, ja })

const mockTeams: TeamCombo[] = [
  {
    id: 1, usage_rate: 12.5,
    members: [
      { species_id: 445, name: n('烈咬陸鯊', 'Garchomp', 'ガブリアス') },
      { species_id: 658, name: n('甲賀忍蛙', 'Greninja', 'ゲッコウガ') },
      { species_id: 373, name: n('暴飛龍', 'Salamence', 'ボーマンダ') },
      { species_id: 591, name: n('敗露球菇', 'Amoonguss', 'モロバレル') },
      { species_id: 894, name: n('雷吉艾勒奇', 'Regieleki', 'レジエレキ') },
      { species_id: 778, name: n('謎擬Q', 'Mimikyu', 'ミミッキュ') },
    ],
    examples: [
      {
        usage_rate: 4.1,
        members: [
          { species_id: 445, name: n('烈咬陸鯊', 'Garchomp', 'ガブリアス') },
          { species_id: 658, name: n('甲賀忍蛙', 'Greninja', 'ゲッコウガ') },
          { species_id: 373, name: n('暴飛龍', 'Salamence', 'ボーマンダ') },
          { species_id: 591, name: n('敗露球菇', 'Amoonguss', 'モロバレル') },
          { species_id: 894, name: n('雷吉艾勒奇', 'Regieleki', 'レジエレキ') },
          { species_id: 778, name: n('謎擬Q', 'Mimikyu', 'ミミッキュ') },
        ],
      },
    ],
  },
  {
    id: 2, usage_rate: 9.8,
    members: [
      { species_id: 248, name: n('班基拉斯', 'Tyranitar', 'バンギラス') },
      { species_id: 887, name: n('多龍巴魯托', 'Dragapult', 'ドラパルト') },
      { species_id: 812, name: n('轟擂金剛猩', 'Rillaboom', 'ゴリランダー') },
      { species_id: 131, name: n('拉普拉斯', 'Lapras', 'ラプラス') },
      { species_id: 639, name: n('勾帕路翁', 'Terrakion', 'テラキオン') },
      { species_id: 637, name: n('火神蛾', 'Volcarona', 'ウルガモス') },
    ],
    examples: [
      {
        usage_rate: 3.2,
        members: [
          { species_id: 248, name: n('班基拉斯', 'Tyranitar', 'バンギラス') },
          { species_id: 887, name: n('多龍巴魯托', 'Dragapult', 'ドラパルト') },
          { species_id: 812, name: n('轟擂金剛猩', 'Rillaboom', 'ゴリランダー') },
          { species_id: 131, name: n('拉普拉斯', 'Lapras', 'ラプラス') },
          { species_id: 639, name: n('勾帕路翁', 'Terrakion', 'テラキオン') },
          { species_id: 637, name: n('火神蛾', 'Volcarona', 'ウルガモス') },
        ],
      },
    ],
  },
  {
    id: 3, usage_rate: 7.4,
    members: [
      { species_id: 658, name: n('甲賀忍蛙', 'Greninja', 'ゲッコウガ') },
      { species_id: 381, name: n('拉帝乙斯', 'Latios', 'ラティオス') },
      { species_id: 143, name: n('卡比獸', 'Snorlax', 'カビゴン') },
      { species_id: 398, name: n('姆克鷹', 'Staraptor', 'ムクホーク') },
      { species_id: 591, name: n('敗露球菇', 'Amoonguss', 'モロバレル') },
      { species_id: 248, name: n('班基拉斯', 'Tyranitar', 'バンギラス') },
    ],
    examples: [
      {
        usage_rate: 2.8,
        members: [
          { species_id: 658, name: n('甲賀忍蛙', 'Greninja', 'ゲッコウガ') },
          { species_id: 381, name: n('拉帝乙斯', 'Latios', 'ラティオス') },
          { species_id: 143, name: n('卡比獸', 'Snorlax', 'カビゴン') },
          { species_id: 398, name: n('姆克鷹', 'Staraptor', 'ムクホーク') },
          { species_id: 591, name: n('敗露球菇', 'Amoonguss', 'モロバレル') },
          { species_id: 248, name: n('班基拉斯', 'Tyranitar', 'バンギラス') },
        ],
      },
    ],
  },
]

const mockDualCores: DualCore[] = [
  { pokemon1: { species_id: 445, name: n('烈咬陸鯊', 'Garchomp', 'ガブリアス') }, pokemon2: { species_id: 658, name: n('甲賀忍蛙', 'Greninja', 'ゲッコウガ') }, usage_rate: 18.7 },
  { pokemon1: { species_id: 248, name: n('班基拉斯', 'Tyranitar', 'バンギラス') }, pokemon2: { species_id: 887, name: n('多龍巴魯托', 'Dragapult', 'ドラパルト') }, usage_rate: 14.2 },
  { pokemon1: { species_id: 445, name: n('烈咬陸鯊', 'Garchomp', 'ガブリアス') }, pokemon2: { species_id: 591, name: n('敗露球菇', 'Amoonguss', 'モロバレル') }, usage_rate: 12.1 },
  { pokemon1: { species_id: 373, name: n('暴飛龍', 'Salamence', 'ボーマンダ') }, pokemon2: { species_id: 894, name: n('雷吉艾勒奇', 'Regieleki', 'レジエレキ') }, usage_rate: 10.5 },
  { pokemon1: { species_id: 658, name: n('甲賀忍蛙', 'Greninja', 'ゲッコウガ') }, pokemon2: { species_id: 778, name: n('謎擬Q', 'Mimikyu', 'ミミッキュ') }, usage_rate: 9.3 },
]

export default defineEventHandler(() => {
  return { teams: mockTeams, dualCores: mockDualCores }
})
