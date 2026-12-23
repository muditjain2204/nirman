export type BuilderProjectType = "website" | "mobile_app";
export type QuotationProjectType = "website" | "mobile_app" | "combined";
export type QuotationStatus =
  | "draft"
  | "sent"
  | "negotiation"
  | "approved"
  | "rejected"
  | "converted_to_project";

export const QUOTATION_STATUS_LABELS: Record<QuotationStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  negotiation: "Negotiation",
  approved: "Approved",
  rejected: "Rejected",
  converted_to_project: "Converted to Project",
};

export type PreviewKey =
  // Website previews (12 core demos)
  | "web-homepage"
  | "web-listing"
  | "web-detail"
  | "web-cart"
  | "web-checkout"
  | "web-profile"
  | "web-admin"
  | "web-inventory"
  | "web-orders"
  | "web-customers"
  | "web-analytics"
  | "web-coupons"
  | "web-seo"
  | "web-marketing"
  | "web-marketplace"
  // Mobile App previews (11 core demos)
  | "app-splash"
  | "app-homepage"
  | "app-listing"
  | "app-detail"
  | "app-cart"
  | "app-checkout"
  | "app-payment"
  | "app-profile"
  | "app-tracking"
  | "app-notifications"
  | "app-admin"
  | "app-advanced"
  | "app-deploy";

export interface CustomBuildFeature {
  id: string;
  slug: string;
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
  isOptional: boolean;
  isActive: boolean;
  sortOrder: number;
  /** Shared backend capability key used to prevent double-charging in combined Web + App quotes. */
  sharedGroup?: string | null;
}

export interface DemoGalleryItem {
  id: string;
  projectType: BuilderProjectType;
  title: string;
  caption: string;
  previewKey: PreviewKey;
  relatedCategoryId: string;
}

export interface PresetConfig {
  id: string;
  name: string;
  tagline: string;
  targetPriceInr: number;
  projectType: BuilderProjectType;
  featureIds: string[];
  includedHighlights: string[];
  excludedHighlights: string[];
  note: string;
}

function roundMidpoint(minPrice: number, maxPrice: number): number {
  const mid = (minPrice + maxPrice) / 2;
  return Math.round(mid / 250) * 250;
}

function createFeature(
  projectType: BuilderProjectType,
  categoryId: string,
  categoryName: string,
  sortOrder: number,
  slug: string,
  name: string,
  description: string,
  minPrice: number,
  maxPrice: number,
  previewKey: PreviewKey,
  options?: {
    isOpenEnded?: boolean;
    isOptional?: boolean;
    sharedGroup?: string;
    defaultPrice?: number;
  }
): CustomBuildFeature {
  const prefix = projectType === "website" ? "web" : "app";
  return {
    id: `${prefix}-${slug}`,
    slug: `${prefix}-${slug}`,
    projectType,
    categoryId,
    categoryName,
    name,
    description,
    minPrice,
    maxPrice,
    defaultPrice: options?.defaultPrice ?? roundMidpoint(minPrice, maxPrice),
    isOpenEnded: options?.isOpenEnded ?? false,
    imageUrl: null,
    previewKey,
    isOptional: options?.isOptional ?? false,
    isActive: true,
    sortOrder,
    sharedGroup: options?.sharedGroup ?? null,
  };
}

export const WEBSITE_CATEGORIES = [
  { id: "web-cat-a", name: "Website Design & Storefront", shortName: "Design & Storefront", previewKey: "web-homepage" as PreviewKey },
  { id: "web-cat-b", name: "Product Catalogue & Listing", shortName: "Catalogue & Listing", previewKey: "web-listing" as PreviewKey },
  { id: "web-cat-c", name: "Cart, Checkout & Payments", shortName: "Cart & Payments", previewKey: "web-checkout" as PreviewKey },
  { id: "web-cat-d", name: "Customer Management", shortName: "Customers", previewKey: "web-profile" as PreviewKey },
  { id: "web-cat-e", name: "Admin Dashboard", shortName: "Admin Dashboard", previewKey: "web-admin" as PreviewKey },
  { id: "web-cat-f", name: "Order & Delivery Management", shortName: "Orders & Delivery", previewKey: "web-orders" as PreviewKey },
  { id: "web-cat-g", name: "Marketing & Customer Engagement", shortName: "Marketing", previewKey: "web-coupons" as PreviewKey },
  { id: "web-cat-h", name: "SEO & Performance", shortName: "SEO & Performance", previewKey: "web-seo" as PreviewKey },
  { id: "web-cat-i", name: "Advanced E-Commerce", shortName: "Advanced", previewKey: "web-marketplace" as PreviewKey },
] as const;

export const MOBILE_APP_CATEGORIES = [
  { id: "app-cat-a", name: "App Design & Setup", shortName: "Design & Setup", previewKey: "app-splash" as PreviewKey },
  { id: "app-cat-b", name: "Customer App Screens", shortName: "Customer Screens", previewKey: "app-homepage" as PreviewKey },
  { id: "app-cat-c", name: "Authentication & Payments", shortName: "Auth & Payments", previewKey: "app-payment" as PreviewKey },
  { id: "app-cat-d", name: "App Order Management", shortName: "Order Flow", previewKey: "app-tracking" as PreviewKey },
  { id: "app-cat-e", name: "Push Notifications & Engagement", shortName: "Notifications", previewKey: "app-notifications" as PreviewKey },
  { id: "app-cat-f", name: "App Admin Dashboard", shortName: "Web Admin", previewKey: "app-admin" as PreviewKey },
  { id: "app-cat-g", name: "Advanced App Features", shortName: "Advanced", previewKey: "app-advanced" as PreviewKey },
  { id: "app-cat-h", name: "App Deployment", shortName: "Deployment", previewKey: "app-deploy" as PreviewKey },
] as const;

const WEB = "website" as const;
const APP = "mobile_app" as const;

