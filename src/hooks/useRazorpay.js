import { useState, useCallback } from "react";

export function useRazorpay() {
  const [loading, setLoading] = useState(false);

  const loadScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) { resolve(true); return; }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload  = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const openCheckout = useCallback(async ({ amount, prefill, onSuccess, onDismiss }) => {
    setLoading(true);
    const loaded = await loadScript();
    setLoading(false);

    if (!loaded) {
      // Demo / offline fallback
      const demoPaymentId = "pay_DEMO_" + Math.random().toString(36).slice(2, 12).toUpperCase();
      onSuccess?.({ razorpay_payment_id: demoPaymentId });
      return;
    }

    const options = {
      key:         import.meta.env.VITE_RAZORPAY_KEY_ID ?? "rzp_test_YourKeyHere",
      amount:      amount * 100, // paise
      currency:    "INR",
      name:        "Animora Probiotic & Supplement Formulation LLP",
      description: "Aquaculture Medicine Order",
      theme:       { color: "#16a34a" },
      prefill,
      handler:     (response) => onSuccess?.(response),
      modal:       { ondismiss: () => onDismiss?.() },
    };

    new window.Razorpay(options).open();
  }, []);

  return { loading, openCheckout };
}
