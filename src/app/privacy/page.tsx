import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 27, 2026">
      <section>
        <p>
          This Privacy Policy explains how {siteConfig.name} (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) collects, uses, and protects your information when you
          visit {siteConfig.domain} or use the {siteConfig.name} mobile app to send
          and receive money. We collect only what the app needs to work, and we
          never sell your data.
        </p>
      </section>

      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Account information</strong> — your name, email address,
            mobile number, and (optionally) a profile picture, collected when
            you sign in with Google, Apple or your email address. Your mobile
            number is confirmed with a one-time SMS code.
          </li>
          <li>
            <strong>Identity verification (KYC) data</strong> — to meet
            financial regulations, our provider Didit checks a photo of your
            ID document and a selfie/liveness check. Didit holds the ID
            images and the details read from them; Hover stores only the
            verification result, its status and a reference to the Didit
            session.
          </li>
          <li>
            <strong>Face data (identity verification)</strong> — to verify
            your identity, our providers Didit and
            Bridge capture a photo of your ID document and a selfie with a
            liveness check. This face data is used only to confirm that you
            are the person on the ID, that you are physically present, and to
            prevent fraud. Hover never receives or stores the face images or
            any face template; we keep only the verification result, its
            status and a reference to the provider&rsquo;s session. Didit and
            Bridge store the face data on their secure servers for the period
            required by law (generally 5 years after your account is
            closed), and then delete it. Face data is never sold or used for
            advertising. It is shared only with our payout partner and with
            authorities, as described under &ldquo;Payout partners and
            compliance requests&rdquo; below. You can ask us to delete your
            verification data by emailing tech@hover.money; we will delete it
            once the retention period required by law has ended.
          </li>
          <li>
            <strong>Wallet address</strong> — a blockchain address generated
            for your account on Solana, used to hold and move your balance.
            The wallet is created and secured by our wallet provider, Privy;
            Hover&rsquo;s servers never hold your private key or a seed phrase.
          </li>
          <li>
            <strong>Biometrics</strong> — the app can use your
            device&rsquo;s Face ID, Touch ID or screen lock to unlock the app
            and confirm actions. This check happens entirely on your device;
            your biometric data never reaches us.
          </li>
          <li>
            <strong>Transaction data</strong> — the amount, recipient,
            timestamp, and optional note for every transfer you send or
            receive, plus any category or nickname you assign to a
            recipient.
          </li>
          <li>
            <strong>Camera access</strong> — used only when you choose to
            scan a QR code to look up a recipient&rsquo;s payment address.
            We do not access your camera at any other time, and scanned
            images are never uploaded or stored.
          </li>
          <li>
            <strong>Contacts (optional)</strong> — if you grant permission,
            we match your phone contacts against existing {siteConfig.name}{" "}
            accounts on our servers to help you find people to pay. We only
            check your own contacts against our user directory — we never
            share your contacts with anyone else, and matching happens
            without a broader directory search.
          </li>
          <li>
            <strong>Diagnostic data</strong> — crash logs and basic
            performance diagnostics to help us find and fix bugs.
          </li>
          <li>
            <strong>Usage analytics on the website</strong> — anonymised,
            aggregated data about how {siteConfig.domain} is used (pages
            viewed, approximate region), collected only if you accept
            analytics cookies.
          </li>
        </ul>
      </section>

      <section>
        <h2>How transfers work</h2>
        <p>
          When you confirm a send, your account wallet (secured by Privy)
          signs the transaction and our relay service submits it to the
          blockchain on your behalf. We cover the network fee, and any Hover
          fee is shown before you confirm. Hover cannot move your funds
          without that signature from your account wallet.
        </p>
      </section>

      <section>
        <h2>Cookies and analytics (website only)</h2>
        <p>
          We use a strictly-necessary record of your cookie choice and, if
          you consent, Google Analytics to understand website usage. No
          analytics cookies are set until you click &ldquo;Accept&rdquo; on
          our cookie banner. You can change your choice at any time using
          the &ldquo;Cookie preferences&rdquo; link in the footer.
        </p>
      </section>

      <section>
        <h2>Service providers</h2>
        <p>
          We share only what each service needs to work: Privy (sign-in and
          your account wallet), Bridge (bank transfers in and out, including
          the identity checks they require), Didit (identity verification and
          transaction screening), Yellow Card (cash-out to local bank and
          mobile money accounts), Google
          Firebase (phone-number verification codes), Expo (push
          notifications), Resend (email) and our hosting providers. They
          process this data on our behalf and are not allowed to use it for
          their own purposes.
        </p>
      </section>

      <section>
        <h2>Payout partners and compliance requests</h2>
        <p>
          When you cash out to a local bank or mobile money account, the
          payout is made by our payout partner, Yellow Card. To make the
          payout and meet its own legal obligations, we share with Yellow Card
          your name, your verified identity details, the details of the
          account you are paying out to, and the details of the transaction.
        </p>
        <p>
          Yellow Card may also ask us for your full identity verification
          (KYC) records, for example during a compliance review, an audit or
          a request from a regulator. These records include your ID document
          images, selfie and liveness results, the details read from your ID,
          screening results and the history of verification decisions. If
          you have used cash-out, we will provide these records to Yellow
          Card when it asks for them for these purposes. Yellow Card uses
          them only to meet its legal and regulatory obligations.
        </p>
        <p>
          We may also share your information with regulators, law
          enforcement or other authorities when the law requires us to.
        </p>
      </section>

      <section>
        <h2>How we use your information</h2>
        <ul>
          <li>To create and secure your account.</li>
          <li>To process the transfers you authorize.</li>
          <li>To help you find recipients (contact matching, username search).</li>
          <li>To diagnose crashes and improve the app.</li>
          <li>To detect and prevent fraud or abuse.</li>
          <li>To comply with legal obligations.</li>
          <li>To measure and improve the website (with your consent).</li>
        </ul>
        <p>
          We do not sell, rent, or trade your personal information, and we
          do not use it for unrelated marketing.
        </p>
      </section>

      <section>
        <h2>What is public on the blockchain</h2>
        <p>
          Transactions you send are recorded on a public blockchain. Your
          wallet address and the transfer amount are publicly visible on the
          blockchain to anyone who looks, the same way they would be for any
          on-chain transaction — but your name, email, and other account
          details are not published on-chain and stay on our servers, subject
          to this policy.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have the right to access,
          correct, export, or delete your personal data, and to withdraw
          consent. You can revoke camera or contacts permission at any time
          in your device&rsquo;s settings. To exercise any other right, or to
          request account deletion, email us at the address below.
        </p>
      </section>

      <section>
        <h2>Data retention &amp; security</h2>
        <p>
          We keep your account and transaction data for as long as your
          account is active, and for a period after closure as required to
          meet legal, tax, or fraud-prevention obligations. Identity
          verification (KYC) records are kept for 5 years after your account
          is closed, then deleted. Data is
          transmitted over encrypted connections, wallet keys are held by
          Privy&rsquo;s secure key infrastructure (never on our servers), and
          server-side access is limited to those who need it.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about this policy or your data? Email{" "}
          <a href="mailto:tech@hover.money">tech@hover.money</a>.
        </p>
      </section>

      <section>
        <p className="text-sm text-ink-3">
          This document describes {siteConfig.name}&rsquo;s actual data
          practices as of the date above, but is a general template and does
          not constitute legal advice. Have it reviewed by qualified counsel
          — including for your specific regulatory obligations as a money
          transfer service in the jurisdictions you operate in — before you
          rely on it in production, and update the company/entity details to
          match your registered entity.
        </p>
      </section>
    </LegalPage>
  );
}
