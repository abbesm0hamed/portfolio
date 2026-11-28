import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "@workspace/ui/components/carousel";

interface WorkImagesProps {
  images: string[];
  title: string;
}

export default function WorkImages({ images, title }: WorkImagesProps) {
  return (
    <Carousel opts={{ loop: true }} className="size-full">
      <CarouselContent className="m-0 size-full">
        {images.map((src, i) => (
          <CarouselItem key={src} className="size-full p-0">
            <img
              loading="lazy"
              decoding="async"
              alt={`${title} ${i + 1}`}
              className="size-full object-cover"
              src={src}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls className="max-layout:bottom-0 max-layout:border-t layout:border-b layout:top-0 bg-background absolute right-0 flex-row-reverse" />
    </Carousel>
  );
}
