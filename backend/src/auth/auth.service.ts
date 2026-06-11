import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { User, UserStatus } from '../users/entities/user.entity';

export interface JwtPayload {
  sub: string;
  username: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Register new user
   */
  async register(registerDto: RegisterDto): Promise<AuthResponse> {
    // Create user
    const user = await this.usersService.create({
      ...registerDto,
      role: registerDto.role || 'student',
    });

    // Generate JWT token
    const accessToken = await this.generateToken(user);

    return {
      user,
      accessToken,
    };
  }

  /**
   * Login user
   */
  async login(loginDto: LoginDto): Promise<AuthResponse> {
    // Find user by username, email or phone
    const user = await this.findUserByCredentials(
      loginDto.usernameOrEmailOrPhone,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if user is active
    if (user.status !== UserStatus.ACTIVE && user.status !== UserStatus.PENDING) {
      throw new UnauthorizedException('Account is suspended or inactive');
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(loginDto.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last login
    await this.usersService.updateLastLogin(user.id);

    // Generate JWT token
    const accessToken = await this.generateToken(user);

    return {
      user,
      accessToken,
    };
  }

  /**
   * Validate user by ID (for JWT strategy)
   */
  async validateUser(userId: string): Promise<User> {
    const user = await this.usersService.findOne(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (user.status !== UserStatus.ACTIVE && user.status !== UserStatus.PENDING) {
      throw new UnauthorizedException('Account is suspended or inactive');
    }

    return user;
  }

  /**
   * Generate JWT token
   */
  private async generateToken(user: User): Promise<string> {
    const payload: JwtPayload = {
      sub: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    return this.jwtService.sign(payload);
  }

  /**
   * Find user by username, email or phone
   */
  private async findUserByCredentials(credential: string): Promise<User | null> {
    // Try to find by email
    if (credential.includes('@')) {
      return this.usersService.findByEmail(credential);
    }

    // Try to find by phone
    if (credential.startsWith('+998')) {
      return this.usersService.findByPhone(credential);
    }

    // Try to find by username
    return this.usersService.findByUsername(credential);
  }

  /**
   * Verify JWT token
   */
  async verifyToken(token: string): Promise<JwtPayload> {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  /**
   * Refresh token
   */
  async refreshToken(userId: string): Promise<string> {
    const user = await this.usersService.findOne(userId);
    return this.generateToken(user);
  }
}
