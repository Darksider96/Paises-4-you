import { Router } from "express";
import * as countryController from "../controller/country.controller";

const router = Router();

router.get('/all', (countryController.getAllCountries));

router.get('/capital/:capital', (countryController.getCountryByCapital));

router.get('/region/:region', (countryController.getCountryByRegion));

router.get('/currency/:currency', (countryController.getCountryByCurrency));

router.get('/lang/:lang', (countryController.getCountryByLanguage));

router.get('/border/:border', (countryController.getCountryByBorder));

router.get('/code/:code', (countryController.getCountryByCode));

router.get('/subregion/:subregion', (countryController.getCountryBySubregion));

router.get('/:name', (countryController.getCountryByName));

export default router;