import { ApiProperty } from '@nestjs/swagger';

export class UserView {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty()
  firstName!: string;

  @ApiProperty()
  lastName!: string;
}

export class RefreshResponse {
  @ApiProperty({ description: 'Access token, HMAC-SHA256 signed by JWT_SECRET' })
  accessToken!: string;

  @ApiProperty({ description: 'New refresh token; the previous one is invalidated' })
  refreshToken!: string;

  @ApiProperty({ description: 'Access token lifetime in seconds' })
  accessExpiresIn!: number;

  @ApiProperty({ description: 'Refresh token lifetime in seconds' })
  refreshExpiresIn!: number;
}

export class LoginResponse extends RefreshResponse {
  @ApiProperty({ type: UserView })
  user!: UserView;
}

export class MeResponse {
  @ApiProperty({ type: UserView })
  user!: UserView;
}

export class ErrorResponse {
  @ApiProperty()
  statusCode!: number;

  @ApiProperty()
  message!: string;

  @ApiProperty()
  error!: string;
}
