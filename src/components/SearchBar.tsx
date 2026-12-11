
interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="search-bar">
            <label htmlFor="book-search">
                Search Books
            </label>

            <input
                id="book-search"
                type="search"
                placeholder="Search by title, author or ISBN..."
                value={value}
                onChange={(event) =>
                    onChange(event.target.value)
                }
            />
        </div>
    );
}

export default SearchBar;
