/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';

export interface PerformanceRow {
  total_dc: string | null;
  total_ac: string | null;
  avg_battery_temp: string | null;
  efficiency: string | null;
}

export interface MeterAnalyticsResponse {
  meterId: string;
  latest: {
    kwhConsumedAc: number;
    voltage: number;
    timestamp: string;
  };
}

@Injectable()
export class AnalyticsService {
  constructor(@Inject('PG_POOL') private readonly db: Pool) {}

  async getPerformance(vehicleId: string): Promise<PerformanceRow | null> {
    const result = await this.db.query<PerformanceRow>(
      `
      SELECT
        SUM(vh.kwh_delivered_dc) AS total_dc,
        SUM(mh.kwh_consumed_ac) AS total_ac,
        AVG(vh.battery_temp) AS avg_battery_temp,
        CASE
          WHEN SUM(mh.kwh_consumed_ac) = 0 THEN 0
          ELSE SUM(vh.kwh_delivered_dc) / SUM(mh.kwh_consumed_ac)
        END AS efficiency
      FROM vehicle_history vh
      JOIN meter_history mh
        ON vh.timestamp = mh.timestamp
      WHERE vh.vehicle_id = $1
        AND vh.timestamp >= NOW() - INTERVAL '24 hours'
      `,
      [vehicleId],
    );

    return result.rows[0] ?? null;
  }

  async getMeterAnalytics(meterId: string): Promise<MeterAnalyticsResponse> {
    const result = await this.db.query(
      `SELECT kwh_consumed_ac, voltage, timestamp
       FROM meter_live
       WHERE meter_id = $1`,
      [meterId],
    );

    if (result.rowCount === 0) {
      throw new NotFoundException(`Meter ${meterId} not found`);
    }

    const row = result.rows[0] as {
      kwh_consumed_ac: string;
      voltage: string;
      timestamp: Date;
    };

    return {
      meterId,
      latest: {
        kwhConsumedAc: Number(row.kwh_consumed_ac),
        voltage: Number(row.voltage),
        timestamp: row.timestamp.toISOString(),
      },
    };
  }
}
