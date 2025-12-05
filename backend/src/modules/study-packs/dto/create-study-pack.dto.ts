import { IsString, IsOptional, IsObject, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStudyPackDto {
    @ApiProperty({ example: 'Machine Learning' })
    @IsString()
    subject: string;

    @ApiPropertyOptional({ example: 'Neural Networks' })
    @IsString()
    @IsOptional()
    chapter?: string;

    @ApiPropertyOptional({ example: 'Artificial Intelligence' })
    @IsString()
    @IsOptional()
    speciality?: string;

    @ApiProperty({ example: 'en' })
    @IsString()
    language: string;

    @ApiPropertyOptional({ example: 'France' })
    @IsString()
    @IsOptional()
    country?: string;

    @ApiPropertyOptional({ example: 'MIT' })
    @IsString()
    @IsOptional()
    university?: string;

    @ApiProperty()
    @IsObject()
    targets: {
        summary?: { enabled: boolean; detailLevel: string; style: string };
        quizzes?: { enabled: boolean; count: number; difficulty: string };
        videos?: { enabled: boolean; count: number };
        projects?: { enabled: boolean; count: number };
        exams?: { enabled: boolean; count: number };
        roadmap?: { enabled: boolean };
    };

    @ApiPropertyOptional()
    @IsArray()
    @IsOptional()
    fileIds?: string[];
}
