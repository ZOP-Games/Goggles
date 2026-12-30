<script setup>
import {ref} from "vue";
const isFileOpen = ref(false);
const data = ref(null);
const model = ref("");
const cpu = ref("");
const gpu = ref("");
const vram = ref("");
const ram = ref("");
const os = ref("");
const frameRates = ref([])
const avgFps = ref(0)
const maxFps = ref(0)
const minFps = ref(0)
const under60pc = ref(0)

const controlScheme = ref("")
const sprintTime = ref(0)
//const digCount = ref(0)
const fishCount = ref(0)
const craftCount = ref(0)
const sleepCount = ref(0)
const hintCount = ref(0)
const pickupCount = ref(0)
const carryCount = ref(0)
const eatCount = ref(0)
const persistentPickupCount = ref(0)
const speedBoosterUseCount = ref(0)
const tempBoostUseCount = ref(0)
const gadgetPlaceCount = ref(0)
const teleportCount = ref(0)
const trapCount = ref(0)
const vistaCount = ref(0)
const vortexCount = ref(0)
const lastStartedChapter = ref("")
const nextStoryEvent = ref(0)
const preferredPace = ref("")

function getValue(fieldName) {
  if(!data.value.collectedData.some(l => l.includes(fieldName))) return "N/A"
  return data.value.collectedData.find(l => l.includes(fieldName)).split(": ")[1].slice(0,-1);
}

const openFile = (ev) => {
  const filePath = ev.target.files[0];
  const content= new FileReader();
  content.onloadend = () => {
    isFileOpen.value = true;
    const text = content.result;
    data.value = JSON.parse(text);
    model.value = data.value.computerModel
    cpu.value = data.value.processorType
    gpu.value = data.value.graphics
    vram.value = data.value.graphicsMemory
    ram.value = data.value.memory
    os.value = data.value.operatingSystem

    frameRates.value = data.value.frameTimes.map(t => 1/t)
    minFps.value = frameRates.value[0]
    frameRates.value.forEach(r => {
      avgFps.value += r
      if(r > maxFps.value) maxFps.value = r
      if(r < minFps.value) minFps.value = r
      if(r < 60) under60pc.value++
    })
    under60pc.value /= frameRates.value.length
    avgFps.value /= frameRates.value.length
    avgFps.value = Math.round(avgFps.value)
    maxFps.value = Math.round(maxFps.value)
    minFps.value = Math.round(minFps.value)
    under60pc.value = Math.round(under60pc.value*100)

    controlScheme.value = getValue("controlScheme");
    sprintTime.value = getValue("sprintTime");
    fishCount.value = getValue("fishCount");
    craftCount.value = getValue("craftCount");
    sleepCount.value = getValue("sleepCount");
    hintCount.value = getValue("hintCount");
    pickupCount.value = getValue("pickupCount");
    carryCount.value = getValue("carryCount");
    eatCount.value = getValue("eatCount");
    persistentPickupCount.value = getValue("persistentPickupCount");
    speedBoosterUseCount.value = getValue("speedBoosterUseCount");
    tempBoostUseCount.value = getValue("tempBoostUseCount");
    gadgetPlaceCount.value = getValue("gadgetPlaceCount");
    teleportCount.value = getValue("teleportCount");
    trapCount.value = getValue("trapCount");
    vistaCount.value = getValue("vistaCount");
    vortexCount.value = getValue("vortexCount");
    lastStartedChapter.value = getValue("LastStartedChapter");
    nextStoryEvent.value = getValue("nextStoryEvent");
    preferredPace.value = getValue("preferredPace");
  }
  content.readAsText(filePath);
}
</script>

