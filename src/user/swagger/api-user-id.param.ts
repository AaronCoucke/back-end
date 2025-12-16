import { ApiParam } from '@nestjs/swagger';

export const ApiUserIdParam = () =>
  ApiParam({
    name: 'id',
    required: true,
    description: 'User ID of "me"',
    schema: {
      oneOf: [
        { type: 'number', example: 1 },
        { type: 'string', example: 'me' },
      ],
    },
  });
