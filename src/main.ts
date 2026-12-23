import { world, system } from "@minecraft/server";
import { BREEDS, MYTHICAL_BREEDS } from "./breeds";
import { onItemUse, onInteractEntity } from "./items";
import { startSystems, onDie, onHurt } from "./systems";
import { onBreakBlock, onInteractBlock } from "./world";
import { logError, safeHandler } from "./diag";
import { handleAdminCommand } from "./admin";
import { MOD_TITLE, MOD_VERSION } from "./version";

const PREFIX = "hs";

system.runTimeout(() => {
  world.sendMessage(`§6[Табуны и Сёдла] §rмод v${MOD_VERSION} «${MOD_TITLE}» загружен. Пород: ${BREEDS.length} (мифических: ${MYTHICAL_BREEDS.length}).`);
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
      if (typeof event?.id !== "string" || !event.id.startsWith(`${PREFIX}:`)) return;
      const reply = handleAdminCommand(event.id, String(event.message ?? ""), event.sourceEntity);
      if (!reply) return;
      const player = event.sourceEntity;
      if (player && player.typeId === "minecraft:player") player.sendMessage(reply);
      else world.sendMessage(reply);
    } catch (e) {
      logError("scriptEvent", e);
    }
  },
  { namespaces: [PREFIX] },
);

system.runTimeout(() => {
  world.sendMessage(
    "§7[Табуны и Сёдла] Присядь и нажми по лошади — откроется паспорт. Хлыст меняет аллюр, лассо ловит мобов, Рог зовёт мифических скакунов. Коновод и Шорник дают контракты. Пегас взлетает сам: сядь верхом и посмотри вверх (или нажми прыжок в воздухе). Крикни кличку лошади в чат рядом — она прибежит. В 2.0 «Золотая эпоха»: ночью бывает налёт Чёрного Табуна, по равнинам ходят большие табуны, раз в пару дней разбивается Ярмарка Коноводов со скидками, а в полнолуние блуждающие огоньки ведут к Лунному кругу. Старые карты из сундуков записывают координаты в Свиток Лошадей → «Карты». У алтарей храмов и арены ждут ритуалы и испытания. В 2.1 «Обновление Админа»: команды /scriptevent hs:event, hs:breed, hs:place, hs:struct, hs:diag, hs:status и hs:help — полный список в COMMANDS.md.",
  );
}, 100);
