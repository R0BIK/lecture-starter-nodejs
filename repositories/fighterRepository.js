import { BaseRepository } from "./baseRepository.js";

class FighterRepository extends BaseRepository {
  constructor() {
    super("fighters");
  }

  getFighterByName(name) {
    if (!name) return null;

    return this.getOne((fighter) => {
      return fighter.name && fighter.name.toLowerCase() === name.toLowerCase();
    });
  }

  getFighterById(id) {
    return this.getOne({id})
  }
}

const fighterRepository = new FighterRepository();

export { fighterRepository };
