<script setup>
import { onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import { home, resources } from './resources.js'
import { initReader } from './reader.js'

const sections = [
  ['overview', 'Overview'],
  ['methods', 'Methods'],
  ['key-findings', 'Key findings'],
  ['policy-implications', 'Policy implications']
]

// VitePress runs the client script in index.md only in the static build.
if (import.meta.env.DEV) {
  let cleanup
  onMounted(() => { cleanup = initReader() })
  onUnmounted(() => cleanup?.())
}
</script>

<template>
  <a class="skip" href="#content">Skip to report</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" :href="home" target="_blank" rel="noopener noreferrer" aria-label="Global EV Data Initiative">
        <img :src="withBase('/images/global-ev-data.png')" width="300" height="175" alt="Global EV Data" />
      </a>
      <a class="site-title" href="#overview">Annual Report 2026</a>
      <nav id="chapters" aria-label="Report sections">
        <a v-for="[id, label] in sections" :key="id" :href="'#' + id">{{ label }}</a>
      </nav>
      <div class="actions">
        <button type="button" id="theme" aria-label="Dark mode" aria-pressed="false">
          <svg class="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />
          </svg>
          <svg class="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
          </svg>
        </button>
        <button type="button" id="menu" aria-label="Report sections" aria-controls="chapters" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18" /></svg>
        </button>
      </div>
    </div>
  </header>

  <main id="overview">
    <div class="hero">
      <img class="landscape" :src="withBase('/images/landscape.webp')" alt="" width="2172" height="724" fetchpriority="high" />
      <div class="hero-content">
        <h1>
          Global Public Electric Vehicle
          <span>Charging Infrastructure</span>
          <span class="year">Annual Report (2026)</span>
        </h1>
        <p class="initiative">
          This work is part of the <a :href="home" target="_blank" rel="noopener noreferrer">Global EV Data Initiative</a>.
        </p>
        <nav class="resources" aria-label="Reports and code">
          <template v-for="(item, index) in resources" :key="item.name">
            <span v-if="index" aria-hidden="true">{{ item.name === 'Code' ? '•' : '·' }}</span>
            <a :href="item.href" target="_blank" rel="noopener noreferrer">{{ item.name }}</a>
          </template>
        </nav>
      </div>
    </div>
    <article id="content">
      <Content />
    </article>
  </main>

  <footer>
    <a :href="home" target="_blank" rel="noopener noreferrer">Global EV Data Initiative</a>
    <a class="back" href="#overview">
      Back to top
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 11 7-7 7 7m-7-7v16" /></svg>
    </a>
  </footer>

  <dialog id="viewer" aria-labelledby="viewer-label">
    <div class="toolbar">
      <span id="viewer-label"></span>
      <button type="button" id="smaller" aria-label="Zoom out" title="Zoom out">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
      </button>
      <button type="button" id="fit" aria-label="Fit figure to window" title="Fit to window">100%</button>
      <button type="button" id="larger" aria-label="Zoom in" title="Zoom in">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
      </button>
      <a id="original" target="_blank" rel="noopener" aria-label="Open original image" title="Open original image">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5H4v15h15v-6M13 4h7v7M20 4 9 15" /></svg>
      </a>
      <button type="button" id="close" autofocus aria-label="Close figure" title="Close (Esc)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5" /></svg>
      </button>
    </div>
    <div id="canvas" tabindex="0" role="region" aria-label="Enlarged figure">
      <img alt="" id="detail" draggable="false" />
    </div>
  </dialog>
</template>
