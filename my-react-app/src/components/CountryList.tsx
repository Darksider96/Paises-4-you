// src/components/CountryList.tsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Importando o Link para navegação
import './CountryList.css';

interface ICountry {
    name: {
        common: string;
    };
    flags: {
        png: string;
        alt: string;
    };
}

const CountryList: React.FC = () => {
    const [countries, setCountries] = useState<ICountry[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>('');

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                // Requisição apenas com os campos necessários para a lista
                const response = await axios.get<ICountry[]>(`http://localhost:3002/api/countries/all?fields=name,flags`);
                setCountries(response.data);
            } catch (err) {
                setError('Erro ao carregar os dados dos países.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    const filteredCountries = countries.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="country-container">Carregando países...</div>;
    }

    if (error) {
        return <div className="country-container">Erro: {error}</div>;
    }

    return (
        <div className="country-container">
            <h1>Países 4 You</h1>
            <input
                type="text"
                className="search-bar"
                placeholder="Buscar por nome do país..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {filteredCountries.length > 0 ? (
                <div className="countries-grid">
                    {filteredCountries.map((country, index) => (
                        <Link to={`/${country.name.common}`} key={index} className="country-link">
                            <div className="country-card">
                                <img
                                    src={country.flags.png}
                                    alt={country.flags.alt || `Bandeira de ${country.name.common}`}
                                    className="country-flag"
                                />
                                <h3>{country.name.common}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p>Nenhum país encontrado com este nome.</p>
            )}
        </div>
    );
};

export default CountryList;