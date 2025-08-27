import { Response, Request } from "express";
import Axios from "axios";
import * as countrymodel from "../models/country.model";
import { ICountry } from "../interface/country.interface";

const API_URL = "https://restcountries.com/v3.1";

export const getAllCountries = async (req: Request, res: Response) => {
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/all?fields=name,region,subregion,capital,languages,borders,currencies,flags`);
    res.json(response.data);
    } catch (error) {
        if (Axios.isAxiosError(error)) {
            res.status(error.response?.status || 500).json({message: "Erro ao buscar lista de paises!"});
        } else {
            res.status(500).json({message: "Ocorreu um erro inesperado!"});
        }
    }
};
    
export const getCountryByName = async (req: Request, res: Response) => {
    const { name }: any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/name/${name}?fields=name,capital,region,subregion,flags,languages,currencies,borders,latlng`);
        res.json(response.data);
        } catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                        return res.status(404).json({message: "Pais não encontrado!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar pais!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }

        }
};

export const getCountryByCapital = async (req: Request, res: Response) => {
    const { capital } : any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/capital/${capital}`);
        res.json(response.data);
    } catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Capital não encontrada!"});
                } 
                    res.status(error.response?.status || 500).json({message: "Erro ao buscar capital!"})
                } else {
                    res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
    }
};

export const getCountryByRegion = async (req: Request, res: Response) => {
    const { region } : any = req.params;
        try {
            const response = await Axios.get<ICountry[]>(`${API_URL}/region/${region}`);
            res.json(response.data);
        }  catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Capital não encontrada!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar capital!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
        }
    };

export const getCountryByCurrency = async (req: Request, res: Response) => {
    const { currency } : any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/currency/${currency}`);
        res.json(response.data);
    }  catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Dado para moeda não encontrada!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar dado da moeda!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
        }
};

export const getCountryByLanguage = async (req: Request, res: Response) => {
    const { lang } : any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/lang/${lang}`);
        res.json(response.data);
    }  catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Dado de linguagem não encontrada!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar dado linguagem!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
        }
};

export const getCountryByBorder = async (req: Request, res: Response) => {
    const { border } : any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/border/${border}`);
        res.json(response.data);
    }  catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Dado para fronteira não encontrada!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar dado de fronteira!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
        }
};

export const getCountryByCode = async (req: Request, res: Response) => {
    const { code } : any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/alpha/${code}`);
        res.json(response.data);
    }  catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Código não encontrado!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar código!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
        }
};

export const getCountryBySubregion = async (req: Request, res: Response) => {
    const { subregion } : any = req.params;
    try {
        const response = await Axios.get<ICountry[]>(`${API_URL}/subregion/${subregion}`);
        res.json(response.data);
        }  catch (error) {
            if (Axios.isAxiosError(error)) {
                if (error.response && error.response.status === 404){
                    return res.status(404) .json({message: "Dado para sub-região não encontrado!"});
                } 
                res.status(error.response?.status || 500).json({message: "Erro ao buscar dado de sub-região!"})
            } else {
                res.status(500).json({message: "Ocorreu um erro inesperado!"});
            }
        }
};






