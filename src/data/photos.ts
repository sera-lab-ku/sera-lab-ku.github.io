import type { ImageMetadata } from "astro";
import npusperNeurips from "../../photo/2026/npusper-neurips-2026.jpg";
import portAiChallengeAward from "../../photo/2026/port-ai-challenge-award-2026.jpg";
import ictAiTechDay from "../../photo/2026/ict-ai-tech-day-2026.jpg";
import labGroupTigerStatue from "../../photo/2026/lab-group-tiger-statue-2026.jpg";
import collaborationWorkshop01 from "../../photo/2026/icnl-sera-workshop-2026.webp";
import collaborationWorkshop02 from "../../photo/2026/icnl-sera-workshop-2026-02.webp";
import collaborationWorkshop03 from "../../photo/2026/icnl-sera-workshop-2026-03.webp";
import collaborationWorkshop04 from "../../photo/2026/icnl-sera-workshop-2026-04.webp";
import labLife from "../../photo/2026/photo_0.jpg";
import teamNight from "../../photo/2026/photo_1.jpg";
import campusPicnic from "../../photo/2026/photo_2.jpg";
import celebration from "../../photo/2026/photo_3.jpg";

export type Photo = {
  image: ImageMetadata;
  alt: string;
};

export type PhotoPost = {
  title: string;
  photos: Photo[];
};

export type PhotoYear = {
  year: number;
  posts: PhotoPost[];
};

/** Single source for the Photos page feed and the home hero slideshow. */
export const photoYears: PhotoYear[] = [{
  year: 2026,
  posts: [
    {
      title: "NPUSper (NeurIPS 2026) 포스터 발표 (이호정 연구원 & 이시현 박사과정)",
      photos: [{
        image: npusperNeurips,
        alt: "Hojeong Lee and Sihyeon Lee presenting the NPUsper poster at NeurIPS 2026"
      }]
    },
    {
      title: "항만문제해결 AI 공모전 수상 (한국정보산업연합회 회장상)",
      photos: [{
        image: portAiChallengeAward,
        alt: "A SERA Lab member on stage holding the silver prize board at the 2026 Smart Maritime Logistics × AI Mission Challenge"
      }]
    },
    {
      title: "ICT AI TECH DAY",
      photos: [{
        image: ictAiTechDay,
        alt: "A SERA Lab member giving a thumbs up at the lab booth during ICT AI TECH DAY, with the NPUsper and BlockStream posters behind"
      }]
    },
    {
      title: "연구실 단체 사진 (feat. 호랑이 동상)",
      photos: [{
        image: labGroupTigerStatue,
        alt: "SERA Lab members posing together by the tiger statue"
      }]
    },
    {
      title: "ICNL × SERA Lab 협력 워크숍",
      photos: [
        {
          image: collaborationWorkshop01,
          alt: "ICNL and SERA Lab members posing together after their collaborative workshop"
        },
        {
          image: collaborationWorkshop02,
          alt: "ICNL and SERA Lab members playing soccer together during their collaborative workshop"
        },
        {
          image: collaborationWorkshop03,
          alt: "ICNL and SERA Lab members playing a group game during their collaborative workshop"
        },
        {
          image: collaborationWorkshop04,
          alt: "ICNL and SERA Lab members sharing a meal together during their collaborative workshop"
        }
      ]
    },
    {
      title: "스승의 날, 감사합니다!",
      photos: [{
        image: celebration,
        alt: "SERA Lab members celebrating together with flowers and a cake"
      }]
    },
    {
      title: "고려대학교 중짜 봄 피크닉",
      photos: [{
        image: campusPicnic,
        alt: "SERA Lab members enjoying a picnic together on the Korea University campus"
      }]
    },
    {
      title: "랩장 일상",
      photos: [{
        image: labLife,
        alt: "A SERA Lab member holding a laptop during a gathering in the lab"
      }]
    },
    {
      title: "저녁 회식",
      photos: [{
        image: teamNight,
        alt: "SERA Lab members taking a group selfie during an evening out"
      }]
    }
  ]
}].sort((a, b) => b.year - a.year);

export type PhotoSlide = Photo & {
  year: number;
  title: string;
};

/** Every photo across all years, flattened in feed order for the hero slideshow. */
export const allPhotos: PhotoSlide[] = photoYears.flatMap((photoYear) =>
  photoYear.posts.flatMap((post) =>
    post.photos.map((photo) => ({ ...photo, year: photoYear.year, title: post.title }))
  )
);
