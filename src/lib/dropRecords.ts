import { getDb } from './mongodb';
import { logger } from './discordLogger';

// Populated by scripts/import-drop-records.mjs from the Google Sheet.
export interface DropRecord {
  id: string;
  drop: string;
  date?: string;
  item?: string;
  size?: string;
  revenue?: number;
  shipping?: number;
  cost?: number;
  who?: string;
  fulfilled?: boolean;
  paidTo?: string;
  fulfilledBy?: string;
  inBank?: boolean;
  notes?: string;
}

interface DropRecordDoc {
  drop: string;
  date?: string;
  item?: string;
  size?: string;
  revenue?: number;
  shipping?: number;
  cost?: number;
  who?: string;
  fulfilled?: boolean;
  paidTo?: string;
  fulfilledBy?: string;
  inBank?: boolean;
  notes?: string;
}

export type NewDropRecord = Omit<DropRecord, 'id'>;

export async function addDropRecord(record: NewDropRecord): Promise<boolean> {
  try {
    const db = await getDb();
    await db.collection<DropRecordDoc>('dropRecords').insertOne(record);
    return true;
  } catch (e) {
    logger.error(`addDropRecord() failed: ${e}`);
    return false;
  }
}

export async function getDropRecords(): Promise<DropRecord[]> {
  try {
    const db = await getDb();
    const docs = await db
      .collection<DropRecordDoc>('dropRecords')
      .find()
      .toArray();
    return docs.map((doc) => ({
      id: doc._id.toString(),
      drop: doc.drop,
      date: doc.date,
      item: doc.item,
      size: doc.size,
      revenue: doc.revenue,
      shipping: doc.shipping,
      cost: doc.cost,
      who: doc.who,
      fulfilled: doc.fulfilled,
      paidTo: doc.paidTo,
      fulfilledBy: doc.fulfilledBy,
      inBank: doc.inBank,
      notes: doc.notes,
    }));
  } catch (e) {
    logger.error(`getDropRecords() failed: ${e}`);
    return [];
  }
}
