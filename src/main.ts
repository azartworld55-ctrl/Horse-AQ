import { world, system } from "@minecraft/server";
import { BREEDS, breedEntityId, getBreed } from "./breeds";

const PREFIX = "horse_aq";

// Список пород при загрузке.
system.runTimeout(() => {
  world.sendMessage(`§6[${PREFIX}] §rпакет загружен, пород: ${BREEDS.length}`);
}, 40);

// /scriptevent horse_aq:breed <id> — призвать лошадь породы рядом с игроком.
// /scriptevent horse_aq:list — показать список пород.
system.afterEvents.scriptEventReceive.subscribe(
  (event) => {
    if (event.id === `${PREFIX}:list`) {
      const list = BREEDS.map((b) => `${b.id} (${b.name.ru})`).join(", ");
      world.sendMessage(`§6[${PREFIX}] §r${list}`);
      return;
    }
    if (event.id !== `${PREFIX}:breed`) return;

    const player = event.sourceEntity;
    if (!player || player.typeId !== "minecraft:player") return;

    const breed = getBreed(event.message.trim());
    if (!breed) {
      world.sendMessage(`§c[${PREFIX}] Нет такой породы: ${event.message}`);
      return;
    }
    const loc = player.location;
    player.dimension.spawnEntity(breedEntityId(breed), {
      x: loc.x + 2,
      y: loc.y,
      z: loc.z,
    });
    world.sendMessage(`§a[${PREFIX}] Призвана порода: ${breed.name.ru}`);
  },
  { namespaces: [PREFIX] },
);
