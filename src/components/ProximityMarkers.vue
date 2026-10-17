<script setup>
defineProps({
  items: { default: () => [] },
});
</script>

<template>
  <div id="container">
    <div
      v-for="item in items"
      :key="item.id"
      class="marker"
      :style="{ transform: `translate(calc(${100 * item.x}vw - 50%), calc(${100 * item.y}vh - 50%))` }"
    >
      <div v-if="item.state === 'close'" class="marker-actions">
        <div class="marker-action">
          <div class="marker-key"><span class="marker-key-letter">E</span></div>
          <div class="marker-label-wrap">
            <span class="marker-divider"></span>
            <span class="marker-label">{{ item.label ?? "" }}</span>
          </div>
        </div>
        <div v-if="item.label2" class="marker-action">
          <div class="marker-key"><span class="marker-key-letter">H</span></div>
          <div class="marker-label-wrap">
            <span class="marker-divider"></span>
            <span class="marker-label">{{ item.label2 ?? "" }}</span>
          </div>
        </div>
        <div v-if="item.label3" class="marker-action">
          <div class="marker-key"><span class="marker-key-letter">Z</span></div>
          <div class="marker-label-wrap">
            <span class="marker-divider"></span>
            <span class="marker-label">{{ item.label3 ?? "" }}</span>
          </div>
        </div>
      </div>
      <svg v-else class="marker-icon" viewBox="0 0 100 100">
        <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="currentColor" stroke-width="10" />
        <polygon points="50,28 72,50 50,72 28,50" fill="currentColor" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
#container { position: fixed; top: 0; right: 0; bottom: 0; left: 0; width: 100vw; height: 100vh; }
.marker { position: absolute; top: 0; left: 0; margin: 0; padding: 0; pointer-events: none; }
.marker-icon { width: 17.94px; height: 17.94px; color: #fffffff2; filter: drop-shadow(0 0 1.5px rgba(0,0,0,.6)); }
.marker-actions { display: flex; flex-direction: column; gap: 8px; }
.marker-action { position: relative; }
.marker-key { width: 25px; height: 25px; margin-top: -1px; border-radius: 5px; background: #fff; color: #1a1a1a; font-family: Rajdhani, sans-serif; font-weight: 700; font-size: 17px; line-height: 25px; text-align: center; box-shadow: 0 1px 3px #00000040; }
.marker-key-letter { position: relative; top: 1px; }
.marker-label-wrap { position: absolute; top: 50%; left: 100%; margin-left: 14px; transform: translateY(-50%); white-space: nowrap; display: flex; align-items: center; gap: 14px; }
.marker-divider { width: 1px; height: 18px; background: #ffffff80; }
.marker-label { color: #fff; font-family: Rajdhani, sans-serif; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: .12em; }
</style>
