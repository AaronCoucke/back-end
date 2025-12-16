# SetResponseDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**setId** | **number** | ID van de set | [default to undefined]
**naam** | **string** | Naam van de set | [default to undefined]
**aantalStukken** | **number** | Aantal stukken van de set | [default to undefined]
**isOfficileSet** | **boolean** | Is de set een officiële lego set | [default to undefined]
**userID_opt** | **number** | Id van de user die deze set heeft gemaakt | [default to undefined]
**omschrijvingOpt** | **string** | Omschrijving van de set | [default to undefined]
**setCode_opt** | **string** | setCode van de set(enkel bij officiële sets) | [default to undefined]
**rating_opt** | **number** | Rating van de set(enkel bij officiële sets) | [default to undefined]
**categorie_opt** | **string** | Categorie van de set (enkel bij custom sets, bij officiële sets is hier een relatie voor met de categorie table, dit is niet het geval bij custom sets omdat deze wel een categorie kunnen hebben maar niet per se 1 van de officiële categorieën | [default to undefined]
**leeftijdsCategorie_opt** | **string** | Leeftijdscategorie van de set (enkel bij officiële sets) | [default to undefined]
**categories** | [**Array&lt;CategorieResponseDto&gt;**](CategorieResponseDto.md) |  | [default to undefined]
**onderdelen** | [**Array&lt;OnderdeelResponseDto&gt;**](OnderdeelResponseDto.md) |  | [default to undefined]

## Example

```typescript
import { SetResponseDto } from './api';

const instance: SetResponseDto = {
    setId,
    naam,
    aantalStukken,
    isOfficileSet,
    userID_opt,
    omschrijvingOpt,
    setCode_opt,
    rating_opt,
    categorie_opt,
    leeftijdsCategorie_opt,
    categories,
    onderdelen,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
