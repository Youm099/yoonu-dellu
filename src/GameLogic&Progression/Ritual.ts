
import { Inventory } from "../items/Inventory";
import { GameProgress } from "./GameProgress";

export interface RitualResult {
    success: boolean;
    message: string;
    missingItems: string[];
    missingClues: string[];
}

export class Ritual {
    private requiredItems: string[];
    private requiredClues: string[];
    private isInterrupted: boolean;

    constructor(requiredItems: string[], requiredClues: string[]) {
        this.requiredItems = requiredItems;
        this.requiredClues = requiredClues;
        this.isInterrupted = false;
    }

    evaluate(
        inventory: Inventory,
        progress: GameProgress
    ): RitualResult {

        if (this.isInterrupted) {
            return {
                success: true,
                message: "The ritual has already been interrupted.",
                missingItems: [],
                missingClues: []
            };
        }

        const missingItems = this.requiredItems.filter(
            itemId => !inventory.getItems().some(
                item => item.getId() === itemId
            )
        );

        const missingClues = this.requiredClues.filter(
            clueId => !progress.hasClue(clueId)
        );

        if (missingItems.length > 0 || missingClues.length > 0) {
            return {
                success: false,
                message: "You cannot interrupt the ritual yet. Some requirements are missing.",
                missingItems,
                missingClues
            };
        }

        this.isInterrupted = true;

        return {
            success: true,
            message: "You have successfully interrupted the ritual!",
            missingItems: [],
            missingClues: []
        };
    }

    getIsInterrupted(): boolean {
        return this.isInterrupted;
    }
}
