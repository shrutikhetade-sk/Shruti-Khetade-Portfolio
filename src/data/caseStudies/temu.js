// Case study: Temu mobile app — expert review, usability testing and redesign (Fall 2025).
// Sources: Shruti's evaluation plan, heuristic evaluation, usability report and Figma redesign.
// Participants are anonymous (P1–P6).
const IMG = 'case-studies/temu/'

export const temu = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'You open Temu to buy one phone stand, and twenty minutes later you’re looking at kitchen gadgets. I wanted to know why.' },
        {
          type: 'p',
          text: 'Temu is a shopping app that got really popular, especially with students, thanks to free gifts, very low prices and game-like features like spin-the-wheel offers and countdown deals. I noticed it kept pulling me away from what I came to buy, so I evaluated it to answer one question: does the app help people buy what they came for, or is it designed to distract them?',
        },
        {
          type: 'stats',
          items: [
            { value: '8', label: 'Golden Rules used for the expert review' },
            { value: '6', label: 'in-person usability sessions, 20–25 minutes each' },
            { value: '6', label: 'tasks, from search to checkout to promotions' },
            { value: '5', label: 'design recommendations, redesigned in Figma' },
          ],
        },
        {
          type: 'p',
          text: 'I did this project on my own: planning, the expert review, recruiting, running and analyzing the usability sessions, and the redesign.',
        },
      ],
    },
    {
      id: 'plan',
      label: 'Planning',
      blocks: [
        {
          type: 'p',
          text: 'Typical Temu users are young adults, mostly 18 to 35, comfortable with shopping apps like Amazon or Walmart, and using the app on their phones while relaxing, commuting or procrastinating. They’re looking for deals, and many are drawn in by flashy offers, so a lot of the shopping is casual and impulse-driven.',
        },
        {
          type: 'questions',
          title: 'The scenario I tested',
          items: ['What happens when someone opens the app to buy one specific item? Can they do it smoothly, or do they get sidetracked along the way?'],
        },
        {
          type: 'p',
          text: 'To keep it safe, nobody entered personal or payment details or made a purchase, and no sensitive personal data was collected.',
        },
      ],
    },
    {
      id: 'expert-review',
      label: 'Expert review',
      blocks: [
        {
          type: 'p',
          text: 'I first reviewed the app against Shneiderman’s Eight Golden Rules of Interface Design. I chose them because they’re simple and practical to apply to a real app, and because rules like keeping users in control and designing dialogs to yield closure speak directly to an app full of pop-ups and deals.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Strive for consistency', text: 'Two carts that look alike but work differently, one for promotional offers and one for normal items, so buying from both means placing two orders.' },
            { title: 'Offer informative feedback', text: 'Free shipping needs a $20 cart, but items with shipping fees don’t count toward it, and the app never explains why. The delivery date range at checkout, though, is clear.' },
            { title: 'Design dialogs to yield closure', text: 'Every “win” leads to another spending requirement, and promotional pop-ups appear as soon as the app opens, so the offers never end.' },
            { title: 'Prevent errors', text: '“Free Shipping” items that aren’t eligible, and local warehouse items with shipping fees next to imported items with import charges, set people up for surprises at checkout.' },
            { title: 'Keep users in control', text: 'Where Temu struggles most. Pop-ups, gifts and notifications every hour or two, with an opt-out for messages but not for notifications.' },
            { title: 'Reduce short-term memory load', text: 'Saved logins, recently viewed items and cards help, but promotions, order updates and shipping info are mixed together on one Messages screen.' },
          ],
        },
        { type: 'h3', text: 'Shipping and checkout' },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}er-free-shipping.webp`, alt: 'Checkout sheet saying the cart is $6.72 away from the $20.00 order minimum, with suggested items to add', caption: 'The $20 order minimum at checkout.' },
            { src: `${IMG}er-local-warehouse.webp`, alt: 'Search results for color pencils with Free shipping badges and Local warehouse and Deal labels on products', caption: 'Free shipping labels next to local warehouse items.' },
            { src: `${IMG}er-import-charges.webp`, alt: 'Product page with No import charges and Local warehouse labels, a $2.99 standard shipping fee from the seller and a countdown sale', caption: 'A local warehouse item with its own shipping fee.' },
            { src: `${IMG}er-messages.webp`, alt: 'Messages screen mixing promotions, orders and shipping, credit balance and a bundle offer, followed by product recommendations', caption: 'Promotions, orders and shipping mixed on one Messages screen.' },
          ],
        },
        { type: 'h3', text: 'Pop-ups and promotions' },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}er-popup.webp`, alt: 'Promotions screen with offers like Action needed on your cart, Credit Back and Cut Price to $0.01', caption: 'Promotions that always lead to another offer.' },
            { src: `${IMG}er-notifications.webp`, alt: 'Full-screen pop-up saying You are our premium user! Excellent! Here are your free gifts!', caption: 'A full-screen “free gifts” pop-up.' },
            { src: `${IMG}er-notification-settings.webp`, alt: 'Full-screen pop-up offering a 100% off free gift times three', caption: 'Another “100% off” pop-up right after.' },
            { src: `${IMG}er-categories.webp`, alt: 'Categories page with a labeled category list on the left and category images on the right', caption: 'What works: a clear, labeled categories page.' },
          ],
        },
        {
          type: 'p',
          text: 'Some things worked well. Familiar icons, a labeled categories page and a visible search bar support universal usability, and adding, removing or updating cart items was easy to reverse.',
        },
      ],
    },
    {
      id: 'usability',
      label: 'Usability testing',
      blocks: [
        {
          type: 'p',
          text: 'I ran six in-person sessions on October 28 and 29, 2025, since phone interactions are easier to observe live. Participants were classmates and friends, all graduate students aged 22 to 25 who shop online often and were mostly new to Temu. They thought aloud while I recorded the screen and audio to time each task and note errors and comments. A dry run first helped me reword the tasks to be clearer.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Find a phone case under $10', text: 'Search, filters, product info and choosing based on reviews.' },
            { title: 'Find and compare two winter jackets', text: 'Categories, the cart, and what happens without a comparison feature.' },
            { title: 'Check out up to the payment screen', text: 'How clear the purchase process and shipping charges are.' },
            { title: 'Find your orders from the home page', text: 'Whether people recognize the icons.' },
            { title: 'Explore the promotions', text: 'How offers like “get items at $0.01” affect the shopping flow.' },
            { title: 'Talk about payment security', text: 'How people feel about the app’s security reputation.' },
          ],
        },
        { type: 'h3', text: 'What I found' },
        {
          type: 'cards',
          items: [
            { title: 'Prices change with the variant', text: 'Four of six participants saw the price change after picking a different color or design, and one changed her mind and went back to browsing.' },
            { title: 'No easy way to compare', text: 'Four of six spent a long time comparing jackets, and comparing took anywhere from 18 seconds to almost 8 minutes.' },
            { title: 'Pop-ups break focus', text: 'Every participant was interrupted by pop-ups and $0.01 offers. Some found them irritating, others addictive, and one forgot what she was searching for.' },
            { title: 'Free shipping is confusing', text: 'Participants noticed the $20 minimum and didn’t understand which items counted toward free shipping.' },
            { title: 'Cluttered home page', text: 'Several found the home page and the UI cluttered, with too many options at once.' },
            { title: 'Trust is the real barrier', text: 'Most said they wouldn’t actually buy, citing payment security, and several wanted real photos instead of images that looked generated.' },
          ],
        },
        {
          type: 'p',
          text: 'Search, the bottom navigation bar and finding orders all worked well. Most participants found their orders within seconds.',
        },
      ],
    },
    {
      id: 'redesign',
      label: 'Redesign',
      blocks: [
        {
          type: 'p',
          text: 'Based on the sessions, I made five recommendations: show price differences between variants clearly, add a side-by-side comparison, simplify the layout, add a clear message like “Add $X more for free shipping”, and use real photos and videos to build trust. Then I redesigned the home screen in Figma to make it calmer and easier to use.',
        },
        { type: 'figure', src: `${IMG}redesign-board.webp`, alt: 'Figma board comparing the original Temu home screen with three redesigned screens, annotated with the changes made, and the promotional pop-up being removed', caption: 'My annotated redesign: the original screen on the left, the redesigns in the middle, and the promotional pop-up that gets removed.' },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}original-home.webp`, alt: 'Original Temu home screen with a large Black Friday banner, deal cards, a Christmas deals carousel and a Local warehouse, No import charge badge over the cart icon', caption: 'Before: many competing banners and badges.' },
            { src: `${IMG}redesign-home.webp`, alt: 'Redesigned home screen wireframe with one Black Friday banner, simpler deal cards and a high-contrast bottom navigation bar', caption: 'After: one featured deal and a high-contrast nav bar.' },
            { src: `${IMG}popup-removed.webp`, alt: 'Promotional pop-up saying Sure to give up? 100K cash given out today, with a list of people who just claimed $100 cash', caption: 'Removed: the pop-up that appeared every time the app opened.' },
          ],
        },
        {
          type: 'cards',
          items: [
            { title: 'More contrast in navigation', text: 'The Home, Categories and You options got more contrast, since the white background blended into the rest of the screen, and the “No import charge” badge was removed.' },
            { title: 'Less to look at', text: 'Just one eye-catching image per page, Black Friday Deals, so the page is easier to navigate.' },
            { title: 'No pop-ups on open', text: 'The promotional messages and notifications that appeared every time the app opened are gone.' },
            { title: 'Accessibility', text: 'Alt text for images, dark mode and contrast modes with colorblind-friendly colors, and adjustable font sizes.' },
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        {
          type: 'p',
          text: 'I went in thinking the main problem would be distraction, and it was a big one, but what surprised me most was trust. Even when the tasks went smoothly, most participants said they wouldn’t actually buy anything, so no amount of cleaner layout fixes that on its own.',
        },
        {
          type: 'p',
          text: 'My participants were all tech-savvy grad students, which is a bit different from the broader, price-sensitive people who use Temu, and also that probably made them more skeptical of the deals. Next time I’d want a more varied group, and I’d test my redesign with users instead of stopping at the screens.',
        },
      ],
    },
  ],
}
