// src/components/CountryDetails.tsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './CountryList.css';

// Importa o ícone de marcador do Leaflet (necessário para que ele funcione corretamente no React)
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

interface ICountry {
    name: {
        common: string;
    };
    capital?: string[];
    flags: {
        png: string;
        alt: string;
    };
    region: string;
    subregion?: string;
    borders?: string[];
    languages?: { [key: string]: string };
    currencies?: { [key: string]: { name: string; symbol: string } };
    latlng?: [number, number];
}

const CountryDetails: React.FC = () => {
    const { name } = useParams<{ name: string }>();
    const navigate = useNavigate();
    const [country, setCountry] = useState<ICountry | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCountry = async () => {
            try {
                const response = await axios.get<ICountry[]>(`http://localhost:3002/api/countries/${name}`);
                if (response.data && response.data.length > 0) {
                    setCountry(response.data[0]);
                } else {
                    setError("País não encontrado.");
                }
            } catch (err) {
                setError("Erro ao carregar os detalhes do país.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (name) {
            fetchCountry();
        }
    }, [name]);

    if (loading) {
        return <div className="country-container">Carregando detalhes...</div>;
    }

    if (error) {
        return <div className="country-container">Erro: {error}</div>;
    }

    if (!country) {
        return <div className="country-container">País não encontrado.</div>;
    }

    const position = country.latlng ? [country.latlng[0], country.latlng[1]] as [number, number] : [0, 0] as [number, number];

    return (
        <div className="country-container">
            <button onClick={() => navigate(-1)} className="back-button">
                &larr; Voltar
            </button>
            <div className="details-layout">
                <div className="details-info">
                    <img src={country.flags.png} alt={country.flags.alt || `Bandeira de ${country.name.common}`} className="country-flag-large" />
                    <h1>{country.name.common}</h1>
                    <p><strong>Capital:</strong> {country.capital?.join(', ') || 'N/A'}</p>
                    <p><strong>Região:</strong> {country.region}</p>
                    <p><strong>Sub-região:</strong> {country.subregion || 'N/A'}</p>
                    <p><strong>Idiomas:</strong> {Object.values(country.languages || {}).join(', ') || 'N/A'}</p>
                    <p><strong>Moeda:</strong> {Object.values(country.currencies || {})[0]?.name || 'N/A'}</p>
                    <p><strong>Fronteiras:</strong> {country.borders?.join(', ') || 'N/A'}</p>
                </div>
                {country.latlng && (
                    <div className="details-map">
                        <MapContainer
                            center={position}
                            zoom={5}
                            scrollWheelZoom={false}
                            style={{ height: "100%", width: "100%" }}
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={position} />
                        </MapContainer>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CountryDetails;