# Estimator, Proposal, and Payment Presentation — Design Addendum

**Status:** Approved presentation and workflow direction; implementation in Floot is not yet verified. Some pricing rules remain provisional or require confirmation, as marked below.

This addendum records the December 18, 2026 estimator and customer-proposal decisions. It supplements `documentation/PRODUCT_REQUIREMENTS.md`. It does not claim that any of these features have been implemented in Floot.

## 1. Estimator pricing model

- Retain the controlled Estimate tool. It is not an unrestricted arbitrary line-item builder and is not a checkout or purchasing system.
- Keep supplier/internal purchase cost separate from customer-facing estimator/selling price.
- In particular, turf must support an internal purchase price used for ordering/cost analysis and a separate user-entered customer price used by the estimator.
- User-entered customer-facing prices for supplies and ancillary materials are the basis for the customer estimate. Do not substitute supplier purchase costs for those customer prices.
- Allow a user-entered custom dollar amount for project labor and include it in estimator calculations. This is a project-level labor amount, not an hourly wage, employee-pay, payroll, or labor-rate calculator.
- Preserve ancillary inputs already specified in the main requirements: Base in cubic yards; Infill in bags with EnviroFill, CleanFill, Silica Sand, or ZeoFill; sizing 16/30, 12/20, or 30/50 for the first three products; Nails in boxes. Allow the user to enter the applicable customer-facing unit price for each.
- An internal buffer amount may be included in estimator calculations, but must not appear to the customer as a line item named “Buffer.” The exact allocation of buffer across customer-facing categories remains unresolved.

## 2. Margin tool — proposed, calculation basis to confirm

- Provide a target margin control with a proposed range of 15%–40%.
- Show the user the target margin and resulting estimate/profit information internally.
- Do not expose internal supplier costs, internal buffer, or profit-margin percentage in the customer proposal.
- The final formula and which components are included in the margin base must be confirmed before implementation. Avoid applying margin twice to materials whose user-entered prices are already customer selling prices.
- Do not treat gross profit as a project cost; distinguish material costs, project labor amount, customer selling price, and projected gross profit.

## 3. Project pricing with optional putting green

- The estimator should have a manually editable **Main Yard Turf Installation** project price.
- The estimator should have a separate manually editable **Putting Green Installation** additional price.
- Display each price beside its project component in the estimator.
- Prices should look like natural interface text when idle, not permanent bulky input boxes. Clicking/tapping a price reveals an inline currency editor; save on Enter or blur. Use subtle hover/focus affordances.
- Place a simple toggle slider beside the Putting Green Installation price. Do not show “Selected,” “Not Selected,” or similar state words.
- Toggle on: include the putting-green amount in the total project price.
- Toggle off: exclude the putting-green amount from the total but preserve its entered amount and details so they return if toggled on again.
- The overall project price is the sum of the main yard price and any included optional putting-green price. The user can customize each amount independently.
- The putting-green inclusion control is a pricing inclusion control; it must not silently delete putting-green design geometry or project details.
- Payment prices and financing calculations update from the combined project total.

## 4. Customer-facing proposal content

Prefer a professional project-proposal presentation rather than a receipt-style itemized material bill.

Show:
- Job/project name, with the total project price aligned across from it in proposal details.
- Type/name of turf being used.
- User-entered scope of work.
- Putting-green inclusion where applicable.
- A concise project summary and overall price/payment choices.

Allow the estimator user to enter and edit the project-specific Scope of Work before generating or sharing the customer-facing proposal. Do not automatically expose internal material purchase prices, buffer, margin, or profit.

The customer-facing proposal should not itemize every individual object/material price by default. The estimator may retain its detailed internal calculations.

## 5. Payment presentation and interaction

Use the supplied customer screenshot as the visual reference for the payment section:
- Rounded cards, soft borders/backgrounds, clear typography and restrained shadows.
- Cash/check price in a green panel, with a smaller white inset price box and dark lettering.
- Financing options in a visually distinct lavender/purple panel.
- Monthly payment amounts prominent; show APR and term with each offer.
- Credit-card payment in a separate blue-accented section.
- Do not show the sentence “Includes a 3% payment adjustment” under the customer-facing credit-card option.
- Keep the cash/check price visible as the primary project-price reference while a customer views financing.
- Financing is informational only in TurfPlan Pro. Display available offers and estimated monthly payments. Customers may switch/highlight an offer to view its terms, but any application, approval, agreement, and payment arrangement happen separately through the financing provider, outside TurfPlan Pro. Do not build lender integration, credit applications, loan origination, financing approval, loan servicing, or financing-payment processing into this app.
- Estimator user can enable/disable which financing offers are displayed for a specific proposal. Displaying an offer does not initiate an application or establish financing.

