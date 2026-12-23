import { world } from "@minecraft/server";
import * as S from "./state";
import { breedOfEntity } from "./breeds";
import { logError } from "./diag";
import { addCommand } from "./ai";

// v1.6.5 pegasus flight without an item: look up (or double-tap jump while
// airborne) to take off; look down or press sneak to land. Steering uses look
// and movement input, with air stamina, height limit and a safe forced descent.

const mounts = new Map<string, string>();
const jumpHeld = new Map<string, boolean>();
const HOVER_MAX = 24;

function mountOf(p: any): any {
  try {
    const r = p.getComponent("minecraft:riding");
    return r && r.entityRidingOn;
  } catch {
    return undefined;
  }
}

function buttonPressed(p: any, button: string): boolean {
  try {
    const info = (p as any).inputInfo;
    if (!info || typeof info.getButtonState !== "function") return false;
    return String(info.getButtonState(button)).toLowerCase() === "pressed";
  } catch {
    return false;
  }
}

export function isFlying(h: any): boolean {
  try {
    return h.getDynamicProperty(S.K.flight) === true;
  } catch {
    return false;
  }
}

function endFlight(h: any, player?: any, msg?: string): void {
  try {
    h.setDynamicProperty(S.K.flight, undefined);
    h.setDynamicProperty(S.K.flyBase, undefined);
  } catch (e) {
    logError("flight.end", e);
  }
  if (player) {
    try {
      player.addEffect("slow_falling", 80, { amplifier: 0, showParticles: false });
      if (msg) player.onScreenDisplay.setActionBar(msg);
    } catch {
      // ignore
    }
  }
}

function startFlight(player: any, h: any): boolean {
  const st = S.getNum(h, S.K.flySt, 100);
  if (st < 15) {
    player.onScreenDisplay.setActionBar("🪽 Мало сил для взлёта: отдохни на земле.");
    return false;
  }
  try {
    h.setDynamicProperty(S.K.flight, true);
    h.setDynamicProperty(S.K.flyBase, Math.floor(h.location.y));
    h.setDynamicProperty(S.K.rest, 0);
    h.removeEffect("slowness");
    addCommand(h, "fly");
    mounts.set(player.id, h.id);
    h.applyImpulse({ x: 0, y: 0.75, z: 0 });
    player.addEffect("slow_falling", 240, { amplifier: 0, showParticles: false });
    player.onScreenDisplay.setActionBar("🪽 Взлёт! Смотри, куда лететь, и жми вперёд. Смотри вниз или присядь, чтобы сесть.");
  } catch (e) {
    logError("flight.takeoff", e);
    endFlight(h, player, "🪽 Не удалось взлететь.");
    return false;
  }
  return true;
}

