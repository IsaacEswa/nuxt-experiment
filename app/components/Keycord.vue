<script setup>
const { data: person } = await useFetch("/api/persons", {
  pick: ["name", "team_s13", "fav_song", "mugshot_year2"],
});
</script>

<template>
  <section class="keycord-wrapper">
    <img
      class="keycord-image"
      src="/images/transparant-keycord.png"
      alt="Keycord"
    />

    <div class="card">
      <h1>Squad member</h1>
      <NuxtPicture
        v-if="person.mugshot_year2"
        provider="directus"
        :src="person.mugshot_year2"
        :alt="`Afbeelding van ${person.name}`"
        :img-attrs="{ class: 'mugshot' }"
        format="avif,webp"
        width="112"
        height="128"
        sizes="112px"
        fit="cover"
        quality="80"
      />
      <NuxtImg
        v-else
        class="mugshot placeholder"
        src="/images/mugshot-placeholder.jpeg.webp"
        width="112"
        height="128"
        :alt="`Er is geen afbeelding van ${person.name} beschikbaar`"
      />

      <div class="personal-information">
        <ul>
          <li>
            <div class="personal-information-field">
              <h2>Name</h2>
              <p>{{ person.name }}</p>
            </div>
          </li>

          <li>
            <div class="personal-information-field">
              <h2>Team</h2>
              <p>{{ person.team_s13 }}</p>
            </div>
          </li>

          <li>
            <div class="personal-information-field">
              <h2>Song</h2>
              <p>{{ person.fav_song }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style>
.keycord-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  top: -120px;

  position: relative;
  margin-bottom: -7rem;
  grid-area: keycord-wrapper;

  .keycord-image {
    max-width: 300px;
  }

  .card {
    height: 21rem;
    width: 16rem;
    background-color: #fbfaf6;
    z-index: 10;
    position: absolute;
    bottom: 3%;
    padding: 0.5rem;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;

    h1 {
      font-size: 1.75rem;
      text-align: center;
    }

    .mugshot {
      width: 7rem;
      height: 8rem;
      aspect-ratio: 1/2;
      object-fit: cover;
      object-position: 53%;
      filter: grayscale(1);
      transition: 0.2s ease;

      &:hover {
        filter: grayscale(0);
      }
    }

    .personal-information {
      ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .personal-information-field {
        display: flex;
        flex-direction: row;
        align-items: end;
        gap: 0.5rem;

        h2 {
          font-size: 1rem;
        }

        p {
          width: 100%;
          font-family: "Just Me Again Down Here", serif;
          font-size: 1.75rem;
          line-height: 1;

          &::after {
            content: "";
            display: block;
            border-bottom: 1px dashed black;
            width: 100%;
          }
        }
      }
    }
  }
}
</style>
