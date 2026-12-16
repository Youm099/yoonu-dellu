import { CITY_HALL_DOCUMENTS, LOCATION_DESCRIPTIONS } from "../data/chapter1Text";
import { CuriousStudent } from "../domain/CuriousStudent";
import { HistoricalDocument } from "../domain/HistoricalDocument";
import { Item } from "../domain/Item";
import { Location } from "../domain/Location";
import { Ritual, type RitualPosition } from "../domain/Ritual";
import { Skeptic } from "../domain/Skeptic";
import { SmartStudent } from "../domain/SmartStudent";
import type { Student } from "../domain/Student";
import { InMemoryRepository } from "./InMemoryRepository";
import type { Repository } from "./Repository";

/** Creates fresh sample data for Chapter 1 each time it is asked, so a restart begins clean. */
export class Chapter1DataSource {
  loadLocations(): Repository<Location> {
    const locations = new InMemoryRepository<Location>();

    locations.add(
      new Location(
        "market",
        LOCATION_DESCRIPTIONS.market.name,
        LOCATION_DESCRIPTIONS.market.description,
        [
          new Item("Milk", "Fresh curdled milk (soow) in a small calabash, traditionally used for offerings."),
          new Item("Millet", "Golden grains of millet (dugub) gathered in a woven pouch."),
          new Item("Tam-tam", "A hand-carved wooden drum whose skin hums faintly when touched."),
        ],
        [],
      ),
    );

    locations.add(
      new Location(
        "city_hall",
        LOCATION_DESCRIPTIONS.city_hall.name,
        LOCATION_DESCRIPTIONS.city_hall.description,
        [],
        CITY_HALL_DOCUMENTS.map(
          (doc) => new HistoricalDocument(doc.id, doc.title, doc.content, doc.ndiemeNote),
        ),
      ),
    );

    locations.add(
      new Location("xamb", LOCATION_DESCRIPTIONS.xamb.name, LOCATION_DESCRIPTIONS.xamb.description, [], []),
    );

    return locations;
  }

  loadStudents(): Repository<Student> {
    const students = new InMemoryRepository<Student>();
    students.add(new Skeptic("Yakhara"));
    students.add(new CuriousStudent("Lamine"));
    students.add(new SmartStudent("Ndieme"));
    return students;
  }

  loadRitual(): Ritual {
    return new Ritual(
      "Xamb Reconstruction",
      new Map<RitualPosition, string>([
        ["center", "Tam-tam"],
        ["seaward", "Milk"],
        ["entrance", "Millet"],
      ]),
    );
  }
}
