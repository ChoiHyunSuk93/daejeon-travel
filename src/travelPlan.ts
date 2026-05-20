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
  subtitle: "밤에 닿은 도시를 낮의 빛으로 다시 읽는 사흘.",
  dates: "2026.05.29 — 2026.05.31",
  duration: "2박 3일",
  travelers: "02 PAX",
};

const PHOTOS = {
  seodaejeon: "https://upload.wikimedia.org/wikipedia/commons/3/31/Korail_Seodaejeon_Station_building.jpg",
  lotteCity:
    "https://upload.wikimedia.org/wikipedia/commons/3/34/%EB%A1%AF%EB%8D%B0_%EC%8B%9C%ED%8B%B0_%ED%98%B8%ED%85%94_%EB%8C%80%EC%A0%84_%ED%8F%89%EC%86%A1_%EC%B2%AD%EC%86%8C%EB%85%84_%EB%AC%B8%ED%99%94_%EC%84%BC%ED%84%B0.jpg",
  tofu: "https://media.tel-co.net/isr/uploads/img_bcfdd0f223.jpg?w=1200",
  coldButter:
    "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEyMDVfMjYg%2FMDAxNzMzMzI2NjAxOTg5.b3eXoEMEQ_Njpn7Cr9fDcQl7wGBbTnvfkiFPxhzLXH0g.ZcupSYDcCcpezEgUn20bUHGaWSqFASi3KX9R1JQWeEsg.JPEG%2FIMG_4332.JPG",
  brooklynVintage: "https://cdn.themac.co.kr/news/photo/202201/586_2595_2637.jpg",
  vintageGray:
    "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MDRfMjI3%2FMDAxNzU0Mjk5MDU4Nzc4.oQ2EnHxWSSHaYBI4QcWMdzCGkR3MeMu0ZR7mgZB4-LYg.LQruPvowZi09gmMVlcX076o6MqnhXXcOvH1BSZsZlxwg.JPEG%2FIMG%25A3%25DF7163.jpg",
  comaVintage:
    "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDA3MTdfMTkw%2FMDAxNTk0OTkyMzM3NzUx.gSWOvMiuPSoqrvYt1QCatxD0OIRZpgsfiVrXYKCFqHwg.7e9loqWypGu1J1xA8EQCGvc978I994RCtw5Pq33Jgk8g.JPEG.thdwldbs32%2FKakaoTalk_20200705_223811123_18.jpg",
  kodakApparel:
    "https://ldb-phinf.pstatic.net/20220701_84/1656679277168YUhYS_JPEG/B446D64E-7613-4069-B071-4D55E4615E63.jpeg",
  sungsimdang:
    "https://media.triple.guide/triple-cms/c_limit,f_auto,h_2048,w_2048/532542be-79ae-4add-aab0-080eff8008e8.jpeg",
  underground:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Underground_arcade_near_Daejeon_train_station.jpg/1920px-Underground_arcade_near_Daejeon_train_station.jpg",
  artMuseum:
    "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAyMTZfMTA3%2FMDAxNzM5NjkyODMyMDYz.RD7nkLVtLtwvTGnKpoBKbMo43R6X22Bx7v-qofShUD0g.-5mhgC6c3PmGQAw_IUrFcbRezyz7arg6WuVdE7ha9bog.JPEG%2FIMG_3136.jpg",
  juliet:
    "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDA2MTVfMjQy%2FMDAxNzE4NDE5NDY0MzQy.ZguyaZDAapQNHtso97jrUDx-PFov9UAScQEke3JEO7wg.v0w6pIAJu-PEU5K6igYPauDEXUT77fDTxmK1r5vaEH8g.JPEG%2F20240610%25A3%25DF174759.jpg",
  prelude: "https://i0.wp.com/seommerdays.com/wp-content/uploads/2025/05/IMG_6403-1024x768.jpeg?ssl=1",
  likeable:
    "https://mblogthumb-phinf.pstatic.net/MjAyNTExMDNfNSAg/MDAxNzYyMTA5MTEwMDU5.iXGKlWuSYWVtxCkaf78RzidaONexMAEa4_585Lu5VuAg.HOKjdwtZaeeC8L2oYwGM8XTEDI5hoD33CkS-WbGeD_Ig.JPEG/IMG%A3%DF4815.jpg?type=w800",
  church: "https://d12zq4w4guyljn.cloudfront.net/20260428020856667_photo_3el7hGvSZLeT.webp",
  scienceMuseum:
    "https://upload.wikimedia.org/wikipedia/commons/b/bf/%EA%B5%AD%EB%A6%BD%EC%A4%91%EC%95%99%EA%B3%BC%ED%95%99%EA%B4%80.png",
  hanbit:
    "https://upload.wikimedia.org/wikipedia/commons/8/83/%ED%95%9C%EB%B9%9B%ED%83%91_%EC%84%9C%EC%AA%BD_%EC%A0%84%EA%B2%BD.png",
  shinsegae: "https://tong.visitkorea.or.kr/cms/resource/01/2931901_image2_1.jpg",
  gotgan: "https://polle-image.tabling.co.kr/posts/szukp6W-hjEc3DzP6S2-fw.jpg",
};

