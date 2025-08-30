import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";

const images = [
  "https://picsum.photos/400/200?random=1",
  "https://picsum.photos/400/200?random=2",
  "https://picsum.photos/400/200?random=3",
];

export default function ImageSlideshow() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <Card className="p-4 text-center">
      <h2 className="text-lg font-bold mb-2">Image Slideshow</h2>
      <CardContent>
        <img
          src={images[index]}
          alt={`Slide ${index}`}
          className="rounded shadow-lg transform hover:scale-105 transition duration-300 mx-auto"
        />
        <div className="flex justify-center gap-3 mt-3">
          <Button onClick={prev} variant="outline">Previous</Button>
          <Button onClick={next}>Next</Button>
        </div>
      </CardContent>
    </Card>
  );
}
