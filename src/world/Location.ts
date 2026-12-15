import type { Item } from "../items/Item";

export type LocationId = "market" | "city_hall" | "xamb";

export interface LocationDocument {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly ndiemeNote: string;
}

export class Location {
  private readonly items: Item[];
  private readonly documents: LocationDocument[];
  private readonly examinedDocumentIds = new Set<string>();

  constructor(
    public readonly id: LocationId,
    public readonly name: string,
    public readonly description: string,
    items: Item[] = [],
    documents: LocationDocument[] = [],
  ) {
    this.items = [...items];
    this.documents = [...documents];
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

  takeItem(itemName: string): Item | undefined {
    const index = this.items.findIndex(
      (item) => item.name.toLowerCase() === itemName.toLowerCase(),
    );
    if (index === -1) {
      return undefined;
    }
    const [removed] = this.items.splice(index, 1);
    return removed;
  }

  getDocuments(): readonly LocationDocument[] {
    return this.documents;
  }

  examineDocument(docId: string): LocationDocument | undefined {
    const doc = this.documents.find((d) => d.id === docId);
    if (doc) {
      this.examinedDocumentIds.add(doc.id);
    }
    return doc;
  }

  hasExaminedDocument(docId: string): boolean {
    return this.examinedDocumentIds.has(docId);
  }
}
