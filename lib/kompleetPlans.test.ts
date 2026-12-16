import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { KOMPLEET_HREF } from "./products.ts";
import {
  KOMPLEET_LOGIN_HREF,
  KOMPLEET_PLANS,
  KOMPLEET_PRICING_HREF,
  KOMPLEET_SIGNUP_HREF,
} from "./kompleetPlans.ts";

const EXPECTED = [
  {
    id: "free",
    name: "Free",
    priceMonthlyNaira: 0,
    priceAnnualNaira: 0,
    priceLabel: "₦0",
    priceSubline: "VAT included",
    everythingIn: undefined,
    features: [
      "Up to 10 invoices a month",
      "Expense tracking",
      "Bank statement import",
      "Profit and Loss and balance sheet",
    ],
    cta: "Start free",
    primary: true,
  },
  {
    id: "plus",
    name: "Plus",
    priceMonthlyNaira: 3_500,
    priceAnnualNaira: 38_500,
    priceLabel: "₦3,500 a month",
    priceSubline: "or ₦38,500 a year. VAT included",
    everythingIn: "Everything in Free, plus:",
    features: [
      "50 invoices a month",
      "VAT report",
      "NRS e invoicing (coming soon)",
    ],
    cta: "Choose Plus",
    primary: false,
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthlyNaira: 6_500,
    priceAnnualNaira: 68_250,
    priceLabel: "₦6,500 a month",
    priceSubline: "or ₦68,250 a year. VAT included",
    everythingIn: "Everything in Plus, plus:",
    features: [
      "200 invoices a month",
      "Dailee sales and stock",
    ],
    cta: "Choose Pro",
    primary: false,
  },
  {
    id: "max",
    name: "Max",
    priceMonthlyNaira: 11_500,
    priceAnnualNaira: 115_000,
    priceLabel: "₦11,500 a month",
    priceSubline: "or ₦115,000 a year. VAT included",
    everythingIn: "Everything in Pro, plus:",
    features: [
      "500 invoices a month",
      "Room for an even bigger team",
      "NRS e invoicing (coming soon)",
    ],
    cta: "Choose Max",
    primary: false,
  },
] as const;

describe("Kompleet public plans", () => {
  it("lists Free, Plus, Pro and Max with the documented amounts and lines", () => {
    assert.equal(KOMPLEET_PLANS.length, 4);
    assert.deepEqual(
      KOMPLEET_PLANS.map((plan) => plan.id),
      ["free", "plus", "pro", "max"],
    );
    for (const [index, expected] of EXPECTED.entries()) {
      const plan = KOMPLEET_PLANS[index];
      assert.ok(plan);
      assert.equal(plan.id, expected.id);
      assert.equal(plan.name, expected.name);
      assert.equal(plan.priceMonthlyNaira, expected.priceMonthlyNaira);
      assert.equal(plan.priceAnnualNaira, expected.priceAnnualNaira);
      assert.equal(plan.priceLabel, expected.priceLabel);
      assert.equal(plan.priceSubline, expected.priceSubline);
      assert.equal(plan.everythingIn, expected.everythingIn);
      assert.deepEqual(plan.features, expected.features);
      assert.equal(plan.cta, expected.cta);
      assert.equal(plan.primary, expected.primary);
      assert.equal(plan.href, KOMPLEET_SIGNUP_HREF);
    }
  });

  it("uses plain signup and login URLs, with no recommended flag", () => {
    assert.equal(KOMPLEET_HREF, "https://getkompleet.com");
    assert.equal(KOMPLEET_SIGNUP_HREF, `${KOMPLEET_HREF}/signup`);
    assert.equal(KOMPLEET_LOGIN_HREF, `${KOMPLEET_HREF}/login`);
    assert.equal(KOMPLEET_PRICING_HREF, `${KOMPLEET_HREF}/pricing`);
    assert.equal(
      KOMPLEET_PLANS.filter((plan) => plan.primary).map((plan) => plan.id).join(),
      "free",
    );
    for (const plan of KOMPLEET_PLANS) {
      assert.equal(plan.href.includes("?plan="), false);
    }
  });

  it("never describes a plan as unlimited or uses the old yearly Free cap", () => {
    for (const plan of KOMPLEET_PLANS) {
      for (const line of plan.features) {
        assert.equal(line.includes("Unlimited"), false);
        assert.equal(line.includes("100 invoices a year"), false);
      }
    }
  });
});
