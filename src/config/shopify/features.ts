import { SHOPIFY_VERIFICATION_DATE } from "./sources";

export type FeatureStatusBadge =
  | "Included in Shopify Basic"
  | "Included in Nirman Studio Setup"
  | "Optional Setup"
  | "Third-Party Charges Apply"
  | "Usage-Based Charges"
  | "Shopify Plan Limitation";

export interface ShopifyFeatureItem {
  id: string;
  title: string;
  description: string;
  category: string;
  businessBenefit: string;
  includedInShopifyBasic: boolean;
  includedInAgencyPackage: boolean;
  requiresThirdParty: boolean;
  requiresHigherPlan: boolean;
  setupPrice: number | null;
  recurringPrice: number | null;
  usageBased: boolean;
  limitations: string | null;
  dependencies: string[];
  conflictingAddons: string[];
  officialSource: string;
  lastVerifiedDate: string;
  statuses: FeatureStatusBadge[];
}

export interface ShopifyFeatureCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  categoryNote?: string;
}

export const SHOPIFY_FEATURE_CATEGORIES: ShopifyFeatureCategory[] = [
  { id: "storefront", code: "01", title: "Online Storefront", shortTitle: "Storefront", summary: "Customer-facing pages, themes, browsing, cart, checkout, and domain setup.", categoryNote: "Free Shopify themes are configured in the ₹30,000 package. Paid/premium themes require a separate theme purchase." },
  { id: "products", code: "02", title: "Product Management", shortTitle: "Products", summary: "Catalog listings, media, variants, SKU tracking, CSV tools, and publishing.", categoryNote: "Shopify allows unlimited product listings. Nirman Studio's initial manual upload allowance is suggested at 50 products using client-provided content (editable; pending final approval)." },
  { id: "admin", code: "03", title: "Admin Dashboard", shortTitle: "Admin", summary: "Central command panel for sales, orders, customers, reports, and mobile access.", categoryNote: "Shopify Basic includes 0 additional regular staff accounts (store owner login only). Authorized agency collaborators can still receive collaborator access." },
  { id: "inventory", code: "04", title: "Inventory Management", shortTitle: "Inventory", summary: "Stock counts, real-time tracking, adjustments, transfers, and up to 10 locations.", categoryNote: "Advanced warehouse automation and specialized inventory sync may require external applications." },
  { id: "orders", code: "05", title: "Order Management", shortTitle: "Orders", summary: "Order lifecycle, edits, refunds, returns, confirmations, and fulfillment tracking.", categoryNote: "Recording a return inside Shopify and physically collecting a returned shipment from a customer are separate operations." },
  { id: "customers", code: "06", title: "Customer Management", shortTitle: "Customers", summary: "Customer profiles, contact storage, segmentation, tags, notes, and history." },
  { id: "payments", code: "07", title: "Payments and Checkout", shortTitle: "Payments", summary: "Secure checkout, third-party Indian gateways, UPI, cards, net banking, and COD.", categoryNote: "Shopify Payments is not currently available in India. Payment gateway registration, bank verification, and KYC require store owner participation." },
  { id: "shipping", code: "08", title: "Shipping and Delivery Settings", shortTitle: "Shipping", summary: "Shipping zones, flat/weight/value rules, local delivery, pickup, and tracking.", categoryNote: "Live third-party carrier-calculated checkout rates are not natively included on Shopify Basic. Physical courier pickup and delivery are separate from Shopify software." },
  { id: "marketing", code: "09", title: "Marketing and Promotions", shortTitle: "Marketing", summary: "Discounts, offers, gift cards, email marketing, automations, and sales channels.", categoryNote: "Some tools require first-party or third-party apps with usage limits or charges. Professional ad/marketing campaign management is a separate service." },
  { id: "seo", code: "10", title: "SEO and Discoverability", shortTitle: "SEO", summary: "Page titles, meta descriptions, sitemaps, canonicals, redirects, and SSL.", categoryNote: "Shopify provides technical SEO capabilities. Ongoing keyword research, content writing, link building, and ranking campaigns are separate services and no rankings are guaranteed." },
  { id: "analytics", code: "11", title: "Analytics and Reporting", shortTitle: "Analytics", summary: "Real-time sales, revenue, traffic, conversion, product, and customer reports.", categoryNote: "Shopify advertises standard reports and analytics tools on Basic; check Shopify India pricing for current live report counts." },
  { id: "hosting", code: "12", title: "Hosting and Security", shortTitle: "Hosting", summary: "Managed web hosting, SSL encryption, platform updates, and domain connection.", categoryNote: "Custom domain purchases, renewals, business email hosting, and independent store backups are separate expenses." },
  { id: "ai", code: "13", title: "AI and Automation", shortTitle: "AI & Flow", summary: "Shopify Sidekick, AI-assisted content, and Shopify Flow automation workflows.", categoryNote: "Subject to regional availability, plan restrictions, and usage limits. A custom AI customer support chatbot is NOT included in standard Shopify Basic." },
  { id: "additional", code: "14", title: "Additional Platform Capabilities", shortTitle: "More", summary: "Mobile app, App Store ecosystem, Markets, translations, B2B limits, APIs, and support.", categoryNote: "Availability varies by region, payment provider eligibility, app installation, and current Shopify Basic restrictions." },
];

