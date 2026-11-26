import type { BlogPost } from "@/lib/blog";

export const postUpworkWithdrawal: BlogPost = {
  slug: "upwork-withdrawal-fees-nigeria-ghana-kenya-2026",
  title: "Upwork's new $2.99 withdrawal fee: how to withdraw in Nigeria, Ghana and Kenya (2026)",
  description:
    "Since 1 September 2026 Upwork charges $2.99 per Direct to U.S. Bank withdrawal if your tax address is outside the US. Every withdrawal option for African freelancers, compared.",
  datePublished: "2026-11-26",
  category: "Getting paid",
  keywords: [
    "Upwork withdrawal fee 2026",
    "how to withdraw from Upwork in Nigeria",
    "Upwork withdrawal Ghana",
    "Upwork withdrawal Kenya",
    "Upwork $2.99 fee",
    "Upwork Direct to Local Bank",
  ],
  cover: {
    src: "/blog/upwork-withdrawal-fees.svg",
    alt: "Upwork withdrawal fees per transfer for freelancers outside the US: Direct to Local Bank $0.99, Direct to U.S. Bank $2.99, Payoneer small unpublished fee, USD wire $50.",
  },
  body: [
    {
      t: "p",
      md: "If you freelance on Upwork from Nigeria, Ghana or Kenya and withdraw to a US dollar account, your withdrawals got more expensive on 1 September 2026. Upwork now charges **$2.99 per Direct to U.S. Bank withdrawal** when your tax address is outside the United States. The same withdrawal stays free for freelancers with a US tax address.",
    },
    {
      t: "p",
      md: "Many African freelancers use exactly this route: a USD account with US routing details from a fintech app, added to Upwork as a US bank. Here is what changed, what every withdrawal option now costs, and how to keep more of what you earn.",
    },
    { t: "h2", text: "What changed on 1 September 2026" },
    {
      t: "p",
      md: "According to [Upwork's help article on Direct to U.S. Bank](https://support.upwork.com/hc/en-us/articles/227022468), withdrawals to a US bank are free for freelancers with a United States tax address, and from 1 September 2026 a $2.99 fee applies to each withdrawal for everyone else. Upwork says the fee covers the cost of keeping this payout option available to international freelancers.",
    },
    {
      t: "ul",
      items: [
        "**It's per withdrawal**, not per month or per contract. Ten small withdrawals cost $29.90.",
        "**It follows your tax address**, not your nationality or where the bank is. A Nigerian tax address pays it even if the account has US routing details.",
        "**Scheduled automatic withdrawals count too.** If Upwork sends your balance every week, each one is charged.",
      ],
    },
    { t: "h2", text: "Every Upwork withdrawal option compared" },
    {
      t: "table",
      columns: ["Method", "Upwork fee per withdrawal", "Watch out for"],
      rows: [
        ["Direct to Local Bank", "$0.99", "Usually paid in local currency at Upwork's exchange rate; some banks charge an incoming fee"],
        ["Direct to U.S. Bank (tax address outside US)", "$2.99 (from 1 Sep 2026)", "The receiving app's own fees and its rate when you convert"],
        ["Payoneer", "Small fee, not published by Upwork", "Payoneer's own withdrawal and conversion fees"],
        ["U.S. dollar wire", "$50", "Intermediary and receiving bank charges on top"],
      ],
    },
    {
      t: "p",
      md: "Fees above are taken from Upwork's [withdrawal methods help page](https://support.upwork.com/hc/en-us/articles/211060578) and can differ by country and change over time. Check the exact numbers under **Settings → Get Paid** in your own account before you choose.",
    },
    { t: "h2", text: "The fee is small. The exchange rate usually isn't" },
    {
      t: "p",
      md: "A $0.99 or $2.99 fee is easy to see. The cost that matters more is the exchange rate applied when your dollars become naira, cedis or shillings. A rate just 3% worse than the market rate costs $30 on a $1,000 withdrawal, ten times the new fee.",
    },
    {
      t: "p",
      md: "So compare methods by one number: **how much local currency lands in your bank for the same $1,000.** Withdraw a small test amount through two routes on the same day and write down what actually arrived.",
    },
    { t: "h2", text: "How to pay less in withdrawal fees" },
    {
      t: "ol",
      items: [
        "**Withdraw less often.** Switch scheduled withdrawals from weekly to monthly. Four $2.99 fees a month is $143.52 a year; one a month is $35.88.",
        "**Check your tax address is correct.** It should be your real tax residence. Don't change it to dodge a fee; it affects your tax forms and account verification.",
        "**Compare Direct to Local Bank with your USD route.** In some countries the $0.99 local option is now cheaper overall, if Upwork's exchange rate is competitive.",
        "**Keep USD in USD if you'll spend it in USD.** If you pay for software, courses or subscriptions in dollars, converting to local currency and back costs you twice.",
        "**Ask direct clients to pay you outside the platform once the contract allows it.** Work that starts on Upwork must follow Upwork's terms, but clients you find elsewhere can pay you by bank transfer without platform or withdrawal fees.",
      ],
    },
    { t: "h2", text: "Nigeria, Ghana and Kenya: what to know" },
    {
      t: "ul",
      items: [
        "**Nigeria:** Direct to Local Bank and Direct to U.S. Bank are both common. If you receive dollars into a domiciliary account, ask your bank about incoming transfer charges first.",
        "**Ghana:** Direct to Local Bank is available. Compare the cedi amount you receive against the rate you'd get converting USD yourself.",
        "**Kenya:** Besides bank options, some freelancers can withdraw to mobile money wallets such as M-Pesa where Upwork offers it. Wallet fees vary.",
      ],
    },
    {
      t: "p",
      md: "Availability depends on your account and country, so the list of methods in your **Get Paid** page is the final word.",
    },
    { t: "h2", text: "Where Hover fits" },
    {
      t: "p",
      md: "Hover gives freelancers their own USD, EUR and GBP account details so clients abroad can pay with a normal bank transfer, the way they'd pay someone local. To be clear: if you add a Hover USD account to Upwork as a U.S. bank and your tax address is outside the US, Upwork's $2.99 fee still applies. Where Hover helps most is with **clients who pay you directly**, where there's no platform fee and no withdrawal fee at all.",
    },
    {
      t: "p",
      md: "The new fee is small on its own, but it's charged every time. Withdraw less often, compare what actually lands in your account, and move the clients you can to direct bank transfers.",
    },
  ],
};
