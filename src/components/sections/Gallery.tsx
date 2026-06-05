import Link from "next/link";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { ui } from "@/data/content";

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-surface-light">
      <div className="max-w-7xl mx-auto">
        <GalleryGrid />
        <div className="text-center mt-12">
          <Link href="/galeri" className="btn-outline">
            {ui.gallery.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
