import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";

export default function Payment() {
  const [params] = useSearchParams();

  const site = params.get("site");
  const pkg = params.get("pkg");

  // === CHANGE THESE WITH YOUR REAL PAYFAST DETAILS ===
  const MERCHANT_ID = "10000100";      // ← replace with YOUR merchant ID
  const MERCHANT_KEY = "46f0cd694581"; // ← replace with YOUR merchant key

  const returnUrl = "https://yoursite.com/payment-success";
  const cancelUrl = "https://yoursite.com/payment-cancel";
  const notifyUrl = "https://yoursite.com/payfast-notify"; // backend webhook

  // Prices must match what you show on SitePulse
  const priceMap = {
    "Performance Boost": 1499,
    "SEO Starter": 2199,
    "Security Package": 1899,
    "Mobile Friendly": 1099,
    "Custom Website Build": 3500
  };

  const amount = priceMap[pkg] || 0;

  // Generate a real-looking order number
  const orderId = useMemo(() => {
    return "SP-" + Date.now().toString().slice(-8);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 px-6 py-10">
      <div className="max-w-2xl mx-auto bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-700">

        {/* Logo + title */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-cyan-400">SitePulse</h1>
          <p className="text-gray-300 mt-2">Secure Checkout</p>
        </div>

        {/* Order summary */}
        <div className="bg-gray-900 p-6 rounded-lg mb-6 border border-gray-700">
          <h2 className="text-xl font-bold text-cyan-400 mb-3">
            Order Summary
          </h2>

          <p className="mb-2">
            <span className="font-semibold">Order #:</span> {orderId}
          </p>

          <p className="mb-2">
            <span className="font-semibold">Service:</span> {pkg}
          </p>

          <p className="break-all mb-2">
            <span className="font-semibold">Website:</span> {site}
          </p>

          <p className="text-cyan-400 font-bold text-lg mt-3">
            Total: R{amount}
          </p>
        </div>

        {/* What happens next */}
        <div className="bg-gray-900 p-6 rounded-lg mb-6 border border-gray-700">
          <h2 className="text-xl font-bold text-cyan-400 mb-3">
            What happens after payment?
          </h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Payment is confirmed instantly by PayFast</li>
            <li>You receive a confirmation email</li>
            <li>Work on your website begins immediately</li>
          </ul>
        </div>

        {/* PAYFAST FORM (LIVE PAYMENT) */}
        <form action="https://www.payfast.co.za/eng/process" method="POST">
          <input type="hidden" name="merchant_id" value={MERCHANT_ID} />
          <input type="hidden" name="merchant_key" value={MERCHANT_KEY} />
          <input type="hidden" name="return_url" value={returnUrl} />
          <input type="hidden" name="cancel_url" value={cancelUrl} />
          <input type="hidden" name="notify_url" value={notifyUrl} />

          <input type="hidden" name="name_first" value="SitePulse Client" />
          <input type="hidden" name="email_address" value="client@example.com" />

          <input type="hidden" name="m_payment_id" value={orderId} />
          <input type="hidden" name="amount" value={amount} />
          <input type="hidden" name="item_name" value={pkg} />

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg text-lg"
          >
            Pay Now & Confirm Order
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-4">
          Secure payments powered by PayFast
        </p>
      </div>
    </div>
  );
}
