/** What the UI receives after every player action: the text to show and the new game state. */
export interface ActionResult {
  readonly ok: boolean;
  readonly messages: string[];
  readonly gameOver: boolean;
  readonly chapterCompleted: boolean;
}
