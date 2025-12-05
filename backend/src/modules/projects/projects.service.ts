import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, dto: CreateProjectDto) {
        return this.prisma.project.create({
            data: {
                userId,
                name: dto.name,
                description: dto.description,
                speciality: dto.speciality,
                tags: dto.tags || [],
            },
        });
    }

    async findAll(userId: string, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [projects, total] = await Promise.all([
            this.prisma.project.findMany({
                where: { userId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    items: true,
                    _count: {
                        select: { items: true },
                    },
                },
            }),
            this.prisma.project.count({ where: { userId } }),
        ]);

        return {
            data: projects,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string, userId: string) {
        const project = await this.prisma.project.findFirst({
            where: { id, userId },
            include: {
                items: {
                    include: {
                        studyPack: true,
                    },
                },
            },
        });

        if (!project) {
            throw new NotFoundException(`Project with ID ${id} not found`);
        }

        return project;
    }

    async update(id: string, userId: string, dto: UpdateProjectDto) {
        // Verify ownership
        await this.findOne(id, userId);

        return this.prisma.project.update({
            where: { id },
            data: {
                ...dto,
            },
        });
    }

    async remove(id: string, userId: string) {
        const result = await this.prisma.project.deleteMany({
            where: { id, userId },
        });

        if (result.count === 0) {
            throw new NotFoundException(`Project with ID ${id} not found`);
        }

        return { success: true };
    }
}