export const DAYS: Day[] = [
  {
    n: 1,
    date: "05.29",
    weekday: "FRI",
    city: "Daejeon · 서대전 · 도룡",
    theme: "야간 도착과 롯데시티호텔 체크인",
    weather: "맑음",
    temp: "22°",
    acts: [
      {
        time: "21:30",
        title: "서대전역",
        place: "21:30 도착",
        type: "move",
        search: "서대전역",
        address: "대전 중구 오류로 23",
        tags: ["야간 도착", "입실일"],
        tip: "5/29는 야간 입실일로 처리하고 별도 관광 일정 없이 숙소 이동만 진행",
        photo: PHOTOS.seodaejeon,
      },
      {
        time: "22:20~",
        title: "롯데시티호텔 대전",
        place: "체크인 / 숙소 휴식",
        type: "stay",
        search: "롯데시티호텔 대전",
        cost: "2박 연박",
        address: "대전 유성구 엑스포로123번길 33",
        tags: ["2박 연박", "휴식", "짐 정리"],
        tip: "기타 일정 없이 휴식. 다음날 중앙로 이동을 기준으로 짐과 동선을 정리",
        photo: PHOTOS.lotteCity,
      },
    ],
  },
  {
    n: 2,
    date: "05.30",
    weekday: "SAT",
    city: "Daejeon · 중앙로 · 원도심",
    theme: "중앙로 골목, 구제·옷 쇼핑, 줄리엣의 편지",
    weather: "맑음",
    temp: "24°",
    acts: [
      {
        time: "12:00~12:35",
        title: "콜드 버터 베이크 샵 본점",
        place: "휘낭시에 / 필수",
        type: "cafe",
        search: "콜드 버터 베이크 샵 본점",
        duration: "35m",
        cost: "자유",
        tags: ["필수", "휘낭시에", "베이크샵"],
        tip: "5/30 필수 일정. 근처의 브루클린 빈티지를 바로 이어 보고 점심으로 넘어간다",
        photo: PHOTOS.coldButter,
      },
      {
        time: "12:35~13:00",
        title: "브루클린 빈티지",
        place: "콜드버터 근처 구제 쇼핑",
        type: "shop",
        search: "브루클린 빈티지 대전",
        mapQuery: "대전 중구 중앙로112번길 24 브루클린 빈티지",
        duration: "25m",
        cost: "자유",
        address: "대전 중구 중앙로112번길 24 2층",
        tags: ["구제 쇼핑", "브루클린 빈티지", "콜드버터 근처"],
        tip: "콜드버터 베이크 샵과 가까운 가게라 베이크샵 직후 짧게 들른다",
        photo: PHOTOS.brooklynVintage,
      },
      {
        time: "13:10~14:00",
        title: "광천식당",
        place: "좌석 가능 시 점심 / 두부두루치기 + 면사리",
        type: "food",
        search: "광천식당 대전 중구",
        duration: "50m",
        cost: "₩ 9,000 / 인 + 면사리 ₩ 2,000",
        rating: 4.4,
        address: "대전 중구 중교로73번길 6",
        phone: "042-226-4751",
        tags: ["점심 1순위", "두부두루치기", "면사리"],
        tip: "브루클린 빈티지를 먼저 본 뒤 점심. 웨이팅이 길면 점심 자유로 전환해 뒤 일정을 지킨다",
        photo: PHOTOS.tofu,
      },
      {
        time: "14:10~14:30",
        title: "빈티지그레이",
        place: "중앙로 구제 쇼핑 2",
        type: "shop",
        search: "빈티지그레이 대전",
        mapQuery: "대전 빈티지그레이",
        duration: "20m",
        cost: "자유",
        tags: ["구제 쇼핑", "빈티지그레이", "중앙로"],
        tip: "광천식당 이후 중앙로 쪽으로 이어 보는 두 번째 구제 쇼핑 가게. 15:10 그날의미술관 도착 기준으로 짧게 본다",
        photo: PHOTOS.vintageGray,
      },
      {
        time: "14:30~14:50",
        title: "코닥 어패럴 대전은행점",
        place: "중앙로 옷 쇼핑",
        type: "shop",
        search: "코닥 어패럴 대전은행점",
        mapQuery: "코닥 어패럴 대전은행점",
        duration: "20m",
        cost: "자유",
        tags: ["옷 쇼핑", "코닥 어패럴", "중앙로"],
        tip: "새로 추가한 옷 쇼핑 경유지. 코마빈티지와 그날의미술관 사이 시간이 밀리지 않도록 짧게 본다",
        photo: PHOTOS.kodakApparel,
      },
      {
        time: "14:50~15:05",
        title: "코마빈티지",
        place: "중앙로 구제 쇼핑 3",
        type: "shop",
        search: "코마빈티지 대전",
        mapQuery: "대전 코마빈티지",
        duration: "15m",
        cost: "자유",
        tags: ["구제 쇼핑", "코마빈티지", "중앙로"],
        tip: "마지막 구제 쇼핑 가게. 15:10 그날의미술관 대전점 도착을 기준으로 매우 짧게 본다",
        photo: PHOTOS.comaVintage,
      },
      {
        time: "15:10~15:40",
        title: "그날의미술관 대전점",
        place: "15:10 도착 준비 / 15:20 예약 확정",
        type: "see",
        search: "그날의미술관 대전점",
        duration: "준비 10m + 예약 20m",
        cost: "자유",
        tags: ["셀프사진", "촬영 15분", "예약 확정"],
        note: "15:20부터 20분 일정, 실제 촬영 시간은 15분",
        tip: "15:10까지 도착해 준비한다. 예약 슬롯은 15:20~15:40이고 줄리엣의 편지 17:00 도착을 기준으로 마무리한다",
        photo: PHOTOS.artMuseum,
      },
      {
        time: "17:00~18:20",
        title: "줄리엣의 편지",
        place: "문구 / 다꾸 / 기록 소품 구경",
        type: "shop",
        search: "줄리엣의 편지 대전",
        duration: "1h 20m",
        cost: "자유",
        tags: ["문구", "다꾸", "기록 소품"],
        tip: "5/30 원도심 일정의 고정 도착점. 앞 일정이 밀리면 후보 장소를 줄인다",
        photo: PHOTOS.juliet,
      },
      {
        time: "여유 후보",
        title: "성심당 본점",
        place: "콜드 버터, 광천식당, 쇼핑, 셀프사진 일정이 밀리지 않을 때만",
        type: "shop",
        search: "성심당 본점",
        cost: "자유",
        rating: 4.7,
        address: "대전 중구 대종로480번길 15",
        phone: "042-256-4114",
        tags: ["여유 후보", "본점", "빵"],
        tip: "필수 일정이 밀리지 않고 17:00 줄리엣의 편지 도착을 지킬 수 있을 때만 추가",
        optional: true,
        photo: PHOTOS.sungsimdang,
      },
      {
        time: "여유 후보",
        title: "중앙로 지하상가",
        place: "짧게 구경하는 여유 후보",
        type: "see",
        search: "대전 중앙로 지하상가",
        cost: "무료",
        address: "대전 중구 중앙로 지하",
        tags: ["여유 후보", "중앙로", "짧게"],
        tip: "중앙로 동선 안에서 이동 중 통과하거나 짧게만 들른다",
        optional: true,
        photo: PHOTOS.underground,
      },
      {
        time: "여유 후보",
        title: "프렐류드",
        place: "구제 쇼핑 시간이 남을 때만",
        type: "shop",
        search: "프렐류드 대전 중앙로129번길 30",
        cost: "자유",
        rating: 4.6,
        address: "대전 중구 중앙로129번길 30",
        tags: ["여유 후보", "문구", "소품샵"],
        tip: "구제 쇼핑 시간이 남을 때만 추가한다. 줄리엣의 편지 17:00 도착이 우선",
        optional: true,
        photo: PHOTOS.prelude,
      },
      {
        time: "여유 후보",
        title: "라이커블",
        place: "구제 쇼핑 시간이 남을 때만",
        type: "shop",
        search: "라이커블 대전 중앙로112번길 19",
        cost: "자유",
        rating: 4.5,
        address: "대전 중구 중앙로112번길 19 1층",
        tags: ["여유 후보", "리빙", "소품"],
        tip: "구제 쇼핑 시간이 남을 때만 추가한다. 16:10 이전에 중앙로 일정을 마칠 수 있어야 한다",
        optional: true,
        photo: PHOTOS.likeable,
      },
      {
        time: "여유 후보",
        title: "처치앤댄스홀",
        place: "카페 휴식이 필요할 때만",
        type: "cafe",
        search: "처치앤댄스홀 대전",
        cost: "₩ 7,500 / 잔",
        rating: 4.7,
        address: "대전 중구 대흥로139번길 38",
        phone: "0507-1326-9472",
        tags: ["여유 후보", "카페", "휴식"],
        tip: "카페 휴식이 필요하고 16:10 이전에 중앙로 일정을 마칠 수 있을 때만 들른다",
        optional: true,
        photo: PHOTOS.church,
      },
    ],
  },
  {
    n: 3,
    date: "05.31",
    weekday: "SUN",
    city: "Daejeon · 엑스포권 · 서대전",
    theme: "과학관, 한빛탑, 신세계",
    weather: "맑음",
    temp: "26°",
    acts: [
      {
        time: "10:30",
        title: "롯데시티호텔 대전",
        place: "체크아웃 / 호텔 짐 보관",
        type: "stay",
        search: "롯데시티호텔 대전",
        duration: "20m",
        tags: ["체크아웃", "짐 보관"],
        tip: "체크아웃 후 호텔에 짐을 맡기고 숙소 근처 엑스포권 일정을 시작",
        photo: PHOTOS.lotteCity,
      },
      {
        time: "10:50~12:30",
        title: "국립중앙과학관",
        place: "짧게 보는 과학관 일정",
        type: "see",
        search: "국립중앙과학관 대전",
        duration: "1h 40m",
        cost: "자유",
        address: "대전 유성구 대덕대로 481",
        tags: ["과학관", "숙소 근처", "짧게"],
        tip: "엑스포권과 신세계까지 이어지는 짧은 관람 일정. 점심은 신세계, DCC, 호텔 근처 중 선택한다. 곳간집을 넣으면 삭제",
        photo: PHOTOS.scienceMuseum,
      },
      {
        time: "13:40~14:50",
        title: "엑스포과학공원 / 한빛탑",
        place: "한빛탑 주변 구경",
        type: "see",
        search: "엑스포과학공원 한빛탑",
        duration: "1h 10m",
        cost: "무료",
        tags: ["엑스포권", "한빛탑", "짧게"],
        tip: "국립중앙과학관과 신세계 사이에 짧게 보는 일정",
        photo: PHOTOS.hanbit,
      },
      {
        time: "15:00~17:00",
        title: "대전신세계 Art & Science",
        place: "쇼핑 / 카페 / 짧은 휴식",
        type: "shop",
        search: "대전신세계 Art & Science",
        duration: "2h",
        cost: "자유",
        rating: 4.7,
        address: "대전 유성구 엑스포로 1",
        phone: "1588-1234",
        tags: ["신세계", "카페", "휴식"],
        tip: "17:00에는 신세계 체류를 끊고 호텔 짐 회수로 넘어간다",
        photo: PHOTOS.shinsegae,
      },
      {
        time: "18:30",
        title: "서대전역",
        place: "귀가 조건 완료",
        type: "move",
        search: "서대전역",
        tags: ["도착", "귀가"],
        tip: "18:30까지 서대전역 도착 기준으로 5/31 일정을 마무리",
        photo: PHOTOS.seodaejeon,
      },
      {
        time: "별첨",
        title: "곳간집",
        place: "예약 성공 시 5/31 오전~점심 삽입",
        type: "food",
        search: "곳간집 대전 갈마동",
        duration: "11:00~13:00",
        cost: "₩ 35,000 / 인",
        rating: 4.8,
        address: "대전 서구 신갈마로209번길 43 101호",
        tags: ["별첨", "예약 성공 시", "수정안"],
        note: "10:30 체크아웃 → 11:00~13:00 곳간집 → 13:30 엑스포과학공원 → 14:50 대전신세계 → 18:30 서대전역",
        tip: "곳간집을 넣으면 국립중앙과학관은 삭제하고 신세계 체류는 2시간 안쪽으로 축소. 예약 시간이 애매하거나 이동이 밀리면 기존 5/31 일정 유지",
        optional: true,
        bookingUrl: "https://m.place.naver.com/restaurant/1534995006/booking",
        photo: PHOTOS.gotgan,
      },
    ],
  },
];
