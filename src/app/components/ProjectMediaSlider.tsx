"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { mediaKind, youTubeId, type MediaLike } from "@/app/lib/media";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/** Slider das mídias do projeto (imagens, vídeos e YouTube). */
export default function ProjectMediaSlider({
  title,
  media,
}: {
  title: string;
  media: (MediaLike & { id: number; url: string })[];
}) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      slidesPerView={1}
      loop={media.length > 1}
      navigation
      pagination={{ clickable: true, dynamicBullets: true }}
      autoplay={{ delay: 8000, disableOnInteraction: true }}
      className="project-swiper w-full h-[50vh] sm:h-[60vh] lg:h-[75vh] rounded-3xl overflow-hidden bg-[#111]"
    >
      {media.map((item, i) => {
        const kind = mediaKind(item);
        return (
          <SwiperSlide key={item.id}>
            <div className="w-full h-full flex items-center justify-center">
              {kind === "youtube" ? (
                <iframe
                  src={`https://www.youtube.com/embed/${youTubeId(item.url)}`}
                  title={`${title} — vídeo ${i + 1}`}
                  className="w-full h-full"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : kind === "video" ? (
                <video
                  src={item.url}
                  controls
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={`${title} — imagem ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
