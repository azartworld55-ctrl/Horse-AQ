// Fake @minecraft/server-ui for headless UI tests. Every form call is
// recorded; tests answer the pending form by selection index.

export const __ui = {
  forms: [], // every shown form record {kind, title, body, buttons, elements}
  pending: [], // {resolve, form}
  reset() {
    this.forms.length = 0;
    this.pending.length = 0;
  },
  hasPending() {
    return this.pending.length > 0;
  },
  last() {
    return this.pending[this.pending.length - 1];
  },
  answer(selection) {
    const p = this.pending.shift();
    if (!p) throw new Error("no pending form");
    if (selection === undefined) p.resolve({ canceled: true });
    else p.resolve({ canceled: false, selection });
    return tick();
  },
  cancel() {
    return this.answer(undefined);
  },
  // Answer the oldest pending form (forms can stack: parent re-opens itself).
  answerOldest(selection) {
    const p = this.pending.shift();
    if (!p) throw new Error("no pending form");
    if (selection === undefined) p.resolve({ canceled: true });
    else p.resolve({ canceled: false, selection });
    return tick();
  },
};

function tick() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

class FormBase {
  constructor(kind) {
    this.__kind = kind;
    this.__title = "";
    this.__body = "";
    this.__buttons = [];
    this.__elements = [];
  }
  title(t) {
    this.__title = t;
    return this;
  }
  body(b) {
    this.__body = b;
    return this;
  }
  show(_player) {
    const rec = {
      kind: this.__kind,
      title: this.__title,
      body: this.__body,
      buttons: this.__buttons,
      elements: this.__elements,
      modal: this.__modal ?? undefined,
    };
    __ui.forms.push(rec);
    const self = this;
    self.__shown = rec;
    return new Promise((resolve) => {
      __ui.pending.push({ resolve, form: rec, raw: self });
    });
  }
}

export class ActionFormData extends FormBase {
  constructor() {
    super("action");
  }
  button(text, icon) {
    this.__buttons.push({ text, icon });
    this.__elements.push({ kind: "button", text, icon });
    return this;
  }
  label(text) {
    this.__elements.push({ kind: "label", text });
    return this;
  }
  header(text) {
    this.__elements.push({ kind: "header", text });
    return this;
  }
  divider() {
    this.__elements.push({ kind: "divider" });
    return this;
  }
}

export class ModalFormData extends FormBase {
  constructor() {
    super("modal");
    this.__modal = { title: "", fields: [], submit: "" };
  }
  title(t) {
    this.__title = t;
    this.__modal.title = t;
    return this;
  }
  textField(label, placeholder, opts) {
    this.__modal.fields.push({ kind: "text", label, placeholder, opts });
    return this;
  }
  dropdown(label, items, opts) {
    this.__modal.fields.push({ kind: "dropdown", label, items, opts });
    return this;
  }
  toggle(label, opts) {
    this.__modal.fields.push({ kind: "toggle", label, opts });
    return this;
  }
  slider(label, min, max, step, opts) {
    this.__modal.fields.push({ kind: "slider", label, min, max, step, opts });
    return this;
  }
  submitButton(text) {
    this.__modal.submit = text;
    return this;
  }
}

export const __h = { tick };
