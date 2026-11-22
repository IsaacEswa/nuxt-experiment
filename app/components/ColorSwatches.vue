<script setup lang="ts">
const colors = [
  { value: "beige", label: "Beige", hex: "#E5E2DD" },
  { value: "orange", label: "Orange", hex: "#F5693C" },
  { value: "darkred", label: "Dark red", hex: "#722F37" },
  { value: "darkblue", label: "Dark blue", hex: "#031C33" },
  { value: "darkbrown", label: "Dark brown", hex: "#302621" },
];
</script>

<template>
  <section class="color-swatches-wrapper">
    <div class="color-swatches" role="radiogroup" aria-label="Background color">
      <label v-for="({ value, label, hex }, index) in colors" :key="value">
        <input
          type="radio"
          name="color"
          :value="value"
          v-bind="{ checked: index === 0 }"
        />
        <span class="color-swatch" :style="{ '--swatch': hex }"></span>
        <span class="visually-hidden">{{ label }}</span>
      </label>
    </div>
  </section>
</template>

<style>
.color-swatches-wrapper {
  display: flex;
  justify-content: center;

  grid-area: color-swatches-wrapper;

  @media (min-width: 768px) {
    justify-content: start;
    align-items: center;
  }

  .color-swatches {
    display: flex;
    gap: 1rem;
    flex-direction: row;

    @media (min-width: 768px) {
      flex-direction: column;
    }

    label {
      position: relative;
      cursor: pointer;
    }

    input {
      position: absolute;
      opacity: 0;
      inset: 0;
      margin: 0;
      cursor: pointer;
    }

    .color-swatch {
      display: block;
      width: 3rem;
      height: 3rem;
      background-color: var(--swatch);
      border: 1px solid #fff;
      transition: transform 0.2s ease;

      &:hover {
        transform: scale(0.95);
      }

      &:active {
        transform: scale(0.9);
      }
    }
  }
}

input:focus-visible + .color-swatch,
input:focus + .color-swatch {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .color-swatch {
    transition: none;
  }
}
</style>
