import { useState } from "react";

const countries = [
    "Kenya",
    "Angola",
    "Tanzania",
    "Ethiopia",
    "Egypt",
    "Rwanda",
    "Uganda",
    "Nigeria",
    "Chad",
    "Niger",
    "Burkina Faso",
    "malawi",
];

export function Search() {
    const [searchTerm, setSearchTerm] = useState("");

    const result = countries.filter((country) =>
        country.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h2>Search</h2>
            <input
                type="search"
                placeholder="Enter country to search"
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div>
                <ul>
                    {result.map((country, index) => (
                        <li key={index}>{country}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
