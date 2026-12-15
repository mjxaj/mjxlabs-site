import { useEffect } from 'react';

export default function ShippingPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-16 px-6 max-w-[900px] mx-auto text-[#1d1d1f]">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Shipping &amp; Delivery Policy</h1>
      <p className="text-[#86868b] text-sm mb-8">Last updated: December 2026</p>

      <div className="space-y-6 text-[#424245] leading-relaxed text-sm">
        <p>
          MJX Labs, owned and operated by VEUJ INFOTECH PRIVATE LIMITED, provides digital services only: software
          development, AI and automation systems, SaaS subscriptions and related consulting. We do not ship physical
          goods.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">1. How services are delivered</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Software, source code, apps and documents are delivered online: by email, a shared repository, a cloud drive or direct deployment to your servers or app stores.</li>
          <li>SaaS and subscription access is activated online, usually within 24 hours of a successful payment.</li>
          <li>Consulting sessions are delivered over video call or in person, at a time agreed with you.</li>
        </ul>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">2. Delivery timelines</h2>
        <p>
          Project timelines and milestone dates are set out in the proposal or invoice you accept. We confirm each
          delivery by email or WhatsApp. If a timeline changes, we tell you in advance with a revised date.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">3. Shipping charges</h2>
        <p>There are no shipping or delivery charges, as all deliveries are digital.</p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">4. Contact</h2>
        <p>
          For any delivery question, email <strong>hello@mjxlabs.com</strong> or WhatsApp <strong>+91 92261 67634</strong>.
          VEUJ INFOTECH PRIVATE LIMITED (MJX Labs), World Trade Center, Kharadi, Pune, Maharashtra, India.
        </p>
      </div>
    </div>
  );
}
