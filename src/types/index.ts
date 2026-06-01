export type CityBadge =
  | "베스트인터넷"
  | "가성비최고"
  | "힐링명소"
  | "단골방문지"
  | "안전도시"
  | "카페천국";

export type CityTag =
  | "힐링"
  | "바다"
  | "카페"
  | "저렴"
  | "조용"
  | "힙한"
  | "자연"
  | "한달살기"
  | "역사"
  | "도심";

export type Region =
  | "전체"
  | "수도권"
  | "강원"
  | "충청"
  | "경상"
  | "전라"
  | "제주";

export interface City {
  id: string;
  rank: number;
  name: string;
  nameEn: string;
  region: string;
  regionDetail: Region;
  score: number;
  reviewCount: number;
  monthlyCostMin: number;
  monthlyCostMax: number;
  internetSpeed: number;
  cafeCount: number;
  tags: CityTag[];
  badges: CityBadge[];
  imageUrl: string;
  activeNomads: number;
  topReview?: string;
  topReviewAuthor?: string;
}

export interface Review {
  id: string;
  author: string;
  cityName: string;
  cityId: string;
  score: number;
  content: string;
  goodTags: string[];
  badTags: string[];
  createdAt: string;
  stayDuration: string;
}

export type SortOption = "score" | "cost" | "latest" | "internet";

export type FilterTag = "전체" | CityTag;
