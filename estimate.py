"""Indicative all-in cost and EMI. Assumptions are returned with every result and must be shown to the buyer."""
import math

GST_UNDER_CONSTRUCTION = 0.05  # non-affordable residential, no input credit
STAMP_DUTY = 0.06              # Maharashtra (Pune): 5% stamp duty + 1% metro cess, indicative
REGISTRATION = 0.01
REGISTRATION_CAP = 30_000


def compute(price_inr: float, ready_to_move: bool = False, down_pct: float = 20, rate_pct: float = 8.5, years: int = 20) -> dict:
    gst = 0.0 if ready_to_move else price_inr * GST_UNDER_CONSTRUCTION
    stamp = price_inr * STAMP_DUTY
    registration = min(price_inr * REGISTRATION, REGISTRATION_CAP)
    all_in = price_inr + gst + stamp + registration
    loan = max(all_in * (1 - down_pct / 100), 0) if False else max(price_inr * (1 - down_pct / 100), 0)
    r = rate_pct / 100 / 12
    n = years * 12
    emi = loan * r * (1 + r) ** n / ((1 + r) ** n - 1) if r > 0 else loan / n
    return {
        "base_price": round(price_inr), "gst": round(gst), "stamp_duty": round(stamp), "registration": round(registration),
        "indicative_all_in": round(all_in), "loan_amount": round(loan), "emi_per_month": round(emi),
        "assumptions": [
            "Starting price used as the base; the price of the unit you choose will differ.",
            "GST 5% for under-construction homes, none for ready-to-move." if not ready_to_move else "Ready-to-move: no GST assumed.",
            "Stamp duty and metro cess 6%; registration 1% capped at Rs 30,000 (Maharashtra, indicative).",
            f"Loan on the base price after {down_pct:g}% down payment, {rate_pct:g}% interest, {years} years.",
            "Excludes maintenance deposit, parking, legal and society charges. Confirm all-in cost with the Gera team.",
        ],
    }
