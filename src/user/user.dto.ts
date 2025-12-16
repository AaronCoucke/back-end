import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import {
  IsNotEmpty, IsEmail, MinLength
} from 'class-validator';
import { IsString } from 'nestjs-swagger-dto';

export class PublicUserResponseDto {
  @ApiProperty({ minimum: 1, example: '1', description: 'Id van de gebruiker' })
  @Expose()
  userId: number;

  @ApiProperty({ example: 'Jan', maximum: 100, description: 'Voornaam van de gebruiker' })
  @Expose()
  voorNaam: string;

  @ApiProperty({ example: 'Peeters', maximum: 100, description: 'achternaam van de gebruiker' })
  @Expose()
  achterNaam: string;

  @ApiProperty({ example: 'jan@example.com', maximum: 255, description: 'Email van de gebruiker' })
  @Expose()
  email: string;
}

export class UserResponseDto {
  @ApiProperty({ example: 1, description: 'ID van de gebruiker' })
  userId: number;

  @ApiProperty({ example: "Jan", description: 'Voornaam van de gebruiker' })
  voorNaam: string;

  @ApiProperty({ example: "Peeters", description: 'Achternaam van de gebruiker' })
  achterNaam: string;

  @ApiProperty({ example: "jan@example.com", description: 'Email van de gebruiker' })
  email: string;
}

export class CreateUserRequestDto {
  @IsString({maxLength: 100})
  @IsNotEmpty()
  voorNaam: string;

  @IsString({maxLength: 100})
  @IsNotEmpty()
  achterNaam: string;
}

export class UpdateUserRequestDto{
  @IsString({maxLength: 100})
  @IsNotEmpty()
  voorNaam: string;

  @IsString({maxLength: 100})
  @IsNotEmpty()
  achterNaam: string;



  @IsEmail()
  @IsString({maxLength: 255})
  email: string;
}

export class RegisterUserRequestDto {
  @IsString({maxLength: 100})
  @IsNotEmpty()
  voorNaam: string;

  @IsString({maxLength: 100})
  @IsNotEmpty()
  achterNaam: string;

  @IsEmail()
  @IsString({maxLength: 255})
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}

export class UserListResponseDto {
  @ApiProperty({
    type: UserResponseDto,
    isArray: true,
  })
  users: UserResponseDto[];
}