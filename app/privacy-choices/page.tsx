import type { Metadata } from 'next';
import Link from '@/app/components/HoverPrefetchLink';
import PrivacyChoice from '@/app/components/PrivacyChoice';

export const metadata: Metadata = {
  title: 'Your Privacy Choices',
  description: 'Opt out of the sale or sharing of your personal information at Terra Fieldworks.',
  alternates: { canonical: '/privacy-choices' },
};

const LINK_CLASSES = 'text-link underline underline-offset-4 hover:text-white transition-colors';

export default function PrivacyChoicesPage() {
  return (
    <main className="bg-black text-white px-6 pt-6 pb-24 lg:px-20">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold uppercase tracking-tight mb-6">Your Privacy Choices</h1>
        <p className="text-[#888888] leading-relaxed mb-8">
          When you visit our store, some information about your visit may be shared with other
          companies, including for advertising. Some privacy laws call this the
          &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information. You can opt out
          here, wherever you live.
        </p>

        <PrivacyChoice />

        <div className="mt-8 flex flex-col gap-4 text-sm text-[#888888] leading-relaxed">
          <p>
            Your choice is saved in this browser. If you use another browser or device, or clear
            your cookies, you&apos;ll need to opt out again.
          </p>
          <p>
            For anything tied to a past order, or any other privacy request,{' '}
            <Link href="/contact" className={LINK_CLASSES}>contact us</Link>. Our{' '}
            <Link href="/policies/privacy-policy" className={LINK_CLASSES}>privacy policy</Link>{' '}
            has the full details.
          </p>
        </div>
      </div>
    </main>
  );
}
