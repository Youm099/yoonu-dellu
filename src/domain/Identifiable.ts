/**
 * Anything that can be stored in and found by a repository.
 * The repository only needs an id; it does not care what kind of object it holds.
 */
export interface Identifiable {
  getId(): string;
}
