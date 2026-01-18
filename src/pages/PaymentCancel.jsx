export default function PaymentCancel() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-gray-900 p-8 rounded-xl text-center">
        <h1 className="text-red-400 text-2xl font-bold">
          Payment Cancelled
        </h1>
        <p className="mt-4">You can try again anytime.</p>
      </div>
    </div>
  );
}
