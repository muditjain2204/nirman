import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";

export type EnquiryStatus = "new" | "in_review" | "quoted" | "active" | "completed";

export interface EnquiryRecord {
  id: string;
  referenceId: string;
  userId: string | null;
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  industry: string;
  requiredService: string;
  estimatedBudget: string;
  projectDescription: string;
  existingWebsite: string | null;
  status: EnquiryStatus;
  ownerReply: string | null;
  ownerSeenAt: string | null;
  createdAt: string;
}

export interface EnquiryTrackingSnapshot {
  referenceId: string;
  delivered: boolean;
  seen: boolean;
  status: EnquiryStatus;
  ownerReply: string | null;
  ownerSeenAt: string | null;
  createdAt: string;
}

export type PaymentStatus = "created" | "paid" | "failed";

export interface PaymentRecord {
  id: string;
  receipt: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  packageSlug: string;
  packageName: string;
  paymentType: string;
  amountPaise: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string | null;
  status: PaymentStatus;
  paidAt: string | null;
  createdAt: string;
}

let sharedPool: Pool | null = null;
let schemaReadyPromise: Promise<void> | null = null;

/**
 * Lazily returns a singleton Postgres pool attached to Vercel Fluid Compute lifecycle.
 * Avoids eagerly throwing when Next.js evaluates module scope during static builds.
 */
export function getPool(): Pool {
  if (!sharedPool) {
    const connectionString =
      process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? undefined;

    sharedPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 20_000,
    });

    attachDatabasePool(sharedPool);
  }
  return sharedPool;
}

/**
 * Ensures application tables and seen/reply columns exist in Neon Postgres.
 */
