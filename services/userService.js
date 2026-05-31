import {userRepository} from "../repositories/userRepository.js";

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
        const newUser = {...user, email: user.email.toLowerCase()};

        const hasEmail = userRepository.getUserByEmail(newUser.email);
        if (hasEmail) {
            throw new Error("User with this email already exists");
        }

        const hasPhone = userRepository.getUserByPhone(newUser.phone);
        if (hasPhone) {
            throw new Error("User with this phone already exists");
        }

        return userRepository.create(newUser);
    }

    updateUser(id, user) {
        this.getUserById(id);

        const updatedUser = {...user};

        if (updatedUser.email) {
            updatedUser.email = updatedUser.email.toLowerCase();
            const hasEmail = userRepository.getUserByEmail(updatedUser.email);
            if (hasEmail && hasEmail.id !== id) {
                throw new Error("User with this email already exists");
            }
        }

        if (updatedUser.phone) {
            const hasPhone = userRepository.getUserByPhone(updatedUser.phone);
            if (hasPhone && hasPhone.id !== id) {
                throw new Error("User with this phone already exists");
            }
        }

        return userRepository.update(id, updatedUser);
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

export {userService};
