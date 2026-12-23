import { world, system } from "@minecraft/server";
import { BREEDS, MYTHICAL_BREEDS, getBreed } from "./breeds";
import { onItemUse, onInteractEntity } from "./items";
import { startSystems, onDie, onHurt } from "./systems";
import { onBreakBlock, onInteractBlock } from "./world";
import { logError, safeHandler, sendDiag } from "./diag";
import { onChatCall } from "./behavior";

const PREFIX = "hs";

system.runTimeout(() => {
  world.sendMessage(`§6[Табуны и Сёдла] §rмод v1.9.1 загружен. Пород: ${BREEDS.length} (мифических: ${MYTHICAL_BREEDS.length}).`);
}, 40);

startSystems();

world.afterEvents.itemUse.subscribe(safeHandler("itemUse", (ev: any) => onItemUse(ev)));

world.afterEvents.playerInteractWithEntity.subscribe(
  safeHandler("playerInteractWithEntity", (ev: any) => onInteractEntity(ev)),
);

world.afterEvents.entityHurt.subscribe(safeHandler("entityHurt", (ev: any) => onHurt(ev)));

world.afterEvents.entityDie.subscribe(safeHandler("entityDie", (ev: any) => onDie(ev)));

world.afterEvents.playerBreakBlock.subscribe(safeHandler("playerBreakBlock", (ev: any) => onBreakBlock(ev)));

world.afterEvents.playerInteractWithBlock.subscribe(
  safeHandler("playerInteractWithBlock", (ev: any) => onInteractBlock(ev)),
);

system.afterEvents.scriptEventReceive.subscribe(
  (event: any) => {
    try {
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
      if (event.id === `${PREFIX}:diag`) {
        const player = event.sourceEntity;
        if (player && player.typeId === "minecraft:player") sendDiag(player);
        else world.sendMessage(`§6[hs:diag] §rПоследние ошибки пишутся в журнал содержимого (content log).`);
        return;
      }
      if (event.id === `${PREFIX}:call`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        onChatCall(player, String(event.message ?? ""));
        return;
      }
      if (event.id === `${PREFIX}:help`) {
        world.sendMessage(
          "§6[hs] §r/scriptevent hs:list, hs:breed <id>, hs:npc trader|farrier, hs:call <кличка>, hs:struct, hs:diag, hs:help",
        );
      }
      if (event.id === `${PREFIX}:struct`) {
        const player = event.sourceEntity;
        if (!player || player.typeId !== "minecraft:player") return;
        const loc = player.location;
        try {
          (world as any).setDynamicProperty("hs:struct_cd", 0);
        } catch (e) {
          logError("struct", e);
        }
        world.sendMessage(`§6[hs] §rПоиск места для постройки рядом с (${Math.floor(loc.x)}, ${Math.floor(loc.y)}, ${Math.floor(loc.z)})...`);
      }
    } catch (e) {
      logError("scriptEvent", e);
    }
  },
  { namespaces: [PREFIX] },
);

system.runTimeout(() => {
  world.sendMessage(
    "§7[Табуны и Сёдла] Присядь и нажми по лошади — откроется паспорт. Хлыст меняет аллюр, лассо ловит мобов, Рог зовёт мифических скакунов. Коновод и Шорник дают контракты. Пегас взлетает сам: сядь верхом и посмотри вверх (или нажми прыжок в воздухе). Крикни кличку лошади в чат рядом — она прибежит. В 1.8 лошади получили мозг: роли, настроение и память (смотри в паспорте), Коновод водит лошадей на поводке, а деревенский колокол зовёт приручённых лошадей к дому.",
  );
}, 100);
