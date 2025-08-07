
import Image from "next/image"

export function MainGallery() {
  const galleryImages = [
    "/gal1.jpg",
    "/gal2.jpg",
    "/gal3.jpg",
    "/gal4.jpg",
  ]
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container px-4 md:px-6 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
          GALLERY: A VISUAL FEAST OF NUTRITIOUS DELIGHTS | DIETITIAN&apos;S CREATIONS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((src, index) => (
            <div key={index} className="relative w-full h-64 overflow-hidden rounded-lg shadow-md">
              <Image
                src={src || "/placeholder.svg"}
                alt={`Gallery image ${index + 1}`}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
