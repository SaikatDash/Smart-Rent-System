import { useState } from "react";

const SearchBar = ({ onSearch }) => {
const [city, setCity] = useState("");
const [state, setState] = useState("");

  // AUTO-DETECT LOCATION
const detectLocation = () => {
    if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
    }

    navigator.geolocation.getCurrentPosition(
    (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        // Call search with location
        onSearch({ lat, lng });
    },
    (error) => {
        alert("Location permission denied");
    }
    );
};

const handleSearch = () => {
    onSearch({ city, state });
};

return (
    <div className="search-bar">
    <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
    />

    <input
        type="text"
        placeholder="State"
        value={state}
        onChange={(e) => setState(e.target.value)}
    />

    <button onClick={handleSearch}>Search</button>

      {/*NEW BUTTON */}
    <button onClick={detectLocation}>
        Use My Location
    </button>
    </div>
);
};

export default SearchBar;
