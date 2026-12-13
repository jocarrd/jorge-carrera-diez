import { BookingLink } from "@/components/contact/BookingLink";
import { CopyEmail } from "@/components/ui";
import { getCopy, site } from "@/content";
import type { Locale } from "@/i18n/config";

export function BookingCard({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const booking = copy.booking;

  return (
    <div className="booking-card">
      <dl className="booking-facts">
        {booking.facts.map((fact) => (
          <div key={fact.title}>
            <dt>{fact.title}</dt>
            <dd>{fact.text}</dd>
          </div>
        ))}
      </dl>
      <div className="booking-actions">
        <BookingLink
          source="services"
          label={booking.pickTime}
          newTabLabel={booking.newTab}
        />
        <CopyEmail email={site.email} label={copy.footer.contact} />
      </div>
    </div>
  );
}
