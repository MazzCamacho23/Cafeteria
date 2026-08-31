import { AppDataSource } from "../config/database";
import { User } from "../entities/User";

const userRepo = AppDataSource.getRepository(User);

export const UserRepository = {
  async findAll(): Promise<User[]> {
    return userRepo.find();
  },

  async findById(id: string): Promise<User | null> {
    return userRepo.findOneBy({ id });
  },

  async findByEmail(email: string): Promise<User | null> {
    return userRepo.findOneBy({ email });
  },

  async create(data: Partial<User>): Promise<User> {
    const user = userRepo.create(data);
    return userRepo.save(user);
  },

  async update(id: string, data: Partial<User>): Promise<User | null> {
    await userRepo.update(id, data);
    return this.findById(id);
  },

  async delete(id: string): Promise<void> {
    await userRepo.delete(id);
  },
};