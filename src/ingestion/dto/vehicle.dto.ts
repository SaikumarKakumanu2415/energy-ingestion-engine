// vehicle.dto.ts
import { Type } from 'class-transformer';
import { IsNumber, IsString, IsISO8601 } from 'class-validator';

export class VehicleTelemetryDto {
  @IsString()
  vehicleId!: string;

  @Type(() => Number)
  @IsNumber()
  soc!: number;

  @Type(() => Number)
  @IsNumber()
  kwhDeliveredDc!: number;

  @Type(() => Number)
  @IsNumber()
  batteryTemp!: number;

  @IsISO8601()
  timestamp!: string;
}
