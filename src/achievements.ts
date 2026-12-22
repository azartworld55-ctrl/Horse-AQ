import { system } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { BREEDS } from "./breeds";
import * as S from "./state";

export interface AchDef {
  id: string;
  title: string;
  desc: string;
  xp: number;
}

export const ACHIEVEMENTS: AchDef[] = [
  { id: "first_ride", title: "Первый заезд", desc: "Сядь верхом на лошадь.", xp: 15 },
  { id: "thunder", title: "Оседлал гром-коня", desc: "Оседлай мифического скакуна.", xp: 50 },
  { id: "tamer", title: "Приручил все породы", desc: "Приручи 10 обычных пород лошадей.", xp: 150 },
  { id: "rear", title: "На дыбы", desc: "Подними лошадь на дыбы в паспорте.", xp: 20 },
  { id: "breeder", title: "Первый жеребёнок", desc: "Получи жеребёнка от двух лошадей.", xp: 40 },
  { id: "cart", title: "Караван", desc: "Прицепи повозку к лошади.", xp: 25 },
  { id: "foal_found", title: "Спасатель жеребят", desc: "Найди потерянного жеребёнка по контракту.", xp: 30 },
  { id: "trader", title: "Торговец", desc: "Продай лошадь Бродячему Коноводу.", xp: 30 },
  { id: "legend", title: "Легенда конюшни", desc: "Собери все остальные достижения.", xp: 100 },
];

const NORMAL_BREED_IDS = BREEDS.filter((b) => !b.mythical).map((b) => b.id);

function load(player: any): Record<string, boolean> {
  try {
    const raw = player.getDynamicProperty(S.K.ach) as string | undefined;
    if (!raw) return {};
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function save(player: any, data: Record<string, boolean>): void {
  try {
    player.setDynamicProperty(S.K.ach, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function hasAch(player: any, id: string): boolean {
  return load(player)[id] === true;
}

export function grant(player: any, id: string): void {
  if (!player || typeof player.getDynamicProperty !== "function") return;
  const def = ACHIEVEMENTS.find((a) => a.id === id);
  if (!def) return;
  const data = load(player);
  if (data[id]) return;
  data[id] = true;
  save(player, data);
  try {
    player.addExperience(def.xp);
  } catch {
    // ignore
  }
  try {
    player.onScreenDisplay.setActionBar(`🏆 Достижение: ${def.title} (+${def.xp} опыта)`);
    player.playSound("random.levelup");
  } catch {
    // ignore
  }
  if (id !== "legend") {
    const total = ACHIEVEMENTS.filter((a) => a.id !== "legend").every((a) => load(player)[a.id] === true);
    if (total) grant(player, "legend");
  }
}

function tamedBreeds(player: any): string[] {
  try {
    const raw = player.getDynamicProperty(S.K.breeds) as string | undefined;
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function recordTamedBreed(player: any, breedId: string | undefined): void {
  if (!player || !breedId) return;
  if (!NORMAL_BREED_IDS.includes(breedId)) return;
  const list = tamedBreeds(player);
  if (list.includes(breedId)) return;
  list.push(breedId);
  try {
    player.setDynamicProperty(S.K.breeds, JSON.stringify(list));
  } catch {
    // ignore
  }
  if (NORMAL_BREED_IDS.every((id) => list.includes(id))) grant(player, "tamer");
}

export function recordRide(player: any, br: { id?: string; mythical?: boolean } | undefined): void {
  grant(player, "first_ride");
  if (br && br.mythical) grant(player, "thunder");
  if (br && br.id) recordTamedBreed(player, br.id);
}

export function openAchievementsMenu(player: any): void {
  const data = load(player);
  const lines = ACHIEVEMENTS.map((a) => `${data[a.id] ? "§a✔" : "§7✖"} §f${a.title} §7(+${a.xp} опыта)\n§7   ${a.desc}`);
  const done = ACHIEVEMENTS.filter((a) => data[a.id]).length;
  const body = `§7Выполнено: §e${done}/${ACHIEVEMENTS.length}\n\n${lines.join("\n")}`;
  new ActionFormData().title("🏆 Достижения").body(body).button("OK").show(player).catch(() => undefined);
  system.run(() => undefined);
}
