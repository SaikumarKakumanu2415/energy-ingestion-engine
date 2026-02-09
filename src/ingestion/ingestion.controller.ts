// ingestion.controller.ts
import { Body, Controller, Post } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { MeterTelemetryDto } from './dto/meter.dto';
import { VehicleTelemetryDto } from './dto/vehicle.dto';

@Controller('/v1/ingest')
export class IngestionController {
  constructor(private readonly service: IngestionService) {}

  @Post('/meter')
  ingestMeter(@Body() dto: MeterTelemetryDto) {
    return this.service.ingestMeter(dto);
  }

  @Post('/vehicle')
  ingestVehicle(@Body() dto: VehicleTelemetryDto) {
    return this.service.ingestVehicle(dto);
  }
}
