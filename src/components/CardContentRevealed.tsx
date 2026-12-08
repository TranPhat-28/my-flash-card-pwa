import type { FlashCardData } from "../store/types/collectionSlice/types";

export const CardContentRevealed = ({
    cardData,
}: {
    cardData: FlashCardData;
}) => {
    return (
        <div className="bg-base-300 border rounded shadow flex h-full w-full items-center overflow-y-auto p-6">
            <div className="space-y-4">
                <div>
                    <h2>Term:</h2>
                    <p className="text-xl font-semibold">{cardData.term}</p>
                </div>
                <div>
                    <h2>Definition:</h2>
                    <p className="text-xl font-semibold whitespace-pre-wrap">
                        {cardData.definition}
                    </p>
                </div>
                {cardData.pronunciation && (
                    <div>
                        <h2>Pronunciation:</h2>
                        <p className="text-xl font-semibold">
                            {cardData.pronunciation}
                        </p>
                    </div>
                )}
                {cardData.exampleSentence && (
                    <div>
                        <h2>Example sentence:</h2>
                        <p className="text-xl font-semibold whitespace-pre-wrap">
                            {cardData.exampleSentence}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
