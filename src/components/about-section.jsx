import Image from "next/image";

export function AboutSection() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            ABOUT DIETITIAN
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">xyz</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            xyz is Best Dietitian and Nutritionist in Delhi NCR most renowned
            Nutritionist Dietitian & wellness coach. She is certified in
            Diabetes management program, and gives assurance in dropping your
            high sugar level to normal. xyz has been awarded so many times for
            her great work. In year 2017 she has been awarded as Best Doctor &
            Health care award and adding more stars to her shoulder. she has won
            the India&apos;s health care excellence Award in Year 2018. She
            believes that we say that God is inside us, then our body is Temple
            and so we have to follow our diets religiously. We should always
            respect our body first before making out our tummy a junkyard.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Image
            src="/photo1.jpg"
            alt="xyz, Dietitian"
            width={500}
            height={600}
            className="rounded-lg shadow-lg object-cover w-full max-w-md lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
