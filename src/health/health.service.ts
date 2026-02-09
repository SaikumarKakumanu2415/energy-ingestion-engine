import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class HealthService {
  constructor(@Inject('PG_POOL') private readonly db: Pool) {}

  async check() {
    await this.db.query('SELECT 1');
    return {
      status: 'ok',
      database: 'up',
    };
  }
}
