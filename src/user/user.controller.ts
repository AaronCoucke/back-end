import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiResponse,
} from '@nestjs/swagger';

import { UserService } from './user.service';
import { SetService } from 'src/set/set.service';
import { AuthService } from 'src/auth/auth.service';

import {
  RegisterUserRequestDto,
  UserListResponseDto,
  UserResponseDto,
} from './user.dto';

import { LoginRequestDto, LoginResponseDto } from 'src/session/session.dto';
import { CreateSetRequestDto, CustomSetResponseDto, SetListResponseDto, SetResponseDto, UpdateSetRequestDto } from 'src/set/set.dto';

import { Public } from 'src/auth/decorators/public.decorator';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/auth/roles';
import { CheckUserAccessGuard } from 'src/auth/guards/userAccess.guard';
import { CurrentUser } from 'src/auth/decorators/currentUser.decorator';
import { ParseUserIdPipe } from 'src/auth/pipes/parseUserId.pipe';
import { type Session } from '../types/auth';

import { ApiUserIdParam } from './swagger/api-user-id.param';
import { ApiSetIdParam } from './swagger/api-set-id.param';
import { boolean } from 'drizzle-orm/gel-core';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly setService: SetService,
    private readonly authService: AuthService,
  ) {}

  // ───────────────────────── AUTH ─────────────────────────

  @ApiCreatedResponse({ description: 'Register user', type: LoginResponseDto })
  @Post()
  async registerUser(
    @Body() dto: RegisterUserRequestDto,
  ): Promise<LoginResponseDto> {
    return { token: await this.authService.register(dto) };
  }

  @ApiOkResponse({ description: 'Login', type: LoginResponseDto })
  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async signIn(@Body() dto: LoginRequestDto): Promise<LoginResponseDto> {
    return { token: await this.authService.login(dto) };
  }

  // ───────────────────────── USERS ─────────────────────────

  @ApiOkResponse({
    description: 'Get alle users',
    type: UserListResponseDto,
  })
  @Roles(Role.ADMIN)
  @Get()
  async getAllUsers(): Promise<UserListResponseDto> {
    return this.userService.getAll();
  }

  @ApiOkResponse({
    description: 'Get user volgens ID',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: 'User niet gevonden' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiUserIdParam()
  @Get(':id')
  @UseGuards(CheckUserAccessGuard)
  async getUserById(
    @Param('id', ParseUserIdPipe) id: 'me' | number,
    @CurrentUser() user: Session,
  ): Promise<UserResponseDto> {
    const userId = id === 'me' ? user.id : id;
    return this.userService.getById(userId);
  }

  @ApiNoContentResponse({ description: 'Delete user' })
  @ApiUserIdParam()
  @Delete(':id')
  @UseGuards(CheckUserAccessGuard)
  async deleteUserById(
    @Param('id', ParseUserIdPipe) id: 'me' | number,
    @CurrentUser() user: Session,
  ): Promise<void> {
    await this.userService.deleteUser(id === 'me' ? user.id : id);
  }

  // ───────────────────────── SETS ─────────────────────────

  @ApiOkResponse({
    description: 'Get sets van user',
    type: SetListResponseDto,
    isArray: true,
  })
  @ApiUserIdParam()
  @Get(':id/sets')
  async getSets(@Param('id') id: string): Promise<SetListResponseDto> {
    const { collected, custom } = await this.userService.getAllSetsForUser(Number(id));
    const allSets: SetResponseDto[] = [
        ...(collected as unknown as SetResponseDto[]), 
        ...(custom as unknown as SetResponseDto[])
    ];
    return {
        users: allSets,
    };
  }

  @ApiOkResponse({
    description: 'Voeg set toe aan user',
    type: boolean,
  })
  @ApiUserIdParam()
  @ApiSetIdParam()
  @Post(':id/sets/:setId')
  async addSet(
    @Param('id') id: string,
    @Param('setId') setId: string,
  ): Promise<boolean>{
    return this.userService.addSetToUser(Number(id), Number(setId));
  }

  @ApiNoContentResponse({ description: 'Delete set van user' })
  @ApiUserIdParam()
  @ApiSetIdParam()
  @Delete(':id/sets/:setId')
  async removeSet(
    @Param('id') id: string,
    @Param('setId') setId: string,
  ): Promise<void> {
    await this.userService.removeSetFromUser(Number(id), Number(setId));
  }

  // ───────────────────────── WISHLIST ─────────────────────────

  @ApiOkResponse({
    description: 'Get wishlist',
    type: SetListResponseDto,
    isArray: true,
  })
  @ApiUserIdParam()
  @Get(':id/wishlist')
  async getWishlist(
    @Param('id') id: string,
    @CurrentUser() user: Session,
  ): Promise<(SetResponseDto| null)[]> {
    const userId = id === 'me' ? user.id : Number(id);
    return this.userService.getWishlist(userId);
  }

  @ApiOkResponse({
    description: 'Add set to wishlist',
    type: SetResponseDto,
  })
  @ApiUserIdParam()
  @ApiSetIdParam()
  @Post(':id/wishlist/:setId')
  async addToWishlist(
    @Param('id') id: string,
    @Param('setId') setId: string,
  ): Promise<boolean> {
    return this.userService.addToWishlist(Number(id), Number(setId));
  }

  @ApiNoContentResponse({ description: 'Remove set from wishlist' })
  @ApiUserIdParam()
  @ApiSetIdParam()
  @Delete(':id/wishlist/:setId')
  async removeFromWishlist(
    @Param('id') id: string,
    @Param('setId') setId: string,
  ): Promise<void> {
    await this.userService.removeFromWishlist(Number(id), Number(setId));
  }

  @ApiNoContentResponse({ description: 'Clear wishlist' })
  @ApiUserIdParam()
  @Delete(':id/wishlist')
  async clearWishlist(@Param('id') id: string): Promise<void> {
    await this.userService.clearWishlist(Number(id));
  }

  // ───────────────────────── CUSTOM SETS ─────────────────────────

  @ApiOkResponse({
  description: 'Get custom sets',
  type: CustomSetResponseDto,
  isArray: true,
})
@Get(':id/custom-sets')
async getCustomSets(
  @Param('id') id: string,
): Promise<CustomSetResponseDto[]> {
  return this.userService.getCustomSets(Number(id));
}


  @ApiOkResponse({
    description: 'Create custom set',
    type: CreateSetRequestDto,
  })
  @ApiUserIdParam()
  @Post(':id/custom-sets')
  async createCustomSet(
    @Param('id') id: string,
    @Body() dto: CreateSetRequestDto,
  ): Promise<CreateSetRequestDto> {
    return this.userService.createCustomSet(Number(id), dto);
  }

  @ApiOkResponse({
    description: 'Update custom set',
    type: UpdateSetRequestDto,
  })
  @ApiUserIdParam()
  @ApiSetIdParam()
  @Patch(':id/custom-sets/:setId')
  async updateCustomSet(
    @Param('id') id: string,
    @Param('setId') setId: string,
    @Body() dto: UpdateSetRequestDto,
  ): Promise<UpdateSetRequestDto> {
    return this.userService.updateCustomSet(Number(id), Number(setId), dto);
  }

  @ApiNoContentResponse({ description: 'Delete custom set' })
  @ApiUserIdParam()
  @ApiSetIdParam()
  @Delete(':id/custom-sets/:setId')
  async deleteCustomSet(
    @Param('id') id: string,
    @Param('setId') setId: string,
  ): Promise<void> {
    await this.userService.deleteCustomSet(Number(id), Number(setId));
  }
}
