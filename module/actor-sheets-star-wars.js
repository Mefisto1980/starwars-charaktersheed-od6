export function createStarWarsActorSheets(OD6SActorSheet) {
  class ActorSheetStarWars extends OD6SActorSheet {
    static DEFAULT_OPTIONS = {
      template: 'modules/od6s-star-wars/templates/actor-sheet-tan.html'
    }

    static PARTS = {
      ...OD6SActorSheet.PARTS,
      content: {
        ...OD6SActorSheet.PARTS.content,
        template: 'modules/od6s-star-wars/templates/actor-sheet-tan.html'
      }
    }

    get template() {
      return 'modules/od6s-star-wars/templates/actor-sheet-tan.html'
    }
  }

  class ActorSheetStarW1e extends OD6SActorSheet {
    static DEFAULT_OPTIONS = {
      template: 'modules/od6s-star-wars/templates/actor-sheet-white.html'
    }

    static PARTS = {
      ...OD6SActorSheet.PARTS,
      content: {
        ...OD6SActorSheet.PARTS.content,
        template: 'modules/od6s-star-wars/templates/actor-sheet-white.html'
      }
    }

    get template() {
      return 'modules/od6s-star-wars/templates/actor-sheet-white.html'
    }
  }

  return {
    ActorSheetStarWars,
    ActorSheetStarW1e
  }
}
