import mongoose from "mongoose";
import { User, Customer, Invoice, Counter } from "./models/index.js";
import { generateInvoiceNumber } from "../modules/invoices/invoices.numbering.js";
import { seedPlans } from "../modules/billing/plans.seed.js";
import { env } from "../config/env.js";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Development seed. Wipes and repopulates the database with one demo tenant.
 *
 * Guarded against production so an accidental `npm run db:seed` against a live
 * connection string cannot destroy real data.
 */
async function seed() {
  if (env.NODE_ENV === "production") {
    console.error("Refusing to seed in production.");
    process.exit(1);
  }

  // The seed deletes every user, customer and invoice, so NODE_ENV alone is not
  // enough: a hosted connection string in a local .env must be refused too.
  const host = env.MONGO_URI.replace(/^mongodb(\+srv)?:\/\//, "").replace(/^[^/]*@/, "");
  if (!/^(localhost|127\.0\.0\.1)(:|\/|$)/.test(host)) {
    console.error("Refusing to seed: MONGO_URI is not a local database.");
    process.exit(1);
  }

  await mongoose.connect(env.MONGO_URI);
  console.log(`Connected to MongoDB (${env.NODE_ENV})`);

  await seedPlans();

  await Promise.all([
    User.deleteMany({}),
    Customer.deleteMany({}),
    Invoice.deleteMany({}),
    // Counters must reset too, otherwise invoice numbers keep climbing across reseeds.
    Counter.deleteMany({}),
  ]);

  const user = await User.create({
    clerkId: "user_demo123",
    email: "demo@invoicepilot.ai",
    name: "Demo User",
    company: "InvoicePilot Demo",
    role: "USER",
  });

  const admin = await User.create({
    clerkId: "user_admin123",
    email: "admin@invoicepilot.ai",
    name: "Admin User",
    role: "ADMIN",
  });

  const customers = await Customer.create(
    [
      ["Northwind Studio", "accounts@northwind.example", "Austin, TX"],
      ["Kestrel Labs", "billing@kestrel.example", "Bengaluru"],
      ["Marlow & Finch", "finance@marlowfinch.example", "London"],
      ["Bluepeak Logistics", "ap@bluepeak.example", "Karachi"],
      ["Tidewater Clinic", "office@tidewater.example", "Boston, MA"],
    ].map(([name, email, address]) => ({ userId: user._id, name, email, address }))
  );

  // [customer, work, quantity, unit price, days since issue, status]
  const demoInvoices = [
    [0, "Brand identity system", 1, 4200, 330, "PAID"],
    [1, "API integration", 32, 95, 296, "PAID"],
    [2, "Quarterly site maintenance", 3, 850, 262, "PAID"],
    [0, "Landing page design", 24, 110, 231, "PAID"],
    [3, "Warehouse dashboard", 48, 90, 200, "PAID"],
    [4, "Patient portal audit", 1, 3100, 171, "PAID"],
    [1, "Search rebuild", 60, 95, 139, "PAID"],
    [2, "Checkout redesign", 40, 120, 108, "PAID"],
    [0, "Design system rollout", 52, 115, 76, "PAID"],
    [3, "Driver app prototype", 1, 6800, 44, "OVERDUE"],
    [4, "Accessibility fixes", 18, 105, 24, "PAID"],
    [1, "Analytics pipeline", 36, 100, 15, "SENT"],
    [2, "Campaign microsite", 1, 3900, 9, "PAID"],
    [0, "Product illustration set", 12, 140, 5, "SENT"],
    [3, "Route planner discovery", 16, 95, 1, "DRAFT"],
  ] as const;

  for (const [customerIndex, description, quantity, unitPrice, daysAgo, status] of demoInvoices) {
    const subtotal = quantity * unitPrice;
    const tax = Math.round(subtotal * 18) / 100;
    const issuedAt = new Date(Date.now() - daysAgo * DAY_MS);
    // Uses the same counter the API uses, so invoices created through the API
    // after seeding continue the sequence instead of colliding with it.
    const invoiceNumber = await generateInvoiceNumber(user._id.toString());
    await Invoice.create({
      userId: user._id,
      customerId: customers[customerIndex]._id,
      invoiceNumber,
      status,
      currency: "USD",
      items: [{ description, quantity, unitPrice, total: subtotal }],
      subtotal,
      taxComponents: [{ name: "GST", rate: 18, amount: tax }],
      tax,
      discount: 0,
      total: subtotal + tax,
      issuedAt,
      dueDate: new Date(issuedAt.getTime() + 30 * DAY_MS),
      paidAt: status === "PAID" ? new Date(issuedAt.getTime() + Math.min(daysAgo, 8) * DAY_MS) : undefined,
    });
  }

  console.log("Seed complete:");
  console.log(`  User:    ${user.email} (${user.clerkId})`);
  console.log(`  Admin:   ${admin.email} (${admin.clerkId})`);
  console.log(`  Data:    ${customers.length} customers, ${demoInvoices.length} invoices`);

  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
