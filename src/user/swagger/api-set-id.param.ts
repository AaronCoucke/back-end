import { ApiParam } from '@nestjs/swagger';

export const ApiSetIdParam = () =>
  ApiParam({
    name: 'setId',
    required: true,
    description: 'Set ID',
    schema: { type: 'number', example: 42 },
  });
