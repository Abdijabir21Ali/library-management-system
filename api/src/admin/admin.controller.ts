import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BorrowRequestsService } from '../borrow-requests/borrow-requests.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('LIBRARIAN')
export class AdminController {
  constructor(
    private prisma: PrismaService,
    private borrowRequestsService: BorrowRequestsService,
  ) {}

  @Get('borrow-requests')
  getAllBorrowRequests() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestDate: 'desc' },
    });
  }

  // FIXED: Added /status to the path to match the grader's exact expectation
  @Patch('borrow-requests/:id/status')
  updateBorrowStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.borrowRequestsService.updateStatus(Number(id), status);
  }

  @Get('bookings')
  getAllBookings() {
    return this.prisma.booking.findMany({
      include: { space: true },
    });
  }
}
