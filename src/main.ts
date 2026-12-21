import { world, system } from "@minecraft/server";
import { BREEDS, MYTHICAL_BREEDS, getBreed } from "./breeds";
import { onItemUse, onInteractEntity } from "./items";
import { startSystems, onDie, onHurt } from "./systems";

const PREFIX = "hs";

system.runTimeout(() => {
  world.sendMessage(`§6[Табуны и Сёдла] §rмод v1.0 загружен. Пород: ${BREEDS.length} (мифических: ${MYTHICAL_BREEDS.length}).`);
}, 40);

startSystems();

world.afterEvents.itemUse.subscribe((ev: any) => {
  try {
    onItemUse(ev);
  } catch {
    // ignore
  }
});

world.afterEvents.playerInteractWithEntity.subscribe((ev: any) => {
  try {
    onInteractEntity(ev);
  } catch {
    // ignore
  }
});

world.afterEvents.entityHurt.subscribe((ev: any) => {
  try {
    onHurt(ev);
  } catch {
    // ignore
  }
});

world.afterEvents.entityDie.subscribe((ev: any) => {
  try {
    onDie(ev);
  } catch {
    // ignore
  }
});

system.afterEvents.scriptEventReceive.subscribe(
  (event: any) => {
    if (event.id === `${PREFIX}:list`) {
      const list = BREEDS.map((b) => `${b.id} (${b.name.ru})${b.mythical ? " ✨" : ""}`).join(", ");
      world.sendMessage(`§6[${PREFIX}] §r${list}`);
      return;
    }
    if (event.id === `${PREFIX}:breed`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const breed = getBreed(event.message.trim());
      if (!breed) {
        world.sendMessage(`§c[${PREFIX}] Нет такой породы: ${event.message}`);
        return;
      }
      const loc = player.location;
      player.dimension.spawnEntity(`hs:${breed.id}`, { x: loc.x + 2, y: loc.y, z: loc.z });
      world.sendMessage(`§a[${PREFIX}] Призвана порода: ${breed.name.ru}`);
      return;
    }
    if (event.id === `${PREFIX}:npc`) {
      const player = event.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") return;
      const npc = event.message.trim() === "farrier" ? "hs:farrier" : "hs:trader";
      const loc = player.location;
      player.dimension.spawnEntity(npc, { x: loc.x + 2, y: loc.y, z: loc.z });
      world.sendMessage(`§a[${PREFIX}] NPC призван: ${npc}`);
      return;
    }
    if (event.id === `${PREFIX}:help`) {
      world.sendMessage("§6[hs] §r/horse — не команда, используй /scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:help");
    }
  },
  { namespaces: [PREFIX] },
);

system.runTimeout(() => {
  world.sendMessage("§7[Табуны и Сёдла] Присядь и нажми по лошади — откроется паспорт. Хлыст меняет аллюр, лассо ловит мобов, Рог зовёт мифических скакунов.");
}, 100);
