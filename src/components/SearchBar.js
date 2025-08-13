import './SearchBar.css';
import { useState } from 'react';

function SearchBar ({ onSubmit}) {
    const [query, setQuery] = useState('');

    const handleFormSubmit = (event) => {
        event.preventDefault();
        onSubmit(query);
    }

    const handleChange = (event) => {
        setQuery(event.target.value);
    }

    return (
        <div className="search-bar">
            <form onSubmit={handleFormSubmit}>
                <label>Enter Search Term</label>
                <input value={query} onChange={handleChange} />
            </form>
        </div>
    );
};

export default SearchBar;