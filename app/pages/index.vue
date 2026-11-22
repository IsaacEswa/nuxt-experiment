<template>
  <main>
    <Keycord />
    <ColorSwatches />
    <SocialLinks />
  </main>
</template>

<style>
main {
  --bg-color: #e5e2dd;
  background-color: var(--bg-color);

  transition: background-color 0.2s ease;
  height: 100vh;
  position: relative;
  padding: 1rem;

  display: grid;
  grid-template-rows: 1fr 1fr 1fr;
  gap: 1.5rem;

  grid-template-areas:
    "keycord-wrapper"
    "color-swatches-wrapper"
    "social-links";

  @media (min-width: 768px) {
    padding: 3rem;

    grid-template-columns: 1fr 1fr 1fr;
    grid-template-areas: "color-swatches-wrapper keycord-wrapper social-links";
  }

  &:has(input[value="orange"]:checked) {
    --bg-color: #f5693c;
  }
  &:has(input[value="darkred"]:checked) {
    --bg-color: #722f37;
  }
  &:has(input[value="darkblue"]:checked) {
    --bg-color: #031c33;
  }
  &:has(input[value="darkbrown"]:checked) {
    --bg-color: #302621;
  }
}
</style>
