export default class EventEmitter {
  constructor() {
    this.events = Object.create(null);
  }

  on(type, listener) {
    (this.events[type] ||= []).push(listener);
    return this;
  }

  once(type, listener) {
    let fired = false;
    const onceListener = (...args) => {
      if (fired) return;
      fired = true;
      this.removeListener(type, onceListener);
      listener.apply(this, args);
    };
    onceListener.listener = listener;
    return this.on(type, onceListener);
  }

  emit(type, ...args) {
    const listeners = this.events[type];
    if (!listeners) {
      return false;
    }
    for (const listener of [...listeners]) {
      listener.apply(this, args);
    }
    return true;
  }

  removeListener(type, listener) {
    const listeners = this.events[type];
    if (!listeners) {
      return this;
    }
    const index = listeners.findLastIndex((item) => item === listener || item.listener === listener);
    if (index !== -1) listeners.splice(index, 1);
    if (!listeners.length) delete this.events[type];
    return this;
  }

  off(type, listener) {
    return this.removeListener(type, listener);
  }

  removeAllListeners(type) {
    if (type !== undefined) {
      delete this.events[type];
    } else {
      this.events = Object.create(null);
    }
    return this;
  }
}