export const SEED_WEBSITE_FEATURES: CustomBuildFeature[] = [
  // Category A — Website Design & Storefront (11)
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 1, "homepage-design", "Homepage design", "Custom editorial storefront homepage aligned to your brand identity and buyer journey.", 2250, 4250, "web-homepage"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 2, "responsive-design", "Responsive mobile-friendly design", "Fluid grid, typography, and touch ergonomics calibrated across phone, tablet, and desktop.", 1000, 2250, "web-homepage"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 3, "hero-banners", "Hero section and promotional banners", "High-impact opening showcase and campaign banner slots for seasonal launches.", 750, 1500, "web-homepage"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 4, "nav-footer", "Navigation bar and footer", "Sticky header navigation, dropdown menus, mobile drawer, and structured multi-column footer.", 500, 1000, "web-homepage"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 5, "category-sections", "Product category sections", "Curated collection tiles guiding visitors directly into top-level categories.", 1000, 2250, "web-listing"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 6, "featured-products", "Featured products section", "Bestseller and new-arrival merchandising row with quick links to product details.", 750, 1250, "web-homepage"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 7, "about-page", "About us page", "Brand heritage, team values, craftsmanship story, and trust highlights page.", 500, 1000, "web-homepage", { isOptional: true }),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 8, "contact-page", "Contact us page", "Validated enquiry form, direct WhatsApp button, email, and business location info.", 750, 1500, "web-homepage"),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 9, "faq-page", "FAQ page", "Structured accordion FAQ covering shipping, returns, payments, and support.", 500, 1000, "web-homepage", { isOptional: true }),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 10, "custom-landing-page", "Custom landing page", "Focused campaign landing page engineered for ads, launches, or lead generation.", 1250, 2750, "web-homepage", { isOptional: true }),
  createFeature(WEB, "web-cat-a", "Website Design & Storefront", 11, "custom-ui-ux", "Custom UI/UX design", "Bespoke wireframes, component library, typography scale, and interactive design polish.", 1500, 3750, "web-homepage", { isOptional: true }),

  // Category B — Product Catalogue & Listing (12)
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 12, "product-listing", "Product listing page", "Clean multi-column product catalog grid with responsive cards, pricing, and quick CTAs.", 1500, 3250, "web-listing"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 13, "product-detail", "Product detail page", "Dedicated product page with specs, pricing, highlights, variant pickers, and add-to-cart.", 1000, 2250, "web-detail"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 14, "multiple-product-images", "Multiple product images", "Multi-angle gallery thumbnails with smooth switching and zoom preview.", 750, 1500, "web-detail"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 15, "product-variants", "Product variants (size, colour, etc.)", "Interactive selectors for size, colour, pack weight, or finish with dynamic pricing.", 1000, 2250, "web-detail"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 16, "categories-subcategories", "Product categories and subcategories", "Hierarchical taxonomy enabling multi-level browsing across collections.", 1000, 2250, "web-listing"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 17, "product-search", "Product search", "Fast keyword search bar surfacing matching products instantly.", 750, 1500, "web-listing"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 18, "advanced-filters", "Advanced search and filters", "Faceted filters by price range, category, availability, brand, or attributes.", 1250, 2750, "web-listing", { isOptional: true }),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 19, "product-sorting", "Product sorting", "Sort catalog results by newest, popularity, or price low-to-high / high-to-low.", 500, 1000, "web-listing"),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 20, "product-reviews", "Product reviews and ratings", "Verified customer ratings, star breakdowns, and review submission.", 1250, 2250, "web-detail", { isOptional: true }),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 21, "related-products", "Related products", "Contextual cross-sell recommendations shown beneath product details.", 750, 1250, "web-detail", { isOptional: true }),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 22, "recently-viewed", "Recently viewed products", "Session history row letting shoppers quickly revisit viewed items.", 750, 1250, "web-listing", { isOptional: true }),
  createFeature(WEB, "web-cat-b", "Product Catalogue & Listing", 23, "stock-availability", "Product stock availability display", "Real-time In Stock, Low Stock, and Out of Stock badges synced with inventory.", 750, 1250, "web-detail", { sharedGroup: "inventory-engine" }),

  // Category C — Cart, Checkout & Payments (12)
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 24, "shopping-cart", "Shopping cart", "Slide-over or dedicated cart showing items, thumbnails, subtotals, and checkout CTA.", 1000, 2000, "web-cart"),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 25, "cart-item-controls", "Add/remove/update cart items", "Live quantity steppers, item removal, and instant subtotal recalculation.", 500, 1000, "web-cart"),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 26, "wishlist", "Wishlist", "Save favourite products for later browsing and quick move-to-cart.", 1000, 2000, "web-detail", { isOptional: true }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 27, "checkout-system", "Checkout system", "Streamlined multi-field checkout collecting contact, delivery, and order summary.", 1500, 2750, "web-checkout"),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 28, "address-management", "Customer address management", "Add, edit, and choose default shipping/billing addresses at checkout.", 750, 1500, "web-checkout", { sharedGroup: "address-backend" }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 29, "razorpay-integration", "Razorpay integration", "Secure Razorpay order creation, modal checkout, and server-side signature handling.", 1500, 3250, "web-checkout", { sharedGroup: "payment-razorpay" }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 30, "upi-support", "UPI payment support", "Direct UPI intent, QR code, and app payment options via payment gateway.", 750, 1500, "web-checkout", { sharedGroup: "payment-upi" }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 31, "cod", "Cash on Delivery", "COD payment option with optional order verification and fee rule support.", 500, 1000, "web-checkout", { isOptional: true, sharedGroup: "payment-cod" }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 32, "payment-verification", "Payment status verification", "Server-side HMAC/webhook verification preventing spoofed or unpaid orders.", 750, 1500, "web-checkout", { sharedGroup: "payment-verify" }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 33, "order-confirmation", "Order confirmation page", "Receipt summary displaying Order ID, payment status, items, and next steps.", 500, 1000, "web-checkout"),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 34, "gst-tax-calc", "GST and tax calculation", "Configurable CGST/SGST/IGST percentage rules applied automatically at checkout.", 1000, 2250, "web-checkout", { isOptional: true }),
  createFeature(WEB, "web-cat-c", "Cart, Checkout & Payments", 35, "shipping-charge-calc", "Shipping charge calculation", "Flat-rate, weight-based, or free-shipping threshold rules during checkout.", 750, 1500, "web-checkout", { isOptional: true }),

  // Category D — Customer Management (9)
  createFeature(WEB, "web-cat-d", "Customer Management", 36, "customer-auth", "Customer registration and login", "Secure sign-up and sign-in flows backed by session authentication.", 1000, 2250, "web-profile", { sharedGroup: "auth-core" }),
  createFeature(WEB, "web-cat-d", "Customer Management", 37, "email-auth", "Email authentication", "Email/password login with verification and secure session cookie handling.", 750, 1250, "web-profile", { sharedGroup: "auth-email" }),
  createFeature(WEB, "web-cat-d", "Customer Management", 38, "phone-otp-auth", "Phone OTP authentication", "Mobile number sign-in via one-time SMS/WhatsApp verification codes.", 1000, 2250, "web-profile", { isOptional: true, sharedGroup: "auth-otp" }),
  createFeature(WEB, "web-cat-d", "Customer Management", 39, "customer-profile", "Customer profile management", "View and edit personal details, contact number, and account preferences.", 1000, 1500, "web-profile"),
  createFeature(WEB, "web-cat-d", "Customer Management", 40, "saved-addresses", "Saved addresses", "Store multiple home/office delivery addresses for rapid repeat checkout.", 750, 1250, "web-profile", { sharedGroup: "address-backend" }),
  createFeature(WEB, "web-cat-d", "Customer Management", 41, "order-history", "Customer order history", "Chronological list of past and active orders with payment and status badges.", 1000, 1500, "web-profile", { sharedGroup: "order-history-api" }),
  createFeature(WEB, "web-cat-d", "Customer Management", 42, "customer-dashboard", "Customer dashboard", "Unified account hub combining profile, active orders, saved items, and support.", 1250, 2250, "web-profile"),
  createFeature(WEB, "web-cat-d", "Customer Management", 43, "password-recovery", "Password recovery", "Forgot-password reset workflow with expiring secure verification link.", 500, 1000, "web-profile", { sharedGroup: "auth-reset" }),
  createFeature(WEB, "web-cat-d", "Customer Management", 44, "account-management", "Customer account management", "Account preferences, communication opt-ins, and account deactivation flow.", 1000, 1500, "web-profile", { isOptional: true }),

  // Category E — Admin Dashboard (16)
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 45, "admin-auth", "Admin login and access control", "Role-protected administrator authentication blocking unauthorized access.", 1000, 2250, "web-admin", { sharedGroup: "admin-auth" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 46, "sales-analytics-dash", "Dashboard with sales analytics", "Revenue, order volume, conversion trends, and top-selling product KPIs.", 1500, 3250, "web-analytics", { sharedGroup: "admin-analytics" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 47, "product-crud", "Add/edit/delete products", "Complete catalog manager with image uploads, pricing, variants, and drafts.", 1500, 2750, "web-admin", { sharedGroup: "admin-products" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 48, "inventory-management", "Inventory and stock management", "Track SKU stock quantities, low-stock alerts, and instant availability toggles.", 1500, 2750, "web-inventory", { sharedGroup: "admin-inventory" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 49, "order-management", "Order management", "Central queue to inspect orders, invoices, addresses, and payment verification.", 1500, 2750, "web-orders", { sharedGroup: "admin-orders" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 50, "customer-management-admin", "Customer management", "Directory of registered customers, lifetime spend, and order history lookup.", 1250, 2250, "web-customers", { sharedGroup: "admin-customers" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 51, "coupon-management", "Coupon and discount management", "Create flat/percentage promo codes, expiry dates, and minimum cart rules.", 1000, 2250, "web-coupons", { isOptional: true, sharedGroup: "admin-coupons" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 52, "sales-order-reports", "Sales and order reports", "Date-filtered revenue, tax, category performance, and order breakdown reports.", 1250, 2750, "web-analytics", { isOptional: true }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 53, "return-refund-mgmt", "Return and refund management", "Review return requests, approve/reject reasons, and track refund completion.", 1500, 3250, "web-orders", { isOptional: true }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 54, "banner-management", "Banner management", "Swap homepage hero banners, promotional strips, and campaign links anytime.", 1000, 1500, "web-admin", { isOptional: true, sharedGroup: "admin-banners" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 55, "category-management", "Category management", "Add, reorder, nest, and hide storefront categories and collection thumbnails.", 750, 1500, "web-admin"),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 56, "admin-profile", "Admin profile management", "Update administrator account info, contact email, and password settings.", 500, 1000, "web-admin"),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 57, "admin-roles", "Multiple admin roles and permissions", "Granular owner, manager, and staff access permissions across admin modules.", 1500, 3250, "web-admin", { isOptional: true }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 58, "order-status-mgmt", "Order status management", "Move orders smoothly through Confirmed, Packed, Shipped, and Delivered states.", 1000, 1500, "web-orders", { sharedGroup: "order-status-api" }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 59, "bulk-upload", "Product bulk upload", "Import hundreds of SKUs via CSV/Excel spreadsheet with validation feedback.", 1000, 2250, "web-inventory", { isOptional: true }),
  createFeature(WEB, "web-cat-e", "Admin Dashboard", 60, "export-csv", "Export orders to Excel/CSV", "Download filtered order and invoice datasets for accounting and dispatch.", 750, 1500, "web-analytics", { isOptional: true }),

  // Category F — Order & Delivery Management (8)
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 61, "order-tracking", "Order tracking", "Visual timeline allowing customers to follow shipment progress live.", 1250, 2750, "web-orders", { sharedGroup: "order-tracking-api" }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 62, "order-status-updates", "Order status updates", "Automated customer updates when orders are packed, dispatched, or delivered.", 750, 1500, "web-orders", { sharedGroup: "order-status-api" }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 63, "shipping-api", "Shipping API integration", "Connect Shiprocket/Delhivery-style APIs for AWB labels, pickups, and tracking.", 2250, 4250, "web-orders", { isOptional: true }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 64, "delivery-charge-config", "Delivery charge configuration", "Zone, pincode, weight, or cart-value rules configured from admin.", 750, 1500, "web-orders", { isOptional: true }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 65, "gst-invoice", "GST invoice generation", "Downloadable GST-compliant tax invoices with HSN/SAC and tax breakup.", 1500, 2750, "web-orders", { isOptional: true }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 66, "return-request", "Return request system", "Self-service return window form with photo upload and reason capture.", 1250, 2250, "web-orders", { isOptional: true, sharedGroup: "returns-api" }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 67, "refund-management", "Refund management", "Track refund eligibility, initiation, payment gateway status, and reconciliation.", 1000, 2250, "web-orders", { isOptional: true, sharedGroup: "refunds-api" }),
  createFeature(WEB, "web-cat-f", "Order & Delivery Management", 68, "delivery-notifications", "Delivery notifications", "Dispatch and out-for-delivery alerts sent via configured messaging channels.", 1000, 2250, "web-orders", { isOptional: true }),

  // Category G — Marketing & Customer Engagement (11)
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 69, "whatsapp-integration", "WhatsApp integration", "Direct WhatsApp CTA buttons and prefilled product/enquiry chat shortcuts.", 1000, 2250, "web-marketing"),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 70, "whatsapp-order-alerts", "WhatsApp order notifications", "Automated order confirmation and shipping alerts sent over WhatsApp API.", 1000, 2250, "web-marketing", { isOptional: true }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 71, "email-notifications", "Email notifications", "Transactional order confirmations, invoices, and welcome emails via SMTP.", 750, 1500, "web-marketing"),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 72, "sms-notifications", "SMS notifications", "Transactional OTP and order-status SMS alerts through DLT-compliant gateway.", 1000, 2250, "web-marketing", { isOptional: true }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 73, "discount-coupons", "Discount coupons", "Apply promo codes during checkout with real-time savings validation.", 1000, 2250, "web-coupons", { isOptional: true, sharedGroup: "coupon-engine" }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 74, "promo-banners", "Promotional banners", "Scheduled festive sale strips, countdown badges, and announcement bars.", 750, 1500, "web-coupons", { isOptional: true }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 75, "referral-system", "Referral system", "Unique customer invite codes granting discounts after referred purchases.", 1500, 2750, "web-marketing", { isOptional: true, sharedGroup: "referral-engine" }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 76, "loyalty-points", "Loyalty and reward points", "Earn points on orders and redeem rewards directly inside checkout.", 1500, 2750, "web-marketing", { isOptional: true, sharedGroup: "loyalty-engine" }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 77, "abandoned-cart", "Abandoned cart recovery", "Automated reminder emails/messages nudging shoppers back to unfinished carts.", 1500, 3250, "web-marketing", { isOptional: true }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 78, "newsletter", "Newsletter subscription", "Footer/popup email signup capturing subscribers for launch announcements.", 750, 1250, "web-marketing", { isOptional: true }),
  createFeature(WEB, "web-cat-g", "Marketing & Customer Engagement", 79, "blog-cms", "Blog and content management", "SEO-friendly editorial blog system for guides, stories, and announcements.", 1500, 2750, "web-marketing", { isOptional: true }),

  // Category H — SEO & Performance (10)
  createFeature(WEB, "web-cat-h", "SEO & Performance", 80, "basic-seo", "Basic SEO setup", "Clean semantic HTML hierarchy, alt texts, canonical tags, and indexing setup.", 1000, 2250, "web-seo"),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 81, "advanced-seo", "Advanced SEO setup", "Keyword-to-page mapping, internal link architecture, and technical SEO hardening.", 1500, 3750, "web-seo", { isOptional: true }),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 82, "meta-titles", "Meta titles and descriptions", "Custom Open Graph, Twitter cards, and unique meta tags for every page.", 500, 1000, "web-seo"),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 83, "sitemap-robots", "Sitemap and robots.txt", "Dynamic XML sitemap and crawler-control robots directives.", 500, 1000, "web-seo"),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 84, "ga-integration", "Google Analytics integration", "GA4 / GTM tracking integrated cleanly for traffic and conversion visibility.", 750, 1250, "web-seo"),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 85, "gsc-setup", "Google Search Console setup", "Domain verification, sitemap submission, and coverage monitoring setup.", 500, 1000, "web-seo"),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 86, "speed-optimization", "Website speed optimization", "Core Web Vitals tuning, static caching, bundle splitting, and hydration audit.", 1250, 2750, "web-seo", { isOptional: true }),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 87, "image-optimization", "Image optimization", "Responsive AVIF/WebP conversion, lazy loading, and aspect-ratio CLS protection.", 750, 1500, "web-seo"),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 88, "schema-markup", "Schema markup", "Structured JSON-LD for Organization, Product, Service, and BreadcrumbList.", 1000, 2250, "web-seo", { isOptional: true }),
  createFeature(WEB, "web-cat-h", "SEO & Performance", 89, "security-config", "Security configuration", "Security headers, input validation, rate/spam guards, and secure env setup.", 1000, 2250, "web-seo"),

  // Category I — Advanced E-Commerce (10)
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 90, "multi-vendor", "Multi-vendor marketplace", "Marketplace architecture supporting independent sellers, catalogs, and orders.", 8000, 16250, "web-marketplace", { isOpenEnded: true, isOptional: true, sharedGroup: "multi-vendor-core" }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 91, "seller-kyc", "Seller registration and KYC", "Vendor onboarding forms, document uploads, and admin approval workflows.", 2750, 5500, "web-marketplace", { isOptional: true }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 92, "seller-dashboard", "Seller dashboard", "Dedicated portal for vendors to manage their own stock, orders, and payouts.", 2750, 5500, "web-marketplace", { isOptional: true }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 93, "seller-commission", "Seller commission management", "Automated platform fee calculations, settlement logs, and payout ledgers.", 1500, 3250, "web-marketplace", { isOptional: true }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 94, "multi-branch", "Multi-branch management", "Manage separate store locations, regional stock, and branch-specific fulfillment.", 2750, 5500, "web-marketplace", { isOptional: true }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 95, "multi-language", "Multi-language support", "Localized storefront routing and translated UI strings (e.g., English + Hindi).", 1500, 3250, "web-marketplace", { isOptional: true, sharedGroup: "i18n-core" }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 96, "subscriptions", "Subscription functionality", "Recurring billing, refill schedules, and subscriber pause/cancel controls.", 2750, 5500, "web-marketplace", { isOptional: true, sharedGroup: "subscription-core" }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 97, "advanced-analytics", "Advanced analytics", "Cohort, funnel, AOV, and multi-channel attribution reporting views.", 1500, 3250, "web-analytics", { isOptional: true, sharedGroup: "advanced-analytics" }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 98, "custom-automation", "Custom business automation", "Custom webhooks, ERP sync, WhatsApp workflows, or automated invoicing jobs.", 2750, 8000, "web-marketplace", { isOpenEnded: true, isOptional: true }),
  createFeature(WEB, "web-cat-i", "Advanced E-Commerce", 99, "third-party-api", "Third-party API integration", "Connect external CRM, accounting, logistics, or payment platform APIs.", 1500, 4250, "web-marketplace", { isOpenEnded: true, isOptional: true, sharedGroup: "custom-api" }),
];

