import { PageHeader } from "../components/PageHeader";

function HomePage() {
    return (
        <section className="space-y-4">
            <PageHeader
                heading="Welcome back!"
                description="Add new terms to keep our learning journey going!"
            />
        </section>
    );
}

export default HomePage;
