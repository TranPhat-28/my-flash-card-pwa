export const PageHeader = ({
    heading,
    description,
}: {
    heading: string;
    description: string;
}) => {
    return (
        <div>
            <h1 className="text-3xl font-semibold">{heading}</h1>
            <p className="mt-1 text-base-content/70 italic">{description}</p>
        </div>
    );
};
