import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty, IsOptional
} from 'class-validator';
import { IsBoolean, IsString, IsNumber } from 'nestjs-swagger-dto';

export class CreateSetRequestDto {
  @IsNotEmpty()
  @IsString({ name: 'naam', maxLength: 255})
  naam: string;

  @IsNumber({
    name: 'rating',
    min: 1,
    format: 'int32',
    type: 'integer',
  })
  aantalStukken: number;

  @IsBoolean({ name: 'isOfficieleSet' })
  isOfficieleSet: boolean;

  // Alleen voor officiële sets
  @IsOptional()
  @IsString({name: 'setCode', maxLength: 255})
  setCode?: string | null;

  @IsOptional()
  @IsNumber({name: 'rating', min: 1, max: 5, format: 'int32', type: 'integer'})
  rating?: number | null;

  @IsOptional()
  @IsString({name: 'categorie', maxLength: 255})
  categorie?: string | null;

  @IsOptional()
  @IsString({name: 'leeftijdsCategorie', maxLength: 255})
  leeftijdsCategorie?: string | null;

  // Alleen voor eigen sets
  @IsOptional()
  @IsNumber({name: 'userId', format: 'int32', type: 'integer'})
  userId?: number | null;

  @IsOptional()
  @IsString({name: 'omschrijving', maxLength: 500})
  omschrijving?: string | null;
}

export class UpdateSetRequestDto extends CreateSetRequestDto {}

export class CategorieResponseDto {
  @ApiProperty({ example: 1 })
  categorieId: number;

  @ApiProperty({ example: 'Sci-Fi' })
  categorieNaam: string;
}

export class OnderdeelResponseDto {
  @ApiProperty({ example: 1 })
  onderdeelId: number;

  @ApiProperty({ example: 'XW-12' })
  onderdeelCode: string;

  @ApiProperty({ example: 'Rood' })
  onderdeelKleur: string;
}


export class SetResponseDto {
  @ApiProperty({ example: 1 })
  setId: number;

  @ApiProperty({ example: 'LEGO Millennium Falcon' })
  naam: string;

  @ApiProperty({ example: 450 })
  aantalStukken: number;

  @ApiProperty({ example: true })
  isOfficieleSet: boolean;

  @ApiProperty({ nullable: true })
  userID_opt: number | null;

  @ApiProperty({ nullable: true })
  omschrijvingOpt: string | null;

  @ApiProperty({ nullable: true })
  setCode_opt: string | null;

  @ApiProperty({ nullable: true })
  rating_opt: number | null;

  @ApiProperty({ nullable: true })
  categorie_opt: string | null;

  @ApiProperty({ nullable: true })
  leeftijdsCategorie_opt: string | null;

  @ApiProperty({
    type: CategorieResponseDto,
    isArray: true,
  })
  categories: CategorieResponseDto[];

  @ApiProperty({
    type: OnderdeelResponseDto,
    isArray: true,
  })
  onderdelen: OnderdeelResponseDto[];
}

export class isOfficieleSetResponseDto {
  @ApiProperty()
  setId: number;

  @ApiProperty()
  naam: string;

  @ApiProperty()
  aantalStukken: number;

  @ApiProperty()
  isOfficieleSet: boolean;

  @IsOptional()
  @IsString({name: 'setCode', maxLength: 255})
  setCode?: string | null;

  @IsOptional()
  @IsNumber({name: 'rating', min: 1, max: 5, format: 'int32', type: 'integer'})
  rating?: number | null;

  @IsOptional()
  @IsString({name: 'categorie', maxLength: 255})
  categorie?: string | null;
}


export class CustomSetResponseDto {
  @ApiProperty()
  setId: number;

  @ApiProperty()
  naam: string;

  @ApiProperty()
  aantalStukken: number;

  @ApiProperty()
  isOfficieleSet: boolean;

  @ApiProperty({ nullable: true })
  userIdOpt: number | null;

  @ApiProperty({ nullable: true })
  omschrijvingOpt: string | null;
}

export class SetListResponseDto {
  @ApiProperty({ type: () => [SetResponseDto] })
  users: SetResponseDto[];
}

// ------------------------
// Custom set updaten
// ------------------------
export class UpdateCustomSetDto {
  naam?: string;
  aantalStukken?: number;

  omschrijvingOpt?: string;
  categorieOpt?: string;
}

// ------------------------
// Officiele set updaten
// ------------------------
export class UpdateOfficieleSetDto {
  naam?: string;
  aantalStukken?: number;

  categorieOpt?: string;
  leeftijdsCategorieOpt?: string;
  setCodeOpt?: string;
  ratingOpt?: number;
}