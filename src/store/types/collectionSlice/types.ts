export const collectionsStorageKey = "my-flash-card-collections";

export interface FlashCardData {
    id: string;
    term: string;
    definition: string;
    pronunciation?: string;
    exampleSentence?: string;
}

export interface CollectionData {
    id: string;
    name: string;
    description?: string;
    flashCards: FlashCardData[];
}