export const SEED_MOBILE_APP_FEATURES: CustomBuildFeature[] = [
  // Category A — App Design & Setup (5)
  createFeature(APP, "app-cat-a", "App Design & Setup", 1, "ui-ux-design", "App UI/UX design", "Clean mobile design system, screen flows, and interactive prototype guidelines.", 3250, 5250, "app-splash"),
  createFeature(APP, "app-cat-a", "App Design & Setup", 2, "project-setup", "React Native / Flutter project setup", "Cross-platform Android-first foundation using React Native Expo or Flutter.", 3250, 5250, "app-splash"),
  createFeature(APP, "app-cat-a", "App Design & Setup", 3, "branding-splash", "App branding and splash screen", "Custom launcher icon, adaptive Android assets, and animated startup splash.", 1000, 2000, "app-splash"),
  createFeature(APP, "app-cat-a", "App Design & Setup", 4, "navigation-system", "App navigation system", "Bottom tab bar, nested stacks, drawer navigation, and deep-link routing.", 1250, 2500, "app-homepage"),
  createFeature(APP, "app-cat-a", "App Design & Setup", 5, "responsive-layouts", "Responsive screen layouts", "Safe-area handling and scalable spacing across compact and large smartphones.", 1250, 2500, "app-homepage"),

  // Category B — Customer App Screens (13)
  createFeature(APP, "app-cat-b", "Customer App Screens", 6, "homepage-banners", "Homepage and banners", "Curated home feed with promotional hero carousels, categories, and bestsellers.", 2000, 3250, "app-homepage"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 7, "category-screen", "Product category screen", "Visual category tiles and sub-category browsing built for thumb navigation.", 1250, 2000, "app-listing"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 8, "listing-screen", "Product listing screen", "Fast scrollable product grid with pricing, badges, and quick add-to-cart.", 2000, 3250, "app-listing"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 9, "details-screen", "Product details screen", "Rich detail view with variant pickers, descriptions, stock status, and CTAs.", 1250, 2500, "app-detail"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 10, "image-gallery", "Product image gallery", "Swipeable full-width image carousel with pinch-to-zoom inspection.", 1000, 2000, "app-detail"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 11, "search-filter", "Search and filter screen", "Instant keyword search combined with category, price, and sort filters.", 1250, 2500, "app-listing"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 12, "cart-screen", "Shopping cart screen", "Cart item summary with quantity steppers, coupon entry, and live totals.", 1250, 2000, "app-cart"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 13, "wishlist-screen", "Wishlist screen", "Dedicated saved-products list with one-tap move-to-cart action.", 1250, 2000, "app-detail", { isOptional: true }),
  createFeature(APP, "app-cat-b", "Customer App Screens", 14, "checkout-screen", "Checkout screen", "Mobile-optimized address confirmation, delivery summary, and payment trigger.", 1250, 2500, "app-checkout"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 15, "profile-screen", "Customer profile screen", "Account overview with personal details, saved addresses, orders, and support.", 1250, 2000, "app-profile"),
  createFeature(APP, "app-cat-b", "Customer App Screens", 16, "address-screen", "Address management screen", "Add, edit, delete, and choose default delivery addresses inside the app.", 1000, 2000, "app-profile", { sharedGroup: "address-backend" }),
  createFeature(APP, "app-cat-b", "Customer App Screens", 17, "order-history-screen", "Order history screen", "List of active and completed orders with quick status pills and reorder option.", 1250, 2000, "app-tracking", { sharedGroup: "order-history-api" }),
  createFeature(APP, "app-cat-b", "Customer App Screens", 18, "order-details-screen", "Order details screen", "Itemized order receipt, shipping address, payment reference, and status.", 1000, 2000, "app-tracking"),

  // Category C — Authentication & Payments (9)
  createFeature(APP, "app-cat-c", "Authentication & Payments", 19, "signup-login", "Customer signup and login", "Persistent app login session storing secure credentials on-device.", 2000, 3250, "app-profile", { sharedGroup: "auth-core" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 20, "email-auth", "Email authentication", "Email/password sign-in flow integrated with backend auth API.", 1000, 1750, "app-profile", { sharedGroup: "auth-email" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 21, "phone-otp-login", "Phone OTP login", "Mobile OTP verification tailored for rapid Indian app onboarding.", 1250, 2500, "app-profile", { isOptional: true, sharedGroup: "auth-otp" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 22, "password-recovery", "Password recovery", "In-app forgot-password and reset verification workflow.", 750, 1250, "app-profile", { sharedGroup: "auth-reset" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 23, "razorpay-integration", "Razorpay payment integration", "Native/in-app Razorpay SDK checkout linked to backend order creation.", 2000, 3250, "app-payment", { sharedGroup: "payment-razorpay" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 24, "upi-card-support", "UPI and card payment support", "Support GPay, PhonePe, Paytm UPI intents plus debit/credit cards.", 1000, 2000, "app-payment", { sharedGroup: "payment-upi" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 25, "cod", "Cash on Delivery", "COD order flow integrated into checkout and admin fulfillment status.", 750, 1250, "app-payment", { isOptional: true, sharedGroup: "payment-cod" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 26, "payment-verification", "Payment verification", "Backend signature/webhook verification securing every paid order.", 1000, 2000, "app-payment", { sharedGroup: "payment-verify" }),
  createFeature(APP, "app-cat-c", "Authentication & Payments", 27, "saved-addresses", "Saved addresses", "Synced customer address storage reusable across app and checkout.", 1000, 2000, "app-profile", { sharedGroup: "address-backend" }),

  // Category D — App Order Management (7)
  createFeature(APP, "app-cat-d", "App Order Management", 28, "cart-checkout-flow", "Add to cart and checkout", "End-to-end state sync from product screen through checkout confirmation.", 1250, 2500, "app-cart"),
  createFeature(APP, "app-cat-d", "App Order Management", 29, "order-placement", "Order placement", "Server-validated order creation, SKU decrement, and confirmation number.", 1250, 2500, "app-tracking"),
  createFeature(APP, "app-cat-d", "App Order Management", 30, "order-history", "Order history", "Filterable order log accessible anytime inside the customer account.", 1250, 2000, "app-tracking", { sharedGroup: "order-history-api" }),
  createFeature(APP, "app-cat-d", "App Order Management", 31, "order-status-updates", "Order status updates", "Real-time status pills for Placed, Packed, Shipped, and Delivered.", 1250, 2000, "app-tracking", { sharedGroup: "order-status-api" }),
  createFeature(APP, "app-cat-d", "App Order Management", 32, "order-tracking", "Order tracking", "Step-by-step shipment tracking screen with timestamped milestones.", 1750, 3250, "app-tracking", { isOptional: true, sharedGroup: "order-tracking-api" }),
  createFeature(APP, "app-cat-d", "App Order Management", 33, "return-request", "Return request functionality", "Submit return requests with reason selection and pickup note.", 1750, 2500, "app-tracking", { isOptional: true, sharedGroup: "returns-api" }),
  createFeature(APP, "app-cat-d", "App Order Management", 34, "refund-status", "Refund status", "Transparent refund progress tracker visible inside order details.", 1250, 2000, "app-tracking", { isOptional: true, sharedGroup: "refunds-api" }),

  // Category E — Push Notifications & Engagement (7)
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 35, "basic-push", "Basic push notifications", "Firebase / Expo push token registration and device notification delivery.", 1250, 2500, "app-notifications"),
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 36, "order-confirm-push", "Order confirmation notifications", "Instant push alert when a customer's order is successfully placed.", 1000, 1750, "app-notifications"),
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 37, "delivery-status-push", "Delivery status notifications", "Automated push alerts when orders are shipped or out for delivery.", 1000, 1750, "app-notifications"),
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 38, "promo-push", "Promotional notifications", "Send festive offers, new-drop alerts, and announcement pushes to users.", 1250, 2500, "app-notifications", { isOptional: true }),
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 39, "referral-system", "Referral system", "Shareable referral codes rewarding users on friend sign-ups or purchases.", 2000, 3250, "app-notifications", { isOptional: true, sharedGroup: "referral-engine" }),
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 40, "loyalty-points", "Loyalty points", "Customer reward wallet tracking earned and redeemable purchase points.", 2000, 3250, "app-notifications", { isOptional: true, sharedGroup: "loyalty-engine" }),
  createFeature(APP, "app-cat-e", "Push Notifications & Engagement", 41, "coupon-discount", "Coupon and discount system", "Promo-code application and instant discount validation inside app cart.", 1250, 2500, "app-cart", { isOptional: true, sharedGroup: "coupon-engine" }),

  // Category F — App Admin Dashboard (10)
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 42, "admin-auth", "Admin login and authentication", "Secure browser-based administrator login managing mobile app operations.", 1250, 2500, "app-admin", { sharedGroup: "admin-auth" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 43, "admin-dashboard", "Admin dashboard", "Web-based owner panel summarizing app orders, revenue, and stock alerts.", 2000, 4000, "app-admin"),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 44, "product-mgmt", "Product management", "Add, edit, price, and toggle visibility of app catalog items from the web.", 2000, 3250, "app-admin", { sharedGroup: "admin-products" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 45, "inventory-mgmt", "Inventory management", "Stock quantity control synced immediately with mobile product screens.", 2000, 3250, "app-admin", { sharedGroup: "admin-inventory" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 46, "order-mgmt", "Order management", "View incoming app orders, update fulfillment state, and inspect payments.", 2000, 3250, "app-admin", { sharedGroup: "admin-orders" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 47, "customer-mgmt", "Customer management", "Lookup app customers, saved contact details, and complete order history.", 1250, 2500, "app-admin", { sharedGroup: "admin-customers" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 48, "sales-analytics", "Sales analytics", "Revenue charts, top SKUs, and daily/monthly performance insights.", 2000, 3250, "app-admin", { isOptional: true, sharedGroup: "admin-analytics" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 49, "banner-mgmt", "Banner management", "Control home-screen promotional carousel banners without app store updates.", 1250, 2000, "app-admin", { isOptional: true, sharedGroup: "admin-banners" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 50, "coupon-mgmt", "Coupon management", "Create and deactivate mobile promo codes with min-spend rules.", 1250, 2500, "app-admin", { isOptional: true, sharedGroup: "admin-coupons" }),
  createFeature(APP, "app-cat-f", "App Admin Dashboard", 51, "push-mgmt", "Push notification management", "Compose and dispatch targeted broadcast notifications from the web admin.", 1250, 2500, "app-notifications", { isOptional: true }),

  // Category G — Advanced App Features (10)
  createFeature(APP, "app-cat-g", "Advanced App Features", 52, "live-gps", "Live GPS delivery tracking", "Real-time map marker tracking of delivery agent location and ETA.", 5250, 9750, "app-advanced", { isOpenEnded: true, isOptional: true }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 53, "rider-app", "Separate delivery rider application", "Dedicated companion driver app for pickup acceptance and delivery proof.", 9750, 16250, "app-advanced", { isOpenEnded: true, isOptional: true }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 54, "delivery-mgmt-system", "Delivery management system", "Dispatch zones, rider assignment console, and delivery SLA tracking.", 3250, 6500, "app-advanced", { isOptional: true }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 55, "multi-vendor", "Multi-vendor functionality", "Multiple sellers listing products and receiving split order queues.", 9750, 19500, "app-advanced", { isOpenEnded: true, isOptional: true, sharedGroup: "multi-vendor-core" }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 56, "referral-rewards", "Referral and rewards", "Combined tiered rewards ledger, streak bonuses, and invite campaigns.", 2500, 4500, "app-advanced", { isOptional: true }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 57, "subscription-system", "Subscription system", "Scheduled recurring orders (e.g., milk/tiffin/refill plans) with pause controls.", 3250, 6500, "app-advanced", { isOptional: true, sharedGroup: "subscription-core" }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 58, "multi-language", "Multi-language support", "Switchable app interface languages such as English and Hindi.", 2000, 4000, "app-advanced", { isOptional: true, sharedGroup: "i18n-core" }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 59, "advanced-campaigns", "Advanced notification campaigns", "Segmented triggers, scheduled offers, and abandoned-cart push sequences.", 2000, 4000, "app-notifications", { isOptional: true }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 60, "custom-integrations", "Custom integrations", "ERP, POS, WhatsApp Business API, or accounting platform integrations.", 2000, 5250, "app-advanced", { isOpenEnded: true, isOptional: true, sharedGroup: "custom-api" }),
  createFeature(APP, "app-cat-g", "Advanced App Features", 61, "advanced-analytics", "Advanced analytics", "Retention cohorts, event funnels, and campaign attribution tracking.", 2000, 4000, "app-admin", { isOptional: true, sharedGroup: "advanced-analytics" }),

  // Category H — App Deployment (5)
  createFeature(APP, "app-cat-h", "App Deployment", 62, "android-apk", "Android APK build", "Signed release Android APK/AAB bundle compiled for testing and distribution.", 1000, 2000, "app-deploy"),
  createFeature(APP, "app-cat-h", "App Deployment", 63, "play-store", "Google Play Store publishing assistance", "Play Console listing prep, store graphics guidance, and rollout submission.", 1250, 2500, "app-deploy"),
  createFeature(APP, "app-cat-h", "App Deployment", 64, "ios-publishing", "iOS build and publishing assistance", "iOS Archive build, TestFlight setup, and App Store review submission help.", 3250, 6500, "app-deploy", { isOpenEnded: true, isOptional: true }),
  createFeature(APP, "app-cat-h", "App Deployment", 65, "app-qa", "App testing and QA", "Device matrix testing across screen sizes, payment flows, and edge cases.", 2000, 4000, "app-deploy"),
  createFeature(APP, "app-cat-h", "App Deployment", 66, "deployment-config", "App deployment configuration", "Environment config, API base setup, signing keystore, and release docs.", 1250, 2500, "app-deploy"),
];

export const ALL_SEED_FEATURES: CustomBuildFeature[] = [
  ...SEED_WEBSITE_FEATURES,
  ...SEED_MOBILE_APP_FEATURES,
];

export const ANDROID_STARTER_PRESET: PresetConfig = {
  id: "android-app-starter-50k",
  name: "₹50,000 Android App Starter Solution",
  tagline: "Android-first cross-platform customer app + simple web admin dashboard",
  targetPriceInr: 50000,
  projectType: "mobile_app",
  featureIds: [
    "app-project-setup",
    "app-homepage-banners",
    "app-listing-screen",
    "app-details-screen",
    "app-search-filter",
    "app-cart-screen",
    "app-signup-login",
    "app-address-screen",
    "app-checkout-screen",
    "app-razorpay-integration",
    "app-order-history-screen",
    "app-order-status-updates",
    "app-admin-dashboard",
    "app-product-mgmt",
    "app-order-mgmt",
    "app-android-apk",
    "app-play-store",
  ],
  includedHighlights: [
    "Single cross-platform customer app (React Native Expo / Flutter)",
    "Android APK + Google Play publishing assistance",
    "Homepage, product listing, details, search & cart",
    "Customer login, addresses, checkout & Razorpay integration",
    "Order history, basic order status updates & simple web admin dashboard",
    "Basic product & order management",
  ],
  excludedHighlights: [
    "Separate delivery rider application",
    "Live GPS delivery tracking",
    "Complex logistics / dispatch engine",
    "iOS App Store publishing",
    "Advanced marketing notification campaigns",
  ],
  note: "Third-party developer account fees (e.g., Google Play Console) are separate from development charges. Individual feature prices are shown transparently—no prices are silently modified to force the target.",
};

export const WEBSITE_DEMO_GALLERY: DemoGalleryItem[] = [
  { id: "wd-1", projectType: WEB, title: "Modern E-Commerce Homepage", caption: "Editorial hero banner, curated collections, and high-converting merchandising flow.", previewKey: "web-homepage", relatedCategoryId: "web-cat-a" },
  { id: "wd-2", projectType: WEB, title: "Saree & Clothing Product Listing", caption: "Filterable catalog grid with crisp aspect ratios, pricing, and variant indicators.", previewKey: "web-listing", relatedCategoryId: "web-cat-b" },
  { id: "wd-3", projectType: WEB, title: "Product Detail Page", caption: "Multi-angle gallery, size/colour variant picker, stock badge, and quick add-to-cart.", previewKey: "web-detail", relatedCategoryId: "web-cat-b" },
  { id: "wd-4", projectType: WEB, title: "Shopping Cart", caption: "Slide-over or full cart with quantity steppers, coupon box, and subtotal summary.", previewKey: "web-cart", relatedCategoryId: "web-cat-c" },
  { id: "wd-5", projectType: WEB, title: "Checkout & Payment Screen", caption: "Clean INR checkout with saved addresses, UPI/Razorpay, GST breakdown, and COD.", previewKey: "web-checkout", relatedCategoryId: "web-cat-c" },
  { id: "wd-6", projectType: WEB, title: "Customer Profile", caption: "Personal account hub for saved addresses, active orders, and profile settings.", previewKey: "web-profile", relatedCategoryId: "web-cat-d" },
  { id: "wd-7", projectType: WEB, title: "Admin Dashboard", caption: "Unified store overview showing live orders, revenue KPIs, and quick actions.", previewKey: "web-admin", relatedCategoryId: "web-cat-e" },
  { id: "wd-8", projectType: WEB, title: "Inventory Management Dashboard", caption: "SKU stock ledger with low-stock warning badges and instant toggle controls.", previewKey: "web-inventory", relatedCategoryId: "web-cat-e" },
  { id: "wd-9", projectType: WEB, title: "Order Management Dashboard", caption: "Order fulfillment queue with status progression, invoices, and tracking updates.", previewKey: "web-orders", relatedCategoryId: "web-cat-f" },
  { id: "wd-10", projectType: WEB, title: "Customer Management Dashboard", caption: "Customer directory with lifetime spend, contact details, and order history.", previewKey: "web-customers", relatedCategoryId: "web-cat-e" },
  { id: "wd-11", projectType: WEB, title: "Sales Analytics", caption: "Revenue trend curves, conversion snapshot, and top-selling product performance.", previewKey: "web-analytics", relatedCategoryId: "web-cat-e" },
  { id: "wd-12", projectType: WEB, title: "Coupon & Discount Management", caption: "Manage percentage/flat promo codes, validity windows, and minimum cart rules.", previewKey: "web-coupons", relatedCategoryId: "web-cat-g" },
];

export const MOBILE_APP_DEMO_GALLERY: DemoGalleryItem[] = [
  { id: "md-1", projectType: APP, title: "Mobile App Splash Screen", caption: "Branded app launch screen with crisp adaptive icon and smooth startup handoff.", previewKey: "app-splash", relatedCategoryId: "app-cat-a" },
  { id: "md-2", projectType: APP, title: "App Homepage", caption: "Thumb-friendly home feed with promotional slider, categories, and bestsellers.", previewKey: "app-homepage", relatedCategoryId: "app-cat-b" },
  { id: "md-3", projectType: APP, title: "Product Listing", caption: "Smooth two-column mobile product catalog with search bar and filter chips.", previewKey: "app-listing", relatedCategoryId: "app-cat-b" },
  { id: "md-4", projectType: APP, title: "Product Details", caption: "Swipeable gallery, variant chips, stock indicator, and sticky Add to Cart bar.", previewKey: "app-detail", relatedCategoryId: "app-cat-b" },
  { id: "md-5", projectType: APP, title: "Shopping Cart", caption: "Live mobile cart with quantity controls, savings badge, and checkout button.", previewKey: "app-cart", relatedCategoryId: "app-cat-b" },
  { id: "md-6", projectType: APP, title: "Checkout", caption: "Focused one-page delivery address selector and itemized bill breakdown.", previewKey: "app-checkout", relatedCategoryId: "app-cat-b" },
  { id: "md-7", projectType: APP, title: "Payment Screen", caption: "Razorpay checkout with GPay/PhonePe UPI, cards, and Cash on Delivery.", previewKey: "app-payment", relatedCategoryId: "app-cat-c" },
  { id: "md-8", projectType: APP, title: "Customer Profile", caption: "Clean mobile account menu for orders, saved addresses, and support.", previewKey: "app-profile", relatedCategoryId: "app-cat-b" },
  { id: "md-9", projectType: APP, title: "Order Tracking", caption: "Step-by-step live status timeline from Confirmed to Delivered.", previewKey: "app-tracking", relatedCategoryId: "app-cat-d" },
  { id: "md-10", projectType: APP, title: "Push Notifications", caption: "Real-time order updates, dispatch alerts, and promotional drop notifications.", previewKey: "app-notifications", relatedCategoryId: "app-cat-e" },
  { id: "md-11", projectType: APP, title: "Mobile Admin Dashboard Preview", caption: "Companion web-based admin console for managing app products, stock & orders.", previewKey: "app-admin", relatedCategoryId: "app-cat-f" },
];