export function tickFlight(): void {
  for (const p of world.getAllPlayers()) {
    let h: any;
    try {
      h = mountOf(p);
    } catch {
      h = undefined;
    }
    const tracked = mounts.get(p.id);
    if (tracked) {
      if (!h || h.id !== tracked || !S.isHorseEntity(h)) {
        // Rider landed or dismounted mid-air: stop the flight mode.
        let old: any;
        try {
          old = world.getEntity(tracked);
        } catch {
          old = undefined;
        }
        if (old && isFlying(old)) endFlight(old, p, "🪽 Полёт завершён.");
        mounts.delete(p.id);
        continue;
      }
    }
    if (!h || !S.isHorseEntity(h)) {
      jumpHeld.delete(p.id);
      continue;
    }

    let st = Math.max(0, Math.min(100, S.getNum(h, S.K.flySt, 100)));
    if (!isFlying(h)) {
      // Stamina recovers while riding on the ground.
      if (st < 100) S.setNum(h, S.K.flySt, Math.min(100, st + 0.6));
      // Itemless takeoff: look up, or double-tap jump in the air.
      const br = breedOfEntity(h.typeId);
      if (!br || br.perk !== "glide" || !S.isTamed(h) || h.hasTag("hs_downed")) {
        jumpHeld.delete(p.id);
        continue;
      }
      let jump = buttonPressed(p, "Jump");
      const prevJump = jumpHeld.get(p.id) === true;
      jumpHeld.set(p.id, jump);
      if (!jump || prevJump) continue;
      let onGround = false;
      try {
        onGround = (h as any).isOnGround === true;
      } catch {
        onGround = false;
      }
      let lookUp = false;
      try {
        lookUp = p.getViewDirection().y > 0.5;
      } catch {
        lookUp = false;
      }
      if (lookUp || !onGround) startFlight(p, h);
      continue;
    }

    const br = breedOfEntity(h.typeId);
    if (!br || br.perk !== "glide" || !S.isTamed(h) || h.hasTag("hs_downed")) {
      endFlight(h, p, "🪽 Полёт прекращён.");
      mounts.delete(p.id);
      continue;
    }

    try {
      const loc = h.location;
      const base = S.getNum(h, S.K.flyBase, Math.floor(loc.y));
      const maxY = Math.min(base + HOVER_MAX, 300);

      let fwd = 0;
      let strafe = 0;
      try {
        const mv = (p as any).inputInfo?.getMovementVector?.();
        if (mv) {
          fwd = Math.max(-1, Math.min(1, Number(mv.y) || 0));
          strafe = Math.max(-1, Math.min(1, Number(mv.x) || 0));
        }
      } catch {
        // input may be unavailable on some hosts
      }
      const dir = p.getViewDirection();
      // Land when the rider looks down or presses sneak.
      if (dir.y < -0.6 || buttonPressed(p, "Sneak")) {
        endFlight(h, p, "🪽 Пегас плавно опускается на землю.");
        mounts.delete(p.id);
        continue;
      }
      const len = Math.sqrt(dir.x * dir.x + dir.z * dir.z) || 1;
      const fx = dir.x / len;
      const fz = dir.z / len;
      const rx = -fz;
      const rz = fx;

      const speed = 0.6;
      let vx = fx * fwd * speed + rx * strafe * speed * 0.7;
      let vz = fz * fwd * speed + rz * strafe * speed * 0.7;
      let climb = fwd !== 0 ? dir.y * Math.abs(fwd) * 0.45 : dir.y * 0.12;
      if (st <= 0) {
        // No stamina: slow forced descent, steering is weak.
        vx = fx * fwd * 0.18;
        vz = fz * fwd * 0.18;
        climb = -0.4;
      }
      if (loc.y >= maxY) climb = Math.min(climb, -0.1);
      if (loc.y <= base - 40 && climb < 0) climb = 0;

      const cur = h.getVelocity();
      h.applyImpulse({
        x: Math.max(-0.8, Math.min(0.8, vx - cur.x)),
        y: Math.max(-0.6, Math.min(0.6, climb - cur.y)),
        z: Math.max(-0.8, Math.min(0.8, vz - cur.z)),
      });
      p.addEffect("slow_falling", 60, { amplifier: 0, showParticles: false });

      if (st > 0) {
        st = Math.max(0, st - 0.25);
        S.setNum(h, S.K.flySt, st);
      }

      let onGround = false;
      try {
        onGround = (h as any).isOnGround === true;
      } catch {
        onGround = false;
      }
      if (onGround && st <= 0) {
        endFlight(h, p, "🪽 Пегас устал и приземлился. Отдохни, чтобы снова взлететь.");
        mounts.delete(p.id);
        continue;
      }
      if (onGround && Math.abs(climb) < 0.05 && base - loc.y > 1 && fwd === 0) {
        endFlight(h, p, "🪽 Пегас приземлился.");
        mounts.delete(p.id);
        continue;
      }

      const alt = Math.max(0, Math.round(loc.y - base));
      const warn = st <= 0 ? " §c⚠ Устал — снижается" : loc.y >= maxY ? " §e⇧ Предел высоты" : "";
      p.onScreenDisplay.setActionBar(`🪽 Полёт  ${S.bar(st, 100, 8)} ${Math.round(st)}%  §7высота: §f${alt} м${warn} §7— вниз = посадка`);
    } catch (e) {
      logError("flight.tick", e);
    }
  }
}

export function flightStamina(h: any): number {
  return Math.round(S.getNum(h, S.K.flySt, 100));
}
