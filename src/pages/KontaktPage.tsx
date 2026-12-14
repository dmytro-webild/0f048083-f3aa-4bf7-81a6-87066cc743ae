import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";

export default function KontaktPage() {
  return (
    <div className="pt-[5rem]">
      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Kontaktieren Sie uns"
          submitText="Anfrage senden"
          successText="Vielen Dank. Wir melden uns umgehend bei Ihnen."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-interior-design-space-with-color-year-furnishings-decorations_23-2151397351.jpg",
              imageAlt: "View of interior design space with color of the year furnishings and decorations"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/human-hands-working-it-yourself-project_23-2151509475.jpg",
              imageAlt: "Human hands working on a do it yourself project"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tiler-working-renovation-apartment_23-2149278582.jpg",
              imageAlt: "Tiler working on renovation of apartment"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
        />
      </div>
    </div>
  );
}
