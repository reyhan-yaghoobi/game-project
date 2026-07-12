<script setup>
import {ref, onMounted} from "vue";
import GameEngine from "@/classes/GameEngine.js";

const gameCanvas = ref(null);
const lives = ref(3);
const fuel = ref(10);
let gameEngine = null;

onMounted(() => {
  const canvas = gameCanvas.value;
  canvas.width = 600;
  canvas.height = 500;

  gameEngine = new GameEngine(canvas);

  setInterval(() => {
    lives.value = gameEngine.lives;
    fuel.value = gameEngine.getFuelValue()
  }, 100);
});

const handlePlay = () => {
  gameEngine.start();
};
</script>

<template>
  <div class="game-container">

    <div class="game-info">
      جان: {{ lives }}
    </div>
    <canvas ref="gameCanvas"></canvas>
    <button @click="handlePlay" class="play-btn">play</button>
    <div class="fuel-bar-container">
      <span>سوخت: </span>
      <div class="fuel-bar-bg">
        <div class="fuel-bar-fill" :style="{ width: (fuel * 20) + 'px' }"></div>
      </div>
    </div>
  </div>
</template>

