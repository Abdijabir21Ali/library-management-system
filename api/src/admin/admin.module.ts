import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { BorrowRequestsModule } from '../borrow-requests/borrow-requests.module';

@Module({
  imports: [BorrowRequestsModule],
  controllers: [AdminController],
})
export class AdminModule {}