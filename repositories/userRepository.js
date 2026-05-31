import { BaseRepository } from "./baseRepository.js";

class UserRepository extends BaseRepository {
  constructor() {
    super("users");
  }

  getUserById(id) {
    return this.getOne({id})
  }

  getUserByEmail(email) {
    if (!email) return null;

    return this.getOne((user) => {
      return user.email && user.email.toLowerCase() === email.toLowerCase();
    })
  }

  getUserByPhone(phone) {
    return this.getOne({phone})
  }
}

const userRepository = new UserRepository();

export { userRepository };
