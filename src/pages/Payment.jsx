import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Payment() {
  const [searchParams] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState("");
  const [yoco, setYoco] = useState(null);

  const site = searchParams.get("site");
  const pkg = searchParams.get("pkg");
  const price = searchParams.get("price");

  useEffect(() => {
    // Generate order number
    setOrderNumber("SP-" + Math.floor(Math.random() * 1000000));

    // Guard for SSR / build
    if (typeof window === "undefined") return;

    // Inject Yoco script safely
    const script = document.createElement("script");
    script.src = "https://js.yoco.com/sdk/v1/yoco-sdk-web.js";
    script.async = true;

    script.onload = () => {
      const yocoInstance = new window.YocoSDK({
        publicKey: "pk_live_58e6ef6149wobLX61d94",
      });
      setYoco(yocoInstance);
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePay = () => {
    if (!yoco) {
      alert("Payment system still loading. Please try again.");
      return;
    }

    yoco.showPopup({
      amountInCents: Number(price) * 100,
      currency: "ZAR",
      name: pkg,
      description: `Order ${orderNumber} for ${site}`,
      callback: (result) => {
        if (result.error) {
          alert("Payment failed: " + result.error.message);
        } else {
          alert("Payment successful! Transaction ID: " + result.id);
        }
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-6">
      <div className="bg-gray-800 p-6 rounded-xl max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-cyan-400 mb-4">
          SitePulse Payment
        </h1>

        <p><strong>Order:</strong> {orderNumber}</p>
        <p><strong>Service:</strong> {pkg}</p>
        <p><strong>Website:</strong> {site}</p>
        <p className="text-cyan-400 font-bold mb-6">
          Price: R{price}
        </p>

        <button
          onClick={handlePay}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg w-full"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
