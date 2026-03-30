# Ardi Insurance — Single Page Auto Insurance Policy Purchase web App

## Project overview

A **single-product flow** for buying auto insurance online: starts on a **landing page**, continues through a **three-step purchase** (driver/vehicle, packages, summary), and ends on a **confirmation page** with a short policy-style preview. Same product journey across those routes. 

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **React Router** for navigation

## Getting started

```bash
npm install
npm run dev
```

Open **http://localhost:5173** (or the URL Vite prints).

### Quick testing (mock data)

For **manual testing**, you can use **any 11-digit personal number** — after the mock delay, the app fills a **default driver** (name, birth date, phone); you can still change anything.

For the vehicle, use **any plate in Georgian format** (`AA123BB`: two letters, three digits, two letters). The mock returns **default vehicle** (Mercedes C300–style values) unless you use demo plates **`AA123BB`** (Toyota Camry) or **`BB456CC`** (BMW X5). Demo personal numbers **`12345678901`** and **`10987654321`** return alternate driver profiles.

---

## Assignment bonuses

| Bonus | Status | Notes |
| ----- | ------ | ----- |
| **Draft save in localStorage** | Done | Full purchase **draft** saved on change and **restored** on `/auto-insurance/purchase`; cleared after a **successful purchase** (`AutoInsuranceProvider`, `storage.ts`). |
| **Dark mode** | Done | **Light / dark** toggle (**sun / moon** SVG), preference in **`localStorage`**, warm **stone** dark theme. |
| **Policy PDF preview imitation** | Done | After purchase, **`PolicyView`** on `/auto-insurance` — document-style **HTML** (not a binary PDF). |
| **Quote history** | Done | **`localStorage`**, **collapsible** panel, **Edit** / **Delete** / **Clear all** with **confirm modal** + **toasts**. |
| **Better error recovery** | Done | **Field-level messages** when inputs are empty or invalid (blur / submit); **Next** and **Purchase** stay **disabled** until the step is valid; **loading** on mock lookups; **`localStorage`** read/write wrapped in **`try/catch`** with safe fallbacks. |

**Other small extras (not in that bonus list):** **landing page** and **confirmation page** (beyond the core purchase steps), debounced **driver lookup** mock, **toasts** after purchase / quote deletes, **ConfirmModal** for destructive actions.

---

## Routes

| Path | Page | Purpose |
| ---- | ---- | ------- |
| `/` | **Landing page** | Entry screen; link into the purchase journey. |
| `/auto-insurance/purchase` | **Purchase flow** | Three steps (driver/vehicle → packages → summary); draft restore + quote history. |
| `/auto-insurance` | **Confirmation page** | Shown after a **successful purchase**: thank-you message and **policy PDF preview imitation** (`PolicyView`). |

Policy data on the **confirmation page** is passed in **React Router location state**. Opening `/auto-insurance` without that state shows a short fallback and a link back to the flow.

---

## Core requirements (assignment checklist)

### Step 1 — Driver and vehicle

- **Driver:** first name, last name, personal ID (11 digits), birth date, phone (`+995` + 9 digits).
- **Vehicle:** plate, brand, model, year, market value (GEL).
- **Validation:** all required; ID length 11; phone format; driver ≥ 18; vehicle year not in the future; price &gt; 0.
- **UX:** Georgian-style plate normalization (`AA123BB`); birth date capped for minimum age; errors on blur/touch and on submit.

### Step 2 — Package and options

- **Packages:** Basic, Standard, Premium (descriptions match the brief).
- **Add-ons:** Roadside (+40 GEL), Replacement car (+90 GEL), 0% deductible (+15% on the running total after fixed add-ons).
- **Policy start:** user-selected start date (not before today); one-year term; end date computed in the client (`policyPeriod.ts`).

### Step 3 — Summary

- Driver (full name from first + last), vehicle, package, add-ons.
- Annual and monthly premium (monthly = annual ÷ 12, two decimal places).
- Policy start and end dates.

### Pricing (`calculatePrice.ts`)

- Base: 1.2% / 1.8% / 2.5% of vehicle value by package.
- Age: 18–25 → +20%; 26–60 → +0%; 61+ → +15%.
- Vehicle older than 10 years (`currentYear - year > 10`) → +10%.
- Add-ons: +40, +90, then ×1.15 if 0% deductible is selected.

### Architecture

- Feature code under `src/features/auto-insurance/` (pages, forms, steps, context, mocks, utils, types).
- **React Context** holds purchase state; **Back / Next** keeps data.
- Shared pieces under `src/shared/` (toast, spinner, theme toggle, confirm modal, `delay`).
- Types in `autoInsurance.types.ts`; rules in `validation.ts`, `calculatePrice.ts`, `policyPeriod.ts`, `age.ts`.

### Mock APIs

- **`fetchVehicleByPlate`** — ~1s delay. **Any valid Georgian-format plate** gets autofill; see **Quick testing** above for defaults vs. demo plates.
- **`fetchDriverByPersonalNumber`** — ~1s delay. **Any 11-digit ID** gets a default profile; `12345678901` / `10987654321` return specific demo names.

### UX expectations from the brief

- Logical sections, readable errors, loading and disabled states where needed, back navigation without losing data, responsive layout.

---

## Project structure (overview)

```
src/
  App.tsx
  index.css                 # Tailwind + dark variant
  features/auto-insurance/
    api/                    # Mock plate + driver APIs
    components/
      forms/
      purchase-steps/
      pricing/
      view/PolicyView.tsx
      QuoteHistory.tsx
    context/
    hooks/
    pages/
    types/
    utils/                  # validation, pricing, dates, age, storage
    constants/
  shared/
    components/             # Toast, Spinner, ThemeToggle, ConfirmModal
    utils/
```

---