<template>
  <a href="/">
    <div class="bg-gray-100 w-fit ml-10 mt-10 p-1 border border-gray-200 rounded-lg flex items-center justify-center
                hover:bg-gray-300 focus:bg-gray-300 hover:shadow-xl hover:transition-all
                 focus:border-gray-300 active:bg-gray-500 active:text-white">
      <div>Go back home</div>
    </div>
  </a>
  <div class="max-h-1/3 flex align-center justify-center bg-white shadow-2xl p-2 z-9999 absolute top-30 bottom-30
  left-50 right-50" v-if="!isFileOpen">
      <div class="flex flex-col justify-between">
        <h2 class="text-4xl">Select a statistics file:</h2>
        <input type="file" accept="application/json" class="bg-gray-100 rounded-lg border border-gray-200
        m-2 p-2 hover:bg-gray-300 hover:shadow-xl focus:bg-gray-300 hover:transition-all
                 focus:border-gray-300 active:bg-gray-500 active:text-white" @change="openFile">
      </div>
  </div>
  <div class="min-h-10/12 min-w-10 bg-gray-100 grid grid-cols-3 grid-row-3 gap-2 p-2 m-3">
    <div class="col-span-full">
      <h1 class="text-5xl font-bold text-center">Gameplay session</h1>
    </div>
    <div class="row-start-2 col-span-2 bg-white rounded-lg flex flex-col justify-between p-2">
      <h3 class="text-3xl mb-5">System information:</h3>
      <ul>
        <li>Model: {{model}}</li>
        <li>CPU: {{cpu}}</li>
        <li>GPU: {{ gpu }}</li>
        <li>VRAM: {{ vram }} MB</li>
        <li>System memory: {{ ram }} MB</li>
        <li>OS: {{ os }}</li>
      </ul>
    </div>
    <div class="bg-white rounded-lg flex flex-col justify-between p-2">
      <h3 class="text-3xl mb-5">FPS:</h3>
      <div class="flex flex-row">
        <div class="border-1 border-gray-100 rounded-lg flex flex-col  justify-between p-2 m-2">
          <h6>Avg. FPS:</h6>
          <div class="text-7xl font-bold">{{ avgFps }}</div>
        </div>
        <div class="border-1 border-gray-100 rounded-lg flex flex-col  justify-between p-2 m-2">
          <h6>Maximum FPS:</h6>
          <div class="text-7xl font-bold">{{maxFps}}</div>
        </div>
        <div class="border-1 border-gray-100 rounded-lg flex flex-col justify-between p-2 m-2">
          <h6>Minimum FPS:</h6>
          <div class="text-7xl font-bold">{{ minFps }}</div>
        </div>
        <div class="border-1 border-gray-100 rounded-lg flex flex-col justify-between p-2 m-2">
          <h6>% of frames under 60 FPS:</h6>
          <div class="text-4xl font-bold">{{ under60pc }} %</div>
        </div>
      </div>
    </div>
    <div class="row-start-3 col-span-full">
      <div class="bg-white rounded-lg flex flex-col justify-between p-2">
        <h6 class="text-3xl mb-5">Gameplay statistics:</h6>
        <ul>
          <li>Control scheme: {{ controlScheme }}</li>
          <li></li>
        </ul>
        <h6 class="font-bold my-2">Ability usage:</h6>
        <ul>
          <li>Time sprinted: {{ sprintTime }}</li>
<!--          <li>Dig: {{ digCount }}</li>-->
          <li>Fish: {{ fishCount }}</li>
          <li>Craft: {{ craftCount }}</li>
          <li>Sleep: {{ sleepCount }}</li>
          <li>Hint: {{ hintCount }}</li>
        </ul>
        <h6 class="font-bold my-2">Item interactions:</h6>
        <ul>
          <li>Total interactions: {{ pickupCount }}</li>
          <li>Items picked up: {{ carryCount }}</li>
          <li>Fire crystals picked up: {{ persistentPickupCount }}</li>
          <li>Food eaten: {{ eatCount }}</li>
          <li>Speed Boosters used: {{ speedBoosterUseCount }}</li>
          <li>Temperature Boosters used: {{ tempBoostUseCount }}</li>
          <li>Gadgets placed: {{gadgetPlaceCount}}</li>
        </ul>
        <h6 class="font-bold my-2">World Interactions:</h6>
        <ul>
          <li>Foxhole uses: {{teleportCount}}</li>
          <li>Times trapped: {{trapCount}}</li>
          <li>Vistas visited: {{ vistaCount }}</li>
          <li>Times trapped in a vortex: {{ vortexCount }}</li>
        </ul>
        <h6 class="font-bold my-2">Story progession:</h6>
        <ul>
          <li>Last started chapter: {{ lastStartedChapter }}</li>
          <li>Next story event #: {{ nextStoryEvent }}</li>
        </ul>
        <h6 class="font-bold my-2">Time statistics:</h6>
        <ul>
          <li>In-game days played: {{ parseInt(sleepCount)+1 }}</li>
          <li>Preferred pace: {{ preferredPace }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>