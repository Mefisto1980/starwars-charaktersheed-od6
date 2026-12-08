import { createStarWarsActorSheets } from './actor-sheets-star-wars.js'

/* -------------------------------------------- */
/*  Foundry VTT Initialization                  */
/* -------------------------------------------- */
Hooks.once('setup', function () {
  if (game.system?.id !== 'od6s') {
    ui.notifications?.error('The Star Wars Sheets for OD6S module requires the od6s system.')
    return
  }

  const registeredSheets = foundry.documents.collections.Actors.registeredSheets
  const OD6SActorSheet = registeredSheets
    .find(sheetClass => sheetClass.name === 'OD6SActorSheet')
  if (!OD6SActorSheet) {
    const sheetNames = registeredSheets.map(sheetClass => sheetClass.name).join(', ')
    const message = `Could not find the OD6S V2 actor sheet class. Registered actor sheets: ${sheetNames || 'none'}`
    console.error(`Star Wars | ${message}`)
    ui.notifications?.error(message)
    return
  }

  const StarWarsSheets = createStarWarsActorSheets(OD6SActorSheet)
  foundry.documents.collections.Actors.registerSheet('od6s', StarWarsSheets.ActorSheetStarWars, {
    label: 'od6s-star-wars.ActorSheetStarWars',
    makeDefault: false
  })
  foundry.documents.collections.Actors.registerSheet('od6s', StarWarsSheets.ActorSheetStarW1e, {
    label: 'od6s-star-wars.ActorSheetStarW1e',
    makeDefault: false
  })
  console.log('Star Wars | Registered both OD6S V2 actor sheets')
})

Hooks.on('renderActorSheet', (app, html) => {
  if (!app?.constructor?.name?.startsWith('ActorSheetStarW')) return

  const root = html instanceof HTMLElement ? html : html?.[0]
  if (!root) return

  const select = root.querySelector('#actor\\.system\\.wounds\\.value')
  if (!select) return

  const sheetPrefix = app.constructor.name === 'ActorSheetStarW1e'
    ? 'ActorSheetStarW1e'
    : 'ActorSheetStarWars'
  const label = root.querySelector(
    `div[id^="${sheetPrefix}"] .sheet-header label`
  )
  if (!label) return

  const updateWoundsLabel = () => {
    const value = Number.parseInt(select.value, 10)
    label.hidden = value >= 1 && value <= 6
  }

  updateWoundsLabel()
  select.addEventListener('change', updateWoundsLabel)
})

//fontloader: Pull Google Fonts when Foundry loads instead of each time character sheet opens.
var preconnectLink1 = document.createElement('link');
preconnectLink1.rel = 'preconnect';
preconnectLink1.href = 'https://fonts.googleapis.com';
document.head.appendChild(preconnectLink1);

var preconnectLink2 = document.createElement('link');
preconnectLink2.rel = 'preconnect';
preconnectLink2.href = 'https://fonts.gstatic.com';
preconnectLink2.crossOrigin = true; // Add crossorigin attribute for cross-origin request
document.head.appendChild(preconnectLink2);

var fontStylesheet = document.createElement('link');
fontStylesheet.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700&family=Domine:wght@400;700&display=swap';
fontStylesheet.rel = 'stylesheet';
document.head.appendChild(fontStylesheet);
