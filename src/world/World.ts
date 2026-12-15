import { Item } from "../items/Item";
import { CITY_HALL_DOCUMENTS, LOCATION_DESCRIPTIONS } from "../data/chapter1Text";
import { Chapter } from "./Chapter";
import { Location, type LocationId } from "./Location";

export class World {
  constructor(public readonly chapters: Chapter[] = []) {}

  addChapter(chapter: Chapter): void {
    this.chapters.push(chapter);
  }

  getChapter(index: number): Chapter | undefined {
    return this.chapters[index];
  }

  getLocationInChapter(chapterIndex: number, locationId: LocationId): Location | undefined {
    const chapter = this.getChapter(chapterIndex);
    return chapter?.locations.find((loc) => loc.id === locationId);
  }

  static createYoonuDelluWorld(): World {
    const marketItems = [
      new Item("Milk", "Fresh curdled milk (soow) in a small calabash, traditionally used for offerings."),
      new Item("Millet", "Golden grains of millet (dugub) gathered in a woven pouch."),
      new Item("Tam-tam", "A hand-carved wooden drum whose skin hums faintly when touched."),
    ];

    const market = new Location(
      "market",
      LOCATION_DESCRIPTIONS.market.name,
      LOCATION_DESCRIPTIONS.market.description,
      marketItems,
    );

    const cityHall = new Location(
      "city_hall",
      LOCATION_DESCRIPTIONS.city_hall.name,
      LOCATION_DESCRIPTIONS.city_hall.description,
      [],
      [...CITY_HALL_DOCUMENTS],
    );

    const xamb = new Location(
      "xamb",
      LOCATION_DESCRIPTIONS.xamb.name,
      LOCATION_DESCRIPTIONS.xamb.description,
    );

    return new World([
      new Chapter(
        "Chapter 1 - The Forgotten Path",
        "Trapped in a supernatural reflection of Rufisque, Mr. Ndoye and his students must gather offerings, uncover historical clues, and reconstruct the ritual in the Xamb.",
        [market, cityHall, xamb],
      ),
    ]);
  }
}
