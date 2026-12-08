import type { CollectionData, FlashCardData } from "./types";

export const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;

export const isFlashCardData = (value: unknown): value is FlashCardData =>
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.term === "string" &&
    typeof value.definition === "string" &&
    (value.pronunciation === undefined ||
        typeof value.pronunciation === "string") &&
    (value.exampleSentence === undefined ||
        typeof value.exampleSentence === "string");

export const isCollectionData = (value: unknown): value is CollectionData =>
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    (value.description === undefined ||
        typeof value.description === "string") &&
    Array.isArray(value.flashCards) &&
    value.flashCards.every(isFlashCardData);
