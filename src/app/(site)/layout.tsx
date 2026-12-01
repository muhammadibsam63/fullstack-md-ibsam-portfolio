import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top">
      <SmoothScroll />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
