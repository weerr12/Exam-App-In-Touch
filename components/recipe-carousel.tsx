"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { RecipeCard } from "@/components/recipe-card";
import { RecipeHero } from "@/components/recipe-hero";
import type { Recipe } from "@/mock/recipe-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface RecipeCarouselProps {
  recipes: Recipe[];
}

export function RecipeCarousel({ recipes }: RecipeCarouselProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [isBeginning, setIsBeginning] = useState<boolean>(true);
  const [isEnd, setIsEnd] = useState<boolean>(false);

  const handleSwiper = useCallback((swiper: SwiperInstance) => {
    swiperRef.current = swiper;
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }, []);

  const handleSlideChange = useCallback((swiper: SwiperInstance) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }, []);

  const handlePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const handleNext = useCallback(() => swiperRef.current?.slideNext(), []);

  return (
    <section
      className="w-full overflow-hidden bg-[#f7efe4]"
      aria-label="Recommended recipes"
    >
      <Card className="rounded-none border-0 bg-transparent p-0 shadow-none">
        <CardContent className="px-6 py-10 sm:px-16 sm:py-16 md:px-20 lg:px-[190px] lg:py-[60px]">
          <RecipeHero />

          <div className="relative mt-6 sm:mt-8">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous recipes"
              className="absolute -left-4 top-[40%] z-20 size-9 -translate-y-1/2 rounded-full border-gray-300 bg-gray-300 text-stone-700 opacity-85 shadow-md transition hover:scale-105 hover:bg-red-600 hover:text-white disabled:pointer-events-none disabled:opacity-50 sm:-left-8 lg:-left-16"
              onClick={handlePrev}
              disabled={isBeginning}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next recipes"
              className="absolute -right-4 top-[40%] z-20 size-9 -translate-y-1/2 rounded-full border-gray-300 bg-gray-300 text-stone-700 opacity-85 shadow-md transition hover:scale-105 hover:bg-red-600 hover:text-white disabled:pointer-events-none disabled:opacity-50 sm:-right-8 lg:-right-16"
              onClick={handleNext}
              disabled={isEnd}
            >
              <ChevronRight aria-hidden="true" />
            </Button>

            <Swiper
              modules={[A11y, Keyboard, Navigation]}
              onSwiper={handleSwiper}
              onSlideChange={handleSlideChange}
              keyboard={{ enabled: true }}
              slidesPerView={1.85}
              spaceBetween={18}
              grabCursor
              className="overflow-visible! pb-10 pr-[18vw] sm:pb-12 lg:pb-16"
              breakpoints={{
                640: {
                  slidesPerView: 2.65,
                  spaceBetween: 24,
                },
                768: {
                  slidesPerView: 3.25,
                  spaceBetween: 26,
                },
                1024: {
                  slidesPerView: 4.25,
                  spaceBetween: 28,
                },
                1180: {
                  slidesPerView: 5.25,
                  spaceBetween: 28,
                },
              }}
            >
              {recipes.map((recipe, index) => (
                <SwiperSlide key={recipe.id} className="h-auto! py-2">
                  <RecipeCard recipe={recipe} priority={index === 0} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
