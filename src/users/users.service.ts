import { Injectable } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dto/create-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    async create(createUserDto: CreateUserDto) {
        // const isAvailable = await this.prisma.user.findUnique({
        //     where: {
        //         email: createUserDto.email,
        //     },
        // });

        // if (isAvailable) {
        //     throw new Error('Email already used');
        // }

        return await this.prisma.user.create({ data: createUserDto });
    }

    async findAll() {
        // const users = await this.prisma.user.findMany({});

        return await this.prisma.user.findMany();
    }

    async findOne(id: string) {
        return await this.prisma.user.findUnique({
            where: {
                id,
            },
        });
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        return this.prisma.user.update({
            where: {
                id,
            },
            data: updateUserDto,
        });
    }

    async remove(id: string) {
        return await this.prisma.user.delete({
            where: {
                id,
            },
        });
    }
}
