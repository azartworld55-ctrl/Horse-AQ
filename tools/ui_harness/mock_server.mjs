// Fake @minecraft/server for headless UI tests (no Minecraft needed).
// It models the small part of the API the UI code touches: players,
// entities, inventories, dynamic properties, dimensions and the scheduler.

export const __mock = {
  players: [],
  entities: [],
  drops: [], // items spawned in the world (spawnItem)
  particles: [],
  sounds: [],
  actionBars: [],
  messages: [],
  timers: [],
  intervals: new Map(),
  nextId: 1,
  day: 3,
  time: 6000,
  moonPhase: -1,
  worldProps: new Map(),
  structures: [],
  reset() {
    this.structures.length = 0;
    this.worldProps.clear();
    this.time = 6000;
    this.moonPhase = -1;
    this.players.length = 0;
    this.entities.length = 0;
    this.drops.length = 0;
    this.particles.length = 0;
    this.sounds.length = 0;
    this.actionBars.length = 0;
    this.messages.length = 0;
    this.timers.length = 0;
    this.intervals.clear();
    this.nextId = 1;
    this.day = 3;
  },
  flushTimers() {
    let guard = 0;
    while (this.timers.length > 0 && guard++ < 100) {
      const t = this.timers.shift();
      try {
        t.fn();
      } catch {
        // ignore
      }
    }
  },
};

const MAX_STACK = {
  "minecraft:saddle": 1,
  "hs:saddle_pack": 1,
  "hs:saddle_race": 1,
  "hs:saddle_battle": 1,
  "hs:saddle_royal": 1,
  "hs:saddle_lamp": 1,
  "hs:whip": 1,
  "hs:lasso": 1,
  "hs:cart": 1,
  "hs:carriage": 1,
  "hs:plow": 1,
};

export class ItemStack {
  constructor(typeId, amount = 1) {
    this.typeId = typeId;
    this.amount = amount;
  }
  get maxAmount() {
    return MAX_STACK[this.typeId] ?? 64;
  }
  clone() {
    return new ItemStack(this.typeId, this.amount);
  }
}

export class BlockPermutation {
  static resolve() {
    return {};
  }
}

export class Container {
  constructor(size = 27) {
    this.size = size;
    this.slots = new Array(size).fill(undefined);
  }
  get emptySlotsCount() {
    return this.slots.filter((s) => s === undefined).length;
  }
  getItem(i) {
    return this.slots[i];
  }
  setItem(i, item) {
    this.slots[i] = item;
  }
  addItem(stack) {
    let left = stack.amount;
    for (let i = 0; i < this.size && left > 0; i++) {
      const s = this.slots[i];
      if (s && s.typeId === stack.typeId && s.amount < s.maxAmount) {
        const move = Math.min(left, s.maxAmount - s.amount);
        s.amount += move;
        left -= move;
      }
    }
    for (let i = 0; i < this.size && left > 0; i++) {
      if (!this.slots[i]) {
        const move = Math.min(left, stack.maxAmount);
        this.slots[i] = new ItemStack(stack.typeId, move);
        left -= move;
      }
    }
    return left > 0 ? new ItemStack(stack.typeId, left) : undefined;
  }
}

const HORSE_BREEDS = new Set([
  "arabian", "akhal_teke", "friesian", "shire", "clydesdale", "mustang",
  "appaloosa", "andalusian", "icelandic", "haflinger", "pegasus", "unicorn",
  "infernal", "phantom_steed",
]);

function isHorseFamily(typeId) {
  if (typeId === "minecraft:horse") return true;
  return typeId.startsWith("hs:") && HORSE_BREEDS.has(typeId.slice(3));
}

class MockDimension {
  constructor(id) {
    this.id = id;
    this.groundY = 63;
  }
  getEntities(opts = {}) {
    const loc = opts.location;
    const max = opts.maxDistance ?? Infinity;
    return __mock.entities.filter((e) => {
      if (e.dimension !== this || !e.isValid) return false;
      if (opts.type && e.typeId !== opts.type) return false;
      if (opts.excludeTypes && opts.excludeTypes.includes(e.typeId)) return false;
      if (opts.families && !opts.families.some((f) => (f === "horse" ? isHorseFamily(e.typeId) : false))) return false;
      if (opts.tags && !opts.tags.every((t) => e.hasTag(t))) return false;
      if (loc) {
        const dx = e.location.x - loc.x, dy = e.location.y - loc.y, dz = e.location.z - loc.z;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) > max) return false;
      }
      return true;
    });
  }
  getBlock(loc) {
    const solid = loc.y <= this.groundY;
    return { typeId: solid ? "minecraft:stone" : "minecraft:air", isSolid: solid, isAir: !solid, isLiquid: false, location: loc };
  }
  setBlockType() {}
  setBlockPermutation() {}
  spawnEntity(typeId, loc) {
    const e = makeEntity({ typeId, dimension: this, location: loc });
    return e;
  }
  spawnItem(stack, loc) {
    __mock.drops.push({ typeId: stack.typeId, amount: stack.amount, location: { ...loc }, dimension: this.id });
    return { typeId: stack.typeId, amount: stack.amount };
  }
  spawnParticle(id, loc) {
    __mock.particles.push({ id, location: loc });
  }
  playSound() {}
}

let dimensionSeq = 0;

