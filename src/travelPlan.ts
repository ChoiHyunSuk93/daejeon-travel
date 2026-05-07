export type Activity = {
  time: string;
  title: string;
  place: string;
  note?: string;
  type: "move" | "food" | "see" | "stay" | "cafe" | "shop";
  duration?: string;
  address?: string;
  cost?: string;
  tip?: string;
  rating?: number;
  tags?: string[];
  phone?: string;
  mapQuery?: string;
  photo?: string;
  optional?: boolean;
  bookingUrl?: string;
  search?: string;
};

export type Day = {
  n: number;
  date: string;
  weekday: string;
  city: string;
  theme: string;
  weather: string;
  temp: string;
  acts: Activity[];
};

export const TRIP = {
  title: "DAEJEON",
  subtitle: "원도심의 골목과 도룡의 빛, 1박 2일의 짧은 표류",
  dates: "2026.05.30 — 2026.05.31",
  travelers: "02 PAX",
};

const PHOTOS = {
  ktx: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Daejeon_Station.jpg/1920px-Daejeon_Station.jpg",
  tofu: "https://media.tel-co.net/isr/uploads/img_bcfdd0f223.jpg?w=1200",
  bakery: "https://media.triple.guide/triple-cms/c_limit,f_auto,h_2048,w_2048/532542be-79ae-4add-aab0-080eff8008e8.jpeg",
  underground:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Underground_arcade_near_Daejeon_train_station.jpg/1920px-Underground_arcade_near_Daejeon_train_station.jpg",
  prelude: "https://i0.wp.com/seommerdays.com/wp-content/uploads/2025/05/IMG_6403-1024x768.jpeg?ssl=1",
  likeable:
    "https://mblogthumb-phinf.pstatic.net/MjAyNTExMDNfNSAg/MDAxNzYyMTA5MTEwMDU5.iXGKlWuSYWVtxCkaf78RzidaONexMAEa4_585Lu5VuAg.HOKjdwtZaeeC8L2oYwGM8XTEDI5hoD33CkS-WbGeD_Ig.JPEG/IMG%A3%DF4815.jpg?type=w800",
  church: "https://d12zq4w4guyljn.cloudfront.net/20260428020856667_photo_3el7hGvSZLeT.webp",
  euneungjeongi:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Cultural_Street_at_Daejeon.jpg/1920px-Cultural_Street_at_Daejeon.jpg",
  onoma: "https://shinsegae-prd-data.s3.ap-northeast-2.amazonaws.com/wp-content/uploads/2025/08/hotel-onoma-daejeon-new-world_8.png",
  bread: "https://media.tel-co.net/isr/uploads/EB_93_9_C_282_29_bfee23a39e.jpg?w=1200",
  garden: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Hanbat_Treegarden_West_Lake.JPG",
  shinsegae: "https://tong.visitkorea.or.kr/cms/resource/01/2931901_image2_1.jpg",
  jokbal: "https://d12zq4w4guyljn.cloudfront.net/20250913011359_photo1_89e551b168a2.webp",
  nightView: "https://www.haeahn.com/upload/prjctmain/20211112095641695111.jpg",
  gotgan: "https://polle-image.tabling.co.kr/posts/szukp6W-hjEc3DzP6S2-fw.jpg",
};

