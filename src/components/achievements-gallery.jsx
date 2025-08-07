import Image from "next/image";

export function AchievementsGallery() {
  const achievements = [
    "/award.jpg",
    "/award.jpg",
    "/award.jpg",
    "/award.jpg",
    "/award.jpg",
   
  ];
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container px-4 md:px-6 text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
          ACHIEVEMENTS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Certified DIETITIAN
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {achievements.map((src, index) => (
            <div
              key={index}
              className="relative w-full h-48 overflow-hidden rounded-lg shadow-md"
            >
              <Image
                src={src || "/placeholder.svg"}
                alt={`Achievement ${index + 1}`}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
