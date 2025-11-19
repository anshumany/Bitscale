import "../app/globals.css";

export const metadata = {
  title: "Bitscale Dashboard",
  description: "Polished Bitscale UI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
