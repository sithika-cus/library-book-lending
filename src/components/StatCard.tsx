
interface StatCardProps {
    title: string;
    value: number;
    description: string;
}

function StatCard({
    title,
    value,
    description
}: StatCardProps) {
    return (
        <article className="stat-card">
            <h3>{title}</h3>

            <p className="stat-value">
                {value}
            </p>

            <p className="stat-description">
                {description}
            </p>
        </article>
    );
}

export default StatCard;
