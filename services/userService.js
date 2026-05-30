import { userRepository } from "../repositories/userRepository.js";

class UserService {
  getUsers() {
    return userRepository.getAll();
  }

  getUserById(id) {
    const user = userRepository.getUserById(id);

    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    return user;
  }

  createUser(user) {
    const hasEmail = userRepository.getUserByEmail(user.email);
    if (hasEmail) {
      throw new Error("User with this email already exists");
    }

    const hasPhone = userRepository.getUserByPhone(user.phone);
    if (hasPhone) {
      throw new Error("User with this phone already exists");
    }

    return userRepository.create(user);
  }

  updateUser(id, user) {
    this.getUserById(id);

    return userRepository.update(id, user);
  }

  deleteUser(id) {
    this.getUserById(id);

    return userRepository.delete(id);
  }

  search(search) {
    const item = userRepository.getOne(search);
    if (!item) {
      return null;
    }
    return item;
  }
}

const userService = new UserService();

export { userService };
