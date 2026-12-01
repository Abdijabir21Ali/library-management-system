import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        bookTitle: dto.bookTitle,
        bookAuthor: dto.bookAuthor,
        status: 'REQUESTED',
      },
    });
  }

  async findAllForUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { requestDate: 'desc' },
    });
  }

  async updateStatus(id: number, status: string) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Request not found');

    let fineAmount = request.fineAmount;
    
    // Auto-calculate fine if returning late
    if (status === 'RETURNED' && request.dueDate) {
      fineAmount = calculateFine(request.dueDate, new Date());
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { 
        status: status as any,
        returnDate: status === 'RETURNED' ? new Date() : null,
        fineAmount,
      },
    });
  }
}
