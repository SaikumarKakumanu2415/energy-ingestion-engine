// meter.dto.ts
import { Type } from 'class-transformer';
import { IsNumber, IsString, IsISO8601 } from 'class-validator';

export class MeterTelemetryDto {
  @IsString()
  meterId!: string;

  @Type(() => Number)
  @IsNumber()
  kwhConsumedAc!: number;

  @Type(() => Number)
  @IsNumber()
  voltage!: number;

  @IsISO8601()
  timestamp!: string;
}
