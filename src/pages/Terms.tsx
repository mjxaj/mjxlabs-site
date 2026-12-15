import { useEffect } from 'react';

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-16 px-6 max-w-[900px] mx-auto text-[#1d1d1f]">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Terms of Service</h1>
      <p className="text-[#86868b] text-sm mb-8">Last updated: August 2026</p>

      <div className="space-y-6 text-[#424245] leading-relaxed text-sm">
        <p>
          Welcome to MJX Labs. These Terms of Service govern your use of our website and services owned and operated by VEUJ INFOTECH PRIVATE LIMITED.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">1. Acceptance of Terms</h2>
        <p>
          By accessing or using our services, you agree to be bound by these Terms. MJX Labs and Investors Insight Research are owned and operated by VEUJ INFOTECH PRIVATE LIMITED.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">2. Intellectual Property</h2>
        <p>
          All content, trademarks, service marks, logos, and software on this platform are owned by or licensed to VEUJ INFOTECH PRIVATE LIMITED / Investors Insight Research and are protected by applicable intellectual property laws.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">3. Limitation of Liability</h2>
        <p>
          VEUJ INFOTECH PRIVATE LIMITED and its divisions shall not be liable for any indirect, incidental, or consequential damages resulting from your access to or use of our website or services.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">4. Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of India.
        </p>

        <h2 className="text-xl font-bold text-[#1d1d1f] pt-4">5. Contact Information</h2>
        <p>
          For any inquiries regarding these terms, please reach out to VEUJ INFOTECH PRIVATE LIMITED (Investors Insight Research Division).
        </p>
      </div>
    </div>
  );
}
