export interface BaseSet {
  setId: number;
  aantalStukken: number;
  isOfficiëleSet: boolean;
  naam: string;
}

export interface OfficiëleSet extends BaseSet {
  isOfficiëleSet: true;
  setCode: string;
  rating: number;
  categorie: string;
  leeftijdsCategorie?: string;
}

export interface EigenSet extends BaseSet {
  isOfficiëleSet: false;
  userId: number;
  omschrijving: string;
}

export type LegoSet  = OfficiëleSet | EigenSet;

export const SETS: LegoSet [] = [
  {
    setId: 1,
    aantalStukken: 1200,
    isOfficiëleSet: true,
    naam: "Star Wars Imperial TIE Fighter",
    setCode: "75300",
    rating: 4.7,
    categorie: "Star Wars",
    leeftijdsCategorie: "8+",
  },
  {
    setId: 2,
    aantalStukken: 350,
    naam: "Middeleeuws kasteel",
    isOfficiëleSet: false,
    userId: 10,
    omschrijving: "Eigen ontwerp: Middeleeuws kasteel",
  },
  {
    setId: 3,
    aantalStukken: 980,
    isOfficiëleSet: true,
    naam: "Flower Bouquet",
    setCode: "10280",
    rating: 4.8,
    categorie: "Creator Expert",
    leeftijdsCategorie: "18+",
  },
];
