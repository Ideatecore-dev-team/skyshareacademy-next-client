import ContactUsHero from "@/components/sections/contact/ContactUsHero";
import ContactUsFaQ from "@/components/sections/contact/ContactUsFaQ";

export const metadata = {
  title: "Hubungi Kami - Skyshare Academy",
  description: "Hubungi Skyshare Academy untuk informasi lebih lanjut.",
};

export default function ContactUsPage() {
  return (
    <>
      <ContactUsHero />
      <ContactUsFaQ />
    </>
  );
}
