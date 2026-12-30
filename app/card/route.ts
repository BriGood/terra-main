import { redirect } from 'next/navigation';

// Stable landing URL for the QR code printed on product inserts and business
// cards. Both carry the same address, so they always land in the same place. It
// encodes `https://terrafieldworks.com/card` and never needs to change — repoint
// the campaign anytime by editing DESTINATION below (e.g. to a promo or a special
// launch page). `redirect()` issues a 307 *temporary* redirect, so browsers and
// search engines won't cache it and the target stays changeable.
//
// The UTM parameters let analytics (e.g. GA4) attribute these visits to printed
// QR codes separately from organic search traffic. The source was
// "business-card" while the code pointed at the home page.
const DESTINATION = '/instructions?utm_source=printed-qr&utm_medium=qr&utm_campaign=card';

export function GET() {
  redirect(DESTINATION);
}
