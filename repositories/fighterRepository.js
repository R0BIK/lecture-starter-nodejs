import { BaseRepository } from "./baseRepository.js";

class FighterRepository extends BaseRepository {
  constructor() {
    super("fighters");
  }

  getFighterByName(name) {
    return this.getOne({name})
  }

  getFighterById(id) {
    return this.getOne({id})
  }
}

const fighterRepository = new FighterRepository();

export { fighterRepository };
