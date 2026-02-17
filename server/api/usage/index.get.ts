import type { LocalizedName } from '~/types/pokemon'

interface UsageRankItem {
  species_id: number
  name: LocalizedName
  primary_type: string
  secondary_type: string
  usage_rate: number
  sprite_url: string
  top_item: LocalizedName
  top_ability: LocalizedName
}

const mockRanking: UsageRankItem[] = [
  { species_id: 445, name: { 'zh-Hant': '烈咬陸鯊', en: 'Garchomp', ja: 'ガブリアス' }, primary_type: 'dragon', secondary_type: 'ground', usage_rate: 35.2, sprite_url: '', top_item: { 'zh-Hant': '突擊背心', en: 'Assault Vest', ja: 'とつげきチョッキ' }, top_ability: { 'zh-Hant': '粗糙皮膚', en: 'Rough Skin', ja: 'さめはだ' } },
  { species_id: 658, name: { 'zh-Hant': '甲賀忍蛙', en: 'Greninja', ja: 'ゲッコウガ' }, primary_type: 'water', secondary_type: 'dark', usage_rate: 28.4, sprite_url: '', top_item: { 'zh-Hant': '氣勢披帶', en: 'Focus Sash', ja: 'きあいのタスキ' }, top_ability: { 'zh-Hant': '變幻自如', en: 'Protean', ja: 'へんげんじざい' } },
  { species_id: 373, name: { 'zh-Hant': '暴飛龍', en: 'Salamence', ja: 'ボーマンダ' }, primary_type: 'dragon', secondary_type: 'flying', usage_rate: 22.1, sprite_url: '', top_item: { 'zh-Hant': '講究圍巾', en: 'Choice Scarf', ja: 'こだわりスカーフ' }, top_ability: { 'zh-Hant': '威嚇', en: 'Intimidate', ja: 'いかく' } },
  { species_id: 248, name: { 'zh-Hant': '班基拉斯', en: 'Tyranitar', ja: 'バンギラス' }, primary_type: 'rock', secondary_type: 'dark', usage_rate: 19.8, sprite_url: '', top_item: { 'zh-Hant': '弱點保險', en: 'Weakness Policy', ja: 'じゃくてんほけん' }, top_ability: { 'zh-Hant': '揚沙', en: 'Sand Stream', ja: 'すなおこし' } },
  { species_id: 887, name: { 'zh-Hant': '多龍巴魯托', en: 'Dragapult', ja: 'ドラパルト' }, primary_type: 'dragon', secondary_type: 'ghost', usage_rate: 18.3, sprite_url: '', top_item: { 'zh-Hant': '氣勢披帶', en: 'Focus Sash', ja: 'きあいのタスキ' }, top_ability: { 'zh-Hant': '穿透幽靈', en: 'Clear Body', ja: 'クリアボディ' } },
  { species_id: 131, name: { 'zh-Hant': '拉普拉斯', en: 'Lapras', ja: 'ラプラス' }, primary_type: 'water', secondary_type: 'ice', usage_rate: 16.7, sprite_url: '', top_item: { 'zh-Hant': '光粉', en: 'Light Clay', ja: 'ひかりのこな' }, top_ability: { 'zh-Hant': '儲水', en: 'Water Absorb', ja: 'ちょすい' } },
  { species_id: 778, name: { 'zh-Hant': '謎擬Q', en: 'Mimikyu', ja: 'ミミッキュ' }, primary_type: 'ghost', secondary_type: 'fairy', usage_rate: 15.2, sprite_url: '', top_item: { 'zh-Hant': '生命寶珠', en: 'Life Orb', ja: 'いのちのたま' }, top_ability: { 'zh-Hant': '畫皮', en: 'Disguise', ja: 'ばけのかわ' } },
  { species_id: 812, name: { 'zh-Hant': '轟擂金剛猩', en: 'Rillaboom', ja: 'ゴリランダー' }, primary_type: 'grass', secondary_type: '', usage_rate: 14.1, sprite_url: '', top_item: { 'zh-Hant': '奇跡種子', en: 'Miracle Seed', ja: 'きせきのタネ' }, top_ability: { 'zh-Hant': '青草製造者', en: 'Grassy Surge', ja: 'グラスメイカー' } },
  { species_id: 894, name: { 'zh-Hant': '雷吉艾勒奇', en: 'Regieleki', ja: 'レジエレキ' }, primary_type: 'electric', secondary_type: '', usage_rate: 13.5, sprite_url: '', top_item: { 'zh-Hant': '磁鐵', en: 'Magnet', ja: 'じしゃく' }, top_ability: { 'zh-Hant': '電晶體', en: 'Transistor', ja: 'トランジスタ' } },
  { species_id: 639, name: { 'zh-Hant': '勾帕路翁', en: 'Terrakion', ja: 'テラキオン' }, primary_type: 'rock', secondary_type: 'fighting', usage_rate: 12.8, sprite_url: '', top_item: { 'zh-Hant': '講究鉢卷', en: 'Choice Band', ja: 'こだわりハチマキ' }, top_ability: { 'zh-Hant': '正義之心', en: 'Justified', ja: 'せいぎのこころ' } },
  { species_id: 591, name: { 'zh-Hant': '敗露球菇', en: 'Amoonguss', ja: 'モロバレル' }, primary_type: 'grass', secondary_type: 'poison', usage_rate: 11.9, sprite_url: '', top_item: { 'zh-Hant': '黑色淤泥', en: 'Black Sludge', ja: 'くろいヘドロ' }, top_ability: { 'zh-Hant': '再生力', en: 'Regenerator', ja: 'さいせいりょく' } },
  { species_id: 381, name: { 'zh-Hant': '拉帝乙斯', en: 'Latios', ja: 'ラティオス' }, primary_type: 'dragon', secondary_type: 'psychic', usage_rate: 10.5, sprite_url: '', top_item: { 'zh-Hant': '生命寶珠', en: 'Life Orb', ja: 'いのちのたま' }, top_ability: { 'zh-Hant': '浮游', en: 'Levitate', ja: 'ふゆう' } },
  { species_id: 398, name: { 'zh-Hant': '姆克鷹', en: 'Staraptor', ja: 'ムクホーク' }, primary_type: 'normal', secondary_type: 'flying', usage_rate: 9.8, sprite_url: '', top_item: { 'zh-Hant': '講究圍巾', en: 'Choice Scarf', ja: 'こだわりスカーフ' }, top_ability: { 'zh-Hant': '威嚇', en: 'Intimidate', ja: 'いかく' } },
  { species_id: 637, name: { 'zh-Hant': '火神蛾', en: 'Volcarona', ja: 'ウルガモス' }, primary_type: 'bug', secondary_type: 'fire', usage_rate: 9.2, sprite_url: '', top_item: { 'zh-Hant': '力量香草', en: 'Power Herb', ja: 'パワフルハーブ' }, top_ability: { 'zh-Hant': '火焰之軀', en: 'Flame Body', ja: 'ほのおのからだ' } },
  { species_id: 143, name: { 'zh-Hant': '卡比獸', en: 'Snorlax', ja: 'カビゴン' }, primary_type: 'normal', secondary_type: '', usage_rate: 8.7, sprite_url: '', top_item: { 'zh-Hant': '吃剩的東西', en: 'Leftovers', ja: 'たべのこし' }, top_ability: { 'zh-Hant': '厚脂肪', en: 'Thick Fat', ja: 'あついしぼう' } },
]

export default defineEventHandler(() => {
  return mockRanking
})
