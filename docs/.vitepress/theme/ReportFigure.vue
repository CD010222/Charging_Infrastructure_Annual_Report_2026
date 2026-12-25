<script setup>
import { withBase } from 'vitepress'

defineProps({
  number: String,
  file: String,
  alt: String,
  width: String,
  height: String
})
</script>

<template>
  <figure :id="'figure-' + number" :class="{ portrait: Number(height) / Number(width) > 0.9 }">
    <a class="preview" :href="withBase('/images/' + file + '.png')" :aria-label="'Enlarge figure ' + number + '. ' + alt" aria-haspopup="dialog">
      <img :src="withBase('/images/' + file + '.webp')" :alt="alt" :width="width" :height="height" loading="lazy" decoding="async" />
      <span class="expand">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 3H3v5M16 3h5v5M8 21H3v-5m13 5h5v-5" />
        </svg>
      </span>
    </a>
    <figcaption><strong>Fig. {{ number }}</strong><span aria-hidden="true"> | </span><slot /></figcaption>
  </figure>
</template>
