import data from "./breeds.json";

export interface Breed {
  id: string;
  name: { ru: string; en: string };
  health: [number, number];
  speed: [number, number];
  jump: [number, number];
  scale: number;
  slots: number;
  water: number;
  tame: [number, number];
  favorite: string;
  perk: string;
  mythical: boolean;
  coat: Record<string, unknown>;
}

export const NAMESPACE = "hs";

export const BREEDS: readonly Breed[] = data.breeds as unknown as Breed[];

export function breedEntityId(breed: Breed): string {
  return `${NAMESPACE}:${breed.id}`;
}

export function getBreed(id: string): Breed | undefined {
  return BREEDS.find((b) => b.id === id);
}

export function breedOfEntity(typeId: string): Breed | undefined {
  if (!typeId.startsWith(`${NAMESPACE}:`)) return undefined;
  return getBreed(typeId.slice(NAMESPACE.length + 1));
}

export const MYTHICAL_BREEDS: readonly Breed[] = BREEDS.filter((b) => b.mythical);
