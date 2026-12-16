import type { HistoricalDocument } from "./HistoricalDocument";
import type { Identifiable } from "./Identifiable";
import type { Item } from "./Item";

export type LocationId = "market" | "city_hall" | "xamb";

export class Location implements Identifiable {
  private id: LocationId;
  private name: string;
  private description: string;
  private items: Item[];
  private documents: HistoricalDocument[];
  private examinedDocumentIds: Set<string>;

  constructor(
    id: LocationId,
    name: string,
    description: string,
    items: Item[],
    documents: HistoricalDocument[],
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.items = [...items];
    this.documents = [...documents];
    this.examinedDocumentIds = new Set<string>();
  }

  getId(): LocationId {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  describe(): string {
    return `${this.name}: ${this.description}`;
  }

  getAvailableItems(): readonly Item[] {
    return this.items;
  }

  /**
   * Rule: an item can be taken only once. Taking it removes it from the location,
   * so a second attempt returns undefined.
   */
  takeItem(itemName: string): Item | undefined {
    const index = this.items.findIndex((item) => item.isNamed(itemName));
    if (index === -1) {
      return undefined;
    }
    const [removed] = this.items.splice(index, 1);
    return removed;
  }

  getDocuments(): readonly HistoricalDocument[] {
    return this.documents;
  }

  examineDocument(docId: string): HistoricalDocument | undefined {
    const doc = this.documents.find((d) => d.getId() === docId);
    if (doc) {
      this.examinedDocumentIds.add(doc.getId());
    }
    return doc;
  }

  hasExaminedDocument(docId: string): boolean {
    return this.examinedDocumentIds.has(docId);
  }
}
