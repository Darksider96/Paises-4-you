export enum CountryRegion {
    Africa = 'Africa',
    Americas = 'Americas',
    Asia = 'Asia',
    Europe = 'Europe',
    Oceania = 'Oceania',
}

export interface ICountryFlag {
    png: string;
    svg: string;
    alt: string;
}

export interface ICountryName {
    common: string;
    official: string;
    nativeName: { [key: string]: { official: string; common: string } };
}
export interface ICountry {
    name: ICountryName;
    region: CountryRegion;
    capital?: string[];
    flags: ICountryFlag;
    currency: { [key: string]: { name: string; symbol: string } };
    lang: { [key: string]: string };
    subregion: string;
    border: string[];
    code: string;

}