export function makeEntity(opts = {}) {
  const id = opts.id ?? `e${__mock.nextId++}`;
  const dim = opts.dimension ?? overworld;
  const props = new Map(Object.entries(opts.dynamic ?? {}));
  const tags = new Set(opts.tags ?? []);
  const inv = new Container(opts.containerSize ?? 27);
  if (opts.items) {
    for (let i = 0; i < opts.items.length; i++) {
      if (opts.items[i]) inv.setItem(i, new ItemStack(opts.items[i][0], opts.items[i][1]));
    }
  }
  const data = {
    id,
    typeId: opts.typeId ?? "hs:arabian",
    dimension: dim,
    location: { ...(opts.location ?? { x: 0, y: 64, z: 0 }) },
    nameTag: opts.nameTag ?? "",
    isValid: true,
    tamedComponent: opts.tamedComponent ?? false,
    hp: opts.health ?? { cur: 30, max: 30 },
    createdAt: Date.now(),
  };
  const e = {
    ...data,
    // linked object so `e.isValid` reflects changes
    get isValid() {
      return data.isValid;
    },
    set isValid(v) {
      data.isValid = v;
    },
    getComponent(name) {
      if (name === "minecraft:inventory") return { container: inv };
      if (name === "minecraft:health") return { currentValue: data.hp.cur, effectiveMax: data.hp.max };
      if (name === "minecraft:is_tamed") return data.tamedComponent || props.get("hs:tamed") === true ? {} : undefined;
      if (name === "minecraft:is_baby") return undefined;
      if (name === "minecraft:riding") return undefined;
      if (name === "minecraft:rideable") {
        return {
          getRiders: () => data.riders ?? [],
          addRider: (r) => {
            data.riders = data.riders ?? [];
            data.riders.push(r);
            return true;
          },
        };
      }
      return undefined;
    },
    getDynamicProperty(key) {
      return props.get(key);
    },
    setDynamicProperty(key, value) {
      if (value === undefined) props.delete(key);
      else props.set(key, value);
    },
    hasTag(t) {
      return tags.has(t);
    },
    addTag(t) {
      tags.add(t);
    },
    removeTag(t) {
      tags.delete(t);
    },
    triggerEvent(name) {
      this._events = this._events ?? [];
      this._events.push(name);
      // Entity behavior "hs:on_tame" adds the hs:tamed group with minecraft:is_tamed.
      if (name === "hs:on_tame") data.tamedComponent = true;
    },
    applyImpulse() {},
    setRotation() {},
    playSound(id) {
      __mock.sounds.push({ id, entity: id });
    },
    teleport(loc) {
      this.location = { ...loc };
    },
    getRotation() {
      return { x: 0, y: 0 };
    },
    getVelocity() {
      return { x: 0, y: 0, z: 0 };
    },
    getProperty() {
      return undefined;
    },
    setProperty() {},
    remove() {
      this.isValid = false;
    },
    // test helpers
    _props: props,
    _tags: tags,
    _inv: inv,
    _data: data,
  };
  e.location = data.location;
  e.typeId = data.typeId;
  e.dimension = dim;
  __mock.entities.push(e);
  return e;
}

export function makePlayer(opts = {}) {
  const p = makeEntity({
    ...opts,
    typeId: "minecraft:player",
    tamedComponent: false,
  });
  p.name = opts.name ?? "Игрок";
  p.selectedSlotIndex = 0;
  p.onScreenDisplay = {
    setActionBar(text) {
      __mock.actionBars.push({ player: p.name, text });
    },
  };
  p.playSound = (id) => {
    __mock.sounds.push({ id, player: p.name });
  };
  p.sendMessage = (msg) => {
    __mock.messages.push(String(msg));
  };
  p.addExperience = () => {};
  delete p._props;
  p._props = undefined;
  // Rebuild dynamic property storage through the shared Map, keeping the API.
  const own = new Map();
  p.getDynamicProperty = (k) => own.get(k);
  p.setDynamicProperty = (k, v) => {
    if (v === undefined) own.delete(k);
    else own.set(k, v);
  };
  p._props = own;
  p._player = true;
  __mock.players.push(p);
  return p;
}

const overworld = new MockDimension("minecraft:overworld");
export const __dimensions = { overworld };

function eventProxy() {
  return new Proxy(
    {},
    {
      get(_t, prop) {
        return {
          subscribe() {
            return () => undefined;
          },
          unsubscribe() {},
          emit() {},
          _name: prop,
        };
      },
    },
  );
}

export const world = {
  afterEvents: eventProxy(),
  beforeEvents: eventProxy(),
  getAllPlayers: () => __mock.players.filter((p) => p.isValid),
  getEntity: (id) => __mock.entities.find((e) => e.id === id),
  getPlayers: () => __mock.players.filter((p) => p.isValid),
  getDimension: (id) => {
    if (id === overworld.id || id === "overworld") return overworld;
    return new MockDimension(id ?? `dim${dimensionSeq++}`);
  },
  getDay: () => __mock.day,
  getTimeOfDay: () => __mock.time,
  getMoonPhase: () => __mock.moonPhase,
  sendMessage: (msg) => {
    __mock.messages.push(String(msg));
  },
  getDynamicProperty: (key) => __mock.worldProps.get(key),
  setDynamicProperty: (key, value) => {
    if (value === undefined) __mock.worldProps.delete(key);
    else __mock.worldProps.set(key, value);
  },
  structureManager: {
    place(id, dim, loc) {
      __mock.structures.push({ id, dim: dim?.id, loc: { ...loc } });
    },
  },
};

export const system = {
  run(cb) {
    cb();
    return __mock.nextId++;
  },
  runTimeout(cb, _ticks) {
    const id = __mock.nextId++;
    __mock.timers.push({ id, fn: cb });
    return id;
  },
  runInterval(cb, _ticks) {
    const id = __mock.nextId++;
    __mock.intervals.set(id, cb);
    return id;
  },
  clearRun(id) {
    __mock.intervals.delete(id);
    __mock.timers = __mock.timers.filter((t) => t.id !== id);
  },
  afterEvents: eventProxy(),
  beforeEvents: eventProxy(),
};
