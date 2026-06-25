import type { Request } from 'express';

export interface AuthentifRequest extends Request {
  user: { id?: string; sub?: string };
}
