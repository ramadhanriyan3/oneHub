import {
    Injectable,
    UnauthorizedException,
    ConflictException,
    BadRequestException,
} from '@nestjs/common';
import { hash, verify } from 'argon2';
import { CreateAuthDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) {}

    async signup(dto: CreateAuthDto) {
        const confirmedPassword = dto.password === dto.confirmPassword;

        if (!confirmedPassword) {
            throw new BadRequestException('Your password do not same');
        }

        const isUsed = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        if (isUsed) {
            throw new ConflictException('Your email has been registered');
        }

        const hashedPassword = await hash(dto.password);

        return this.prisma.user.create({
            data: {
                email: dto.email,
                password: hashedPassword,
            },
            select: {
                id: true,
                email: true,
                createdAt: true,
            },
        });
    }

    async signin(dto: CreateAuthDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email,
            },
        });

        if (!user) {
            throw new UnauthorizedException('Your email is not registered');
        }

        const verifiedPassword = await verify(user.password, dto.password);

        if (!verifiedPassword) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return user;
    }
}