export const DAYS: Day[] = [
  {
    n: 1,
    date: "05.30",
    weekday: "SAT",
    city: "Daejeon · 원도심",
    theme: "원도심, 골목과 빵 그리고 커피",
    weather: "맑음",
    temp: "24°",
    acts: [
      {
        time: "11:30",
        title: "KTX 대전역 도착",
        place: "대전역 동광장",
        type: "move",
        search: "대전역",
        duration: "1h 0m",
        cost: "₩ 23,700 / 편도",
        address: "대전 동구 중앙로 215",
        tags: ["KTX-산천", "지하철 1호선 환승"],
        tip: "동광장 출구가 원도심·성심당 방향. 캐리어 보관은 1층 무인 락커",
        photo: PHOTOS.ktx,
      },
      {
        time: "12:10",
        title: "광천식당",
        place: "두부두루치기 + 면사리",
        type: "food",
        search: "광천식당 대전 중구",
        duration: "50m",
        cost: "₩ 9,000 / 인 + 면사리 ₩ 2,000",
        rating: 4.4,
        address: "대전 중구 중교로73번길 6",
        phone: "042-226-4751",
        tags: ["대전 3대맛집", "현지인 추천", "30년 노포"],
        tip: "두부두루치기 2인분부터 주문. 매콤달큰한 양념에 면사리는 필수",
        photo: PHOTOS.tofu,
      },
      {
        time: "13:10",
        title: "성심당 본점",
        place: "튀김소보로 · 부추빵",
        type: "shop",
        search: "성심당 본점",
        duration: "50m",
        cost: "₩ 20,000 ~ ₩ 40,000",
        rating: 4.7,
        address: "대전 중구 대종로480번길 15",
        phone: "042-256-4114",
        tags: ["튀김소보로", "부추빵", "포장줄"],
        tip: "주말 본점은 1층 빵 줄과 케이크 줄이 분리. 부추빵은 오후 2-3시 새로 나옴",
        photo: PHOTOS.bakery,
      },
      {
        time: "14:10",
        title: "중앙로 지하상가",
        place: "구도심 지하 아케이드",
        type: "see",
        search: "대전 중앙로 지하상가",
        duration: "30m",
        cost: "무료",
        address: "대전 중구 중앙로 지하",
        tags: ["빈티지 쇼핑", "구제", "보세"],
        tip: "성심당 → 으능정이 거리 방향으로 관통. 더위·비 피하기 좋음",
        photo: PHOTOS.underground,
      },
      {
        time: "14:50",
        title: "프렐류드",
        place: "The Prelude Shop",
        type: "shop",
        search: "프렐류드 대전 중앙로129번길 30",
        duration: "50m",
        cost: "자유",
        rating: 4.6,
        address: "대전 중구 중앙로129번길 30",
        tags: ["문구", "소품샵", "대전 굿즈"],
        tip: "세계 각국 문구와 자체 제작 굿즈를 함께 보는 편집샵. 대전 굿즈와 스티커를 체크",
        photo: PHOTOS.prelude,
      },
      {
        time: "15:50",
        title: "라이커블",
        place: "대흥동 라이프스타일 소품샵",
        type: "shop",
        search: "라이커블 대전 중앙로112번길 19",
        duration: "40m",
        cost: "자유",
        rating: 4.5,
        address: "대전 중구 중앙로112번길 19 1층",
        tags: ["리빙", "식물", "소품"],
        tip: "매장 앞 주차는 어렵고 중구청 주차장을 활용하는 편이 안정적",
        photo: PHOTOS.likeable,
      },
      {
        time: "16:40",
        title: "처치앤댄스홀",
        place: "LP와 커피가 있는 대흥동 카페",
        type: "cafe",
        search: "처치앤댄스홀 대전",
        duration: "1h 20m",
        cost: "₩ 7,500 / 잔",
        rating: 4.7,
        address: "대전 중구 대흥로139번길 38",
        phone: "0507-1326-9472",
        tags: ["LP", "스페셜티", "반려동물 동반"],
        tip: "낮에는 커피, 저녁에는 음악과 술까지 이어지는 공간. 월요일 휴무 여부 확인",
        photo: PHOTOS.church,
      },
      {
        time: "18:30",
        title: "둔산·도룡권 숙소 체크인",
        place: "호텔 오노마 대전",
        type: "stay",
        search: "호텔 오노마 대전",
        cost: "₩ 130,000 / 1박",
        rating: 4.4,
        address: "대전 유성구 엑스포로 1",
        tags: ["도룡권", "대전신세계 연결", "짐 정리"],
        tip: "체크인 후 짐만 풀고 저녁 자유 일정으로 이동",
        photo: PHOTOS.onoma,
      },
      {
        time: "18:30",
        title: "저녁 자유 일정",
        place: "으능정이 거리 / 소제동",
        type: "food",
        search: "으능정이 문화의거리",
        duration: "2h",
        cost: "₩ 25,000 / 인",
        tags: ["펍", "포차", "야장"],
        tip: "성심당 위 으능정이 LED 거리 — 라이트 쇼는 매시 정각",
        photo: PHOTOS.euneungjeongi,
      },
    ],
  },
  {
    n: 2,
    date: "05.31",
    weekday: "SUN",
    city: "Daejeon · 전민 · 엑스포권",
    theme: "전민동 족발, 신세계, 그리고 야경",
    weather: "맑음",
    temp: "26°",
    acts: [
      {
        time: "10:30",
        title: "체크아웃",
        place: "둔산·도룡권 숙소",
        type: "stay",
        search: "호텔 오노마 대전",
        duration: "30m",
        tags: ["짐 보관", "택시 호출"],
        tip: "캐리어는 신세계 백화점 락커 또는 숙소 보관 가능 여부를 먼저 확인",
        photo: PHOTOS.onoma,
      },
      {
        time: "11:00",
        title: "슬로우브레드",
        place: "유성권 베이커리 카페",
        type: "cafe",
        search: "슬로우브레드 대전",
        duration: "1h",
        cost: "₩ 12,000 / 인",
        rating: 4.5,
        address: "대전 유성구 유성대로 1734-1",
        tags: ["사워도우", "브런치", "오픈 키친"],
        tip: "주말은 11시 오픈 직후가 한가. 통밀 깜파뉴와 에그 베네딕트 추천",
        photo: PHOTOS.bread,
      },
      {
        time: "12:20",
        title: "한밭수목원",
        place: "도심 속 수목원",
        type: "see",
        search: "한밭수목원",
        duration: "1h 20m",
        cost: "무료",
        rating: 4.6,
        address: "대전 서구 둔산대로 169",
        tags: ["산책", "도심수목원", "그늘 많음"],
        tip: "동원·서원으로 나뉨. 시간이 빠듯하면 서원만. 습지원 데크길이 인상적",
        photo: PHOTOS.garden,
      },
      {
        time: "14:00",
        title: "광세족발 전민본점",
        place: "전민동 노포 족발",
        type: "food",
        search: "광세족발 전민본점",
        duration: "1h 20m",
        cost: "₩ 38,000 (소) / 2인",
        rating: 4.6,
        address: "대전 유성구 전민로22번길 51",
        phone: "0507-1338-6142",
        tags: ["족발", "쟁반국수", "현지인 추천"],
        tip: "족발 소자와 쟁반국수 소자 조합 추천. 저녁 피크 전이라도 영업시간 변동 확인",
        photo: PHOTOS.jokbal,
      },
      {
        time: "15:40",
        title: "대전신세계 Art & Science",
        place: "쇼핑 / 휴식",
        type: "shop",
        search: "대전신세계 Art & Science",
        duration: "3h 20m",
        cost: "자유",
        rating: 4.7,
        address: "대전 유성구 엑스포로 1",
        phone: "1588-1234",
        tags: ["넥스페리움", "아쿠아리움", "옥상정원"],
        tip: "B1 푸드마켓, 6F 갤러리, 타워 전망 동선까지 시간 여유를 넉넉히 잡기",
        photo: PHOTOS.shinsegae,
      },
      {
        time: "19:00",
        title: "오노마 스타벅스 야경",
        place: "신세계 8F 옥상 스벅",
        type: "cafe",
        search: "스타벅스 대전신세계 Art & Science R점",
        duration: "1h 30m",
        cost: "₩ 7,000 / 잔",
        rating: 4.6,
        address: "대전 유성구 엑스포로 1, 대전신세계 Art & Science",
        tags: ["루프탑", "야경", "별의정원"],
        tip: "해질녘 19시 전후 도착이 베스트. 옥상 야외석은 선착순",
        photo: PHOTOS.nightView,
      },
      {
        time: "21:00",
        title: "대전역 이동 · KTX 귀가",
        place: "신세계 → 대전역",
        type: "move",
        search: "대전역",
        duration: "1h 0m",
        cost: "₩ 23,700",
        tags: ["택시 20분", "KTX 막차 23:30"],
        tip: "예매는 코레일톡. 캐리어 회수 후 대전역 동광장 KTX 라운지에서 마무리",
        photo: PHOTOS.ktx,
      },
      {
        time: "11:30",
        title: "[ALT] 곳간집",
        place: "예약 성공 시 슬로우브레드 대체",
        type: "food",
        search: "곳간집 대전 갈마동",
        duration: "1h 30m",
        cost: "₩ 35,000 / 인",
        rating: 4.8,
        address: "대전 서구 신갈마로209번길 43 101호",
        tags: ["디저트", "예약필수", "테이블링"],
        tip: "예약 성공 → 슬로우브레드 삭제 / 또는 신세계 체류시간 축소 후 11:30~13:00 삽입",
        optional: true,
        bookingUrl: "https://m.place.naver.com/restaurant/1534995006/booking",
        photo: PHOTOS.gotgan,
      },
    ],
  },
];