type RawFeatureTuple = [
  string, // title
  string, // description
  string, // businessBenefit
  FeatureStatusBadge[], // statuses
  string | null, // limitation
];

function buildCategory(
  categoryId: string,
  sourceKey: string,
  items: RawFeatureTuple[]
): ShopifyFeatureItem[] {
  const sourceUrls: Record<string, string> = {
    indiaPricing: "https://www.shopify.com/in/pricing",
    basicPlan: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/basic-shopify-plan",
    manualPayments: "https://help.shopify.com/en/manual/payments/manual-payments",
    shippingRates: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates",
    whatsappApps: "https://apps.shopify.com/whatsapp",
  };

  return items.map(([title, description, businessBenefit, statuses, limitations], idx) => ({
    id: `${categoryId}-${idx + 1}`,
    title,
    description,
    category: categoryId,
    businessBenefit,
    includedInShopifyBasic: statuses.includes("Included in Shopify Basic"),
    includedInAgencyPackage: statuses.includes("Included in Nirman Studio Setup"),
    requiresThirdParty: statuses.includes("Third-Party Charges Apply"),
    requiresHigherPlan: statuses.includes("Shopify Plan Limitation"),
    setupPrice: null,
    recurringPrice: null,
    usageBased: statuses.includes("Usage-Based Charges"),
    limitations,
    dependencies: [],
    conflictingAddons: [],
    officialSource: sourceUrls[sourceKey] ?? sourceUrls.basicPlan,
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
    statuses,
  }));
}

const BASIC = "Included in Shopify Basic" as const;
const AGENCY = "Included in Nirman Studio Setup" as const;
const OPT = "Optional Setup" as const;
const THIRD = "Third-Party Charges Apply" as const;
const USAGE = "Usage-Based Charges" as const;
const LIMIT = "Shopify Plan Limitation" as const;

