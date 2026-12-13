import { faqs, menu, rooms, signatureDishes, site } from '@/lib/content';

export const dynamic = 'force-static';

/**
 * /llms.txt — a plain-text summary of the restaurant for AI assistants and answer engines (llmstxt.org format).
 * Built from content/*.json at build time, so hours, prices and FAQs never drift from the site.
 */
export function GET() {
  const url = (p: string) => new URL(p, site.url).toString();
  const prices = menu.categories
    .flatMap((c) => c.sections.flatMap((s) => s.items))
    .map((it) => Number(String(it.price ?? '').replace(/[^\d.]/g, '')))
    .filter((n) => n > 0);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${faqs[0]?.a ?? site.description}`,
    '',
    '## Key facts',
    '',
    `- Name: ${site.name}`,
    `- Also known as: ${site.alternateNames.join(', ')}`,
    `- Type: Bengali heritage restaurant (${site.servesCuisine.join(', ')} cuisine)`,
    `- Address: ${site.address.lines.join(", ")}, India`,
    `- Building: a zamindar’s house built in 1823`,
    `- Getting here: in Belgachia, North Kolkata, near Belgachia Metro station; a short drive from Shyambazar, Sovabazar, Paikpara, Bagbazar and Dum Dum. Parking is available at the house`,
    `- Hours: ${site.hours.map((h) => `${h.label} ${h.value}`).join('; ')}`,
    `- Reservations: not needed for lunch or dinner (first come, first served). Book at least one day ahead for the Aiburobhat and Janmodin thalis, and in advance for celebrations and private occasions: telephone ${site.phone.display} or WhatsApp the same number`,
    `- Email: ${site.email}`,
    ...(prices.length ? [`- Menu prices: ₹${Math.min(...prices)} to ₹${Math.max(...prices)} per dish (GST extra)`] : []),
    `- Dining rooms: ${rooms.map((r) => r.name).join(', ')}`,
    `- Signature dishes: ${signatureDishes.map((d) => d.name).join(', ')}`,
    `- Banquets and weddings: a separate venue site, ${site.banquetHref}`,
    '',
    '## Pages',
    '',
    `- [Home](${url('/')}): the house, the menu highlights and when to book`,
    `- [Menu & Prices](${url('/menu/')}): the full printed menu with prices`,
    `- [Dining Rooms](${url('/rooms/')}): the four dining rooms and their history`,
    `- [Birthday, Anniversary and Private Dining](${url('/occasions/')}): birthday and anniversary dinners, the Janmodin birthday thali, annaprashan, private dining, corporate lunches`,
    `- [Winter Special Menu](${url('/winter-menu/')}): the winter menu from 15 December, alongside the full menu: bhartas, flower fritters, winter fish and crab, nalen gur sweets and winter mocktails, with prices`,
    `- [Bengali Thali](${url('/bengali-thali/')}): the seven Rajbari thalis, what each includes and its price`,
    `- [Aiburobhat Thali](${url('/aiburobhat/')}): the pre-wedding thali (also spelled aiburovat or aiburo bhat; আইবুড়ো ভাত), served at lunch and dinner, its price and every dish`,
    `- [Photos](${url('/gallery/')}): photos of the house, the four dining rooms and the food`,
    `- [The Story](${url('/story/')}): the history of the house since 1823`,
    `- [Location, Hours & Directions](${url('/visit/')}): address, hours, getting here and FAQs`,
    '',
    '## Questions guests ask',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
