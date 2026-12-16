# Use Cases

Yoonu Dellu has two actors:

- **Player**: the person playing the game, who controls Mr. Ndoye through the terminal menu.
- **Time**: the 20-unit countdown. When it reaches 0, it ends the game without any action from the player.

The system is split into one area per member. Together the three diagrams cover every use case of the game, and no use case appears twice.

| Member | Area | Use cases |
|---|---|---|
| Maryam Ba | Characters and Story | Start the chapter, Ask Coumba for a hint, Quit the game, End the game when time runs out |
| Rose Kinta Mendy | World and Items | Travel to a location, Pick up an offering, Check the inventory |
| Safietou | Archives and Ritual | Examine an archive document, Place an offering at the Xamb, Restart the chapter |

The diagrams were made with Mermaid's `usecase-beta`. GitHub may not render that syntax yet, so each one is shown as an image, with its source underneath.

---

## 1. Characters and Story (Maryam Ba)

![Use-case diagram: Characters and Story](images/use-case-story.png)

<details>
<summary>Mermaid source</summary>

```text
usecase-beta
  direction LR
  actor Player
  actor Time
  systemBoundary story["Yoonu Dellu - Characters and Story"]
    start("Start the chapter")
    hint("Ask Coumba for a hint")
    quit("Quit the game")
    timeout("End the game when time runs out")
  end
  Player -- start
  Player -- hint
  Player -- quit
  Time -- timeout
```

</details>

| Use case | Actor | What happens |
|---|---|---|
| Start the chapter | Player | Watches the cultural note and the four intro scenes, then each character introduces itself and the game starts at the Market. |
| Ask Coumba for a hint | Player | Coumba gives a hint for the current location. Each new hint at the same location is more precise. Costs 2 time units. |
| Quit the game | Player | Leaves the game from the main menu or the game-over menu. |
| End the game when time runs out | Time | When the remaining time reaches 0, Coumba mocks the group, the game is over, and no further action is accepted. |

### Use-case description: Ask Coumba for a hint

| | |
|---|---|
| **Name** | Ask Coumba for a hint |
| **Primary actor** | Player |
| **Preconditions** | The chapter has started. The game is not over and the chapter is not complete. |
| **Main success scenario** | 1. The player chooses "Ask Coumba for a hint" in the menu.<br>2. The system finds the player's current location and how many hints were already given there.<br>3. Coumba gives the hint for that location and level.<br>4. The system raises the hint level for that location (at most level 2).<br>5. The system spends 2 time units.<br>6. The system shows the hint and the updated remaining time. |
| **Extensions** | 1a. The game is over or the chapter is complete: the system refuses with "Game over. Please restart Chapter 1 or quit." and nothing changes.<br>5a. The remaining time drops to 10, 5 or 2 or below for the first time: Coumba adds a time warning.<br>5b. The remaining time reaches 0: Coumba's game-over text is shown and the game is over. |
| **Postconditions** | The hint is shown, the hint level at this location went up by one (max 2), and 2 time units were spent. |

---

## 2. World and Items (Rose Kinta Mendy)

![Use-case diagram: World and Items](images/use-case-world.png)

<details>
<summary>Mermaid source</summary>

```text
usecase-beta
  direction LR
  actor Player
  systemBoundary world["Yoonu Dellu - World and Items"]
    travel("Travel to a location")
    pickup("Pick up an offering")
    inventory("Check the inventory")
  end
  Player -- travel
  Player -- pickup
  Player -- inventory
```

</details>

| Use case | Actor | What happens |
|---|---|---|
| Travel to a location | Player | Moves the group to the Market, City Hall or the Xamb. Coumba narrates the arrival and one student reacts. Costs 2 time units. |
| Pick up an offering | Player | Takes Milk, Millet or the Tam-tam from the Market into Mr. Ndoye's bag. Costs 1 time unit. |
| Check the inventory | Player | Lists what is in Mr. Ndoye's bag. Free. |

### Use-case description: Pick up an offering

| | |
|---|---|
| **Name** | Pick up an offering |
| **Primary actor** | Player |
| **Preconditions** | The game is not over and the chapter is not complete. The player is at a location that still has the item. |
| **Main success scenario** | 1. The player chooses "Pick up &lt;item&gt;" in the menu.<br>2. The system removes the item from the current location.<br>3. Mr. Ndoye stores the item in his bag.<br>4. The system sends a "pickup" event to every student; Lamine (the curious student) reacts.<br>5. The system spends 1 time unit.<br>6. The system shows the item's description and the students' reaction. |
| **Extensions** | 1a. The game is over or the chapter is complete: the system refuses and nothing changes.<br>2a. The item is not at this location (for example, it was already taken): the system refuses with "There is no &lt;item&gt; here to pick up." and no time is spent.<br>5a. A time threshold is crossed: Coumba adds a warning.<br>5b. The time reaches 0: the game is over. |
| **Postconditions** | The item is in the bag and no longer at the location, and 1 time unit was spent. |

---

## 3. Archives and Ritual (Safietou)

![Use-case diagram: Archives and Ritual](images/use-case-ritual.png)

<details>
<summary>Mermaid source</summary>

```text
usecase-beta
  direction LR
  actor Player
  systemBoundary ritual["Yoonu Dellu - Archives and Ritual"]
    examine("Examine an archive document")
    place("Place an offering at the Xamb")
    restart("Restart the chapter")
  end
  Player -- examine
  Player -- place
  Player -- restart
```

</details>

| Use case | Actor | What happens |
|---|---|---|
| Examine an archive document | Player | Reads one of the three City Hall documents (map, accounts of Coumba, manuscript). Ndieme interprets it. Costs 1 time unit. |
| Place an offering at the Xamb | Player | Puts an offering from the bag on one of the three ritual positions. When all three are correct, Chapter 1 is complete. Costs 1 time unit. |
| Restart the chapter | Player | After a game over, starts Chapter 1 again with fresh sample data and full time. |

### Use-case description: Place an offering at the Xamb

| | |
|---|---|
| **Name** | Place an offering at the Xamb |
| **Primary actor** | Player |
| **Preconditions** | The game is not over and the chapter is not complete. The player is at the Xamb. |
| **Main success scenario** | 1. The player chooses "Reconstruct the ritual", then a free position and an offering from the bag.<br>2. The system checks that all three offerings are either in the bag or already placed.<br>3. The ritual checks that the position is free, that the item is in the bag, and that this item belongs at this position.<br>4. The ritual takes the item out of the bag and places it.<br>5. The system sends a "placed" event to every student; Ndieme (the smart student) reacts.<br>6. The system spends 1 time unit and shows the result. |
| **Extensions** | 1a. The game is over or the chapter is complete: the system refuses and nothing changes.<br>1b. The player is not at the Xamb: the system refuses with "You must be at The Xamb to reconstruct the ritual."<br>2a. Offerings are missing: the system refuses and lists them. No time is spent.<br>3a. The position already holds an offering: refused, no time spent.<br>3b. The item is not in the bag: refused, no time spent.<br>3c. The item does not belong at this position: the stone rejects it, Yakhara (the skeptic) reacts, and 1 time unit is spent.<br>4a. This was the third correct offering: the ritual is complete, the chapter is marked complete, and Coumba narrates the ending. |
| **Postconditions** | On success, the offering is on its position and no longer in the bag. If all three are placed, Chapter 1 is complete. |
