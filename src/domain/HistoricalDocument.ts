import type { Identifiable } from "./Identifiable";

/** An archive document at City Hall. Reading it gives the text and Ndieme's interpretation. */
export class HistoricalDocument implements Identifiable {
  private id: string;
  private title: string;
  private content: string;
  private ndiemeNote: string;

  constructor(id: string, title: string, content: string, ndiemeNote: string) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.ndiemeNote = ndiemeNote;
  }

  getId(): string {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }

  read(): string[] {
    return [`--- ${this.title} ---`, this.content, this.ndiemeNote];
  }
}
