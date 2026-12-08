export const metadata = {
  title: 'Spacibo Therapeutic Massage | Clinical Massage in Coral Springs, FL',
  description: 'Owner-operated clinical massage in Coral Springs, FL. We target the cause of your pain (sciatica, back, neck, sports injuries) and get you moving again.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
