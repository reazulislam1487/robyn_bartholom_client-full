interface DashboardHeadingProps {
    title?: string;
    description?: string
}
const DashboardHeading = ({ title, description }: DashboardHeadingProps) => {
    return (
        <div className="space-y-2 mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-black">
                {title}
            </h1>
            <p className="text-sm text-pcolor-gray mt-1">
                {description}
            </p>
        </div>
    )
}

export default DashboardHeading;