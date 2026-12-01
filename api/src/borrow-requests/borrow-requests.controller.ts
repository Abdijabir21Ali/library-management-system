import { Controller, Post, Body, Patch, Param, UseGuards, Req, Get } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private readonly borrowRequestsService: BorrowRequestsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    return this.borrowRequestsService.create(req.user.userId, dto);
  }

  @Get('my-requests')
  @UseGuards(JwtAuthGuard)
  findMyRequests(@Req() req: any) {
    return this.borrowRequestsService.findAllForUser(req.user.userId);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.borrowRequestsService.updateStatus(Number(id), status);
  }
}
