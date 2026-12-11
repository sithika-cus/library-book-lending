
interface FilterBarProps {
    categories: string[];
    category: string;
    availability: string;
    sortBy: string;

    onCategoryChange: (value: string) => void;
    onAvailabilityChange: (value: string) => void;
    onSortChange: (value: string) => void;
    onReset: () => void;
}

function FilterBar({
    categories,
    category,
    availability,
    sortBy,
    onCategoryChange,
    onAvailabilityChange,
    onSortChange,
    onReset
}: FilterBarProps) {

    return (
        <div className="filter-bar">

            <div className="form-group">
                <label htmlFor="category-filter">
                    Category
                </label>

                <select
                    id="category-filter"
                    value={category}
                    onChange={(e) =>
                        onCategoryChange(e.target.value)
                    }
                >
                    <option value="all">
                        All Categories
                    </option>

                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="availability-filter">
                    Availability
                </label>

                <select
                    id="availability-filter"
                    value={availability}
                    onChange={(e) =>
                        onAvailabilityChange(e.target.value)
                    }
                >
                    <option value="all">All Books</option>
                    <option value="available">Available</option>
                    <option value="unavailable">Out of Stock</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="sort-filter">
                    Sort By
                </label>

                <select
                    id="sort-filter"
                    value={sortBy}
                    onChange={(e) =>
                        onSortChange(e.target.value)
                    }
                >
                    <option value="default">Default Order</option>
                    <option value="az">Title A-Z</option>
                    <option value="za">Title Z-A</option>
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                </select>
            </div>

            <button type="button" onClick={onReset}>
                Clear Filters
            </button>

        </div>
    );
}

export default FilterBar;
