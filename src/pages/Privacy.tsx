import { useEffect } from 'react';

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-16 px-6 max-w-[900px] mx-auto text-[#1d1d1f]">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-[#86868b] text-sm mb-8">Last updated: August 2026</p>

      <div className="space-y-6 text-[#424245] leading-relaxed text-sm">
        <p>
          MJX Labs ("we," "our," or "us"), owned and operated by VEUJ INFOTECH PRIVATE LIMITED (and its division Investors Insight Research), is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">1. Information We Collect</h2>
        <p>
          We may collect personal information that you voluntarily provide to us when contacting us, subscribing to our services, or filling out forms on our website. This may include your name, email address, phone number, and company details.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">2. How We Use Your Information</h2>
        <p>
          We use the information we collect to:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide, operate, and maintain our website and services</li>
          <li>Improve, personalize, and expand our services</li>
          <li>Understand and analyze how you use our website</li>
          <li>Communicate with you for customer service, updates, and marketing</li>
        </ul>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">3. Company Ownership & Division</h2>
        <p>
          MJX Labs (and Investors Insight Research) is owned and operated by VEUJ INFOTECH PRIVATE LIMITED. All operations, privacy protections, and corporate liabilities are governed under VEUJ INFOTECH PRIVATE LIMITED.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">4. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at:
          <br />
          <strong>VEUJ INFOTECH PRIVATE LIMITED</strong>
          <br />
          Division: Investors Insight Research
          <br />
          Email: contact@mjxlabs.com
        </p>
      </div>
    </div>
  );
}
