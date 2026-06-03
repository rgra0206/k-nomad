export type BudgetRange = "100만원 이하" | "100~200만원" | "200만원 이상";

export type Environment = "자연친화" | "도심선호" | "카페작업" | "코워킹 필수";

export type BestSeason = "봄" | "여름" | "가을" | "겨울";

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
  | "수도권"
  | "경상도"
  | "전라도"
  | "강원도"
  | "제주도"
  | "충청도";

export interface City {
  id: string;
  rank: number;
  name: string;
  nameEn: string;
  region: string;
  regionDetail: Region;
  likes: number;
  dislikes: number;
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
  budgetRange?: BudgetRange;
  environment?: Environment[];
  bestSeasons?: BestSeason[];
}

export interface Review {
  id: string;
  author: string;
  cityName: string;
  cityId: string;
  likes: number;
  dislikes: number;
  content: string;
  goodTags: string[];
  badTags: string[];
  createdAt: string;
  stayDuration: string;
}

export type SortOption = "cost" | "latest" | "internet";

export type FilterTag = "전체" | CityTag;
