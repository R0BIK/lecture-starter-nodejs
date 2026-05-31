import {fighterRepository} from "../repositories/fighterRepository.js";

class FighterService {
    #defaultHealth = 85;

    getFighters() {
        return fighterRepository.getAll();
    }

    getFighterById(id) {
        const fighter = fighterRepository.getFighterById(id);

        if (!fighter) {
            throw new Error(`Fighter with id ${id} not found`);
        }

        return fighter;
    }

    createFighter(fighter) {
        const hasName = fighterRepository.getFighterByName(fighter.name);
        if (hasName) {
            throw new Error("Fighter with this name already exists");
        }

        const fighterData = {
            ...fighter,
            health: fighter.health !== undefined ? fighter.health : this.#defaultHealth
        };

        return fighterRepository.create(fighterData);
    }

    updateFighter(id, fighter) {
        this.getFighterById(id);

        if (fighter.name) {
            const hasName = fighterRepository.getFighterByName(fighter.name);
            if (hasName && hasName.id !== id) {
                throw new Error("Fighter with this name already exists");
            }
        }

        return fighterRepository.update(id, fighter);
    }

    deleteFighter(id) {
        this.getFighterById(id);

        return fighterRepository.delete(id);
    }

}

const fighterService = new FighterService();

export {fighterService};
