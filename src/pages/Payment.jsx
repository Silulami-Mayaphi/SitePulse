import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Payment() {
  const [searchParams] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState("");
  const [yoco, setYoco] = useState(null);

  const site = searchParams.get("site");
  const pkg = searchParams.get("pkg");
  const price = searchParams.get("price");
  // eslint-disable-next-line no-unused-vars
const email = searchParams.get("email");

  useEffect(() => {
    // Generate order number
    const orderId = "SP-" + Math.floor(Math.random() * 1000000);
    setOrderNumber(orderId);

    // Wait for Yoco to load, then initialize
    const interval = setInterval(() => {
      if (window.YocoSDK) {
        const yocoInstance = new window.YocoSDK({
          publicKey: "pk_live_58e6ef6149wobLX61d94"
        });
        setYoco(yocoInstance);
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const handlePay = () => {
  if (!yoco) {
    alert("Payment system still loading. Try again in a second.");
    return;
  }

  const amountInCents = Number(price) * 100;

  yoco.showPopup({
    amountInCents,
    currency: "ZAR",
    name: pkg,
    description: `Order ${orderNumber} for ${site}`,
    callback: (result) => {
      if (result.error) {
        alert("Payment failed: " + result.error.message);
      } else {
        alert("Payment successful! Transaction ID: " + result.id);
        // Later: send this to your Vercel backend
      }
    },
  });
};


  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col justify-center items-center p-6">
      <h1 className="text-4xl font-bold text-cyan-400 mb-4">
        SitePulse Payment
      </h1>

      <div className="bg-gray-800 p-6 rounded-xl max-w-md w-full text-center">
        <p className="text-gray-300 mb-2">
          <strong>Order Number:</strong> {orderNumber}
        </p>
        <p className="text-gray-300 mb-2">
          <strong>Service:</strong> {pkg}
        </p>
        <p className="text-gray-300 mb-2">
          <strong>Website:</strong> {site}
        </p>
        <p className="text-cyan-400 font-bold mb-6">
          <strong>Price:</strong> R{price}
        </p>

        <button
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg"
          onClick={handlePay}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
