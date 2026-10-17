import { getCurrentInstance, onBeforeUnmount, onMounted } from "vue";

const handlers = new Map();
let listenerRegistered = false;

function messageListener(event) {
  const data = event.data ?? {};
  const callbacks = handlers.get(data.Action);
  callbacks?.forEach((callback) => callback(data.Payload));
}

export function useNuiEvent(action, callback) {
  const register = () => {
    if (!listenerRegistered) {
      window.addEventListener("message", messageListener);
      listenerRegistered = true;
    }
    if (!handlers.has(action)) handlers.set(action, new Set());
    handlers.get(action).add(callback);
  };

  const unregister = () => {
    const callbacks = handlers.get(action);
    callbacks?.delete(callback);
    if (callbacks?.size === 0) handlers.delete(action);
    if (listenerRegistered && handlers.size === 0) {
      window.removeEventListener("message", messageListener);
      listenerRegistered = false;
    }
  };

  if (getCurrentInstance()) {
    onMounted(register);
    onBeforeUnmount(unregister);
  } else {
    register();
  }

  return unregister;
}
