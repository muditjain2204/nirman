import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";
import {
  ALL_SEED_FEATURES,
  type BuilderProjectType,
  type CustomBuildFeature,
  type PreviewKey,
  type QuotationProjectType,
  type QuotationStatus,
} from "@/data/custom-build-catalog";
import type {
  AdditionalChargeLine,
  CustomFeatureLine,
  SelectedFeatureSnapshot,
} from "@/lib/custom-build-pricing";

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
      await pool.query(`
        CREATE TABLE IF NOT EXISTS custom_build_features (
          id TEXT PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          project_type TEXT NOT NULL,
          category_id TEXT NOT NULL,
          category_name TEXT NOT NULL,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          min_price INTEGER NOT NULL,
          max_price INTEGER NOT NULL,
          default_price INTEGER NOT NULL,
          is_open_ended BOOLEAN NOT NULL DEFAULT FALSE,
          image_url TEXT,
          preview_key TEXT NOT NULL,
          is_optional BOOLEAN NOT NULL DEFAULT FALSE,
          is_active BOOLEAN NOT NULL DEFAULT TRUE,
          sort_order INTEGER NOT NULL DEFAULT 0,
          shared_group TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(
        `CREATE INDEX IF NOT EXISTS custom_build_features_type_idx ON custom_build_features (project_type, sort_order);`
      );
      await pool.query(`
        CREATE TABLE IF NOT EXISTS custom_quotations (
          id TEXT PRIMARY KEY,
          reference_id TEXT NOT NULL UNIQUE,
          user_id TEXT,
          client_name TEXT NOT NULL,
          business_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          whatsapp TEXT NOT NULL,
          client_email TEXT NOT NULL,
          business_category TEXT NOT NULL,
          project_type TEXT NOT NULL,
          special_requirements TEXT NOT NULL DEFAULT '',
          approx_budget TEXT NOT NULL DEFAULT '',
          preferred_timeline TEXT NOT NULL DEFAULT '',
          selected_items JSONB NOT NULL DEFAULT '[]'::jsonb,
          custom_features JSONB NOT NULL DEFAULT '[]'::jsonb,
          additional_charges JSONB NOT NULL DEFAULT '[]'::jsonb,
          website_subtotal_inr INTEGER NOT NULL DEFAULT 0,
          mobile_subtotal_inr INTEGER NOT NULL DEFAULT 0,
          shared_deduction_inr INTEGER NOT NULL DEFAULT 0,
          development_subtotal_inr INTEGER NOT NULL DEFAULT 0,
          custom_features_total_inr INTEGER NOT NULL DEFAULT 0,
          additional_charges_total_inr INTEGER NOT NULL DEFAULT 0,
          discount_inr INTEGER NOT NULL DEFAULT 0,
          discount_label TEXT,
          final_total_inr INTEGER NOT NULL DEFAULT 0,
          status TEXT NOT NULL DEFAULT 'sent',
          created_by_admin BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(
        `CREATE INDEX IF NOT EXISTS custom_quotations_email_idx ON custom_quotations (LOWER(client_email));`
      );
      await pool.query(
        `CREATE INDEX IF NOT EXISTS custom_quotations_status_idx ON custom_quotations (status, created_at DESC);`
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

/* ============================================================================
 * Custom Build Feature Catalogue & Saved Quotations
 * ============================================================================ */

export interface CustomQuotationRecord {
  id: string;
  referenceId: string;
  userId: string | null;
  clientName: string;
  businessName: string;
  phone: string;
  whatsapp: string;
  clientEmail: string;
  businessCategory: string;
  projectType: QuotationProjectType;
  specialRequirements: string;
  approxBudget: string;
  preferredTimeline: string;
  selectedItems: SelectedFeatureSnapshot[];
  customFeatures: CustomFeatureLine[];
  additionalCharges: AdditionalChargeLine[];
  websiteSubtotalInr: number;
  mobileSubtotalInr: number;
  sharedDeductionInr: number;
  developmentSubtotalInr: number;
  customFeaturesTotalInr: number;
  additionalChargesTotalInr: number;
  discountInr: number;
  discountLabel: string | null;
  finalTotalInr: number;
  status: QuotationStatus;
  createdByAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

interface RawCustomFeatureRow {
  id: string;
  slug: string;
  project_type: string;
  category_id: string;
  category_name: string;
  name: string;
  description: string;
  min_price: number;
  max_price: number;
  default_price: number;
  is_open_ended: boolean;
  image_url: string | null;
  preview_key: string;
  is_optional: boolean;
  is_active: boolean;
  sort_order: number;
  shared_group: string | null;
}

function mapCustomFeatureRow(row: RawCustomFeatureRow): CustomBuildFeature {
  const projectType: BuilderProjectType =
    row.project_type === "mobile_app" ? "mobile_app" : "website";
  return {
    id: row.id,
    slug: row.slug,
    projectType,
    categoryId: row.category_id,
    categoryName: row.category_name,
    name: row.name,
    description: row.description,
    minPrice: Number(row.min_price),
    maxPrice: Number(row.max_price),
    defaultPrice: Number(row.default_price),
    isOpenEnded: Boolean(row.is_open_ended),
    imageUrl: row.image_url ?? null,
    previewKey: row.preview_key as PreviewKey,
    isOptional: Boolean(row.is_optional),
    isActive: Boolean(row.is_active),
    sortOrder: Number(row.sort_order),
    sharedGroup: row.shared_group ?? null,
  };
}

let seedFeaturesPromise: Promise<void> | null = null;

async function seedCustomBuildFeaturesIfEmpty(): Promise<void> {
  if (seedFeaturesPromise) return seedFeaturesPromise;
  seedFeaturesPromise = (async () => {
    const pool = getPool();
    const { rows } = await pool.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM custom_build_features`
    );
    const count = Number(rows[0]?.count ?? "0");
    if (count > 0) return;

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      for (const f of ALL_SEED_FEATURES) {
        await client.query(
          `
            INSERT INTO custom_build_features (
              id, slug, project_type, category_id, category_name, name, description,
              min_price, max_price, default_price, is_open_ended, image_url,
              preview_key, is_optional, is_active, sort_order, shared_group
            )
            VALUES (
              $1, $2, $3, $4, $5, $6, $7,
              $8, $9, $10, $11, $12,
              $13, $14, $15, $16, $17
            )
            ON CONFLICT (id) DO NOTHING
          `,
          [
            f.id,
            f.slug,
            f.projectType,
            f.categoryId,
            f.categoryName,
            f.name,
            f.description,
            f.minPrice,
            f.maxPrice,
            f.defaultPrice,
            Boolean(f.isOpenEnded),
            f.imageUrl ?? null,
            f.previewKey,
            Boolean(f.isOptional),
            Boolean(f.isActive),
            f.sortOrder,
            f.sharedGroup ?? null,
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  })().catch((err) => {
    seedFeaturesPromise = null;
    throw err;
  });
  return seedFeaturesPromise;
}

export async function listCustomBuildFeatures(options?: {
  includeInactive?: boolean;
}): Promise<{ source: "database" | "seed_fallback"; features: CustomBuildFeature[] }> {
  const hasDbUrl = Boolean(process.env.DATABASE_URL ?? process.env.POSTGRES_URL);
  if (!hasDbUrl) {
    return {
      source: "seed_fallback",
      features: options?.includeInactive
        ? ALL_SEED_FEATURES
        : ALL_SEED_FEATURES.filter((f) => f.isActive),
    };
  }

  try {
    await ensureAgencySchema();
    await seedCustomBuildFeaturesIfEmpty();
    const pool = getPool();
    const { rows } = options?.includeInactive
      ? await pool.query<RawCustomFeatureRow>(
          `SELECT * FROM custom_build_features ORDER BY project_type DESC, sort_order ASC, name ASC`
        )
      : await pool.query<RawCustomFeatureRow>(
          `SELECT * FROM custom_build_features WHERE is_active = TRUE ORDER BY project_type DESC, sort_order ASC, name ASC`
        );

    return {
      source: "database",
      features: rows.map(mapCustomFeatureRow),
    };
  } catch (err) {
    console.warn("Falling back to static custom-build seed catalogue:", err);
    return {
      source: "seed_fallback",
      features: options?.includeInactive
        ? ALL_SEED_FEATURES
        : ALL_SEED_FEATURES.filter((f) => f.isActive),
    };
  }
}

export async function createCustomBuildFeature(input: {
  projectType: BuilderProjectType;
  categoryId: string;
  categoryName: string;
  name: string;
  description: string;
  minPrice: number;
  maxPrice: number;
  defaultPrice: number;
  isOpenEnded?: boolean;
  imageUrl?: string | null;
  previewKey: PreviewKey;
  isOptional?: boolean;
  isActive?: boolean;
  sortOrder?: number;
  sharedGroup?: string | null;
}): Promise<CustomBuildFeature> {
  await ensureAgencySchema();
  await seedCustomBuildFeaturesIfEmpty();
  const pool = getPool();
  const baseSlug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
  const prefix = input.projectType === "website" ? "web" : "app";
  const uniqueSuffix = crypto.randomUUID().slice(0, 6);
  const id = `${prefix}-custom-${baseSlug || "feature"}-${uniqueSuffix}`;
  const slug = id;

  const { rows } = await pool.query<RawCustomFeatureRow>(
    `
      INSERT INTO custom_build_features (
        id, slug, project_type, category_id, category_name, name, description,
        min_price, max_price, default_price, is_open_ended, image_url,
        preview_key, is_optional, is_active, sort_order, shared_group
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12,
        $13, $14, $15, $16, $17
      )
      RETURNING *
    `,
    [
      id,
      slug,
      input.projectType,
      input.categoryId,
      input.categoryName,
      input.name,
      input.description,
      input.minPrice,
      input.maxPrice,
      input.defaultPrice,
      Boolean(input.isOpenEnded),
      input.imageUrl ?? null,
      input.previewKey,
      Boolean(input.isOptional),
      input.isActive ?? true,
      input.sortOrder ?? 999,
      input.sharedGroup ?? null,
    ]
  );

  return mapCustomFeatureRow(rows[0]);
}

export async function updateCustomBuildFeature(
  id: string,
  patch: Partial<{
    categoryId: string;
    categoryName: string;
    name: string;
    description: string;
    minPrice: number;
    maxPrice: number;
    defaultPrice: number;
    isOpenEnded: boolean;
    imageUrl: string | null;
    previewKey: PreviewKey;
    isOptional: boolean;
    isActive: boolean;
    sortOrder: number;
    sharedGroup: string | null;
  }>
): Promise<CustomBuildFeature | null> {
  await ensureAgencySchema();
  await seedCustomBuildFeaturesIfEmpty();
  const pool = getPool();

  const fieldMap: Array<[keyof typeof patch, string]> = [
    ["categoryId", "category_id"],
    ["categoryName", "category_name"],
    ["name", "name"],
    ["description", "description"],
    ["minPrice", "min_price"],
    ["maxPrice", "max_price"],
    ["defaultPrice", "default_price"],
    ["isOpenEnded", "is_open_ended"],
    ["imageUrl", "image_url"],
    ["previewKey", "preview_key"],
    ["isOptional", "is_optional"],
    ["isActive", "is_active"],
    ["sortOrder", "sort_order"],
    ["sharedGroup", "shared_group"],
  ];

  const sets: string[] = [];
  const values: unknown[] = [];

  for (const [key, column] of fieldMap) {
    if (patch[key] !== undefined) {
      values.push(patch[key]);
      sets.push(`${column} = $${values.length}`);
    }
  }

  if (sets.length === 0) {
    const { rows } = await pool.query<RawCustomFeatureRow>(
      `SELECT * FROM custom_build_features WHERE id = $1 LIMIT 1`,
      [id]
    );
    return rows[0] ? mapCustomFeatureRow(rows[0]) : null;
  }

  sets.push(`updated_at = NOW()`);
  values.push(id);

  const { rows } = await pool.query<RawCustomFeatureRow>(
    `UPDATE custom_build_features SET ${sets.join(", ")} WHERE id = $${values.length} RETURNING *`,
    values
  );
  return rows[0] ? mapCustomFeatureRow(rows[0]) : null;
}

export async function deleteCustomBuildFeature(id: string): Promise<boolean> {
  await ensureAgencySchema();
  await seedCustomBuildFeaturesIfEmpty();
  const pool = getPool();
  const { rowCount } = await pool.query(
    `DELETE FROM custom_build_features WHERE id = $1`,
    [id]
  );
  return (rowCount ?? 0) > 0;
}

interface RawCustomQuotationRow {
  id: string;
  reference_id: string;
  user_id: string | null;
  client_name: string;
  business_name: string;
  phone: string;
  whatsapp: string;
  client_email: string;
  business_category: string;
  project_type: string;
  special_requirements: string;
  approx_budget: string;
  preferred_timeline: string;
  selected_items: SelectedFeatureSnapshot[];
  custom_features: CustomFeatureLine[];
  additional_charges: AdditionalChargeLine[];
  website_subtotal_inr: number;
  mobile_subtotal_inr: number;
  shared_deduction_inr: number;
  development_subtotal_inr: number;
  custom_features_total_inr: number;
  additional_charges_total_inr: number;
  discount_inr: number;
  discount_label: string | null;
  final_total_inr: number;
  status: string;
  created_by_admin: boolean;
  created_at: Date | string;
  updated_at: Date | string;
}

const VALID_QUOTATION_STATUSES: ReadonlySet<QuotationStatus> = new Set([
  "draft",
  "sent",
  "negotiation",
  "approved",
  "rejected",
  "converted_to_project",
]);

function mapCustomQuotationRow(row: RawCustomQuotationRow): CustomQuotationRecord {
  const projectType: QuotationProjectType =
    row.project_type === "website" || row.project_type === "mobile_app"
      ? row.project_type
      : "combined";
  const status: QuotationStatus = VALID_QUOTATION_STATUSES.has(
    row.status as QuotationStatus
  )
    ? (row.status as QuotationStatus)
    : "sent";

  return {
    id: row.id,
    referenceId: row.reference_id,
    userId: row.user_id,
    clientName: row.client_name,
    businessName: row.business_name,
    phone: row.phone,
    whatsapp: row.whatsapp,
    clientEmail: row.client_email,
    businessCategory: row.business_category,
    projectType,
    specialRequirements: row.special_requirements,
    approxBudget: row.approx_budget,
    preferredTimeline: row.preferred_timeline,
    selectedItems: Array.isArray(row.selected_items) ? row.selected_items : [],
    customFeatures: Array.isArray(row.custom_features) ? row.custom_features : [],
    additionalCharges: Array.isArray(row.additional_charges)
      ? row.additional_charges
      : [],
    websiteSubtotalInr: Number(row.website_subtotal_inr),
    mobileSubtotalInr: Number(row.mobile_subtotal_inr),
    sharedDeductionInr: Number(row.shared_deduction_inr),
    developmentSubtotalInr: Number(row.development_subtotal_inr),
    customFeaturesTotalInr: Number(row.custom_features_total_inr),
    additionalChargesTotalInr: Number(row.additional_charges_total_inr),
    discountInr: Number(row.discount_inr),
    discountLabel: row.discount_label ?? null,
    finalTotalInr: Number(row.final_total_inr),
    status,
    createdByAdmin: Boolean(row.created_by_admin),
    createdAt: toIsoOrNull(row.created_at) ?? new Date().toISOString(),
    updatedAt: toIsoOrNull(row.updated_at) ?? new Date().toISOString(),
  };
}

export async function insertCustomQuotation(input: {
  referenceId: string;
  userId?: string | null;
  clientName: string;
  businessName: string;
  phone: string;
  whatsapp: string;
  clientEmail: string;
  businessCategory: string;
  projectType: QuotationProjectType;
  specialRequirements: string;
  approxBudget: string;
  preferredTimeline: string;
  selectedItems: SelectedFeatureSnapshot[];
  customFeatures: CustomFeatureLine[];
  additionalCharges: AdditionalChargeLine[];
  websiteSubtotalInr: number;
  mobileSubtotalInr: number;
  sharedDeductionInr: number;
  developmentSubtotalInr: number;
  customFeaturesTotalInr: number;
  additionalChargesTotalInr: number;
  discountInr: number;
  discountLabel?: string | null;
  finalTotalInr: number;
  status?: QuotationStatus;
  createdByAdmin?: boolean;
}): Promise<CustomQuotationRecord> {
  await ensureAgencySchema();
  const pool = getPool();
  const id = crypto.randomUUID();
  const { rows } = await pool.query<RawCustomQuotationRow>(
    `
      INSERT INTO custom_quotations (
        id, reference_id, user_id, client_name, business_name, phone, whatsapp,
        client_email, business_category, project_type, special_requirements,
        approx_budget, preferred_timeline, selected_items, custom_features,
        additional_charges, website_subtotal_inr, mobile_subtotal_inr,
        shared_deduction_inr, development_subtotal_inr, custom_features_total_inr,
        additional_charges_total_inr, discount_inr, discount_label, final_total_inr,
        status, created_by_admin
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11,
        $12, $13, $14::jsonb, $15::jsonb,
        $16::jsonb, $17, $18,
        $19, $20, $21,
        $22, $23, $24, $25,
        $26, $27
      )
      RETURNING *
    `,
    [
      id,
      input.referenceId,
      input.userId ?? null,
      input.clientName,
      input.businessName,
      input.phone,
      input.whatsapp,
      input.clientEmail,
      input.businessCategory,
      input.projectType,
      input.specialRequirements,
      input.approxBudget,
      input.preferredTimeline,
      JSON.stringify(input.selectedItems),
      JSON.stringify(input.customFeatures),
      JSON.stringify(input.additionalCharges),
      input.websiteSubtotalInr,
      input.mobileSubtotalInr,
      input.sharedDeductionInr,
      input.developmentSubtotalInr,
      input.customFeaturesTotalInr,
      input.additionalChargesTotalInr,
      input.discountInr,
      input.discountLabel ?? null,
      input.finalTotalInr,
      input.status ?? "sent",
      Boolean(input.createdByAdmin),
    ]
  );

  return mapCustomQuotationRow(rows[0]);
}

export async function listCustomQuotationsForUser(user: {
  id: string;
  email: string;
  role?: string | null;
}): Promise<{ isAdmin: boolean; quotations: CustomQuotationRecord[] }> {
  await ensureAgencySchema();
  const pool = getPool();
  const admin = isAdminAccount(user);
  const { rows } = admin
    ? await pool.query<RawCustomQuotationRow>(
        `SELECT * FROM custom_quotations ORDER BY created_at DESC LIMIT 100`
      )
    : await pool.query<RawCustomQuotationRow>(
        `
          SELECT * FROM custom_quotations
          WHERE user_id = $1 OR LOWER(client_email) = LOWER($2)
          ORDER BY created_at DESC
          LIMIT 50
        `,
        [user.id, user.email]
      );

  return { isAdmin: admin, quotations: rows.map(mapCustomQuotationRow) };
}

export async function updateCustomQuotationStatus(
  id: string,
  status: QuotationStatus
): Promise<CustomQuotationRecord | null> {
  await ensureAgencySchema();
  const pool = getPool();
  const { rows } = await pool.query<RawCustomQuotationRow>(
    `
      UPDATE custom_quotations
      SET status = $2, updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `,
    [id, status]
  );
  return rows[0] ? mapCustomQuotationRow(rows[0]) : null;
}
