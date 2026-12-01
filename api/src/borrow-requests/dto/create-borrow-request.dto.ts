import { IsInt, IsString, IsNotEmpty } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsString()
  @IsNotEmpty()
  bookTitle: string;

  @IsString()
  @IsNotEmpty()
  bookAuthor: string;
}
