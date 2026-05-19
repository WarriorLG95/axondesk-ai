import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

interface CreateAuditLogDto {
  userId?: string;
  action: string;
  entityType: string;
  entityId: string;
  oldValues?: Prisma.InputJsonValue;
  newValues?: Prisma.InputJsonValue;
  ipAddress?: string;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateAuditLogDto) {
    try {
      const log = await this.prisma.auditLog.create({
        data: {
          user_id: data.userId,
          action: data.action,
          entity_type: data.entityType,
          entity_id: data.entityId,
          old_values: data.oldValues ?? Prisma.JsonNull,
          new_values: data.newValues ?? Prisma.JsonNull,
          ip_address: data.ipAddress,
        },
      });
      return log;
    } catch (error) {
      this.logger.error('Failed to create audit log', error);
      // We don't throw here to avoid interrupting the main flow
    }
  }
}
