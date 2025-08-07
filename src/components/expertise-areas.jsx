import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function ExpertiseAreas() {
  const expertiseItems = [
    {
      image: "/diet.jpg",
      title: "Weight Gain Diets",
      description: `Nuts and Nut Butters. Nuts are a great source of protein, healthy fats and calories, making them an excellent choice if you're looking to gain weight. Avocado, Quinoa, Tahini, Olive Oil, Dried Fruit, Legumes, Sweet`,
      bgColor: "bg-[#f8f0f4]",
    },
    {
      image: "/diet.jpg",
      title: "Weight, Loss & Inch loss",
      description: `Weight loss plan with these 8 diet... 1. Do not skip breakfast. Skipping breakfast will not help you lose weight. 2. Eat regular meals. 3. Eat plenty of fruit and veg. 4. Get more active. 5. Drink plenty of water. 6. Eat high fibre foods. 7. Read food labels`,
      bgColor: "bg-[#e6f4ea]",
    },
    {
      image: "/diet.jpg",
      title: "Preganancy Diets",
      description: `Folate and folic acid – Prevent birth defects. Calcium – Strengthen bones. Vitamin D – Promote bone strength. Protein – Promote growth. Iron in every two hour have some meal.....`,
      bgColor: "bg-[#fce4ec]",
    },
    {
      image: "/diet.jpg",
      title: "Lactation Diets",
      description: `Include protein foods 2-3 times per day such as meat, poultry, fish, eggs, dairy, beans, nuts and seeds. Eat three servings of vegetables, including dark green and yellow vegetables per day. Eat two servings of fruit per day. Include whole grains.`,
      bgColor: "bg-[#ffe0b2]",
    },
  ]
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise Area</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          Our dedicated Services of experienced dietitians is committed to helping you achieve your health and wellness
          goals through personalized and evidence-based nutrition guidance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseItems.map((item, index) => (
            <Card key={index} className={`border-none shadow-md rounded-lg p-4 ${item.bgColor}`}>
              <CardContent className="p-0">
                <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-md"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-gray-700 text-sm text-left">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
