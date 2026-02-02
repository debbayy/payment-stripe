"use client";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutPage from "@/components/CheckoutPage";
import convertToCurrency from "@/libs/convertToCurrency";

if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
  throw new Error("NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined");
}

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!
);
export default function Home() {
  const amount = 213;
  return (
    <main className="max-w-2xl mx-auto p-4 text-white text-center border m-10 rounded-lg bg-gradient-to-tr from-purple-500 to-pink-500">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">Payment</h1>
        <p className="text-white">
          <span className="text-2xl">Total amount </span>
          <span className="text-2xl font-bold text-white">
          ${amount}
          </span>
        </p>
      </div>
      <Elements stripe={stripePromise}
      options={{
        mode: "payment",
        amount: convertToCurrency(amount),
        currency: "usd",
      }}
      >
        <CheckoutPage amount={amount} />
      </Elements>
    </main>
  );
}
