"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMemo, useRef, useState } from "react";

import { useStorefront } from "@/components/storefront/state/StorefrontProvider";
import type { CartLine, CartStep, CartTotals } from "@/types/cart";

import { SHOP_PRODUCTS } from "../shop/shop-data";

import { CartProgress } from "./CartProgress";
import { CartView } from "./CartView";
import { CheckoutView } from "./CheckoutView";
import { DoneView } from "./DoneView";

gsap.registerPlugin(useGSAP);

const FREE_DELIVERY_THRESHOLD = 50_000;
const STANDARD_DELIVERY_FEE = 2_500;

export function CartFlow() {
  const { cartFlowVersion, cartItems, clearCart, removeFromCart, updateCartQuantity } =
    useStorefront();
  const [flowState, setFlowState] = useState<{ step: CartStep; version: number }>(() => ({
    step: "cart",
    version: cartFlowVersion,
  }));
  const step = flowState.version === cartFlowVersion ? flowState.step : "cart";
  const contentRef = useRef<HTMLDivElement>(null);

  const lines = useMemo<readonly CartLine[]>(
    () =>
      SHOP_PRODUCTS.flatMap((product) => {
        const quantity = cartItems[product.id];
        return quantity ? [{ product, quantity }] : [];
      }),
    [cartItems],
  );

  const totals = useMemo<CartTotals>(() => {
    const subtotal = lines.reduce((total, line) => total + line.product.price * line.quantity, 0);
    const shipping =
      subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    return { shipping, subtotal, total: subtotal + shipping };
  }, [lines]);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-cart-stage]",
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      });
      return () => motion.revert();
    },
    { scope: contentRef, dependencies: [step], revertOnUpdate: true },
  );

  function changeStep(nextStep: CartStep): void {
    setFlowState({ step: nextStep, version: cartFlowVersion });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function placeOrder(): void {
    clearCart();
    changeStep("done");
  }

  return (
    <div className="bg-[#f8fafc] pb-20">
      <div className="container-shell max-w-6xl py-8 sm:py-12">
        <CartProgress step={step} />
        <div ref={contentRef}>
          <div data-cart-stage>
            {step === "cart" && (
              <CartView
                lines={lines}
                totals={totals}
                onCheckout={() => changeStep("checkout")}
                onRemove={removeFromCart}
                onUpdate={updateCartQuantity}
              />
            )}
            {step === "checkout" && (
              <CheckoutView
                totals={totals}
                onBack={() => changeStep("cart")}
                onPlaceOrder={placeOrder}
              />
            )}
            {step === "done" && <DoneView orderNumber="#CB-4820" />}
          </div>
        </div>
      </div>
    </div>
  );
}
