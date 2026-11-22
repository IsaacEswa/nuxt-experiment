export default defineEventHandler(async () => {
  const personResponse = await fetch('https://fdnd.directus.app/items/person/242')

  console.log(personResponse)

  const personResponseJSON = await personResponse.json()

  return personResponseJSON.data
})
