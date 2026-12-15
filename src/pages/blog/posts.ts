import dmRepliesImage from '@/assets/blog/dm-replies.jpg'

// Blog posts for usesayar.com/blog. Text is the approved copy; keep edits in sync with the source drafts.

export type Inline = string | { text: string; href: string }

export type Block =
  | { type: 'p'; content: Inline[] }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'img'; src: string; alt: string; caption: string }

export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  body: Block[]
}

const p = (...content: Inline[]): Block => ({ type: 'p', content })
const h2 = (text: string): Block => ({ type: 'h2', text })
const ul = (...items: string[]): Block => ({ type: 'ul', items })
const a = (text: string, href: string): Inline => ({ text, href })

export const CONTACT_LINE_EMAIL = 'hello@usesayar.com'

export const POSTS: Post[] = [
  {
    slug: 'fake-alerts-and-the-screenshot-problem',
    title: 'Fake alerts and the screenshot problem',
    excerpt:
      'A transfer screenshot is only a picture. How fake alerts catch vendors out, five habits that protect you, and a better way to get paid.',
    date: '2026-12-14',
    body: [
      p(
        'If you sell anything in Nigeria, a customer has probably sent you a screenshot of a transfer while the money was still nowhere in your account. Usually the transfer is real and the bank is just slow. Sometimes the customer is hoping you’ll hand over the goods before you check.',
      ),
      p(
        'Picture a cake vendor at her gate at 4:40 on a Saturday. The rider is waiting, the party starts at 5, and the customer keeps saying the money has gone. Refusing feels rude, and releasing the cake could cost her a whole day’s work.',
      ),
      h2('How the fakes are made'),
      p(
        'Screenshots and SMS alerts are easy to fake. ',
        a('Dubawa', 'https://dubawa.org/how-to-identify-fake-bank-alerts-generated-by-flash-fund-apps/'),
        ' has written about “flash fund” apps that copy a bank’s logo and layout to produce alerts that look genuine. ',
        a('ThisDay', 'https://www.thisdaylive.com/2025/06/28/how-not-to-fall-prey-to-fake-bank-alerts'),
        ' quoted a security consultant who said clubs, lounges and restaurants are among the worst hit, largely because busy staff accept receipts that customers show them.',
      ),
      p(
        'It happens to experienced people too. In Lagos, a POS operator named Dolapo Adeyemi told ',
        a('ThisDay', 'https://www.thisdaylive.com/2025/06/28/how-not-to-fall-prey-to-fake-bank-alerts'),
        ' she lost ₦50,000 to a man who posed as one of her regular customers. Fake alerts now appear in the fraud warnings that banks send their own customers, including a list of safety steps published by the banks’ corporate affairs managers this year (',
        a('Legit.ng', 'https://www.legit.ng/business-economy/money/1739361-acamb-lists-steps-nigerians-avoid-banking-fraud/'),
        ').',
      ),
      h2('What you can do today'),
      p('None of these cost anything, and they take a few seconds each.'),
      ul(
        'Confirm the money in your own banking app, or with your bank’s USSD code, before anything leaves your hands.',
        'Treat an SMS alert as a hint and your balance as the proof.',
        'Look closely at the account name on any receipt, because fakes often get it slightly wrong.',
        'Take extra care with customers who push you to hurry, or who remind you how long they’ve been buying from you.',
        'Make sure whoever minds the shop when you’re out follows the same rules.',
      ),
      p('These habits work, but they leave all the checking to you, usually when you’re at your busiest.'),
      h2('Paying through a link'),
      p(
        'A payment link moves the checking somewhere else. When a customer pays through Paystack or Korapay, the payment company confirms that the money has arrived, so neither of you has to inspect a picture.',
      ),
      p(
        'This is how checkout works with Sayar. Your customer orders in the WhatsApp chat they already use with you, pays through a secure link, and the order is only confirmed once the payment has been verified. You both get the confirmation at the same time, and the rider can leave without anyone squinting at a screenshot.',
      ),
      p(
        'If you’d like verified payments in your WhatsApp chats, email us at ',
        a(CONTACT_LINE_EMAIL, `mailto:${CONTACT_LINE_EMAIL}`),
        '.',
      ),
    ],
  },
  {
    slug: 'alternatives-to-the-qr-code-menu',
    title: 'Alternatives to the QR code menu',
    excerpt:
      'Guests came to eat, not to download a PDF. Four better ways to show people what’s on the menu.',
    date: '2026-12-14',
    body: [
      p(
        'Most of us have been through this at a restaurant. The waiter points at a sticker on the table, everyone scans it, and somebody’s phone asks them to download a 14-page PDF. One person’s data has run out, another is on 6% battery, and the jollof turns out to be on page nine in very small print.',
      ),
      p(
        'Diners elsewhere feel much the same. In a ',
        a('2024 Toast survey', 'https://pos.toasttab.com/blog/on-the-line/qr-code-menu-insights'),
        ' of 850 American adults, 81% said they preferred a physical menu and 1% chose a QR code. Small print was the complaint that came up most. Those diners have cheaper data and steadier networks than we do, so the experience here is usually worse.',
      ),
      p(
        'Some restaurateurs feel the same way. Teddie King, director of operations at the restaurant group Zuma, told The Wall Street Journal that “in the restaurant industry, the QR code menu is seen as a little bit tacky” (',
        a('Delish, via Yahoo', 'https://ca.news.yahoo.com/restaurants-finally-replacing-tacky-qr-213000581.html'),
        ').',
      ),
      p(
        'Most of the trouble comes from what the code opens. A PDF is slow to load and awkward to read on a phone, and a code can just as easily lead somewhere more useful.',
      ),
      h2('A short paper menu with photos'),
      p(
        'About two thirds of the people Toast surveyed said they like menus with pictures. Printing your ten most popular dishes with good photos will help most guests decide faster than a long list would, and your staff can talk them through anything else.',
      ),
      h2('A code that opens WhatsApp'),
      p(
        'If you’d like to keep a code on the table, link it to your WhatsApp. Guests can scroll through your dishes as pictures, ask whether the fish is fresh today, and order from their seat. It loads quickly and there’s nothing to download.',
      ),
      h2('Ordering ahead for regulars'),
      p(
        'People who eat with you often already have your number. With the menu in your chat, they can order takeaway on the way home or have their usual ready when they sit down.',
      ),
      h2('Staff who know the food'),
      p('A waiter who can recommend a dish and explain what’s in it will usually sell more than any menu, printed or digital.'),
      h2('Where Sayar comes in'),
      p(
        'The WhatsApp option is what Sayar does. Your menu sits in WhatsApp as a catalogue with photos, guests choose pickup or delivery, and they pay securely in the same chat. You receive the full order with the payment already confirmed.',
      ),
      p(
        'If your guests like your paper menu, keep it. To put your menu on WhatsApp as well, email ',
        a(CONTACT_LINE_EMAIL, `mailto:${CONTACT_LINE_EMAIL}`),
        '.',
      ),
    ],
  },
  {
    slug: 'building-sayar',
    title: 'Building Sayar',
    excerpt:
      'Sayar has no outside funding. Why that shapes almost every decision we make, and what we’ve learned from the businesses we talk to.',
    date: '2026-12-14',
    body: [
      p(
        'Sayar has no outside funding. We haven’t raised a round or won a grant, and the time and money that have gone into it so far have come from the team.',
      ),
      p(
        'We’re mentioning it because it shapes most of our decisions, and because many of the businesses we speak to are in the same position, building something with no cushion underneath.',
      ),
      p(
        'We’re far from unusual. A Magna Collective study of more than 24,000 Nigerian businesses found that nine in ten started with personal and family savings, ',
        a('The Guardian', 'https://guardian.ng/?p=2961767'),
        ' reported in November. One line from that report has stuck with us: “Nigeria does not have a shortage of founders. It has a shortage of first customers.”',
      ),
      h2('Why we started with WhatsApp'),
      p(
        'A lot of buying in Nigeria happens in conversation. Someone sees a post, sends “how much?”, asks about another colour, bargains a little and then asks for an account number. Most of the sale happens in that chat, but vendors have had very few tools to manage it.',
      ),
      p(
        'So we started there, with a catalogue customers can browse inside WhatsApp, a checkout that stays in the chat, and payments that are confirmed before an order goes through.',
      ),
      h2('How we charge'),
      p(
        'Sayar costs nothing to set up and there’s no monthly fee. We take a small percentage of each checkout that goes through it, so we only make money when the businesses using it make sales. With no investors covering costs, that keeps us very careful about what we build.',
      ),
      h2('How we find businesses'),
      p(
        'We do our own outreach, by email and by message, and we ask a lot of questions. So far we’ve spoken with cake vendors, fashion brands, restaurants, cafés and bookshops, and each group buys and sells a little differently.',
      ),
      p(
        'Every new business starts on a small trial: a few products, a full test run, then a group of real customers. At this stage, ten orders we can learn from are worth more to us than a big promise.',
      ),
      h2('What we’ve learned so far'),
      p(
        'Trust comes up in almost every conversation. Customers want to know their payment went through and their order is real, and vendors want to know the money has landed. Much of what we build is aimed at giving both sides that certainty.',
      ),
      p(
        'Many of the businesses we talk to also sell from a counter or a stall, and keeping one record for WhatsApp orders and another for walk-in customers is a common headache. We’re working on bringing both into one place.',
      ),
      p(
        'We’ve also noticed that vendors here don’t need persuading to use technology. They already run their businesses from their phones. What they want are tools that fit the way they work.',
      ),
      h2('Talk to us'),
      p(
        'We’re still a small team, so if you email us you’ll be talking to the people who built Sayar. If you sell anything, from cakes to clothes to books, we’d like to hear how you handle orders today: ',
        a(CONTACT_LINE_EMAIL, `mailto:${CONTACT_LINE_EMAIL}`),
        '.',
      ),
    ],
  },
  {
    slug: 'keeping-your-brands-voice-in-the-dms',
    title: 'Keeping your brand’s voice in the DMs',
    excerpt:
      'Your captions are warm and funny. Your replies sound like a receipt. Why the chat matters, and how to keep one voice when several people reply.',
    date: '2026-12-14',
    body: [
      p(
        'Plenty of small brands put real care into their Instagram captions and then reply to messages in a completely different tone. The post is warm and funny, a customer asks “Is this still available?”, and the reply says “Yes. 25k. Delivery not included.”',
      ),
      p(
        'There’s nothing wrong with that reply, but it sounds like a different business from the one the customer just followed, and the chat is usually where they decide whether to buy.',
      ),
      {
        type: 'img',
        src: dmRepliesImage,
        alt: 'Two replies to the same question, “Is this still available?”. Reply A says “Yes. 25k. Delivery not included.” Reply B says “Yes o, it’s still here and it’s even prettier in person. It’s 25k, and we can get it to you by Friday. What size are you?”',
        caption: 'Illustration: Sayar',
      },
      h2('The chat is where people decide'),
      p(
        'For a lot of Nigerian businesses, most of the selling happens in the DMs. Customers ask questions there, negotiate there and pay there. When the page sounds like a friend and the chat sounds like a receipt, people pick up on it, even if they couldn’t say why.',
      ),
      p(
        'Bakare Adedolapo, a fashion entrepreneur interviewed by ',
        a(
          'Techpoint Africa',
          'https://techpoint.africa/2019/09/23/whatsapp-not-instagram-is-the-preferable-platform-for-small-businesses-in-nigeria/',
        ),
        ', described the problem with selling on Instagram alone: “Although Instagram has a very wide market, getting people to trust you is hard.” She makes a point of moving her Instagram customers over to WhatsApp, where she can talk to them directly.',
      ),
      p(
        'A fashion brand we admire calls every customer “Mama”. They use it in their captions, on their packaging and in their messages, so by the time an order arrives the customer feels they know the people behind it.',
      ),
      h2('Messages worth writing once'),
      p(
        'Most of a shop’s chat is the same handful of messages. It helps to write them once in your own voice and keep them where everyone on the team can copy them:',
      ),
      ul(
        'your first reply when someone asks about a product',
        'how you give a price, ideally with one line on why the item is worth it',
        'what you say when something has sold out, such as offering a waitlist or a similar piece',
        'the message a customer gets after paying, which is a good moment to sound pleased',
        'how you tell someone their delivery is running late',
      ),
      h2('When several people reply'),
      p(
        'Tone drifts most when more than one person answers messages. One person is chatty, another is brief, and a new assistant writes very formally, so customers get a different shop depending on who picks up.',
      ),
      p('A single page usually fixes this. Write down a few words that describe how you sound, a few you’d never use, and those five messages.'),
      h2('Automatic messages can sound like you'),
      p(
        'Order summaries, payment confirmations and delivery updates are worth automating, and they can still sound like your brand. With Sayar you write the confirmation customers receive after paying, so “Payment received” might become “It’s yours! We’re packing it now.” Your team then has more time for the conversations that need a person.',
      ),
      p(
        'If you’d like your WhatsApp checkout to sound like your brand, email ',
        a(CONTACT_LINE_EMAIL, `mailto:${CONTACT_LINE_EMAIL}`),
        '.',
      ),
      p('Emoji in the illustration: Twemoji, licensed CC-BY 4.0.'),
    ],
  },
]

export function findPost(slug: string | undefined): Post | undefined {
  return POSTS.find((post) => post.slug === slug)
}

export function readingMinutes(post: Post): number {
  const words = post.body
    .flatMap((block) => {
      if (block.type === 'p') return block.content.map((part) => (typeof part === 'string' ? part : part.text))
      if (block.type === 'h2') return [block.text]
      if (block.type === 'ul') return block.items
      return []
    })
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
