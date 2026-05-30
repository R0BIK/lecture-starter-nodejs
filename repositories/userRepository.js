import { BaseRepository } from "./baseRepository.js";

class UserRepository extends BaseRepository {
  constructor() {
    super("users");
  }

  getUserById(id) {
    return this.getOne({id})
  }

  getUserByEmail(email) {
    return this.getOne({email})
  }

  getUserByPhone(phone) {
    return this.getOne({phone})
  }
}

const userRepository = new UserRepository();

export { userRepository };
