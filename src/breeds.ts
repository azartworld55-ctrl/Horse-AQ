import data from "./breeds.json";

export type BreedId =
  | "arabian"
  | "akhal_teke"
  | "friesian"
  | "shire"
  | "clydesdale"
  | "mustang"
  | "appaloosa"
  | "andalusian"
  | "icelandic"
  | "haflinger";

export interface Breed {
  id: BreedId;
  name: { ru: string; en: string };
  health: [number, number];
  speed: [number, number];
  jump: [number, number];
  coat: Record<string, unknown>;
}

export const NAMESPACE = "horse_aq";

export const BREEDS: readonly Breed[] = data.breeds as unknown as Breed[];

export function breedEntityId(breed: Breed): string {
  return `${NAMESPACE}:${breed.id}`;
}

export function getBreed(id: string): Breed | undefined {
  return BREEDS.find((b) => b.id === id);
}