### Payment terms and provisional rules

- Cash/check price: the standard total project price.
- Credit-card price: currently modeled as cash/check total plus 3%, but the user is not certain that 3% is the correct rate. Treat 3% as provisional/configurable, not a final hard-coded business rule. The customer view shows the resulting credit-card total only, without explaining the percentage adjustment.
- Financing offers currently specified by the user:
  - 12 months: 0% interest.
  - 5 years: 7.99% interest.
  - 10 years: 8.99% interest.
- Show estimated monthly payment, term, and rate for each enabled financing offer.
- Financing calculation details require lender confirmation before production use: verify APR vs nominal interest wording, fees, down-payment assumptions, payment schedule, promotional/deferred-interest conditions, eligibility, and approved disclosures. Do not present illustrative amortization estimates as lender-approved quotes.
- Financing should be calculated independently from the credit-card adjustment unless the financing provider's approved terms explicitly require otherwise.
- Do not claim or imply financing approval. Clearly indicate that financing is offered and arranged separately through the provider, subject to provider terms and credit approval. Do not collect credit application data.

## 6. Customer proposal and internal privacy

- Customer-facing view may show project component prices when the chosen proposal layout calls for them, but the preferred proposal details are job name + total, turf type, and scope of work rather than a receipt-style material price list.
- Do not expose supplier purchase cost, internal buffer label/amount, target margin, or internal profit.
- Keep internal estimator detail separate from customer-facing proposal content.
- Customer can switch among enabled financing options, but cannot edit the project's underlying prices or estimator inputs.

## 7. Verification status

Everything in this addendum is a recorded design/requirements decision, not proof of implementation. Before marking complete, verify:
- Inline price editing, persistence, and inclusion-toggle behavior.
- Main-yard and putting-green price arithmetic, including preserving the excluded green amount.
- Project name, turf type, and editable scope-of-work persistence into proposal preview/PDF.
- Cash/check, credit-card, and financing totals and rounding.
- Customer-side financing switching and selected-state display.
- Responsive behavior on desktop, tablet, and phone.
- Lender terms and credit-card adjustment before production release.


## 8. Explicit financing boundary — no in-app financing

TurfPlan Pro only displays financing information as a customer-facing payment option. It does not provide financing.

- The proposal may show each enabled offer's term, stated rate/APR, and estimated monthly payment.
- The customer may select/highlight an offer to review its details, but this is a display preference only.
- Any financing application, lender review, approval, agreement, and payment arrangement take place separately with the financing provider, outside TurfPlan Pro.
- Do not build lender/API integration, credit applications, credit-data collection, loan origination, financing approval, loan servicing, or financing payment processing into TurfPlan Pro.
- Do not represent an in-app selection as an application, reservation, acceptance, approval, or commitment.
- Clearly label monthly payments as estimates and show provider-required terms/disclosures once verified.


## 9. Rock installation pricing library

- Add Rock Installation pricing to the saved Material/Price Library, following the same general library workflow as turf.
- Each saved rock installation pricing entry has two independent per-square-foot amounts:
  - **Base cost per sq. ft.** — internal cost basis.
  - **Customer price per sq. ft.** — selling price used by the estimator/customer proposal.
- Allow users to create, name, save, search, and select rock installation pricing entries from the library.
- Selecting a saved entry populates both values into the project estimator. Project-level edits/overrides must not silently change the saved library entry.
- Use customer price per sq. ft. for customer estimate calculations. Keep base cost per sq. ft. internal for cost/margin analysis; never expose it in the customer-facing proposal.
- Rock bed pricing can calculate from measured square footage multiplied by the selected customer price per sq. ft.
- Retaining walls are explicitly excluded from the saved Rock Installation pricing library. For each project, the user enters both a custom internal/base cost amount and a separate customer-facing price amount for the retaining-wall work. Do not save retaining-wall prices as reusable library entries or force them into the rock-bed per-square-foot rate. The user may adjust both amounts independently for each project because retaining-wall pricing varies by size, location, and site conditions.
- The overall Rock Installation component retains its inclusion slider, editable component total, and project-specific scope of work. When excluded, its price remains saved but is omitted from the project total.
