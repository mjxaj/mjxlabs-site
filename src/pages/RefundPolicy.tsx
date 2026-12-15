import { useEffect } from 'react';

export default function RefundPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-16 px-6 max-w-[900px] mx-auto text-[#1d1d1f]">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Refund &amp; Cancellation Policy</h1>
      <p className="text-[#86868b] text-sm mb-8">Last updated: December 2026</p>

      <div className="space-y-6 text-[#424245] leading-relaxed text-sm">
        <p>
          This policy applies to all payments made to MJX Labs, owned and operated by VEUJ INFOTECH PRIVATE LIMITED,
          for software development, AI and automation services, subscriptions and digital products purchased through
          this website or through payment links we send.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">1. Project and service payments</h2>
        <p>
          Projects are billed as an advance followed by milestone payments, as set out in the proposal or invoice you
          accept. Each milestone is delivered and confirmed before the next payment falls due.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Before work starts:</strong> if you cancel within 7 days of paying the advance and before work has
            begun, we refund the advance in full.
          </li>
          <li>
            <strong>After work has started:</strong> payments for work already delivered or in progress are not
            refundable. Any amount paid for milestones not yet started is refunded.
          </li>
          <li>
            <strong>If we cannot deliver:</strong> if MJX Labs is unable to deliver an agreed milestone, we refund the
            payment for that milestone in full.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">2. Subscriptions and recurring plans</h2>
        <p>
          Monthly or annual plans can be cancelled at any time before the next billing date and will not renew. Fees
          already paid for the current billing period are not refunded unless the service was unavailable for a
          substantial part of that period because of a fault on our side.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">3. Failed or duplicate payments</h2>
        <p>
          If your account was debited but the payment failed, or you were charged twice for the same invoice, the
          extra amount is refunded in full to the original payment method.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">4. How to request a refund or cancellation</h2>
        <p>
          Email <strong>hello@mjxlabs.com</strong> or message us on WhatsApp at <strong>+91 92261 67634</strong> with
          your name, invoice or payment reference and the reason. We reply within 2 business days.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">5. Refund timelines</h2>
        <p>
          Approved refunds are processed within 5–7 business days to the original payment method (UPI, card, net
          banking or wallet). Your bank may take a few more days to show the credit.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">6. Contact</h2>
        <p>
          VEUJ INFOTECH PRIVATE LIMITED (MJX Labs), World Trade Center, Kharadi, Pune, Maharashtra, India.
          Email: hello@mjxlabs.com · WhatsApp: +91 92261 67634.
        </p>
      </div>
    </div>
  );
}
