// Test entry: re-exports the UI and logic needed by the headless checks.
export { openHorseMenu, openTraderMenu, openFarrierMenu, showScroll, giveItem, countItem, takeItem } from "../../src/ui.ts";
export { openQuestMenu, questSummary } from "../../src/quests.ts";
export { openAchievementsMenu, grant } from "../../src/achievements.ts";
export { openBagsMenu, openNameBookMenu, openCartMenu, bagsOf, clearBags, equipVeltrap } from "../../src/extras.ts";
export { errorTotal, recentErrors } from "../../src/diag.ts";
export * as state from "../../src/state.ts";
export * as ai from "../../src/ai.ts";
export * as breeds from "../../src/breeds.ts";
export { useOldMap, triggerEvent, isFairActive, fairCost, getRecordedMaps, tickEvents, onAltarInteract, placeNamed } from "../../src/events.ts";
export { __mock, __dimensions, ItemStack, makeEntity, makePlayer } from "@minecraft/server";
export { __ui, __h } from "@minecraft/server-ui";
