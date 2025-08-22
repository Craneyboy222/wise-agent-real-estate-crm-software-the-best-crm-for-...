import { User, Contact, Lead, Task } from './models';

export interface UserRepository {
  findAll(): Promise<User[]>;
  findById(userID: number): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
}

export interface ContactRepository {
  findAll(): Promise<Contact[]>;
  findById(contactID: number): Promise<Contact | null>;
  create(contact: Partial<Contact>): Promise<Contact>;
}

export interface LeadRepository {
  findAll(): Promise<Lead[]>;
  findById(leadID: number): Promise<Lead | null>;
  create(lead: Partial<Lead>): Promise<Lead>;
}

export interface TaskRepository {
  findAll(): Promise<Task[]>;
  findById(taskID: number): Promise<Task | null>;
  create(task: Partial<Task>): Promise<Task>;
}