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
            <p className="text-slate-600 italic mt-1">{description}</p>
        </div>
    );
};
