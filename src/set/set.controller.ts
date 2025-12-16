import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Post, Query } from '@nestjs/common';
import { CreateSetRequestDto, SetListResponseDto, SetResponseDto } from "./set.dto";
import { PaginationQuery } from "../common/common.dto";
import { SetService } from './set.service';
import { ApiTags, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';

@ApiTags('sets')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Unauthorized - you need to be signed in',
})
@Controller('sets')
export class SetController {
    constructor(private readonly setService: SetService) {}

    @ApiResponse({
    status: 200,
    description: 'Get alle sets',
    type: SetListResponseDto,
    })
    getAllSets(@Query() paginationQuery: PaginationQuery) {
        return this.setService.getAllSets();
    }

    @ApiResponse({
  status: 200,
  description: 'Get set volgens ID',
  type: SetResponseDto,
})
@ApiResponse({
  status: 404,
  description: 'Set niet gevonden',
})
@ApiResponse({
  status: 401,
  description: 'Unauthorized - je moet ingelogd zijn',
})
    @Get(':id')
    getSetById(@Param('id') id:string): Promise<SetResponseDto> {
        return this.setService.getSetById(Number(id));
    }

    @ApiResponse({
    status: 201,
    description: 'Create set',
    type: SetResponseDto,
    })
    @ApiResponse({
    status: 400,
    description: 'Ongeldige invoerdata',
    })
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createSet(@Body() createSetDto: CreateSetRequestDto): Promise<SetResponseDto> {
        return this.setService.createSet(createSetDto);
    }

    @ApiResponse({
  status: 204,
  description: 'Delete set',
})
    @Delete(':id')
    deleteById(@Param('id') id: string): { message: string } {
        const deleted = this.setService.deleteSet(Number(id));

        if (!deleted) {
        throw new NotFoundException('Set niet gevonden');
        }

        return { message: `Set met id ${id} is verwijderd.` };
    }
}
