<template>
  <section class="social-links">
    <a href="https://github.com/IsaacEswa" target="_blank" rel="noopener">
      GitHub
    </a>
  </section>
</template>

<style>
.social-links {
  display: flex;
  justify-content: center;

  grid-area: social-links;

  @media (min-width: 768px) {
    align-items: center;
    justify-content: end;
  }

  a {
    text-decoration: none;
    color: #fbfaf6;
    text-transform: none;
    mix-blend-mode: exclusion;
    font-size: 1.25rem;
    transition: 0.2s ease;

    &:hover {
      transform: scale(0.95);
    }

    &:active {
      transform: scale(0.9);
    }
  }
}
</style>
