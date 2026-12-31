import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import Link from 'next/link'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Update this date when the policy changes
const LAST_UPDATED = 'December 24, 2026'

const text = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const heading = 'text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]'
const link = 'text-[#0062cc] underline'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className={text}>
            <em>Last Updated: {LAST_UPDATED}</em>
          </p>

          <h2 className={heading}>
            <strong>This website sets no cookies</strong>
          </h2>
          <p className={text}>
            Cookies are small text files that a website can place on your device. The{' '}
            {siteConfig.name} website does not place any. It has no analytics, advertising or social
            media tracking, no sign-in, no visitor comments and no forms that send your details from
            the page. That is why you see no cookie banner here.
          </p>

          <h2 className={heading}>
            <strong>YouTube video</strong>
          </h2>
          <p className={text}>
            Two project pages show a YouTube video from YouTube&apos;s no-cookie address. YouTube
            may store data on your device, but only once you play the video.
          </p>

          <h2 className={heading}>
            <strong>Links to other websites</strong>
          </h2>
          <p className={text}>
            Some links on this site open other websites. Those websites may set their own cookies
            under their own policies, and only once you open them.
          </p>

          <h2 className={heading}>
            <strong>Security cookies from our hosting providers</strong>
          </h2>
          <p className={text}>
            The services that deliver and protect this website may set a short-lived security cookie
            to tell people from automated traffic. {siteConfig.name} does not read it or use it to
            learn about you.
          </p>

          <h2 className={heading}>
            <strong>Changes to this policy</strong>
          </h2>
          <p className={text}>
            If this website starts using cookies, we will update this page first, and ask for your
            permission where the law requires it. You can also block or delete cookies in your
            browser&apos;s settings at any time. Our{' '}
            <Link href="/privacy-policy" className={link}>
              Privacy Policy
            </Link>{' '}
            explains how we handle personal information.
          </p>

          <h2 className={heading}>
            <strong>Contact Us</strong>
          </h2>
          <p className={text}>If you have questions about this Cookie Policy, please contact us:</p>
          <ContactDetails />
        </div>
      </div>
    </main>
  )
}
