import { AddCollectionButton } from "../components/AddCollectionButton";
import { CollectionsList } from "../components/CollectionsList";
import { PageHeader } from "../components/PageHeader";

function CollectionPage() {
    return (
        <section className="space-y-4">
            <PageHeader
                heading="Collections Manager"
                description="Manage your flash card collections and terms here."
            />
            <CollectionsList />
            <AddCollectionButton />
        </section>
    );
}

export default CollectionPage;
