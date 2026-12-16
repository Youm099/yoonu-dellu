import type { Identifiable } from "../domain/Identifiable";

/** Stores and finds objects by id. The service does not know how they are kept. */
export interface Repository<T extends Identifiable> {
  add(item: T): void;
  findById(id: string): T | undefined;
  findAll(): T[];
}
