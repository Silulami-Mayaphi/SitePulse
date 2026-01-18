export default function PaymentSuccess() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-gray-900 p-8 rounded-xl text-center">
        <h1 className="text-cyan-400 text-2xl font-bold">
          Payment Successful 🎉
        </h1>
        <p className="mt-4">We’ve received your payment.</p>
        <p>We’ll start your project immediately.</p>
      </div>
    </div>
  );
}
