import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'
import ContactEmail from '@/components/policy/ContactEmail'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]"></p>
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Privacy Policy</strong>
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <em>Effective Date: 12-24-2026</em>
          </p>

          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Introduction</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            At {siteConfig.name}, accessible from{' '}
            {/*
              siteUrl(), not siteConfig.url -- see ContactDetails: the origin
              alone drops the GitHub Pages base path and links off this site.
            */}
            <a href={siteUrl('/')} className="text-[#0062cc] underline">
              {siteUrl('/')}
            </a>
            , your privacy is one of our primary concerns. This Privacy Policy sets out what
            information we collect and record, how we use it, and what you can ask us to do about
            it. By using this website you agree to the terms of this policy.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This policy covers {siteConfig.name} and this website only. Section 2 explains how the
            site is provided and what that means for the commitments made here.
          </p>

          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Are, and How This Site Is Provided</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            {siteConfig.name} is the organization responsible for this website and for the personal
            data described in this policy. Our contact details are in the Contact section below.
          </p>
          <ContactDetails />
          <div className="pt-[14px]">
            <SupportingOrgDisclosure />
          </div>

          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Information We Collect</strong>
              </h2>
            </li>
          </ol>

          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>What you send us:</strong> If you email us, we receive your email address and
              whatever you choose to tell us.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Server records:</strong> The hosting providers described in section 2 record
              the requests they serve, such as your IP address and the page you asked for.
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website has no forms that send your details from the page, no sign-in, no visitor
            comments, no analytics and no advertising. It sets no cookies; see our{' '}
            <Link href="/cookie-policy" className="text-[#0062cc] underline">
              Cookie Policy
            </Link>
            .
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Two project pages show a YouTube video from YouTube&apos;s no-cookie address. YouTube
            (Google) receives your IP address when such a page loads, and may store data on your
            device once you play the video.
          </p>

          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Your Information</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We use this information to:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Answer your questions and requests.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Follow up on the volunteering, project idea or giving you contacted us about.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Keep this website running and secure.
            </li>
          </ul>

          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Who We Share Your Data With</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We respect your privacy and do not sell, trade, or rent your personal identification
            information to others. However:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Service Providers:</strong> We may share your information with third-party
              service providers to help us operate our website or administer activities on our
              behalf.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Legal Obligations:</strong> We may disclose your information if required to do
              so by law or in response to valid requests by public authorities.
            </li>
          </ul>

          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Data Retention</strong>
              </h2>
            </li>
          </ol>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website itself stores no information about you. We keep emails and other messages
            for as long as we need them to answer you and to meet our legal duties.
          </p>

          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your Rights Over Your Data</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You have the following data protection rights:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Access and Portability:</strong> Request a copy of the personal data we hold
              about you.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Correction:</strong> Request that we correct any personal information if it is
              inaccurate or incomplete.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Erasure:</strong> Request that we erase your personal data, under certain
              conditions.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Restrict Processing:</strong> Object to our processing of your personal data,
              under certain conditions.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Withdraw Consent:</strong> Withdraw your consent at any time where we relied
              on your consent to process your personal information.
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            To exercise these rights, please contact us using the details in the Contact section
            below.
          </p>

          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your Rights in the European Union, United Kingdom, and EEA (GDPR)</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you visit from the European Union, the United Kingdom, or the wider European Economic
            Area, the EU General Data Protection Regulation (GDPR) or the UK GDPR applies to our
            handling of your personal data, and this section supplements the rest of this policy.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>Legal bases.</strong> We process personal data only on these bases:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Consent:</strong> When you choose to contact us and share your details. You
              can withdraw it at any time by writing to us.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Legitimate interests:</strong> Operating, securing, and improving this website
              (for example, server logs), balanced against your rights.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Legal obligation:</strong> Where processing is required to comply with
              applicable law.
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>Your rights.</strong> You have the right to: access the personal data we hold
            about you; have inaccurate data rectified; have your data erased; restrict or object to
            processing; receive your data in a portable format; and withdraw any consent you have
            given, at any time, without affecting the lawfulness of processing before withdrawal.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>Exercising your rights and complaints.</strong> Contact us at{' '}
            <ContactEmail className="text-[#0062cc] underline" /> to exercise any of these rights;
            we will respond within the time limits the GDPR sets. You also have the right to lodge a
            complaint with your national data protection supervisory authority (in the UK, the
            Information Commissioner&apos;s Office).
          </p>

          {/* Section 9 */}
          <ol className="list-decimal list-inside pb-[1em]" start={9}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Your California Privacy Rights (CCPA/CPRA)</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you are a California resident, the California Consumer Privacy Act, as amended by the
            California Privacy Rights Act (CCPA/CPRA), gives you specific rights, and this section
            supplements the rest of this policy.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>We do not sell your personal information for money.</strong> {siteConfig.name}{' '}
            has never received, and does not receive, payment for your personal information, and has
            not done so in the preceding 12 months. We also do not share it for advertising. This
            website loads no advertising or analytics tags, so there is nothing to opt out of here.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We do not knowingly collect or sell the personal information of anyone under 16. We do
            not collect sensitive personal information beyond what is necessary to provide this
            website and our services, and we do not use it to infer characteristics about you.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>Your rights.</strong> You have the right to: know what personal information we
            collect, use, and disclose, and to access it; delete personal information we collected
            from you; correct inaccurate personal information; limit the use of sensitive personal
            information; and not be discriminated against for exercising any of these rights.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>Exercising your rights.</strong> Submit a request to{' '}
            <ContactEmail className="text-[#0062cc] underline" />. We will verify your request using
            information associated with your interactions with us, and you may use an authorized
            agent to submit a request on your behalf. We will respond within the timeframes
            California law requires.
          </p>

          {/* Section 10 */}
          <ol className="list-decimal list-inside pb-[1em]" start={10}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Security Measures</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We implement a variety of security measures to maintain the safety of your personal
            information:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Secure Socket Layer (SSL) Technology:</strong> To encrypt sensitive
              information transmitted online.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Access Controls:</strong> Limited access to your personal data to those
              employees, agents, contractors, and other third parties who have a business need to
              know.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Regular Security Audits:</strong> To identify and address potential
              vulnerabilities.
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] italic">
            However, please note that no method of transmission over the Internet or method of
            electronic storage is 100% secure.
          </p>

          {/* Section 11 */}
          <ol className="list-decimal list-inside pb-[1em]" start={11}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Third-Party Links</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Our website may contain links to external sites that are not operated by us. We have no
            control over and assume no responsibility for the content, privacy policies, or
            practices of any third-party sites or services. We encourage you to review the Privacy
            Policy of every site you visit.
          </p>

          {/* Section 12 */}
          <ol className="list-decimal list-inside pb-[1em]" start={12}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Children’s Privacy</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Protecting the privacy of young children is especially important:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Age Restrictions:</strong> Our services are not intended for individuals under
              the age of 13.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Parental Consent:</strong> We do not knowingly collect personal information
              from children under 13 without parental consent. If you believe we might have any
              information from or about a child under 13, please contact us immediately.
            </li>
          </ul>

          {/* Section 13 */}
          <ol className="list-decimal list-inside pb-[1em]" start={13}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>International Data Transfers</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Your information may be transferred to—and maintained on—computers located outside of
            your state, province, country, or other governmental jurisdiction where data protection
            laws may differ:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Consent to Transfer:</strong> Your consent to this Privacy Policy followed by
              your submission of such information represents your agreement to that transfer.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Compliance with Laws:</strong> We will take all steps reasonably necessary to
              ensure that your data is treated securely and in accordance with this Privacy Policy.
            </li>
          </ul>

          {/* Section 14 */}
          <ol className="list-decimal list-inside pb-[1em]" start={14}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Changes to This Privacy Policy</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We may update our Privacy Policy from time to time:
          </p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Notification of Changes:</strong> Any changes will be posted on this page with
              an updated effective date.
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Review Periodically:</strong> We encourage users to frequently check this page
              for any changes to stay informed about how we are helping to protect the personal
              information we collect.
            </li>
          </ul>

          {/* Section 15 */}
          <ol className="list-decimal list-inside pb-[1em]" start={15}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <ContactDetails />

          {/* Section 16 */}
          <ol className="list-decimal list-inside pb-[1em]" start={16}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Additional Information</strong>
              </h2>
            </li>
          </ol>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>16.1. Who handles privacy questions</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Questions and requests about this policy are handled by {siteConfig.name} at the contact
            address above. We have not designated a statutory Data Protection Officer; if your
            enquiry is one that requires an escalation route, write to us and we will tell you how
            it will be handled and by whom.
          </p>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[700] mt-[1.5em]">
            Your trust matters to us, and we are committed to protecting your personal information
            and using it responsibly.
          </p>
        </div>
      </div>
    </main>
  )
}
