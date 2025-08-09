import { Controller, Post, Body, Get, Param, Patch } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Controller('user')
export class UserController {
    userModel: any;
    constructor(private readonly userService: UserService) { }

    @Post()
    async create(
        @Body()
        user: createUserDto) {

        return this.userService.create(user);
    }
    @Get()
    async findAll() {
        return await this.userService.findAll()
    }

    @Patch(':id')
    async update(
        @Param('id')
        id: string,
        @Body()
        user: UpdateUserDto) 
        {
        return await this.userService.update(id, user);
    }

}