export const SHOPIFY_FEATURES: ShopifyFeatureItem[] = [
  ...buildCategory("storefront", "basicPlan", [
    ["Complete online store", "Full hosted e-commerce website ready to publish products and accept online orders.", "Run a branded online storefront without managing servers.", [BASIC, AGENCY], null],
    ["Customizable storefront", "Drag-and-drop section editor for rearranging layouts, text, images, and promotions.", "Update banners and sections easily without coding.", [BASIC, AGENCY], null],
    ["Free Shopify themes", "Official free themes built for speed, reliability, and mobile shopping.", "Launch with a clean design at zero extra theme license cost.", [BASIC, AGENCY], null],
    ["Access to paid themes", "Option to purchase premium themes from the Shopify Theme Store for specialized designs.", "Unlock extra visual presets if your business wants them later.", [BASIC, THIRD], "Premium theme licenses require a separate purchase."],
    ["Responsive layouts", "Adaptive layout tuned across phones, tablets, laptops, and desktops.", "Keep browsing smooth for mobile-first shoppers.", [BASIC, AGENCY], null],
    ["Homepage", "Primary landing storefront highlighting collections, products, and brand story.", "Guide visitors straight to key products.", [BASIC, AGENCY], null],
    ["Product listing pages", "Organized catalog grids showing prices, images, and quick navigation.", "Help customers scan available products quickly.", [BASIC, AGENCY], null],
    ["Product detail pages", "Dedicated page per product with gallery, options, descriptions, and checkout button.", "Answer buyer questions clearly before checkout.", [BASIC, AGENCY], null],
    ["Product collections", "Manual or automated groupings of related products.", "Feature bestsellers, new arrivals, or promotional groups.", [BASIC, AGENCY], null],
    ["Product categories", "Structured taxonomy organizing products into clear browsable types.", "Makes catalog navigation intuitive for new visitors.", [BASIC, AGENCY], null],
    ["Product search", "Built-in search bar surfacing matching products across the catalog.", "Shortens time-to-product for high-intent buyers.", [BASIC, AGENCY], null],
    ["Navigation menus", "Customizable header and footer menus linking collections and key pages.", "Keeps store exploration clear and uncluttered.", [BASIC, AGENCY], null],
    ["Shopping cart", "Cart drawer or page allowing quantity adjustments before checkout.", "Encourages multi-product online orders.", [BASIC, AGENCY], null],
    ["Secure checkout", "HTTPS-protected checkout collecting address, shipping, and payment info.", "Builds buyer trust during purchase completion.", [BASIC, AGENCY], "Checkout design customization is limited on Basic."],
    ["Customer accounts", "Optional login space for customers to view past orders and saved addresses.", "Streamlines repeat orders and status checks.", [BASIC, AGENCY], null],
    ["Contact pages", "Dedicated enquiry and business contact page for buyer support.", "Gives customers a direct way to reach the store owner.", [BASIC, AGENCY], null],
    ["Policy pages", "Standard slots for Privacy, Refund, Shipping, and Terms policies.", "Clarifies store rules before checkout.", [BASIC, AGENCY], "Uses client-approved content; no legal drafting included."],
    ["Blog functionality", "Built-in publishing section for announcements, guides, and updates.", "Supports organic search visibility and buyer education.", [BASIC, OPT], null],
    ["Custom domain connection", "Connect your own brand domain (e.g., yourbusiness.in) to Shopify.", "Gives your online store a professional web address.", [BASIC, AGENCY, THIRD], "Domain purchase & annual renewals are billed separately."],
    ["Promotional announcement bars", "Slim top banner displaying offers, notices, or shipping thresholds.", "Draws immediate attention to key business messages.", [BASIC, AGENCY], null],
  ]),

  ...buildCategory("products", "basicPlan", [
    ["Unlimited product listings on Shopify", "No cap on the number of products stored inside your Shopify catalog.", "Grow your catalog freely without upgrading plans for SKU limits.", [BASIC], "Nirman Studio manual upload service has a separate agreed limit (suggested 50 products)."],
    ["Add products", "Create new listings anytime from desktop or the Shopify mobile app.", "Launch new stock as soon as it arrives.", [BASIC, AGENCY], null],
    ["Edit products", "Update prices, titles, images, descriptions, and stock instantaneously.", "Keep store details accurate every day.", [BASIC, AGENCY], null],
    ["Delete products", "Archive or permanently remove discontinued products.", "Keep the active catalog clean for customers.", [BASIC], null],
    ["Product images", "Upload multiple high-resolution product photos with reordering.", "Helps customers evaluate products clearly.", [BASIC, AGENCY], null],
    ["Product videos", "Attach product demonstration clips directly inside the gallery.", "Explains usage and detail better than static images.", [BASIC], null],
    ["Product descriptions", "Rich-text editing area for specifications, benefits, and FAQs.", "Improves buyer confidence and search discoverability.", [BASIC, AGENCY], null],
    ["Product pricing", "Set standard selling prices in INR with clean display formatting.", "Transparent pricing across collections and checkout.", [BASIC, AGENCY], null],
    ["Compare-at pricing", "Display original price alongside discounted sale price.", "Highlights promotions visually on product cards.", [BASIC, AGENCY], null],
    ["Product variants", "Configure multiple versions of a product such as size, pack, or color.", "Manage variations cleanly under one listing.", [BASIC, AGENCY], null],
    ["Product options", "Structured dropdown or button selectors for buyer choices.", "Prevents incorrect order selections.", [BASIC, AGENCY], null],
    ["SKU management", "Assign unique stock-keeping codes to every product or variant.", "Reduces packing errors and improves tracking.", [BASIC, AGENCY], null],
    ["Barcode management", "Store barcode values for inventory lookup and labeling.", "Prepares catalog for retail or warehouse workflows.", [BASIC], null],
    ["Product tags", "Internal labels for filtering, automated collections, and search.", "Speeds up catalog organization at scale.", [BASIC, AGENCY], null],
    ["Product collections", "Group listings manually or automatically using rules.", "Creates focused landing pages for promotions.", [BASIC, AGENCY], null],
    ["Bulk product import", "Upload multiple product records together via spreadsheet.", "Saves hours when onboarding larger catalogs.", [BASIC, OPT], null],
    ["CSV import and export", "Export or re-import catalog backups, prices, and stock levels.", "Convenient for bulk updates and record keeping.", [BASIC], null],
    ["Draft products", "Save unfinished listings privately before publishing live.", "Review copy and pricing before customers see them.", [BASIC], null],
    ["Product availability", "Control whether products are active across web or other channels.", "Schedule launches smoothly across sales channels.", [BASIC, AGENCY], null],
    ["Product publishing", "One-click toggle to publish or hide listings anytime.", "Instantly react to stock changes or seasons.", [BASIC, AGENCY], null],
    ["Digital product support via apps", "Deliver downloadable files using compatible Shopify App Store tools.", "Supports non-physical offerings when needed.", [BASIC, THIRD, OPT], "Requires a compatible first-party or third-party app."],
  ]),

  ...buildCategory("admin", "basicPlan", [
    ["Centralized Shopify administration", "Single browser-based control panel managing the entire online store.", "Monitor operations without switching platforms.", [BASIC, AGENCY], null],
    ["Store overview", "Home dashboard showing recent activity, tasks, and pending orders.", "See what needs attention each morning.", [BASIC], null],
    ["Sales overview", "Snapshot of total orders and sales across chosen date ranges.", "Track daily business momentum quickly.", [BASIC], null],
    ["Revenue tracking", "Gross and net sales totals separated from discounts and refunds.", "Gives clear visibility into online revenue.", [BASIC], null],
    ["Order statistics", "Counts for open, unfulfilled, fulfilled, and refunded orders.", "Helps prevent delayed dispatches.", [BASIC], null],
    ["Product performance", "Identify which products generate the most views and orders.", "Guides smarter restocking decisions.", [BASIC], null],
    ["Customer information", "View contact details, shipping addresses, and purchase summaries.", "Supports faster customer communication.", [BASIC], null],
    ["Inventory information", "Check low-stock and out-of-stock products in one view.", "Helps avoid missed sales on popular items.", [BASIC], null],
    ["Sales reports", "Prebuilt sales summaries exportable for accounting review.", "Saves time during monthly reconciliation.", [BASIC], null],
    ["Store traffic insights", "See visits, referral channels, and top landing pages.", "Understand where online shoppers come from.", [BASIC], null],
    ["Conversion analytics", "Track checkout funnel completion from session to paid order.", "Spot where buyers drop off during purchase.", [BASIC], null],
    ["Mobile store management", "Official Shopify iOS/Android app for alerts, orders, and stock edits.", "Run core store tasks directly from your phone.", [BASIC], null],
    ["Dashboard customization", "Pin key metrics and saved reports where supported by Basic.", "Keep daily operational KPIs front and center.", [BASIC], null],
    ["Shopify collaborator access", "Grant permission-scoped partner/agency access without staff seats.", "Lets Nirman Studio assist securely without your password.", [BASIC, AGENCY], "Regular employee staff accounts (0 included) require a higher Shopify plan."],
  ]),

  ...buildCategory("inventory", "basicPlan", [
    ["Stock quantity management", "Set and update exact available counts per product or variant.", "Prevents selling unavailable inventory.", [BASIC, AGENCY], null],
    ["Real-time inventory updates", "Stock decrements automatically when orders are placed.", "Reduces overselling during busy periods.", [BASIC, AGENCY], null],
    ["Product availability", "Mark items in stock or unavailable directly on the storefront.", "Keeps customer expectations accurate.", [BASIC, AGENCY], null],
    ["Inventory tracking", "Toggle quantity tracking individually for each product.", "Flexible for made-to-order vs ready stock.", [BASIC, AGENCY], null],
    ["Out-of-stock management", "Automatically displays sold-out state when stock hits zero.", "Protects store credibility with buyers.", [BASIC, AGENCY], null],
    ["Inventory adjustments", "Log manual restocks, damages, or corrections with reason tags.", "Maintains clean stock records.", [BASIC], null],
    ["Inventory transfers", "Record incoming supplier shipments or moves between locations.", "Tracks stock in transit cleanly.", [BASIC], null],
    ["Inventory history", "Audit trail showing who or what order changed a quantity.", "Makes discrepancies easy to trace.", [BASIC], null],
    ["Stock across locations", "Track counts across separate shops, offices, or storage spaces.", "Central visibility for multi-site businesses.", [BASIC], null],
    ["Up to 10 inventory locations", "Shopify Basic supports up to 10 active inventory/fulfillment locations.", "Room to grow from one site to multiple branches.", [BASIC], "Locations beyond 10 require upgrading or alternate setup."],
    ["Inventory reports", "Summary views of low-stock items, turnover, and valuation.", "Supports smarter purchase planning.", [BASIC], null],
    ["Continue selling when out of stock", "Optional setting permitting backorders when stock is zero.", "Capture pre-orders when restocks are confirmed.", [BASIC], null],
  ]),

  ...buildCategory("orders", "basicPlan", [
    ["New order notifications", "Instant email and mobile app alerts whenever an order arrives.", "Respond quickly to pack and dispatch.", [BASIC, AGENCY], null],
    ["Order creation", "Structured order records created automatically on checkout.", "Eliminates manual spreadsheet entry.", [BASIC, AGENCY], null],
    ["Order history", "Searchable archive of every past and current online order.", "Instant lookup for repeat buyers or disputes.", [BASIC], null],
    ["Order status", "Clear lifecycle tags from Open through Completed or Archived.", "Keeps daily order queues organized.", [BASIC, AGENCY], null],
    ["Payment status", "Shows Paid, Pending, Partially Paid, or Refunded clearly.", "Prevents accidental dispatch of unpaid orders.", [BASIC, AGENCY], null],
    ["Fulfillment status", "Tracks Unfulfilled, Partially Fulfilled, and Fulfilled orders.", "Ensures nothing slips through packing.", [BASIC, AGENCY], null],
    ["Manual order creation", "Create orders manually for phone or walk-in buyers.", "Keep all sales records inside one dashboard.", [BASIC], null],
    ["Draft orders", "Prepare custom quotes or invoice links before payment.", "Useful for bulk or custom customer orders.", [BASIC], null],
    ["Order cancellation", "Cancel orders cleanly with optional restock and customer notice.", "Handle buyer changes neatly.", [BASIC], null],
    ["Order editing", "Adjust items or quantities inside eligible orders before dispatch.", "Fix minor errors without recreating orders.", [BASIC], null],
    ["Refund management", "Issue full or partial refunds via supported payment gateways.", "Maintains accurate revenue and order logs.", [BASIC], "Gateway refund timelines depend on the payment provider."],
    ["Return management", "Track return requests and restock returned inventory inside Shopify.", "Keeps post-purchase operations transparent.", [BASIC], "Physical return pickup & courier handling are separate operations."],
    ["Customer order history", "Complete purchase timeline grouped under each customer profile.", "Helps personalize support and repeat offers.", [BASIC], null],
    ["Tracking number entry", "Add courier tracking codes and carrier links to fulfilled orders.", "Customers can follow shipment status directly.", [BASIC, AGENCY], "Automated carrier sync requires shipping integrations."],
    ["Order confirmation emails", "Automated receipt sent to buyers right after placing an order.", "Reassures customers instantly.", [BASIC, AGENCY], null],
    ["Shipping confirmation emails", "Automated dispatch email with tracking info on fulfillment.", "Reduces 'where is my order' enquiries.", [BASIC, AGENCY], null],
    ["Order status page", "Self-service web page linked inside order emails.", "Gives buyers 24/7 visibility into order progress.", [BASIC], null],
    ["Order export", "Download filtered orders as CSV for accounting or packing.", "Integrates smoothly with offline spreadsheets.", [BASIC], null],
    ["Partial fulfillment", "Ship available items immediately and remaining items separately.", "Improves buyer experience on split shipments.", [BASIC], null],
  ]),

  ...buildCategory("customers", "basicPlan", [
    ["Customer accounts", "Registered accounts storing saved addresses and past orders.", "Simplifies repeat purchasing.", [BASIC, AGENCY], null],
    ["Customer profiles", "Central record combining contact info, notes, and spending.", "Single source of truth per buyer.", [BASIC], null],
    ["Customer contact details", "Email and phone details captured during checkout or signup.", "Enables smooth order communication.", [BASIC], null],
    ["Customer addresses", "Multiple delivery addresses saved for convenience.", "Faster checkout for returning buyers.", [BASIC], null],
    ["Customer order history", "Chronological view of every order placed by a customer.", "Quick context during support calls.", [BASIC], null],
    ["Customer segmentation", "Group customers by order count, spend, or behavior.", "Target relevant promotions cleanly.", [BASIC], null],
    ["Customer tags", "Custom internal labels such as Wholesale or Repeat.", "Simplifies account filtering.", [BASIC], null],
    ["Customer notes", "Private notes visible only to the store owner.", "Record delivery preferences or special requests.", [BASIC], null],
    ["Customer groups", "Saved filtered segments reusable for email campaigns.", "Saves time when sending updates.", [BASIC], null],
    ["Customer communication", "Send order notices and contact updates from admin.", "Keeps buyers informed without leaving Shopify.", [BASIC], null],
    ["Customer marketing preferences", "Track email/SMS opt-in consent cleanly.", "Supports respectful permission-based marketing.", [BASIC], null],
    ["Customer data import and export", "Move customer records via CSV with full ownership.", "You retain complete ownership of your customer list.", [BASIC], null],
    ["Unlimited customer contacts", "No cap on customer profiles stored in Shopify.", "Scale your buyer base freely.", [BASIC], null],
    ["Returning customer insights", "Reports comparing first-time vs repeat customer orders.", "Measures loyalty and store health over time.", [BASIC], null],
  ]),

  ...buildCategory("payments", "manualPayments", [
    ["Secure checkout", "PCI-compliant hosted checkout handled by Shopify infrastructure.", "Protects customer payment credentials.", [BASIC, AGENCY], null],
    ["Third-party payment gateway integration", "Connect supported Indian gateways (e.g., Razorpay, Cashfree, PayU, CCAvenue).", "Accept online payments directly into your bank account.", [BASIC, AGENCY, THIRD], "Shopify Payments is not available in India. Gateway approval & KYC require client participation; Shopify charges 2% third-party fee on Basic."],
    ["UPI payments", "Accept UPI apps (via your connected Indian payment gateway).", "Popular, low-friction checkout option for Indian buyers.", [BASIC, AGENCY, THIRD], "Subject to payment provider approval and fee terms."],
    ["Debit card payments", "Support domestic debit cards through your approved gateway.", "Covers wide customer payment preferences.", [BASIC, AGENCY, THIRD], null],
    ["Credit card payments", "Accept major credit cards through your approved gateway.", "Supports higher-value online orders.", [BASIC, AGENCY, THIRD], null],
    ["Net banking payments", "Direct bank transfer checkout via supported gateways.", "Trusted option for desktop and business buyers.", [BASIC, AGENCY, THIRD], null],
    ["Wallet payments", "Supported digital wallets depending on your payment gateway.", "Adds convenience at checkout.", [BASIC, THIRD], "Availability depends on gateway eligibility."],
    ["Manual Cash on Delivery", "Accept pay-on-delivery orders recorded manually in Shopify.", "Helps convert first-time online buyers.", [BASIC, AGENCY], "No Shopify third-party transaction fee applies to manual COD, though courier COD fees may still apply. Automated OTP/WhatsApp COD verification is optional."],
    ["Manual bank transfer", "Display offline bank transfer instructions for eligible orders.", "Useful for wholesale or high-value manual invoices.", [BASIC, OPT], null],
    ["Payment status tracking", "Track pending, authorized, paid, and failed statuses clearly.", "Avoids shipping unpaid orders.", [BASIC, AGENCY], null],
    ["Refund processing", "Trigger online refunds through your connected payment gateway.", "Streamlines customer dispute resolution.", [BASIC], null],
    ["Discount codes", "Create percentage, fixed, or free-shipping codes for checkout.", "Drives repeat orders and seasonal sales.", [BASIC, AGENCY], null],
    ["Gift cards", "Sell or issue digital store gift cards redeemable at checkout.", "Encourages gifting and repeat visits.", [BASIC, OPT], null],
    ["Checkout branding (Basic limits)", "Upload logo, accent colors, and fonts on checkout.", "Maintains cohesive brand trust at payment.", [BASIC, LIMIT], "Deep custom checkout logic/layout modifications require Shopify Plus."],
    ["Abandoned checkout recovery", "Automatically remind shoppers who left items before paying.", "Helps recover missed online orders.", [BASIC, AGENCY], null],
  ]),

  ...buildCategory("shipping", "shippingRates", [
    ["Shipping zones", "Define delivery regions (India, states, or international zones).", "Control where you ship and what you charge.", [BASIC, AGENCY], null],
    ["Shipping profiles", "Assign custom shipping rules to specific product groups.", "Handles heavy or special items accurately.", [BASIC], null],
    ["Flat shipping rates", "Charge one fixed delivery fee per order or zone.", "Simple and predictable checkout pricing.", [BASIC, AGENCY], null],
    ["Free shipping rules", "Offer free delivery above a chosen minimum order value.", "Encourages larger shopping carts.", [BASIC, AGENCY], null],
    ["Weight-based shipping rates", "Scale delivery charges automatically based on total cart weight.", "Matches courier slab costs more closely.", [BASIC, OPT], null],
    ["Order-value-based shipping rates", "Set tiered delivery charges by cart subtotal.", "Balances shipping margins flexibly.", [BASIC, OPT], null],
    ["Local delivery configuration", "Offer nearby delivery with minimum spend or radius rules.", "Ideal for local business fulfillment.", [BASIC, OPT], null],
    ["Local pickup configuration", "Allow buyers to order online and collect from your location.", "Saves shipping fees and speeds handover.", [BASIC, AGENCY], null],
    ["Shipping address collection", "Validated delivery details captured automatically at checkout.", "Reduces address errors before dispatch.", [BASIC, AGENCY], null],
    ["Fulfillment management", "Mark orders fulfilled and attach carrier details inside admin.", "Tracks dispatch workflow end-to-end.", [BASIC, AGENCY], "Physical courier pickup & delivery are separate external services."],
    ["Tracking number management", "Store and share shipment tracking codes per order.", "Improves post-purchase transparency.", [BASIC, AGENCY], null],
    ["Shipment status updates", "Update delivery milestones manually or via shipping apps.", "Keeps buyers informed until delivery.", [BASIC], null],
    ["Shipping confirmation emails", "Automatic dispatch alert emailed with tracking links.", "Reassures buyers immediately after pickup.", [BASIC, AGENCY], null],
    ["Live third-party carrier-calculated checkout rates", "Pull live external courier rates automatically inside Shopify checkout.", "Exact real-time delivery quotes per pincode.", [LIMIT, THIRD], "NOT natively included on Shopify Basic. Typically requires a higher plan, add-on eligibility, or aggregator app setup."],
  ]),

  ...buildCategory("marketing", "whatsappApps", [
    ["Discount codes", "Shareable coupon codes for promotions or repeat buyers.", "Drives immediate conversions.", [BASIC, AGENCY], null],
    ["Automatic discounts", "Apply savings automatically in cart without typing a code.", "Reduces checkout friction during sales.", [BASIC], null],
    ["Percentage & fixed discounts", "Flexible % off or flat INR off campaigns.", "Tailor offers to margins cleanly.", [BASIC, AGENCY], null],
    ["Buy X Get Y offers", "Bundle incentives rewarding larger product orders.", "Increases average order value.", [BASIC], null],
    ["Free shipping offers", "Promotional free delivery rules across eligible zones.", "Boosts checkout completion rates.", [BASIC, AGENCY], null],
    ["Gift cards", "Redeemable digital balance codes for customers.", "Encourages repeat store visits.", [BASIC], null],
    ["Customer segmentation", "Target messages toward repeat, VIP, or inactive buyers.", "Higher relevance with less spam.", [BASIC], null],
    ["Email marketing tools", "Built-in Shopify Email campaigns for launches and updates.", "Stay connected with opted-in customers.", [BASIC, USAGE], "Free monthly send allowances apply; excess sends incur usage-based charges."],
    ["Marketing automation", "Automated welcome, win-back, and checkout reminder flows.", "Saves manual follow-up time.", [BASIC, USAGE], "Usage limits or third-party app costs may apply."],
    ["Abandoned checkout recovery", "Automated reminder email for unfinished online checkouts.", "Recovers lost sales automatically.", [BASIC, AGENCY], null],
    ["Lead capture", "Newsletter signup forms and popup options.", "Builds an owned buyer contact list.", [BASIC, OPT], null],
    ["Customer chat (Shopify tools)", "On-site chat widget such as Shopify Inbox where enabled.", "Answers pre-purchase questions quickly.", [BASIC, OPT], "Not the same as automated WhatsApp API workflows."],
    ["Social selling integrations", "Connect catalogs with Facebook/Instagram sales channels.", "Helps shoppers discover products socially.", [BASIC, OPT, THIRD], "Account eligibility & ad spend are separate."],
    ["Marketplace integrations", "Optional apps syncing catalog listings to marketplaces.", "Expands reach beyond your direct website.", [BASIC, THIRD, OPT], "Third-party app fees and marketplace commissions apply."],
    ["Campaign performance tracking", "Attribution snapshots linking traffic sources to orders.", "Shows which channels drive revenue.", [BASIC], "Professional marketing campaign management is a separate service."],
  ]),

  ...buildCategory("seo", "indiaPricing", [
    ["Editable page titles", "Customize search result titles on every page and product.", "Targets relevant buyer search phrases.", [BASIC, AGENCY], null],
    ["Meta descriptions", "Write compelling search snippets for pages and collections.", "Improves click-through rate from search.", [BASIC, AGENCY], null],
    ["Product & collection SEO settings", "Fine-tune URL handles, titles, and previews per item.", "Clean search-friendly catalog structure.", [BASIC, AGENCY], null],
    ["Image alternative text", "Add descriptive alt text for accessibility and image search.", "Helps images index properly.", [BASIC, AGENCY], null],
    ["Automatic sitemap generation", "Shopify auto-updates sitemap.xml as products change.", "Helps search engines discover new pages.", [BASIC], null],
    ["Canonical URLs", "Prevents duplicate URL issues across collections and variants.", "Protects search equity automatically.", [BASIC], null],
    ["URL redirects", "Redirect old links cleanly when reorganizing catalogs.", "Avoids broken 404 pages during updates.", [BASIC], null],
    ["Blog functionality", "Publish helpful informational content on your own domain.", "Supports long-term organic discovery.", [BASIC, OPT], null],
    ["Search engine indexing support", "Robots rules and clean markup for crawlers.", "Ready for Google Search Console submission.", [BASIC, AGENCY], "Ongoing keyword research, content writing, link building, and ranking optimization are separate services. Rankings are never guaranteed."],
    ["Mobile-responsive design & SSL", "Fast mobile experience served over HTTPS.", "Supports core usability & trust signals.", [BASIC, AGENCY], null],
  ]),

  ...buildCategory("analytics", "indiaPricing", [
    ["Sales & revenue reports", "Track gross sales, discounts, returns, and net revenue.", "Clear snapshot of online business growth.", [BASIC], null],
    ["Customer reports", "Analyze new vs returning buyers and lifetime order value.", "Spot loyal customer segments.", [BASIC], null],
    ["Product performance reports", "See top-selling and slow-moving products clearly.", "Guides better inventory investment.", [BASIC], null],
    ["Inventory reports", "Monitor stock availability and sell-through trends.", "Reduces dead stock and stockouts.", [BASIC], null],
    ["Traffic & conversion tracking", "Review visitor sessions, cart additions, and checkout rate.", "Pinpoints conversion bottlenecks.", [BASIC], null],
    ["Average order value (AOV)", "Monitors revenue earned per online order over time.", "Measures bundle and discount effectiveness.", [BASIC], null],
    ["Sales by channel", "Compare direct website sales vs connected channels.", "Clarifies channel performance.", [BASIC], null],
    ["Live store activity", "Real-time dashboard view of active visitors and orders.", "Monitor campaign launches as they happen.", [BASIC], null],
    ["Custom analytics & report exports", "Filter, save, and export reports to CSV where supported.", "Easy sharing with accountants or teams.", [BASIC], "Verify exact live report counts against current Shopify India pricing documentation."],
  ]),

  ...buildCategory("hosting", "basicPlan", [
    ["Managed Shopify hosting", "Enterprise-grade cloud hosting included with your Shopify plan.", "No separate VPS, cPanel, or server bills.", [BASIC], null],
    ["Unlimited web hosting bandwidth", "Handles traffic spikes without manual server scaling.", "Store stays online during promotions.", [BASIC], null],
    ["SSL certificate & HTTPS", "Automatic encryption across every page and checkout.", "Protects customer privacy and trust.", [BASIC, AGENCY], null],
    ["Platform infrastructure & security updates", "Shopify manages patches, uptime, and PCI compliance.", "Zero server maintenance headaches.", [BASIC], null],
    ["Two-factor authentication support", "Protect the store owner account with 2FA verification.", "Strongly reduces unauthorized login risk.", [BASIC], null],
    ["Shopify-provided myshopify.com address", "Permanent built-in store handle included with every account.", "Available immediately before domain setup.", [BASIC], null],
    ["Custom domain connection", "Link your own brand domain smoothly over HTTPS.", "Reinforces brand credibility.", [BASIC, AGENCY, THIRD], "Domain purchase, renewals, business email hosting & independent backup tools are separate expenses."],
  ]),

  ...buildCategory("ai", "indiaPricing", [
    ["Shopify Sidekick", "Built-in commerce assistant where available for Basic stores.", "Speeds up routine admin queries and tasks.", [BASIC], "Subject to regional rollout, plan rules & usage limits."],
    ["AI-assisted product descriptions", "Draft clean baseline descriptions inside product editor.", "Saves time when onboarding new products.", [BASIC], "Always review & edit AI output for accuracy."],
    ["AI-assisted store content & design", "Assisted copy and layout suggestions inside Shopify tools.", "Helps iterate quickly on page drafts.", [BASIC], "Subject to availability and usage limits."],
    ["Shopify Flow", "Trigger-based automation workflows where supported on Basic.", "Automates tagging, alerts, and simple tasks.", [BASIC], "Advanced ERP/custom AI logic may require separate tools."],
    ["Marketing & checkout automations", "Automated follow-ups for abandoned checkouts and signups.", "Consistent buyer touchpoints with less effort.", [BASIC, USAGE], "Usage limits or app fees may apply."],
    ["AI-assisted reporting", "Guided exploration of sales trends inside analytics.", "Faster insight discovery for non-technical owners.", [BASIC], null],
    ["Custom AI customer support chatbot", "Dedicated conversational chatbot trained on your business catalog.", "Handles common pre-sale queries 24/7.", [OPT, THIRD, USAGE], "NOT included in standard Shopify Basic; available as an optional add-on / third-party tool."],
  ]),

  ...buildCategory("additional", "basicPlan", [
    ["Shopify mobile application", "Manage orders, inventory, and sales alerts on iOS/Android.", "Stay connected on the go.", [BASIC], null],
    ["Shopify App Store access", "Install free and paid extensions as your business grows.", "Add reviews, logistics, invoicing, or loyalty anytime.", [BASIC, THIRD], "Paid apps carry their own monthly or usage fees."],
    ["Social commerce & marketplaces", "Optional connections to social catalogs and marketplaces.", "Meet customers across more channels.", [BASIC, OPT, THIRD], "Approval & third-party fees may apply."],
    ["Shopify Markets & storefront translations", "Tools supporting regional pricing and multi-language storefronts.", "Prepare for wider regional or global selling.", [BASIC, OPT], "International payment availability, duties & taxes depend on merchant eligibility."],
    ["B2B catalogs (Basic limits)", "Basic catalog options where currently supported.", "Sell selectively to business buyers.", [BASIC, LIMIT], "Full native B2B suites require higher plans such as Shopify Plus."],
    ["Basic Point of Sale (POS)", "In-person selling sync with online inventory.", "Connects offline counter with online store.", [BASIC, LIMIT], "Advanced POS Pro features require an extra paid POS Pro subscription."],
    ["Shopify APIs (Basic limits)", "Connect approved apps and custom integrations within rate limits.", "Enables workflow extensions as needed.", [BASIC, LIMIT], "Higher API tiers & protected scopes require higher plans."],
    ["Shopify collaborator accounts", "Secure permission-based access for Nirman Studio or developers.", "No regular staff slot consumed.", [BASIC, AGENCY], null],
    ["Shopify 24/7 live chat support", "Direct platform support from Shopify for account & billing help.", "Round-the-clock vendor assistance.", [BASIC], null],
  ]),
];
