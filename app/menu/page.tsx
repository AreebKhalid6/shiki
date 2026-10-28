import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuContent from "@/components/MenuContent";

export const metadata: Metadata = {
  title: "Menu | Shiki",
  description: "Explore our full menu of modern Japanese cuisine, sushi, cocktails, and more.",
};

export default function MenuPage() {
  return (
    <main className="flex min-h-svh flex-1 flex-col bg-bg-main">
      <Header theme="light" />

      <section className="relative -mt-px w-full">
        <div className="relative w-full overflow-hidden leading-[0]">
          <Image
            src="/images/menubanner.png"
            alt="Menu — Asian Fusion, Omaha, Nebraska"
            width={2172}
            height={439}
            priority
            unoptimized
            sizes="100vw"
            className="block h-auto w-full"
          />
        </div>

        <h1 className="sr-only">Our Menu</h1>
      </section>

      <MenuContent />
      <Footer />
    </main>
  );
}