export async function ensureAgencySchema(): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      const pool = getPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS enquiries (
          id TEXT PRIMARY KEY,
          reference_id TEXT NOT NULL UNIQUE,
          user_id TEXT,
          full_name TEXT NOT NULL,
          business_name TEXT NOT NULL,
          email TEXT NOT NULL,
          whatsapp TEXT NOT NULL,
          industry TEXT NOT NULL,
          required_service TEXT NOT NULL,
          estimated_budget TEXT NOT NULL,
          project_description TEXT NOT NULL,
          existing_website TEXT,
          status TEXT NOT NULL DEFAULT 'new',
          owner_reply TEXT,
          owner_seen_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(
        `ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS owner_reply TEXT;`
      );
      await pool.query(
        `ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS owner_seen_at TIMESTAMPTZ;`
      );
      await pool.query(
        `CREATE INDEX IF NOT EXISTS enquiries_email_idx ON enquiries (LOWER(email));`
      );
      await pool.query(
        `CREATE INDEX IF NOT EXISTS enquiries_user_id_idx ON enquiries (user_id);`
      );
      await pool.query(`
        CREATE TABLE IF NOT EXISTS payments (
          id TEXT PRIMARY KEY,
          receipt TEXT NOT NULL UNIQUE,
          razorpay_order_id TEXT NOT NULL UNIQUE,
          razorpay_payment_id TEXT,
          razorpay_signature TEXT,
          package_slug TEXT NOT NULL,
          package_name TEXT NOT NULL,
          payment_type TEXT NOT NULL DEFAULT 'booking',
          amount_paise INTEGER NOT NULL,
          currency TEXT NOT NULL DEFAULT 'INR',
          customer_name TEXT NOT NULL,
          customer_email TEXT NOT NULL,
          customer_whatsapp TEXT,
          status TEXT NOT NULL DEFAULT 'created',
          paid_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(
        `CREATE INDEX IF NOT EXISTS payments_email_idx ON payments (LOWER(customer_email));`
      );
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

const AUTHORIZED_ADMIN_EMAILS: ReadonlySet<string> = new Set([
  "agency@nirmanstudio.app",
  "muditjain2204@gmail.com",
]);

export function isAdminAccount(user: {
  email?: string | null;
  role?: string | null;
}): boolean {
  if (!user.email) return false;
  return AUTHORIZED_ADMIN_EMAILS.has(user.email.trim().toLowerCase());
}

interface RawEnquiryRow {
  id: string;
  reference_id: string;
  user_id: string | null;
  full_name: string;
  business_name: string;
  email: string;
  whatsapp: string;
  industry: string;
  required_service: string;
  estimated_budget: string;
  project_description: string;
  existing_website: string | null;
  status: string;
  owner_reply: string | null;
  owner_seen_at: Date | string | null;
  created_at: Date | string;
}

function toIsoOrNull(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : String(value);
}

function mapEnquiryRow(row: RawEnquiryRow): EnquiryRecord {
  const createdAt =
    row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at);

  const validStatuses: EnquiryStatus[] = [
    "new",
    "in_review",
    "quoted",
    "active",
    "completed",
  ];
  const status = validStatuses.includes(row.status as EnquiryStatus)
    ? (row.status as EnquiryStatus)
    : "new";

  return {
    id: row.id,
    referenceId: row.reference_id,
    userId: row.user_id,
    fullName: row.full_name,
    businessName: row.business_name,
    email: row.email,
    whatsapp: row.whatsapp,
    industry: row.industry,
    requiredService: row.required_service,
    estimatedBudget: row.estimated_budget,
    projectDescription: row.project_description,
    existingWebsite: row.existing_website,
    status,
    ownerReply: row.owner_reply ?? null,
    ownerSeenAt: toIsoOrNull(row.owner_seen_at),
    createdAt,
  };
}

export async function insertEnquiry(input: {
  referenceId: string;
  userId?: string | null;
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  industry: string;
  requiredService: string;
  estimatedBudget: string;
  projectDescription: string;
  existingWebsite: string | null;
}): Promise<EnquiryRecord> {
  await ensureAgencySchema();
  const pool = getPool();
  const id = crypto.randomUUID();

  const { rows } = await pool.query<RawEnquiryRow>(
    `
      INSERT INTO enquiries (
        id,
        reference_id,
        user_id,
        full_name,
        business_name,
        email,
        whatsapp,
        industry,
        required_service,
        estimated_budget,
        project_description,
        existing_website
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `,
    [
      id,
      input.referenceId,
      input.userId ?? null,
      input.fullName,
      input.businessName,
      input.email,
      input.whatsapp,
      input.industry,
      input.requiredService,
      input.estimatedBudget,
      input.projectDescription,
      input.existingWebsite,
    ]
  );

  return mapEnquiryRow(rows[0]);
}

export async function listEnquiriesForPortal(user: {
  id: string;
  email: string;
  role?: string | null;
}): Promise<{ isAdmin: boolean; enquiries: EnquiryRecord[] }> {
  await ensureAgencySchema();
  const pool = getPool();
  const admin = isAdminAccount(user);

  const { rows } = admin
    ? await pool.query<RawEnquiryRow>(
        `SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 100`
      )
    : await pool.query<RawEnquiryRow>(
        `
          SELECT * FROM enquiries
          WHERE user_id = $1 OR LOWER(email) = LOWER($2)
          ORDER BY created_at DESC
          LIMIT 50
        `,
        [user.id, user.email]
      );

  return {
    isAdmin: admin,
    enquiries: rows.map(mapEnquiryRow),
  };
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: EnquiryStatus
): Promise<EnquiryRecord | null> {
  await ensureAgencySchema();
  const pool = getPool();
  const { rows } = await pool.query<RawEnquiryRow>(
    `
      UPDATE enquiries
      SET
        status = $2,
        owner_seen_at = CASE
          WHEN $2 <> 'new' THEN COALESCE(owner_seen_at, NOW())
          ELSE NULL
        END
      WHERE id = $1
      RETURNING *
    `,
    [enquiryId, status]
  );
  return rows[0] ? mapEnquiryRow(rows[0]) : null;
}

export async function replyToEnquiry(
  enquiryId: string,
  replyText: string
): Promise<EnquiryRecord | null> {
  await ensureAgencySchema();
  const pool = getPool();
  const { rows } = await pool.query<RawEnquiryRow>(
    `
      UPDATE enquiries
      SET
        owner_reply = $2,
        owner_seen_at = COALESCE(owner_seen_at, NOW()),
        status = CASE WHEN status = 'new' THEN 'in_review' ELSE status END
      WHERE id = $1
      RETURNING *
    `,
    [enquiryId, replyText]
  );
  return rows[0] ? mapEnquiryRow(rows[0]) : null;
}

export async function getEnquiryTrackingByReference(
  referenceId: string
): Promise<EnquiryTrackingSnapshot | null> {
  await ensureAgencySchema();
  const pool = getPool();
  const { rows } = await pool.query<
    Pick<
      RawEnquiryRow,
      "reference_id" | "status" | "owner_reply" | "owner_seen_at" | "created_at"
    >
  >(
    `
      SELECT reference_id, status, owner_reply, owner_seen_at, created_at
      FROM enquiries
      WHERE UPPER(reference_id) = UPPER($1)
      LIMIT 1
    `,
    [referenceId.trim()]
  );

  const row = rows[0];
  if (!row) return null;

  const validStatuses: EnquiryStatus[] = [
    "new",
    "in_review",
    "quoted",
    "active",
    "completed",
  ];
  const status = validStatuses.includes(row.status as EnquiryStatus)
    ? (row.status as EnquiryStatus)
    : "new";

  const seen = Boolean(row.owner_seen_at || status !== "new" || row.owner_reply);

  return {
    referenceId: row.reference_id,
    delivered: true,
    seen,
    status,
    ownerReply: row.owner_reply ?? null,
    ownerSeenAt: toIsoOrNull(row.owner_seen_at),
    createdAt:
      row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
  };
}

interface RawPaymentRow {
  id: string;
  receipt: string;
  razorpay_order_id: string;
  razorpay_payment_id: string | null;
  package_slug: string;
  package_name: string;
  payment_type: string;
  amount_paise: number;
  currency: string;
  customer_name: string;
  customer_email: string;
  customer_whatsapp: string | null;
  status: string;
  paid_at: Date | string | null;
  created_at: Date | string;
}

function mapPaymentRow(row: RawPaymentRow): PaymentRecord {
  const status: PaymentStatus =
    row.status === "paid" || row.status === "failed" ? row.status : "created";
  return {
    id: row.id,
    receipt: row.receipt,
    razorpayOrderId: row.razorpay_order_id,
    razorpayPaymentId: row.razorpay_payment_id,
    packageSlug: row.package_slug,
    packageName: row.package_name,
    paymentType: row.payment_type,
    amountPaise: Number(row.amount_paise),
    currency: row.currency,
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    customerWhatsapp: row.customer_whatsapp,
    status,
    paidAt: toIsoOrNull(row.paid_at),
    createdAt:
      row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
  };
}

export async function insertPaymentOrder(input: {
  receipt: string;
  razorpayOrderId: string;
  packageSlug: string;
  packageName: string;
  paymentType: string;
  amountPaise: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string | null;
}): Promise<PaymentRecord> {
  await ensureAgencySchema();
  const pool = getPool();
  const id = crypto.randomUUID();
  const { rows } = await pool.query<RawPaymentRow>(
    `
      INSERT INTO payments (
        id,
        receipt,
        razorpay_order_id,
        package_slug,
        package_name,
        payment_type,
        amount_paise,
        currency,
        customer_name,
        customer_email,
        customer_whatsapp
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `,
    [
      id,
      input.receipt,
      input.razorpayOrderId,
      input.packageSlug,
      input.packageName,
      input.paymentType,
      input.amountPaise,
      input.currency,
      input.customerName,
      input.customerEmail,
      input.customerWhatsapp,
    ]
  );
  return mapPaymentRow(rows[0]);
}

export async function markPaymentVerified(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string | null;
}): Promise<PaymentRecord | null> {
  await ensureAgencySchema();
  const pool = getPool();
  const { rows } = await pool.query<RawPaymentRow>(
    `
      UPDATE payments
      SET
        razorpay_payment_id = COALESCE(razorpay_payment_id, $2),
        razorpay_signature = COALESCE(razorpay_signature, $3),
        status = 'paid',
        paid_at = COALESCE(paid_at, NOW())
      WHERE razorpay_order_id = $1
      RETURNING *
    `,
    [input.razorpayOrderId, input.razorpayPaymentId, input.razorpaySignature]
  );
  return rows[0] ? mapPaymentRow(rows[0]) : null;
}

export async function markPaymentFailed(
  razorpayOrderId: string,
  razorpayPaymentId?: string | null
): Promise<void> {
  await ensureAgencySchema();
  const pool = getPool();
  await pool.query(
    `
      UPDATE payments
      SET
        razorpay_payment_id = COALESCE(razorpay_payment_id, $2),
        status = CASE WHEN status = 'paid' THEN 'paid' ELSE 'failed' END
      WHERE razorpay_order_id = $1
    `,
    [razorpayOrderId, razorpayPaymentId ?? null]
  );
}

export async function listPaymentsForPortal(user: {
  email: string;
  role?: string | null;
}): Promise<PaymentRecord[]> {
  await ensureAgencySchema();
  const pool = getPool();
  const admin = isAdminAccount(user);
  const { rows } = admin
    ? await pool.query<RawPaymentRow>(
        `SELECT * FROM payments ORDER BY created_at DESC LIMIT 100`
      )
    : await pool.query<RawPaymentRow>(
        `
          SELECT * FROM payments
          WHERE LOWER(customer_email) = LOWER($1)
          ORDER BY created_at DESC
          LIMIT 50
        `,
        [user.email]
      );
  return rows.map(mapPaymentRow);
}
