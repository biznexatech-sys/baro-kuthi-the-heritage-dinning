import Script from 'next/script';

/**
 * Google Analytics 4, switched on by the build-time env var NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX in site/.env.production).
 * Without it nothing is rendered. Besides page views it records each tap on a telephone or WhatsApp link as the
 * `reservation_click` event (param `method`: phone | whatsapp), the number the weekly SEO report tracks.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;

  const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  var h = a.getAttribute('href') || '';
  var method = h.indexOf('tel:') === 0 ? 'phone' : /^https:\\/\\/(wa\\.me|api\\.whatsapp\\.com)\\//.test(h) ? 'whatsapp' : null;
  if (method) gtag('event', 'reservation_click', { method: method, link_url: h, page_path: location.pathname });
}, true);`;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {init}
      </Script>
    </>
  );
}
