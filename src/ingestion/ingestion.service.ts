/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
 
 
import { Inject, Injectable } from '@nestjs/common';
import { Pool, PoolClient } from 'pg';
import { MeterTelemetryDto } from './dto/meter.dto';
import { VehicleTelemetryDto } from './dto/vehicle.dto';

@Injectable()
export class IngestionService {
    constructor(@Inject('PG_POOL') private readonly db: Pool) { }

    async ingestMeter(dto: MeterTelemetryDto): Promise<void> {
        const client: PoolClient = await this.db.connect();

        try {
            await client.query('BEGIN');

            await client.query(
                `INSERT INTO meter_history
         (meter_id, kwh_consumed_ac, voltage, timestamp)
         VALUES ($1, $2, $3, $4)`,
                [dto.meterId, dto.kwhConsumedAc, dto.voltage, dto.timestamp],
            );

            await client.query(
                `INSERT INTO meter_live
         (meter_id, kwh_consumed_ac, voltage, timestamp)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (meter_id)
         DO UPDATE SET
           kwh_consumed_ac = EXCLUDED.kwh_consumed_ac,
           voltage = EXCLUDED.voltage,
           timestamp = EXCLUDED.timestamp`,
                [dto.meterId, dto.kwhConsumedAc, dto.voltage, dto.timestamp],
            );

            await client.query('COMMIT');
        } catch (error: unknown) {
            await client.query('ROLLBACK');
            if (error instanceof Error) {
                throw error;
            }
            throw new Error('Unknown database error');
        } finally {
            client.release();
        }
    }

    async ingestVehicle(dto: VehicleTelemetryDto): Promise<void> {
        const client: PoolClient = await this.db.connect();

        try {
            await client.query('BEGIN');

            await client.query(
                `INSERT INTO vehicle_history
         (vehicle_id, soc, kwh_delivered_dc, battery_temp, timestamp)
         VALUES ($1, $2, $3, $4, $5)`,
                [
                    dto.vehicleId,
                    dto.soc,
                    dto.kwhDeliveredDc,
                    dto.batteryTemp,
                    dto.timestamp,
                ],
            );

            await client.query(
                `INSERT INTO vehicle_live
         (vehicle_id, soc, kwh_delivered_dc, battery_temp, timestamp)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (vehicle_id)
         DO UPDATE SET
           soc = EXCLUDED.soc,
           kwh_delivered_dc = EXCLUDED.kwh_delivered_dc,
           battery_temp = EXCLUDED.battery_temp,
           timestamp = EXCLUDED.timestamp`,
                [
                    dto.vehicleId,
                    dto.soc,
                    dto.kwhDeliveredDc,
                    dto.batteryTemp,
                    dto.timestamp,
                ],
            );

            await client.query('COMMIT');
        } catch (e) {
            await client.query('ROLLBACK');
            throw e;
        } finally {
            client.release();
        }
    }
}
