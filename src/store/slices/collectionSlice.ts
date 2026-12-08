import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import type {
    CollectionData,
    FlashCardData,
} from "../types/collectionSlice/types";

type NewCollectionData = Omit<CollectionData, "id" | "flashCards"> & {
    flashCards?: Omit<CollectionData["flashCards"][number], "id">[];
};

type EditCollectionPayload = {
    id: CollectionData["id"];
    changes: Partial<Omit<CollectionData, "id">>;
};

type AddFlashCardInput = {
    collectionId: CollectionData["id"];
    flashCard: Omit<FlashCardData, "id">;
};

type AddFlashCardPayload = {
    collectionId: CollectionData["id"];
    flashCard: FlashCardData;
};

type FlashCardTarget = {
    collectionId: CollectionData["id"];
    flashCardId: FlashCardData["id"];
};

type EditFlashCardPayload = FlashCardTarget & {
    changes: Partial<Omit<FlashCardData, "id">>;
};

const collectionSlice = createSlice({
    name: "collections",
    initialState: [] as CollectionData[],
    reducers: {
        addCollection: {
            reducer: (state, action: PayloadAction<CollectionData>) => {
                state.push(action.payload);
            },
            prepare: (collection: NewCollectionData) => ({
                payload: {
                    ...collection,
                    id: uuidv4(),
                    flashCards: (collection.flashCards ?? []).map(
                        (flashCard) => ({
                            ...flashCard,
                            id: uuidv4(),
                        }),
                    ),
                },
            }),
        },
        removeCollection: (
            state,
            action: PayloadAction<CollectionData["id"]>,
        ) => state.filter((collection) => collection.id !== action.payload),
        addFlashCard: {
            reducer: (state, action: PayloadAction<AddFlashCardPayload>) => {
                const collection = state.find(
                    ({ id }) => id === action.payload.collectionId,
                );

                if (collection) {
                    collection.flashCards.push(action.payload.flashCard);
                }
            },
            prepare: ({ collectionId, flashCard }: AddFlashCardInput) => ({
                payload: {
                    collectionId,
                    flashCard: {
                        ...flashCard,
                        id: uuidv4(),
                    },
                },
            }),
        },
        removeFlashCard: (state, action: PayloadAction<FlashCardTarget>) => {
            const collection = state.find(
                ({ id }) => id === action.payload.collectionId,
            );

            if (collection) {
                collection.flashCards = collection.flashCards.filter(
                    ({ id }) => id !== action.payload.flashCardId,
                );
            }
        },
        editFlashCard: (state, action: PayloadAction<EditFlashCardPayload>) => {
            const collection = state.find(
                ({ id }) => id === action.payload.collectionId,
            );
            const flashCard = collection?.flashCards.find(
                ({ id }) => id === action.payload.flashCardId,
            );

            if (flashCard) {
                Object.assign(flashCard, action.payload.changes);
            }
        },
        editCollection: (
            state,
            action: PayloadAction<EditCollectionPayload>,
        ) => {
            const collection = state.find(({ id }) => id === action.payload.id);

            if (collection) {
                Object.assign(collection, action.payload.changes);
            }
        },
    },
});

export const {
    addCollection,
    removeCollection,
    addFlashCard,
    removeFlashCard,
    editFlashCard,
    editCollection,
} = collectionSlice.actions;
export default collectionSlice.reducer;
