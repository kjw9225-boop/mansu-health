import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Calendar, Clock, User, Phone, ChevronLeft, ChevronRight,
  Search, Heart, Home, Dumbbell, Info, Settings, Menu,
  Bell, X, Check, AlertCircle, MapPin,
  Instagram, MessageCircle, Award, TrendingUp, Users,
  Lock, LogOut, Plus, Trash2, Edit3, Target, Zap,
  PlayCircle, ChevronDown, Activity, BarChart3, Star,
  Megaphone, Eye, EyeOff, ArrowRight, ArrowLeft,
  CalendarPlus, UserCheck, AlertTriangle, Sparkles,
  Building2, ExternalLink, Copy, RefreshCw, Loader2,
  CreditCard, Crown, Youtube, Film, Save, Video,
  Flame, Trophy, Gem
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

/* =========================================================
   ░░░ 1. DEFAULT DATA  ░░░
   ========================================================= */

const DEFAULT_SETTINGS = {
  adminPw: 'KJW2008',
  centerName: '만수무강 헬스클럽',
  centerNameEn: 'MANSU HEALTH',
  trainerName: '김주욱',
  phone: '0507-1372-5032',
  address: '경북 안동시 용상동 574-2 5층',
  hours: '평일 05:00 ~ 24:00 / 토 05:00 ~ 19:00 / 일 09:00 ~ 19:00 (연중무휴)',
  kakaoLink: 'https://open.kakao.com/o/soXkPvbh',
  instagramLink: 'https://www.instagram.com/mansu._.health/',
  naverPlaceLink: 'https://naver.me/xq3qq74x',
  blogLink: '',
  monthlyLimit: 1,
  cancelHoursBefore: 6,
  noShowLimit: 3,
  isOfficialCenter: true
};

const CATEGORIES = [
  { id: 'chest', name: '가슴', en: 'Chest', emoji: '💪' },
  { id: 'back', name: '등', en: 'Back', emoji: '🔱' },
  { id: 'shoulder', name: '어깨', en: 'Shoulder', emoji: '🏋️' },
  { id: 'legs', name: '하체', en: 'Legs', emoji: '🦵' },
  { id: 'glutes', name: '둔근', en: 'Glutes', emoji: '🍑' },
  { id: 'full', name: '전신', en: 'Full Body', emoji: '⚡' }
];

const DEFAULT_MACHINES = [
  {
    id: 'm01', name: '래버리지 체스트 프레스', line: 'Leverage®', category: 'chest',
    primary: ['대흉근'], secondary: ['삼두근', '전면 삼각근'], difficulty: 1,
    description: '플레이트 로드 방식의 가슴 프레스 머신. 자연스러운 동작 궤적으로 가슴 근육에 안정적인 자극.',
    steps: [
      '시트 높이 조절 — 그립이 가슴 중앙에 오도록',
      '발을 바닥에 단단히 고정',
      '그립을 잡고 견갑골을 모아 어깨를 뒤로',
      '숨을 내쉬며 정면으로 천천히 밀어냄',
      '팔이 완전히 펴지기 직전까지 푸시',
      '숨을 들이쉬며 천천히 시작 자세로 복귀'
    ],
    sets: '3~4세트', reps: '10~12회',
    cautions: ['어깨 통증 시 즉시 중단', '허리는 시트에 밀착 유지', '동작 중 호흡 멈추지 않기']
  },
  {
    id: 'm02', name: '래버리지 로우로우', line: 'Leverage®', category: 'back',
    primary: ['광배근 하부', '능형근'], secondary: ['이두근', '후면 삼각근'], difficulty: 2,
    description: '아래에서 위로 당기는 동작으로 광배근 하부와 등 두께를 집중 발달.',
    steps: [
      '시트와 가슴 패드 위치 조절',
      '발판에 발을 단단히 고정',
      '그립을 잡고 등을 곧게 편 자세',
      '팔꿈치를 뒤로 당기며 견갑골 모으기',
      '복부 옆까지 끌어당긴 후 1초 유지',
      '천천히 시작 위치로 복귀'
    ],
    sets: '3~4세트', reps: '10~12회',
    cautions: ['반동 사용 금지', '허리 굽히지 않기', '팔이 아닌 등으로 당기는 감각']
  },
  {
    id: 'm03', name: '래버리지 하이로우', line: 'Leverage®', category: 'back',
    primary: ['광배근 상부', '승모근 중부'], secondary: ['후면 삼각근'], difficulty: 2,
    description: '위에서 아래로 당기는 각도로 광배근 상부와 등 너비 발달에 효과적.',
    steps: [
      '무릎 패드를 허벅지에 맞춰 조절',
      '그립을 어깨너비보다 약간 넓게',
      '가슴을 앞으로 내밀고 등을 곧게',
      '팔꿈치를 옆구리 쪽으로 당김',
      '가슴 상부까지 끌어내려 견갑골 모음',
      '컨트롤하며 천천히 복귀'
    ],
    sets: '3~4세트', reps: '10~12회',
    cautions: ['목을 앞으로 빼지 않기', '어깨 으쓱 금지', '체중 반동 금지']
  },
  {
    id: 'm04', name: '플레이트 로드 글루트 드라이브', line: 'Plate Loaded®', category: 'glutes',
    primary: ['대둔근'], secondary: ['햄스트링'], difficulty: 1,
    description: '둔근에 직접적인 부하를 가하는 글루트 드라이브 머신. 엉덩이 펌프업에 최적.',
    steps: [
      '패드 높이를 골반 위에 맞춤',
      '발을 어깨너비로 단단히 고정',
      '플레이트를 안전하게 장착',
      '코어를 단단히 잡고 엉덩이를 위로 밀어 올림',
      '최고점에서 둔근을 강하게 수축 (1초 유지)',
      '천천히 시작 자세로 복귀'
    ],
    sets: '3~4세트', reps: '12~15회',
    cautions: ['허리가 아닌 엉덩이 힘으로', '무릎이 안쪽으로 모이지 않게', '고관절 가동범위 확인']
  },
  {
    id: 'm05', name: '플레이트 로드 핵스쿼트', line: 'Plate Loaded®', category: 'legs',
    primary: ['대퇴사두근', '대둔근'], secondary: ['햄스트링', '종아리'], difficulty: 2,
    description: '안전한 가이드 레일로 대퇴사두근에 집중적 자극을 주는 머신.',
    steps: [
      '어깨 패드 아래로 들어가 정확히 위치',
      '발을 플랫폼 중앙에 어깨너비로',
      '안전 핀을 해제 후 무릎 약간 굽힘',
      '천천히 무릎이 90도가 될 때까지 내려감',
      '발 뒤꿈치로 강하게 밀어 올림',
      '무릎이 완전히 펴지기 직전 정지'
    ],
    sets: '3~4세트', reps: '8~12회',
    cautions: ['무릎이 발끝을 넘지 않게', '허리 라운딩 금지', '안전 핀 사용 확인']
  },
  {
    id: 'm06', name: '플레이트 로드 스미스 머신', line: 'Plate Loaded®', category: 'full',
    primary: ['다양한 부위'], secondary: ['전신 조합'], difficulty: 2,
    description: '바벨 운동을 안전하게 수행할 수 있는 다기능 머신. 스쿼트·벤치·로우 등 가능.',
    steps: [
      '운동 종목에 맞는 자세 설정',
      '바를 양손으로 단단히 그립',
      '안전 락을 해제',
      '운동 동작에 맞게 컨트롤하며 수행',
      '동작 완료 시 안전 락 체결',
      '천천히 바를 거치대에 안착'
    ],
    sets: '3~5세트', reps: '운동별 상이',
    cautions: ['안전 락 항상 확인', '무리한 중량 금지', '스포터 권장']
  },
  {
    id: 'm07', name: '인스피레이션 어덕션/어덕터', line: 'Inspiration®', category: 'glutes',
    primary: ['내전근군', '중둔근·소둔근'], secondary: [], difficulty: 1,
    description: '내전(허벅지 안쪽)과 외전(엉덩이 측면)을 한 머신에서 전환 가능. 골반 안정성 향상.',
    steps: [
      '의자에 깊숙이 앉아 등을 밀착',
      '운동 모드 선택 (내전 / 외전)',
      '패드 위치를 무릎 바깥/안쪽에 맞춤',
      '천천히 다리를 안쪽 또는 바깥쪽으로 움직임',
      '최고 수축 지점에서 1~2초 유지',
      '컨트롤하며 시작 자세로 복귀'
    ],
    sets: '3세트', reps: '15~20회',
    cautions: ['반동 사용 금지', '천천히 컨트롤된 동작', '무리한 가동범위 주의']
  },
  {
    id: 'm08', name: '인스피레이션 풀오버', line: 'Inspiration®', category: 'back',
    primary: ['광배근'], secondary: ['대원근', '삼두근 장두'], difficulty: 2,
    description: '"상체의 스쿼트". 이두근·전완을 배제하고 광배근을 완전 고립시키는 머신.',
    steps: [
      '시트 높이를 조절해 팔꿈치 패드가 어깨 높이에',
      '안전벨트 착용 후 단단히 고정',
      '팔꿈치를 패드에 걸고 손은 가볍게 그립',
      '광배근의 힘으로 패드를 아래로 당김',
      '복부까지 내린 후 1초 유지',
      '천천히 컨트롤하며 시작 자세 복귀'
    ],
    sets: '3~4세트', reps: '10~12회',
    cautions: ['팔이 아닌 광배근 사용 의식', '어깨가 으쓱하지 않게', '호흡 일정하게']
  },
  {
    id: 'm09', name: '임팩트 델토이드 팩덱', line: 'Impact®', category: 'shoulder',
    primary: ['후면 삼각근'], secondary: ['능형근', '승모근 중부'], difficulty: 1,
    description: '후면 삼각근을 정밀하게 고립시키는 리어 델트 머신. 라운드 숄더 교정에도 효과적.',
    steps: [
      '시트 높이를 조절해 팔이 어깨 높이에',
      '가슴을 패드에 밀착',
      '그립을 잡고 팔꿈치 살짝 구부림',
      '견갑골을 모으며 양팔을 뒤로 벌림',
      '최대 수축점에서 1초 유지',
      '천천히 시작 자세로 복귀'
    ],
    sets: '3~4세트', reps: '12~15회',
    cautions: ['승모근 으쓱 금지', '팔이 아닌 후면 삼각근 사용', '저중량 고반복 권장']
  },
  {
    id: 'm10', name: '임팩트 랫풀 다운', line: 'Impact®', category: 'back',
    primary: ['광배근'], secondary: ['이두근', '후면 삼각근'], difficulty: 1,
    description: '풀업의 머신 버전. 광배근 너비 발달의 기본이자 핵심 종목.',
    steps: [
      '무릎 패드를 단단히 조절',
      '바를 어깨너비보다 넓게 그립',
      '가슴을 살짝 내밀고 시선은 위로',
      '팔꿈치를 옆구리로 당기며 바를 가슴 상부까지',
      '광배근 수축 1초 유지',
      '천천히 팔을 펴며 복귀'
    ],
    sets: '3~4세트', reps: '10~12회',
    cautions: ['목 뒤로 당기지 않기 (어깨 부상 위험)', '반동 사용 금지', '광배근 의식 집중']
  },
  {
    id: 'm11', name: '플레이트로드 티바로우', line: 'Plate Loaded®', category: 'back',
    primary: ['광배근', '능형근'], secondary: ['후면 삼각근', '이두근'], difficulty: 2,
    description: '바벨 로우의 안정성을 높인 머신. 등 두께 발달의 핵심.',
    steps: [
      '발을 발판에 단단히 고정',
      '가슴 패드에 가슴을 밀착',
      '그립을 잡고 등을 곧게',
      '팔꿈치를 천장 방향으로 당김',
      '견갑골을 모으며 1초 유지',
      '천천히 시작 자세로 복귀'
    ],
    sets: '3~4세트', reps: '8~12회',
    cautions: ['허리 라운딩 금지', '반동 최소화', '코어 단단히 유지']
  },
  {
    id: 'm12', name: '휴먼스포츠 숄더/체스트', line: 'HumanSport®', category: 'shoulder',
    primary: ['삼각근', '대흉근'], secondary: ['삼두근', '전거근'], difficulty: 3,
    description: '편측·양측 독립 듀얼 케이블 머신. 다양한 각도의 프레스·플라이 가능.',
    steps: [
      '시트 높이와 각도 조절',
      '운동 목적에 맞는 그립과 자세 선택',
      'Lock N Load® 으로 중량 선택',
      '좌우 독립 또는 동시 동작 수행',
      '최대 수축점에서 1초 유지',
      '천천히 컨트롤하며 복귀'
    ],
    sets: '3~5세트', reps: '10~15회',
    cautions: ['편측 운동 시 균형 유지', '어깨 가동범위 확인', '점진적 중량 증가']
  }
];

const ROUTINES = [
  {
    id: 'r-chest', name: '가슴 데이', emoji: '💪',
    description: '대흉근 전체와 보조 근육군을 집중 자극하는 가슴 특화 루틴',
    machines: ['m01', 'm12']
  },
  {
    id: 'r-back', name: '등 데이', emoji: '🔱',
    description: '광배근 너비·두께·하부까지 등 전체를 발달시키는 완성 루틴',
    machines: ['m10', 'm02', 'm11', 'm08']
  },
  {
    id: 'r-shoulder', name: '어깨 데이', emoji: '🏋️',
    description: '삼각근 전·측·후면을 균형있게 발달시키는 3D 어깨 루틴',
    machines: ['m12', 'm09']
  },
  {
    id: 'r-leg', name: '하체 데이', emoji: '🦵',
    description: '대퇴·둔근·내전근까지 하체 전체를 단련하는 컴플리트 루틴',
    machines: ['m05', 'm04', 'm07']
  }
];

const TIME_SLOTS = [
  '07:00', '08:00', '09:00', '10:00', '11:00',
  '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00'
];

const DAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

const MEMBERSHIPS = [
  {
    id: 'm30', name: '30-Day Pass', kr: '30일 패스', duration: '30일',
    price: 90000, gradient: 'from-blue-500 to-cyan-500',
    icon: 'flame', tagline: '단기 집중 운동',
    features: ['전 시설 자유 이용', '365일 연중무휴 이용', '월 1회 무료 PT']
  },
  {
    id: 'm90', name: 'Medium Pass', kr: '미디엄 패스', duration: '90일',
    price: 210000, gradient: 'from-emerald-500 to-teal-500',
    icon: 'trophy', tagline: '3개월 집중 케어',
    features: ['전 시설 자유 이용', '365일 연중무휴 이용', '월 1회 무료 PT', '약 22% 할인 혜택', '하루 이용 단가 2,300원']
  },
  {
    id: 'm180', name: 'Pro Pass', kr: '프로 패스', duration: '180일',
    price: 360000, gradient: 'from-amber-500 to-orange-500',
    icon: 'gem', tagline: '6개월 인기 상품', recommended: true,
    features: ['전 시설 자유 이용', '365일 연중무휴 이용', '월 1회 무료 PT', '약 33% 할인 혜택', '하루 이용 단가 2,000원']
  },
  {
    id: 'm365', name: 'Master Pass', kr: '마스터 패스', duration: '1년권',
    price: 630000, gradient: 'from-rose-500 to-pink-600',
    icon: 'crown', tagline: '최고 혜택 1년 회원권',
    features: ['전 시설 자유 이용', '365일 연중무휴 이용', '월 1회 무료 PT', '약 42% 할인 혜택', '하루 이용 단가 1,700원']
  }
];

const PT_PACKAGES = [
  {
    id: 'pt10', name: '10-Session', kr: '10회 패키지', sessions: 10,
    price: 550000, perSession: 55000,
    gradient: 'from-blue-500 to-cyan-500',
    icon: 'flame', tagline: '입문 · 체험 단계',
    features: ['1:1 개인 PT 10회', '회당 55,000원', '주 2~3회 권장', '시설 이용료 별도 없음']
  },
  {
    id: 'pt20', name: '20-Session', kr: '20회 패키지', sessions: 20,
    price: 1000000, perSession: 50000,
    gradient: 'from-emerald-500 to-teal-500',
    icon: 'trophy', tagline: '체형 변화 단계', recommended: true,
    features: ['1:1 개인 PT 20회', '회당 50,000원 (10% 할인)', '주 2~3회 권장', '시설 이용료 별도 없음']
  },
  {
    id: 'pt30', name: '30-Session', kr: '30회 패키지', sessions: 30,
    price: 1350000, perSession: 45000,
    gradient: 'from-amber-500 to-orange-500',
    icon: 'gem', tagline: '집중 트레이닝',
    features: ['1:1 개인 PT 30회', '회당 45,000원 (18% 할인)', '주 2~3회 권장', '시설 이용료 별도 없음']
  }
];

const PT_GOALS = ['다이어트', '체형 교정', '체력 증진', '근육 증가', '근력 증가', '바디프로필', '대회 준비', '체중 증가'];

const PT_POLICIES = [
  '별도의 시설 이용료가 추가 발생되지 않습니다',
  '주 2~3회 수업을 기본으로 진행합니다',
  '10회 기준 3회의 연기가 가능합니다 (그 이상의 연기 또는 무단 결석 시 횟수 차감)',
  '환불 시 전체 결제 금액의 10%(위약금) 발생 · 진행된 횟수만큼 차감 후 환불됩니다'
];

/* =========================================================
   ░░░ 2. STORAGE LAYER ░░░
   ========================================================= */

const STORAGE = {
  async get(key, shared = true) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch { return null; }
  },
  async set(key, value, shared = true) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage error:', e);
      return false;
    }
  }
};

/* =========================================================
   ░░░ 3. UTILITIES ░░░
   ========================================================= */

const fmtDate = (d) => {
  const dt = typeof d === 'string' ? new Date(d) : d;
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const fmtDisplay = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${DAYS_KO[d.getDay()]})`;
};

const fmtMonth = (d) => {
  const dt = typeof d === 'string' ? new Date(d) : d;
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
};

const fmtPhone = (p) => p.replace(/\D/g, '').slice(-4);

const memberId = (name, phone4) => `${name.trim()}__${phone4}`;

const isPastSlot = (date, time) => {
  const now = new Date();
  const slot = new Date(`${date}T${time}:00`);
  return slot < now;
};

const hoursUntil = (date, time) => {
  const now = new Date();
  const slot = new Date(`${date}T${time}:00`);
  return (slot - now) / (1000 * 60 * 60);
};

// 유튜브 URL → 임베드 URL 변환
const getYoutubeEmbed = (url) => {
  if (!url) return '';
  // 이미 embed 형식
  if (url.includes('/embed/')) return url;
  // youtu.be/XXXX
  let match = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  // youtube.com/watch?v=XXXX
  match = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  // youtube.com/shorts/XXXX
  match = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  return url;
};

// 회원권 만료 관련
const isExpired = (member) => {
  if (!member?.expiresAt) return false;
  return new Date(member.expiresAt) < new Date();
};

const daysUntilExpiry = (member) => {
  if (!member?.expiresAt) return null;
  const diff = new Date(member.expiresAt) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const addDaysFromNow = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(23, 59, 59, 999);
  return d.toISOString();
};

/* =========================================================
   ░░░ 4. BRAND LOGO COMPONENTS ░░░
   ========================================================= */

// MANSU HEALTH × NAUTILUS 콜라보 로고 (Base64 임베드)
const BRAND_LOGO_DATA = "data:image/png;base64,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";

// 기존 너틸러스 단독 로고 (스파이럴) - 대부분 BrandLogo로 교체
const NautilusLogo = ({ size = 32, color }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <defs>
      <linearGradient id={`nautG-${size}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={color || "#4a9fd4"} />
        <stop offset="100%" stopColor={color || "#1a60c8"} />
      </linearGradient>
    </defs>
    <path
      d="M50 12 C72 12 86 30 86 50 C86 68 72 84 52 84 C42 84 35 80 30 73 C28 70 28 67 32 65 C36 63 39 64 41 67 C44 70 48 71 52 71 C64 71 73 62 73 50 C73 38 64 28 52 28 C48 28 44 29 41 31 C39 32 38 31 39 28 C42 18 45 12 50 12 Z"
      fill={`url(#nautG-${size})`}
    />
    <ellipse cx="52" cy="50" rx="9" ry="13" fill="none" stroke={color || "#1a60c8"} strokeWidth="2.5" opacity="0.6" />
  </svg>
);

// 새로운 브랜드 로고 (MANSU HEALTH × NAUTILUS)
const BrandLogo = ({ height = 40, className = '', invert = false }) => (
  <img
    src={BRAND_LOGO_DATA}
    alt="MANSU HEALTH × NAUTILUS"
    style={{ height, width: 'auto', objectFit: 'contain', filter: invert ? 'invert(1) brightness(1.5) contrast(1.1)' : 'none' }}
    className={className}
    draggable={false}
  />
);

// 호랑이 로고 (만수무강 헬스 + SINCE 2008) - 로그인 화면용
const TIGER_LOGO_DATA = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAArwAAAGbCAYAAAAm+0NQAAEAAElEQVR42ux9d3wd1Zn2c86Zcpu6JUuyLfciN7AN2KbJBoMhdIIIhJBkU0hIISG7bOqurHxpbDZ8H+mQQAibsMGiY7oByYALWLZxkbssS1YvV7r9zsw55/vjzjXCsVWvZBnm4Tc/GenemTntPc/7nrcADhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDs5IEKcLHDhw4MCBAwcOHIwGSktLWVtbGwGAvLw8uXbtWkEIkU7POHDgwIEDBw4cODjjiW4ff6Yj/XzHwuvAgQMHDhw4cOBgJMEAcI/Hg7vvvvvCQCBwpc/nKwwEAv/47W9/W0UIiZWVldHy8nLhdJUDBw4cOHDgwIGDMwolJSUKAPzoRz+6evHixe/k5+dLVVWlpmkyJydHXnjhhfvuu+++xQBQVlZGnR5z4MCBAwcOHDhwcCaBAcDVV1/96UmTJkkAEoAFwLQvA4CcM2dO12OPPbYQAHVIrwMHDhw4cODAgYMzAmVlZZQQgq985Su35eTkSAAWY8yilEpCiCSESEqppJQajDF51VVXvcgYA0bBn9eBAwcOHDhw4MCBg2GTXQBk/fr1CxcsWCABcEqpQMLC+6GLUioB8GnTpvUcOXJkSq/vO3DgwIEDBw4cOHAwZsEYY7jooovW2lZc82RktzfhLSwslN/5zncuBPrN6DAkOAzagQMHDhw4cODAQUpgk1VeVla24MCBA9cLITgApb/vBYNBuWXLFsvpQQcOHDhw4MCBAwdjHYwQgvPPP7/C9te17MISfV1c13WZn59/bvIeqX4px8LrwIEDBw4cOHDgYNiwrbviF7/4xeJDhw7dKIQQA+SaUgiBFStWTLbvk/J3cwivAwcOHDhw4MCBg2Fj7ty5UlVV+eabb97b0dFBbcvuQIqcSVVVxaJFiy4GgGTpYYfwOnDgwIEDBw4cOBgzKC0tZeXl5eKnP/3pwm3btl0shBBSSialhJTylN9TFAUALMuyaE9PT+ZIvZ9DeB04cODAgQMHDhwMCxUVFZBSkqeeeqqss7NTs627fYIQwi3Lkh6PxzVv3rwjBQUFa6WUJC8vTzo96sCBAwcOHDhw4GDMIJlG7P777z+/sLBQArDsdGMfupLBa4QQgUSlNVlUVMRvvfXWP0spxwFODl4HDhw4cODAgQMHYxOMMYbFixc/YVdQs05GdpNZGwDI7OxsuXz58k1PPPHENZQmOK5Ddh04cODAgQMHDhyMOdjWXfLd7353ke2KIJKlg08guxyAqSiKLCoqav7qV7/6H1JKzb6NIqUkTm86cODAgQMHDhw4GIugqqri4osvfqm3BRcfrqRmApAFBQVy1apVT1RVVU21v0tGoqqaAwcOHDhw4MCBAwcpQZKs/vGPf7y0oKBAALB6+elKxhgHwN1ut5wzZ87eH/7wh5/z+XwAgJKSEsXpQQcOHDhw4MCBAwdjnvDquo6VK1e+SSk97rvbOyht2rRp8rrrrvt/UspMAFiyZInq+Oo6cODAgQMHDhw4GPNYu3YtA4AHHnjgyhMyM5gAZFpamly9evXBP/7xj5cylvBaKCsrc6y6Dhw4cODAgQMHDs4YUE3TcPHFF79OCJGKohhJ0ltcXBz7zGc+c7eU0mt/ljlBaQ4cOHDgwIEDBw7OGPTy3b3Ctu7GAcjc3Fy5dOnSvz311FPFJ37WgQMHDhw4cODAgYMzArallkgp06644oqDALimaXLJkiVN3/jGN27UdT35USfVmAMHDlIOUlZWppSUlCh25KsCgPW+SkpKlLKyMsX2uyL25cCBAwcOHAwYdsAZqa+vn1FcXNxQVFQkv/zlL/8tWSkNAHWC0hw4cJAygltaWspscvtPxJUQAsbY8YuQk3PbkpISpbS01PGtcuDAgQMHgyW9uPPOO6f993//96WKkohFG8vuC84m58DBGQQpJVmxYgWrqqqykr/zeDyor69Pf+2111Zt2LDB89prr8l58+YVT5kyZVkgEBA5OTn0yJEj1Xv37n3/uuuuowsWLOi49dZb3wYQtvMlJsHKyspkeXm5cHragQMHDhz0tx/12kOYlFKcsKecuYS3rKyMlpeXjypJHsENmACgZ3JbSktLWUVFxWi8ukCiYkoqQIepaA30uxIAT3E/0MHMmdLSUllRUcFTJVh6E10pJXnkkUcueeutt27YsWPH/K6urgWmaWbH43EEg0EYhgEpPzxkLpcL6enpoJQiLS2tKysrq37ChAnvLlu27Nl///d/f5sxFhBCAInjKAxlrpaWlrK2traUy4iqqiphz8NhrZfhvFtlZSUfS8J8pPo6Ly9vyPO2rKyMVlZWplyurlixAmvWrDll/5eWlrK5c+eSysrKMbfJrlixAjU1NcOSBVJKsmbNmhG3nM2bN0/efPPNPJVzdO7cuWQsvqdtoTzjj91XrFiBFStWCDvvLdauXctyc3NTuhbsZ5x0/ZWVldGamhrS1/yWUtLKykpaWVmJFStW/NPf29vbT7qu9+zZc0p5W15eLnvt9SPIkgkZtWvEGf8Z3o4z8b1P53ifieh9RCSlzL/nnnv+dfny5dWTJ0+Wuq4fL98IwEIi/6EJwCSEWMmr9+9tRUACkJqmyfz8fLlo0aKGz3/+839+9NFH57vdbvTS2J1BceDAgQMHZzwGtJnZll3xy1/+8qr333//zlgsJgghlFIKKeU/ERVK6XFic+LvepOefj7DPR4Pmz9//ptf+9rXfmVbM4eteSbvU1ZWdk4gEFgTDAY5EkE9Iwnu9XrZrFmznvz617/+l7KyMqW8vNwa6pjZljvvf/7nf/63aZoTLcsSqdZUhRCglEpVVcn8+fPvuu2222qT82CI2rRSXl5u/exnP7s9Ho9/KhqNWlJKJZmMmhACzrmBRFlCwjnnAAQhhJimGbUsK04pZaFQKBCNRkOUUhaNRmPRaDTGGKOcc26aJlcUhXR2doamTJnSvHbt2peSJQ6HawkoLy8X3//+9xe+9dZbS2trawN5eXk+IcQ/3ZcxBiGEcLlc2uLFixv/+Mc/vmCTxqG+gwLAklKO+7d/+7e7N2/e/OWamppcv98PJCyeglJKCCFUCEF6EeNTKhr2vyUAKYQQUkoKgCqKgry8PGPevHkVN9xwwy++9rWv7U5aDAZiTWGM4eqrr169b98+n6IoEgBJjm/y54n/7v3/J/sMIUS6XC4ihDiwfv36XfY8F0OQc/Laa6+9OBwO5yaaPDAizxiDaZpywoQJ5Gtf+9obF110kf+EY7zTJbflXXfddWFPT8/4ZHsSS2ZYiqhUVZUUFBQ0/eIXv9iUfM5g1sj9998/d+/evcXBYFAQQmiyD082tgOZE7YskkVFRaSkpOSdpUuXtpzY/1JK8p//+Z+fiEajLmn/caxssJRSSQgh2dnZHd/97nerBtOnybYRQuSRI0fyN27ceEFTU5OklI5I+xhjoJTGvvnNb7443PmdfO+HH374/FgsVhCPxyUhhJxqzPv6d+//p5RKr9dLPB5Py+rVq98ZylpMfue5555bDGBqOByWQghy4hw8LoAV5ZRz83T/nlIq09LSSCwWq7/gggvek1KSzZs3lwDISfb5cOeFlFJmZmYSy7LeO+ecc+oH0+fJz7777ruLGGPTIpHI8XfSNK33Iwz79xaAHsuyCGNMSCkj9rzhfr+/5zih4lzW1taGtmzZEv3rX/8aG8xm2i/sIyoRj8c//cQTT1wVi8VGRVgwxrB48WKTEPKrioqKlCzyiooKQgjBwYMHP/f4449fNdxNYqDweDy45pprDgPAunXrhtyWsrIyQggRa9euzfjHP/7xlYMHD4JSCvsoOuXIzMzEv/7rv24G8JPm5maGIR4rJ9v8+OOPn7V3796rDMM41aY7kI25rw0GQghEo1EJIBdA13CIeu/5v2vXrkt37959XyAQQEtLyynfjRACIQR8Pt9mQsgLNqHkgxxnWl5eDkqp9dOf/vS6pUuX/vTgwYPzbKJr2WSCSinpQMdeStmbCCezNFC7P4VlWaKpqUlrbW297cCBAzd98Ytf/Puf//znuwkhAVsp7LMNmqahvb39kbq6uvykMtzf2J3Ksn+iIqyq6m8A3GW/x2DHkhJC+I4dO+7r6upaIqX8JwW8r7nGOUcwGEQwGFwOYPPNN9886PFMNY8ihPC33nrr50ePHr3wZP08DIKGs84663UAq+y+tga4vpm9Rm5/5ZVXvhcMBk/ax73H9WRz4WTvY1kWZsyYgXnz5t0A4JmKiop/6v+HH374YdM088aiVUlKiUmTJr1PKT3bVkoHPGDJtr7yyitn/+Uvf3ni6NGjYIwhlWOe7HshBAoLCzF79uwSABsGquie4n4UAP/zn//806NHj64QQgz4FK+veUEIAaUU8+bN20AIKUk+Z5DvxgBYP/nJT77Z0dHxedM0U7L3nOpvg/39YD+jKAqmT5/+OoBVb7311rj/+I//WH/s2DF2Khk8lPmraRoYY18F8ECy/wbY10TXdbl27dqHnn322UWEkOPvlJQPUsrj/EVKiSQ3kFLCsixOCCFSShHrRTwJITIajRpz5sxpl1KeSwgJDUSZVAY5UUL25LIG+90hCF7BOaeU0vOEEBmEkJ4UWVaklBL19fXThRDcbs9IW3gtJPLRRYZ7o5qaGgIABw4cmN/S0mLaVrrh+sWeCkYsFtPWrVsnAaC6ujoV4xqx+9wEoJ5scfX+31MtwL4s0wBEY2Mj+9GPfnQWgDdqampSZf2OWpZlCSH6m/8cCXeAnqE8pLS0lJWXl3O3241PfepTD/zmN7+5o6mpCUhUsGFCCCWVG559L5oYHgohBD969Kj+j3/84wubN2+e9/TTT//wpptuep1z3q911TRNfzweH2d/jqZq7ei6Hh7ujUKhUHcoFLKGsOZFd3c3NQzDwhhCT09PT1dXl5VCGWYBUHp6enqGeoNgMBhpb2+3YrHYSdf3EME9Hg8zTqUlA6SlpaWLc56dwnmXKnAAzO12dw/RQAMAWL9+fU51dbVlWdZI7ldWNBrVKioq0gHgd7/73bD3lMbGxp7GxkYrhZyBA2AZGRk9w71RXV1dsK2tLZXvdjpgAVAmTJgQti2frLGxMXL48GG3vX+SVD1DVdX4UJXorq4u8+DBg33JKtLrJ+317snPUgC+f5oMnOvJ757M22BYhNd+KLNfZkRJom0VIw0NDVkVFRXaQLWdfu5JCCFCSpm3ePHihQAYpZTYhHFEmwOAJY/4hoNkAEB9ff0SQogKwBipxUoI0WKxGMvJyblMSvkz2xc0FeOatNKN1Bwyo9Eo27t37+VSyjdXrFiRKmWAEkKU/taOrZGyobTPtuzySCQyefXq1f/15JNP3hwMBjljjABQRsqSfwL5ZYwxRCIRc8+ePUt//OMfv/L73//+mq985SsvlZSUKL0zRJxEuDEAir3OUrKuKKUKHahJtg+wxJmgcoIg7dfCIqUUjDE6UkfJw+gXZs9Hkqq1RClVFEVhw+hjqiiKYhsmlBTIIEgpiaqq7CTHs8ctOrquq9FoVBmDhJcAYKqqDqlPkyebbrf7KntdASNIziKRCOWcLwawrqqqatj30zSN9ZaZvYdwKEq7PQeYruvDnu9ut5sqiqLYp7wj1qcj7WFDCFEKCwspALhcLqlpGiWEKJRSmYoYDCklGGOKx+OhQ9WFEyKBKL32RvQzF0hfRi9CiLRPS+KD6edBCYaR3mxP0mDLsiy9paVllU0GhjXJ16xZQwDIv/3tb1pPT88E+4h3VDaxVFnkysvLpZSSHD16dHo4HEYqSHQ/Y4CWlpYJmqYN2xd21CYOISwWi6GxsfESl8slq6qq+Fgbx5PBtuyKWCw255Zbbtm0efPmm0OhkEUpZZxzyjkf0ecn2yelhP0slVLKt2/fTu67775n1q5de15VVZXVV0LxkX6/VGw+Q9mAen+ntLR0zLQnOV6puoYr44UQKX+nE1xxRqUfRvPd+x9iqezcuTPDXpNkJN/TNE2EQqHzRmqeCiGOX6epP0dlrp64pkb6ys3NFSdbC6m4d697yVT29QDnAjnVZes/gxLmYzYlR3JSh8Nh+sorr+QRQjDcNBvz5s0jANDa2npBZ2enAMDPwCh07nK5pGVZF9ia6UgTXtnS0uLz+/0F9riM+f4ihFBCiOzo6Ji3YcOGWQDkWK/6UlZWRisqKoSUMueaa655+rnnniswTdMkhCijrGieKKgYIUTu379f+973vvfAW2+9lVVeXt5bA3fgwMHI7IEEiSPgLK/Xu8L2PR9ReU8IwZYtW4h9OiOdURj7oJRiy5Yt65yeOIMJrz2QJBwOIy0t7XpFUZK5OIeMpE9SVVXVtIH4I45RAYhYLJZ18OBBfRQEEgEgdF3P//vf/z4HOB5EMdb7CVJK0dHR4fnrX/96NnA88GzMjmt5eTmVUmLx4sWPrV+/fg4hxGKMqWPk/RghhDc0NJz9hz/84XG32y3KysocwuvAwciyTwDAz372Mxw8ePC4bBvB/ZYKITBu3LhLAIwHwJ3ysGMfuq4jGAy2AoDX63U6JFWEN2l6Hk3iAgA7duzwGoYx7IVXVVUlpJTEsqzloVBopN0B/gknpjcZLJJk89lnn13gcrmm2ISXjnT/t7e3y9dffz3Dfodh3XM0rJW287oMh8OyoaHhKiklqaqqGnVrxUCNMStWrGCaplm33nrrI3v27LkcdpAA53zA/UUpTUYwS0IIt/2tLUopZ4zJ4fqREUKYaZrmm2++edmPf/zjK8vLy8VolpBMhWErOZ/HutvFUInRWEAyGn8k2tiH/FSTfscfpVzeSRc+n893BQAXRvhEMrkuWlpa1HvvvVeFgzNi3btcLsyfP7+/APBhP2uoMjiVbigDmb8pI7yjPZh2AIyklC5sbGycAUAMU+OUqqrKpqamWcnHnEkTPEk2H3nkEVdzc/Nobd4yHo+T3NzcTwLASFR2GqG5Qy3LIo2NjRfb85yPxfEuLS1lGzZssO65557bKisrP2sYhkkpHXQWBju4hwshiJSS6bquUEoVIQTjnBNCiBgOGbDzMtPm5ma88MIL5VJKpaKiwjnydDBGlvxHr2pN0oXvxRdfzIpEIqPhYkAA8Hg8ztLT068Y6xzBQQKapmHSpEmOLB6I4WSsvlhvraCtrU3/8Y9/7Bvm/SgAuX379uKenp58pC5lx6ghSTbHjx9/fTweB0bJJUMIcdydJBWRu6M4t0VbW1vh448/fq5NLsfUfE/67ba3t0984YUXHmppaRHKEI4B7Fyx0uPxsOLi4vbbbrttw4IFC752/fXX/98rrrhi4/jx4y0hBJVSDne+MAD8yJEj5z700EOXABBr165lcODAQcqRPJHMzMy82g5QHtH9yt5vpWEYWLdunas36XYwdqGqKmbNmkUAx6WhPyhDWBCjBvs4l0ciEcXj8VwFYFsywflg73XzzTcTAPj973+fFYvFMjDK6WtSIauqqqogpaRLly7NHq2CGYwxxjlHdnb2KillZgrzIY+o4E7m4/X7/dpzzz23BMDm4VqnU31cW1NTQ1RVFf/yL/9y786dO3VCiMU5V4Ywr7jP5yO33nrrww8++OAPdF1vMwwD1dXV0DQN991336I//elPf9u5c+dcm/TSobiW2N+RjY2Ncv369bcwxl4drovLgLUXenp1lX6O1E/bHE9VcvkRIE6j8hx7/lN6uifIyMlfuWDBgsxRnOckHA4jHo+frWkaTocrmIPBE95p06ZZI73WTlUBbixyx1PuI2fCgJqmiaqqqpzh+C8lyY6maZf7/X4JuwDFmQK77RYAn8/nu5xznswrOhpKB5qbmzOQKBYhz5D+AgASDofR3t7+CUrpmBLedolr8YMf/OCSbdu2fdougqIMxt8pSXY9Hg8rLS39/UMPPfQlQkibYRgMiZy9LBaLKV/72te2b9u2bWVxcfH+pCIwjA2RWpZFDh48eL5lWUpFRYWAk7HBwekF+ajNQVveC875dMuyZgGQoxFzQgghtmK/NLkFONNrzM4RAUBpb29vj0QiGwDA5XJxp2fOYMJLKaWmaSI9Pf1KAKS6utocinBLHsXv3Llz8mDLO44JiW5bFisrK8X+/ftJbzI6CpuJCAaDakVFxVLgzMjUkCRnAFBfX38e5zwDYygNXUVFhVRVVT733HP/2djYKIdSLpRSKqSUdP78+bUPP/zwd4QQzA4kS1ZD5ACsO+64QyWEtH3hC1/4UWFhIRVCDCeIjQKQ3d3d09evX18MQK5du9bx83PwUYWw19KwLinloIiInTMe/+f//B9PMBjM6EWCR8NQgL1797J4PO7+SA9sYgMdyniOJKnkA73swGSu63o0Pz8/5CzVjwDhTZK6+vr6dACeYWjLXErpE0JcbFkWGGOj2vbhWpOTpKKurm4V5zwNoxuEJTjn2rZt22YAwJ49e8hwxnMULesEgOjp6Rl3//33XwQAN998Mz2d4wgkrLsAxLe//e2VdXV1F9uyd9DWes65zMrKIsuWLfsvQohZVlZGKioq/kkYP/jgg2ZpaSm7++67n5kxY0Y1ElX/+HDa39nZqTzyyCOZNnn/p/U6lmXJRyW+KdWJ+FPZxyOh8PdxoMVGwqWBEAJN02haWpri8/mOX16vV/F4PP90ud1uxe12Ky6X6/hPl8ulu1wuRdO0zME8O1lCvqen55z29nYJQIzSOFMAwuv1zn799dcX2ArtkE8SR8v1bihgjKVRShXGmIsxpgz0UhSFpVqG9LofG8SlAWBZWVk5S5YsYanco8Ya/0kVxnz9aEIItaPPxz/22GMXAHilrKyMlZeXW4OcTBKAPHbs2LjRrLCWKiRzCL/44ouZsViM2ZrmqE3Unp4eVFdX56SiAMgoLzIeCATIxo0bl0spXzjnnHPoCGvo/aKiogJSSuXCCy9c4/f7iZ1hYbDrQkopWW5urv+ee+558f777ydr1qzhdlGIf0JbWxshhFi33377w2lpaYuDweBwJBA3DEOZMGHCDQDeysrKOu196uBjjZGQ5VzTNHbRRRc9yxh7NBwOM0opT5I4y7L+idglr95EjxAiFUVhmZmZ7X/4wx+UlStXDmidJF3wjh49usDeq0aVMbS1teG3v/0tO1Gh/SigrKxMlJeX41Of+tSTr7322tuBQCCi67rCOe+zjymlrLu7O3TeeeddWllZeWcgEEhJHFCSn6Snp5Pbb799c3p6eodpmoRS2t+YC0VRqKZpB5BwN3RwphPeXhYl8swzz2QDg48cLS0tpRUVFfwvf/nL0kAg4MHYq7feL6qqqqSUknzmM5+5rKenB3ZN6tFSOohhGMjJybmKMfbz4RYAGU1QSlkkEiHHjh27zOVy/TAej1un833KyspoeXk5f+aZZxY0NDRcbG9kQ7GgCACsuLj48LRp0xoAUELIKcelsrKSE0Jw/vnnv/jaa6+ZwWBQs0kzGeq6PHbsmAIA1dXVjiR18FGDVFUV+fn5O//2t789lYobDnTfsoOChZSSrVy5stgwDFBKyWhY8+37i3g8TmfNmvVJAJvOhFSUg0F5ebkAgF/+8pdDqk4Wi8XeFULcmUoOIaUUGRkZ7LzzzvvO5z//+U2EkAGdliSNJUkXGJ/P5wQZporwjnbhid7zIRKJwO12XwvgfwebGiu5YF999dUppmkqSPhUjTrhHe6pGyFELl26dMJoj0Hyedu2bSOJarfDy+c6yu+eLI886+DBgxOKiooabdJ5Wkh7TU0NIYTgiSee+EpLS4skhHAppTKEdklVVRGJRF6Mx+PE9lfut01f/epXA4888ki0paVFG4plufeciMVi8sTfJe83nHuPVaiqk4v/dOF0uKEIIWCapqekpESJx+OqrutDtqLl5eXJk7kb9dFWAYDG4/EldjYOMprrybIsbN68WU9FH47FvTR5m0GSVgpANDc3Z47EWEgpsX///nQpJSsuLmY1NTV8IN9JEmZCCILB4Iitv+HEyI8VV7cxb+FN9reUEtu3b88aSkqsqqoqyRiDqqqru7u7R9U6mirSZmv84+fNmzfdnoB0tNpAKWVCCOl2u5cAmAngwOkkjYOdOwB4d3d3xgMPPLACwN+T/nGn410qKiqElNK9ePHiKwzDIMOJvPZ6vSgsLGwkhMiysjKcyp0hqSzZ673b7/e/Tgi5MZkZYqgCLBAIOEzMwUedaIuqqipryZIlZPPmzaNyOlRWVkbKy8vljh07Cg4fPkwAyNEkDHYmFliWdbaUUiWEWGM9FeVQeRgGl4WCAhCMsRFz33K73RwAnzdvHgZCeE/Y5xwMYADH/ktSSqWUUFX1QgDZGEK0Peccu3fvzuutFZ0psI8r5F//+lefYRgTBzLBU2kR6eVWon//+98/o/ouWWY4EAjIPXv2rAKAioqK0yIc7MIX8u9///uMzs7OaRhmaWjGGIqKirTBbuBFRUVmCkoNw+3+SAdxO3BwWvflN9544zxd18chEZFPR0veJw1C8Xh8nr3PyI9gITsHDuEdEHk4LaQFABobG/Xf/OY3uYPUlikSEa6TDMNYmNRgT4OlYMjfTVok9+zZM7u5uXlAEbvJqlqpGK9kBR6/3w8hxOLe7zRolfo0HG0QQijnnNTX118opRxyTfrBvvuJfZ90ramurr66s7OTYIiR18n7EkKQkZEx6BtMmTIlFUoosrKyyJmwfnrP46Equ86Gf3rQu99PR+GP01HPIunru2HDhpz29vYP7YF9zO2UkdKkvG9sbKTvvPPOJHsfdRbASTjJWL/nR7W/eu+BI0Z4T2NnEQCWZVmK3++/BADWrFkzGIcS+V//9V+enp6e7GR/nWHzhQFAR0fHctuB1upvIsycOZO63e5UTjQBAM3NzYt6v9OZMn+klLK1tXXyk08+OQWATDr5jyaqqqpACMHGjRsnG4aB4R4RSikRjUYH/b1x48apqbDwTpgwgQPAkiVLnB3QgYMUygkASEtLuyYWiw10TRNCSKoUMwKAM8Yydu3atexM4goOHJzxhDe5wYZCIbzxxhvZlNI+/RVP1sZYLHZlT0+PRCJg7YwapIqKCi6lJM3NzbMikQgIIX2RTUkIwdSpU3fruh5JYf+TaDSK+vr6ibquY6ABGGNIYeLBYFBdt25diZSSVFZWjvbcJwAsIYTGGLvENM3+xrFfbVlKiWAwOOgdLhwOHxquAiallNu3b38GAPx+v1ONyYGDVG7MlGLz5s3KQD+7ePHixlQFiibv0d3djSeeeAIAzphUlA4cjDrhTWqaJ17DvCeNx+Pw+XzX2UdbAyJc69atIwCwcePG8aZp9pnPMFXveiohMoz7cq/XK+Px+HK77CPp4zmCMYbCwsId6enpsWS7UkF4hRDQdb3EzgM8moUvUvL+gUAAR44cuZRSKk9jmWH12LFjWb03lqHCNE3s37/fHMSGJAFg+/btu3qR8EGvbQDIy8sjl19+ebgvMp5qAuDgn/t6rCnvqXZZ6t2+PqLEaS83NXImzzvbBc/inI/3er0X2O/Qp2Lsdrvh8/lecrvdMlXyHnZZ9sLCwhvGWln2FLZxSDAMY8TadDrcdgb6bmNRBo8Zl4be2mYqNM9eJQ/T4/G4Z6CNra6uNqWURNO01bFY7JTCI3kvaWMsjSkAhMPhjIMHDw4kYpcwxrBy5cqmtLS0oN22Ybcn2SU7d+40cGbWV6cA0NXVtUIIMQ4J/9lRk5plZWUMAJ555plLpJRZACwyTKkdiUTQ3NycL6UkA0zVRwDgwgsvXNGbAA+W0wCAx+M5dvfdd9cDIHPnznVyPzoYEcI7CH32I+Fjmjy5/M53vqO0tram9aU8Jpvsdrtx8803q16vl6SwQwEAu3fvThvL1RMdODithDe5UCilmDFjhkwu2FRYeAFIRVFmvfLKKzMByMcff3xAR8Kqqsr9+/dn9CU8kn+bOHEimThxIunHojBqSJYU/tvf/rZU1/WJAEQ/QXfU4/HIxsbG/woGgzvsTUikaK4IVVUnvPDCCxf1frczBASA7Orqyn3ggQfOAiCHW2Z4KHj77bf1eDzOUrDOCOcc+fn5V6mqKgejhBiGkTkcTkMIITNnzqxjjLUBIOXl5Q7hdeAgNYoxBYDx48dfEYvFCBIueOQU+1Vyf20555xzfiqEaOqtlKZgvwUh5Gwp5fjRNhA4cHDaCe9AeFPv+u6XXnopSVXgVLICTEtLC1599dWpQP8lD5PC47XXXjs7EomMtwUBOcUClwBQWFjY7vV6u3sLlFQpAkM5Eki28aWXXvL1F7GbJOiTJk0i3//+9/UlS5akOm+UjMVi2l/+8hfXQPp/OBagVLuXJMsMd3V1yc2bN6+UUpLa2lo6xPsMSvkDPnA5qKysPJ4cfJjTK5m5I8M0zXR7ug6oswKBgDXU7BBSSuLz+TB58uQ/cs5JaWnph9yERuJwJFXHacN9t7FWeGIsWt5O0zvRkbDwSilH/Ri3l5wY15cLXu9CAJMnTybTp08/OmnSpFR2PgGAUCiU98Ybb7gwxEDfj2rmgbHcrpF6t+EYAEfqnQZ735QT3uRHKaWwLGsj59yfrBWdgoZJwzAQi8UuAz5I83QqJFNn/fGPf8yLxWJe+x1O9R0BALm5uVtra2v3p5rwDhXJnLFpaWnXRyKRPvsxWW0lGo0eBuAPhUKb7EmaMpcGv9+P9PT084dKeE8nCCEkFouRffv2XaTruqyurh61MsNVVVWSEILly5dfb2dWGG7xEwpAWpY168EHH5w/mA0pGAwOiR9QSgUAOnny5J5f//rX6wghWLt2rXPe6WAsLO2PhPWxqqpK2Erl6nA4DHoKxm0blSQhBC6X6ygAuN3uo8k/p0hxkS0tLfKNN96Y8FFSyhx8fBUEOnLtkwBwdPLkyWaq8vcSQohpmqiurs6y/Rb77MUkIU5PT7/S7/f3yWGllFAUBT6fb4PL5RpTGfUJIdi0aZPLDljrt9PT09PrCSFRr9e7Pz09PeXj2tXVtbC3FWAk253MJ5yi+1Eppezq6lrU0tIyGYBMngKMInJSJUAIIbylpUW+9dZbN0opyUBzI/f09AwpWE0IIbxeL1mxYsVvKaU9JSUl7CNYfcmBg9PKDRRFkQcOHBhnr3PS13q0y4tvJIQYkUhkk6ZpqTTUWACIYRirAKC5uZk5w+PgTMZIHekmiVebpmm7bCU1JX5FnHMoinIpABX9ZApI5j3dtWvXxKSQ6INYISsrS15++eVBzvmInF0O9ngsmX9YCJHp8Xgutgkv6298zjrrLEkIwSc/+UmWlpaGvto+yPcndr3vTCmlPhRLwkA1fruyHhYtWkSRoko/dn8Kv9+f9vOf/3wRMPQCGkNFKBRKmVWZEMLi8Tg5cODArQBYRUWFGIgSUl9fzweyjpMuJZRSMMa4lFKZO3fu/t/85jf3SilpZWUlH6ua/KnmnlNA4syy5vQerxOPVHudaChsBAIuRjsy3Va+pZ1+ciL6PpFMNFxRsHLlSh0AVq9erWualtJ3isViePXVVykhBA8++KAzuUcYYyFuKFX8ZTRkzJjJ0qAoCjo7O1uLi4uP2IQyVcfq8tChQ0plZWX2AMgNF0JkK4pyEee8r/QuEgCjlAaWLVv2KqVUHwuDmhzMxx57jDQ1NaX391kppXS5XDhw4MDjUkpYlrU+Ho93AVCQgmMuQggVQiAtLe0iDLHE82DAORdTp0593+12k1S8v90G2dnZKQ8fPnwFMPplhqPRKEnhoicA+P79+8f/27/927UAZElJCev7K5IEg8Fk5DUZyBwkhHDLssj8+fPx7W9/+18IIcHS0lLiWHcdjJW9eCSqZ462cpRUvu+7776seDyeNQDCSwGgp6fnBfvnOgyzXPkJBIcZhoGioqLrhRAEgOlMNQdntKAYSbLGOVcURXnZPmZJyW0BcEpp9pYtW863teK+0ozJxx57TNbV1fWZoSG5cU+ePNk/d+7cmKIo7l7PO21IZkEIBAKXRiIRbSAEMzMzE5deeqkBAJ///Oej06ZNU1IlvJP9V1tba919990juilQSqVlWdIwjCfS09NDqXCLse9B7IC186WUyVOCM1ZLVhSFBAIBtnHjxjIppXKqeZskxwCyp02bdqH9LrS/MZBSWpxzds4559B77rnntttvv33T1q1b1TOp8IgDB2cSuru7F7S3t0v0H0ZCcnNzMW3atEYAmD17dktubi5JiOXUyft9+/bpjDFHuXXw8SK8gyGtlFIEg0F5xx13NObl5aWEHCWf39XVhS1btkwkhJyy4lqSLDY3N18QCoVU9JFWRQgh7KOESgDNhJAxkf15z549BABeffXVHNM0Gfq2ckoA1LKseHFx8R77d7FQKLQ56Qs73P63tXwupdQnTpy4unc/pxpSSkkpZRkZGYcnTpzYagvxVAhdKqWUfr9/3ltvvTUTg/Dj5ZwPew57PJ6UbhxCCCql5Pv27Vv41a9+9caqqiqrHyuv0t3d7bPJr0UpFYwxSSlNXoIQYiWay4nb7VYWLVpU873vfe+Sz33uc48JIeg555wz6paeVCkKg1W8x7ILRKpiI1I8H0fMgPJR799kzElXV9d59l4l++uP9PT02D333GMCwLe+9a2grus9tsIrU5AKlAAQ8Xi8YO/evcW2gYmO5Ho7XYaDsYDe41VaWvqRattYCV6kIyksGGPeFStW7FJVNQigP8I24HkRj8dBKb0y6eJwsg/97ne/IwDwzjvvTLMsi9mE99QsQFHkokWLjiJRQ3xM7CLl5eVSSklM01weDAb7VNvtP1Gv1xteunTpLltexT0ez0FFUVIZyCDj8Th58cUXvb37eYQIL7q6ulonTJjwVrK6XqpIe3d3N3nyyScvAjCqZYa9Xq+WyjWWrLzn9/tFVVXVr/x+/5Sqqip+io2JALA8Hk9Leno6o5SqQgjKOSdCiORFGWNKeno6mzVrVuvtt9/+2LZt2y676aab3iwpKVFwZhYdceBgxJWjYT6L2Bka6OHDhwtN0wSlp862JqXkAEggENjp9Xr3IOGSdyQaje62/y5S8U5IFDrKePTRR3OB0Y95cODgjCG8UkpV1/VwTk5OfVLrTIEWRAgh2L9/f56U8pSpxqqqqoSqqqCUXhkKhU5JFpNEMScnhwB4EUCOx+PxjRHrjqSUyo6Ojrn9Bdwk/zZ16lQ5ZcqU46SqpKSEJbXhVAhwSimJRCLIycm5fCCZMoarxb/00ks9xcXFT9n5nFNTMzNRZpjs37//csbYqJYZNk3zaKrnVUI3oLKurm7i7bff/gdd12V5eTnt3V8JTw4JAP7f/e53i/71X//1Py6//PLHFy9efGD58uWRefPmhS666KLIwoULt65evfrxW2+99XP79+8v/tOf/nQbIaRp7dq1rKqqynJEpgMHIwYBQGOMXWDLe9pflbVFixZptnwnQgiyZMkSNfn3VFU37ejokI2NjTOc4XFwpmNEj+4VRVFN04SiKBs0TZtnGIYYLskmhBAhBBhji/1+fw6A+rKyMnqyak9CCOzZsye7H7InARBKafs999xT5/f7vSOV03EwxzCJFItECiEK58yZM9F+pVPmbuWcc8aY0tTU9DKAIBJZLIzdu3evVVX1K/F4nKZKCEop0dTUVKQoikSKgslO9Syfz+cuKyt7f+3atdFgMOhKVZ14KSXq6+sXW5blJYREUqWQnQolJSWkqqoKb7311otut/vLkUhEpmI8evUVi8Vi1oYNG6746le/+ssHHnjgnnnz5mmEEKNXRGtyvNoB/MT+ngtAejAYlGlpaSQzM7Nt586dAIAHHngAAJjtDnPafHZT2EcfqSwNyWPCVM6jsYbT2a7RzNJgZ5yQr7zySm5dXR3QTwn55AlYJBKpsj/HGGPWhRde+AJj7DzOearki+ScE0LIJQAe7i/3/WiOzemCYRgjNi/tk8wxh1S5o55ujOhqtoNecM455xy1nd6HPUuTCbHr6urE/fffn3+yz9jHuaKpqWkGgHlI+DPRvgjvpEmT/DNmzGjr6urS7OOi04qkAHzooYeyLcsqkAn0OV6MMSxcuDBOCJHf/OY3CQDcdNNN8by8PDJYwt3X3AeAhoaGNMuyMjCICl9DWSSmaepZWVn1ubm5R5P6Tormvezu7p5y//33z0XCj3dUJOjKlSsVr9ebcqFtV4VSAoGA9dhjj/3bDTfccFtNTY3RK5DtQ8pUaWkpA6AQQmKEkLb09PR2QkhbT08PACilpaUsGejmZGNw4GB09uK9e/deqChKJvpJuWkbA+ByufZYloWrr76aCSEwadKkphTnXocQAps3b2ZSSlpVVeWMlIMze5GNoHYuAcDtdr+RnZ1NkEgfkwrCZQGgfr9/RV/t+PnPf57Z3d3t7U3UTraeKaXw+XybbasqGQtaSdJXaseOHTNaW1sHFLFLKcW0adPqAaClpUUCwI033thGCAkgceQlUzRnhNvtnv7yyy9PByBvvvnmEZtHuq4zy7IwefLkDbquIxXKSK8yw3j33XcvAYCR9uNdsSIxVZcuXSpcLteITKxknub29na+bt26h774xS9+Rdd1C4lAvQ+5N9hZFiwpJTnxAmBVVFQ4RNeBg1FCZWUlCCF45ZVXMru6uga0/7hcLlxzzTUSAJYsWSIAYNWqVSG7BPbwN9qEhZtxzpGTk3MFgPSkzHBGzMHHgvAOhrAmN8wf/ehHxxRFOWaTsmFFj9p5QUkoFMK7775bKKUkJ7ozJCvCeL3ea4PBoEQis8ApSXlaWhpmzJhRQwiRmqa5GWMpS+U1VOzZs4cBQCQSudgOtOrPskk8Hg927Njxkv3/HADJzs4+RCmtQ4qO7JP92NzcjMcee8wz0O9VV1cfJ2WDJLzgnCMzM7NC13UppUxJ8CMhhJqmiebm5mtsy0W/LyaEGHSmkiTKy8s5AFxwwQVvSCk7ASgjUbpaSkkopTQYDGrr1q3745133vmg2+0WhBDYVt1/WqMnXmNNSKXqaDnpjjNU2ERizCDZnrHkzpDqaOzeMriP4146FtzQhoNk6fHMzMzrYrFYn4TVXqMK5zza2tr6km0gMQGgrq5uPYAQUhQknhzPuro6+uyzz/LTvS+OBRiG8bFs93CKYoyUjBozhSfsRgoAyMjIaC4sLGxJrqHhCvlkxTVd1y/XdV3ihFyq1dXVIIRgw4YNGYZhkD6EmQSgUEpFVlbWm3YHkv6qmY0GampquF0uNjcWiw0kQwPGjRuHe+65RwM+SGvCOSfFxcVWigWVME0ThYWFNwAfpNMZCXDOBQDcfffde/Lz88NIzSkBABDOORoaGuYBSLPn5YhL8ilTpoQnTZoUGsnNVAhBKKVobW21/vKXv3z54osvfkhKSSsqKnhZWdnYdBJz4GBY+96Zz8I452Tbtm16f01J/r2oqEj94Q9/aPaW92vWrMHUqVPVVMj7ZN7yxKtxbzQavQwYuVSUDhyMNEZl4lqWRVRVfTOZHitFbg3y0KFD3ng8nmMvzuRNSXV1tSmEYIqiXGand6F9CA4yadIk8cMf/rDJtuKMBXNJskgA0TTtkgFUxRIAaDgcrl21atUOAOTmm28WdoYGeeTIkadVVYVIofmFc47XX399xDcZzrkEgOLi4rb8/Px3eytSKehjq7u7O/2HP/zhhVJKcqoiJqnS/5AIErXi8fibqqqCcz4ivuKEkCTpVXp6eqw333zzC6tXr96ye/fuGeXl5VZJSYnilNh18BHCGe16Y8eccABFuq4vs/3xWR9EVNp71X4krLmktLRUIGHVDYbD4S32+k5FajIgkYqSPfvss2nAyKWidOBgTBHewR7p9tqA5cKFCw9nZGQM+R4nI7y6rhf98Y9/nAMAFRUVJ7ZFqaury+q1aE/WHkEIgWVZ73g8nlb7sx5d15PHQad1Yff09GQcOnSoz6Op3sRl0qRJcU3TQklZtWLFCkgpcf7553OPx5OyjYEQQu1jnSVSStXOH0lSPYd6t40QwmfNmrVJ13UgBUnVk+ju7qbbtm27gBAiT1XEpDfJHyzx7I2SkhIQQuScOXPesY9nRyzYzya9oJQqhmFYr7322pJPfvKTb/zhD3+4dcOGDZZN8M8YS81wdbXetdeHKMOc3eJ0MNle43YqxGIxtS+COKwNchQLHNx1111Ke3u7q7/5LqUUjDGYprnTzjDDbDcHQgiJZ2Rk1DPGkKKYDRBCSHd3N+Lx+ELGGAaTxtHJHvLRebex5NIwVHk8aqt52rRpbxNCYr0W53A3P9nS0oJdu3bNtAlvUltmAPDkk0+ezzkfZ2vO9FSDIKXEokWLmiml5ljZ3JJteOaZZy7SNG18X21IKhQAkJWV1Wi7cBAAqKmpkQAwY8aMg3Z2A5qiyUYAwDTNeTaJFiPVZ7399hYsWLAuMzPTQgpKZ9pWFMo5RzAYvF5K6cEIuzXk5eVJALjyyis3jR8/niN17hmnFDD2WlEA8P3790/65S9/+dhnPvOZ79m+7+Jkfr0OHJxJCAaDSh9ZeM4Yw9O4ceOujEajQCIou1+ce+658kSF2paTgVQTDCEETNNc1lexp5FQVB04SPlCGw3cfffdTZMmTUoloZCmacLv918EfOBHWllZCZsA5wUCAaWfxSkzMzMhpXwxKSA450kSctpUuGQbnn/+eW9HR0efGpJdbUu4XC40Nja+RAiRJSUl1O4DCQDvv//+Bk3TeCqUjV7vIpubm5U33nhjsk3SR1pLIHfdddf28ePHt8MOyEhF6UwpJVpbW4s3b948AYAYyXbYmRHoZz7zmYNpaWk78YHrymho/YwxJmpra63nn3/+51dfffUL3d3d0ysqKrhdQc2BgzMSdhzHSK4dMm3aNHKyjCZ9XQPd69atW5fcuzItyxrI3kM0TZP79u17HABKS0tlb4V69+7dT7vd7pSfUO7bt8/DOXePBaOQg9FH0r3QIbz9YMaMGTqAoGVZlZTSlKSWIoQQzjmOHj06W0rpqqqqEoQQJPME+ny+a+ycoicli3ZEOqWUhpYtW7YzuYA558pwTPepQLIN2dnZ10cikQEJF7fbjeuuu84DfJACq6ysDADwP//zP+4pU6awFAoqAoBrmpaxffv2c0ZjLs2YMUMDYOTk5LyuqmpK5pCd/cJqa2uTzz777Eq7XSPajpKSEkoIMWfOnPmsy+WSchTPxoQQlFKqdHd3Wy+99NIV1157bfUvfvGLC+0KasropRs6CRcgp7gAUCmhOBWNh9TPBAwk2ZHJ2U2Ty5XZFwVJXiShSZaWlrIrrriCrV27dkDX/Pnz2dq1axnjjDCpYJS9wUYsaM00TWmn8bNOltGkr2ugRpPq6moupSSxWGyRLe/7Os0DAOTk5JDLL7+c24QXvX9+7nOfU3Jzc0mq5H0yiDstLe3slpaWaQlRIpzAtY+LFElkxoKu62e8YWTQPrxDwYQJEwghxFqyZElrqqoCEUKoEALxePxsJI5shU1gIKUk7733XuYANHeam5sb/+Y3v7m7l6/YiFl4B+sPtnHjRv1UhP0EKJxzoWna28AHrgzl5eVJN4bmzs7Od+y+T1UgA7q6uvDUU0/Btk6MyATtrXzYvuAbXC4XbCvKsNthp7gju3fvvpQxJu0+GzGsWLFCAMDtt9/+VG5uLpCwuo/KYrdPA2CvF2vDhg0Z999//8s/+MEPylRVtQghcjh+vYNJkUUgP0R7ibRplyQgkoJIBiIVAAoEYRCKlrI+GGp/j8W0ZP18wv6PJMisZCBSBaRmd7hIXERA2hcgoRDJKyoq+Msvvxy/+eab+UCuv/71r7Gbb76Zh0QgLlQrZeIzOVaEkH/yIVyzZk1vmT0ii6iwsFCTUnqklGn2z8Fc+kC3Vk3TZDQaPdseU9LnoAKEMRa+7LLLGgFgz549svfPT3ziEzWxWKzLlv0pS0XZ0NAgf/zjH4vefX86SdjYXntDa9NYrbSW5FV9mCZOeUWj0RFLojLY+45q73LO16Wlpf1Ld3c3GS7xTR6r19XVkSeeeGIygD1r1qxhSPg/jVdV9eJktOspiLoghDC3210NgC5ZsoRWV1ebp3tS2WWSLSllztlnn73UDjyip1I2EqfykmRnZ5OCgoIDADB37lx5gvXDuOyyy4JHjhxJaSBDJBLB9OnTP7Vp06bHBxPIMBRompb0f33r+eeft4LBIEuR8kSFEGhsbFxuWVY6ISSYLOs8Eu1IKiHXX3/9vt/97nc7GhoaFiHh1sBGWXgpqqrK5uZm78MPP7xm9erVac8///xPCCHdpaWlzHa/GCEtO0F2BT4wPAIAk9Kmwom/iSQ1JsSx7w4ZH+5lKiUIZMKPxjboSxwnlQTg0HRt3NYNG5YeaWxk6e5sbipqolA5zOPEXwUARYECCyoURINRZcKEKdZP7r932tub3ktGB57JHafEYjG8/PLLd7z77ru3WZY14DzmhBDOGGMLFy6sIoSU3nTTTadcT7a8F7t27ZpzxRVXZKGfOAL7RIgKIZqWL1++w5YpvQ0cmDx5cv3MmTM7mpubs20DBxmmrAAAHo1GWX5+/lUA9tqFepxl+TFA0kiQkZHBGWNSSmkOgmjytLQ03HDDDWNCGIwK4V24cKGsqqrC9ddff3j9+vXR7u5uHcPPgkAAWJRSz+bNmxcD2FNTU0MB4Fe/+pXW2Njo7mcQpa7rmDx58j5CiFlaWuoeC4Q3mSng/vvvV/x+f94JnOCUhNfn87V98YtfNL70pS9hzZo1H8o4QAhBdnb2XinlJ1KtXb377rvqaJzK19TUcABk9erVh/Py8g7W1tYWE0K4XYgCw5xHwu/3T/rTn/40F8DmiooKhhH0rS0tLSWEEPMnP/lJ+fbt25/p7OwEpXRUAzyklLAsi1BKZUtLC3/99df/9frrr1+9e/fuy+bPn99SVlamlJeXW6mcK8cD6UAA8oERgBABEAmLEZCkVZLbdFcCmqTQLQMA6N2ly5T7vrbannArgBUAsCLZcdKpDvdhMJvQCgBgAgIChABUkISrA0kIYpv0Mkl0bN+5/6LPfOmrm6UwISmDpBQUHDQpsmVSLUkMIyEABIFCNXT39ICEDDBCFQ5+RvedlBJbt271APAM5fvxeDyHEHI8oPpkmDdvHgGAv//97wWc8ywkSnnTU8nUpJxYsGCBp76+np6s1LppmuS6667D3r17UylXpF1iOBMAQqGQ48T7MRIj8Xgc9fX1P83JybnLLm4ke8v25JWco73/X1VVVFZWzjxu7/ioE96NGzcKAPj0pz/9/tSpUzuam5snYZgR8UmB4Pf7sW/fvllSSjJz5kxiL8ZV8XicIVFh7VSEiDLG4PP5KgFg7ty5HAAsyxqxtB4DcWkoLS0lFRUV4JyvDAaD6KcNkFJKSim6u7s3E0I6kDgiP77TlJSUkKqqKhw6dOgNn8/3r/Y9U9EWYhf/WCKlHE8IaRuIZXSwwveEVGCMUmpefvnlL2qaVmyaZsoC8FpaWrB169ZLAGzuK89kKuZGRUWFKCsroz/84Q+fW7duXXVnZ+diSikXQoy2lTdZmU2JxWLmc889N//w4cPrH3744Su/8IUvNNjyYVCkt/f4khP+kRCAMmFYPH5yKyGT3+HyuAmtN0E2CYGePo6ho1v834rN0f9bsTmpHp50aiYsZyV0xYoVWLFijVixYgWpqqr6SEaM93XKQQigSIATCgkVUlBIKWz7rnUKnc5CT1eb7OlqG+pEJ4wgmSMrOdM+ZBuVJ2yUAx2X0T7utU8Ih9IPHADTdd0cgCwAADQ0NMxqb2+XfckYe6wlYwx+v/81XdeTuXf5h7tJsRYtWvSCoiizLMtKSXYeQgiJxWKIx+Nn2XKeD0K+fqQwkpXWxqhLA5FSoq2tLR9A/jDX1GlVlEazd2ksFpMrV67cv2/fvklIjZMXsSwLpmlenCRattWxKBaLnfIIyhYcJD8/H6tXr679+9//jnnz5o2JmTV37lwCAG+//XaBHRhg9GfFlFJi+fLlnieeeOKfBMyKFStQVVWFO++80/vjH/8YwWAQqXAFSE7cSCRS8L//+78MgFyzZg3FCGa3KCsrQ3l5OVauXPludXW16OjoSE0EHiHSNE28//7750kp6ShYCaWtmFj33Xff/6mvr3+mqalJpsq/fYgbu0oIsWpqaub9/Oc/37Bu3bpvX3311c8OwL2BSFlGgHkEKMVZZ51FqG32E8m2nJDJiEGCKgBjEqoUyEt3Y0p+DlwkDsl0WBJo8wfQHTEhCFNiliVnF3m+8psf/2zWgsl5h8xIF1EZF+nZE6BmjDdUxf2kWnSBBaCGqZohhEB5eZUoL69KkmJRUlKibN363sfKKiUlEAcAyQEIeFWKvDQNXsZgSYLccT7kZPjg1oGMNBUuTQG1YoDbSw40BsjRlh6olKAgKwMMAiCAJQi6/AG0d0ZgSIp0F0M8LtAWNBHlBJwAHAIQJ4nZIomgOApAyoSlmSTlcfKFxxiScSGDFSkAyEC+m8wuFAwGL7Isq0+DQVI513UdBQUFTYZhwHbFO74+77jjDvLggw9i0aJF0f379yMYDIoUyUhipyZblJaWlhxcgjO86IeDwe2TfQVZ9+PmQMeC8jNqhHfJkiWMEGLeeOON73o8nlWRSCSpnQ5rEUopUVtbmy+lzCaE9Oi6Dl3Xr4xGo6CUnqqTBRJ+UPtuv/32w5/97Gdpbm6uGAtaaXl5uZRSkgsuuGCOTU77myjSPkLY2EdbMWXKlA2hUKgdwDikoKiG/SzR2toqjx49OhdAU01NzYgSijVr1vDy8nJ897vfrXr00UfNjo4OPenSMcxbM845AoFACYAMAP7+rdUnk/UEA81FVF5ebpWWlrK777573VtvvVX57LPPrpBS8mRE9MjPQfKhsZRSQkihUAl+8ODBKT/96c+eefHF16+66qpVL5aUlCiVlZUcAFmzZg3mzashfn8W/cpXHuQABCHlx1929py5XEgJSAkPAFVnUFyArmtw6W4Ii4NRDl3XoCkUCkz43CqWnj0ZnzgrG4QZaOqO4vn176O+k8FkKhSABJv3+574yx+uaVk0CSWLpyHDq0EGDyHMVHRFot/zHXoNO2sa95ffeUPPlOlndTU07X3p0muvMnPy5707ffqCWkKI36V5TEKSmQrFGbtX37FkCb31v68mt932Z3KyeUgBaCqBS2dwu1S4dBW6IlA4DrhoUSEuWDQFEzQJacYBRQEHgYtReBUOoVFs2h/AwSNNyHarUEQUuWkWvnbDPEzMiCNmcnTHAMNiUHgUjCqICAt1bRzPbWjB3qYgOFEQjxPEDI6YEUcsZoJICSoF4hYQkx+Ws8x2ZbG9WHCyTK+kb1kkz9TBtIv2KAsXLsxNVtTsx8JLCCEoLi4+BgA+n+9DH96/f78EgKKiohr7Pik5NUq+04EDB0QwGPQSQsIOBfx4ob9Ue2eCNV8ZyqQfCqZNmyaqq6uRl5f3dtLClQKNg9rWqVkVFRXZALqi0SibOXOmr/dGfgoLG4qLi3vsymQ0eZx0ul0aAAhFUeS55557vhCi3xQ1UkpkZmYiEolsBT5wYehNoAHg0ksv7ZwwYYLs6upKiVZuT36TUqo1NzefB2B90jrdj8VkcEz0hCwN9rzxFxYW7ti3b99SOygjFX68vKurK+Pee+9dBuClXgGQfWiz8rglLbFls0T2ATsRRn+jPXfuXEkIkS+//PKXa2pq3tm/f/84xtgopPyhx5dBshVCJCx4AmBMAd+0aSO569vf+Mu999571nf//d9bTpK5hB+fB/Ejs9DZPqXuQA0pu/fXGdPchZg03ksKclTE4MH7B4/BHzQgbEujpBSEcEBYEEIgGCd45Z3t0OJFuOicAkzKlLj+onlY99ZB7GvtQZzqoJpX7mroEgcbGmXN3v249colKMhQYFgmZKSH9Rx7D3k0Y3ao4QD+/OqL8GVnXLHnwA5wnoFxOUVtf/jVmmfu/b+/L6w71gECSWDnLsDx2CrRpz5zOqPCE2ttDVmzBrS8vNx6sLrafHBlNcZlZcepFGCMQFUYdI3C61aR5mXwuRWoigQ34rC4BcoYjJiFrdsPwwhHcNNFM5CfriIU6obCdFCqweIcVozizardaO4ANLcPppDYVd+GR5+L4XNXzUWuLwYfo2BuL3RJAU4gSRxF2T40NaWhvrUNVPeBaICkCkypwTBj8KhATpoHea4oRDSE1ghDQxfQ4BfoiSX4Ku0lnGXSx5uwxJzpo/8ptRSa0GQSfhxnyDG6TV4FgDSXy3VBMkC5n/2H6boud+zYsR5IZH3pLe+rqqqETUzf8nq9CIVCKQvuBcBdLtfExx9//EIAr6xdu5befPPNPJXyPsV76ccOgUDgI1vdLhWcdNQsvMnMAZdffvmB9evXk0OHDg07U4O9mHhzczM9ePDgeQAOvfnmm2cTQmYnrbinsgi4XC6YpvmiYRhkxYoVI3oUP1DYEbvSsqxJM2bMGKgllng8Hnz2s58l69atO+7C0HtC2DlByPjx49t37dqVlyKrKADQSCSCLVu2eCmlx8n1SJsmCSHGLbfc8pSqqkvj8XhK/HgJIdLv95MdO3asIoS81F+ZYUjxQeIVmUgABSISAVmggJQQ/fDw8vJyUVZWplxxxRWHfvazn/37b3/720eamppMSikZGV+nDxR0gg+MYuR4OBIBKIWkklFFiEMH9ub99y/ve/MnP/1/K37wg2+FAEx58skHuceyZmZlassigY5ZG58qXxLubMxPd6vucKALVy7RIa08aCoIYQRHm6Ng8QCMsAXOVGhuBVCsxFOZAlgU0pIQRMVz247AlMAnL5yG2RNCSLuqGBv3dOKN7fUI8yghHi+zuA/VhzphrduCkvOmYnJ+DnJcPpjxIDQ1KK5ani93Nu5Dc0eXDPiDECKmHBZb8vbuGn/H+CwOlWoIBi3aE+SIWxKJbqYnH9/TL8zpmjUrKCEkmedLuN0e7H3/7bn7979/9X/86D/mtbsiMs3joxoVUJREHRMCAcgYpAUwRiEhYUmBcAwwozo2vteNVn8NPr16PhbmpUEaAcSlBaHoMEMEPpcOVQ/CUiIwYxJeLQfb6sKIvFCDz14+C3OyBaKBNgTdmdBVBS7ugeQSU/IpPEQiAgUcMVAOEKZAUQCLG+gJm8jQCYqn+7BEESCmhZ6wgqZuiQN+DTsbTESjccQtCVPamSSERJLrCiHoydLmmaalMJY4GYHUAMTOiM06qUQ9/PDDObW1teQDY3XfBo6JEyeSn/70p/oLL7xwsj0E5eXlePTRR/VFixbJ1tZWkkpXqe7ubvLwww8TAH0G4zlwcMZbeIcDO3MAueGGG1q/973v7QVQ3BcpHQS4lJLt3bt3AQA89NBDmR0dHQoAcYqCE5BSEpfLJZctW3bArkw2JgbDdgkQf/7znwuklPn99Y8tHVk0Gm0/++yzK20SxU9orwSgEELMOXPmvKxp2jzDMFISyEAppaZpoqCg4HqXy/VD201lRLF27Vp58803Y/ny5RvefPNN3traSlMk0Ilpmjhy5Mj5Qoh+K9K53Ax5uZnggqOrK4holEPaJDjhkzgwvlpeXm6VlJQoP/jBD/567bXX5rz55pu/CgaDJqVUtS38KWgbOcFkmQgOSwQNJZKEESEhJQc4h+SADtDcdE0U5bvmbH3r0c0/+Ndqq7PNP6OlsRFExJCTqcOMdsM0DXAOmIbBfW4NkCaDtKBRAp+mwiAWcgp0pOdnorUtiu6AAWmwxDMpASESmkIhIRAVGl7dfAQibuCalZMwIUvghvPyMa3Qhde31OFQSwQGEzA0DdV1BAcbD6Mo9wAuWZKPORNcULmguZqGL18xD2tf3o8mvwqpK1JnBng0xBVhsXFpCslJcyNmEPSELfh7IugOW8f7iRy3eyd14NHTg6WUpLKykrX//vfy5ooKblv/hF32emrF3/5w2bub3/tMedl3l/i76qGgG/nZKiQ3EqJCSkgBSEogZMIKphANjHEwJgGXAmkxmFxBTV0Ef39uO3qWTcX8Gbnw6BzMCsHjopg7LQ/bav2IQgd0DZYRBYeCdw8F0RnYjq9ePgfz8z2wYkFYQgNTsyGMECYXujAx142aLg7CGHjcBIGEQhVIALGYiUNNQChg4sIZCrJZHLoPyBrvQqiWIyB0CKEjHJeIxASCYROxuIWQkUhlp7rVkJ16i0mAANUJ86+qHldPFAiYZ8jmW1ZWxsrLy63u7u5LFUXxIHGipPQxPwQhhHZ1de0466yzagHQE/OG98q9XmcHMi+3i/SkwrVBhkIhTJ8+/VpCyMsVFRVOpgYHH13CO5zjieRxNCEktHr16qYDBw4Uwy4PO5wNnVLKIpEIOjs7z5VSkjvvvPOqWCyGU5FF27rJfD6fNWnSpCoAqKqq4l//+tcpkHBpGGmNvj9s3bq1qLm5WfZnsk+mnJk+fTqdOXPmKc0aJSUlqKqqwqWXXqrX19fDMIxUBa4BAHbs2CFGMnK1N26++WYBAHfddVf1n/70p+bW1taJNjEYslO8HS3O7EjUJZs3b54EoC6ZI7P3/BdSQFEpJhRmgYDDsgxMHO+Cqujo6gyjoycOk0sQKiEHqFJUVVXxkpISZf369fd96lOfWv2Pf/zj8ng8blJKh5Ty7WRjSyABIpFYhgRSSCRcbRP6kZcBk/PTMa1oHIryvJg4zosFxTPopuoa8fqWvVMa9h+EEQ1CgkJze0TdESEIA2GMEkhCJMAooqBEghJASAmOGAgBvB4dBePdGD9OgsoIujooJCWwiABTAQ4OImLwKBq4JxMvbG9GRyyA0ounY2aOggtnjENRJsN7+xqxeU8HjgUkDEYRjUv4j8ZxtPEI5k3JwmXLJmNyZgzn5kqkXTYXD75Si9qARRRNBSyuEKmAgkBSCZcK6DkKsjI86OoR6OqOIRyxEkKDSHyQrfqDw5+RiKCWUpKKigpaUVEBO/LdAgDd5cW+9/ef/c6WZy//f7/83ld37Ng2sa2lSe1uaYJhxaBQaSmMMgoQLgFBWWI8KYGwrdaCEwhLgFABKUwQKqBQFZIYQBzYWxfEwfrtmDerEBctyMfS6T54fRYWzyvA7gN+bKkNAC4NHFEokkHTfdjbFsMfXjyI79x0LmbkKYhxCZPq0NwMGQrB+Ysm4PArh2BIDxSmwuKA4ARSquAWhVAomkNB1HcIZE3ygXATIqIi2hMEFypUhSFd0ZDmVZGb44JlcnR1RYmLGTLQ0bxUSnlYd3vrSSwCkHNMAASmITmHBUClMD8kZ8fy8W6yWM+TTz7J+qoKeoKBAxMmTAhQSiN9kFhCKTVXrVpl1dXVwa5umhJZL6XE+++/n/NxOjY/EYZhjFjhCQcj22fK6L8fAed8ncvlujQVx9HJEsPt7e3FHo9Hzp07d5xpmn2RRCmEIDk5OY133HFH+Ctf+QqRUo6J45lkxK5lWZfbEb68H0usRKKu+r4kwZcJx7APfShZY92yrPVSyq8jNWlqjrMBTdNm7ty5c/HcuXO3rV27lvXn1zVcjlBaWsp0XTcvvfTSTfv27SvlnAsp5bAqhNk/eWdnp/qPf/xjOYC6E5OrU5q4xuV6YPIYAt0hZPgIPLoLHs1C3pQ09EQ8OHwsiJ6QBS4tyTmnV951pfLSr18SfViNZWVlJSeEsIcffvj6zs7O51999dVL4/G4RQhRBly97HhVquS/P7DqJgLJku6NEl6NYWJeBsaPz8akPB/OKZ6IonFueHQJt2Yh0wXoqolX2+ppLGoKPTMdWRkKlUJBNGZSxiSVJGELZZSBUZpIjG1yJNwVCDgVIJIiGpGoPdQMj5chf1wO8rwmjnWG0B2TgGC2RVUDJQokNUA1DTVHTPw9cgCXnT8Vi4syMT6N46rzJmLelCl47LXd2Nfmh6Q6ONXRbnqxYV8I6enHMO2CHFiGgelFPvzLtZPwxBuHsb8xClNxg0iR8K9ORkVZEoqUyMtUkZueAX8gjuaOCMKGAChA5PGivCm18yZJ7u9+9ztiuysk/aG9DXsrb92zbcvixmNHV/7uZ7fN9rfXk67OVpimCW4JS3JCNaJQIjTFNAFFI2CaBAOFaZiwzAQHhAQURQVVkSgwIVRIIQEFIITDk+6Fy5UDAYZ9rUEca3kfbR0TsfrcPOS5Fdx4yTR0RrehpiUEpqZBVRUwaYHqOmrbo6ioOohvXj8TWV4GaASMuiH9Pbiw2IvO9gK8uK0DhqKDUp7IqSwYhKSwTAOqxrCnzYLfpNAZBTcN+GMqABcsK6EwSWmCwIRGKQrHe2nc6pa/++//+Pn6Zx783lsV5U0LFsxvka68/+ctXPacljW+w+KKoJRAUAIqTjzLwJgMaauqqhKKoqCgoOD6WCx2PAi7P0V25syZoW3btqGvfY4QAq/Xu5MQclGycMBwSVry/YLB4EwppY8QEhnJIj0OHJxWC+9wkfQvWrVqVcuuXbtka2vrsLUamxjKgwcPkkgkMrOkpGSlZVmnrLDGOReMMerz+bYTQgJIHPdba9euPe1WgaqqKkgpyezZs9W+hFmvtgtN02gsFttECLFKSkoUewP9EJL+09nZ2UfGjRtHGhoaQCk9McftkPfvUCik//rXv9aA0fHramtrI4ZhYNKkSS9pmlYaiUSGrRon/Xij0Sjq6uqu0TTtf5OKQhIm58SXpoMpJoRpYlXJEgQ6m4B4FD5NRTgYQabHhblTM1HX4Ee2W1EoY0IKESe/SSgI9hoQJzt5KCsrk4SQqJTy6k9ccdW61998/VLTMCxKqSJF0l0isXlLAhB6vDCvTXIS/ppCSkDwD+3yLo3B49bg82pw6QrGZ3owoygXjEh0+ztQ3xDHOVPmwkUFhFShWDEQGsE1VyxCc+AderC1AxFDAwEFpYngPG7EYUkKpmrQVQpLGOC2FZHHTaiSQyoJSzdzqYjEgdr6Tiw6Oxc3LpqEnTsPY2+zhYjFoBCBmFBBrAg0KUCJDwda4zjywvu4YNY4rFo8CwVeCzMLOD595Rz878t7cLDJAKgKoZiIMYHDzd3oCfngclN4WBzzJ1JkXjkLDz69G7vbY2BuFVIYoEIBEQqEkJCKAONRWALwprkw3ZOFnu4YmjvDMKSEYIlyxyoA1Rr2HCNr1qxhJ5Bcz8G9ey/Y8d7rN/z23m9cZobbZ2QpYUxyd2Lm3Ci8zMV110ximIJ0hEzl/foo3t3eheYeQBAOCQorRgFqQlEkdE2HsCgMw4TCOCgDDEEgJIXKVDuQV0XYkOC8Bx6XC560DHQHBN45EIQRj+HK8yZjnDuGT62ahCffbsd7NVFENBe8qgUPYyC6G+8daMazGxmuO68QmmbApaZBEg1uLYxPXjwNWZlZqNx5AA1dAqbigRE3QQmHKnWYcQ/8loXOaBxSFRBUQIUOxhlACLjgoEwBpYARN2GKGIiLkYP7a0Tjvh0Z7fveybjpuguKZ82au7L+1Z9uJvse25OnB5UGISGEJFBgl6iWUMAAqJAQkDDw4SzRIyfnB7qvmaZJ5s2blzmQfUdKKd1uN/bu3bvWNM1/ClDudaJHqqqq0NraWuXz+b4eDAZlKqyHhBBqu1ktCAaDbgAhDDPbjwMHH1nCm/QvnTlz5huU0jAAH1JTcU243e6CNWvWzNu5c2fMJoN9CqPJkyfvfOedd/7pbyOZpaG/zdDeCF3Z2dmr7Yhd1p8biaIouPTSS/X33nvvlJ9Zs2YNysvL8Z3vfCf+1FNPRQC4U3XEBUB2dXVBVdVzAWxOWqkH8L0hIxmZvHLlynfWr1+P2tpalqKKQtQ0TTQ2Ni5XVRUn5p814zFLd6kwjBC+UHoDvnHH51B3YBdef/E51B8+jHTmRksoBo9XYxmzM8B4y/kPP/iLJ2fOX7L5gqWX/C8h5Fh5eTlKS0vZ2rWlAIDKyj3H+2tF+zw5b22ZRgixpJTXf7L0xudfevHlFdFIlBMoTEpiB1kJQPKExe5D5qvE67ookObTUVCQg/lzpgKwcODwYbg9HhAiwCAQM03sPVIHKizEmBt1Hc04r3gyzpmZhWA0DkbSQATHlDw3vv3pC7G5+hAa2sOIGSbiJofFBTwuHwyTozNsoisYRTxOQBQXOEm4T0iWCNyzTAkmBNwuFeMmFCFoKJCxCK5bNgPTjgVQ09CDxrYu+A0OlWkABOJmDAISpvBh/fYw9tZWY1lxOs4tzkd+ehpuWF6IJ7c0o+5oDACFQVU0dgoc65GYn8UAg0JyoCiL40s3zsc/Xm/AnqYoqMuDWNhCLG7AggCjFDpTIBUBiwho0sTELBWZaenoDplobY8iBkAwijgNMynL6CB1OlJWVkaAymTwmSWl1FqO7btg3XNP3vqtO266KtDSXtjZWY9gpA2Ccz4hK0POmZxOJ433kqnj05lPo8hN55iYSbGw0ItlM3JQuacT7+xsQzBOQRSKuCEgiAkhOAg88HjdEDIAXRDoqgZLlaAiClgUXGiIm1FEYSEQCEPQIBSmoiEQRUNjHHFLx+oFbhSoBm65eBqkdQzb6kIwOAO3BIhLhQUXXnu3FfMnp2H2xBwIKwbp9SJuKTCiAXzi3Gwsmb4Az1d3YP37bbCYCpUwECYRN6KQpoSLuSAtAalK6LoKbhgglEBRFJiGCSEFdFWBpqgI8xiEdNGoocttR4Kye+3L8pMXHiVLF0xdFg6SZf9152y8tj0HL77VgH313TC4hEIYJCMg4FCEhJWYlvaJQtJ6L/ukvUk/6kHuUfyEnyeTg5QQIuLx+EzG2FlIpJek/cmw9PR0XHfddWp1dfU/BSj3ko+oqqrC5z//eU95eXkqc68DgGxoaLD+8pe/5AJoX7NmTZ+aw8fZ9WEo6J2VyEH/CuWYdmlIHq3ceOON4f/+7/8ONDc3+4ZrabTvSVtbW0U4HP6qqqqTex+/nORIiOTm5mLixImbgQ+CoMbKAFZWVvqOHj3qGqCwoIQQeezYsWd6E8FTCG06fvz4/ePHj98FYKkQImWBDEIItLe3Lx5FxUkAILfcckvDr371q121tbUL7PRkw3XVoABEc3Nz/kMPPbT4lltu2SalpCtWrABAMGPy+LSWpn3I0HV88poroBKB2TOmIfP6a/G/jzwMbpkwiYWQBOJCw76jR/SjjzxwY/a4cTeOH1/4/V/e9x/P/tvdP/4JIeQwIRV9bpaEkJA3LWPlN77+9VcfevCBS0OhkKAEFKDITHMhJ8OLdI8LXpeGrDQd+QXZyM3ORHa6G+leBXlZ6chK88CT5kZjRzvWvRrAocZOBOMCIVNA0bxgigIiTLiYAsgoTCFAVQ90ziCNGMLhDkjEkab7cNX5M8CMbhhcwDA4TNOAQhNFBqJUQX2LhXfeb8HBxgi6YwaihCKk+eAmHBoxAQNg7iwYQYbOw82odxu4tqQIqxd5UTLHjfcbc1G5/QiOtvfAVNIgqAuqNKEKA6AEDQGgaWs3djfGcdWiQhQXeHHjBUVYx4+gpkNCsnREYwF0dRJkzp8AwzBBiUQ81oYJGQxfuW4G1q5vwJa9PVA8Hkg9AEVyaKYOzl2gCCFLNwGvF6G4gK4YOH+yBzMnzMBLm2oRFRIdmNNNyEXigTuWqGvXlqK0dO1J3VSSLgt79uwh5eXllp29REgpx299++Xrf3ffD7+x6/2t8+tq9yDS2ggIKojLI01dJ0IIdrgliH2NfhBVRV5OGmaOV3HBjAwsmpqJDJfArIIgctO9KMqahGc2N+JoIACvJx2WlSByDAKwYpg7JRs3LMmGxgQEKARPZKUIRWLYWd+Ndw6G0RrSoHMLGo/DUnSYQuD16gbkpE/E0kkaMmkPLpiXiQNtIcQsAmkKCNMCgYquqETl1nbMmJiHEA/C7DHw+pajqN7bgkuWzsBFZ03ArSU6MnQTT21sQU/MC5cmoagmTAKEuAVVqiAxAsINKC6AEIH0NBUejxcBfwf8kTCkko5M5oGQcXAXSEQwsqdOQdBfCzCTnz9zIuZkMjb36om4bUU+duztwd9frMU7+3oQtOyTMoUkAvqOV/gbmJ3XJqaDjQ9gdlxARn/y/q677mLt7e0u24DbZ7phACwWi8Xz8/M3JQ/5TnX4BwBZWVnro9FoN4AM2/93uNZYAsBijLkMw1gFoCYpMx0K9rGAGMZJATndVdZGnfAmMwYAiHDO31AU5TM8wXaH/R5SSrp3797VdsBaX/l3qaIowc985jNH/uu//gt79uwZEypoMmL3wIEDqxhjmegnYjdJ3vPy8si5557r/9vf/tb/YCsKlixZ4lq3bh1SlaqGEEIsy8LOnTvTR9mfi1JKozfccMOGHTt2LOCcD5vwJotp+P1+19NPP30OgG0rVqygVVVVgjEFl626+KYtb72Ea69cTSbljYMVjSIW7kZ2ViYuW1WCN157GVluBWacwW8piEtAI+D1dQdx5NDBrF2793w+HI7dVvnmM29MzkkzPNQEUZgEIdAUBm5ZCEdC4IYJzmM0Egwq2ZmZBRdO/RIJdHcShSUKJmRlpsHn1eBxqfC5XQAhoJxDJRKKkji25pYJ0zQRM/yYNTEHX/r0DThQ34r2nii2vLcNh+ubYQkJlQpIk2PBjEmYO2MyTCvhA6poCnxUhxWLwoh2I2wK6BoDURIFIzTpAjdiYEYcGRTIn+bFnMkzcKQ9htpjYeyr7cHh1jjilgDVfRA6EI770dPdDAYXwDLxfm0Yc3MUzMp340Ivw7yJC/Hi5sOo2teBGMuAsKuugViIcwVCqNh/LIZozz5cMC8HZ0/xYuU5k9DyzjGE/d3Iz+TISwc6OtoQsgRUVUGWxw03icOjBnHLZRNgWRFU7e+B4vNBWFEQCZhEINPNkMZMNIe6QD3ZcAsdDZ0hzJjix1//fT4aWqlcJJ78tpTy54RoR/FgdZI/0FMomEmXBaW+/r2iTVWb7vr2nZ++/fCB3dnNx+pgxoLC5fUJ4h7HGDgFTQSZaSBwaQyQDHFJ0dnWg67WOHbVHMOU/DScN28cLijOQVG6icsWKJgyYS7Wvrkfu+ojoMwFSl2QgiMSDiAadWHixDQUeCWIZYGDQDIKCReWzM9H8f4Q/v7KfjT7CWLMA9OUkHCjS1hYt7Edk67MwdRshqIMimw3R4Ofwad7ELfi4NKCUFRUHzJwRZvAWQuLgLgKj1dHiGVi7YZjaGrtwo1LcnDJ/HS409KxoboBRxosxKQHxCdAXba/twHE4gaIIHDrDD09AUiuYVxOJvLGEzS3dCAUkIl5xACXqYDDQmssghffrGWz8jOR71ZgdceRq8Vw5TnpOGvO2TjYFsEbW5rw3JvNONZDABIDofigqls/BX0YYyQvL+9gT0/PHq/X6x1E7lcRi8VMxtjWpFX0xA+UlJTQqqoqkZOTszIQCMBWiFh/8n7cuHHxa665ps5W/OUpDAISAEpLS7t/8pOfEL/fTyilcrgubMn9IhwO48knn5S2gcahgWMMI2hVH1a1tNNVSfS0EV57oYMQIr/+9a837dixQ6YiK0KyE1966SVha+R9Et6JEyf6ly5duq8voTFCDO2Uf0sKjkcffVR0d3eTAUxcCYAwxrrvuOOO7m9961v9zjchBDwezw5CyFkpVGKoEALZ2dkrAXgBhEaD+JaVlZHy8nLMmTPntcrKyq/aBTVSglgshs7OzmullH9O+NYC5eUWZk0bj1/8+N+xYOYcUABE0eBLy0I00IaiKUXIzk5HV+cxUEtHujsbQlUgiGDpGXngFpMuXRNPr31EDTfvWn33V26Hh3BQw4RlWeju6UFjYzPq6xvg93cCPIrcnEzk5mRhyZQiMJmHWCQKQIdlClhWHEYghliMQ6ouuBUDgnHEpQTVPOixJNr9YYSDIUQPt6G+sQWUqnDpLswtzEKOi2HStGmYkJcNKmKYXpCDHF/iKJmpChThhWFyCBmDokSg6x6A+RAKhiCkgKooUBQPiFQQjUUhYmEwSjAzg2BGjgclxS40Nsew5ZAf246F4Y+pYFKDqlKEmYEcnaKhieOhV1px44qpWDRFRYEngusvnIm0NC9e31aPsOUGVBekkFCkCSJMSElQF1DRtC2IvceCuGjJDNxeMgNHj9SicIIPRcUF0JjAOJXC5InANMsAGOPI9nThlqumIWzW4d2DIVDNDUk5BAnBkhzz5s1AVocfuw+3IWapkC4PNmw8hkUZLrpqeaE0mp/7SsMrmz+98/m73wmpxfcvX/35jaqqBkAouJUo7iCFAOeWdnDnlsU73t9Y+u07b7jm0KEDhaYR9Ha1dYFIwhUQQpiXakSnbp1CGN0wTQHO3YhJgpi0AMUFr86QrhMYhoqIoNjeAuxoPoaqrY343GUzcd6cLMzLNfC1K+biz2/W4r097bBUBYaQYJoHe+v8eH5DPT59yWy4eScsCHCigMEEMcJYXqSDX5CPRza0oT6sQmMAkRJSutHU3YXnN3fiuosnIz/ThYvnTcVzb9XCsBQwlYJKCUYIumIGth6uR25+DGrcwMypBdi4rwfNHQQvbPHDIyxcvKgASyYC8wpnYevBNryzuxMtHQLBkAtE08B0C5qbQVoUlmkBgqDLH0MoZKKowIvVS2fjwJE2VB/uQJS6kEUl0jSKEMnAvvog/rh2J754y0LkejmEpcI0DaQRYNl44Pybp+OyC2fhF397D7v3WYjGLAgq7AIVCV/4U5h4ua7rymc/+9l/3Hvvvf852H3Ksiy8/PLLOJUlNhQKEQDYsWPH5FOR4pORhfz8/FB+fj7tfWJ6ilNPAoCnpaU1IVE9MhUWXhBCSDQaRVFR0Y2bNm36ra3cfaygquqY9ltONakkhEhCCJk1a1Z9fn5+ZzweJ5TSgT6EqKoqm5ubZx84cMCTqhoAQ23jqBPeZCCQlPKFnJycf29ubqYpHOg+c7JKKQVjjAoh3oxEItSuYmaNhUlaVVUlKaUoKiq6buPGjf1G7CYrjHHO93s8niM4SU7GExQNUlVVhWAwuDk9Pf1zPT09MpWLq7a2lrzwwgtqUjiPNJJlhn/605++/dRTTxldXV3uVCympN90S0vLcgAeAKE1a8romjWl2s6N2/SlZ88BMxQiJYElGLxeH7xeHbEegrOXLIa/qxs9rWG4iQnhciFkcvQEY1BVRmgswOYUZclpeZqIdTZIqBR1zUG8vWkr9h7Yj86uILp6wjC5hDQsTC4cT3xuQSaMT6MLi6dgXLYHhqkize3DuEwvmClgwYCuu9AeJtiz9whihokpU6aBEobW1nbs2rcfDc1tCASCyM3LBTfjMGJhTJ0wHh5monBcOorGTQAxQ4ibJoiSDmlZ6A52ATwIt1uDm2bCjJkIhLpAJIFL0SCFASMahKpSSF0BMSgYCHg8BhGPwq1KFBd5MG3SBCzv5HizuhXv1gQQpT6oLg2hzg5IqaEzKPHXV3fj8JxsXLl0MtLdDJefnYep49x4cXMdjnT6YVI3XJoCIQEhAZMDgruwrdlC29t7cdVZM3DFecXQ9Q6AGyCcASIKJgSssAkQCcVLQeM6cjUDX7p2KtjTB7G1No6om4GAIBil2HukDecvKkSG28K7u7sQC/oQ4B78Y9sRTCnOJFPjbdwtD6Y1B9OveGbD01f8+r7fHL37zttbp04ZTyFJQyhqFu7euY1+6przMzSFzooE/WhtbkYsHoGqUe7WdCqEZJQyCA1QqIXzZmVj6ewJCHS0wB9S0B0HBAOCMYFDDV3oCAsI6oKuqNDBYcKN2m6GXz11GNeX5OO68yehINvAv3xiBlSLY+PeABTdDUYVEJqJF3Z0YNqUbFw8R0fcjABUA+UqVN0NLiWWnDUBAerG317ah5CVBqkwqHEDcZPgrVqCxlAtvnBJES4qzkRLRxpeed8PRXqgEIARBUQT2Ly/BefP9CHTHUGawnHupBgaj4XQSVx4aW8c4/KAWWkBuBlw/px0LJk9DrV1Ibyzoxm1bVF0hwkUtwdUAQihIIxAWEDYkDhQ24niSVm4/Zq5yK3chRe3dMF0U8SNKIiaDur14t3aALJeP4TPXT0TSjwEBh3MlYl4JAA9bqCjvguaaWLe1HFoaQ+huSsMQ0iAfODHeyqLQnd3tweAYhgGAwaV4peUlpb+UxxAEtXV1VxKyS666KLFA8nQIITgjDGloaHhNUppEHawdV8nqYSQ2KxZs6pUVS22LCsludeT77hnzx6fTXo+dkFrpml+rByTpZRc13XF7Xb/aNOmTf8zWMLpcrlw3XXXbdm/f/95toJ02hyVR53wJjMGfOc73+l69dVXgwB8Kaz81e9AuFwuLF68uJ4QIpYsWcKqq6vHlGa2d+/e8QNpR5LYL1q0yF1bW0v6I5nJQIZVq1ZF3n33XaRQUBEAnBCSEQgELgXwRNI9YyT7qleZ4UBubu67Bw4cKElFmeFkOrj29vaMX//61+cDeJWQchHruWVqmls9K9jWKfNzJ1PF7UV3eysisSiyM7xIS8/BlMkTUVCQie54HMf8HeAyDsHc0HwqhBGDV5O4ZNl8svLc+QwWwa5Dx/Dim29jz75DCEcMSMUFQXSAmtDTNRxp64KUwO4jndi4swWZ6RmIWVGk+1xYOGsylp01C143sKGyEq9t2gfFnYlFC+bg6LE2NLe0Yu/e/fCHwxCMAqBoaOuA5BZcbhVHG1sR6OjEoYP7MHfONCyZPxc+1QVGOZp7unCsoQ3RmAGfW4NldMCnSmR7FeRkpyEc7EIkGgRlDMIEqDRAqQlOOEwuILkHnOuIGhG4WRjF2SqKLp+OWUVdeG3rMTT1uCEoB9U4dCjoCJp47t1GtHWH8ckVc1HkI8ie5sW0omXYVteDDdUHcLg5irjigaASbgp4RRQxyXC0XeB/Ko9gb10mrl2WgQl6G6JSB3VTeLwadJ8G04zD4iYYTYM0I8hPj+IL186F+fQ+bGoMgakugKmobQ3AvSuEay6YBW5IbNnTBenWcLRdw7aaTkw7N4MRk8pJWapYtZCSV95pnrz79f2T345HIF2ec0AoGDcQiQGRqCHSvF6hK4yme9KIpGCWZcE046AskW6DEIrDR5tw4fwpuL5kOmTYgKAqJONA3EJdZy7eORjAOzV+HG70Q1Nd8GoEhmYiKFz4nzfacaw9hNtWFWBiuhull89BZ2Ab9h2LwKQ6hKJBkTl44Y1DmJozFxOyPJAGB4UCoVAQVxp8hODapZPgJgQPvlCLbsMNDwmCaWkIqB4c7urAy5uO4daVEqvPn4Ie6cL2gwHAoogaJqhbR3OHipffasVNl0+Di3dj+YxC+LsZXt7VjaZgGl7c0gDPshxk6wZIoBuKpuKs6S4UTy9AYxfBlj1BVB/sQtAU0HQPoGjgUoASCUO6sLWmHpfOc+FTF0wC4MIrOzshNAaNhmFBAfMpeGtbF86ZznHJTAVRCwgwCaa5wRUdnT3tiPUIWGoE6T4Jb1omOrsNtHWHE2ZPBSBWIoxNIFEEJVHqWEJRFAHAWrJkCamurh6UNbOPjDUEgHC5XJg9e/ZcKSXs6or9nhBeeOGFymOPPXY8t3pfJ6lVVVW47LLLXH/+859TZvVL+jOHw+ECIcR4Qkjbxy01WU5OjhoKhT5WJF9Kia6uLjUejxObNw50f6fxeFzcfPPNY0IxooMkA8N+YNIKOXfu3N1ZWVlNSGF+mETKHYlTVVgDwDRNg6IoLwLA1VdfzU92FNU7yfYoTSYCgAshJkgpFycD8fr7HmMMwWDwDUVR+tW0kxkydu7c+aplWVGbGKaqgTISiZCnn35aTTGp7TPZf0lJCSGEmFOnTn1T07S+63IOkkz39PSwLVu2lCSjZmPdPSXMCBBG3QLuDAhB4dYlXBpgGgSRUAwuyqEQCrdLAeFR+CgD4xLhWBiWEKBEh0cRiHa34smnXsavH3kCO/bVgVAPVMUHYgE+EcRlczPwb9fOxOcvnYCJGRYIoQjGGerbAmj3R7HvqB9Pv7YDT764GX9d+xoef3UHcidMx/nnLUFPwI/KjW+h8r1qNIYtWMwFhRJkeDRMzPZhal4msjUClVCA6jjS1IEnqt7H41W7UN/YCmKY0BUXFLcLm3cdwf2PvonfPvEe/vD8Tjz66n48/ur7qG+NweVKgw4OK+JHNNADM85hcgWUKdA0C5oaAmEmDKYgaFIQHsdlC3Jx1zWzMWcSIHgEAiwRlc9UCC0Lm48a+M1T1Xj7QDfiREeOK4pL53nxzU+eg5UL06EaATChgKkaOAUkEVDhQjhGUbXfj3+83YajYRdcGS4w1YWIQdARCyFkRQGugNAghEphmDoKvFF86cqpWDTBDSZMuDQDikvH7kYDe/a34hNLp+Gsmdnwui244Eb1Lj86LA3QJVFIhJ0zM5v++2cWiP/8/AJ+48rJ3MsMbpmcC7i4W88QOZlZVFGlYhGLRnmccJigKuBya9BVFYok0KmOzqCCR1/Yix31cQgqwXkQgVgUcYVixiQdt6/Ix/c/VYxPr5wGt8tCgAgoQoFbUBCPB1V7O/HAk3XY2yBQWGDi+hXTkK2rEJIgZhqwjDD2tkk8saEJce6CSg1wmBAiBjPoR6yzHVZPM86emYmSs3OhmlFwScCpAV3EoRPg/QaOpzcHoJgGbjgnF3leAS4VEJ3AjAUQjXO8tLcHL25tgGQuqKqFkgXZmD5OhWoJ1LbH8df3WlHTwSBVFfDoiBsSPqrg7AkefOGyKfjG9XOwoCgNVjwObgkolMPFAN2joTVgYs8hC15NxfUXZ2HV2enwEQnKXCCcwsWBHlC8/P4hROEFpwxcxqGZBjQJZGT7oLko3B4NHq9EpsfE9PFezCrKgctNIS1AMgqq0A/lb7DLd6Rc3ieydgCbNm2a6/f7vUj47/ZbQp4xhsLCwoODOUkNhUKvpNgSS5Dwb57wpz/9qQCAtDM1jCpOU5EGAgCzZ8/22M+Xo7nfnc6+kVJCVVUJQJaUlCRLUA7ocrvdchD+7yk1cA6L8KaSaMfjcZKbm7vdJhRytBZIQUGB+a1vfatzLGlPSYHxk5/8hPr9/qzei6uPgZZpaWlIT08/xDk/LkT7mxiPPPKInDZtmpq0GKRqwvX09IBzfh6lFOXl5aPSb0mhvmTJkteysrJ4qoQ6IYTEYjHU19evsiyLAkA4Fg1GIlHoLg1UYRAE8PmyoKgadJ2CcwPhUAQK9SIYMKGpbmiagkyPFyIiEOUUwUgMnHPs3X8Yr66vRFt7J3oCUXR0dYNbcUzM1vDpS+bilvPyMSMtjGXT0vCpkplYNEWFi/ZAIggi4nArDFTVsPH9/dhxqAkXrboKZ5+7FLsOHMI7W99He3cQHo0izy0waZwXUycWICvNi3AwiEg4BBUEmosgbIYA6YYRVrFrTz3WVr2HAy0dSFMIpozPwtUrz8UNVyzHvCnjEDXC2HSkA09t6cQD6xrxxBstOFgfAnXp8OXmgCkuyJgAMQEBDosI6GoW3FoW0nzZcOk+GBbBuDQNX75sGq5eVgyXwhCI9MASMbgJQ5onE01RDx5cfwQPvXEEh1oTQXETvAxfuGoRvnHNHMz0mYh0xxCQbigqg64lyjwzlxs7jkbxwEtHsfNYAHqaG2majkzqA5MqDBYBhISbeqGrLnBuYEIexZevn4XJuS7EohSZVIPPlYmX97TjYHsbPrGsEJkKQ1STqG2zcKS+FRpTIQ0dPCagy05aXGSwT11SxO68ZiGblqexCExmyjBVFAseF4OmuSAFhWlwWKaAFBSAAgmGiBFBwDBwoJ7i8ZcOoClGwdwugKt4ZXsLfv96Pba3xTFpnIEvXJaJr90wBToxEQMBp4BixeDS0rC90cCDL+1BbW0UxVPycdZZeXB7BbJdGsBjMISCqp2teLG6EYaSCWIBMiohLQZN9wIKhVuJYvWyApw7yw0hAIMpIAjBJRlMouLdw514d18H8tOAxdO8iDMKqrqguwk0VUKFB+s3t2JDTRhgFDmZFi67cAJyvX5AKjja7MLjVS14aEMXth6xoBhApKsHnT1RGNEgFk+iuOHiSUjzqSCcwyvi4BZHPG6AUwVPbz+GbU1xZOoUpRdMwax8hqARg1QZCAV8isT2Q534Y1U7kFMMjycDBvNASI5ML4fbpwOWBQYFBAwMcYzzScye4MHs8T5QCZgWh2TcrkaogkOBGIEtct68eQQAnn/++alSykz041+b3Lt8Ph9qa2vX95Z9/aGgoODouHHjiC3WUiXvZUtLi9y8efMEAKipqflYuTXE43EnK8UZitNCeEtKSighRBYWFu7w+XxJf9QRhZ2GizDG3p8+ffpJ65APVWsYLpICg3N+vt/vl+gjf2NvOUgpFSUlJV29hCXp44Jt1Q0YhrHTdolIlUWUCCEQCoWWDCQAI1VI+sfdddddW3NycpqQSAeUirnEAKCttW1B3b59RQDQ09m1H0yBqupUQkJQCs4BCA5KYtBUDlVJWIONuIm4aSAYbke6hyDP54GMdmFOUS7mz56FzqCBGPOCunwgmo4YCHpMjs5oFE0dXTCkAYNZ2FdzDErQwq2XTMdnr8jHxXMKUZiVBogo4rEIsnLH44orrwSN+vHKC8/iSEMDXB4PPC4ds4oKULr6YnzltpvwjS9/EXd97au47VO3oHjWbEjBYURjcGku+FwMGS6Onu4OHAsRvL6jHj1xwOPxYHKuF5csmoqbLp2HL6yeh08vm4TZBS40+P148r2j+H+vtuKJ7XEcC3FItwbVJSEhwGgOMjNnITs7Dy6XG4QQCGGA8wikFcE4JYZrlmej9MJ8LJqQh0xvBnQfgc4joFwiLNNRuceP37+wD0/u6EIIEaQxhtWLivC1G6dj8RQCGo8gFqXoDnPEOEBVCql5URdQ8cirTXhlWwMsXUIlgJdq0KgFw4whEA4iHI9D82ZAUynm5Gv45IWToNEoDA7AorCUHKzf2gBYISycloNgLISOOMORJgsCBERyCBGAiEdBwjH4rAAunEPwo0/PxOfPz0auK4o4DMQIBREWvJoCVVHBTWEHHCb8RyWhkMwFxTcOWw+FsXZ9HaIiHUebu/H4a614+s0O/PnpQ6jcEUIwBFw0IxffXD0TOXoYFmKAJDDiBELzYm+7gUef68CRlnYsPcuFcYqEsOLIysiBL8uHiO7CP14/hpc2tiFqSQgRByUClmmBSwoVAvmqidXnFCDdQyEVAoUZoJaEYBqiloo3d3ej0W9ixfxsTMmMIRwKQVUzoTIVVJHoll68sOUYao6EEO4OYnauwI0XT0IGjUEjKgI0HTvaLDz3Th32twqkZY6DLqNgJI642YXCjDiWz86CJg3EiAeBmAC3CLhw4Zhf4C8v1eCZzR3wBzluvPQsTEk3QUQMluoBpRqY4sFzbx/G/zy3GVQweHxZUJnE/EkeTJ/kAzcjkFKFCRWCApBxaEocU2YS/MvVs7Eg3wfJASFVUEJs4pv6LTKZBnPLli35bW1t/RaFsP9OMjMz8eUvf5kCQGlpaZ/fSboO3nrrrSFN08LJrS1V26mUkqSlpa0GPqgQ+nGBx+NxkuV+HAhvb340HG0xqZ3OnDlzq33cMuK+xMn3nTp1aq2iKKe0BnLOj7dztI5N9uzZwwBg9+7dM5PuDQPI0MCklLEnn3zyJQDS9pk95bGC7WMlCCFRxliNXV89pYrGoUOHXEIItS/BOli3mAEc8TBN04yCgoL37NOCYbfJfkfe3t7u/vuTFRcDgKa7qKboEEJCQIBSQNN0aJSCx7oQDbSCwgRRTbjS0xG3AM7jCAWaMHNiBq5YMgNLZxXirTdexzvv7YJgKhQrhGmuMFZMS8f50zOQRWMI+wMwTA1MpkFNz8LO1hDe2d2F8Z5x+PQ5WbjzkkLcsqwQ8wvdOG/ZeTjU2oMXKzeip7sDmS6J8ekKLjv/bHzxtk/i4mXnYNrEQozPycSE/Hyce+65uPzy1bjqE9dg0vgixINRKCyOnAwT6S4DkbDApp2NeH3HYfQYEoxI+Fgc433AlAwFF88ch09dMhFXXZiNCfkMEanh5U1d+MuTDah8vxsB6gbLdMOX40E4GkBTayO6ujsRDHXDNMMgMg7CBOIQ0KI9uGxmOr561UxcfPZ4GJyjJWyAS4E0FcjPzkGEu/HKu8fwP68exMHuLvhDXZiY5cIXry/GdeekwYcYiGSwhEQ8HALhYai6QH1Exd9fbcXTb7ejWxewtACUmA9M84G5CdweL0ypImpQGFGOS+dn4BMXFMAf6oIZD0E3TTR2urD9QDeWzB+P8W6BSCSInXVx+A0JTXGDKW6YLheCTEdcaCBcIJvGcOOyKfjPzy3HbRfnY3J6DJaIwpCAFGbiREUSWBaHJUxoqg4qAJN3wlJdqNoRwkubGhAkbnBFhc/jQl0Hxx/XN+Dvm9oQMiiunp+Ob5UuwqwCBmlFoDAKTVhQiQs7Wi088uI+MAu48oKpkEIgFicwY92gChDi2XjqzUa8vbcdIQlEokHEwkFEQiYC3SainREU+Cim52lQeRya6gbVdVAALgU46gfe3BdBbpYHn1sxAZMyOaJhC5FQDKaMAjrQFpR4fXsnojIfJBjGgvEqPn35bJw1wYCbBeH2aOi2FDy9oxW1QQVZWVnQvW5ElXQokFhVnIHpBQxBELjS0qFSBsMAFEugvkvFIxv8+NXjO+D3B/DF1XMwDmEE4xYMaPAQgTTdhberD2L/4WaEA2FEw0Fku0zcVDITk8frMOMx+AMx+CMGLDBQlobWRo6ejkbcftV0fPmSKZjosyCkAYVwqCNDbQgAeL3eq6xE8mTZz74rANDu7u4jZ5999jYAyr333kvtffOkV3l5OQWgLly4cHckEqm1fW9TZogwDANvvPGGJIT06UucCjfIsYKkkpGRkaGP1DNS4dIwEgY7QsiwimKM1DwYLEc7LRbepPb5hS98YW9BQYG0rZUjahWUUsr09HTour6ec46SkpIxo5XW1NRwKSU5evTolEgk0q//btIVYfr06bSysjJbSukbyLV169Z0KaXvkksu8aaSzFNKGQCkpaWd29jYOBWAKCsrG5W5dccdd1DTNFFcXPyKx+NJpUyX4UgYm7ZsOl9KSTRNI5ruQTAURmt7C4SIQyUUPpeGUE8rjtXtw/492xEIdiMYJjB4FiR8CAW60d3eCDcDWo81Ye++wwiFwpg2TsdNywvx1Wsm40urx+FLq7Jxz6cX4lOXT0WaFkSm5sOUyeno5m2o2t6E5yqbsKepDV49jMXTs3HVZcsR5Rw1tfXw+DzITVMxIZ3gX665CJ+6fCnyM9zQ3D5QRYERCSMWM8A0NyYWTcWixefgxhuvwTnLz4U/ShAME7g0NwI97cjMzcDBI7V4t3orTBCELIKGLgPNMYowZUinJi6flYmbzi3AFG8UPg/F/i6Jf7xeh4o3mlDf6UK7vwPhcBM0XUdaWmaC2EEBJRooVQFVBagHRiQMH2nHJ84twJ03XIBPrFiIiflp0FWKeNyEZVogTMfm/TE89HQN9jR3g+heTEjPwadXTsTXryvC7DwOacSgQAUVBMKSUKgKS83DE2+3408vH0GbmQ2q+0CIBq/mgmJGEQ/2IBqNwBImiBXBTcsn4bzpHkgViMfCMMImdh2NQFU5Lpubh/w0Dw52RLDnaDcoM2EIFQe6OB557TBe3t6N7pgXb77fhMde24YM3cItF0zEd29ZiE9fMhU+FkAoEoGUiYMbRaUgVAIyhqJxLuS5GTwuBTFVxStb69EeUrBotg+cB/8/e/8dpdlx3nfin6q68c2du6cn9gRMRBrkNMgAQQIUA0BSEiVSaaWVZVvrtez97c8mcbxWsiVTkuWVZSpQgRQBUiRFEIFEGuQ0SJNz7unc/cYbq2r/6B4KlkUSIAYgSOE555450zP9vvfWvbfqW9/neb5fMlzqicM3nj7Kf/vGLnZNJGxeEfJ/fnADF45UIW8jbE5UT0hocWgq5K77DlPrDtmwtEy9M4lIJUHsYMk4lVr+7rk59hxLmJ1NiFoxaZaTCxfj+ISezxVnD1HMIjqxQ+pIip7FcRSO4/L8znG27Z9h/SKXj9+wgv5CgpA5uXCwscAkgt0TCY8dnEa4NQpCc85Kxe3X9rK0IiCFsFDi8JThM1/ezpefmSTOi3gUCN0iw12CWy9dxIpaB7Imrqso+BbXl3iuj6OKnGxI7t66g55qyG0XLaKo2ySZnn9mcst0S/CtF44QZy6RDpicaTGkZrjtiqX0BAmVwMORika9Taee4pgC+09IvvXCHpYtzfn0/34ht50/CLFG6hxrPyU3n/nlSL366qvl1wLg7xXr1q1rL1u2rA3k27Zty5hvHPpuR1YoFOyFF15ovpOE2fc538s8z+nt7b3RGOMtZCTftRh+N97x4fwgvnRB+1b29vZOKaWeF0JcfIacYL7jLsBaK4IgyG+99daxu+++m1/+5V+2321n+jaH9n2fzZs3b1mwFJbfbad2usHh4MGD/saNG5+P4/h1eaVba1FKked5aeGzz8j9P717O3nyJL/6q79qFu7x2zJwQ0NDGuD973//1q9//eui2Ww6Z8JmWEop0zRlcnzqOqkcG0/vyqZP1ImTCQp+iLIOOo3Z++pTnDjyDKGKkY7EKZaYmDrIkRMJQUHS2yUpuHBi/25GemssHe7n2PRhKrLD9esWEZYCjIasM4dRKR2tkF6VjnJQacKHL1nGrsGMx3ZN86cvCi4c1tx4zQVs3zXOsy/soSd0GAoTzlo2wJYrL2P5UB82j4lSQ4wgSXJK5SrlUhGUj++FlIslECmXXHYxJ+cszzz3Mv29RfwwIknqEGj27TvA0t5uBgcXc2CiTaPVYPPaYXpkjpmd5tzBHuTFIfe8uJ/IVWR5hW17O9Rn9nP1Bf1ccf7I/POrLRaXXFtsnqKEAEdh3RQZepjMw+nMsa7WZnEAtUTw6CtzHKlLhOsTZBaRe+zpRCQPTeI5NVb2x5h2zMZBQ+GmFdy19SQHxiAXRdIkJbAZLTFJJBQPvCAZGz3IT75nkLWLAhpTM/hSUeoaQgYhNqkTdzK6SPjINavY+4VXsPhUqwVinSPzjM0jRZ7e3WEqMRw+FnHpqgDpOjy5bZRvPhtTLYwTFkIGl67gwVde5bPffJWffM96FtUkH7u4i/UDF/C5rYfZc3QC4wQ4ssB8T3uTnqqiK+xn//FTGM/lxJzmieeOsH5NL9ppY1OPwCZYSmzd2SbiJD9zTRerqoqfe88mPnv/fl48PEmhVsHqGCkEeycUcushrrxgNR1pObyvgRQOhhZaSQ6ecnh2Z8z7LuxG6A5pkuJXPCqlIsZ4XLiuxI6DdR7YEZMIjbIJyitTcHOiqM3O0Q7rFwds7Bd89LrF3PX4MU7UPWRqCBxFi5xHdh1n46J1bBiq0TZ1BqqWLZuG2f+tUaKOpFjwmLUFPv/UDDq33HJ+H9rmOIHDxiUFfv6GNdz1rePsPtHA+oqEgIJM6VYZ7dDnRCQ4NNbg8g1LODSR8sT+iFgEaG2IE82OYw127DvGxtXdhJVB3PYsawZdLt+0mPuePUmhWCaWFqMlqASpU6bbLl9+fJbNIzk/+/7VLFs8g0lnjRD/r/m9X7nZtS+8eTWCBUUDDfQGQXCFMQallPwephACYGJiYvHIyMh/bzQar1sDtVAo2KNHjy55I8D69TLUJ06c6FoA1v+k5MmklO+C+38KgPe1IOJNMmmWeVvc9IMf/OCx7du3X/xWyposyJ6pnp6ezsc//vHHfuqnfoo77rjjH0VErxUYP5OpASHEP9okdlrSZXZ2dvH69evLC7v/76XBC8Ds7KyYnZ3tfjtSAa8jhZLHcexs2LDh/XfffffvnHYSeqsf4E9/+tP2zjvvFNdee+2x/v7+PYcPH157JmyGFzYVdmxsbMkXPn/XRq+2Zu/cvhd2R62xdf1hYGZPHZLHDu3BSac5a9kyorhNYgRX9Xus7Bvg6OQMR05N0lMusmqwRmgihmqauUSBXsZgVxknb6PbKUFlBSUV8uK+3Ww90ESnPoHUrFzew4o+h0tWB/TUHO59/iTtjs+xhsvTO44h85RuGbF6cRfvvfZSevv6SHJFlEs0Cr8g8ItdlKv9KOGitSHLUnJhKVYGIdV85LbrOdGKGDuyD2Mkx0abBP0+/X7IydEZ1qxax/BAN8+9uJ16I+PmcxfRXa2QtFucPexQKy3n84+NcbTl4RQkRxpt/u7FURYtGaRHTmHSBD8o4fghwpWQp8RphMgEhbCEdSUayNIUX2guP6ub3nKRb+2aYP+pBJE5CHJaUrBjTHPfE4f5qVv6qZUrmChnbW/KJ64d4nMPHmfHWBs/8FHaIHIXhcIJXHaP1/nMl47xoauGuHJ9L73dFTLpIh0PlbYoFyDWKWct9/jEdSPc/eAhxtqCasVlRc0jLId0D8xwdEeb0fGIjllBRSYMdIcIOcfJWcGXth7h33zoLC5au4i/evoIOt/PT1y/nOV9hguXl6lURvj1v5nl0FyMSAMC4YKnODQ2ydrFi+kvh0w0c3KvzMGpmK6+nFpZMDnZInNcjDC42uXVPU2+WnL42JWLWFpr8su3reYvHrY8unuG0HPJ4hwcn30nOmhzkPPXDmDbMftONvC8GjrNMSLl4d11uso5t27uw5OKJG3TbLaJ8hzlF1gzXOShHRNktpcozRBRhPVcXMfn6FiHsWgpi91ZzhnKOL6qxldfaBB0eTgajJXMtCUPvXiMxTesRLlFlE3YstGnzRBfffQ4QlusL9F+Dw9un2b5cJkLVlbJyXCFZt1AyM/fsoYvbd3DY7sjhO+TqTpRJhAyRDiK6bkm/uISt162hPHGPp4/Yag4BlNwaDUth8dmWTMckmQdXN/HxHUuXNPH4eNT7B6tI4ISKInQoNOEzKS4hQLP7pliejZWH752uT7vyoGf+e1PPTvpLb74d/7FHwg+9alPfVe989cxXwnA/u7v/m5tdHRUvp5072mCY+/evTUhxC98vynuMyz9aer1evHee+/dAGxfMAKyb0d6/Qcdvu+r16g0vKPAb7PZfMtKMb/fkgZr7TumtOUHpdLw7ZICY8w3KpXKPMp762pmrRCCUqm0HYiY93V+R9yAu+++WwL8xV/8xSop5QDzNaivayAWQLRdcEJ5I8cZB/OA1Vrz5JNPVuDvnYTe6jitxyuEiAYHBx9RSp2h2mQrEOiZ5oz/8KMPbxFCRHkmm0IZ9hx4wh498jS9S3soLDuLxw/U+YM/v48H7n+aY4eOUim4LB2sMdw/r/uaRC2cICDSMFCGn7lhhOvPHyALQmRBocoRbT1LbnyOH085PBrx4vGILz55hL98+CCvHOvQExT5sfOX8aFrL2Di2F5M4xRLukL6ywFXXnIRtVoPnTgnzSyO8imVayBcJDk2rzM+tp9D+7ex86XH2f7SVjpzY0gpqFRKbD5nE1Y6pEaSCofJdk4z0cw1m3RaDQa7y6xfNcLRo7M89OIoByJBVnUxScJIpcp15wwj42nmopiOKHN8RvPAEzsIvJCeWo2iYxFpGw0k0qNQqeEFRbIFCUDf9+mu1uip9hCWamxcu4T3XLiUmuxgHA+/4lMKDVJpXjk8w4t7GpRUga7uboJKlYGS4ae3LGHLiMKks7SlxQkkXW6C055BR3By2uF/fGWUz3zxBAdOQTp7ktbkdmZo03YkTuBQcnNuvng5H7t+HRt7LVds6CYsGqoFy3s399NV1hydbtFqRWAFF60fYmSxh/BSjo/W+dIjL3HxBVVuWDvA9u2aP//6IfZMSiZNk76uhBs2jdBji0jPEFMnzz1mGoYTU03KA4vRjou1kGSaUKXcuK6MyjtkBmyWkmQucVTi0SfafOG+k0xqQbk8xc+9dznXjhSJWhGxU0QpiesIth+Z5rntx6l29dNVLuCJDMcV4LpEKB7eXmfXpMHaDDcXxMIF4eOJgOWLh1gyUMFTKV7BwQljNB2S1OfQ0ZRHnztKy68BARdv6GLjCkV7tk27A67r43sFDk1nnJhOCG1GnmqyXPPec2p84qYBKuWUtNlERbNMzlrufnSU+18d57lDbQ7O5rRI6Rlsc+t1A9x4wQBVt4E1hgQHgyBLc45PZEQ6pRbmXHPhMkoyxRqJJzzameSpl48z2TRUqmWSRh0vjegPEj547TrWLS0Qt5okuSEXOTJwEEqQxzFon31H2+Kexw/K5r5n+2ae+4v/XD943xestaU777zTPPLII86bXXOzLLvFWusB+esFogvETf5Gj7eATBKAkVKWHnvssTU/aCzxbrwbbwnDeybjdEnBbbfdNvrss89mjUbjLXthjDHGdV25aNGivUKIdMuWLd/RpeYHAHgB+MY3vtFz6tQp+0Z2xQuaw+8MQWcpZRRFKKUuXWCt37bxPS2yvmnTpgeffvrpX5yYmHjzvt0WhBJ02hl79+y7Skr1hybPK0L5DC1bLwrVRTz++KN84xv30s4Shvp6ORRFPPvYc5AG5FFIJ0oJ3TYjQ1MUlKAZp7z36s1c2uOT1mdQYS/bdp0iVYc4e0WJFcMVfvajy5iNZhg/UedU3XB0cppvbjtMT9GjUgq5pNJDRbRZWhEUZJtLzz2HlcsWg/Tw/YBcK+IUsk5CUCyRRB1mp6eYq8/y0vPP02k1GOjvJZ6bY8WqdXR19bKop0ZmJCkS6ypaRlOPI6IkJWo38F04d/1iDh6f4tEXx3n12DTXnF/ikqEyTmeG84cKvLSkyEsnLe04R1nJ83vmWD5YZ/P6JRRNEydvEYRlnHIX6IRmvY5FIBEkcYIQkmqtl1p/jXZrkrJb5MS5i/ibJ6Zp4eJLS7Hgk2iHV4/UuXxkjkC0yTwXJQQrewSfvG4NPS+f5Jvbp4m1gxYuxvWQrosUijjv8OShSZKvv8C/eP9ZrB7opq2qWBFgdQOVz1IRs7z/ym42nx3i4+G5EU6ecflIkYeXVdh7os2J0Qb9q7voDVIuP6ePwzNjKFPm1ROa9zU6fOCyIfafOsHLp2aY/pv9XH3BIi5fa7loTcCOPYqXZ2NE4CGSAE+5TE43aEUxngOkTVybsnpRkYvO6qPREHx92yjWDXAQWNGhbRwefHWCas3ng5cNUzZ1PnbtChJzkPtfmiTxSviyiFQeB060WKwLlMIC9foksXEwjo+QklPtAi8carG6y0W1M2SlhuOCySOG+/s5Z2UfJ54+jAi78QoKD0mcSoQxPL9nGuFK3nfuEnrLs9x0cQ+jJyYZb1tknCGVw1jmsXM0Yv1gFaEUcRzhRRGXruwhMwFffHiUus3QCvZNG04+NEFJCfqrDldftJSL14Usq8KP37CIKI955kCbnIA0TxAGDpyMmIkyBsOIdcNVzl/Zy7PbJ7GORy4VR6cMT758iN7LBvCEINcSGzcY6e7mA5evwFNH2XW8TT0FxytSKBQgTzFGEEvJ/iNNseNg3faEz2rs7EeT6cll1tofE0JMPPLIp5xrrnnj5jqnLeTvuusu3W63v5+s0xtes98qcmd6eppnnnmmC96+ErZ3yFr3bknDD+u9+0F98emSgk9+8pOPF4vFBmfWCOF/2ZG6rsvAwMCT3+s/vtZ44u2I05Iug4OD7389HbvvxFgYLwEwNze3OgxD+52u442M7+tl/B999FEN8B/+w394uqurq72wKLzhcRTi7w+pBI50lUk1Eyf2Xzq695t/l3Sm1vputx2bRP7Fl/6O5x55gItXDbBx6XLGp+GVAxmHjgVMTWji+ix9QcyPXTXCB65ey4UbzkKJIkdGm0zNtdCtOajXeezFSb72+DgTsz5FJCMly7lDRd5/wSA/fe0qfvmDl/CRGzZx7YXLueai1SzpLyKSOaoqYePIIOetX0OWZRjpIJRHpi0GSalUod1qMTPXpNY1BEbRmGsyNT7F8cMnaDebtOOErp5eyr4kyTTNJEVgiJIUoRTLly2lVi2DzqkUNEuHPKRTZrzZy72Pj3NoNkeHHoHSbFjWhytyfDmvspC7Zf76iWP83ldfYue4Aa+E71iSdp3JyTHSNEYqheuHOH4RIzxm621GT5ygPj2OQ8T1l67n/JVVZJJC5qO1wSg4NN5i93iTcqlAGIR4lV7wQ0qqxYcv7uN9m3rpdzMSnRN7PgSSQhDTXRb45RpPHoz4w3sOMJn34Oscx9TJdEIUZyRJhO5MsrgIA0WJ7ziQeVQ9ywVrutGpZfexNpl1EGmHs1fUGChblOMQ08PRsYzeqmG4T9BI4eCk5GsPjfPgs3MQxFx5WS9dTkra0aSZJlASnRlmpxoMdYfccvFyPnnjSq4+fwWlkstHt4zw4StWYHWEzKL5TUKQkroF7n1ykqdfbaCdgEIx5pc+sI73X1DDpm1S7SITQWZDTk01qTc7hGGI7zlYY3BNjlAhrxyYZrLlUCqXcW2MyetAAx2NsqSc0ecbRG5IE5ckzhCyjfRztB/w2EuzfOPp43RSyeKyYMPSAqEvyHJN3I6IUsnWl0/ywoEGwi0hjKWpM6LOOOcNW84eqZFKj0KhSlAsMpNLJjqKA5OSex47yPSspOz4VNQsqwdcnFwjHQfXdwncgPFGzt7RFghFQMwVm4YoBoos02R5TmZCmpEmiltoLYhlSJRpmtNjDPgRH7psGbdfspgN/UXcPCNNM7I0xpgW0ofIKXBwtiUyjNPZ/3TW3vOlS088+T8etNHkdddcc2d+1113veEc79atW43neQwMDNwaRdGZEcf9Ac33eZ6zePHiD/w9RfD2ge23ysjg9YR6M3IF32O9e6eqNPygx/yHHvC+BiTZoaGh0YUBtW/FQwTQ39/PpZdeuvM0u/xOuQFbt261Sikef/xx94dZwmXBkpfDhw97URR1vYaReMtjIWUngyA4VavVnll4Md/QYAr5DwCvlGRZKvqrLj/70WuXEE/dWlDw3LPPiHvu/TIkx/jATeezcdUgBw7s59iho4RZxpCjuGhljdsu7+XD1w+xYYnPopLPpRsW8TM3n8MFixyS5gRHZyMeffkwp+IZTkURhydm8MOMOJqg1TI8tmeGrz62nTxOuHTNMFetG+bcFb30VAOyuEOt6HP9lZdQKRcwwiHJNY1mkyzXFEtFWp02Udyhq2cAJyzTilNWrF7F4mVLybWm3WoRZYYozvGFpVQo4wchgTQUPUlXuUBfbxfKmZ8lPOmyZukgnpgj7jTo6Bp/99RJdjYL1J0+UqswQlLyBYG0WBWQUGTniYhHXz5K5pTQxhJFbTwJwhriOMHgEJS68Ms9uKUK0uTYDKLco+RbPnLlUgZKBis9hLL4xERpyF1Pj7G37hEERVTWQluLlgqfiNsu6ueXblvLTWfXqOppbDxLksTEqUZqqBb7ePlQxFef2E5uGygziuOmOKUeTDgAXg9kRbQ2eCLH4JMKOG9VyGBZsWO0QSIcwkIXy3orbFhcY2ZmjubcNNsONmirAj2BwTUu1hPMppovPnWKrz89w5Il/Zy3vIaMInJp6OQJqfWwMoQ05qJ1PVy+oYRtniKN5yipiNsvHeTyVUUyLK5bxLUKpSQNIfnKU/vYOWbJM0MyN8ZHr1nJ+8+rUpPTOEWBEIooE9QTSyezWASBchBGgI05OWN5bE9MFJYJfQdHOOS5xkSznLeywrkryzg0QKRYo7GZJU8kmXbxKz08c7zBywdzasLn/LUB5VKGUhLfk4QCRhuCr74wxlwrJwwCVCmgUC5R8S3Xn1tmfcWiZxvkSYvA1Xi+pYPm+FzK6HQdNyiilGBpf4kQS5K00TbDkYpMSl493KSZOuQdy2AhY6C3gOs5FEoOxSAAnRLFbeIkR0qN63lo42CzlG4v4eLVIbdfsYiRQRdtM4yQSKlACnKlaM/lpHmbrFB1m5OjOt5116aZHV97wMbH/t0dd9yhvw/Qa40xHD58ePCtBCdvVzzzzDM/EkDo3XiX4X3LQcqWLVuUECIJw/BJz/Mwbw3iMwvs8bFPfOITL7+WXX4H7JQFoPM8L1er1esWFBp+KEWtF5gKXSqVFn3xi1+8CP6+PvntiC1btsgkSVi7du2TjuPYN6JPJhAII+YpCilx3YAs02xY1c+f/P7/wfVXnW07cw3tSpdql8dPfvRGfvbWm9m4ciWduMOy4SK3X7eUX/3ICP/644N84qY+rjm7n8W9vSSJR6J92klCyUuo+BEi8HhoX53Pv1BnNi2hTR/PvtJk76kMUerixHTKXc/Pcc+emC89to/xpEAaDJCGw1gn5NxNa7j6ygsoFxx0nqG8IsoJMECj3eL4yeOkWUrvwBA9/f3k5ERpxKnxU8zWZ9A6RUjB0NIRpHLYs+MV4iTCAlnSoRI69FYCqoUQnRosBkc4rFm8hKsvWUbRnyXODYenHf7y/j187v4dPPbSUbTwMdaSW43JYorCoKSDkR5hsUSSZRgBSgrKpRJd3V04rou2lsxaMqPxHUkhLJEZj1ZzjmU9mpuvWI6wLawUuNYhzwN2jUnufuIYk/U2TjKDjTvkyiETCs+ZZf2ilJ+4cohfuHEFSwsaqwM6WDBNgryN6xV54MljbNs7i8kEeRv8cJCgawCnUsUJJI4rsHlOanO0K1jcqzh7dY1TUw2Ojs+SaEUoDFefv4rVK5ZQrYQcGDUcOtXgwrX9DFQkXsHFKQhaMuS+pzrc8+Burti8kgs3DmJETpQYtHHJZcB4vUOczeGqFtJEqDwiNTk1OcPHr1vJ8JBPomdxsPNspys41lD8j7/dz/FJC8LHSet87JoV3HxBH7luYZXEdRS5MURGgvDwhEQIDyE0WpX41qtTPLZnDM8LKYfd1Mr9BMqhoCJuunIF5454hGoO3wVXlEhiRbujSbM2DaN4euccaeqxctBhSa+DsBqsxTMZrl/mQF1y8MQcEoEnPTBdSFVj7ZDgl28Z4fYtfQyWIMiLCKtAeGTCZf+RWcanWnTinOWLeli5qBsyi84zoigmiTPGpjWTDYXJJKQNPAfiRJNHEZiMJM2wuZ5n7qM5TJbOWxKrkFznmHSWZV0dNq4s40qNUh5SBugEiCOm6nN0dIiVJZSbKRmf1Me2fk5+7U9/+879e577+B133KE/9aktzuvZ3FtrJWAPHDiw3lq7hvnekh9KtCillNZaurq6tmithwH9dklRvgOu/d2Shn8KgPetYiA3bNiwewGknPEH6TTDu2rVqrlCofA9HWfeypKG0+mKzZs3/0/ndvfddwcnTpwo/Cjs+CcmJvijP/qjfOG63nTK5fWmeE6bmWzYsOFbfX19gnkVkNcJeCUKxXyFnEOS5Jwzsog//93/gy3njuDaRMRZRynPcPZZK1hcC5HJDHv276Ner3PdeSPcetFKRnoKxI2c3Qcb3P3YGP/xr7fzX+56lQeeOEhjfBwtFEH3MDp1WVSuUFSGJI5xaXNwIuMvHxvjZBtcCSJL8aSiFSVoNDZrYprHEEmD1SuH2bBuEXleRwjwghp+oQ+Lj3I9irUqXQOLKPcMY6VDY2YWE6eMHj1Gp97EGk2pq5+BRcuYGD3C8UO7MDYjyTMsLmjD0sGA3qpLGiVgLMZEmLjBlrOX8ZEbzqW3rLEYWonLnnHNrK7gSZcsy6iUXS46q8Kiima4rDlnRRdZ/RRpp4XOQVuHKM1Jc02axkTNWVqTo6RzU2Q6oZ008EVGtRjiBWWuXNfHlZuq6FaEMRWkYykXHLYfiXhq9wlsUF1o0Euw1pBYhzQTBLrNFat9PvHeNSyp5rjCB+GT5imZsUzHir9+8BgHpwSWhPr4XtpTx8iiDhoBBrQtIBWIpIkUiivOW8zyssf+0TqzaUxrbowBN6dEQuIkNGPL4T2zbFhU4YLVJXTeQXmSLt9B+hUeeHWWI6MzvPfyYfoKitALCUSEFDljkeCbL4wyl5fwCgWELiB0RmwsQ10Ov3D9EnoKkjTXCOmiUkmeO2yf0PzBfUcYndWUCh6ua7nqnKVctaKIL1JCzxJIg9WWXBus1WQ2w8FQKTnEbokHt40zNpOTkwCaQqGCchQ9QczHLxvmJ7cs4fwlJcqyiVeIcAoBUdvgRIZDMzFPH52hN/C4dl0vPaEhA3SmkXFCO1fsOBZjrYNj2ui8jqWDzmBRTfITVy7iE1eP4KmM3EkIPXCVw1zsEBuNTXPcrM1ZywoEwgfrkWmQuWRsosWe0Qy0xnc8hLCkGkQqaSZtpiMXz/h4RUGWS+JovnnO9TxcJ0CKAsa6DFYdupQBbbAqI1AOnlvjSNMwMRVRoo2QBbTrK1fOcdfdf8offuY3/nzq4I7/6847t+YLDWXfdcK54447BMBv/MZvuI1GI+SHWM7r9Bx+6tSp8Nd//ddz+MfreI0xP3JKDY7jOD+ElSjviOflnyzD+1qQMjg4+MTg4OAZ8/v+By+cDoKALMvuSZKEzZs3u++Uh+BTn/qUApibm7tRa13gh1jA+7SlcKfTYWRk5LYFwPu2Xctdd91lAP71v/7Xe/v6+sYWnqXX+ZZpLDnCSESW01cS/Mb//+dYtXiAZr1FUUFRt6jYFkHe4tTxo3zt6W38yb2P82cP7OQPvvYKf3DfXj7zjQP8t68f5rOPzvLAq22mJhOGKl20mhmJ51DuriDSmKKNuXxTPx+9aQW3nNfP2Ustod/k4Mk6j798jO4VK7lw/TADXsIFawfoKhhyHZEJCUqTpy3yLMXzfYTnYxyfDIdyrZ+u3iEKpS6CoECWJpw8foy40+LU6EkEFiUlYVhgaHgxjhLs3LGD2XaCEOAqRcEJqCgPKxyOTk0xFWVoU6LedogE+HqGC5cIfvzaVWxY6uO7Cdpa8rSD7cwwWMi5+pxBNg1LPnTNUv73967ikpECrvIoda+gp285hVKZLNNYBH4QUK5U6e7pJQjmm6nmSa8FKRshqQQBP3njOdx6YS9OPkWaa5RwiJXL09sbjM25CE8jzPzPSzIkED5KSNBtNix1+fiNS+gJcnJpsI6HZwW+m7FnMuE37zrBy1OGsJzgd+awzUlanSkS00F583I8rvRxrGXJQIHliz2aM23S1MWgcANLtWLIWoYsFRycrtPM5rhxcx9ra4rOnEFrUHqaUBY5NlmnXBRUZUxHN8ERFAT0yDJPbUv5gy+Pc3LWxbgCz1NIW0Bn8zWyP3XNMnwvI5IGKSJM2iA3hhOjDn98/xiTcZGimxEUW3zoxmF+7Nwacb1JJEoUCyGhmxHJFOsohACddBDWMNmyPLZ7lrG2oR5FGJvi++A7hq4uj6vWVfjE9Yv46LV9DJdyQiUIqyEq8Mhz2H2yRV0XOGd5jY0rK2ihMcont5I8yzk2PkM7V3heiCPlgqPl/NuXZZrFQ0W6Shk2F9jEw2aQ2QSvWEYqF511WDZUInSaZLFAOiFBGBBbxQt7xzgxl9FqtOgrQ1i0uAUf6TjUWzmNtkLnHkGxgBv6tOKYVhwTlEr4YYlcWxzXwS8UiIxgthFhdIpSGZ3IZetLY0xkAkMOaY4XOGKg1s39f/cN8du/8//8+rZtj37WWhvMg97vXOJwul+jUChcMzs7uzBt2h9WACMA3Wq18H3/aoDbb7/9XRT4bvzoMLxnOhYc18Sv/dqvTTiOM7oA9s64hIrnefaaa66ZMMZ8m119J8Tpjt3Pfe5zTqfTET/ME+BrGfXt27f3/QC+1wJKSjnV1dX1qJRSvF55MiMgFwIl54Xrf+bH30N/t8PRw4dx3QCJRVpDmmhOzrT42sMv87kvbWf3UYkoDHN8Cp548RTbDzaYihW5ydg0nPMvbh/h3PPKbO/UeXRHk1MzGZYW1UpOLTDcctkF/PR7L+N/+/GrueODV7J40RCBX6NSKXDlFefz8z99G9desh5P13FERrFSw3MkwmRIm+MqsHmMtBGe7+MWauAU8AtVjLY0ZmeYmxpnYuwkzcYcUgi0tRRLJfoHh5ibnuDVV15hopEQxSkO4LkZXTWfx545xu9/7ln+6K4nefjFPfjVboKwjM5ybGeOZVXLx67dwEe2nMXmpQHnDEm2rO/iw9es4tylHiqdwKZNVvc5dHsxbhiQaEPSniPPc4JiESkV2tp5pjfPMcYipcRxFGma0W63SNIUi6RLzPGxa1ewaXWNKO2Q5xmZiZnplNlxuIl1BUIIjLagc1xPge8ilUIlDc5dKrnh7BCV5NiwQuZo4sgjlUX2TOf8wRf28Pj2Fk5XDcetEQiLpIO2GmMtrvAJhKKnmHHeuh7SZof6bIrBx/Usy4aLhGikazk8C1MdlxWllB+/ahmDVUGUmXnGWAtePDjH4fGY1UNVbFvQSgpExiPPYzJP8tjeCe59epTZdkInbZNrB2kVjp7jitUFbrt0KW7exLoBxUoXPeUQv+qyt57xJw9sJ9IFhgpVitZyy0Xd/NiVi5FJnTQ3aBnguS6uqzDGkEQdknaHuUTx4M4Z7nvmFPXUpx3nJJ2YLEmxJkWlHYp6jIvOCrl8Qz+iE6OkRTjz5RG7RxNePNxEJQ1WDzgUAotVLsJx8RzFZCNjtK7xggphWCDwCxgDaZaRpCmdVhNrDEif3BqMsOw9VufR506RqzJCKQaqcNYShzzKiTMzD5pVkQNTGUdmDUoqBgoSoQ2xVvhBSDPRTHc0xhgcx6Ha3c2ykRVI12Om2UL4Af1Di+iqFHGkRXk+hUoZzwFHJkCBJ3e1eWLPJMK1SGPB5iwql0RvpcJXv353/uW7PvuzU6OH/9Za2yPE967r3bVr18rvlWn8IQkDyJdffnn5awH9j3oopd4tWv5hZed/kLT0goC3cBznxJVXXjm2b9++RbwBHdrXA76stU6lUiEMw3vh7525vlO81njirY7TDWv9/f3vWRCMFj/MgFcIIfM8J0mSdQuMR3LaWOM1jPtbyZiLO++8U2zcuPGxbdu23dFoNF6f5rAA5SjytMNVF6znmi0XcuLUGCaJWbp0GVZ6tOKMJ599gcefe5G9B44jEsVQTxmfWVYsV/TWCnQVHYZ6XMrlMj2lEJPnPPitXYw2yzw8fYzmzBzXnL+UWjEks4Kh0NDV04Mblrh+2WIuPPcGQiZx8wkeeWIb/f09LNs8BHGO43gI4eGU+vHLliTLyaIIoSy2fQrHryDcgGKpSpxkNJstOq0GJo1ozE7hSIucz6FQqXXhF0KOHd5Hs90gwkPYlCRqoVzF0fEW9dkc63jYVsrJJ/aRa4dL1/bSXVlMseDRatQpNqcZWCTY2DuEkJJSpUCSdIja03RXq+w83kGkhnUrF6E7TUweY7IYVIFCsYyUAqs1VkOSpbiCeRYNSxiGOI4kTQ2dJMPYNr7nctV5yzky+gpJ3qHW5eEkhj1Hxrjg7FXUfEkWJ3TyDlbkWOVRdMuoLEOnmuvXd3NqKuKb+yYQfonA8wnFfIr/6CnDf/vbUQ7NSG65dCnLXEmum7RNjsk1AoHvSByZsHZZL1HdRacpQgQYbVjSUyB0EloSxmdcXtyTMnKe5Kx+zQ2X9nDXw+NkWQHjRozWFX/32ChXn93HqqMN9kzXwathkCgiHFfxzK4ZLt5UpdoliHONpxyEFZBl3Hp2P5Pjc9y/O0FSws9bJAWPQujz7NEW920b5z1ry5jcYtUst11cJU87fP3FBrGp4ecxWuR4vo/v+Wgk9XabUyie3N2iu1Ln2k19iCzCWksnTZBOgJQuwhhWDNToCjqMNVugFI70mW0bHnr+GMP+ALXQpS/UnIoNSjmErqIRezz56jGWdA8RCEOxVMZ1DWmagTVgBHki6eicYihRCGaSKl/61jEajQZXndNLwc05Z2mF7fvrzGpNlCTg+Rjjs+PINKu7avQXHUIDU4kmcAzCyZiOI1Z5ilwDSYqVLt09/bieS5okpHnO0sEaQzXJ8XoHoSTC2G/LBrUo8cK+abacPUjR9bCeYnm/g6NbolIrOV/94l9lPeHQez72yV/62uTk5M/19fXtsdZKIYT5B/O9sdaqiy+++KwkSX4U5nvRarU4dOjQkOM4bN269UfPZeIfiWKxWHyN8cSZBtPvotIfVYZ3IQ0i8zwXYRg+5rruGTIN+HuMDtDb2zvza7/2a23eeeUC1lrL0aNHl34f15W/2eMfTshnYgJcuKh1QPgDYDAMYG+88cYHu7q6JOB8r7IGIQRKKHSa895r1vFn//XfUB8/RTGsIZVDnkX4YcCeAwf5+le/Bq0J3nPBEn721mX81I2D/OytK/jpm5fzwSv6uenCLi5cVWZlzdBVKLDnWMrUtEOvKGO9Ai8enuV/fH0//+WrR/jdL7/M5x9+jqbfDcUVVKorWLFyOX6lQKFnFeWeEbbv3E+canBL7DrW4Hc+dx9/9o1X2LqrTlZYTNfAMkLfhWQGHc/gkpFELaQEi6HdmqPTnmN2ehxMjtYZfhDQ1d1NlhtGjx2i027T0Q6u51EKPHLjkZoQN/Bx/RRVkGRONw88eYCHX9hLJ1c0m/PgVUmDyVsURIOQOlnjFI6JKBcKLBkYoKdc5tm9ExxvKZR0CByB4/oIa9BpjBIG15E4CgLXQXw71W2Rcl6ix3Mdih6ooEySaDb0WH7xplX8zHvW8C9vOY8bLuphtt3h1X0N3GKNWleZICjjug6ONNgsJ8stWim6awGfeO9Kbt1UIGjPYUWERVPyfCrdHlOJz1/ec4S/+MZLjKUeuaziKB+UJU4T2u2UZiMmbbRZ2qdQMkLnBsd4rOjvZeXKQYrFKmjYM9qkIzykTrl8VZlLVjpkMkYgcZXPwVHNjmMTXLNlFVs2luiSs1gUeV7GmjKnGpaTozGeWyKXMa2oRdQRGARV2eFDV6zirF4weZ1OZujMGbKWxMou7n3xJIc70NsXIFWATRq89+IB7rhykC5ZxyARCNLUYvBxlKJScHGUYDL12HF0jo42COUShiW8YkBqU3QucXJJX0VQrqQgBEpCqjXCOhybyPnmroRKtZ91/QVslpCnESaJSAk5Op0w10zJUk2z2aLdnmfq0zSlHAh6qx5WC5QFYVNQPpHXxUMvzbH7aIusHbO0VqGvkuO4kiDw0UmCzi2nJjvMtVK6ih5Lenx8T+IKTZQYRmdTjFVgLJ7rohyXThTTqDfx/QJOUKAoEy5Y2U1VRpDHSOGgCJB5EwOcGs+Zm87QnkOcWZb2S3pqkGtBLSy7f/Lff0//1V999nJhokcnT5w4SwhhrLXqf95WzzdQ53m+2VrL621YO20w9HqP72Y4dKbxg9aaarV6k+u6p+ffd+PdeBfwfqdYv369EELYjRs37i2VSmcaTRqASqXyspRyFHhTtpBnmI2UgNFar8iybP1phvT1AksppfN6DyHEP3osdA2fObS5wN6eOHGCP/qjPxqCb1tpvi3x6U9/2gLyfe9739iSJUsO/a+7cPE/73mEQEiBMpqfvvVKfuvf/Qw1v0PZU0gDF1xwHs3WHJ1WnZ5Q8P6r1vJLt13Ahy9dwlWberlozRBnLxuiNwxxdIEjxwRffqrNdMthoOawZkWJC87vZfmiDlZD5pSYQHI4kYzpGnvGPSK3h7BrFUZ1k0kPp3sYNbCRD37oDq6+5jqamUemKjR1yEuHm/ztE/v5zOcf4L/82T0cnU3RboAbeuRJgyRukOcpzcYcRw8f4PjxQxw+fICZySmiKGJgcICRkRVUajW0zpmdnaHR7hBpQWYFlWKZ/sFu0qxO1OiQdlzIJBCRei7bT7Y5ePwkSX2MtH6KeprRdMvooIyW3vxqZw2O41N24bwVBcJCwBPP72JisoFOBI5TIFzQgu202rRmp2m36mQ6QwoIT7OOWtNpd8BkeDIjMxLHLdLlpJwzCOcMCZb5DS5ZX2DTuh4O7D/BgYNHmZyeIkvmSxBCqXCEwQ8chAcdEVNzLT93/Up+/Op+QqtJc4eEBGNygiCj1FXh+Z0Jn3vgFWYSi8ksEouViiTXJInFJBDIDuXAEHfatOYinDzHE5bxUy1MGjETNannBmMCylnC+y7sZcWgxcYG1+YoR/Hcrjm27R7jio0ruGJlFZm0sQsSc1EuOHBkjjjOsTZFuT55JuhEHWaiNr1lzY9fs5wlNY1XLVEKLc1Oi6zd5MQM3LNtCnKPvuoivGIfZTfjw5f0c/XGEsKXeH5AmmVMNxs0W00cawmkQoVlpuOUmWYd11doUqQ01EpQ8S0FR9BdsQwOKGTg4/oBgS8JlMVYlyf31nn65WOsWTxAV1HiiBwJxFrQiHKw4Hv+adMctNEkaQq2weazqnQJQ1LPsLEB3SKylqm8wpFTbaxReNqyargAeRshBb4rsFlKuRjgej5KaUaGXFwZEwQuyvUZmzZEkURoS6cZEzcjquUyYRgyNT1HO0pw0Vy2cRnXXLiSQEGmLRaJpzSFooM2Do1GQmoMRht6yopNa7sQWiOsj+da9bk/+3/1ow8/ONDJsrtmZjpLhRD6H86xf/mXf1k7cOCAeSMZ0wVrVvF6jwVr+n/sOOO2s0IIXn75Zb1QkvduvBvv6HDeAedgAEZGRh5zXTdn3ib2TSs2nH6xhRCsXLlyzxNPPPGGJpi3gMr9R/UKf/u3f9tpNBrV1yCy7/oxQgjR1dU1tX79+q1Jkny75vm1pQLWWrTW/wsQPe1pLYSQQgjj+/7K3bt3nxtF0ZlSyBBA7rquPzExcRWwa2FTZf7hubxFKbbTNsPNm2666WtCiF9dkLqTrx1egcVKgVIOOsu4+uLV/OanPkEcp+zZN8bQsiXs2rWTdRuW4ng+0VyLvlLI0MUbac2eIs5TioUiTlakNTNLQsrBhstf33+CrprhivMGibIGy3sk3ZsHyazLE3vq3P/sftqmROAqlOsy3tB886Fn+OjtHyIIHIRQeGoYnecMdgXMmCIPPLSN923q5pyRYbacPckjO4+TyQLP7jyK/fz9/OJP3kI5kPNatHGdI6Mdsihm7tRB9uzdSSeKyNMcNAwPD+MHHq12BFlEM4oYb2XUW23wy2RzDYpBjASCwNLAhSjG1REahc4Vj+1uEm7sYXFRUCyVyP0CIqrjywBpY2IT0e60yYBqoLh47WIeeOYA2w632HLOEL2qRawFWhVxEXh5k0RnRNZBpDGe5+N4/jwdptuQxWRujUIY4nseCk2eRNhWnTRq4KeC6zcMMNHnUPQ0rhviBoV5JlkuvBzConSOyZvkBnwFH7xyCaWCyxceGWc29VBCIC0kypAqn0e2tQiyg9x+42J8NCZxwNGYRGNyiRAOJSWwJiO3Ct9Kuk1CbC0Kn9ZsRLMNfV0hVqYsdT1+/Nx+PtsZY2zaISDHBiWePzBHVyjZtLiGt7tBIjKqPkSJ4EAzpx7HlIUlC1y80OLICtqBPGuwtl9y5bpFfGVbHdeVBCUFucVkLnuPznBsuovlgx4F3yC1g8xStmwe5oUj+xhtWIo9HoHJELGlE1lwIJU5NgdpHbTN5lUvmm1cz8eGHomAilKs6inw+L42zURScXKUa1HSJTOW+7ZPcb3wuOysGs8dGGW641MSERuWhBRcS6fTRnoujuOgrSbPDZmG85c6BJd18ZUdHU7MaUSakYgAYTL2HIk5a7AbJTPWLRvkVH2cXccblIRgcW+RS9d0UXETMqC36OLkkkg5GJky21BkWmN0jMkcdNZkTnUolqt016ogDfUkJbBNbryghx3Hmhwca6IcDZmPSWOEl2GdGJG7SJOjTInrzx9gx/4Zjsz4FGolkk6i/vt//R3dv2jZ2f1D+ZcbjcZ7hBDT1lr56U9/Wt5555357t27LwvDsLfRaOTfa/09XY41MDCgh4eH89eW2712jTq9efjH1q7Tf1dKUa/XnRMnTqgzZS0vhJDGGBsEwernnnvuHODlf1jK8VaVbPwgVBJO1yh7nveWqDS8k5UfhBDvyHKLNzpmP3DA++lPf9reeeed/OIv/uLEZz/72WRiYqK4AHjPSL1Ab28v1Wp1qzHmdI3nO+JG7dq1SwA0m81Lp6enLfOC5N+LcTXWWrVixYqdTz311Ie/X/AopcQYw5NPPnnT7bff/o1Op4MQQp2pyanRaHDfffe5Qoi33XLyU5/6FJ/+9KfFv/23/3brSy+99Kv/s82w+XZbpLAKqw2BK/jIh25EJx18xydqNSgXAtadtRKTpHQVQk6eOsajT73EqcOn8PMJrrt8FYVKiTiaJLZtTjYS7tq6m+nA4T2XLKLZatKq1PBkTODklB2f923ZwODiRTy87SBHTkwSuFUm5hrs3r0HaxWO4+IoSZpKcmFpZYbjx6fZu3cUO3OS8i0X8J5rN2Kl5MkXx0m8kG27p/jPf/Q3/POfv40llQqNeBrfaMbGjjF67DBSKiqVCibNCbyAUrEAwuB7LlhB1InoDiVWuUxEMUma4gnNuoEiuhkxFUfkmSE3BSItUTbi1QMnOTE+wTXnLmHLOg87fZxGJ6LohhQrJQwGKTOk6xNLxbJuwZKBMs8dmsGWelkaGBxH019z6C46OKUqoeuR5JrYejSTDBFH+MrgiwxXWNAdTBTTaGTofP5njrD4nkOWaRydsmSwG9dRSAGuAqNTsigly1NyneM6DoGcL5XIyRAm4doLBvF9j7948Cj1pIhE4cRtpGeIvIBvvDxOUHW59apF6NY0uulgZIbyFLn2URayLCWK5qgGIZVQIh0PLHSSmNlGTFoSGJVR8AI2jgxyTeLx1W8dIU49cASO41JvxQSFfvzAY66RoXwH4SjmWtDMK3RVMoJA4TtllOshPZfWdIQRGZvXD/Ls/nFOzDkor4gjUqTJaUWaUy1LZW6GIASlXKSxrBjw+ciVy/iT+44QpQGlYnnecEGmZCIljgSekISOj9IWVzm4pW5MlqLTDOkIlJIsHajR509zNJLMWoW0EDgBrrTYNOeVQ+Ncs6GXW84f5uhkSr9vuWBTD24oUHk636ymDUIqhHBwtELnKWet8LhRevzNw6PEskRIgraGfdOSP350lGogqLgOa1YtYtNQBZW2qPb3MhCkBFIhVYDnRCixUGoBdOKUSGdo32LSDtJqTKSIrUEpg1fw59+JtEOeJEijEWKeHFDCxZKhpMT3HDzHA9/DpB0GyyUu3zTIyYfHsLpIGPhMTx1VX/j8H+Y/90v/9wUnR9WfW2tvBew999wjAJ5//vnBmZmZ1wUGrbW54zjOypUr/+LJJ5/8/+3fv99ZvXr1t1Hva62J2+02xWLxf/pZp9MBYHx83FmxYkX+h3/4h//hP/2n//RzURTlZ2LtP63M0263vd///d8P4O+l196Nd+Ndhve7sHLArOu6zwghrjPG6DNwbqe79lvXXXfdS5/5zGfgHVRjdOjQIQnoffv2rV9wKdNCCPndJsHTwG3dunX5Cy+84CyUQLzha1r4PnvXXXc9m+d5A+jiDGlCSilFHMcsWbLkA08//fR/PdN1wq/n8hY2TM995StfaUxMTJS/fW2nKxqsQAqFNgnvvWEzV1y8Dp1F5GnK8GAfrutQq/WSdJo0G21273qVp59+mlKhj1qhxP3PjzM6dpK1i3I+cPVGmmMn6DaweuMA+0/EPLRvnLVLM27ZsoiBqsXmAUUFV164gbVnb2aqnuAUu3j2pZ1sueRSurp6592tNAR+SO44RDpnaKgPV7rsHYu5/5lD/Pz7z+NjN17E0oHD3PXQDpqFgF0n6nzlvpf45G0X4StJaFuYzjSVSgHZcTE6I9U5UkKep4QFj8BzcPwQJRVFE9HbX0FOJcz4ZUoeXHneMpZVRjg5m3FyvMnj2w7RIiSXLhLDyZbkC4/tJ5qrcuVISCkM8YOAyXoDFQRUCz7KarQFx9FsWjPIC0f2ct/W7fhuiO9oLl3bxerl3XSynEVdDksqLo5KECLF5jE21xglyISdrz+2glxr8jQFV6KtQQKO6xM6HmmWkuYZSgmyNEEpByklymRIYXAB8hytJNZVKGFx0zkuPysEu4y/fvAIM2mFwJlPl+cKEq/C1546RW/NZ8uaAIlDI9OkSRupLZmSaCxKKYxNKRYd4qiNHxbJcJlt6fn7mmdEVhP6cMlIhW1dLnumHIQA8vlxslhKocNcLOlkOQLNqXHDY69M8aGre/CTOmnbJU47GAuhFLhKsLgGt1yyiM89OEqjFVFA4ypJbGD70Vk29vegszaZKBN4HtJ2uHRtlZcP9/PIyyfR6XzOo1TwCIJ5cFep+JQrVYSZAjJUWMbzC8RJgslTcjTDvQUuW1MleWWO6UiQZdCWGhcXx8LJuYxXDk/xU9et46LlhiINYtHGUaV5vebczKt0aEmcpog0QwuJNQlruwRLaoJds5ZAzb+0iSozGsF4J8XNOpyc3M/Htyxl9cou6kmEjdu0EzCeh+cKPBc6mcYqyIyl0coZqFaRVuOYFJEYHCUxWUwzbeEVHGqOwOocMPN/yvklyHUcwkARBj5G5xihcGSHwHhcfe4Qew41ee5gB2Mlbmh48blHnYeWnadvuPkj791/+MgfrF6x/J9v3ryZbdu20dXVdVuWZa+7Yc1xHM4777xYCDH2ZifGj3/843/led7PRlF0RkrZFs7f1Ot1OTw8/B7gmX8iSg3vqjT8U7hxb2E6Wggh9LJly3YKIc4Itb/wGWLZsmXR+973vmOn2eTv9XtvpfHEa2Pbtm3GWiuOHDmyJI7j1yVAbK21vu+ze/fuu4UQ+ZYtWwzfR7OatTYH8s985jNi5cqV/plMp5weu127dgVvhVX094o777zTAqJYLJ4aHh7euzCu5rXbIAlYm1P0JB/9sasZ6vJwHUHUbtDbU6OrVgGbIVzIpObyTefyrz5yE//soxeycd0yXtk9xcTsvKKBTtusXdrLz7xvE2u7U555dZSdY4JvPn+I53YdQIcefn8PsjSEcLvp6hrgysuu4rILL+WXfu6XOO+8zVhrUdIBKzDaYI1FqISoM4nrgAy6eGnfNHuOxPT2F7n56hF+8rbzCFULN6zy+HMHeOKlg+D5BEoTNacYGz3J9MQErWadZrNOsz6HNRm+55JnMV5QYHjJckqeokCKazOmZ2YQUhIqGKy4bFhc5qqzl3DBml5IW+TCQZmcggQrfB7fNcuhVtd8jXE6795WKtawKEjbFG1MYh0W9RX5iSsWs77foaV9jnaKPLB9ij9/aB+fvX8Xn7n7OR5+dQKrDZ7N8NGgU+I0oxlrMusQFCt09Q4ysGQFpe5BVFhBON48qBXguw6u6wCCXBuyNJuXolIS31EIa8isJrEJxpGgQpQN8AxcvdrnEzcvpVbp0MlzrC0SZAKPlHrs8cDWMU5MRWQyYqbt0uyUwEhslqO0wVUO0gmolQOqHhiT04g0cy1LWCjgKRctBFnUoks16as4KMfBUy5WuLQTg+cKXB2jTILnB3iuj/IK3PfMUZ7fPQnMS7gpx8F3FEYb0iRF5U0uXtPF5lVVXJuipMJRCics89K+WcamEzw3oFIq4wQFcgTlUsDKFVVKIQtsv6TdTonaEk9CK0k5OpdgCxWkJ7FEaKsJAg9Hzc+RoZNz7XmL+ejlA3zskl7ev7mfpeUEX+XIoIQKSuyahEdeOk5gW2Q2IbeQdzrzxg+uS6XaTblSxfMKuIGLKlQQ9FFyFeetK+DTJkklUZbj6YSSTfGFgLCLsazAUwemaWRQKBfpXbSIsFyb30SQIdFIBFiJ4wZIx8fVljxP0Y4kqHXhFiU4LYTNydIEjEYphTYGgcLa+fks6nRwHElXrTzfXGksWZYQNRv0+BlbLhim4s/LGuaxoD45x8P3fU29/MIT2iTJLx8/fvRn/viP/ziz1rovvfRS8AbWOCGlpNVqfdNaKzZv3ux+l/rc73jcddddylorrrjiimZvb+9bone/Y8eOoR91sHT11VcDUCwWqwvp/TO+vr1eo6XXswb/IEsH3i7s+EbP6x2xU7n99tstgOd5D3d1dbEgZfVmb7pWSmGMeRTIWKgNfge9P7pUKlnXdbcs1NWK78XuAlQqFW666Sb72hfw+2TVJdCK4/i5BebYnKEHUAI2z/PVxpjFzJdhvJ27frt582an0+mIkZGRB3zf/3ubYSsQViClwFjN5rNXcu7a5bRnp3A9n2KlTJImaKMRUuK6LtVKlVrRZc3SKj1exFAx57rzhviVD67gtiuXIsUcwm1SKOUsX1Th+vP6uOnyCh98z3KqQUIzsTxx4BR3P7mPv/7WNr7y4NOcmpolSzMUIIVFCJBKICSkaUKSRsg0hdyQZhHSRqS54a/u3cahuqYYlrjx/AFu3rwKkTXIFNz9rRfZcWia4eHFXHv1lSxePIzJItqNGRwl6O/tohT4+J4DJsdozYYN51AqVci1xXXnu/VnZpuMTtSJM0O55NNfEtx62VnccM4iwny+w99YUMYw2ZZ8cet+Xj7aAr/AihWLKXoOeZphECTakGYa22mzfqjAT9ywnsvP8hDJNFMtODLtkIkSDePxtef3c+9zxzjVDoiNj5QejqPwfQeda+I4odHsMDExTZSkCOWRG0EUxcRRjDUWKRV+oUSh0o0KS2gkqRGk2oJUuG4R5XiQ55jYoFNJJ85IozYXjwT8s9tWcNZgjtEprlQ4WuP6HodnDQ9sm2XHZMoXHjnAH99/kvt3tplJSiSJQWcZqbZ0Vz0Gygp0ikExPdthfHKSqBWRp5ZGJ8HEDULfJWp3kFmM4wa0ogRXaroLLjaOsLlGCYvjGVoy5Lkds7Q7kswarHXwXQ8ncLGej9WCgo65en2NpX0FhJBk2pAkMDEn+eJTo0ynFcgtWScizTRzjRYzM3XSTKCtwPEAaUjjnCQxHJqI+asHdrJ7LMeoIjrPybKUPEvwXRc38AlDh8GK4fINVa47t8gHLunjPecN0OvHQE6apESZx9bdDV4czQj7hunp6kYJRaPZotlq0em0yPKEQsGn1FWjWvYphT7SLbJ+oMhFyxwULYQryXVMnnSQRkOeoaUgEi55ZkiilFYnJSiF9AzUGBroJQx9MAZhJbmV89KDtk3qaA62NV9/aZyHdk4xZwMsliSOaXdiojgmzQ1WyvmeCyHQWiPsPFMvMDiA71ewUtCqz7K4XzPc6wKa0K9QCyrMjm9n+7avisP7d5pWK/oPExMTQ0CpWCxeaa2F+T6K70nY9PT0sHTp0uNCCDsyMmK+iwLDdzx27txphRD2F37hF+Ycx5njDOrdCyFElmWcOHFikbVWbd269UdeqeFtXs/ejR81an7BgIKPfOQjRz3Pa/KGXLK+8y5HKcV55513UghhtmzZ8o55SGdnZwXA0aNHK6dreV/nrkwKIdLzzjtvH8CGDRvezBhJIURWKBQOKKXOpOPFPMeSZb2/93u/V1tg1t/WsR8ZGTGAveCCCx7q7u4W85udhVMTEm0troCP//itDHSXaM3OcOzYcQphibBQoViuID0XgUQkKXPRFHUDnazIisE+LlxbQQmYnoNOVEIbiSMcBoIqH7toMf/s1rP4wKVLuOrcC5mdK/NnX36Bv7rvae598kXuffwZnnt1B27oYU2KMTkWC1ikkjieix8EhLLEBedeTOApXNvE9QxHGwl/c98u5hqWonX4savOZuNIH5nWTHbgv//V33HPNx8jLFT56Ec/xAc+8D42bVzPokVDhEFItVrBXzBjEEiWLV9B3+AiojRH+fNyZTg+M42cJBfEcUQeNyjQ5oOXr+F9F48QJzmzkSTNJK4XMlbPePzVY8y1M8ZOjDIzPoYQkDkBbVEgcBSekrSTnKof8aGLe7hhY40eX1N2JEGeIHXOnA35+qszfP7hfTy2c4KZGEyeknUa2DQhabVI2w2EybBpRtaJyDKDcDzm5WlztLFoDUIqCsUSYamMHxYwwiEzoDMXG1lkkiLzhDzpkGURxqlRUoKrlmp+9oY11IKYtk6wJkAqTUsantmf8ujunB3ThufGBH/91CQPvDJBRIE8iYlbTQJl6CkqJAbX9ZiZi2kn6QLrDK5XoBCW6O3pwncUWRyTJilpZshzzZYLVjJck4i0g8ky0rxFqjwm6hJDQLW7i2K5CkqiBfPFysrBVz5LuyUr+4ukaU5mLXGSEWUeTx23fPmx/UzNRMg0xtUZOjdMT8akiaUTRWjbIQgtvi9wnRCCPo43XL784D6mo4DAK8+7o+U5URQRJylJHGGzCKVyPDeHaJzNq2qct6oHdAvP9SlgaKQBX35xhqMnp5BpgucXcZx5FnW2UadRr9PuNJmZrVOfPEmncZRmJ8FpJWxZW+XidQUqboJVDnlQJUEhTUrBxpQcTUGm+EYjrKXenKXRnCEMPUoFH2sNQkAnipiYriOdEifnfO5+ZIK/fbzNX947y+e+eowTEy0KxRLlShU/CNHakGYGi0QKQbFYJE4MnSRH2BxhcrRWqNAnCIr0ViUDPQFx0gAMrpC4MsGkh+T00edsa2ZyMMmS3/jdP/jdpSdOnpyn8KxZeO+/+1xaKpWSn//5n08B7rrrru9rjl5QJpJSykN5nu9bWG/OGMFhjKFYLF7BvBSleRcQvhs/EoD3rUr1L6Sh+fCHP/xyT09Pe+G87Jt4CQFkqVRCCHEP/L2N8espaXirqPfTKg2FQkECfP7zn7+oUCgsYt5SWH633z3Nyvq+H/m+/xzAHXfc8X1PWlu2bAHgsssuO6PprdONDGNjY/bFF19cBH/foPd2pVFO2wz/4i/+4ovVavX4wrxsEQahwFjL2pFhzhsZoFM/Qf9wH5XSvMWo9IsYt4j1KljXI08bKC0J3QDpuTy+7QBfuHcPX3riEC8ea/PkU0fJleTVsZjn98/i+CEuEuW6VAYHGB5Zwvlnr2Ggt4vAdWg1Ojzw8NNMzEYEQYgx8+n3LMsxRiAdDytcOiZn5dIKm5Z20W6mJLZC4CmeeHInf/p3jzMnfaqB5L0Xr6A3dCBXnGwk/PHXn+NP/uYBZqePs2b9CGdvPpc1q1azetUGXC8kyXN6BkcIygM4jmLxcD+BZ1Ck5FlGLg1RHqPaTbL6KHHUIcks5LNcsrrKuYt8wjwity7tOEWFHtOpZNfBOXJTwg2LqEIJ6xTwPYnvCZQnUJ5C54aQnA9cPsS/vGUJ//LmYa44q0J7LmZuzhDZkF3H23x5W4u/fW6SRlsgrEtiLK6y+I4l8H2kkAhj5t2wPIUX+jiBg9EZndYcrekxGpMnSRqz5FGEBHRuiLP2gnOaBMfBupKCFyLSlKn2DNOdlFUDXdx4bg+hjOgYSdROcVKYaTts3d5kLlaU3AzcEvfvbvLi8YRyuYznCsLAZXG3R5yB0hknZmCinRNl82oHobAIVaa3mFIuG0TQha8NeSpopS6XLLX8xHXD3LK5i4oLaa7IE4gSzVRzlPrYFPXGOI2kSZoqMCn1uMlDOzs8srfNii6XiufRMhmBo/GKHoVSyOO7mtz/6uR8bXBqkH4XQ4uH2LhhHctHBhHCotMQqw2OY3AtuEay83jKF56aINUOrtXzmr7CI2onRO0OSWZwjKDglymWu6h5La4/r4ezFhdRjkO56FOpFjjVcnly+zSTzYj63BR5muOHZXr6hvEKVYRWSGPRSKx1EVmC8iRlZbhxqeJj51ZZWnGQwiClJrZgco++YkDqanQuKPld1Hp6cIULaYtaMQHHxQ8kQsKJmZxGlvPUrhmOzflIN8QGHi+eSrn3xTr1NnSSDoiEalGhVIE8keQmx1EeU23L8wc75EqRi5xOJyLKEpS1OJGlVglxAh9tMlKhidICfpSyXj2jpnfca2enxm/vGey5s96sW4ky1n7nfomFec8AotVq7R4ZGdm+QAK9KZDqeR7nnHOOeyZS1P8QE+zbt898/vOfP6Of/W68o1jtf1Rl6vXGW6nO9EPH8J4+lyiKVKVS2bYwsG8aXXd3d8ef/OQnJwFuv/32d8yFHjlyBIBvfvOb/Que6t91M/Fa/cSRkRF56623+m92A3J6A3DgwIEv+b7/bWb2DIWRUopSqXQLfLtB722L05sDpVRj5cqVr75mAYEF8uGn7riRkeVlVFBi74kWU1mOKJbRFkyUUMg0XpIx16jj2pxkepTW5BFm69OsWLmI910+xLI+j6GlPeybtPzlNw7x0AsnyJWH9AMqPUMk0qOrp4+f//hP8u/+z1/h//m//w23XH8tk+NjTExMIKVCCXe+89vON5UlcZs87WB0jJKa9WvXIKwgarTQc7MYE7H70CgT9SZxMsXZqwe58ZLlOHoKIYuIQh/P7NzLi9uPkEQthofKrFg2QFe1QJrFlCpdjJy1CeU4tBuzdFrN+dIKo4mbc5ikg81iHKNxrcGmCa7NMZ0GojnFVet62TCgKdHAcyRp7jI6nfPq3nFkGBKUQlzXo1quYbUmiqP5WlpXzbul5JoCCWcNldg4XOS2K1bxyfeuY7nbIp3uUM8F00nOM3taPLB9Fl0KkCIjjlqkUUKr2abRamFMis5T2vU6nXaHOE4xCJTjkltFnEGnk5KkGVmagQXXFUilyUxKajOkJ3EKHm6gwfokaZm4PcXVF/ZzxfpBVJZicMmMJMlzWu0Ym0tcx8NzHTCKB54+xraTgsyr4QrDyKIyvmvRbshc5tLO5s9HSsjyjEa9gTIx2JxMG4Rj6SSayek2Mo1ZtajAzZctYc1QgMqh6knQmtmGQecxbp7ja4PMDKkOeOjFKf74G3u5e+sox+ciVoyUqHoeZU/hZE3ydkxuC7ywd4ITMxlJZrFpm66eLpywRGo8MhugtcKalCyNiTodpJCElS72HJ3g+ESDdjuhXm8TxxqBgxQeaWppt1NarYw01disw+Jiyoc3D9BrGsy0GjTiaXSS8+yuhFePx+RWomOHNNZYKyiUy9QG+ukZGKDWNYjjzltO+2GIweAqqNaqxKkmTpIF1lbieQ6lQJFEHaK4ycT4KZLE0Nc/SE+1Qn+tSBI1SfMcPJ/pjmAq9hmd6ZAbjRUJFo1fKLF/PGXX0TrWkRQcn56iBRuRS00uM+KkQ7OTcc9D+3jliCbPwZcCqRy0dBHCIXQsakH9Jo4TOp2UibEJfJlQMi+L1pE9zv4Xj1yQJ5kQUgis+o4r3Gvn+02bNrlnoq4TkFmWMTY2do/jOGcko7dAxAhAu65bq9fr1wN86lOfetcu7N344Wd438oNxPr16x0hhB4eHt4ZBAHGmO/7hVxI10jP8w5v2bLlVUDccccd+p02+P39/R9IkuR1gXtjjFFKMTMz8xBQ503WJJ/eANx4441xX1/fm2JU/7EdfxzHPPLII1YIwbZt2972sd2yZYvUWoslS5bcU6lUMMZYIQVGawZKBW7esokgjDhwYorf/P2v8oeffYCJOQerimibArPE7WO4NmN0LubzDz7PzmNj3LJlPR+5fJCLlveTz3bQnmHboWnG24ahZTXccomgXAOvjPZ7sG6VarmLNUsG2bByCTddexVrVq2kUqkQJSlaz4uU+P58fa2SBmNidHMc25igEgiqxRAlJGlqabQiTpyKOHB0Di1SiFvcsHkJm9d1kUcJGoe26/GVB57j0IFD2GiKUCUsGgwpFV2MVWgcIKc5N87s9BRaaxwl6amEVAIXk1tyLZjXNlAUXJ/A8Sk4kuU9gi1n97Cix1DyXawokFufDElsNUExpFQsIrRBynlHrzhOSeJ04XvmJayyKCJtT6OiMS4/q8jPvmc1F49UUQqsNTQyn60HYg7PGILQw3McbG6xmcVRAiE1joTQn/83KRXK9ah1D9A7uJigWEN6IVkOUTshi1MkEikdpHJJtaWTaWJtMMqhXBkkDMqQt3CSabZs6GJ5NwS+h1cukmNwpMWklrl2SppFeEjGOiF//vBxnt07i84y1g17rBvyyHUbbTooqxB2wUJZKhxHUgoUjrBkOgNHYlXAbCMDofBsRMFOsqjHUvCK+K6ilcCrhzM6QpIkFnIohRIpixwcg7rTQzuvcWpmjpXLoCIMcZyTZBqdCtody4kZy/4Jg3HKyGgWO3eYPc8/z6mD+5G5RViwCyow1lqS3JJaSZTC2GyMsS4mMySdlDTOSeMMxfyzksUZ7VZMkkLcaXBWn+U9Fwziuxbluviuw4yt8tjuFlFexHEkpAmTJ44wevgQExPTTE03ieIMbQS5ttQbTbI8QwUhk42IVpJhUPPzi9EUQ0VXdxVH+LhSI2zGzNQcM3OzWJOzbvkAQ12KTpTRiBNGZzNePBLTMQpDSpxF889lktPQPq8cqtNIDAWnwPplNcpOhJSCzFqkUpSKJdrG4VsvTZAbj1LgoxyFUS6VrhrV0CVud1COQ7FYwPMdorhDpjN6nZME9Re9ozteHhYAyop57Qnx3eZRq5Qiy7LHF7KO8k3OhxhjWLFixVixWDyj7C5goygSX/rSlxTAo48++i6yejfeBbzfLTZs2KAB1qxZ84LjOPbNnNtpG8XVq1efEN8u3nx98XapNAA89thjr5vnPz0Brl69unUmapJPNwr+2I/92KTjOB3ma3rPyIVLKWWe5yxevPg2Y4wLZJs3b35bUxtXX321EULY22677ZFarWYAR0llwbJy+SCDvQVMqpmciah2D5EnmvHxaaQX0M40Dz/9DA888TSPPP8KX7znm+D5rFm1hN5CRlHMoU1OV3cJTcb0nKZWDlm/op+w0k0mA+Zyh289t48HHn8JhII8o92YY8miYf75P/8XLFmyHNcP0UKSY8mNxczT0sRxRDo3Tjp1hKGSpezp+fxmqZtaTy9xGvLFrz3HiSmNsIL+0OGGi9cxXBHYuEmiHQ6ONnh+2y5cYfFEh8DtsHiwi06zQatZR9kOcWOSPEswwiFK5hUcCoGLMJrcClJcav2L6WQ5BoUWLsIkjAyV2LSiB92ew80bDBQNa0d6KBcD6o06U1NTxHGE5/m4jgfWYrSdd5vLDJlx0NJHOD5Z2iZpjrNuiccd1/Zw0Ug3JcAPBDNty2PPztBJfYR0CQKfMHQRGKIoIstylFIod54BS5OMmdlZmo0mnu/R3d1NpVKmUAiRUpIbAbgI4VOt9tPTvYhSuR8v6GO6lROJmFK1Skl1sbiacv3mLgqmjs5iPM+jGAYUSgVcL0BYjTU5uVtiNAp5cu8s+0ZjukPNBy9dytlDgrN6NUtrAT2VIoHngnIJAofFAzUqBR+tDUmc0Ek1062UHIWnBIHICXxLO8tpd1Ia2uGRV2fZfrRJ4oREVpGLiEZjjjjSeN68hmPgwIahgGU9Lh0tcEoD+GEJ1w1ppy6vHp5jui3QScKVK4v8ws0r2LKyyHAQIfKI1DpYFK7jorWm3YlpxZp2ZLBGoqSD43jzGs7thDTNcACHHCkUHRMwm7rMRTnnb+rh/NXdyI4i0xmRjNhzMuXFfXM4lSK+71L1XKqOR9UpUXAK6DwHY7BmQflCCPJc02i2UMoh8L35+cNqWlGHfSdmyUQXbuCjHIvnegg0QkB/UbC426VcLIKSTMzGPLXjJDk+lVKRUqlCUCgChlZq2TPa4eCpCKxgw/Ia549UCa0h9ApI5eE4Dtb1eenIBHuOzdJuxwg9X6rSjjosHuyhq1ah04npxB2UUni+wlpNQUsq4mVsc9u8GrgVIPR3XZSstbZQKOC67q48z3mz8/3pBudrrrmmczqjdyYIjtMN141Gg+7u7muttWLr1q32rU5lG2PEv//3/95ZtWqVs2XLlu/rAJwtW7Y4b7Tm2PM8/60q2zhDbP5bkTX9kQC875jRPd24duWVV27/8pe/LBqNxrcNEr4fhrdcLiul1LeSJGHLli3yndQ9unXr1sRa23vOOedco7VGSqle73UODQ3tX2CH7Zt8gA3A4sWLd65cufIosG6BGX/TT/bpDcOBAwf806UEbzfLe7pR4+abbz7S29u7+/jx4xs8x7c602LNWYtIMotOQlYuX8u/+lcX02mNUSsXIZ3j6a0Psu2Jh9mwYYRO1OCSdUOsH67QW7UUSxVakUNAyrl9Xbj7MzrPTdBdK3Pu+vMJCt34hZAnnt7BH9/9AMVClQ1rN7J65RIEDqOjUzz+9PNcfvkVnHfO2SRRBLlGCoEwGiFyHnz4MRrHd3PVpgF6S5KNK2ocHD8JbjdSCLzA49DJGZ5+aZzF140QdzqsHuzj+gsHuPfpI0xkNVKl2X9yBoxPIGPi9jgFr8w561bjBJb65BFOHt6DzjMMDnFumG1HBCJh2eI+Kh4kaKamJsmbDTKdYTV4SuDqlHNWdJNmOYdG65RcWL+on4I0uJUqjnIhz2nXp4njGJAIKRAWsjwnyTIcGeIHDn6xTJamxO0m3Z7litUljp+Yom4NbuCy51TE4bGENYP+vEYvGmHBVT5SOSSZRtp5hQYpJFprsiwh7Wg6WDzPw/UdhK8AiVSCTpyg5zSFQgmLIBc+L+0epdrrs2lZF4718Em5cIXHwSM+97/aQAVlJBm4Dq6jEFpihMHYNkopjs4qvrUzYqAvYH2fILh8EeQZg0UHree7+7UAq1OK3nxTlbApLg6pzZntdJhpxbgSimFIKUgRXhMdS3JlSI3H1LRh6KJBorhJozPKbMvQbKToRKOERFnJkBOweU2J549P0Gy28VWOkiF+EHJsrMHRyQ4iTPFaHdYv6mfFokHGWpYvPzrGrllNZg1SGALfA22wWqOsJEkScmMQWKQQBIFLmkQYKfF9jwCBdQtUuvvx/QDlxrzvQsnM1En2z7QRJOS4PLRjBusrzl/RQ48bo/MOadRAuB6eI9BaIAMfx3FoR9G8trLV5EkCbkDo++hc00xTHn55nN6CzyVrCpQCg6OKWNEhjaHsSgYrij2TmnLRQ6aKRAqyVozOwQtDHM8hRGMSmGrnvHq4xfrhLnp8w+3XbaTZ2s3eiRaZE9DsJHhKkBnJjmMRZy8dwqWJIcfioLWhVCrQarWQwqKUQAjmFVhsEddOcsE6K+55yqGeC6SwfCdeZUE1R3iex3vf+1597733cvXVV7N169Y3Mx9qgEOHDj1gjImBgDOkvX56vh8bG1v1dikh+b6f3nnnnTmQHzhw4M2sxW8YzL3blPcu4H3TseC4Jm666aZRYPdrANj3w/RK13X11Vdffexv//Zv+eVf/mX7ZiaLtyDs7/zO7zA5OVn7B6mh7zoBlkolDh069NCZPJE8z8Wtt95q9u3bx5mynFy4Z9oY0/vkk09eBjx+8803y/vvv/9tHeQtW7ZIIUTykY985LmdO3ZsMBrjSyVHVi7i+Ogki2pL8KUFkdLdvwJXZtjWOL1qhhsu6OGc9TVcW0JZj2azjuvPGwS40kOpAkLG9JZLKHMM6cX4ZYHySwjXZ7Ieo90y5d5FtNKMHIX0ixw6/ir33v9Nlq1YRalY5t5vfoNly5az5YorUVKxc+cOvvK1exmfmqJavoQr13ZxzYXrODoesfP4DNYvkKMxns/YbEpsEjwsoRTccNkqxqY7fPPlCALJsfE6e/af4uwRF2Gy+c75ksA6GblIidt1cqPJhUOc53SSjLUjvaxZVEIk9XlPaJ2iTEJuMrLUIqVBiozuouS6c/o5f2WRwFUM95aRaYQWAq0M0uZYCwaJwICxCCRKzDtWWTsvieU5AY50SBNAw8rejKGBgKnjimIAE0mLHUfqrBhahM3r87Jq1sFxfJAKI8DYHKk1Fo0SCt8FhMIYCwtS0MYaHF/geoJASKKoQ6edY4wl9wNmmjl7js0y0B3SazUWl4rT5P1Xj3Bo7igHT2YoV5DaDBcIPQ8ROrhJhzRO6GQFXj4pOOdEkxtGHJZVDVJI0CmZVLjWIJwF7xOTEjgLKW0NhWKRVtxkohnTWw6haamFDuUgRudFbEGSaYXvlkkbDdqtOQgUkfFoRIpUC1xfYwkJTcAFa6qctbvD7oMNbOhirYsShmasmWrkLKuUqUdtSFqUy5qV/RXWL+viUH0aowKSOMdIges6CD0Pi5SA/LRLt5ivV7XSIco10rWEyhAnbXSnRbvdIMvbLC56LOvL2D0DnvGQUjOeF/m7Z2cYn2hz83l9hDbDJLOYVM67+sUJwkqUckBKPMdlqLdKd2mORiPGhPM6w36xRJwl7Dpa55yVXXSH81rLRmqMMbholi4qwd4ZDBpfuWSIeQZNQxLnJHlG4EHJD0idgFOzhk6WURMp3X6HGy5ZwrFvvEIzA0eVEAu/d3gqxrolHNEktzmO8plrNpiamqFQKCOUJY3jeY1jIDUZJJJlA0VWDjm8eCxBCIn9zp5BFlDW2vTYsWP3vGYD/6ZAqRCC//gf/6N94IEH3KmpKc6gxbCw1jI1NbXYWlsRQjS3bNmi3qI1VwCMj48vWb9+/YfzPJffbzOf1tpWq1Vx0003Pf3rv/7rJxfkUN9J0qXvxg8S8L6V6ejXNhq9973vndizZ8+676ewfsFlS/X19dmrr776UYCdO3e+7s95q1Qa/mFaIMuyK6MocpiXcZGvA/DS3d3Nr/zKrwT33Xcft99+O3ffffebPSVXSpmtXbv2b5VSG4wx39Pt7Y3MsXEc+1/4wheqAFEUiYVyh9N6w+L1jNebSfGcZsGXLV52T61c+eTEzJwoh4plXSV8aZhO6/iuj9eoY3NFWpAQHef8pd1IUaIjOiSxIRBtSpUA6QXoNCbwFUdGZ5lutFixchU/dUtCO7dUq1WskjQzh5OjU2xc2sc//2c/x6K+LqwTcnx0nAceeZhCTzft3PLnf303uw/uYUOzyZYrL2WuPssD3/omU40OqVNidqaNYojBqsNHrz+X//7Vpzg2oylUKgx1WzYsq1ESAcYXmNxQCiRnr13E4y+/RGYLNCLBX937Av/yk+fTpyRZexJtU8LuEjZN58EeLnOpYKaTUvYDylmCMkUSR5FFEdJ1yKWLIxVWxyTpfCo2bTap1sqsHKogpMBkKZ1mhJvGKF/Mg90EpPTAycjiBjoCbUO8apWurn6k9BA2p90YI7VtXARV1WHtcIUdJ2NarZwkt7xyMuXiDqwue9hcklmPzKaQZ5xoFegqKfpdgVEaRI7OwfE8CqUixlqMzsmzBG0sQoPyAiphFc8LsRYyZVh7lsferfvYNQrXL/fIZU6aBSwpST56zSBfvO8Ik3EJo3KyPMZmgr5aL64jmU0aCKuJEsPu4w4XrbAUDWgJidRgFdoInDhHO+C6hoEgJ5ACKwxpnDCVaY7M+Qx0h6TRJIt7A37qkuU89NIE+xoRgpAHnj/BmiWC1bWUPLNI3cEpQyHzsGmCFYp6PkfFaq5eX+L4ZIoW86A1NTmRht1HmmwY6KbkO0gUrVThZwm5Tki1xvE8PJFhU0VifURuOTgbs2lJgDIWLQsY28bqNkoElFwXZSHX8w2JzeYMfhDiOAFBwWX50sUUDh/BpDnWKKSTgFvl5RNNVgxOcdFQgThNsK4h8AKs45BnOXlucCQIDCv7ily/XnPPq9NMyxrWWhxyjILJGNLI4IaSRGYI6yJNjpWSxUNl+qtNTs66ZF4TIeaVVsLAIc8NSabpdFKE7GCFpN5OqMcO874zGSu6JMO9BabHHXzXIY9aoCQn6yljs9Ms71Jk0qOYa45PzRKnFtdvo00NjKFasHhWok2EzAUDlSIjwx67RhOSXPHaXtr5GVPMZyGkQOucJUuWuL/5m7+Z/9Zv/Raf+tSn3pRN+2u01xvGmFeB8xbWV3EG1jVprcVxnNXPPPPMANBotVr/sGTijLCip9fKl1566Xzf9+9+M+uwtZY0TRFC3AHc/elPf1oxb870ulntfyplA0IIFsw23lQW4Acd7yiLvNONRlrrbwRBcHqn+0bDCCHwPO+VTZs2NQH5ehzW3u54+OGHFy1Y/JrX8bAYQLZarSPvec973rQk2en4hV/4Bay1XHLJJXmhUDhjD+Xpz5menmZ0dHTV6dTR2x133T0vT/Zb//m3Hi5UqtPGZPL8tYvthjUreOTJp/nMn/4l/+2LX+dPvvJN9hw/jLItlG6glcW4Ho7vU6x0IaRC5/Ni+tpYHMeh2azTiWLK5TIXn7eKG6+6lIJfxBWWVmOOWqnET33kdlYsGWZ6ZpY//cKX+Y3f+a8cOTrGjTfewqnJaXYeOsji4UVce+UVKCU5ceIEu/bsIzNQcHMG+wpIFwwJQ92KW6/dRHcpp8gMZ68osmz5IsbrCUmS8f+x99/Bul3neSf4W2mnL558zs0BOUeCYAJIisE0KYmiyJFly2pbask1bk2XRzMOquoioe6Zsbo8ck/LHrU4cltSu2USFBVISswEQBIMYABJBCJc3JxOPucLO64wf3znQpBMSQgXEty+76lV99ap8+1vh7XXeteznvd5jA5oX3HtoTledf0BnC1wccYz5yqOnlkjSgMqGKhTbFXQaisW56aY7hkSWWGHm7QZstiGfmYQgI7SiUOViZFCYJKY7tQ07f4UUscUVc36xoDtrSE+OHQsCdJRN4LceohqWsqRBEPSmiMkhiZsY4ttBmtnGayfZby1jLBjUtMgVInFcfm8YT4e46QkEHHi/ICvPPw0o1rjgkJrhVKSUSN59Oh5Tq9sENgxCfCWENyzC3RlFHGaECcxRoBsamyZY4sRrh4hqUhNyuV721x9xS7Ob7dYtjFGS6KsS7AFr96b8JY790JUIoFURSitWV/bZDyqICgEE8qGC5raBwiCgCBIgdYTVDKEgEdSNo40lgjpiLMYJQ1lrXn4++fZGhVoLdC25KZ9CW+54yBtoXFOsVEHVgcOGxKKSiGEwQeJrSfc5Lx01F6CDxyYS5ltQ91YAgapDM5rHnl6g28e2wadgq/RUmK0ZmNrQFU31FVNFEni1KCMRiUZjx/b4vi2wLczgirQ0mKkobElTVOCgChNmJmbZX5hgW63h4lSispx+tQyrvFoo5FaIaVi3NRsOsHjp2sq3UGZSUGibSqsbRBSkGYxcRoTcHi/xQ2XdbnzujlaugZqCA4J5HVDVTc47/HB453AA95WzLUjrtgzRaRARBMed1XVjPIx1k12POKkhRCaug5sbo9ZWdsir2p88KSRYs9CH98U2KZCKGi1UvICVjcLlNY4b6kqxzgPZK02IUCZjwk+Z366RSdTxEmEloKFbswdV81waF6hhPtPdXhFAPykwFYIvPePAYOLOIdJIUSutX5CSnnRtHgvAGEnT54Mv/Ebv5HAXwuFLVRVZV9MK8vSlmVpq6oqhRD+JerZX4r/jOIVlfDefffdCCHC29/+9tVutxtezKonTIL9+/cfFUJc1GKsi/amhiCMMW8cDodIKZ/vBYp9+/Y1SZIMn7Pt9ZLiySefDADXXnvt6Z3V20XtD845oih609/YqnQyg4gkSbbmF5ce0RLxUz/yOj8cbPDAg1/n0SeO8NVvfZuPfPZ+PvSpLzBYO48JDT5K8NIg3MSiNIoMUmuEVGhjKMuCG667irte92oSLfEOpJxsqQrv6Lcz/t7feR83XH89VWP5/P1f5PNf/ApLu/bxS7/4T7nxyqs4cexpejNt3vPDf5s7b7uNSEWcPHGac+dXUdow3zXsWehT2IY6OCJRcfOBLj/33lfzX//w9bztVZdx7OwG/9+Pfp0vfvcs2wU03tGPHf/wx97Im289RCjWieXENczWQxKjkd5ji3VUqDl8cB/75vtctafP627YyxW7Oly2ewbf5DRNhfUQhMYYg1aKJjgckGRtFnfvZWFpH/3+PEollFWBNIGgJRbDM+cLHjtf0LiAIaBNQqvbZX6qRSsGTYVvBtTFFpEKdDNDpx2j0g4H+oIbd2s8llanj2l1ObJccXYo8FpPbJ+FZK2QPHNum8pJghCUVUUcJXS6XXQkqZqSqq6obUUQHqM12hgio3GuoipHDIfrrJ8/h6g2mYoqvvLNR/jwF5+hqAyxsMSRJqPiDTdNc8c1CcqWxGaiMwuSsmgIflJzH4Sg8W6iGKF3ELzgd5iSAaEEFkUIkwI4SUVZFzgv8KQcO1twZm1IQCJcQDbLLGYVfR0RvKYRUFeeqD1De2qJLG5Tlw1l6Skrz8pmzvoIHI7pNHB4RjMe5VS1o6kdAU0T9fnSU0OOb9RYDypUaOVZWJoliiOMMlgfqEMJoiIIzblNwce/usLTm55GWlQQZFGXbr9P3E5wIVDVNeNxzmA4YDgcko8LtjZHnD23RlE7CAITKRbml4giqBE8eS5wdLMgyjTah2cXMheGtuA9URoTRYKUnCsXEqZ0iQwBRISUk50vGwLOBxAB5x1eSCSWxNVcs7dDFtfYEOGDQCsNYTI2jccF3jmMiUjTNs4rxkVNVTYMt0cI4dg930WHhqIsCEEifMNo6Dm7USGlQEnHRt6wslbgg8OYhDSVZIlnutelqXKsr1FSkoWSu26Y566bpplu+wkwEHaQ3Qu0UBEIwfud3a3HhRCjizmHCSG48847Xw7ZsAYQe/fuffcOeKVe9uGdnZrJF9GEEAqIy7Js9u/f/wzA448/finxvZTw/vXFBz7wAQdw9dVXfyFJknqncz7vTnhBGDlNU7TWn9p58V45N3vn/LTW4fz584cuSAA9z+0odu/evVGWpbhY20MXCvkefvjhzxhjPHBRB6kdSTK1Q/IPANba8HwT9gtueS8lbr31Vl1VlZiamf7i7dfu4dorl/wffeJPCB4OLs7w1juu4b0//BaOnDjHkWdWcDbG6BitYqSfuGGVZYmUhihJ8Uwcp5ytqOuCsixpd9poHU84jWVFU9WkcYwUAS01d931Zn7pn/3f+Wf/1/8Lh/YsMVo9xzvf9Dr+6S/8PDffcD14WN/c4vP3f/FZuH+uN0Un62GiLt3eIkmUEAfL9Qsptx2Ygcrx+a88xTePO373/hN88fsbiPYCrTTh4LTi5374Nv7Je27hH73vJi7fPYWtJBiJTkYYMYBG0OtNccv1N3Bw9x4ioVhfHvPYE2fYLKD2Gu8CRT6eSIr5SQGYs5b19XVWV9cYjcekacpUf5pWq40PTGgDAo6e3ORjX93g+2uCJo6AEYl1RC4lSE3QChnHmFZGGQR1kBAkRmXMZCm3X7lIV9fURQUy4fw2HF2uECZBCItHsjb0bBeeKG0htSYAznnKqsb6gIljpJJ4H/ABLJrKK4TJyHqzEGfkNZMEulEcWmwz27d88/tjvvrEAOHLiXyZyuirbX7qriUuX4oYjkcIII6iiWrBzjAqlWIwLKmtQ5sYbaJJgRsC5zyNa6gqi0LTTxSxnCjCaCkIMqYSEZWfoNh10DRNRWYs8x2NbMYsTUXsW2xRNQXjYoAIY6a7GqVBasPm2HLsXE5QCuNqbrusz64pTVkUlGWFROFlxultybeODXA6w9YVZVmA0oQwYVwLpQligpJ662hUj6fWUj7xpZOc34LaRgyHlroWmCid9P/IEAg0dYOzljiOSNOUVtbGuYB1k6R0c30ZQ0UaaUaV4Oi5LaJI08ki4iSi1UpJ0whrG7xv0EYTxxmphK6RZEJg64D1AusanA/EaQsZxc+OOVEUTWT+kFyxlLHQDTRlRdNYEAKlDFLqieOb8xA8LgS8kMRph25viiSJEcHSzzSdRBElKTYImqqkcXB+q6FuGoxQWJEyzh3eT6gmSk2MVgaFoFE9hFQT5Lkp2dVzvP6mBfYvJSghkM8O5uLPjIgCwZ133qkv8jZ3CCHw+OOPf3hnB/Wimg5VVcXHP/7xABOt+RACzj2rBvpKA51gYuyx/trXvvZ7AB/5yEf+UsT73LlzYmf+br/Ueek/x3glXvML7b/ylXhjf+iHfmhlfn7+7HOTvRcS09PT4U1vetPpC6jxK+jhCIDBYLBnfX19fud3f+Uz8N77JEk4ceLEx4QQ4dZbb70oxYbvf//7AfjN3/zNZP/+/fLFdKC/JLlX3nv6/f5dwAJQ/U3c8ws2w/t3L33uJ3/8rWxvreuvfOtJShcz25/i5muu5OCuPhurp/nMVx9hvQBhx8h6QPATzU8pwCMIYvLCR3GElJL19XUe/t73WF3fAmkwSYcTZ1bZHpdoHaGkIooiLrv8MDdfdy2RVnSnetz5ujt5w2tew8H5JYq85PNf/BL/w//zV3jq6DEmxEVHFMVEJp0kKQga6xEqQrrA+hB+7/OPcGKlQkUd1puUh0+MOTeKaXSPwXBMIgrecvs+XnPNHKkIhKTPkU3Bw8fWKd2kmKzxNUu7l4iSFg8/dpxTqw1ff3rIt0/mWNWmk6V00wghQSqNCgIlBK00JokUrs6p6xwbGkyUYHRCpCIiA7sXphgXno997Rme3nAkRpMZhZcpQhqUNkRxTH9mhv7ULKiJFSx1gTSGQ/v63HYghWpMU9eMS82JcyNq7wk0BBSDYU1VT7aypYRWu4UXkqZ2NLWHIEmSFlnWRghNY91kQdJ4hDCkaY+5+T1M9WeJW132zre5+7pdaGI++fAqx1Y9mDaFkLiqZFcE73njZfSyksY2OwuhSXEXWBDgAtSNwzqPbewOghcQSuKEo25qBqvrLGSCxV5EcALhapyvyK1jOHZEUYaKDd5HpEpwx7U9bt0Dr7+sxUxcUY838LYgVZZ2IpEyYIzESVjZdtRoXFGz1DZcvhDTjgRpmgKBKs8Zl5ZvHx2wXmiStIVQmq1BDkFC8AhpEMToENA4muAY+YjTG5qj5zyV1DhRUeQFZVHReEeSZezes4e52VlarTYm1qhIEKWGVqsDQmKdo/EVrvaT22VgbSzZamIa6QnBgghEkaHdTkmSmKZpAIjTBG0MKIkQAUnAKIULARcCUmniOKGdZUgtCCbG6BbTLcHle1JkVaGkIvhA0zQ79QExxhi8t9RNzSivKaqGIAJKSZQItDSkCmzjkSqhlWaYJCL3ivGoohxXjJtAEKCVwzWSomgY14H7vn6Crz+xjY4SAhInEgQ1063ArqmMuamMAMhnlTP/dOyN4oijR4/+/sXkPt57770AvOMd76hmZ2cvNpgjq6pifn7+LSEEceLECcsrOC7Mc/Pz8yKEYF7MPH4pLiG8L7UThp3thjJN068ppfAvoFJup1pTa603fuEXfuGr8KdyLK+khPdf/+t/vQjs5gXIwsRxzNvf/nazg1peLEQ9ADJJkvPD4fC74j+ponjJK2jOnj0b/dIv/dLf2DO4996J3N3P/r33nv1bb3wNvVYiTJJyZmXEmdURn7jvazz0rYf42299Nat5zfePnyKUa1CvEUJNK42I4+hZfeYLiIUPAmVislaHgKRxgdWNLcaNp9Wd3lEJ8Jw7f5777/8S//63fpd7/+jjfOV73+PJ02dZ2xqzsTrkc/d/mXv/4GMcOXmS3vQ0WisIllGeoyOFiaAYD7AEZKuFTab40tMbPHhkk6BjZLOJCDlf/+ajfO5LD2OTGczUEjbKGDmPqzWBFqdGJf/23q/xLz/4IF/6zglCLLDkVDaHSOOjjCbpsiHaPPT0Fue3Ssoyx9U5KtKUdUM+HGHrGiWgncW0swRCgxcO5yUyxBhhUMFy/eXT3HJlm/PDmq88toZQXVSmcW1DpAQKh3ANvqrwTY0ElPYoN2S7ztFxyRtu6LN7VkyQ9MazNaon0lgiIITEuUDwIIWkKgvqugIUOopQUlPXjtGoYDwuqWuLxtOKJE0+ZPXsaTbPL7O9us7WWsHWeBNXb3HFVJ/ptuDEQPCxryyTV45MlyjTZ1wlXLfX8Nrrp3DBTRJc57CuQUqQUqCjiDTLEIBzlqqeIItN0yCAdpYRSUE/ClxzaJFgBTLUKOXwQjAY1jRlhRKWzHSIcVy92/F33zjDmw63aGHJtCYWim6a0m+3wE02ULzUrGyV5LXHB0UsPfumI6QvEEoSgieJBJ3UsDoMHD83QkcZUZRSFCUigA+OunEEr0lkRKTAupy8HLIxbDi5UiNaCelUIIn/9D33zrG5tUle5NR1xfbWGmU1wrqGqq4mdCAdTSgvIsF7gzdw5OyQY2sekU5stq2zeBxaS7TRJLFGqUBRVzTCU3lPnCmSVJBmKVFkyKuGJE0wkUZriZKCJghKK8HX3HT5PLunkolqx04BcF1bXGOpyxIhAlmWkiQGHyzON4TgCN6TaEGiJUXZMM7riVawtJxd32J7bAlOMhwXWBpiJZBBYpIMr1ocX/F86sGjbI0qtDE4neKlRiuoi4LpXkIai8mCSEwK1i7kUtPTM7zhDW8YPheYeKlxQXv9zW9+88kQQsFLokr82QT9glTX+fPndxtjwisN0f2Lotfr/Wdzrpfirznh/eswDbhAQbjppptOK6Wed0d87qJr7969K8DwxWz9l2X5slVg7hSpce7cuWtXVlbChS2m5xE6TDRTPg+wubnpL9I5hZ08fDQzM3N25xlfHImGyXX54XCo0jS98zn34K+1g3/rW7sUwOFd0bu7acAYZV9z65XsWUgxynP0yDPs23OQG667muHWKSKhyOI2iIYgG2rf4JzFSAvVkOA8TqQEDEeOHEdKxczMDM471jdWkSajlcwyLnI+/eA3+ee/8qv88q/+O/7jxz7Lhz/1Uf7X//gf+NB//EM++dnP8f/76If56ne/w/TMDElkGG9to9BUjeDUuU2eOXeeuqlp6YSo1SdNe3z3ZMW9n3uYRsUUTU0QimA9nTRBpT0ee+YZRlun0Y3kifOOf/kHD/HLv/0Q//ZD3+GZNUs8tUSr28OgkM7QuIpep0Mv6xFsjU5iVmvNg4+fYasSeFdTFANqVxNpMaEIMGlIgZQC4QXWWcZVQe0bVByxMNPn77zlVvbu7vHFpzb4zNfOECowCrQ2GARKRqh0GtOeJ4rbxEmLdGaGNDOIpuGKhTY//fpFDi8YWsoylRm0NIigCb5mczxmWKQcW7WMagijhsI68npSdKSVRAqoqprKeioncWHCSW5nCVp6nC0Y2y3IR1CMaYwleEEiNN88VvGlh5cxUtFIgRceaUf88G0LXD4L4yCJtMZ7SZARPlg2tiuqwiNlRRxpUt0ilh4jJkoa+XCLShms9CykDbHxIGMSZZAmYWgDWEvIPXljKX2NFp6Zdkwr0xTeU44nShQqbtjbt0gc1gqaaorBqKKuA0EGGlmwMBUwLcNoWBGCo0kEaaxIIsXTyxW5nRiCHFpUxLFHaIMUDh8clRfUHrI4Yb4jibKIIxsVp9YqEtOi0+3Q7WUkkSB4T101WOtAOrIkQSezlCGGpqSuasrCIyuP0QKjJwVmq5VieX1EisbEEwUPkRkwnkAgCIEWhizp0mkrIiUZDz0NDU46Gi945FTO0IOiwdlqIh1oFMSOxsG+XsR77pxiT79GhzFSGxwTNDvRQJBUlSeNNTNtgw4eZIITMW1TMjUTk7RTEm0ZNjWi9jx1puTjj5XEacR0KmgqWN0ICOlItEQrQ9JNOLFZ8aWntjEqoIJH+wjpDRWORFmWptLn7PerC/+VUorybW972xm4eNzSC8ntrbfe+ogx5jwg/tMJSDEhVEx+JBPaxYV24feTqVU9d4oVQNjc3OydOnXqABBe6aoDAP1+/wXv079cc5gQgh1TkFdmsijli84FnkNtuYTwPjcuSEm12+3Pzs3Niee7gxBCwHvv4zjGe/95KaXbIc6/YlZvF1bBm5ubd+z83z8fDV5AzM3NiYMHD56CPzXpuJjndfXVV4+e6+F+Md5fwEsp5SOPPHL4b+qeX6gWPvL0k7s/8od/xO/98edCXlYo4WmqMQszfb71tW/ywV/7INqOWZru4xwIEkRIaCxU1uMD1HWF2kGeQnAszs/Qa8VIX+Ftwfb6Jp10gTySfPhzX+S3fvdTLG+uMLNvihBv4beGyNXTfP87X+B//8i9fOzTf8xj3/0afrTMW+64hv2zCbYcIXXMqHAcOX2abn+KVtpGhICwNagYHWcQJkUvAUkIEqsTPvnAY3zi848SdAeddfnyN47w1UfO8OjxnEee3GJ7WIGtmWqn2GqMUhojY7omMNtyJJEiFBWZEnx/uebj31lhzfdIdEQnEohIT65dwLisGJUNtZtotCbGkCYRxiiUVAxHY0xoeP31+wlNyRcePsHJdUtVVozrGq8kvdkZ0l4X3WkRt1uEoKgtRMaQRBPJsmv29fnpN+7jJ16/wOuvncL4nICgCZLN3DHyCZ/+xkkePj4i7s5PquStZ1Raai/IOjP0ZnczNbcXFXcZ5A2josH7ybslJYhQ0zSWupG0EsF0Otle9zrmE986zzeOVWjXoPWE2tLTFa+7+QDalxQ7fF4QRFoyLCyPni5pTJ/gHEYphIpoPAhpJrzouiYET2oCsWbismctzlrGVU0QAiklDk/tPQSBs4LaeZSZKES44CnLgvleTGoCgQIvC9ZHFRsjAVKSCMOe2R77F1ok0u5wVSd9WUcp5zdLBlWDEA2HdvfpZxF40FoihSWEBh881jqa0hGZDuNK8diT5xiOoCg9tYMGjVcRWXea9tQs3ZklpqZniLIEGzytVoQxAmMCPngaF1BakiiNE4qj50fkTiOFxzsLXiB1hI4NKlLoJCMymum2YaFniDTYJtDkgSYIvntsmwe/u8GoynDIiTqGZ4LSArE23HzZHD/31qt4+827mG85kkgioogGjXUTQ5BIOLqtlMgYvBeMRhUKRTsyhKogjWLSpItSEcPc8sy5bTaHIxIjmZvuoFNDI2s2N9cphyOUMDj6PPzkBtu5Aybc/9RIOlmKrSu6bUOWTJLvncz3gjzn6qtf/epvwV/NLX2h0TSNuuqqq8yfB4om4XZOYvLjd07oQl3dhd9PNgLdc6dXAXil1My99957BTtqSa/0hLfVao12LuQVI511Kf4LSngvJHP/4B/8g6NKqc3nu+1ywZxBShnuuOOO0yGEl+xGdrHDWuuNMTz11FNLO/p/4vm+mP1+f/wzP/MzF50XdddddwkhRHjyySd/v9VqES7iWy+EEMPhkPF4fLUx5m9kQPn5n/9gk6QZx8+cf/un7/sq33jivDpyZh0VpXjn8N4y1elxxd5dvOU1NzDT89RujECjQkQcpSgdUzUelMbEGh8qJA2HD+xi79Ic+WCT40efpi5zejMp3189xqe/9gj5xgbvfu0V/OLP/lc4NcXutuRn37GXn3zHXvZ2Gt51+y38/E//Xd5wx/W8+tol/v4Pv5a5zDJaO8/uuQ5XH9rHYHOTUVFgkQRpmJqaYmFhHr9zLy/c06HzjHybqHUI3V+k1pJIGep8gmyqrIsxhsWplH4iqKp1Glfja8me6YRXXz/DdNtghGaU1wzlLA+dCnz0waM8vVJRiRi0odtrs2dpluleC0Jge3vI1tYWeT7CVjWhsYS6JDhHsA2vuWKR6/dOcWLbc98T6+RFzTgfU9YVw9EG4/EmItQI4RHISdFZWWFtTdqK6PUNt+11/K1bp7hiUZPICapmhcYFzdg5zo/hkZMllYrpxoY0SZBGUzeewbCkKD3eR7S6s8wt7UXomGE+KTjEB2KlQEUUPiKj4o4r24iQ43XCiu3yO58/yrkth6tyhBAkScRVu7scmjYYLdFGTRYg3lE0mj/+5nm+fnSE0BnOO2oEtRN4oUjTDC0kwnvSSNJNJUoLhBZIAcNxQ+4EQXq0lkRKYuuG4XDEYDjENZYoMROZNWlYnO4y21ZILGnHMrCKJ04XEEXIumE6jbnjihlmWpY0SQiNpSxr8gLWx47lYQ7a0U0Usy1DVeZ4C5kJZHFDLPVkbJWapgnkhWUrB2taSKNpGsu4qBFSI7Wmtp7huGQ4ytkeDKibBk8gig1xpNFRRBkgL3J8U6KV4fiW4+TQI40k1DU0AoiRRmIig5WSJpSkSnDZ7g7tuCRWEUbEeOVZqyM++fUVTqwrklZ3R65NTZqX2CDBOw52au68aoHp2IErJzJg2mAiQyoblvoxwjdsbQ0QSpHoiFbW4vpDi8wljiLPCdYhlMFEEcE7huOSuqmZyiBNFDpOMFGMFgFfWcpGmPdxqwABAABJREFUcXrVcmylQWpJ7cYkUWC2k6GUxMSCxYU2UnggIMSETnrllVequq7NRR4OA6CiKHIbGxuf2ZEmC392zP5zmIWYqI8EKS7IBD/LZhDPwZIuHGZ5eTl87GMfi/66doRfbLIbQnBSSh577LHPKKUsoC6ZTlxKeH/QNvXLGhccZa6//vpndu3atXlhq+T5Xs/09LRotVqfejmQ0IuwxW+VUqRpeteOB/nzKVhzO6jwg0qpM4B6qa47z40LRX0/+qM/qvr9Pj941f/iE17vPdba17yY7ZCLdh4Iynw7GlU1gybCeUUnMyzNdihHW3QTwU/92Jt4193X0TFDvBthXQG+QhCITEy705noeBbFxFLVVuTjIXWVkxcFm9sj+nO7eOrUWf71v/0wp46tcXBqxC3z59h46A9J15d5++2am/Y59HjM9Vfs5s2vu5UjTz3NZz79Jxx/6ntcf3ief/iet/D211zNj7/pdg7MtAhNQas7RXtmF3Xc5+iJ06wsr2C0mbwUO0ofSjqMqMhiQDgaN+L1t1/BbdfuJoSKylVkqeCtd9/G/JRGUiKVxnqJsGNuvmyafV2HcxV50AxGJXnheeJ0wUcfWuaPH15lUGvGlWNl+SyjjXO0pKOXpQghKYqSPC/IxyVN7bFVw3i4TbO1zK6WIiflW8cHFJUn0zHGB8J4hB8PKLfWqQbbQCAyBpiInGsjCaFG6IBJDDKaJFWJMRg5SWKyeMKlXh04NodDqEZErqYVSVIVELbAjgdsLp/j9JnTbA1GhCAwJiYEgbUOozVJmhCZBKqaW6/uc8uhLqOtbWQQnN6Q/P431rEioi5qLDG7O7B/Ov5TNSnhEQiCMJwaaD70uaf5/qmc2oOSgjRtobSZJEM6wnnoJIZu7He24SVSa4YVbFYKLyQhQKQMrTSj3W7RyloE78nzIc57jNQs9lMWuoZQR4Qwsfd9+MgGG40gRIrQ5FyxoJlpCRCBdppiogjrPJu54/RmjQuCTHlmuxqpAsHC3l2zLM1mCBcmjmvG40WFw7OeV2yWFqWY8Fa9pSm2KYcbuHJMaCq8UzgXU5VQFo58XFOVDiMhieWzxWLWeVbHisfPDBFRm9QkRCbCS4NHIqVEGUnQCu/h9usOcnhXC0WDMR4fKhoTsVJrjpzboAGQES4oGieQJsY6jxeKWsacXhuwOa4RSiOCQwWLdw29JHDNwXnmpjoEoRgMBngqgqi4Zn+LO65bQGpLZQtqWxNpRRIZkqxNJzMcXsgwRY4rIW316bQzIMdRcn6r5umzOUobdGxIjEA0BY1tEMHSaWmyWCHwBB+8Uprl5eU/ZmKC8IKUip4HoKSapuHAgQOraZr+uYRXQNAINFJopFDPkhokGoFCMvndpOP/qX3yTgtNU4v9+/f/6HMSy1dk4uO9R2tNp9MpvPfcdddd4oV89pV2XRfmysFgcAmp/s8J4d0JVZalSJLkQTURbH8+CV4A6HQ6a7/4i784AMQryXBCCIExxhdFET/xxBPiha6Ab7/99peL3OMBrr766u81TVMwIWZd1Pv2yCOPuLIs1d/Uqr9uaqZb2l93eA92+zx26xx3XrXA33rV5dywt82VezosTQlUuYJx5WTL3NVIX+CqIYQa20y4vBKQ1lPmJWVRsbU14sz5TZzuc3LT8j//1udYOSPoRhGz821mZzMW0nP847fN8+qrF3jiqRGPPJKj4ik+87X72Dx/lB95693cdMN1NNZy2eWXcdtNN9JKE5SEVrtDUZRUVQnO0tQVSZIglYQQdmSbYjppRsdYbrv+ALGK8I3iwFKbt7/hGqZagboc0JRDFqY62KZGejNB5TINEroy8Jbb9nDL4YSljqOncoyv8SLm5MDw5afHfOzrp3j87JiGaHJfyzHe1cwsLDG/uJv+9CzaxGxvjynzcmeL3hKLQKQUw0oyyB0IQWwUiRY0+ZCmGGJtQWNLhIIkSdBa472jaioKp/Gmh9UdGmIcihCgKC2CmkQaNrYb1kdjvJjwCoNzCOFJYk2aKtJUoIKj2N7C2xqxYyDiPGwPC4rhBvVwAEKRJg3vfe0hrplXiPEGWmZ8/vEhH//mMjKeIs9LYlmxezqaWBsTJloaclIw5bzk5JbkwafHqLRHqMc4Z0njhCRp0e72ibIu/W6LxU6EbRqaxuKdZH3sObNpkSrGWs9oOKIYD5FY4tgQxzFSS6yzuMYR0bBr1hCCQPoIqQIrY8fDRy1FMoNDMh1X7FnMqBqHbxqkFHQ6Bp22OLve0FiNEYJ+W6C1QEkDLmeqK3CNpWkcLtQYIzFRxFYROL9dMS7riY6tjiY2ygSknKRIAYXUKcrEBBTWOnwAaXNSSkxkSJIMIRTj2vPIM1us5wZlFNoEGu+oGkeT1zRljlUaL9t0UsPfuutGpjJNaUtoAu00I+5ELG9uUVWSug54L5BSI6UmTlKQhm1rOLNZMWok0mRopVFyQrOYaWsOLfbRwiO1QWtDWVRsDrbRdps9UwapJwWRsdGU4xHShQka0xTccGCaG/a0oBoxKkvyuiFONEkiEDrizEZJVTqs10RRRL8bE8UxTdWAb+hmGpjYYxtj2L9//7oQgltvvfWi8gLm5uY8wBVXXHFqh38r/jyiiwj4YPFhYuIiggPXELwj+InTotLqz8PBzwI7Dz309fSVTBG4cF5CCC6oE12KSwnvD+ooF4g7bmf1+Re1C3/zorKbn/u5n5NCiHDllVc+maapCyE0f8X3WaAG/NTU1NGZmZljOwDjC37jdgrl3MVuQggnpRz80R/90U1xHHeAakdV4q/6nFVKubqu7385BpB77rknALzjHe94YmpqaqSUElLKcDHazrF8v9+/5jOf+cxtAEmSyBdyjJdiLfwslaSpZTMeyJuu2MPfedur+NkfuY2337KbW/ZGvPOOy3jdDftJpEM3DdopvNVok+B9g6tG2DqnKnIkAuU9kdZoE6FVxPLqNtu5oxYtPnbf13hme529h3qoeMB3T8Affz2jaR1gammez31X8LHvbHDouoMcmO6yO035P//4W3j7ndczNzPDua2C3/7op/hfP/wJfuujn+Lo8oAaSV2V1NsrmGIVFRqGozFKSrQxeD9BeJtS8cN/+128+lU3IVWPJNmHc3B41xSHl+bpJBkKzcq5NQQZ+AS8pBIOk2akQnNoPubdr5nnx26f57YrFzl44CBx1oOmYVQbvnLc8/sPHOPYWoVuT+N1TINiVFTklWWUV9Q2EMUZdVUzznOsyoiiCO1qyrJmWFgwGisDUSum1c9Iuhntfps4kVhb7ShigGBS/BMLTa/dYW52kW5/Dhm3qJ2mJKGyk8KkQe5ZGdaI1ixOtXDCMKocw7Km8B7iiHYW0YoVidF411BVFR6BRyNcRRwaSgtbo00WzRY/9cYrmO0aghM42eL3v73GU2dy+kkEOBbnelQXFBi8o7IWJQKJhErEPLMZWN8q8eMh5WjE5sY6GxsblHVN4wHvWewaOmmM1jG1hVEl+d7T5ykrRxxnxFFMHBmk9FhXgveYSKO0mtA+64qlmQQdW4R3KFESdJtPffE8X/7eGjJKSZRlz64pdGQQPuBdjfc5QmnWNgN5IVBAp6NwztFUlmI0IIsFaRzjfaC2jrp2+BAxLDXHz4xoasOo8BRO4nVKhaa0koaYoBSj8TZlndNqG0wU8JTccdPl7JttMR4Nqa1HSUkSRaxsTYrhkBLna6SRRHGLRMdoATWGhhRjNHNtTSeRFJXHhBbVsKCphhOJNdEFJlbOAUltHdYGkiRlqt1GBkGeTyyFq9ojMMRpTCQdyuU0VYEQkk6nS6c3h5AthLWEqsJahXMGISVZpJnqtiB46nzITEvwzjdczp55SekKcusZjSpCA0JINgYFdeVx3iC1YWq2Q1nXBA9JHDE11UIJEGKid33nnXfGQGi32xd10L+gvf61r33t03EcBSHEBcpgEGJH8i84+t2YvUtdrjk8zQ1XznL1wTn2zrXptSd9caJW4XdyZIEQIkgppXM+tDvt14UQ+s8Bol6RTUoZ9u3b92IXFC/HOV1s+spfCL69mHYxQL+L3V5uhLclpVRCiFgI8Rc5mGggFkIoIUT2Ym7MBRWC+fn5L8RxrID0L/q+57RYa63m5+e/65x70eYM3nsdQlBAtPPvxWix9171+/3kV3/1V3etr68rIH4+xw8hxJ1OR0kpHw8hvKCtlxdIUzHz8/ONcw7nnPTei5famqYR3nt57Ngx/S//5b9UO1suyjknvPfqr/i8Go/HYnt7+0Vf2/vf//4L/XvusVN57/c+/zW2Kituue0mkijg7ZhMWKZEgR+dQVHhQoMIDd6WWF8jtcQIT2YCrhpT20kxVJAtVtdGbBcB0d/Pp771DA8f3yBKMk6dOj6xt408f/LVp/l3nz3D79y3zJn1wFve+Fbe9s6/za23Xs1733Qz+3ZNU9mKBslnv/QdvvrwM4y8og4NzscQDK3OhH8qkj6LS0ssLcxNkHIpUVGEMhFzCz1e+5o7kCrDCoPu9Inau2m3prnx6iWCKxl6w+9+6iFObXtk1qaSXVwjGZw7RVVXGB1xcEpz0x7F4b7HuOGk4j0xZEmE0m3OlCkfe+gUT58fotMOWknseIt8sEk+GpKPR2xvbZHnY5rSETa2KKqa2knqOmLcVCxMRyRpStl4YiVpRRFCZ1jZQmezJL1ZdNpBGjNBkqQjH56jKs4ThCVOMtqtDBEkwXiSxNAExaPHx1QNRMoTx4Y0MmgdEcU9vOzQiAQnDWVdgQgYJdEhEClQJkW2YtrtiISU2nuu2+V552vmESEnFZ6yjvjtz57kmYFEKcncXJvZqYREBpyDqg6UTkKoiLRgWML2IKcJMa4SuCBB1thqg9Dk2Lpgrm/oGkEVAGPRRvLdk44vPFmgZCBrpaRJDyMEta9pnCUETSQEwmhkrDg8JekbTyknlUU6BErT4b7H1zhfBrpJxu5uhtEVQVVEUhOExDcFq9uW5ZFFS0svNiAFvirYHiqsULjUIgQkKIRVlHnNsDY8+MgGRzYKdAQyQNMIQi3QYYfZqSRb2w2r2zXeeoRJSBLFzbvavOtV+5jKHGOrMLqh0wqUss0zqwUh6SP1PEpFSB0QxiDiDjKZQbW7iGyBIytwZjMnS2NMO0UoQTc2HN6zBMLipQJtcELRBEFelQzzESbt0J9Zot1pE2sLrqKsG5qyIMgOSbdFogPCK3JbYLHEXmKJWC1qQu3QBMo6gDHM9wSp9pOFX1NwxbzgJ9+0l8MdT5Y4RNya0F1dzfq2Z7W2JHia2rE1GpK1EoKCpsjpZxOqQwhBIgS33XbbO0IIcw888IC9UOx8MeL9YSJx9q/+53+V7dq9KEIIIgQpABEC9GLJq25Y4jW37OKWa2a54kCfA0s9rtjf5aarprnzxkVuv26ePfMtdJjU2k2MXYJw3ktArK2szP/u7/6u0FqTJEmLPyvp8Ipqi4uLzXOpfS+A0vDnGM0vvl041sXa/bxgqvHnALJnE+sQgg8huOc0+5zW/IBmq6pqrLUv+gS99yGE0Hjv/6LveEHNOXfhOC/onJ4XfHah+CtN068vLCz0qqqy/OWuXC7LMtPtdh+Gifj/C/HWvvfee70Qgne/+91H7rvvvk8+/vjjNo7jv3SLJITgut2uSpLkw0KI8N73vpePfOQjz/s7H3vssQAQRdH6wsLClzY3N/MoivQOzza8xA7osiwTcRw//rrXve6aI0eOfLHdblc79oZ/6aKoaRp76NCh+D3vec/aRz/60YteiCeECHfddZdWSuU//uM//om3vOUt/7BpGruzwHhJsSNF4tI0VXfdddcN991331d+7Md+LN3c3LTOOfuX3VfvvcuyTPV6vXDy5Ele6PPcQa8vvAyrXqrxxuZw5viR42Fw+wHRnYKiGBInHhM1COdp6oBETWSZXI0U4KzDBYdWijiKaLxknDdsrm/xzInTdBcOcWxlwLcfexoZzRGPB/Qyxd9+y1u5+ebr2R5WnFnZxtuSt9xygH6qOLEy4HOf/xQ3H57njptuZlDV/PH9X+dr3zlGQ4t8XHH4ir3snZ9D+AqPx4sYEyecOvUdVs+fpWokOk6IopjGB7ptQyvVz+q9IhVJbx7vSspyjTjRVLXk1MqIsys1l+2fIa9B2Iazy+ucW82Z6UbMd9u0pma47bJ15rvb3PedVb6/LLEhJlNgjeHJTcn/9uUV3nV9wY17EoSKUALSNKGsLLlXCGOwdY3xNaWt8UJgfcBKBQK00Ugh8M6S5w3CZLQ6MzgfqMqCEASRilBS4r1HSIEPDUVeUakGKSSJ8oTgUVIgk5iVzYLNrSHTiQM7MbZwtsHVBWnWQUZ9XKUZ+AItJDJAWTVMJBsUtZtwTFtxByFhWOe8+vJpnjld8IUnSpI44fTakN974Gn+3ht204kEC23JM6MAUhEZtXMsQRq3GI1yvnNsiz2376HlA8OyQpsYKWOwgrKomekmLPa2OXlqG5NlRDLCy4RvPbXB7Xslu+YSbF3QTjSdVhtfNTTWYYyYOHjhmeulzHciTq83xFpPzCOMYGPseeTYNtdMTTHXVizs/I3SAh8gijRV4zi+vM21u6aIhScxHtGLyZ3ElYJE1Gw1GVmSoJRCakBLBmXgq49tc9nSHhLhkFKQmZjGNQQ3kSGSSiNkjLOOyllaCWSipj/TZvdCi/ycQelyYjihM546s8Jmschc1qV2Q7ytsBi8aaPjPlmrhxMxR04/SoVBm4iyrnC2Ys+eWean27hmxwJYKIIAIyVpf4rhaMijz5ziyZMj5hd3sba1Tl3UBBFRVkPyssR5j9IGbwVNU1P7hthLnFKMa4dUiuAtgYD1jixWyBCIkhb4gM+3OTzf5rbLF/nUd44j4wztA8E7tgclm3nDoV5ELGHPbJd20rBSFhO6S8uzNN/l3JaV0zOzbmZm5sqVlZUfB359J7G6KLpOH+AD4R7uEddfef3xEMKjnU7nKiUi70ItIu3DLVcvRO2WxrsSEQJN7fB2YtusVEAC/bamf9USc6sjVtZG1E7YUdFUSZpmTV3bprFhONy4yjn31V6v53fGestEXvMHgS3Pi/7wF/3NcykKF/i1fx79e+5nhRBSKaW11v7IkSOfhRcm/SalJEkSiqLwF8OEQgiBtdamaRq92B3NC9fc7XbJskwaY3wURfLCdUspnz1VY4zYoYruKNXIP8MD/vP3y3tvOp0OU1NT2Yu9xiRJkvn5eXOxeN1yZ15ot9udi57wfuQjH3EAv/7rv/5rwK8934MfPXr0z3z+hSRhALfccssq8I7n+7nl5WWefvrpF/WdF5Kj9773vQ/HcfwG7z15nl+0wqnNzU1+4Rd+Aa01Wuv/xwtZzT3yyCP85E/+5Iu6rucT999/vxNC8OEPf/ifAv/9y0Sf2f6lX/ol7r333v8O+B9fwOdWP/ShD/F7v/d7L/a6RZJm/j/+23++vnHNvn23HD5IV1k2z59lXGyzuDCPFAHbWILz+B02iRCghKBqLN55nDQgBBaFc4LVjSFR1GK622NgG27Y3WOzqDkwlfHq22/mxhuvIO0knKkLHjn2PQ4fXKJlGs6dOcUnPnkfjQu0ejciA5w+s8wnH/gW27ZN2k7Q1TYHd88z08uoxwVFVVFUOWkcc+v1V/P9U1s8fnKVsgnk+ZjKOqa7l9GODcpVSB3TBAhC0ppa4PBV13LNRsS3HjlDO+6StmepQwRuDPWIrUrx+18+whtu2EWyq4WMAwuzKfNzCe2W5qoTBUc2FI+c2iRyDhP1WW8UH/3meU4sx1x3cJFepmmrCqUAF6iqCmkUVmlGjcCLgBWe4+cGLG+16bdjkkjgfMA6h3AekXRpZx3SNCMfDrB1zoQkK5FCkqUZIQlUdUNjLVNdQTjlqSasXsalpXKSIOXEyjYfEwiopqQqtlEqedahS3hPwBMn0bN2uEKAtQ6lHEZqZJbQaxzvunWG7y8vc34QSCPJoycqvnMy566r28xElu/W0O/18GWDwoKKKV2gGBU8+HTN7dcJ5pIaiaPOA2XtcHiE9/RjyWuvn2J1cJ6Tm5bSCKIYNkvDt4+PmF9sEfuCcQVaxegdp7EQJrJbUoBWgr3zGY+sbCB1ShABHxwCyVOnKk5fXpBEgsPTHU6dG1CqgBYK8BR1w8Y4IW7N0orXaZnAenD4EtzIc+VCzObQMS5BiZooCiAcQqU8drLkyPmaGw9kBGtBG5TWUNa4xlJVBdpMaBHCVUx1DVnLoJRl73yHo2c2AE1AgIS1ccm57ZqpNmhhgAzvFEG3cMEwLhpqa1lZWQNhsEHgbIP0jnYS087aaOmxeU1RDidKC1mKD4rezBIPPrnM175zBBt1kQqwDqE8UkfE2uKqBusVFk8Wp1QWnPU0zlHbgFAalEb5aiLFF8U75hV2QncKNQLBVfv6fPlxycBZfBAQFHUo2dhu8LtSImG59Yo9PPjIJnmVQiRBB17/2lvYc9mribI+29tbodPpvBn49YtZi3JhbhVCDN/85tvvvuzwnVmxAe/5e++Jiu3jf/LAZ3/vCucqT/ASIdFKY4MHPSlQ0wRCENS2ZG5Kh+mpTnjTm354dOdr3/Ff/f3/+h9/6fIbb+pcfvnl4corrxuEELj77rt/6vjx4z8wzyiK4nmd8w/6uziOxQ9Cvre2tkJZluEHJFwijmOxvb3tr7jiivjmm2/uHj16dPwTP/ET53/nd37nec2rv/Ebv2E/+MEPsrCw8D/96I/+6H84d+6cy/Pct9ttUVUvzkg0jmOapgnLy8vuzW9+c2dubu4IwPve974XlTO96lWv2vyJn/iJ1371q18dX3fddV3nnFNKqW63m0RRpLz3Yn5+fj6KoraU0gLRzo69kFKaCw6p3vvnaue6VqulxuPxlz/zmc9w9913+wceeOD57rLyy7/8y7zrXe/6xz/1Uz/16jzPfQjhJfOmQwghyzKxvb19BBhNbAr+agrrC1pOvP/975f33HPPC8kAAy/dueuFCkP7l4rIVlX1oikRf9XDv+eee7y19oUeP/xVvJyLNAhuA9u8jPFiv+PFrgq/+Rs/p2/7+Q82hxZbf3DjT7/rZr912slyQw6rIVncIjIdJB4hJopvdV0TRRNfe+ccUWQw2lDXnuG4pgma2mmy7ix7+32M1hy0NT/5mgO4IOj2WyhVUq08jsj71Kub3HKoxWX7U+J6lZ6pec0Nh9m9/3K63Q41jhPLq2zbQIgjvK1IVMGe+R5pYnC1IRIRURYRiUDc73LF4QN8/8wGWigEBuECWbtFEBIhDVHaQqBxrqYdz4E6w6OPfZoo6WI01BKsgKbKscNtoqzLdq146IkVDs/uQZZnGG0Zut0p9vba7L1BceVIcX5lhdVtj7AjRAmrUYdPHal57OxpLt/V59o9XeYyTyJKZjptKpUwzAtWNxsICWkr5ZnTa5xcGRNrkN6DiVBGowKMhtsMR0OSNCVOYiINrqkQyjDY2qKuLK32RIM4iQX7l1q0nxpQWkflKkZVIK8DSdrGB4+vS+q6wNtJUVkgYF0guAYZHNZZhJQkSUxwES446nrCIZZSIEWDdYZ90/CuG6f4d19epxaGyiq+/NgGtx+e5/CuLl86MWBclEjnSI1EaXCNQyRtzuWerz9xjjdemZI6ixaSJgTwJSoIXNlw5bzhbXfs4Q++tMW2kzR1BcbwxHLFm0PMdMcxHjWIMEl2vQ8TO+EoguCxTcP+OUXbgPUeT8ALj9IR57fh5Hbg2oXA7u7EdKJUCm8btAwcuPxyFg/PMqwdU52Ihe4Mp8+OUV6RV3Dn1bOsj87y1GlBEB2aJkeaCi0jtq3g4WeWuXb/FSS6pioLVNKilUV4Z9nY2KJqGkyskMEy3WnR7SS0Opqr9s/xnSe22fIBhAQBeS1ZGQYOeYdyYFSboAWoFIeApsE7gdGSqioJ0qMm5mmcOH2W7x/rc+tls2AalBMIHGU5Ynu0jW5NobsLtKY2WB1YdLAI53C2IY1h90xCN43IiwrvG3wVUEmL/lSftXxMUVmsA2UCSgjaaYJWEq0npWYiSAgQhYb9s4bZbsz6aoNUGomico7zmw1ORlAPuWxpibtuPMDal5+kjCf3azRYJ9IQR5HY3NwS09Mz14cQMiFE/nwn9BcypH7+899YB9YBvvLwV/hvf/49M6PBOq1WS4gdlRCpJD4IHI66atASkjhGa431VtRNxVce+JP+1sbgNz7yW//LP7/zh975W/fddx8f/OAHAfjt3/7t87zC4syZM9x3330A/OEf/uELniff8573rAArF/u8vvnNb/Irv/IrL3V+9cDDAJ/85Cdflvv3QlSiLvztz/zMz3wZ+PLLcT4/+7M/e3ER3hdzoRcx/iYsOl4Wu8F77rnnZT3+RVg1iQ984AMvi1r4Bz7wgSCECC/0O15qn7t1atMLIZntdvf5lU0Go9PCDQcYqUlbbRQK6ywI+azTTXA1tikBj7AVQXmCjIiilKYMCKnpdWNsU1IXFVFwzEcVCCirEmliqu0xNCP2zXSJoh64Ac1gTCtucedNV+B0ilMJX/nWY3zkM1+mCgJha3Q95qrLlrju2itZ29yaVIy3uzQ2UJZjpA5sbKyzNRiQdOfQQpDEhlFRI0yKxtMEg1cxSEPhDFffdBfX3/ok33j4e9iq5GOffYD9C+8kwTMuLf00YWG6z9Mnl3n4dME7XnMVzfom+ep5UB7filjIav7h3Uv88eMlDz25SqwNUVCUzvDMuuPs9jpPn9vi9kNT3HZ4GusC1nlqH8hLsLVlMBiSxJ7cp4SgcE2FijM8AmVrjG6IkoxxMaAYeZQIEBxx2mFucRFbVqytrSKkI4okU+1AZiJ8SJFBULma9UFOYyOUkkRxTJzGWDcpuhICIiNBGYJXaK0p65K6rpFIfPBIOZFEc87j6glntms8r7+qz9eObvOdkzmgePTYmEdOj9m3e55+ss2wmRQ0+uDpaU/wiirtkFc533pqjRv2X84uM0L6kjhOkCTIAJULhHzIwak5Fmc95ZagsZKyrji75Th9bsDUbo9JUzSCC0aIQgj8DgITGcHhXRlLUykn1xxBQRAOpGBYWB4/kXPt0hydbAMokaGNQJHEksI2fPbL32XPaxc4sKRpR0AdiLXj+OqAm/KUH3vtLj7z9TUeP9lQ6BiERUgIwjJqFF6m2GpEAzhfYnyFVgIpFVLuILje0U40EkEWx+yd1RjhyIsabQwyCFwwrG1anBD4ylEh0ZkmWItQk/cjUTH7d83w9SfPglaIEAhoVoeWT37tcRp/OVfvapGaBKM8iTG0pWKj8Jw+t8bWIEepFkoGQrDIoOilgiv39kiDx9oAGrSIqOuawuVM9XrMTE0hxQaEhhAmuwyj8Ygo6RHpGO893ml82RCLMZ0kQemJ5B1WUnvP2dWCMmhSwBUDXnv9Al/+7hN85+wmWRRTxFuMBivorCvX19fD/v37r1hbW3s18IWLSWt4bn70/ve/X91zzz3+/DPfu/6X//t/lhoTBds4pFQEH5BG4VwNclJch/VUZYNQDUiBkbFwoQnf+vpnF/Ji+99/5Hd//cof/zv/6Jd2xvoLBXGvOAeKHfDpRc3FF+aw58znF/OcXnJusANM/hlL6scff/zZZ/De976Xxx577Ac+kwtc5vvvv/8/+f3999/vX+x8/P73v1/efffd8s8f96XE3XffzerqanghaLjmUlyKP7uCfVkS8QuDw8v5HT/wmt73Ead0TNZqv9VrTaVasmRMFMdEkUDqghBqdNyZbA4Ii9EpSiu8r7FlQVmVFFVO4zQi6qKURNmSQZ7jkQgpESoiSWK0c8RRC+tANI5mewuVaHSS0qCpypojJx5lZnEvyfQePvfQUxxfqcl6fVzpseOcm6+7nl1LSzTlAC8Mjc5IpcGPI7JWh7e87a08fHrE+c3xRGO0Kjh9fp2tYUV7bhpnA05ojDYoFbN25jwbgy1EFONKwbcfPcuDD36Tt999C3GrRxido68cOS0eO7LJHXvWmFmao9NK2Fw7jx0XpJHm8l0dfnp+hsv2tPnUQ6fZGOREQhNHMaXIODqo2fzeMpujkjsvn6GlBzSKiTudskSZpixhZb2ifdUMqrE4oQhBIILH12MaEdAEvPQQHCF4inKM857YxLTbHapqDMGSRgFXW0pbEaIGHSTjssGHhmAnDmZSRbR606QqphytUAy30VIihQDhibMY4SV1ObEjjqIYISQERxNaRIwJQaG1441Xpjx5asgAg9It7vvOcd7x6suZSgSFC6SxZpAPufvmw5xeGfHg46vMT2eslRGPny5ZuKKNC+s0UqCdBOkxRpHKDkIrpnqBo1s5SZSiIkPZaDY2CuKDPWohCc5itCaKDFVZUjUNQkoiJejGnrmpLmfWBwRhd9ywwON45nTOYCRYmGuRJusM1nNMZKh1w+lTp2gHgQ0RkfL02jW9BBJlGTrDqdMNb7u6jXjVLOfWzzCuMyAlOEMkHXnhGBeObhojfKAUhmArrHcoZfAelJCAp5VEeBvYWh8ylc2xMDPL6XyZgMDWBU0Fa+s53gcSbah8RG1rQhhi4haahtDU7FnoMdVJ2BgFhIIgDERtzuUln3voKeLbDrBrpkdEQ7ul6U11WOx0GI9PYJsGIR2EgFSa4ATdSLDQU1COcEpTuQLjAzJSFEVBETy9dptOu6TyFa4J1E09QdiVmPRVBTLOiKWjLscTZYm6IlESLSO0MqxuFWzmNVkaUZUl3chxYL7FI2ctOI2tara2l+ktHqAoCl/Xtcrz/Ed2Et6XY8wM1157bQB87Zoe3motTIjiRDZ1TWNrnHMIJdBSElxASYWJYsZVQVXWaBGTJIhWy4bvP/qgGxf5P0/T9p0hhJ8WQpzYSXpfcQ4ULyVZfbnmsIuVQF9ISv+i4/1ltTB/0Wde6rndc889/mIDpi/mnC5p0F2K/8OHbUoBuhHFEB0qWr0O0giqasRoPJzUGbmGSHmcLSDUE7F9oVBJQtzqoPVEM7Mcj/B1TWMdQiiyrIX3nnFeYpIWvZk5hPREUpHEGT446nJEaMZo5UjaHc5tFTx1YpnBIGdzbNFJj16nSytV3P3Gu3jDXW+niabw2SLEcyjVxYYEOovYbJGbb309/+Kf/BOu3Lt3Ik+SJhw7u8KHP3kftWqhTUqsY4RMQWqWz59je30TLaDbaRFnbU6cWaPZWgVXTZA5m6OFJq8i1tZPc/bYk0jnydIMEoORGoFjNvW867YD/Pw7b+Ldd+5iqVsgZIXE4J1hHAxffWqbzz5WYpMufd3QTsCaQBpDZLqcXi0o7XBilxwiOr02casLJiIvC8ajIU1ZgvMI58HWlKMt1lfOMh5uURcFSkTM9fpkHYeXETJonHVs5IEgJsVEwTtsnbO1dpZmuEoSp3SmZhEmJmhFUBKpFFFkaLVSsixBiEDTlPjgSbXFGIPTMbic6w50uWJXQjuW9LuKc+uOoys1rRiKYU1RaqxLqKl5500zLGjYHEvWhvDA9zZYHwlaWZtYBgQTSS68w0aa6Y7mloPT1LWjKMYIJ6gDDK2kDprxcEg13sbaHJO06M7uozO1G6UjXFPR1nBwwREbgSAlljUyaKQ0nBsVPL3esNRO2D2T4IMneMvasGZxeorb7ridZ/KYQW65bC5FKo9Fg4pZyUvWhxWLbcGBhQ7BNwhhibQgbSVsji3n11eQWJoapLR0U81UOwMvaepA3RTYxtBO2mT9hJoYIwM3XTtNr5WSxl2SRBJlkvV8SF4GGhNBZEh1Qitt4euKwXDMKC+4bD7hjdctkOhmQjGRhrzKqRycHUZ85YkN8kYRK4HGsr66zNq5U8xmEegI4S22qihKT1WVFHWNCIIah7UOWQlUnCB0j+AjYgW23KLOxzvFeApt2qyMBLnzFFvn8IVC2EAwYOKUkZ3YVVd5Te1LgmqzWTrWBxN7coRHCEm/HRMpAbGkCjXl5gahaGisE6vrZynGg3eGENpCCH8x1Rqeg/btlPTLUdN4atuIsiqDNoZ2p4s0Ed5PqDKNs9Te4QjEUUQrSVBqYpxS107EaUcvnz9h/+hDv37X/R/7Dx8PIVy5c97q0ix0KV4JcSnhvRT/BSDXOuBzVxWb2CZHK0GSJaRpQrvVmRgQNDlNnaMVhGCxtpnwQD1UZU1V1iAE3jYU4zF17XDW4puKqXabLFJsrqyytbHJeLzCxlbO+qDAy3zi9OYVdV2g6yFvuvNV3HjjrZzeyBkOB9hyxHBjjXe+42384v/tF1nafxjZWkS0diGzReLuIml/Cd1dwkd9Gie47qqreePrXke/16fX65J1+3zz4UdY3Rzgw0QYPuwY+WVJggwCTQAatJHsPXgYQaBpHLlTFI0nAMMm0CQJRsLpI09RDrfQiUZoiQ2BsrZsLp9kT7TN26/r8BNv2MeNuw3z0SbGjfBEDFzKN08MePJsxdz0LK+5cYl+5BltDnFCsLxZM8odCo0va4bbA8alA6HJ0oxWu40xhrpucM4jgkdJiCI50UFiUkzUyVJ6/WjiNCfUjs2t44KBoTGGyCgiGaiLAcPtTWzdoIzCaI02BhHA2QYf3MTq1RiMMZPq5dBQ20BZN2jh6LVibrpsHlkOcC6QV5IzmxXdfo+mqiiaEqEFW4Mh+2cCr71hCmMEwcOp5TFf/f4ylchIY0WSalAKQaDG45qCfqJJsxSlNXVdU5YVw6JhVJTY2iFQeOdYXj7H+sYqZZ0TdpDUSBuu39disTt5RohoogMlBVUQPHp0HQgszURkiSFJEqK4Raw1jz36KJ/64rcprGTXTJ8kkjRuYml8Zn2b5UFNK45Zmm0jfY0SHu8b6rpi7DWblado7OReekcTJD6A0RKlJc414KGpa4KwRHFKmkTsXuggnaMpGpI4Jm61qKwn0jFpp00QAXxA7NCNhNIgFU0+4KbLFrhmf48Ii/Qe6WqULRFK8+SZbU6ubNDq9fBS4oViNB4hcWhtSJOYdtZC64QQHEEKbOOwwaGkxHhJWVa0Wx16vT5FVdLrtIDAaNwwKoaMy4KvP7LKt590JNlutHZIaoKAoghUduKuZ4ymqkuKvGF9a8Tp81t4EYGUmDhi3645IizBWxrvGA03yQebeGfl8upqqOv64MbKxo3PkcG66CgvQH/XZce1jso4ioSUgqLKqZuK2ExMRZq6mbg7hsBouI2rK+LIELcnDoISgXCOlrK63jhqn3zow9cf+/Yff3GwNni3EMKFe++9IEt2KS7FpYT3UlyKiz6S7yAiIdgD2LXZqi6CjlIhlJoUJUlJEhvSLEJHEikD1tZ4HxDCQ5jw1TbWtyjycqcwZUdWxTa4qqLOC8aDAVpIXFUz3tiiKis+/8C3+cKXHsb6STJWe41UMZHR4Cw6Sphb2strbruBW6+9jDe97k7e8yM/jJAKaWJM0iNqzSCSLrVICKaNTvpEcYqOYoLSJN0OVdOwsbGBrWoO7ttPr9dDqh2zPD/RE56d6nL40H6M1uR5iXOBKIlQkaHXnWGqM02/20bKhqKuObpcM7W4m91796Mig2oqpJSYOCEygizymDCGcpWrF2L+T6/dyztfO8O+eUFTetAZpRR87MFjnFhreP0N07zjhl0k3jD2Q46fG3B+QyKUwYQcYT3OB5q6oqxynLMIIdDG0ASPdfZZK9AkTYjjBAgYEUi0xCiP1mIiU1U1+CDwIUx4uM4j5cQe1duKYrxBOdqiLscI63aKniZyRlU1KViL45goikBFaBORpdlE9aEpuGZvj0RY1rcrxjWcXd0mKEO/F5O2BVbV5IOG4BtuvDJmvl2yONVnbq7P985WfH/V4oUhKEVI0olzmhAIKbHOAwKjI6IoIzIJwoEIAiENSqWIYMgiBW6bulxDhAYhDVbAwemU2w/30NIyqhTeNSAtQrQ5u1yxWjRcdWiKVARsPbFx3ljfpKkdi4vztLszdLst+pnCuYbgLWUDayOPVJLF6Yh+BhJFbR35uGJ9UHFuyyJNRmocOgQGhWW7qMjaijRxJCYmiTUmgqoo0QiMUEQ6Io0TXNMwGhSMRzWJioiUQgtIkwhEIM9zAoEkSYjjCBUltBLJ627Yy3QMFDURmlgLmmpE3VjGRU1eNpS1o93tsbC4C60Mja2pygrvHUkS0Wq1CMHhXENTVdRliTYaBWysniHImum5RaanZ4iNp9Xu0EpaKKM4tR343z99koePekyiCFRIGVEWntF2jdYJJpq478WRwUQZjz99lu1KEEUJSnj27ZpiLgNR1tSl49zyadbXT+JsyWBY+qL2YjgevvkiF6z9oCim5+Y3fZi8Z3EUY5ua4XBr4jCpDAFBZAxJNDEjyYuSIs+Z7Xd44x03cOtlc1y7lPL2V12ur1/IXf79T8xvPPbFf7N6dv3nxfve5yaav+FS0nspLiW8l+JSvGz9O3/sBuM3ppPU+OmZWRHF0UQs3VvG4xHO1mRZRBRFhCApioKmafDOE/zEatU2nsHWAFtbjNEE5yZVJE3NcGuLYjzGSI8RFuGn2HtwFm8cJ84pSqGR1RbHTp7l+6uOzWgRkU5x1cH9/P2feA//4hf/W/7Rz/wDUhMhhMILhQ8BEcDEMVGcIFEE67EWHJKvffNb3PelL9HYBiUkWsBbf+iHyNIMqSS2LqnLAb4aEmxJOR7R1A1KaRpnKfIRwlbY8TaiHnLFvkVayuLxfO/YNqdWVkFqOt0ORgisrcmH69iqoNPt0ZmZJZ2exytFO2q49mCHd919JQdmDYkfEUnHpkt56KlVIr/Nrfszds22MYmk0XBsuaAUijiDTjsmTQ1KCWzd4JqJYoY2miRJiaIIKeVOQlqjjSRLEvrthOluSl2OaeoKax1F5fEOBAJrLU1jqWu7U5A2QR1jY5ACgnPgA0oplFJc0IgsioKqLLEepIpJ0zZpq0vAs9TzXLO/TRZ3SFo9NkaWU+c2AEtjLYKI0VAxGgcuW4i5ZiljvLlJu9dj4Ypb2RALJHOHmVncQ3d6CmMUcRxjzMR+t6ndxGY4BLSSKOkRLqDQjMYF21vjSfIvA1oEQvDU1mKbmtgWXLMUs9RXKBReeCpbEULE2iDw1NltWpGl31LUTUNVlnjbsLS0xFXXXs/y+kQKbq4tUVrRabWQScLpjQrbOPoty0ymiIQmSmO6vT5xnHLm7CajcY2RJR0FqVEoIWklEOkahZzQN5TGxCmEwHg8xvtJ0t1utYiiiKa2pHGEDI4yH8OFJNdE4ANlUTAaDrFVQyuJaMWT/uKDwhHhRESUZLQSTa8Vo0KNciWDtfPQlExN90nSBCEhz8eUVcFkM0BiHYDANhbXNBhlMFKytrVCWVXccOVhrj04jbZj2qZLbAwhlaxYwVcfPc32tiN4gUBMqFBa46ylqiqEFJNFbyM4uVZydrPGIbF1za7ZFu9+y230EyBIiqrk3OkncOUWrvFieWWNohj93cFgMPty0Bp2EmklpSxq675uTExVFs67ifZ4EhmUBKk1PlgiBb1WQhprjPLs60vedMNe7rpmkXfcdpB3veowtx/ocrDbUf3qhB+fvHdXsfnw/3L85Np/I4Tw999//yV6w6X4G4tLRWuX4v+4cf8HRAAxOP3Eu6rVo8FEaSjrCh8caRpPtFcB7xq2tyfV83GUEukIhGc8HlKMHRJNEgvAYYMnH43B+h0v+UCrnU1QYek4fWaFuiy46volzn1rxCe+8ARvuusybtjX4uT5NR597GF6i0OWZme45tAerrn+RuKkRQgSaSJMkmKRREpCCASlUEagLlTnI1jd3OJDH/ko333iSdqdDtp73njnq3nVTTcibIMKDudKTKhIIsNwc5XjzxzBNgoZKVxwO7aqEfl4haYaMTfToZWk2DywPi4ZjMesBZAtSy+KCCEiuDGNswzzHJW0aU3PksQpvhyxNVins6fF6YMJDzwywCfTFEbyzFrN+lZgYQZmphynzjiyTptvP73J9Vd0OTgdiPKcIBUSkHKCzjbOIZx4lnZgjELrSVIYCDS2Iktj9i7OkiVjvAw4D0XlaawnMgIp9bPobdM4hII4idFS7tA5agIOO8mvd9QZHHVdo5Wi3e3gg2GcF0RxRNwyJN5zeHeLrz69RS0MzoMUBqUafAlaG/IatnLBbM/x6sunefTJTY6fOcOgtqyd9bTVXt543SxhcIaqLkFphIhwjZtYKgtJVVco4WilLZLIUNZ2QtUwhtF4kvQnSYyUEklABklVBDqx5+YDLbYfK6ilxhUW6/OJ3vO24qar+0z1tjm57REEvG/YHmyxsprQOTjDrinPfG+VEBrwjmENyyOPc4KZtmQmE5xer6l1jVYGIwU2xBSiTeVzfFWhdERkNAuzml5bcex4QdCSle0RtZ8jNZo4MvhhxbgoGBeBNBV0OglZokiMwIVJsqikJI5jrLVUZYUQAqU1Td1Q5wVCBNJWQm1rytKBCGSppJWm4CdKHwFHU+UMh9s4a4mjiNpWjMoS1whsnIBMQFm01Hgso+GA6ZkFsjRlsD0kqo7zQ7cusbm2wZmNDeLMICKDFZYQS5pa4uuGuFWSZoqspbDjikgqgp+MGUIpxi5moxA01oG1GFnypjsOcXI15+NffgqhDREjEr+NrWfk2vpaOLh/6YqyHL0K+BMmMp0XVa3h/e+/S9xzzwPs2re3fObxDrapsbZBSUFiDME39DqaPQsLzHRTlIC8qjHGcNlci/2zMS01QsaTxF75BmEVWnqZuKf8+W/fG2avm/q1k6fPxvv27Pp/hxCUEMJdmqAuxSWE91JciouV7wICwtrxp2ZT3YgkaRNCII4TTGSIYkMcR0BAKonWEUJosqwLKLwHZwPDwZAyL5CAURqjDMqoiXi9CAQm6KELMDU3x9JSi2IwQquUc4OCP3jgSZ5ecdz22jdzw3XX8eQTT/ChP/oUv/pbf8Dnv/gVhJh8t5IaKTXGRKxujjhyepnvPX2UTz/wIL//J5/li1/5JqfPnGNrOCJptUlbGeMip6prXnfnq5jutrBlwdb6GlU+QXer8Ra9dos9u3YjhKCpGrxzPH30HCtbHpmmqMywMR6yvFVhQ4yVCXVTMzMzR9JqMx7nFDYgdILWMVhHPdhg4/QznD76GCsr50m9pN0Muf7yDnFm2B45fFNwbK3hmTMOnVqmpkGUknwceOqk5f5vnWRQalxt8GWDCJ44iiZSToBznsY21E1F3VSonQIzsSPP5coSicPoiWRSnGQEJE1tcdbhvXsWbQMIKIrSUtYNLkAUx8jIYJ3FOYfzDoSg3W4jlWJre5sgIGt1KKxgUDYQGg4s9WgZj/cVVe2xThEnCbHO0DjGTc5m7cA2HJzzXH3VLF5INpbP8sSxFT7y2e/y1DPnCMUA7x1FUVAWFY21E6SZQBxr4igiiRRlMSIES5wkSKOBmOATBts1w1FBXo7xdU1eRzhfcdWiYco0NCHQzqbotg1eep44OqAcN7TaEh1J0jSilcV02y2m52bpzszgXE2/NZF1k8HjhWF5s2Q0LOi1Ig7snkMKidAgwgSJPrNR8eVHT7JuFVa1Ka2nynNSDXMzLWKdIlTMudUthnkNAryUOO8o64rKWipbYV3O9HSHVqqJlECEgG3c5N0Tgl63SxLHNHXNeDCkE6fs2zWDb7ZIjKWlJ4Vjw9KxvDHAS4OXZqJ9KzQhQGMbrG2IjCFLE5Q2bGxXrKwNidIWDoELjm6vO3m2PpDECWG0xq5syI+9+XouuzxG2gK/LaCGmdmM/nRMt9MHIRCyotURKOVRKibSMSKAkDHrQ8djT59CKUVi2kjbEPkN9u9ug/D4oJnrZfTjSf+pisI1tg5lXl4HcP/99190SsAFKarLDh16pN3uhIAQWmu0gKqqWJib4m2vOsy733ANP3zn5fzQjUu85rI+r75shst3TdE3EFEjgqNBUCGpVU4JZH5Rzlbr8vwTH/Zbw/V/dfzM2n8jhHD3XipkuxSXEt5LcSkuToQQ5N13f8CFsrwm9itvHW+cDPkoV3EsJ4VpzoJ3BFejpSCJI7yvaeyYja01nAuoEBMRYbI2Q6HYcgFETKLSHZ4sE7TJeoZ1Te4USdJhbrrNU8+MOL884uD+NqfXPH/87WVcPMdb7ryDf/QT7+ANd97CqdVt/j//24f5d/f+PmdXVjFasr29wefv/wz//j9+iP/X//Rr/Obv/C4f/K3/wK//1m9zz//4r/iFf/Hf8W9+87coqppuq0UrTgjW8tA3H2Y0GqFCSSJKpM/xweJdw77ds7z7nW8ijSVKGxSKbz16jC8/8gR4hVQZri6xZcXquKRuLHXIKIs12q0+iwevp51luBCo6xItPK3EkEUG5S0i5OTVmGqUc6CvuO5QB6QjOCjHDQ+dWCWohGt3J6SppnaORtbc940N7v92STkR28dJhQ0BHywCP+E/KoFSkqYpGecDfKiR0hMkeA2LmSeLHMGD1gEpLCKKUEmC84GyyqnrkjiJaXdmSLJpdNbHKkNhG5xvJkm2iVFBIYMAD7GOMEpR5ts4lxMrR4THu8DuWcWeKYkIAi8E49wxzEvqxuGDpPaB7aLBC0PLxNx17RwHpiRBRUQmYnVo+cpjZ6hchJQxUkU0DmKtkVXBps3IXUQqauI4Y1B4yqJhOM7JcwsyQkctur0FomQW5BSNTygDuEYwGwUOzEyuI4QaX3oanTCsa1bWPTN9g9QQK0u3E3Ho8v0koeTkY09SDwe0E4v2JV45+q0224Xi6dUhisA1ezNmpxzoyUKxKio2t3M+/fA5HniqQUeGJFIEE2GCY19Xo+MKnaZsjWF1KJA4inzIYGyJ0pTpboawilR6rtmVUZYlldcoCcgGRJioaSQtsnafrN0nbffoRHB4LqNpasp64pCYZilSah45usx6KfBNhXAlnsBUrOgoS+2hQaGlQuoEi+bIckntDBKPdR4jYc+eRaQyJJ2YqaU5nPUsZgU/8aYrWZqK2RyNUXhmMkWiHEkE/TSjP9VjKtNIqyc0HFfQnspIMocQmoePbLOyXRHERPFASUNVVCgxMbWYzxSdOKf2NWVZy63VgShL/yMhhOjuu+92F5vWsLp6bQC49qY7v9CbWRRVsSGiqI3M+uxbavP2my/j2n1TzLWhkwR2z3W47tAii5knJSfg8FJPiteEJIpiokTjs4xSRWiNUMWmOPHIN3wxWP21s2dP/b33CeEuqTdcir/uuERpuBSvtET14jgK3X+/FG98ox089ql3d/xqVtrCCtNo35SoyBC8m8hi7SiWegfgkDIQvGWwXVFXBUFWDIspvvDgMRYXF3jVdZpxvULjM1QAHRyxDNRFSbvXQokGX2wx22+zVmyz99AsJ9c3ePjEBv/2d/+E97zl9VxzzWX8nUNXk9eSjz/wFT7yx5/na9/4DtdddRWbgyFPHztG0p6YN5w4cwZtDCqKsN6zMRoxfPJJlBSTLVulaHU6/MkX7mP30hzve/trEdSIYDE6wQeHa0pSDe0soinCxHoWRU3AW0dVVMz22uye7XB0GPBVSV0LsCO2VgTd/hKJhiK3SCUn3ERriZIWU/158mpIbT2JSDCu5rLFNg89s0XRGCIJR5dzzi2X7Js1zPSgHGniWGFzxde/e5bX3hTTSSO8nzyNSXH+BF0zcYJWiiiKsbaecKt9g9YRaFjoxbRSzXgY/rTi3jkCEqkkZe0INhCUoRWVtDsdgpA4F+FqQ6gLGtcQQoPSkySobipCCERRAlJSVWOMlBgJzgU6CRxabPPU2jZRYqCSuDDRY7Z+ou4xzEu87NIUDfun27zp1oN85YTDNo5xPuJ7R9e4eXfMUtfigkAayd6lKa5c2OIbp4dQOqZmLDPdGK3BN9XOdQV8E9jeHhDFKa1WD60SqiZnlI+hsURacdX+WR5eXmG9bMh8TNCeYW05fn7Mof19uk+OKApPOr2X5Y2CIyce4lVv2YfBsH9Xj31zOUc3JoWZQRmeWbfcUGoW24GDs5pzJyxR3EFrga1GDMqcp09sUVyW0UsVtTQoAnumWmi1Rh48g5Hl8aPnuf7gLEY2bG8OJ4uryqN1xKFdXfbNtqmrmjxoJA7hKhCOEATBFzSNRWsJ3qIlzPYyTJQwrvyEhhEZEmPYyiu284qFntyhtBTsmk/ZPRVxZNPjhQJbYIVBaMHRlRHnNwv2T8fUecNgc5PaKfbsP4BXkBcjOv3d2GJIaEo6rZj2lCFLSjqRpq4m6L8IHtFuMd2Kka7Ga3DO4poaKS3aRCxvNRw7u8muqSVAElDgJ0m2M4ZOmtCOLLIoqapSnj27HOYXdt+5unnmrfPTez6xkyheNErA+973PhcCAvY/Nje/9JXpTvIaXw58e6ojb7l6N4dmE2ZjgfSWOq8Y+0CWtEnb05SjNdI0ZTQuSJMu51e3GOYVa8tbHF/fZlSOkHWNjxfE1JVxQLfDwauu+zfn17bOCyE+t2OS4C/NfJfiEsJ7Kf6LSXLf//73ywvJ7r333qvuu+++/2Qxdu+996r7QtB/1XZYCEHwxje6EEI3NCd+NhRbodObl1Hqca6iLsd41xCCo2kqyjKnakoa65BCY3SE9w7nLaOqYW19k+3tMf1eFy8n+qhearxUhBDQ2jAzs4jWLYJuUXnP/jnFm245yNUHp7jjujmCr/j6o0/yK7/5IR54+Ahp0uEn3/l23vq6N+C94vsnz/HRz3+RBx/+Pugehw4c4rqrr+Lw/n0szEyzNDdLp5WSRpPtXqkkpW0mPERAJgn3fvzjPPr00whjCB5E8DR1TRQnZGmCCIGyLLDOojX0u32SNML5hul+l+muQlNjTMSobAhBEeqCzbVzrK2vI5UhjmJMHKOlJh/nFGVNlvTIdEpkYgKS+X7CTORRWhASxeamZmUjcPCyJW65YppISUJIwGi80YxrSekcRioiFaNURBS3QKVEaZ+sPUdVKaxTKD0xhqiqmvFoBAS0mKQNCDGxDm4sdV5Q1xYp///s/Wewpul93on97vSkN518TucwPTkAM8ggIsEgkqJEUQS1lFZeWba1Wq0cyva6LNtVBFUuq1y1X3Zl1xYt2VtrU1qRFCmuSIoJAAd5wBkMgMnT0z2du08+b3zSnfzhOaD1wR8BrSGfq2pqpmamq0/1ec/zXPf/vv7Xz5AkPXyQTKdHHB48YHqwRz2dEVuPjObP0akogTAKlaYIY7DH6GGtDR3ZuqvHypTg/OYIrO0WnLRGyQIhI1oFhJTUbXfdH7zDtjM2+xZV7iKA5ZUtSFfZKxPyoof3jqpckKuGn/7AGX7qMcOnHkn45NNrLJsW0VYEH7rICx1hzQhJs5iz9+AeB7u7VGWJUQqjBME1nFrKeHQzR6gMpRQ5lkUjeHd3xqlRyrPnC5K24uDePd56+SUevbjKpfM9shTOrCzx6IUVcJaqbSibhqsPGvbLlFxqPvLwFqOwYDKe04aIk5I8hdNLCTEGFmWJayxCKNaXl+gnChk6qMfVG9vcP7L0hqtU31tCkwZnFzx2aYOsSEGIbrEQjXOCRVnTthbX1uBqyvE+9WxMVdVd/ZkxFHm33Nh4z7S2LBYVbVUhTNqR9aJj2IczGz2UqzHaoFON0g1RwEHpuTuu8DpDa4PRGdVsyv3bt5FeMuwtoXVC3h+R5wVta7Ftg46WYZHhgmTeRlrf0NYVMkS08aRFTpL3AIPwCd4FrPPsji1S54goiNGzMsrJdKC1loWD5Z5mSS1wdsHRbOzrthblov2pH9Qz+Pnn/1QJIZpPf+KT//wnP/3jPHdx4D/+6BIXVjIGg4RMRbRvSEVAec9ivkCZFKETlNboJGVcRr7++gP+xRff4je++A5feX3GK/cUrz2wfOedG3zja1+Q1996LW7fuT/a39/7p9M4Xfvc5z4XT5obTnQy4T3R/9/oe+SaX/mVXyHGaIQQ9nv/6U//9E8VwKc+9Sn/by86/H+bDPxbD04pwNv9Fz+l69sXG1cFp430LMiSBO/98aSwq+AxSYYXEiUVCIV1NUorenIVXzvWRjN+5ifO08ststX09BY2LPDeYUWCT9b51lvbfPftayhj+OT7tnhoOSWnJVrHJ99zieXTF/iz1+/y6jt3+bXf/j1WVjZ45uFH+Os//3MkWcpXX3qJIBXVrGTUH/CXfvInuXL5EnVV0bYt0/mM7776Kn/0xS+wf3REwJNmCa71lLMZIjH4uuHGrXd56sIakXCM0k0QAh66fJEnH3+U1/71F0lSRZFq9g/GCLXJYLiEt1O21nP0/ZJJCzf2a3jqLOujAUFl1JM96rbCta6rByv6xMays7tLnhmGvRwtM5QOnN8oePJMwb23JsQiQ4o+r1w75NnnEp44P+D3v3mPuc8xSaAOGSZbJes1tIsGa1u8D/QGOXlhqBuPTBKKwRJVOSHElizNIQXnGrSMqOjp6CGG1ntCCBA7KlQIAiEVG+ub2LalrRZoEfGuofFNtwynEqxPcF7R6w9JhTyuwmqJIXZmN0ZEFCAUKgY2RppBnrJdVdTekecDlHAILfBkyKQgzQfUzQyN5VRfs6IrXnj3BiLpI13Lt7KaJ8+skRUFbTnHVTNO9ww//ewywWTkeGgWBO8JsWvKkOJ7PzMSLRXBtdimRqoCo7pmizY4MtHw0DK8eK/FhwxjJEV/iftjy3wy5Wef2+TxzZTdecNgsMV7L66jx/s0oYVswYU1RT8RRJHjneXBZMFrt3c4+3jBU+dzPvtjj/M7X73B/ckRJCkrueI9l9cZDjJsXdJaRzm3pCJhYyljfycQouD+uOa717dZX13j/s4UpEYZyUZhePLSBjH4rkHFt2iTUQyWCEozG09pyhKw6LSLRbS1parmNHVNGw09LUhUSgiWvhHo2NI2CkEgSxO0UTxx4Qwvv3nErPEok6KIBCFppOHazoznHjlFP82IMZDpiI0VN2+9w9rmBsG1KOG61gipCKFmpacYZJJFaTFFD5M4mpCwf1gRRaRualIiQiV42/V7V85x4/6MRenJM43zjofOrrI1MOxtL7h6Z4dPV6c4leUczBvqtpEHhwcUS+mjMUYN+O/bTdixPvX88wHgsUc+8EflnbfiEyutWcp97BWZSEzsDvk4cJY8UTS2RTjQSjGdLvAy4c3rt3n12j1255FgIg0NRmiCyjBKU413uHn1Ndlf3nLF0vKFvRvmHw4vD/9ejFHy75C+eaITw3uiE/33MdmVQojwyjtvfMS6+J9Jkfovfe1bH/ijL33tS1cuX5pkMv7nZ86cuf29///mvXs/YmP82Wo+f+2Zxx77te/9+u+Vsn/PEL/00q/KGGOob/3xJ7JMxgU6BCelSTJkbBDSIHXscrqqK6Y3SYZRKU3VUrUNSubYtruGHBYZA5HjfKRINLZpCa5GKo3Ml3nh7R1+40vX2C0zpK+ZtHP+3k++h+W8T20Kzp46w3Mfe4onntjmH/1X/y3bB1P+6a//K/5Hf+M/5L1PPs5/+B98Fust3/ruq+RLfW7fuc4XP/9HPPP3/h5ra2topWhj4KnHH+PKo4/xz37917l+8waRgNaBvkypfYvBs7E8Am9J04QgQGpDDI6mWrC2PGJlZYBJUqpyzrwWuKg5PCoJFrbWh6RmShUVN/cW7E0s/X53fBiuriMmB8wnE2xZ07ae0fIq0qQsFodUzQwnA7oI9BP4+HvO8WfvHnEQAmjPW3cXbI81D53tcXY95+40x8maw2nJg50FV1Z7ZD2NqBVt0+CDp0h65EVKVVmCswyWRtimpF7MkaLLXa8MDakWHZBCCmyIRKlI0q4kXwpoGstiPmE0WidLcurFIcF7fGjwNpAwIEt6CKWwrcekCXkxJHUtTTPvqt/kcbcxgqpaoJU6xgJrCJIuVNwipSbKjPu7M2blCsu9AU7WFLni/U+d49rsiHnZkatuH7bc3q+4tJYxzHuUbYuzDZkItE1JFF2Ha97vM69qYogQBT4EZOwmyVnaHeC8dWgCIhGYrAc+cmUjZSufcXtfYUIgKs9hbbm5u+DJUxnrjw1oyclMhijnaFHQJga848ySYLWfMJs5stRg25TbBzOmPmc5zPnok6dZXR3ya3/wCg8qyeaS4eywmy5LbSiMxruGQZSs9lPC3RmkOSLp88r1bbY2TnF/bNF5j1BPuXAqY2uY4L0jek8IFqkUtfMoldIfrVAUQ1xTMZ8d4duSLE1wtutodscxm5AmGNHygSfOcG4tx7cVUXR92/0k5+EzQzaHhvFhi40J0nWTfZ2N2J07mqhZH46oqgppHKk0GJUxnc8RsaPqta1HSEWaaNaXEooEGgfNokHJyPVtx41tixUKvMeLgA2OQhpMAd4bbtw/YntvxuULQ5xr2BoV/MRHn+Ld/+5Fbu8ccvPda5y7tIwUgRCCWEyntO36k/P5fHUwGOz88i//8vfVJIpf+ZXwp7/8yzrbOPfuxYce+e3+YvbzYnrLByt1GyyNlBAESoD1gSgUNghiusTNu7d47epbvHP3gOkioHRGlA7ZVNC0+KiQUqOBnbtXOfPQY+rda8uhlz/9P5xO9/8vQog3/n8VQXyiE8N7ohN9X/S546ns1199+XMHi/InpOuxc2eftY3R/0CalP3x4aOvvvP2y0rwVhDyww8mk797MJuivG/nsXkN+O6/9aD0x5OCVWAfYO9g9qmR10L1l4XxENo51jUoY0AIjNG01hGQZMkAHxStB22G3QRJeKxoCUGTFUOE9ZS2pqzmEAK9LGFSlrx17Ta7hy0hX4E4RhiBZIGUI+Rgi5gv8/q1O/zRF15ib1zidcLbN+/wX/zT/5pPf/xD9Ht9pExJVEoTWkw/4cLDF4laULsaHTXTcs533nydL3/1pQ6EUVVcvHCOv/STP8aFjS2mixmhGfPYhVNUsylJqokmJfhAIgQC2Nt5gGsaQNG4wO5RiTA5w6UNdu/dZzwZ49oaRUaW5rjWUo73iSZjbzFFG02e5bjjK839vT2Ga6cYrW5ST/bxPsEoDV5yZqnHhfUBR/sOnbdMS8FbNyrOPlWwsZKwMxcE1S213b29y/jUKtpoBv0+WZ6yKEvmszFFb0je6xOjYTY9QCu6r7+1EBxSpAyHA+T+EVJKnI/YGNFpim9bCC1aR2bjPabzCasrKyAsrbdoUxAQXT1ZsJgkI2Kopwt0YsjTAoECLDHGjugmBVmaUgwNUhvatsYICd6TJhBCpLae3b05+wdTkl6K0zVZmrPc67G6pkimDb4xeNEy9xnBC5q6xAqFFxopHDIGkAqPwkuF1JJRnqGSgqPDQ44OjlhZXsbahhAivX6GpjN/Ld10e3OY8NSpgpv7ChsV2jW0QfBgBrVSGBQqKPyixlqL12kX6Qme1aFia22Jq/tHiKDQKuVwYdmtFMOeQpdHPL404NGtHgd3Kk6vFCwlDts4gsnROLSMDFPN1uoAyRFCRIRO2D6q+MILr7JbQm1hSVs+9OSTpERqF8iSBIKlsk0Xq3EOiaSuarxtCbbtOqUTjVQak6akvQJhK6zS9HBc3hzQkxYbA0IqbF0xC540LXjy0VWu/dldPIrgAr5tqKNmj4bDWcWVrVVklhOcI0TJ4eGMPDf08gKjHFF10LAYPRvLA0a9HCkNk/ER86rmu+8ccX+iaLWiJz1SQ9sGvAelIjrVzJqGvcMpZ04XBF9hYuTZR85yaesd3tmrkCj6MqCkQoRANZ1Gb/1m0zSXgJ3Pfe5z/Mqv/Mr394H8qU8hhAjV7a//07h37a/O91oSCrSK6CiIUmOd4GDRcmtvys7hNuiCV67e4PbuhCZIrHUkpoFkiX7i0DgsGhcEPjQsDu9y985VkS1vhel0mh3sFv8A+Jsnb8MTnRjeE/37PN0VQojwuRgzH+LTOu17l6RhbzFWS4yao6NpOxz0f6Jt5j+R9Apu3N+mtDH6kDhXzvXLL73x1fW1pacev3TpZoxx8Pq9m7/w9Tdf+Z/LIC4rZf7XH3jssX/ZzA8fOzi6G1dyJVPvaIKmTvoIk6B8REhBnqcIBD5CG21XKN8qHljLjWDppRkbTaAsKwQR6cBkPZQ6JnOVLY+fKRDSUNrImbVVnnv6FCYNWKOQxZBvvrvDb//hN3jzxi6NyJFKkwjBYjLhd37/DxAoRJRdRVVd89R7n+ZHf/QzJGmCCJGqafi1f/lb/N4XvkDbCgyRjaUB/+O/+Tf40Ps/QEIklru48rCbsAWF8w58AFcxb1r2xxU37j7AB49wLRmetVwzGVdIJGsrSwySFEQXBzBCsnLqLOdOZ9Resbt7wGy8h3cNUnTLZDYI7t+7x8rykM3NyzQO2lBCEshSx+Pn+7y6uwcio5GBa/cmfOqpdUbDDOvGiGjQec698QKhTyNMyqxsEHZBkkgCjsX8kDgfY5SkrSuaGCiyDC1TKhfQbsLZZc0LUaFCoGlDB59o5rS2iyGY4Ng4dYYGyeRoH+ktRkAkkJiMILt4hHAdplZrgyZSLaZIIcB7yrpCSY1SCikihQmsLSnulAoVPS60OJkiQ0RGSxU0i7pFFAFXt9QE5mXFgxs7jK3ECI9vPS9eU1zYuMAojIki4EWO9hGpFWmSIY5z4nmeEkIgBM/a5hajtU0EkdnRGNe0CAJRCoTQYD2NK0kTzbmVHkuDinkrkR7aGLh/5KlbjUhafCNJY0qSSeYu0JZTnExIleLps5pv33RUFvCeu9sNdw4Dj5wpEM0YKTKUSdCxpJ8lJGmKJ8GiiHZBjSJzjmcujPjKGwV35+AWCyyCN8aHtElGqiwfeeIsj59bIdQzjDREFCEKpBQ09YzWeUySk2cFIlWUCw++xXvP0iCjoOWwTkilRljbfZ/LCUoP0SIl6eWgHMJLnIxMbQCjKYhkxQo2OA6bkqq23L63x3NXRighGAx7/MG3bvCvv/wWT1xc5Rd+9Gn6xjBfNBwsHIkUnBrlx/V5LaPRiJvjhtfuWmofEdrROkiEINMSfKBpWwiCUkLrIjF42miQZU0qI49cXOXa9rt4mZCaCUO5YEcMxcJOfeKFWiwWHwZeeP755yXwfZ2I/lsNEF8aT999q7dy+1E/3ffeS9XWJY2PHFWBaw9mfP7rr7I/s0htCEIjTB+OyYUhBFzV4EMgSxRCS4J3RNll7ffvX+f8pSfUtWvXYr8/+Ou7u7v/RAjx5ZMp74lODO+J/r2LMXzuc58DkL/xG78RgVQjeuV0LjGteOyJi3KU5GHQS1+JtnkyTcytcblY294fn5Y6lVok5vbNe75eHvVGvf7/YTY7+mevvvn6rx659uG5DxztjzmzfuFzRwc7f62ZbPfuvvJKeOjSGbk8zFFZ11ygVYpGY0PosmltS7QtohjQ661y9e47/Jtrb1KfXebhrM+mTlHBM29mpEikTllUHoFheWXAB5ZWeOZKi20dTsDKoKDf7+NNzv7E8s9++4u8cnOHYrBEohVaCvp5QSIFyyvLnD17rtvkdp6jw0M++YEPMUhzfN2SpIayLHnxpZdp2kCWD1Dtgp/58R/luaefJnqHD5ZQjrH1hIhCSXEcWyjB1UiV8PaN29zZ3qc3GNJYx1pR8NH3PcJgkDM+OsDWR5w5tcnyyoRyt6QqG3bGJSlHxKjIi2WSVcHR4S4xeJRRrK6ssRIi1jbsT6YMV1ZY6a3TtGOMcDx2eZnhK9tUXuKR3Lh7wMH8MsuDnCQ5IsaEqim5czBnVnlWM03R7xNsRlvPENGTp4LoA21T4eqKGCOtD6g0RWpDFhZc2MhpbYP0HiskrRcUWUca81YgrGNWtQxWNhhkOZP9bUJbEb3FhoBKEtK0j5SyA080Lc46tFZIpREC0jQhBqjrmhhB6cjqUGF2ElJp8TaysGBcQBmJF4aqaVFKwDGBrW5bEqHQaQY0qJjwwpu7XFjJ+MtPLaNDxaxVKB8ICLSWSCmOp4mSsqxZHI0RSY3p9UiTlCzvdYtjrkGqDtIgvUMpOky1sEQ7AwpMmhKDZ/eoZHzUkK01eC+xQWP9AiEzEmNwMsU1LY+f7XHx9IBbuxJioG3g/sGc1vXpo3BRMG8CEYGIgSTLaIMjoskyqKKkns3YGg3YWE64O3cMB0vUjaVpumrAlX7k2Ye3MBLamEKMNIsSrTSpUaS9lKbxzMoF09kcrTVFlmKSLv6wsay4uJ6zfXNO1DmpCHid8fq7BzxzeZ2VQhOxCBEwRjNbOG7cm9HYBCVa6iAxWcJwYAjTBmMSBJ7QOpyKzOrAkUv41rsTHjpzn8+8ZxMXFU6l5EnLcj/DukBVl2TLK8wazYODzggSWgIpjfUk2hNERAhJKgUIQdM6JJ407ZHrgBcNF08vsdJPcEGS64ZlOeVeWKa0mqODCcmg+Esxxn/M9xk+Ad0uxTEUompufeUfyerOf/Ng9wHb+zVHs4qjecVh6Xnr1i57Jah8iRAc3jtcOSOGiEk6WqSKgRgFbfDQeqTs6H1RGubjfSZ795D5Wtg7PFKDfvK/izF+9djsCk7yvCc6Mbwn+vdlqgvwvYWzGOPcKK6PiuTZwWAglvs9XFX3fD37iCNWePnew/FUFHkPneTcvXOf1dVVdeHCuegIf/vu3v4vVdYW71x/N565/EhMdI+rV++fSpvhKTlvmO638uW9d/H9yMMPr3Jp2CNIxfZixnxmcVbQtCUyNtDfoPIVX3/7GuHCKmIzw4WEdhbJWoHu59jWknnHUnB4k1J7sD6SmoRBnjEvK7TSeAyYZW7ennHzwRSZ93CugXbB5tYmAbABnnzkEX7xF36ePC+Os4uhAx+EiHeOynfwhFNbp7h/cIhra/7yT/8Uv/SLv9Bds7uW4Cus67big7NUZY3WGohEmfJgf8Iffv7LzCpLkmeUleP0lQssrwwoF0eMlnLGVaQOgRgjRZawaBfc3TtiLTOExQHT/SOKQR+tBN51lLJyvmC4vMxodbmrl7INxATbRAKes5sjzqwmvLNTk2U54/mCq3emjHo9ZPCUtsEF2D1qGM9bTq1GqroFlRG1oJ3tk6vO/IUAvX4f39ru+r2qQQraGDm3ucylzYxbuxVlqzkqLa2XSGERSUaicxblhLKu2VpdYWV1lenBHsF3OGEfAt42XRxDiOPPKrRty8IuMCZBKY1QkhjB+YDQilGeQqyJUpIkijZYiB3goKobvM9Jih7KORQJB+OaadMQ065pQqaKSMrVOwccXd4kTURn5pSnDpa66T5LWmm0MQwHPaSoKZuWatIyaVqyJMEIgZAC7z3z+RyhFFprfHA477vaMykQQqC1YVGV3NyZsbkxQkqLkoayDR0uWxp8CIRo6S+NuLg55PqtPUQhIYm8e2efo+kW/UGBBrJUE4UnhBZXl3gCqAQhJLlSZEs9UBkXTo/4zs37tLGPlxGlPSMdePzcKpujHOs9QWbE0KKURqmujSLGiJSKXq+P9x32eTodE4EkMawMU55++DRXt68z954Wj5Ga6/cdr94o+egzS6TeI3xGMIKqbmjKgIgpUTT44Ai1w2tHkRg211ZItaSVAofg6Yun+fq3HrBXwe60wz1XtmYxm5ApGA4LlInkFJTziixJSYwm1gKpNUp0WXJrHfH4EKOU7ia71nW3FouagCIbGM6sjVgdFt3SZRCspTW92ZSy6sn7e4cMN5Y+NJ1OHxqNRld/QBPRAIjk/Lk/efN1Nf/Wq3v9g0kZt8etWFQV87rhcFoRRELdOBLZAV6kVARCRynU+s8x3d/7u/ed6QWPtTV7O/cZbF6Rt27eiJur/c9MpzsfAr7x/V7GO9GJTgzvif57kRAivnXjxmPnL25Wd65v/+R8Ul2/s7t7a2115beWSC+IaMtmPjmrkCFJ0jifzgcL56lrz+ryGhHJ6c0N+nkee/0+rS1FqG2hTOIfuXJFHs5Lef/uNjEKZq3yK70LSukRA1NSIXjhK+9gH7lI41quHTxgVfe5sLSJ94GZjxwejnn1zj52LePCoxe4Ve4QsiGTxQwxa0gKQZQG7SxpLmiUYHo0ZVK19HtDlno5w+UhIsloVcaksrx5+z4hLUhMAvWEQgtS6VnYgE76XDhzmvNbW1jviD6gpOxwsULgpSQiqGcVi7LCWouzFU29OKZQWfCOYGcEb9GiQ6paJZmXFSGCE4bf/N0/4Y1rt5E6p2k6ZOjug20IkSIrONg/RMseN+/c5t7OhOHKFt5CJXJOP/QI7eE229v7zMqS0SAnErteVCEZzxZMm4bNzXVGeU5dLfAepNL0ssiTF1Z55/49ZFIQZcJr7x7w5KUVlBQoKRn2+0hv8VGiZQSp8TJBSIUwGXZxRGk7OpeIAnmcRxZKgA1MygWj0Ygnz/bZmzkQObsTiw0Z0bVEbUiznIF2zCvH7u4OqdFoAkZ1cIPoPc4Hgghd57FSSClpmrqj01mLlJIQumxslmW0oSXXnhgttVMI69EqIJE0re0oZSHgne8mtapgfzah8p7YtkgRkQZIemxPFuxNWjaXHMSGzBhyqbHW4VzXKCKaBqMNRin6uSRERRUF0bc0zqKTjAhIrVBK0VpLlJKoJEUvwzeSGHyXw/SSdx6UvPeJVQrpsK0lSoUIEYSm3+8xGq4RteCRrZyviZZZm3YIYSuY1ZI4kkhZs7mSoN6pMapPRHaF1rHBBo0XAZ0bdN7jmUfP8dVX97g3m6G1RnrLxvJxs0NuoKmQrkLEgBSKiMYd53ZF9CANed5HiJwqeFrniAJUtAxTGPY00WW0bU3btsxFxuvv7vKehw2ZiV3Hsw7HDRDd8l8UApMkyOBxriHPc/LU4Gz3fQ9YMhNJdaRFcVBZokmxoUbh2Vrtk2eGKD3Ly33K8RxfziFKnPME29ArCpQyWBs7JLYNOFtitASpkFIQmxYbDKqFM+srnFlJMDIgI6wkJSuyYtcGcTSfhhB8sVgsngGuHk9Dv+/P6M9+9rNKiIsP/tX/4//0T166Pvtf3Lx1w1uRaUEkSRVKpdiq6fZEC4PWKTFCCB53zOm2tivaUd87fB0ju4WIeA8He/c5W03FZJz52bzUh4fVfwR84/j270QnOjG8J/qhnuzGGOPql7/19a++dfNd3TPD0d7OPk20zXCpMEKLmYphdzgcveadfcz5MOiNRtvb9x48eXQ0j6sr66LXH5BrQZHnoipLFtWClWGffqpV5jW9fj/Kmu2N00tkqTglkifi9ZkQ57OSS2cuc7Db8rWvvs7Gw6cZDwsGIsNVLUEnHLSGq3cOubE/55GnrtAbrJLXU2I2ZL5mWGkisq3ZCyUH3jHRGSskDAroW8tAtkgfCelZ6K1gVY9vf/sqX3n5O0wqiXSeYZKyNBwRkRiluHLlMh/+0Ie6bDACqVRncqIDCUon1D7wbz7/ed65cQPrHJHAq6+9RrmoWF1dwdZzFmVD03QEtOBE99LRKdt7h3ztz17hxVeuIpMeImoKIxAuYquSnQc7DM6sYlRKDJpFo2iC4WA8YynxtK3lcDyllw556PEzzMa7zKaHFINlhNIQFSQ5mITGRZrJIamSbG1tUVcLnJ1zeWtIZu5T++4FuFdGStstlUXru0L/IlJkmrpeMF0cgkroZV1lVPdnpTvzGDweUFJCjGityJeW0Mbx+OmcF94eM2sF+7MAKiOJFa2QVE1DXuTkxYDZdM5kMoYYyIwm05I0z1DGdIcM7zuzcwz1gO6fAeqqQggBosUkMCoMIgYaB2kUZDpidCSVnWHNU4VrW7yzzNuGnYlDpQlS6G6ELBwhJsydZG4FZ7WhtA1l6Pp+ldZkWQII2qZlMp3T1JY07TqPvXNIASY1CCmJAvI8p2lb0ixDSAmipaprQsgwSUJE4aTm3tgxLh2ZskSRIKVBK4lOExSevf0Jbbvg0lLOI+dHfOPaHBsN0+BY+EBQioBlbbkgTTTjxnAUl8gzQS5rEmOYN4FWFvRHZ7noplw6s8z49hRX10gs59fXeez8OkYpWi0Qx7VXrW2IIoLJ6PUH+Kaiam3XIe0ciONMcwxEqahaz7ysqKPqvqdZSnQtxni0D6AFUXWl8+urI85sjdi+MekWU1tBKuXxn43A+YB1DiMMQkRKFyhp0UnKzXsPeOv+WZwoyIzk1HKf0SCnrsZMJhNypRF0xi/PUoRSxBDw3qOUQQqI0Xff+xhpfMT6ruasn69S+yk9Ax9/72VS4/EeMrVgSVXsNw1VO4tt21K37UeBf/mDel7/xm/8RpRS8N5P/9J/+Yd//Pm/P6vf0VkWv1cRgpKRQZ50JEPboqRCKfk9w/znRtd7/+d/aa3JsozgLEZG5pM95tMDZD6Ud27fpd/r/9Lu7u6vbGxsPDiZ8p7oxPCe6IdZEvBv3Hz7g8Ho1ToIZuOS+zuTcP6hh9PKRULTjKTgudbFiYjNMCIaK1gPQvPQlYcZ9foQvV8d9mWM/ktzV2+sLC89YWK4mstw09bVx1dHy/nqoxd+p1lUl9oQh7N+v3irSbl9b8bh4hYbS322Bg8xXdPMVhy7c8PyNOXuuOWFd4+4uzfmQbNgtdY8M7xAf3uK9QkHyxpxb59+iNzb6PHiomY8qzh9uMePrqyxtbwKOuHBtOLtd8b0t5aoZMNuKWhIEUYhvKNt4WiuOLe1wfueepIPfehDnD5zhsZZlJSECCoxCKC1DS+/8h2+8sK3+JPnv4wXkf5ogHMB5yN1aynLBt+2BCLBBxwO3zoCggeHE7760nf5F7/1ezRe0wRFDC1Zz9A3kr/w6U9w8eIW5XgH66EpW6aLGcpoTHQ8cXGLZ6+chnrCrEkpm0giNVKnBCEwyhDRpP0lvFAI0WASjW0q5vNJV5mV5KwvB3q9nHrWImPgYFoxbRwyy/CLBVJGlocpS/0UpGXUTzrgwWRMGwVSdVQ2KTvCm3Oue6nGAESc1Mh2ykObPXpJwvU7Y26OPHWzQWEUVmi8j0yOxgilybIe5y5cZDGf0cynXUODAKH1cdXYMTK3aYgx/PkQTRtNURS0bYsPERF9t6iVaJTKSVpHmtYYAoumpij6rK4skagWaRLu79Y8OCqxEgoALwnednCFAHXtiKHL7FrnOz9sA1JKBBLvA1qnOC1ZzCvmsSLPM9JeSuf/u1xodyiCLEvRSUrksKPtOUcbPI1MMDrhcGHZG0/ZWJHddBuQwVPHCTpC43K0EKwUlktnBnzr9ow8TQl2zGSxoGUVE1IUFitTXro152D8bR6/uMmnnj1HoQO66LN65nEab1BuzOooZXkpQ9kEET0fevZxlvspk6MFr96dc2v3gMfOrnJpYwi2hLaiaSNSSPI8RwiNc44YAyJ6RAgElXE4t7TRHGdHu8x3kpRcOneKlaxHCDWt8KQukqaezfWU4oFDRsm8iTTeg4LKtUymE0y2QqgCqejxxo1b7NSRLFPMpjVffOk+Vy6so1Xk1MZydyshwDYOJR15kZJnKePWo1SksV22H3kMLckTlBA42zJdLIhyCd8GJtMF6TDBtTVPXFxjMR/TOCBr6JmAKlusnTMeT1haWn6/EIIf1IKXECJ89rOfVRcvXrx38cqjL00Pr30kWnwIQQUcLgQidIdRnSIktE2Ds7YztTEipURrfRznsHRfL6yvrzKfTvCNZzI+YLB2XuzuH4Qrzg2bpvlLwK/+5m/+Zpd9ONGJfgBG5EQn+nei2vvWpFlY2dx0MZFhtNaXWWa2M5XsxkisrQ3zcj7yQSK0yXyMG2ujJUQbxHh/TNta5YhiUi7eG4gX5rMZSoot77k46A+fb+vqddvO3pdrFWLjx1JFfurn/1qo001evPGAa3t7ZKMl0tEqenOdw1zz0n7JH729x3fvHTBuAg9ducyzzz6J0jm9wRpNG1CDU3x954g30sBkrU/saTY24dzygKHMCSLl9kLyxbf2+dPvvMOtnTHWZ9y6PaVtNEWSkqeGRBn6eY9nn3mODz33fp55/AnicZTBWdsZOusRUvPdt67yj//JP+EPPv/HzKs5IXiCC9TTCe955j0MlpYpqznl/JBgS4zwx1nOhHu7U37n97/IN158jd7yWZJkwNBIermhbFt6ueCph0/T7/dYXtskSVPuHR7x9r1tAPIsQYQGZWeIpEAMlmi8I1hYWjlDMdrCmSGxt4RTCTrtkw/X6fXWKJKcWDUIUkzR59yS5tJmn6A16O73f/vumHLWdstgOmF90CPPYhfPcBbbVGgtSYxCKfHnV/vaGKRSxy9UjUMQvUOQMeobLm0lLK8WNNaxN5/jAkjrCcJ1kzcfmU6nTA72Ua4iN2B6BR6Bay1N003KQ/AYI7G2pW1bnHPUZY1zHhAI1QEttIikWhK9xzrHxrDPMw+tU/vA6kCwZFq8awnec7BwNE5ggqSpPUEBZAjAhsC9cU09r3BNpG0lwUpsE5jPa6bTBdPJnKZq0UIexyvC8SRaEFFkeZ/l1TXSLEdpjfMWYyQmMRiTkWSG1oF1DiEk0yZy91CSpAMMFieSLo/uLDItWDt1mlMXHqFYOcXj5/psjiRtUyN0jk5yUm24U4/4wpuHLBqYtZI3tx2/941rfP7bt4lmwGhlHadyqsYzWj3N5TNrXBxJnrow4oOPbXHx1AZewnbV8K+/8m1+94Vr/Nf/+kW+/Oo9Qj5Aa0V0gdZHWuuw1tLr9ciLXncnIhVRS2prkUJijMGLwKJacHG14INXNjBG0ksVvUShRYuLmjTN8SHioiE1CWmek4oOQ/3ugzEhGNJMc31vwfPfvkU5i8c534Lb+wum84ZRkrC+bKjsgkQNyLI+C+vIIqwPoW4bmtojpCHrFSSp6eiNPhAiBCGZLxyhiWQrp5i2ljQKgnVAIFGOSEP0keV0TCIsrYvy6PCIuq6fns/nZ7vLs/gDeYc/8cSuEELYC5cu/qYyQw5n81j7bvLeL3JOr4+4dGbEc49f4ImLW5zZWEbqhLJ1NE2NcxYpIokERSBLC0wyIASIUpNKRzt/QIyBplzEw/1D5ov5XxdC8Iu/+IsnZvdEJxPeE/1w6vnnnxcAmUo+VDetvH/zprt06ZIePHQa5ZqkSIrtaLKNcemYzqoYhahNYuYiS9dyLUlkQeO8ECruL6qmvbe9e9o5z+bGEq1rh3jyftLfm5Wzs0brvaLf+9Kwl13VNvlPP/7Jn/juVj978l/+2j/Jv337VRKZ8ui558h7Ne2m4do3b3Jv3PDcM+/hyUceZuvKGumpjIPFIbGXs/PggEGrOXfpCbJ1y6xoeGzrAvsPtsmKJdpsje2DPb748nep3JDzlx7h4UevsDupeefeDazyICpSlXF6bZP/2d/9T3j/e56B4ymIt/b4el4jpMRay927d/nDL3yJOzv7DAYDUu/w1jFIEn7hF36en/uLf5HgWjIVaWKNa2YQA5WXjBcNv/n7X+DF77zJZNEQVE6hIr1MMhMZMe9R+SmiXtAeSZraUagco/vIWGCUYeoaaucYFn0UfVJ6DAYp8xBo0pQYBL1ejkRhXUuQkUZpnAeTJyS5pgyKdjZnpD2nVzLstTFJnqNVZPuoZTGtCRpUkAzTnCwFbSWLsgWlUceNCQSH1BIXAt62CClQyiCkJlpHgkfEHGMCw8SSJgKdGOoAUQikc3jjSfKc4CBJIq5tqBYzdGIg6zK+eE+IAWsbvLed4U4SpNI0dXuc41WEAC46pFbkqUGLQLlYdJvoLmGUBKQSrA4Uy0XConYQBUcLhxeCNGoqqZnbEuUNWaLwBGqRHl+xR2wAFTytdygtUcoQQsS1niZUCKUZDHtIqZBKIoTsMuANKKPJlMD5lrqpiT4gokRpMEUfJbrGi6ZuePv2gk9d6tOXHq0zBJ7oAsKk2Laibmpa23B2OeFDD6/z21+/T1H0OL2xyU4b+PWvv8bLNw5JBRghCbqgcZFvvnmPjz7zMMOhoCqnrCyvIFzKo5fPsbrcI88EhckoiKRpzqyOLBqJyZY4bOEPvnkVYRw/9uyjjIpIG1xHHGxapJQUeYHo9XGuRRjD+nKBwVK6mjyTJCjWhkNWB33aWGFEgBhIix7Xdi3Xb+7Rug4kUiQSJzzCOrxIePP2EeNpy5k1zbu72xzVnlExRASHlyBESyJaLq0PObVaIGRAkxGiY9ZY+lnK6bUcbpZYG3G+RZpAkSWkWUrbtljhccFjQ6SazJEjGK4sszjawesE23p6CXhbYcSQlaIhU5aJQ4zHh8F7vzSZTD4N/L/4AeR4AZ588j+N8CU+8OyHv/nCl7/ktvf2RJIqTq/0+cgzT3Hp9DIyzEEWzGZzrt7apmlqWhtIZcLacspyv0ciJdNZhSqWmNcR62qCV5xZH6GKhtCWOLTcebDNxqn1902n0ycHg8HrJxVlJzoxvCf6odT3+h3v7Nz5Xd/6v/uRJx4/FyWurhc60+lK3VYrR+WCSkrxYDJl0dq8nY7zKBXLxYjDg9sxTVKeunL5V+/fuv8/mR4exWRpiEwSIWWMHia7k9nywbwcba1v9u8cHf2dvem073ShfG0fP3v6Gf1X/v4/4Fsv/C6z77zA4c4hp566xF0xZnR+jf/ouc/wlz/zkww2VpgkM/74lS9yMDtkbWOLNjfsVId85tFHsXLCnXzK4vYe7764y7O/8FOE1SWa/Xv0p4HeTuQTH/kRRJ7wwjd+l4c/dpFzD5+mPJry7p/t8Ld+6Zf41Mc+SlOWxBBARKROSJKUsq5ompbEGF767rf56le/QrUoUTHSKzI+/IHn+Bu/+Nd47PIFysUM71oUEW8jMWpeuXaDz3/lBaazklt3dymdwBRDfFWigqP0moVrUSKwvJGRIAnBEoOncjWtbRkMetRCUi0a1pdWMfkAbwzOaJb7AzazHtPpFKREpR2ZLLEtMrZEH4mAjxEvA0mh8V4jkiEXz4F64SZVI0mSrnVgMFqi9jXNYkHwARFASOj3C5xru4W84EBBmqQkSXJMYAtdLjK0JKbLQmMjLgYSnVIvxsxMJMQUaAiq619eOMFAR0RoSDON08PuqrWuiEpjkhQjNXme4r3rogveIzwQu0zi9+ATIQSc9RR5QaoVqZZoLUDCIBNspoHlXBG1QWR9YrAcTfc7qImERCmc0wgviN7ijq98I13bggjQusBsUROA4WCAkt2EUKiEwaBHkhmsa1EGtJF4b7G+AzSkaYHu2plRolv6Cs6h6aq8pJL0+wMOpwsO5w35gO6GQCuiSmjmUw7nO0ipyIucrFfw/ke2uHbnkI3VPtlwyK99+VXevj1hpV/QWk+wkSAEKsnZn0957d37XHn0MoVJqeuKxWTMYNBjeW2IVi04g7aapIgs9ZYpdE4ZJSotaL3gpTdu89yVS5we5WS6m8I2Vd2ZKu9JpCJLDFILnnr0Il9++S7jvRl50seYlKt397kzPsfljQzXOmxUzJqU57/1Bu9uT9HHhxzrGoJvUUqSDJapOWTncML5jS3097qssxSJJNgpF9bXeGjT4JeWWOv3iK6krmeMVgpGbkQ1rVEqQStNXmTMF46qnaMFJElOetx17aqSqu76k8fbdzl9+jy1NKBTpG8pJzOUVCSpJzUJwzywW7VUdRNnsxlLS0s/c2x4fyCm8HtT1ivPfuLF02f/2e723ddOrw1leO/Dp+STZ4es9zyhbclWNlkMBH1jWYy38QG2VkacW4psrCzhfWA6b5k1gcNZzdT2GK2c48paysJqvj1bMAsDMZ5NfXC+Nx6PPwO8/oPoGT7RiU4M74l+4DpeWBPnt86/evXq1U8bEf5uCP5vmyxZcW0bQxD46MXe7hGLcRnPrG4GladqVlb41kWdJUQZrxup1s+fO+eXN9b87fGhvruzzTOXL4t6Vq1NF4u1o2nFZHpbnTt/dnRY7nN3/4hy7nrXMnjo4Y34nh//q5z96EfFK3/6u4RZYHm0wakPn+bn3v/TmKC5v3+fN3evsphNqfaOWF4+z1axwsLX7NuSpV6ffH9GeHvC2kRSTSqazT7vqimbH3mIpcMM3evzp1/9Gv2tFX7kZ5/laHKH8bUFP/czP8VP/dhnKOdT1LGxAQgIXnjpZZ7/ypcRUvCRj3yIs+fO8PEf+ShvvXWVS5fO8eOf+TTvfeJJVoYD6roGlXDv/jaf/+M/4tsv/RlXLp/nrXdv8/b1W8QI1oGQmiwzqCxn2tT4IPBYVrLIz3zqI/SKSGlnKG2oyjnFIGFza8CD63v4VDALlkpIZNRkpocThhAM+dImwQda31URiVQDOUmaUIgezCKhWRBDQPYH2Kbm4tlVzm30ubZd47xHCUlmCpI8QQRPFF1u1bmSJM1IswSTKFwruphBWyEVFP2ig3NUFa7xRCKta0mlJst0N3GVismiZXt/wROrmigFh/OE775zl6fOD3loq4e3NUFJjOlhbIt1jratO1KbUxijkUrR1A5/vGxHd3+MUpJUZ0hfkWhPamSH9U0kMbZs9gM/9b4ttgaK2JZoZWh9YH9uaVxEmUCMniTROBcI3hMi1K1nUbV4qXFRIlCEqCjrhhgrtBIoCVmqqNuWIBx5LyPEAAJMpohR4L2gahq0Tin6A1BlV+vmHY1d4LXEyC4WMm0CR41kLY3UdkaRdDVtidYkox5EidIJ3gvWVvr8x3/1Y1Siz3/3zXd48a0HGN3Dto7MaBKtqIPER0XTGl69ucuPtpJ+EokikPaXMNGB0t0EXxiUFwQ5o1hbI80NcrrAJRqPIC1W0SYHJVFZgQCUyaAqcdZSth4jAllwbCyPeObxS8zcDawQRCJ7c8s337zNuZXLpDohVT2u3hzzxu0jGjlAKoGWkSAFBHC2pRIVeRpwviuCXVsZocQdxrM5RgcyFTAEzq3lHe1tMYEYidEzmbaMhiuoMCXGKSEEqqoEYej3+0TnqaoaIUCqSJqm2CARCKSr2N/ZZm0w4GhRQWiQNhK0Zz6b0Rc5g6RGzns458Th4SGrq6vPxRhHQojJD2rJ65d/+ZelMYn9tX/8D17m/OD06Y0svv+xU2wMEmI7p42OsNhD1XOubPQYfPRxnIuk0pO5I7KkxUfB5rDHpGw5v54TzIikNyCvHuALwfWyZBwCddNwdHQU+/3BjwH/5fPPP39idk90YnhP9MNteqWU1+fz+X9xMD4454L7Cz64odIGqMlNxpWnLk2XR729/cnRlaNFFddW1sXayioQHppOxz2tpJhMZ4oQQzFYkkfz+sVhWmR99JO95TVRLcpakmaj0YaYNocsDUzoJ1J6h9g+mNEfDPjYz/5l/uXzv86lD3+ARbrg+t13uHD2Ecq2YT6e8sa3X2FjZZXqwZTm7i7JZsor9W02syWGpePxrYcxtsf8zgOGGwnTw/sctjWlWubW1Xt84Ztf42f+5s9jQ0DKlPc/9WE+duUnic6jlUREiY/dhvaffPl5/vlv/BaLRbeBfvPWDf73/5v/Ff/J3/5b7Ozts7W1wcpoSGgti+kUJwSLpuGf/9Zv89obb7K7u88r1++SJxm9/goQcc5201BbomRCGrtlslXj+JnnnuLZi5vgS+YevLcUKmGzr3lkY5mXX73OxML2/gEOzcbGaWZVw3RWE1OJTAMx1dQCqtAym0+xVcugKDiVSTaTlExHXFsTXSRKwzCpuXJqxK39LmsZQ8TZlkiXfZ0uKlApqXbHOVmHVpI0z9GJIQQIMeJ8t7BmEoNJUhCGcjGmrltUkoCUaJOCshxNGqLMsAhev13zBy8eMGsFWxvrGDsjCrBSkKhuQuuOCVExRuqm7WImxqCUxtpu2iuVBAExBDSRVHs00NYtAk1ZN6wPN3ny3AjsAuHtcfND6IASaQ6xxTY1TgYSXZBoifCKeRtw0lA2Fik1eZqycWqL+aJhMhnjnSU1Ghci/SwjzVTXsesjIYJGEAClEozUKGWoasvMSpxIUYkkNQZtFLZp8G3AyZxs9SzK7EDT0gSBJGKdxWgBUhF1jsiGyKzPsjH84Rdf5ytv7jMc9PBO0XqNkN0imdaGKA1K9DgoBfcPSh4bFog0QfWWMInCWkXtBK0PaBFRqeTu+AazukaJSIg1UsB8VjEpLefOnKL2nQmXCQyL5eNDT0NTTqjtEZGWIu8+J15I0kRSmYK37x9R1xVJLyXNEqaLkkkDIU3AlmgtCSYjUQbfzrB+zlIaWR3lWGtJkpx+v6AtDVp5Ygzc2TmiqTdZX0lxdaRtA0LUuFqziBXr6xvA/e7Xa90dmKQmNQYhQvdZcl0TxLTOsF6QJ4KqLpm4gM4yFosF/SRBaEmSdkuGqaoQXe2XODo6wlp75eDg4FHgz/gBwRp+9vQD9SvOhicunfnae4rn/qJhGgrjlPA1Sa+Pk5G6nCHbBUI4lo0iJgLhHc7TVSCahIijn+nuBshXKJ0RQ4nBM0oconJY28qD/QOxvr7x/hjjshDi6KSt4UQnhvdEP3Q6fnABFC9/59WvXLu7/WTlrdPSp9pH0S0reQaDPhFGdVWPpJQkqSHJkhjK+lovzyYmN+8fL2YczibRZLkgqvjgcHq+f2q08L4VUglxZmNjfrC/SOqZk0tFLh66eE6GagH4areOixfuvrb2qr0eV8+dFdu3ttnYPMXd6Q7nmstcPnWW/jDjxt3rPDjc57ErfX7u2U9zZ3yDFybXeWP7Hise9OMX+dY3d5B3J3z68kVOuZSb812uVROaWlAlIKJhmK8zkEOe3noOgiLIiBQKlMZIycsvvcSv/fpvsHc0ZTBaJlYV506fY5j3MEqyevkSQURC21UXqQAey42bd3j7rdc42D/AukDtoGwrmvqANDUsrwzRfUUIARktKgrWT434sY++h8cvrnNfBkQ+ZGEcsXUY2SCVYu3pEZ8crTNGs5JDvTniYKWgjn0yFTpDFCNKSJSP5CFSaIMadp22vVAS3QRPjVIWSYI3mvVBwsWtJdK3Dkl0Ct7jnKAK3fb6dFFjo2J1OKIuS9q2IUjR9cJGgZaqm1xbC0J0gI0IOu8zShLmB1Na33aLQm2DygQ+JgyGy7xz+x4vvj7mIKzwlbcmPH2p5rmtnBgaptZRukiiuzaIrjBf4qyjaSzed9lqrU0XqbAN1tnua8IhVcugl5AnAakCTkoWTYu0AekbWpli0SzqmvHcEkSB1r4zZsHSthbvAk4I5rVlae08Syphb/cBi2pOZT1RGITSGCVQWnSmIQSETFBCMRwtIURC60p88JgkoyOzgQuO+wdT5l6SK4mSmjZ6lAzopENhbx9VfODZyyTzGU3dEGx9vDSoUWkP2d9ApCv0hznfvnnEF97YIUZBYx2ZSkjSHG9jl/+Nlhi7bCymTzHaQCmJiwlkK1ilkDRkiccHTagDjZ3y+qvXmdcKWRQYY/FN4OCo5vrOjCff+zRUFUFrlFRopTr0daFo+0NkrZgtWnb29hnPa7JhjsYiTEYjHFoEhJBEZ1kaFqjEEEIgwROspREpUkhGmUHamg8++RCbowzfWvbHU7y35FoiZKQRGQ9mllv3pywvL6FSg/YOa0t0WMa2nulkipQd8S5NFLGOWOeRSAQgpUYp8NGxczhj7zBnYyQJesisniOqBUZF6jqQpSn94QgZNFq2KKFw3ouqXPgYo1os6seBP/tBXf+/7++c8vzHcHlj9AfOnP9HbnHfNLMxwTU0dZdVT4s+IlqaxRwvDFIZlAjIrI/zXZVgU1YE78kSSS4TFm2KIKBioEgjumyJ0YjJdBqdcxtHR0dPA18+aWs40YnhPdEPoyTgb929+6m1zbVn748nzOsm0ccYXiECy8kQZQY0tcN6x7BXYOuK4L1Iivx6ZsyXo/CPTyeT3urKmijyjPuHR8zKdrP1nl6W0TpLY+P6cGmJde85nO3HYRq/kqj0UIkkd6labpONNbU7YW2e8Mad75CePsfWmTPs3L/DI5cfYzabcmDHDJeGPPXIU1xKVjh1Zpk3du7y6vW3KE+f4nD3AZNRj1GdoNUSy/kldhbg0oZ01PL0Bx7j/tFdNqsLlOMGLmYM8hxXNTjb4F3LHz3/PL/7x3/AvFnQuBIx9/zIBz/I3/ibv0hvlNPaljo2WOc68lVz3GeZBRZ6zkPPPsRwfJqARAXXbUSnhl6eMOhlZIkkyzS9LCVPU4yWDBKJkYGoNK6uSKMAk2IXFXXreLC/4DuvXSUGid4oWHrsPHFnxmqaszzoEaVB0m2Sl/M5hEimFb1eRloUSJ/CrKaaTolhTm+4jpQ5WjnObw1J8XhiB3bQkr7IaW0ADd55bNtNcIu8wPqA1AlaaybjKVpFTJ5A8HgXEFHQNjMGgzXyZQW+Qsgjooi0tWOUNxw1C/7sZsndg4YYUvZmkvv7Mz56fkBdWpRWJEgkHh86UwJdbFMlitRkEDXz+ZToHFppEtEtrglRgEgxoiZKhUoVrfOUzhBFi1UKoTL6WcKtg5raQXQVlYtdfZVOcUIAHus9izZwNF1wak1w9tLDlNMJBwd7TCYT2trTKFhZHtDLNb61lLOAMYaGmizX5MWIiCAcU710rLl22PLa7QlFvoqWinlZU9qazBgSBW3d8Mpb7/CJh/MOQW1SjNYkaUpUCpI+pAN0PiAfLvHG7WssnEYbcC7SuBrROrKs6Kq22m4BM6BI05TBYAXTK8BLHF2zhVQSJbqWDV0EUj8iK1ZouEeqNFJIpImQRmYxoVZ9ooZFbUkSSWEygu+WF3VWkBZnyVZgbeMaRW8XbzR1tAS3QMgC2V+nSB2ND6z0U9ZHGYtx154QfYf2DSHQtC2ffOY0P/3Bh8gSixJwdHCfsvE4EcC2yGyAi5bxdIZtRli7IFhHFIa86CFlwmG94MHB/LhrNyEvBLmvMSIwLkPXNSwyQhB4IjYKyjrQVLsUvR4GQWMjEkNmNW1ZI7MBiU7IVMM8ZlStZ1EuWGnnnwb+m729vR/oFFSnvbJVOdKk9AdreNfi/ALpBFJqgjJdTCUGnK1xxwdZYwxCia7n20e8a7DREl3ZdVGrSE8FoFtQLcsyhBBUWZYPAV/+7Gc/e/LmPNGJ4T3RD9+QFyFonbsvvL2vEr3lF4LJeCZrW5MkMBqsUC9qXIxRG9lmSv/R6eHqstfyejJc+luT/Z2PjVTyO5vLq3+lCdSLo0NNvVBn1la+09bj31oaDp8wUvztw9kBS73BvbV+ujMaXHyfm7dNr4j3VK/duf/dd/7hcNnw8ff+hLjx+39A++ZbTIplVh5N2Q+eVVuyPdsjDCWX18+x1B+yM5/y+r1r1PM559bXGK2u4Vzg2acf56HlMzSxYe3sJTaySDY7QrUCN5wzXF/n9r37PLj1gB6Ki+tnWEwXJGnGZFHxjbtvYi5vcunsGqNej8uXLvD4w1dYmJqrB3cwHrRUuBiQUlA2NYuq4p1b7/Lmm68xnpfMW0tVLhiohp987ilOj0YUaYIIDhEsqZb4EIkh0EtSQttSzeZoKcFV+OCJaKgrUBkv37zP7Veuo5XhPYOH6OucNEuJIVBNF+gkI88zlFKYNCGESGsb/MLSL4Zk2RLCWpLwPWSzo8gMTgrWV/usZJptG0Eq6hAwviF6QZIXpErhbIOQXQZTSkEQYJKcpbUe88UEGxoUgjQ1xBCpmwXzuWe4usJifMjRuEEgWRtmbK6k3D1o+eKrE2o0w0JRtQk+NNjWUDeRmAWM7FDAUQKhQxi31uGChVZgEkl/uExblzR1iRJgjECKAkGKCHs0zhJdxMaI84okM0RT4G2CrWYclB6TpvSEoGm7KIT3ARvBqMggy2l8y7yqme4dYUeClcESeSFJEtjbnTFd1NQusJYVRO8I3mHbwNHRdjdt7Q8pen2EFGS9AUPpuLnfMAk5SeIxJiVLM3Td1atFKUiyhHETmFrBslS0MsGLjvInsgyZ9Im6QGYFlpx2sUBiSfM1cl8TbUPrQjd51wqlk66T1nr6qSFLc1oxJAiPJEDsulvd8WtHYUmSAtMfkPQ13lbMFoE8y+gNenz79as8/cQjPHHxNNbV6LSb0NYLRy9PENHgREKRGz74/md45eYedybgvMJQsXs45aXr+/zsc1vICP3UM8wFahLwUeICJEkgxEiS9/jo0xdZ0QumTtPLc86fWiVLd5lb0S1W2palXuTcmVUKU2BDSdU0eJnRBM9SAo0Q3D2YE6NnPm9RiWdzJHj84jleeGuXphzT1C3CSKRQCGnIiwEJE5ACqVOk7mO0RiTdwaJtHEZ4RmbBrBngQ2Q2m2HXl586vj3z36P4/iAe3ulDT8rF4RuEtiIROUFqlJKEWuBci9QKlCLYBq0kQSpcsLRti5SGJEkRUiKkwUdHDC2+8ci8RbuqsyERnHOUZUnbts/8+XvjRCc6Mbwn+mGSECL8aYz6ESG+/e3XX/0XlUz/l/d2Dm1T1fLCaIvD2ZTGl5QL68u2UstL/S9uDnp7LfZUPx+9VLnmrxa9PMe5KkmK105trD09m05ffNj5/6Mx5nFvzI/O6vKJnf27Yjw75PK5J54fHyw+Yl0iFs3syagXtUomf7Ft7/ml+DTzgDIXz1D8WY/ptTf5tra8W7XU3rE0zNgcrWCM5pX7b/DS6y+yt3+X9f4Sf+mZz5CZHgf7u8jFgje+9CVev/Y2T//4h2FVMz7coW1SekmG3T0ihIyPPvk+njx/kSRoemrAF7/2VV59802qsqJIcx4/fZ6f++mf5czp09i2QhEhRKp6gdASqQ1Ff8D+eMKXv/Cv+fwXv8H2/fukOuKdR9iKD3/qAzyxtIydHhAmkTRLCdaC1gyGQyrbsNjbJzWGBMA6HJE2iG6anmUYU1AUOcsry9jWkhYZPgYCkd5giBIS6zxlVdG2LUVRYPIE71IOZiUvvPBtisTwzIVNlpMeUta4qsaGFqMNaZIyHOXcujtDSUMbA0TXIWR9IOsNSE2KbRtiaCF6cDXVrEGnQ1aWVllMS9qmJkhJmoLSgrKCcl7RH6wzmbZIBGnm8MkpXn7tPnt7FY0w5EKRxIZRbxWV5CjXYEXLol0go0Enpms8QBJFhpsJmrrB+4B3GiMkeZZRLhZEH5CALjS9IiHVLdE7qqZhOi8JPsPjKYqMcV3S2kBV1dROkmnD5nLO3qGlQhIjKAGtj8SkIBskzMsZ29MDRqOE0TBjNllgvaJpKqZlTpZopErIspR8uErTWMaTIw4P98nzHlEZ0iQynVcQIz4EbFWiVDe91cbTto6tcxc5c2GNsHQRZWoSHxC6QOoElCKiUGkPk/apbWTncIxSGo7bPYSUpEWKdQ4bA0oKtJRkqeHhR64wGAz+PHd9/BxASNlloUMEkXL/YJ+r128gEUQpyNIUaTRla5nMZrz0yps8evEsaW+ANgnCaEarGfI4qx7aEuciVy5f5uHL1zl49SZSKWI6Ym4Dr11/wMcf3yRPNP1Bj34vR8QpwUei9zQ24AFtLfOyBgq0gGArHrmyxeUzD3j73QlCp7S+4czqgNNbawQ6DHVe9LBRYG3DHE/r6LDYymNElz1P8BTao4VH5Sm0htq2eCtxTaSs5iRGUYk++4eRq9sHIAMfe/8jrPcyXNuQqMAo6fGgduC9WMxLWuuXgWXgsPOG3++Gss8BvwJpgtSGEAPBN8TgUHlCMihwTUk1H+NcgCiROul+Nvz3MvFgbYuUGikURhp8BJUIWjsFERHCd7cTPhx3+Lr3HH9eTgzviU4M74l++PSpriRdvHv39sxafN20HB1NyHoJm1trNLUjGw5IREGmRALiKYVwdVM+OnN+2i5m+fpw+Ym6rj9w996OSI34xKwd/1cyMaO79w/XjpoFkRaRNPzml/7bv56kwU6nFb1cni7ScDqRnicuvb/tCVt97bUXR0u9Ig4fekS8duObVEcJZRX49ot/Slo5Qg+2233kMx5Was6OVjD7lm9/4Qsc3N7F2ppqUjKfVySDAXuvP+DH/8rP8KPvO8W70/ssZlPuXL3HT3zsJ7myeR7Z1JhW8ca16+y+dQszaTm7ssmPfPDDvP/DHyDJE7y1SNHlbpUW9LICa1vwgm9982V+/w//iDfevsrCAiHg53M+84mPcuXMOk+cWSLTATko8M6DVGS9HlVV47xlUCRUeKbTKYNeD50l4CLCKEyU4GqCEIjjl1piNN55ksQghGZR1WRpN+mVx1eV3nvsYo4wGV/+1uv83vNfJhGSX/qpT/Izn3gK0Xpke0DAUTeePMsYDVNEmKEThUoylG1wXtC6wLxq6BcDNIZgZ8gA1tZILbF2jvOO4WCFSkmsXVDaCtu2pEnBvJqDztm6cAF783WMKXjzdsl3XjkkK1aIBKJ3bBaRC1sjkAZlIpIWoxJEyLDeUpZ191JWOaPBCotyTm0XBCKV7xbptNaI0BKs66rhZMBoSVoUxMp3md0mEmWDEHNW1zdIbjus28N5QZZGHr+wRbB71ELim5rJeExjIougOXfxAupgRruY0zSTrplNpngXOlNgLUGA85Z6Mac3GJJlOcvLK5RVBVJhPZRWMC4DXkDslp3wTYOoK/IsI80yZrMZb7+7YPvpi/RWhxSpIMlHhAjOO6qqIZUemUb2xzN2j2Yd+MNZZOw+Z857pFYopYk+0Nqa82dO8aEPfKBbMDQG4P9D21LddBAREEnGN77zVW7d30ObBBljZ4gQNM7hZcLNe7vMy4bR0hK94RApu3q4bqkwIpIM30wp+gmLxYy2XmCEgKQgmIy9WUVpJVILWhdxAUL0GG1AK1oPNnjKxmGdQyqN9AKtFHcnJYfTEqlThEgRbsHyMEERmC9K8jRB6gQjJCaRKCVpypbadhV7RkuaJtLPFMNcQbC0tiViAIE+NoC2raid4ObhlD/9zn1uTyMxWu5NKv7KT3yE9dGQRDj6uSKZWYheNNZhXdyYNbONzvD+YBbXAGhA6IzaS6wFFyIxtuQmw4iuJ1qkOcE7hO7aR5ytyNIEhMA7/+do8BgFIklIkwQtMnQQIDwRiQ9ezOcLmqbZjDFmQoj6ZHHtRCeG90Q/lLEGIUS8ce/O2iDXan3UU+vDAXk/YTE5QuuC5UEh79y/3QyXRu8TghfyIv/Vo7b5z/uDQopE/W+9C3+/bi0xkbENlkZNHnr57Re4+eB2OJofSO9qLpw6xZtvfVdtnlpWh9v3gSo+cvmRuKXPyX3uJLftG8l2s8vr7zZic7RK/p7HaCycrSErPa999SX0IMfVDVuXz7CxNaDdm/DF3/si4W7NUtEnysjS2lk++uMf5rkPfIjz5y9CkvHqnatcvf5drr7zNs+cf5aHVk+jZg4lBHvzOW+8e53nPvBBzp47y9ryKhsrKxjBMRzgeMteKLzzHB2O2T84YGf/gN/+V7/DO9feJc0y2tBSqIpPfuI5/oNf+ElEu2C+cxMajfGKleESi1mJrzxL6ZB5eUSrA1onDJZHIAQOgRQpRiWgE1wtmS0cb928T+0iuQpsbKwjpEKa7sp/Pl9ACB2M4RgKIYXgaDzjz155A6cKQLB7tMBHjYoapCFEC0GR54blpbwz9kVB4zrCXBQaqQyt88zKin6Ro1TEuwqjDZFIJGBtzXi2hzEJno4WJrRmsZiTDQZ8+8Z9ZhaKXoazgS9/5xrjwxJhMsywRx5LPvjwEqtFZDyZIIVBZZ2xUSKjny/zYGeH+aJC4zGxJCtSTJQ42wDQBodWikQZlNQ4JYkiIpToqF9JRm/tNEsrhqPpNvNyQrDdJL4oCrzXFMay3pMkwlHXXQa6XxQ4HPcOS3YPphRZxjAvaNuc7Z1D5ouGo6mlKFKctQQlaeuGEANNe9D19yY5Ra9HQBBlQkgSjpo9nI/0M9MhX0OkLBedh2krmsWEfDlDEHHCIEzSRWBiQCtBv5ehZJfNvH73AXvjGegeInYHn7r11Lam6BVo3fUXp0rxnscf5dTmOtY6lDYopUiSpDskOY/1jkxJ7u8e8idffZHad0EHZz2IljQv6BcdMS/N8u4g6ANlU5OlOUJqEIKA7JaklGJn5wG7hxNMnqNcoLItMjE4Z1HG0Fta4dr2De7uHhCE7jqKjyEWhQRfj/Eh4COEKGm85A+/+gYPjhqiL6htjZSOfpqgpCJIhfUBax0xQpplRCEpm0hrJYFuMTFGwfLSkCRRWGeJfM8AOpRSZLmhnxsmteXavR1uHXlstkwvk1zbLvm13/8azzx8nlPLA8xoQJr2aUQQTeuiELI/n8wvAm/xAwJQdJmGoXxwWPKt79xAhpTV1QEbK5L1wmF9Db6LhShlQCVdfIVu8t7t0nVY4UCXv0eCQ6IziVEGEcWf91vXdY33fgkYAvXJa/NEJ4b3RD+UsYYYo3hwcPB/rebT3fOby38zTfKHrK/Z93Mxn08oj7Q4uzya9vNi3dZNP+js42XrHzqYPGgev3D6pbqK/8yr9j/bOTo0OvHinQdvx+s791GxkqaZsppl2L0JT597jK31DereI9w7ui+qhRBieUDbOhbBU89K1sQKIkvp92c8lV3gvRvvQXrPJ5/+CW7v7zI52kGIgtwpaAOXTz/N+vkNVjaWOXP5LE899l6WHzrD3aN7/NErX+Cbr30LsZwgsjmxiKheQt009GOGFZLBaMiPfvzjjHoFvbzAxUDVNvi2m3ypNEHEyNV33uE7r7zCd998Hes9TV1xd2eHpEip25YzKz1+5pM/ygeeeQzjWyKQpX3Kaob3kXLSQOzyv+2ixrYVQkRELjFJihAKpAQszjtqC/28z96De1x/sA9pQaYcly9fIsszgpBEFHmhsHWNtRbnHFob8iLjxv09FlWDUAllWaFMhkDibSBKRcAyyJeZ+4osVV3bhFQE2xJdNxGyzpMXBXkvYbYoSTVolSO0pKoqEinoF4qymtO2NUnSw/mASCANGa2T3Nmp+NqLV3Gk2CZhEiMhF8S6ZbYbePQUfPCJTYaJp24hegGtpw4Q4oKBSjhz9hHu3XtAMztEiArfNhidoGVKiB3KFyGJsbu+RUoikaq11L6ltS03d8bkTz9O1UzwbXXckgFCKHyMJDKwNkjoFynz6hCVZaSpBpGwczhjUS2xqBZoo/CuRiiBlxCFYtFY9ufw8MZp8lE3zrO+MwppltI2lhAjg6V1YgjszW2Xl65rhOjIcSsrK1y6fBkloBcnPPvwaR47v9FdQyuN9Q4XutYNoY4XkkzK29dv0bhIYiBGi3cgVEJhcgiBpqoxEook4fGHHjpeOi27iry2wRiDlKI7qODRUnB/94AHh3PS3hAtwbqAaxtsUxKkIiI5c+oUK8tLpHlGVZdUAXr9IXl/CVS3eJYwYHvvCCcTnFYYA4PQMqnmPPXIBZaXhzRR8O72AXMbMVlBbBu890TbkmYanRh6/R5KG6Q0HE0XXL/boM0I50uECKhg2exnXQWcygnBIXWXP61rS5oLptOSphao1EAISAxaZ+wdHXY/DyEilSZTIKSntQt0MSJLC2bVA1ptkESaxQJfGG4dOu58/R2MiPT6b/H+H/lx+ltrOBc8QWhf22eBP/wezfL7m2j4HADjt9+ov/TN7/Kd124zrxK21vv89IfPspZaEmNofItS5pj8lyAVOKUxRhOCw7YtSIGSGp16muhoakdla1pbE6NESEmMUTRNg/d+bTabrQK7P9DJ9YlODO+JTvQDNL0ReBP4h2/fvLkSJf9TO2tiAqqQgfnuA9ygv55JFY/q+cdWNrY+5iLhaFGmr127+X8fFv1T48NxUlVVrG3FO6/cE5cfeQ/91DOW2wjrGCQF/aFjNPCowRqba5eZNxUmVsyaGYu2YSlZQzcF3imWs/NcXr1EP9+A6Hn0mTM8rCUIz061z7wcs3R+xM++/5coQoEuDDETzNuSL7/2Zb72yte4v7vDUTNhfWWZ1Txn4+wKZZgxtRXD/irj6YT98QQZYTy1OLtPlIJi2GNluSBTUJYL/tW/+RP+4PN/wmJ+xLxyIBXlfEaRJmQisD7K+Vu/8LM8eekMzWKOJFKXNdEJEqVZNAuquiY3hqRX4JREZb0ub0l31ai1RkoJpodGkjiLw3B9e4LXBSYILl88yyOPP0aWKcqyAQFCQJrnWOsglMTQ0lrN3tGYqrGIJCVJDDEGpFJYYTA6J7qWqi3JEsnm8gidJXgf0FqSpj28C5RNy2xRsbWxBCjacoZWCmkyhtkInMf7mn6/q5SKXlLVLbNqSk9FQraOTE6xvnbInd0xk1nLQkCiBWmWYoTifZdyVjJPuWhIkxzvIKKJUpHEwMH2A9KB5+ypLQ4UHE4O2dmds7aUMkgaNAahMrxoCTFilGDRBPZmDWkiUTISgqGsWvbHR/QHI6ppgwqaNJWU1T3mTaSWijTRXDq7xEvvTkFJGlsChjuHkUMvOGUiTVtR1hVtCz54EAHvA61LOJjWJKqbDpssx+mUB7OWPJXkaU5d1TRSEaNC49Ba4aKgsYFIxXh/h1/8qY/x0OkVlgpNsBVE0Zl6ZUjyYfcD6y1SpxzWgTt7Y5Ki1/Uo+y6LmyYJSgacdTgUPgTW1la5cPY0wXu01oAgHvcohxCJstvsjx6uXLzImVObvHL1Kkv9PokxyCTBtl1GOobAcNgnyTPyfh9hEqz1hBhpm27xK027ruTe2gZBSMaH28S8T5SwttTjL3z6RygKxWHlKJ3AhxQvNFkewTbUbbegeHk94/T6Kj52rQEm7dMvhtw6OCIxBkPFI+dWeOLhSyADPsyRwoDU3W2ESrm+1/D5b15l3lqkMmSqh04q0lTyYL9i0QI+0CsEIUiGqSVRmqZqkHmGSjRIi5IB6QO2trRaIaWmiZJ61nD95k3ef+Y9RN+BLJwt3gvwgwA1fK5r1wnfufbuo7d39rl31ITGBtn6hpsPllgyOasjQ5LkaCJN23a0PmcR0ZPnA+rWsqhb4nG3s5YRhQSTIgk0UXS/iRAQYxe98V7VdZ2fvDFPdGJ4T/TDnWuI0fwmBHH79q2qqeR0vnBKSBQBlCAzOs7mU7GYLqhcDC7NpEND1n8oSEVhoEh6onU9qnMPMdQ5WiiylVUWsxmUh9BERGKx4Q7S9QnlnKgzJpVHqoD3BVFo0pihypT80gYAoQ3UrkZYQZSSdbXKqdE6rWwJFhye2ETq2PLHr32JF199noWd06LZWD7NQKQkKDAWvOfW9jZ3FwvefP1NpqUjIJDyeJU6glKSK1dO8di5FX79n/8af/jVF4kmwcQaEQVCdTm/djHjEx99H3/1pz/DUi5omjlBBNpyQWwtbV0hQo0E0iTDyICrK7wqiEKiVBdj0Mp0EzshEUkfqRSDaHnpzZv88TdeoaxafFVx5eJ7UFrQWkeW5pRNSRQdaUwaTV/mlIspjXPc3TlgMl1QLPfJE0OeazzgRIKKDomh9g3GK7aWlmh9i7ctKtN4lUC0RJ0QEByO5xjVdZgKPLZtkYlEJynVtMQQ0cf5VWUE/ZjhF4fsVIZZrekZkNLhAGE1MaQ4HRn1Wp49v05uAotGILDddrkymDRF2ooiM0wXh7jqgMHyBncfZPzGF97l0x9M+MgVQWgt+ByfdNNU5RV7O447ex4tDLkWeCQJkbqZUbeO9dE6dr5ASEueaXpad1VUPnB61bCaKMbaIGKLcZLdynNt3HL5bE6oIpnpMZ8vaNsO2BGAIjNoEWnmM2z0JL0lbk+mvHRzn098+DI900MJwQES13pMjCRJgggSWweqyZTzT1zgyVM5Ju0mxIkyeNt0lCwDQklckBhpkRL2FjXb4zlCKExiiLE72DRNRXAtCIVMFILI+fNnWV3u0bZV9++lQiqD1gYpFE10RN+1VGRGsLU24OrNlKqxuLZBSNkZTqMRQVBVNf3hCJHkZIkgA1Tw2NZ2uWA8qpfTosl6BevLfcqFoyFjyygyLTHZkIHpDHQ1d8hhCqpBikgqc1pveezSaZZGI5p6ipAKYqBfSBSeVgxBWEZpJMlSvLQI6QhW0EaPThyEgt//xlXevG8RCSiRUk08Z08FXLDc3J4jRYrOCjQtMSx47sommxtrtNMJFS29QpCogI8BpQ0aCNYDHqEkXmgOj2YE10Bi1cHRIcNR/sk43z0l+hsPvt951zfeeCPGGMX/8//2f/47N27fwgcTskRIgufN6zvMZw1Xzo545Ow6q/2caTPunjG2wquEoFIa12LSnNQoZvMjbICeTrBak0kBsThGdh/DZZwjhKCklAnAb/7mb4qTt+aJvl+SJ38EJ/p3LP9ZCHmafqGpqneyNNWOGL1WqDTF+yggYrRmPp3I+XxGkRaU8zocHkwiUXWZ19By8ewZcmOQ1lEIQS4lRkA7U+y8ozm8N+Bgt6JqxyzKisVMUC6gnFui1ySqT10K3r2xjQ0emRqU0WitSBRIEQgyAhEpQUqBzCRv332Tl9/4OrWPNMGxcSZnuGxoGzBqiDFLSDPi5e9e5evffI3xHJAaow1ad+Qkow0hCF558z6f/+qr7M0atBbEpiTWjqFyPPvQFu9/9Cx/8ZMf4C//2I+w3je4uuqm5d4igyP6huhbynKBax1KSkSEar4gegfR4Z09rhIrQCVEnSGVAmC/DPzh11+mjZJcRT741BU+/N6nsOX/m73/DNI1vc87sd8dn/CGzn1ymnMmZ2AGOcwgkAATSJEAKVIStZJXpCRrrfVurdbrWgOwqqyy7Krdsrhrm5QlSktRJIYBIACSIEgEIg4wAZPTyfmcjm+/4Ql38oenB0SpJGsV7C2DfVX1l1Ndfd7u0+d9rvt/X//fNaaZTTtTYG33ZiFA7DZxva7NrS28D8wmO0x3tlmYG3RlDSbDecnOpMFHCVIRUkvZsxS9DKVll9eLUNWJqk4oa2h8Z1iDUEhrCCRa58jyHB8Tk1lF42qskWilMbZgVnteeOll1ra2CSEipSHPLVJ2C1YLuWB1eQljLDY3+OAhSWKSgMYMFsFmaBnw1Q431tZ59vQ1rk7gxYvb1CIn6kSIFbGNaJWTlUNu3pwwHiea1jKatEBi2MvoFzlaKSbjHXxbk5uE1pK2cRgNKnkOLQ5YHipG2yOaoEmmoHWKbz55jp1gyPoFC6vLzC3OozKNKS1RQu1bQmgo+z3E3D4uNCXfvjDi0toO0xqENVAO+c6LF7ixPaFFMKlmtK7CKM/qXM5bH7qHykVGkxqEQAqB0RZb9NBaMx2PkUp2WVmpuLm2yWh7xHQ6YTqd0lEGRVdDnOXYLIfg6VnJrSeOkFtNJCIzhcoMXkLQClFkHYIuy1FZztZkyrWba8zNzzEcDJCmm79IKbr4hzWsb2xw9dpNQogI2b1WoRRFf0C/HCBVxrTyfPqzn+PG2hbKFBT9AWWuOr6yEHjA5hm3HDtKv28gtcxmDb5NSAFKwoWr6+y0EmVyUuoOpasLPbRoITlCjDRNi6tmCJHIihJtDFIkhFDc2Jpy8coIa+cos3msEBRyxq1HDnJtu1vcXMw7QkUTHLfuM7zhzgNoG+n1LcsLBYeW56Bt8U3bLeYB2pjuQxtc07C1uUFdz3CuFZtbGzH4sLw2C2/8/8bz/LHHHgtl2U83b95443g0Is9ziVBULnJ9a8LzZ6/wx4+/xHdOr3FjIrm+7alaRe0VjepTJU0TAkhNFQ1bbcG277M+C1R1Q4qJEAVedJnsPe1pb8K7p++3WENMKckj+/c/W6X0g6+89vKTjWvntRBpWPSFVpoQI7PRFGsLptMpN7dG9MuBHGaWylUoEUi7CyBKa0QMKGtRdp4tN0GHGu8Srevh0hy6UMho0NLi/CaFzrqKXynRsuTypTWkk9x3xx1kVhDablqagBi66YrSGpEktWg4c+M1UuEoiz4rw0XKfmK2DVLOYUWJthHhcpoISVoQCkQEoRCI7z7MlBIUyqS63eHue+7m1LEV0TeKXFgWh4pbbjlC9AGrEjI0uJ11BLLD/MTu4ZuCB5HI+wu0SXZGJNaYInx3mUoqQ28wR5SGhEbaDKsVxmY8e/40F29OUVnJjz/6Vt79xnvJtUD4Bm1yqumscwQp4EOkdZ7QVhgpaFpHVbcM5xdIUiLrBoLviALSYso5MgttbGnCFGMNWa5pW0cCpJJElxiNKzZHDbdliygbsarjeyYp0FIjku8OHyEQY8A3M0bVFsEljIQbWzsI20NIjZaOaVVjdaTX7+ObisNzmjKT3aEGkEpjMkNMmnrW0sZEVhaUse4WlpLl2k7kZi159WrDxjTR6yuMUSQs01mF6EtsmXdX9Eoik6AsNHecOoE1VRfxDQ3JNWRWIKNHJEVZaIyEuUzx1geOcHZ8jrE31NEjTc61rR0ubkw5tU9R1xWNa4kklOnYx9oarNUkW/LUaxt84/QGk1QgksFFQ5KSa1s7PPfaNWxv0Jl+akiBpcGA97z5Hu665QC9zBKFARGIrkLZjMZrfuePv853XjnLLbfcwgff+UYO7u+ztraGkIJer0cIgclkQlmWFEVBSqIr7fAtqwtLnDxxjBA8vd4AW/a6GE3abcfzsYvHKI2xlmgmjKuauqrJjMVa2037Qvd5jWs5f/Eyl65d5+CxE8TYobcCEoJAKUXZ6/HMiy/wtcefpPVdLMNai6innDp+nIWFJdrkUTFw+8kTHFp9lnObHiEzUvDUTU0iceH6Fq9eWuctt+8jhgmZVTx851GuX1/j4lZLb7HHW+87Qk6NrxVJBaTMsDqCUVzcGLFdB5zypCZiqbj7jlWOHpjjqdM3CMng6yki0xR54t33HeDAEISIaCvQ2nNwsWBYWMYxp5qOUUpRFMXrN2MYrakmE9auX8fYIdtb27FuGj2bVO8BPvPYY4/9R3uf/sQnPqE+8pGPxAuvfONd//AffmyfVDoKIWRMCZ8kG5MWkRLDQY/vnF3j+lbDeLTJwaUe9912iLnM4nwkCENDzteePs1mI5kvM1ZsxbGDC/SioXKKNoJR3QFKSrn77SYP8OEPf3gvv7unPcO7p/+/Nr0ppSSBC9KHm0tzCwsXLl/20RRaZznVeIwUAiW6TfGb03VSJVkY9vG+pXUN0ntaUrc5TyRJ6A+HNPUCzfZVsrwiK8ZM2hlCzFDNCklleBcwGqQMgMdoQ7+/yM4scubCDY7u30e/6AORGDykSEqRtvXozHB1+xob9TZlf4AQlkGvRLhEEQpEm8NMk0SLRiFTIuAQu2ZXqg7ppbWOWuuktZZWaYEY0LMzjt99JA5EK1UEoTwxtPQGOZvrN3FtTWY1JIVvW/BdXed4WuGF5oXT5zl96Tr333U7dx5bxeaaKLocbEdmUChjkWhChCQNIivZqVoaH7jjlkM8+paHKGJXn6u12L1qjPi2xvuKlCRBCLQUJAHOB1ofaVpPUWQM+xmZgptrN0FohkWGlRlRaVIbsLaHayOjyYyyV2CtBRKuhahy8mIZFyJJJKQKxBR2X8MM71t8MijbQybwbgQRXAi89OoFrq7lDIZz7NQ1WZET65qqqciT49b9C8z1JW2daNqGTCsQCUTE5pomeLa3ZxTCo5VlOoPRDMrFVeqwwfqm49hcjlQCbXtoIt7XlD1J3ku44DFS4VyN1YL5+SVOnz+PxlEgKAvJIBekbUFMjhgiyQVOHhlycMFyek3hwwyiYRwSN7Zn3H1kGUJCG90tATlH6yp6vTnKfp8LGy3feOU6V2cWlQk0kvFOjZGR0XTG1tjjhcQKSZblEFtEaLn1+GGGhcIYS1KWEGpckESd8Ud/8g1+8wtPIXqLvPKN5/Btzc//zE9x9cb1jierNdba16+dcc6RpEKkRGEUd952iqWlFaLK2J56qs11VpeXKYsS77p4RCCRgCYmXjpzDmkzSBWj0Ra2yOgVBVFFlOoOh7PZhNYnbFZQTyuQkqI36PrxvCdJwebOGJckeX/YkStmU47tW+JHf+D9DAZzNNU2MXhWF+c4cmiZ166fIct7XRFCbPGuZSdJ/vTplzm5b0BfeCKK1b7mR999L6MG+nnGviKQpQltSAQh8T6Aa4hSc23UIK1FiZbYOpT23HbHQepqRut8lz9uA2424s4Tfe4+sUyhEzMvOtSab1geZAzKgvG0O1wgBLOq+m4euiwLgous3bzGysFj+IC8fv0mg/7gvddS6h0QYvofK9bwwgsvCCD9wec/+59eunwmQyqPENLsTpxd29I0DaMqcHl9ypUb23jfsDGpiAjeee8tBK24MBrx3NkzPP3qTVo1ZNHOODLvoTcgz5bYnomuuEJEukcC3+U272lPe4Z3T98PSh/72MfExz/+8Xju3Ll/prLsRLPs/pP1tXU2t7fRSmCkxFpNkIJIJGq4OdpmqT/AyETbNGhjiMFjBaiUED7Rzwu87iGLiok4SzSKfj7X3fX5QK4HCCRSgEQjosEYS68ckKTl4tV1tEosLA4Y9kusNkjRQfWb2HL+6kWclBR2gbwIhCYSJ/OkUZ+ssbgNj04atCS1Ab17y6ikoChyhsNh2r9/n9y3b39npqOPUWqn4izrVeelra4RqGldQMRIVc3IMsu4muGqCpkkvqlQInVT1aLP+fOX+eQXn2CjEjxz+go/8q4Hec9b7qdX5Ni8JCXwIZKE6eIGQiCMxaMYbW+jkue2W45RZpJUBZI0+ORQKLQyELspYxQJsfv9dNe+AqRiWs2oZhOOntzHgf0r3e2kUjQ+EQW0CGTU9HtL9MtFZkODEIHoYrecZjPaGFG2Iw00voWYOuatSOAMs1lFXTtEaMhlJDMZybU4H6maljPnb7I6v4S1BmlKhI3sNI7B0HLqYA8RZ9g8RylJcDVNM0Oo7sreSoUSmrqqkUkwGlVsbVXE2NXoZmZAlhXMZttkmcDIEiMl+1Z69IurXL4+wiqLNnBz/Sb1kSMs7TvExvWL1CGSkifXEqssUba4KHA+0SsSR5YsZ6835BlEn1A6w6duEUwIQXAekRJaSpQAKwUkxfWtmlEoELpAuBlYgYoCqxxZrpGywDdjUuNIXmEzSQwJ37bMxmPaahPbH2ByjdKaK2vbfPXJ5zHa0LgWEszayPXtCZdujkFoYuh4vkoplNYE7+j26SK20Nx+x+0M5hd57rkX+K1Pf5bt8ZRjhw7woR/5Ie696w6UAkLE+8TvfPL3+LVPfhJnLL2yZNArGE3HbG5vU+RdJMSHyKmjR7nl1jvwLiClIMsLhDIgBJkSOCXZmVX4BGiBRGON5W0PPcgDd95GvbPekSGCx+iM/fvmEcmzM5oihUCbhBJQJc2ZK+tcuX6T2w4sUDWetqoZ5pK5HEScEVvPNAmQAWn1d7O+MQa2K09KibmeReQDrPJM2pqrF0foEPDGQH+Botrk1EpJL9MoY8htQT0edf9uKpJSoK4CZaa6yIgx2F6PGBN1XeEDbG9t4n0DJLm2vs6RI4fvyre3bwee4j8C1eDP2tvS6v/uv/z5H9wZbSSSViHUaNntIRSZIQaHdw1b2x3D2CeBly366haFuYwq+zx3/ianL27QBANtC8USl0drrL14CSMXaUVBir6LySiFlBIhRMzzvNl7TO5pz/Du6ftCH//4x+PuG+s/SCkN6qq+O7buraPpONbVTNWNZ1ZVVCEwnxlm9YxJO2K5yBj0+syCYzyZUpqcerJN9DXRRdx0SmY1URqEX2C+v4+eHRBiTa4NrSshRFTMMSbv8rSZZTCYo7CWtpmxvn6D05eu4V1DL7MYJVmZX2a4MmCrqrqJntboYIkTidvqIdsBxISbwMwnjFWoaFEmI5GwmWV+fi7dfvttYn5+/qVeb/DLeW6eEyKNvcwqo9Rg/aXtX7py9fSDMUzi6tyCjO2MtprQKzKctVQukETCx0jrWvKy5OCBQ7zw2iWqIDD9OWZuyue/9iS3nzrJG+87gpOaWVUDAaU0PsLlS5cRxYAbWzs88eSTzPU099x2DC0lUVt0FIQQaJ2D3XidkhBCRAmJpMs1W60p8pxBf8Ccjbz94QeYHwwRse1MkZKQLMJ7Gq+QNmdQFtzYnGJygUueNgp0akBKAhGhJFrnpJiQUuLbGilLyqGhPxhQ7WxQjdZwbUN0jsmkxal5hguSqp6hFLh6hkie5cVF7jgk2L/SLVmFELsprS6I3ncc1eDBOSIaRUJnfa5sjanqgIszVBlZGPTwUaJsRlKKKDPaaNhpalISZFlGhkLJRFVN2bhxlWx+hcXVfexcvYAVLYNS4QEtZDe905JMBJaGA4x0aJuRZEIBg15BjAEXBD54YgwYZVhcmGd5ZQkfBC9d2aLBkpuEFQatI/PzA4TUDAtDZgUiWJTMaZodTIq87wPv5a7bT9LPErGMjMZjXGwYLCzyyrmLbE5mlJlBC0/bOPK84Pr6iLXxDJ3npOjQqmPihthVXkttIDhuO3WSe+66i7X1Lf7Jr/0GF9bW6Q3nuPbMc1zfXOO//Xv/FQeXF7FlyTPffppP/eEf4YSlceCbiiyzlIM55vpACsxmE2Lb8P5HH+WO2+7ENTUyL1BSExFEH6h8C7ni+vVrtG1XU02SiCRYXFoizwtU6DOdBdrgIXhal5CqOwC0TdOVQCRJJmDaKk5f2eTW1QGurpEmQ8kEriYzGTFZqlmFbKdIrbDa0itzNoPg6saYpg3IWehiJEbwxLMXmO1EEBKXIiF4VjPBW+65i35fMh6tM7c0h88LgvfMmpamaYlBMR5XoFRX9CEEVimMzQlNy41rF2mbGpnnTKezIEBXVXUP8NSXvvQlSQe//ffWxz72MQX4X/rvP/ZfX7348nKZlV7oTHfIuAZ8hNRgjUHngrZuusOvkGyOZ8TYUjWRpC2b05qNnZpMdAfLrfEOWkMzqfjm6TWWThxHf89EV0qJlDI2TeP3npJ72jO8e/q+ijZ84hOfUEKI8cXz57+0f2Xpbb6tRTVyTKeTjh8KSJORK0uMgRvnXuOmEGijGQzmUNYgTM5sNkFWE5SQGOMJSTLQBzAxY5DNY/IeoUr4xlHXLdBdG6rdrveyyMmyDKkVfZ9SG3VaW18XazfHwlc1z/nr5PMWvRy7aVOSNOMBcauHdSUJgcMhkaQqIzpNXhRkmSV2hQ3xwIGDcnFx5dVbbz31g0KIS//qz+MTv/Y/PPbp3/6DBzZunAl/6Ud+SD5w+y0EN6aOnuQjhc1xoaXs9wltjVIG39Q8cOetfOuF8zx77gZSZ4w8/ItP/TEhJu5/4P4us2oURAhBsNMq1jfWWNva5MDhg9xzx0n2L5TUsxkiRqIUiAQxOprQElzTLaxJSUoBIVIX9xASoSQyBX743W/hvW97I23TcTXxLSFKktZkRiPtPK2XWBGo24akI8LkxJBhqx2E6YEq8N5hbNkZm+DxTuJjg4oJ0XbtalJZEJ7xZMTN9YYz1xuWlpcYrV3G1R4lIk4Iijjlrbcd4tCBnNQIRuMp3s/I8x7G5oiY0DFRhYbo6SZxLnJmwxFtTpYMRw/0mO9DFQNWZSQUF0cV33n1Gk+d3WZr7LF5n1IL6mrGbDqlFH021q+hcoXShkUbWZorqNwEFQyuaWmtpoxdw66rKyqhUCSyGAnO0+svMWsDsxtrnZlIHpvlZIM+41HF5UmgDYmerPFoDs6V7D+4AlLStw3D0rMlBighWR4M+dB73sQjb7oHlSqaYMjLPgvWEmIgypLnXjtHFRxGlySd0Mlx6PBRvIet0RpJajKlkbqLGoQQSLEznprID77nPRxYXeErjz/JhRtr1CFh2oaiKKhmNdEnpNBsjnZ47LOfZavxmLyPioHoGqpmSl+VWF2Q0CgbWFk9wN133YNCErRFCNE1EQpASFRWcvHqNb795BNAQgvbFT6QaDCQDaCdUQ4WEEpw+eI5nnn+Ao3T5GXEWknwlhQDGY5pm3P6yg7NHRWFFlSuxSWQWKQpybQgxgB1jXOJKswQmeGrT5/nws0JpihwvoFQ4aOkDYoQEspatDS0ow2OHB2yf7lPVigm421m4w0GwwGTcc71rR18hEG/R2i7W6KQIiEEKu92lzENvtpia/0qy0eXcG2T6tmEWTV/L8Da2tp/4HT3E0qIj/izrzz+rn/033/sPz/z6nNxaf6w7s0pbFkSTEaKHu8cdV0RtCTLCozubt3aEFkbV+xMW3Jj8T4iEXgSPgWUnyGaBqUs58eSQvZRu7dFUnasaK11U5bldNd87z0o97RnePf0/aGPfOQjIaUkt7e3/y/T6bSaH879/elkEuqqFgIhU4ykGChLDUkzmUzY2dkhz3NWlpbRWhFzS/IW75ou/xVzpLfI1KB1TpYWyE2PVje01RYxJowx5HlnrFICKXXS2jqtjciy3MzNzYnh3BzXrl2NO5ubom2DqJopcRYo9DyqyfBjhYwWKQ0hBSQCpEQKSVmWaXl5ORVFIeq6TimluLS0JLLMflIIcekTn/iEBcKHP/zh9Mu//MtqYWEh3nXrvj/5/c8O/09X18f6U3/yp1xa20Ykx/EDKxxdnSNrxiTfoJQh6w1pA1RVxeJcyQfe9QYuX/8sldSIbI4b1ZR//juf5ad9y5vecB+ZzQhJkDLL3fffT1s31LMReZFjtUCEbuLZhq64QknZtWxJQRMD3jW0dY3OCpBdG5VLkrZtsMJx/MhBBKnDSslu5S+GQOM8yUgWFxZwDaA12miUhMaDFIJoC26MHOT7ELLZzXkGSC3WKqTM8ZUjhQ5VltoZmZbMzc+zvrnOzvYm4zTBioTUGpkp9Kzm9oOSkwcSflYjlWYwyHCuW5qbVR17VmvdRUuEQOiMSeW5cGWDrXHC5IHD+w/Q72UEIjF6fAtffPo8X3j6CkKVeHJmlWMmBMEnvNSgNKqdEesakRQthoV+Sc4WrTc0QaClwfkZZU9Q9gy1lh06bNLQNoKQoHUepTQ2z6krh7EGUw7ZvN7QROgPevhmQlVX3HbrHSwsDpFpxtEjh3jTvXdy9ctPQXS85Z0P8663PIgVnrJXdsQQIRF5Cabgdz/3RZ5/7QJJZvgYwAXm+n0efvhNPP7tJwkhYbVBm4xp1VFCrNKYLMM1M37gfe/l7nvu5dyFK3z2c39MMZhDBs90ukNvfo6/8KEPceTgQQqteOH0eV4+c4m2bUlhi9xajFWURY9JVdM2gClIOu/a9yZjvOiy5K71XZ2Y1iQhubK2xm996pOcu3QJHyFXGikkS3M9Tpw4BdkcfjbGpDGDsuSbT73Ea+cuYMplXFt1v+PakLQhOBCuJhMldduZamsMKXT+MeyyrJsEyQ6QscWYgj959gq/+/UztHIOrRMm74gmf1a4oUFCO604Oiz5gXecoJqeZivux2QLzCY3Uckhk2B7NKFyCYfDagCPSAGQRGkJJIJ35NZy6eyr7D90C7GNYrS9zdzS8ttTSloI4f99Yw3fE2WQL37pf/wnh8sm3ThwjJ1mRt0kUkgE391uxRAwxtDEyGw0QUuFlGCtJVMJX7fsjCcotcv9pms11FoznY5JRA7dvtoxu9tuCi6ESP1+XxhjLhVFcX3X8KaPf/zjew/KPe0Z3j193ygtLCxsp5T+z3Vdf/DWU7e+7erVa2yPtlM1mwlI5FZHIWUiZsI3WtSzibh+9TJZXhJ8CylhjEJJiVa7aKFWoVqdVDIJL+R0UjEeT4kRrM3RyiStjWhbn4wxQgixaW32GtAri17KsuLU0tLy3NXLF1m7sRZMrXEoLJpYWSGjkGr37+roCBElDL1eLx46dFCeOHGLUEoxHo/FZDKRRVGQ5/mfpJQE4IUQEeCjH/0ov/ALvxBTSufmlw+NVD4/d3Fjmk5/7isipMjRlXk+8oG3c9fheaywtD6hlaXIM6JriO2UB+84wrseups/evI1ouyD7bHtJvz6pz/PE8+9zA+85xHuvP02hllnfJ1URDskRk9T1WijaFNCm67Ot57OUEpglCKRECJ15rdpqWKgKEpCjEy2t7j31FGWhgXNbAqyw7ppBK3rmr+E7BboxnXNtPXkeQYklFKgNK2TkC1i548i2pqmGuHbMYIOXdRd7RqC6HBRUiqQUPYGZMWUPM8ZV6HDjWFwPjCv4S13LnF4Hvw0ooqEMgJrMwSK2awixcR0MkOEhNDZ7mv0TJpIGzU2BeZLhRKRKBRF0WdzNOaVi5uM5TylVKgYkSn8WSWv1viYsFKQRMAFi4+wb1gwpyLjaQ06o8gLWhfwbooSGmsUpMRwdY75xV6Ha2s9VeuQRlNqy/ziPLoYcnbzMqNJRX9+gMgLSpk4tDqHUWB1hjWG97z9Ia7dWCO4Ke9/+wPoUKNsV9KAssQIPii+8LXHeewzX6RVOUW/xAdHqFtuP3GKxZVlbmxuUBY98qxH0zQgFNYaYgjs7Ozw1jc+wF/66Q+zsrjIJz/1e7z40quUK/uQyZOrxA++/3382Ad/qCsPEQGjNHmWk1lD1TZUs4pBf4igM5neB5KYIUOgqWb42SYoQXJgjCGEQASuXL/OP/ylX+LshQsU/T4+RGKEFDxve+gNPPjGN1GnBHaISDW+qlnbiehyQFAK4XQXQUoNQQiUkvSS48i+eYS2+LYmkx3DOMtzoqBbqlOS0WgbG2cE53jl6pSpXiCLidhWOK2xtmsZU7Jb/HRNYqArfur9D3DfiSHjzWtMZyMWlvbhGs+k3mGwdJA6GmZtIhjRVfAmhwDyvKB2kYTAK9OVv2xsMBnvIBYG8trWDvvd7L7xeHwb8OK/z+Ja+uhH5QsvPKZTSnHtO7/7673plZMPn1wJo52xevWmoK48rXd452l9pFf2UVqRmgpVSoILkLrJr07doqQx2a75D7uGGkIIKGOZNQmbD4lJ7S71glIq9Xo9jDHXhRBtdwko9igNe9ozvHv6/oo2pJSkEMJtXL/+X86c+zsHD+y/Z244vHdzczO2rhXz83PSGMPW1la3nZ1SGG1toswORhtRloVUymKMIbMZUkoKrxkMemJ+bk6Mp5PUtDUxdNdmZdFPg/5QKq1TSklobcbW5l+xVv+JlPLFPM/Xev3ewnRafSTPzF89dvTY/GzWMG43GE03YFiwM5qkpm2F9x7nW5IwFFkRT5w4IQ8dOjRZWFj4r7MsO59l2d9bWVl5gxDiD1ZXV7+8yzD9bs7u4x//eASUEHLtv/jf/rXHjS1+oG2r6ESmooBz17f4w688SXjr/Zw6dICsyBlXLZkP9PMMVIlWih/7wKPcnLZ8+6VLyHJAkzQuWL764mUubv4Bj7z5Bm99wz0cO7BK42uEsmTaMhtPELFrsJJSorUkGIPWEtfU3aISAqM1QnTVwFrBdFLzpvvu4NaTJ5grNNE3+BQQmUWKiNSKwuYgYFI7Lt/YYHNn2mV1k6LIC6KSIPrcdscDCDMgeIEpBUJAiA5J6hrlmIIyZOUAnXJGo82ORSxVZwqsRpLROkFwjn0LintOrjDIG5pk8TIQo6OuKgQCrQ3eB2JMWK1oUoIkkCbHWIM1hkxVWAlNXVOnrho1z3Nyk+22vzkkgkGmEEogg2Oh2G0VEwKZdit6jWX/kma1r7g6cVQukggoU1DNBFUVmdRjeqVGFYnBnKUcDLm2ucO0bropJILB3IAkNJe3O5i/jC1RauaHJccPLrFvdZHYtviYmCstP//hHyZGx8JcnxhCN00LCSkEvV6fly9c45Of/zIzMhAa0TYIq8m05Z1veTut95y5eAmtLDJJpFCUhUGbrmb6nnvv4z/9qz/PysICIgkeede7eer5F3nhzAWGcz0WeiXvfuvbKIwhCoGPnhOHD3D/bSf40ye2KOfmid6RgueBgwVvPLxCTcnTZ6/x9OkLZCuHKef2EV37Xb50UoYg4VN/+Ic89+JLFP0eru2MoRCS3Bre+eY30c8L6rrGFkO09ly+vs5LF9eoUyLXAi0KYnI0sUXERBKKO48s84Y7j9Of61OPt2nrBh8iKjMoY6jblsH8IlYJZjfH7NSR6+s7GJvTpyUkQ0B0sRspd5sHBfNK8SPvvJUHT1ra0YhCLzNtt2nqEYsLi8x2IiNnuLzdok2OMBltG5FSo5InuSkH+obKB3baRONaVLAot00S+8XOZBJj9L3pdOtNKX305d0J77/TZJePCe65h3b7zB/+auHPfDj5mT+yNNRHluHyjQakIM8VopeRIjjf4ptAJhJkCnJDU7e4tiH4QPARKSUpdUg1gaJtHElEjDYM5xcoBouEJJGyw80ppcjzHK31y98zcd4zvHvaM7x7+r4zva8vsX0D+MbO5uY7JfJXBr3+7XXboLR6Tmt9Ic+LuxYXl24JISrvHU1TU9U1betSSEEACC0ZDHppUPaFUeaGzfObKHNvVXsy2zAcDlhaWhJKqfWiyD+Tkpgopa5aq7+slHp5fn5+83te2jc2N2/8ajNp3lWWHFxk7mTtDyzFVt0SvD9+7cZVNjY2aWqH1iYcO3ZY7du37/ri4uJHVldXvwKwtrb2p8DtSqnXhBDN7vf5r3v00M8zEV0LIWGl7OgKUvP8matcubnDodVl7j11lPe/7QEMNVUzQ2UlMSl6meIv/sj7aarP8PSrl5kli9SKXpFx7upN1n7/T3jq2Rd5z7vfzslbjqFFzUJZYoxFSYELnta3WKE7moOWCDJi9ATnuwmq0RS5RcaWUkUevOsUvdwiQ4vQuqtaDZEYWkIKCN3B89GCJ556lp1ZhcxyUiOZ7cwQNnDnrbdwz1330rQtCEGMAmUKROjTzgIhzLqWN2UQ5QBCS09mRDfB6mmXKU4RJUFnGTpF3vvOYywvSFpnUD1NcpEUNdYInPOE4CAJBoMhbVMz2amwUhJ9BiHRywy58RRlD60tPZMToyPPMm45vMLLVy4QYtdIBhGtBPv6itsPzpEXBU2t8LMdRGyYVA25MNx+fJFLz99kc2eEPGQQxpJlEptpDizvZ7KzxWzaEFxiWtW0PmDzjCgkIimGgx7jyYSr2xVFkVPqxHbTsriwyEq/xChNKixVXeFdRb/IMVmONRlSGVAGn3S3SKkNr128wqhNmME83tWEekyImruOneBNb3gDX37icda3t7EmIziPCy1KGXSClbkhf/1nf4ZTx47RNDVaKe6643Z+4a//NX7pV36ZzY1NHrrvPk4eOUpoPUImopIUheWnf+LHeeq1c6xtbzGXxnzoLXfzztv3Y6sNlLLcd+gEJ1czhvvu4tZjR2lb30UwEojM8Luf+Qyf+eM/Ji/7xJhwTYtSEhFh9chhDu4/QDMd7UaMoBUln/rCtzh7fRNd5jT1jOglIXl0ljBSkZU93vuW+zi0VCKLHrmNuMrjUndwSyki0FSTmkzn2PkjvPb8eW5u7hBUpJIBYzVlnjObVbStZzJuSUjuv3uRt951kKxax2OpXAshMhmNKBeXMOU8X37uHM+cvU7rSmya0TemW7x1U47OK37mfXcznU14+coWVeN54wP3s7S/4KW1S6RcRR+RLqYPCPHxX/3EJ7Cpg32nf5thTF/8okaIQEpp82c//99MXv3KX1H+qs+M0qUsePju+yiyC1xbnwACqTTOR0Y7Y6q6JQnFaDJj6hxZnnU11m1LiB3OsXsVr6+5JnzwtG3g6P4V8mKAix33RQjIslz0ej2yLPvK64+FvSfjnvYM756+3ye9aXD27DfrQ4f+29b7d81l+dP7D+3/XWBnMmGpclsPV7P6AaI/Gnxzyrl4m/f+8PrGRtoZ78ToQ5obzut+2f90z/T+97Zv17a2dv4bfSD7uaau+1mWb2eZ/WyWmc+XZfm0937mnGsXFxdv7L4G8T1vtkkI8QzwzPe8TmKMC9fXrv5lbeX/VQghJ5MqHT5wRC8uz12Yn5//yZWVlSe/+MUv6rW1tbSysjIGnvje7/Pf+AAKEbHLvxUxYZAkbUHkbEw97dqEy9ceZ3FY8P53vIHxeBublwgh8K3nwPI8f+lD76f5jd/jOxe3UFIR2xqhNFMveObMZc5c+zRHDi6zPCg5eewYxw8fYGE4oN+zaLqcXmgdMQis0RidUbdtZyCI1NUMIxP9wlIIhRCSdjbB1Q3JBDJjyTJL1Ta4tkErzZmzF3jimecR2pJi9/BDBAiO977rXSwtzDOtq864JN2Z03yIVobQbiCiI9URFxwhBVRhKHPFTG+CVMjkiSLhg+Pkas6bHjyO0iMUliQ9hESKYveqWdE2Ld4FQkgEnxgUOTFGNjdamjagCPgQEFLSG/SZxYBMBikE+5YXseYKXmY4IQneUaaW9zx8B4t9hQtNx6t1OdGBjBJF4uThIS9c22Y8c0RdYHVkdbVEiAmCHseOnmLjynmuro85vtpjWtWAIHnH3NwcZW/I2QsbjCczpBTEBDEJju5fYmlhHuciQktMXqBjQMmusjUkUNoglCXXGQmJj3D+6jW2JhNMoSmtIu+VTNuWt731zSwvr/LqK6cBiRASZLco6pqKgSn5hb/2V3nrQ2/sWMd5jgiRtml44J67+D/8vf+K9bV1bjl6nFzrrko4RqJI1DFx6rY7+LH3vZNP/E+/wgfffBvvvqWHqrdpkkXNxpTJ855T86DHhDNfo7j1DahigbFX/PZvf5p/+uu/hpARLRUeSZYXtE1LL8947yOPsLq6ikgRYiAKyY3NMV978nmkLTAGotCk2hNCApHQQmGUwuY5/V5OFVqEMagouqiUVuR5QVW1uMbTOMdWK/nac1dwQqJlog0Jmooi76GNRSmJaxLOeU4cKMhjjYgGrQL4GSGAn0y4OJmwHTXPnL1B5RRWJUxsuwMmgSw2vO2+k9x1MCe4yAO37kOqvFsGZMbXvvECp7eekLPtq+n97/vAm1JKDwohnoaP70YVkF965KPykUceAR6JvJ7t/dKX1GNr/2MSjz7qU0qiOv/5x+zOCz852zkds15fh1QjZM6BuVWW35AznjmcC4QkukNGiDSNZ9Q6rt3Y4OzlG1y6uUPlAkrn2NT9/4kxdP8WCLTJkcJQOcH88n6E0AgSiYRWOg2HA6mUmi0uLj7+3QnAnva0Z3j39P086QUQDz3kgMd2P75XN4HP7n6QUtKj0ej4eDz+u1rrv93v9VRRFGip14wx/2Bx/+Jzu5/3dzc3N/+fbduuGGNuLC0tnRZCuH/d9d6uIU3f82fy9U73F154IX384x9PQogt4P927tz5t5+85dRHZrMZRVGcHwwGf3FlZeXJlJLaXSDhewz0v33iEklBasLu7kkiIWNCSSgzQ69fUk8cj/3+lxBS8dY33EXyHaJMaIsPnsPLfX7hL/4w//TTX+GZM1e64omYukasJJnVLa+dv8qLruUbz77G/LDP0qDk5NEDnDh0gMW5Ab1eQWYMNC0xJfJiiMbhXQ0h0vhE0zqE7La0+3MLTCYTQvAQYDzxIEELQ1W1fO2J5xl7iJlFxwi287vHDh7lkbe+jRgcRlt86K6Dpc4IQeJFBFOAbZHOo1WLIJJSi9AZ3766w9ZsSqELKgnStzzyhuOszi3i64QQE2KbCFERaQnOIaOgzAvq5KmcQ6DJRE1rLFd3HLMgSEqSUqKpp+yMDLKvEaLHxqTlmZfO4rwEI0miwaDYV1ruPNIjhJYIiNiShCVmioLua+1bCOzPatqqxZFT0HB8dZHlIZy/sYZNhuXlITcmNT6ANDlhOkXFwLDskXTJ+fUOSWWVoUKhROLWQ6ssrOxjezT6Hk6uRQjQxiKUxsdIih6NQmtD2wSub2wSlUDGgAyaKkQOri7zyLvewbSqmIwr2sZBrohKYrUlF5G//FM/xbve+hbGkzFZnnXZWSVQKGKMHD94mJOHj9I27W7Vs0AgkAmiUIjU8oH7jrL6wQe5ZXWIm46pXVd/jZQgNLQNuIbLz3ye66ef5eC9b+GFmzW/9mu/ShMEZb/A+RqtJZnW3HrkMO9+57v4gfc8ikR28RytGU0m/Ppv/RY3t7bRJif6SEgaXVpKJQmtYzKdMGu3OHdzxN3HF8hEC/mAGMe0VdVFKUzEGAkxoJCcefU856+N0NZ2fGXlOLyY42LOlfWbDPuGMptDFYGVwYAUW8btNtQBhKYoeygtaYXg5ZszLm02QIHR3R5C7Woa11IAiwPb5ZiDhFAT28gseeRCiVWBrUsvyW9unk6nn/jyiXse/oOvfvH3/6e//8h73/dp7P51IcQNPv7x+LoB/h7tvjdtvnvtyX/+39i1Z3/Ab55xZW9ovHOkpEDMEKkiVwo7MJAMEYgRYkgd31glmiNDNm47wDOvXeGLT77GxrQiU91NQnAN0juk6so6RPD0B/sYrh4mxIgikYRGaZuWl5dElmVP5Xl+qXsUiLj3RNzTnuHd058L7RrF16+2vmsUH3vsMfm6+dw1ladTSv/ZtWvXnjfG/JRSapxl2f+wf//+b+w2ur1upF/413397zWh/zpD+q97400pKSBdv37979d1OjU3N7eZZdl/sX///mc/+tGPvr4t/b1f83/WtGJ+eUVrZdFKEL2HlJjNZl3FsZAI0WVOxy18/qtPcM9dt7NYJlIzwzkwZQ+hc1aWNX/9Z36MZ09f4ltPPcula+tsjWsmVU09i9jMUOQFSUi2dmq2d6acvXgNpSRlv6AsMvpFQZlblBAUVvLGu2/n1OFVSBNkDIQkCSESZhXee0LwxN3CiLquyKwhSsnpq9d57vRZbNZj3PgOTwREV/HoO9/O6vIiXYNBtxSXW4OUEiUtSkp8C1F7sDOM0AhnIAo2Rpu88NJFEokoPcFZ9s8pHnrgFpRKeF3QuECZWYxrmLYNQilCDBAD0ghUkgQXGU9mtEZydW2E8wlhAloIlJAk52gnNYO5OS7c2OCVixtItUjwgcZXJNnjyo7nwvUJJ+5ZYTqdEkJDiJ42eJRokVKzMH+IB+8JGOsoGKOCZd/CkA/94Nv4jT96kq3tNUYbDXcfPgUIMmvplz2USAzmF5g6OH9ti4jspojRs1gabj95lDZ4TG7RyeC9737ZhCACRmqkyRDKEOna9zY3JmxsjymKHlpmxNS1ud19+x3sX15he3OHza1NhBR473GtA+/4iR/5AB/60I+RYiSRmE6nWKvR2uyO5BIpJVrn8MSO+JFUh1YD+iYyvnqa62df5OiBZWI9Qu4Wlexm2wFQWpNSIiKopje59O1PoaPgxx5c5GsXplxvLY4SP9virtsO8zf+2l/i+PFTCKFofSB4R1bm/NYnP8WnPvP7zC2tElKXxwa631MFQklsWRKbEdPJNj7sLlOmiM1ytOyyp5PpFK01xhpImrWtEUiJMZLkAkokjh5dZDLNuHBDULeBlGbMDzwLA4UkIVROnaYkNyUmQWEyTDnPzfVtppXEqx5VCuR1hbUSlMXNGqbVFCVKIpEgNEIltFGk4LnzlkN859XztCYX62tX01f+6BPluee/8A/aC9/4BydPnNi4+vVffanol58c3H7ftrLlc3DkNUC1Nx5/f715+ae3vv7/+pC/9hzjnZvBamv0uCUvO3Z4xBNFxEeBCxajDJCQIiFVhJRQIaFlIp8zzN9/kqV+zh/96be4vDUF26M0kiK3uBCZNJ7N0ZRTR/eTZyXedzEkKSTWmri4uCTKsvyGEMLtDgzC3lNwT3uGd09/biIO/4arrfCvmNbXpwH/j92P753Wxu/9vMcee0zs9rOn/5CFiO95M35+NBr9wHA4nAkhqt1Ixr8zNP3DH/4wjz32GCv7951d6BXvubm2ndrg6fUH5GUP57s8nFaKpg0EVXDh5pgvf+s7fPgDb4dQI6XvNsOFJrqWxSzx6P0nefDkYa5tjLm+NeHitXUuXLzMpSvX2RqN8RGyokRqg9AZVQjsjBxxYwZxDWsUgkRwDS+dvcQPv/th3nDbEVL0Hb1BCmRKNPUM5zzaaNqmJtMajeLaZMafPv0sNyYVWitUEkQhSKHlLQ+/gUff8XaaakZRligURVGSvMO1He9XK01WLKOlYOJGSBQKi0iGCzdHbIxi1/pFwDu44/gKR/f1IUVkPiDpjGa2hajHCNFtzZMEUkmCa4nRI4Sm6M2zPYOL1ydEWXRMXBWYH+T0yh5N7GgO27PALGi0MWRGk5TFe83ERc5dXePNtwxJkQ7HpFS3RJYElzYrvvnM82Q9ySNvOYxRkIJBBscb7zrGs2eu8O0XbtA6gVYZMUbqukIqQb8cMFxY5vKO48LNcdcWJyWaxD0nD3Fo/yq182htCN53TWR0EH+hLUkZUlergbQFutfn85/+Alevb6DyPi5GYowszM3z3ne+C52gLApOnTrF2WtXUUqRaLj/gXv5uZ/+CISIVAqtu6Ooc91Bp1tSSpBAKLHLUhY47zESikwxuvQSZ5/+EqKdEN0O0VVkOgMhd2kgYteQdvxZKRWlUZhU07eS99x1mKP7PU+evcn59Za73vwOfvRDP8GxgweRvpv+B2GQ2jAaT3jy6WfxUVK1visdMZqyLPHB49q6QxIaQx5hvp+jrMW5hnZWY4QgzyyDvKCazYihw6LtzCoaH0B0uC3nHMNhweLSIteuXGFQDHFCU+1MWDmSMVdKJjtjPBqVGaJwECPnthxPPPkqT722QRtKkooEN6V1noBCFgqdWXwM+CSISLojekCkRDOdcvLQAkf3L/LEKzfoWyt6SqdrF1+Jn/vMJfVzH3z3Ut4376iLwTu4/iTjOhGFGrumYZinQRhdY7J5JWVFHr0uFKogx1NPaxIJZTOUzUlSkWV9lBBE5wCPQGC0hJSYjsdIJelLy33HFinffR/feOEC0zZxcHWZlYUhm9tjXr28zrV8yOrBY8TdWUZMCS0EeZ6rPM+FtfYre0++Pe0Z3j3t6d9sitO/YnzF95rdf9cp67/rFFoIsQHw0Y9+VP77XsP9rb91l3jsMTiw2P/Kow/f8b967vmazfGMS9euo0zZ0QPygpgiznt2plN6ecbnvvR1tjfX+OH3v5uDq4u0ddUtJQmJTh7RjFnMLQvHVjl+aB8P3XUbddtybW2bF147x0svvcz5S1eZTiZIW5BlJVIoGh9JAqIDJRVCKdbHDZ/8o6+ysXE373rT/VgccvcnKoVEiq6wwjuHVob+4iqXnnqO518+RxMk4+kOc/0+hVUc2L+fn/zhD7KyMI/zEekSSieMNrtxAoP3LS4mYhAIlaPyefykpXVb5EpydaOidgltM0KKZAbuu/Uw88M5RpOa4Dsag4tjUhT4CDEKCKLDnQlNV0olSNKyNpqxMYkIU5D8lFsODFnsKUICoy0iOrTqTPN4PKXMJabQaClJrUeEpssGB4+WqdtstxmXtz1/+OQVnj/dsDSvePDefawMl0ihhFiRicCB5QWq6jy51mgZqJuaEAMpBpQ15P0hF149z9qoQmpFFSKpmnLi+EGGS/twTdWVIkRJit2GvNKGfDCHEBqJxmMwvQFPPv8C33j6OaTOuwpnJXFtyx2n7uTOW28ns4ai6PHQw2/gC1//Km1dcefJE/ydX/wbzPV6BNdCVAipsMbALi7M+z8752mlut8HGclNIhc1l197mcvPf5Pcj9AyEWQiSIUPjpi64oEQXkdYdeZXCYFICicGNEkgqop7BnDHvXPcdBl3PfJO5m85wagKmOiweLxQSC3ITMbc3DxZUdD6gK8aer2S0KEDMMbgQ8Q1NSdWF7j/rlPYLCcpiwmBajZhOquRAsrMEn2X6dVakuVdaYcSBmNyvEs8++IFblyb4KIlaCiN4cTykMJK6pknxYhQLcIoEvN85ZkLfPm5m2gzIAlBrip6KkE+pMHRVlus5IKD+5cIwmBsQfA1s2qGVgXOeYqB45ZDi7xweg0tLLNWipX9J1W22GPH6bSfOs62ttL45mtIqbSQaqCBmQshKoPUpXIuKeMmKDdjltkuq58kvg0kFyjn5sl1n7rqEHodGSWC6N4j8v4cwbfdoYeGU4eWOLA6T9V4BkVGriU71RwLg4xXpquY4TI+0i2rpYTSMi0uLQut9c39+/c/Dh1/d+/ptqc9w7unPf1/ML78z8zK/sf8e78nGvEfkDl7BPg4R5fL9sT7H+KDb9jP9rTlD7/wNV65cJ2ph7XtNWpdkoSkn3eLYS3w5e+c5sqo4Rd+9kMcX7CEGGmEwseIEIYsHxCFwkpQzmOson9khVuOrPLow3dx+eo1vvPiK7xy9hLrmzs455ERklSgDCF2i3Sujay38PtffZaE5tEHbwM3QxjdTeZEN/FNBII0XN4ec2NzgmslZdanXwpSqOlllh/9wPu6DfxZhSj6eKHBeQLddFBrhbFFN+lsKmQAky2RK4XTkmq8zoWr20zbGZkYEKVlOB84eXCZqhb4mKGIyOhROsObEpO6lrNpNemW2IAoJL51tCFyY3PGxGlCZtAkbjuyyHJfMakadC4ZisC+uYxBJpjNHLVXmBBR7ZT9hee+2w5icgNNJIWAbyNZbrix7jl9U+H784zbHTY3PfGAAOOxuofWhgP7jnDo8Ijp6AqZ7fLbRZYjRSTPCqrac/XmJgjDwiBnM2UI0ZWFbNaJgc4RImB10cVfEGhrSLZECovVOVpaxj7xO3/4J1xe26Rn8q4UINc4Gbj3jtvIM4tPCVfNePLJJ4nOc+roMf43f/NvcfTgAdrZFK0kWkp8SrRti5SqQ9ZJgWsdSklSiLi2psgsoh3zyvNf5eorTzKfKQiBNjqkEihtcK1Da00IgRBCZ3R3Iw7OO0J0KGMRUqNl13ZmZGJRTTn3jU9zYHuT1VMP0iRLnSSClpAE/eGQu+66gyeefa4zsnmXa+5Mdeoy6jLS1hX33nErh1cWiT5Akgx7JWWv4OaNG3jvSN5RZBYpoN/LOHJwPzGcoZ4FZMq6VrxrU3KRg2yIMqBxnFwqUETyvIeOEU+NKAZcvAnPndsi2SFIixQzEI4Yu9dY6JrDfcUP3Hcrt61khHpKCgXOjWnahqJYpsyGTCc7HNi3QJElpAK/y5K+enOHl85cFYt3Lyure2hpgJBiSrQhIrRVSsmuTEZ02wJbE8cotQxyzcrCPFJK8n4PYxXT8TopxK79jUiIHiEEWmkEHR+bFLAyQoroLDGXa1SoUQmyQckDtx9n49Ic665baXid7Z3leThw4IAuy/L3hRA3d2/J9vK7e9ozvHva079t6Pq/kNn+j6LCWCVljWaH+bmSn//Qu7mxVbFdJz7zR1/kG6/cQJcLFLlESsG0mtFfXOK1y+t85vNf4cff8yaG/QKfJAaIKqOhq/hUSpPlZnca4zFEzCBj7rZj3HXbLaxvj7hy7SZV07K9M+bqzQ0uXl/n6toWddUipcVJi/OOrz3xHHcd28eR5T7TuiLFSJZlpBhxrmXQX+Azf/pNXjt3jSNHj3Hh0lVkAiU973zTgzx8/z3Uswl6ME9mLcZm6OhxrpsUBd8VTIQQyTKDSJZQSdq2JYqCrJxna+xBBiKJugocWjYcObxCXsyD8sR2RmgcShsaaZARhAhIpWmaBucDiS5jaoxkXLe0PjL1O1hfkSlHlgEiQ6lACA3zPcnB5T4NBhcDLo1Z7ks+/J6HuO1gTnAztJK0wSGVoq0dV65vMW0VwiraVjLenqFCYBYaQhSs9DVWQEyeItcMCkNMkbg7KR0szDNuHRdvrJPlOQiFbz39csCffP0pnnzpEn/rL3+EW44eRtDlXkOMCCHp1oIUSme0UfG5L36B185fRhlLTIkUA65qyI3i+JHD9Hs9prMZ5y5e4KWXXuDQ/lX+s1/8m9x9+x2Mx1sopbqohJQouuNlDJ6mDV1eVyi0suAbtIBq/Spnnv8mfnSew0uG5BKTaSLGhFBdI5/NMrTWtK4lNg0ppa6SV+mu5CI6RJwRfGTmwZXzKKmQyiFmW5z96m8x277OsTf9BRrZQ8YJNrOsb6zx6muvdmzuPCMS8c7hoyeESIoNQmqs0ZR5hlEKHyIhJba2tyj6JSur+5iOR7TVlFk1wyiJyUvGs12SA4nkApnNSHlBcpIMCPWIN9x9gjtOrEKaoU1OHiOmv8TlccPXn7tAVUWsAklDlBWRhHMFIjQc25f4yHvu4+ETqyi/Ru0c1bQh4dBIXOPIckGvLDkxXGZ5qcf19QphNf3MsDzXI3rHdGsDO8gRKqGUEi4ECB5BjYowZzXR9LgwCjx9ep3RaMJiL+f44YrFuR7DpmVhfg69G6eIqYubKKUoi4K2qqlnM1KKSCKZkUQREQmcc4SYsEpgtWba5owbEGo3CwNIpen3+6rXKxkOh/+c3djZ3mNsT3uGd097+j7VI6//h9SmFgi87dqV2mrCvmHO6pLlxx65jxujb3J+q6GWFtoKkXxXN5wiX3/qJV48e4U7Txzmkbfcyx1HlghRkmQkBgcpEpPsanR3N+ddSDSuQdKy0tfsu+0wCEU9m7I52mGnibxw9gpf/PpTjGae3EqqmWdWOzZHOxxY6pFiIvlA46cgNDrLGE9brl7f4syFy5TDJbQVNNWMe+++nfe99Y0IVxGkIiRP9C3NdAeRGZRW3aklJWIKCNFhvYQ2iNIgJDShoqodM6/Is7ID3zvPcjGPUjCtJwQPCo/QAt8mUF1tbhsCOjMoKZmOK5yLhGjQtiJZg8ZQ2oiyCqUEkzZghScHWiEJu0UX0+kEZQVKJI6s9Lj/xBKFGzF2kTa0KCORSiKUZNI2hNSga03VKtZ3RsgEmR6A8PjJBvOFpzAtPiiKrI/zNT4phr0hy/sO8p2rU67PHDPn2JpMQAhEm+GzjIunL/MHf/oN/vZ/8lcQ0YEUCKExMkfIiEcRTcbXvvkEv/2ZT1NVFVZbogIk7Ftc4Y5jx7n11lsJPpIXJZdvXkfIxAfe8x7uvPU4bTPDmgznHUlInI8gE1IKlNLEJAguEILHaEUmGq5fep6b518mbl+m0IHGK1wbkEp2aDrnSAgCER+7Raxc5hAD3jtC8IjUZcGT0bQhUNUVW2sblCoxHOQUw0UKC1euXeHpP/gi+/Yd5d4HT/HNb32b3/7k73Lm4mV0VjCd1YRdXJwxBqVUZ8i8Z2Guz9FTt9KbX6KdjGjbmiAks8mEPM+xue2ywY0gBseL5zb59BeeJlhLqSXGtTjv2NiJyCawIDxvvnMfP/bOW5grEkGUNDPPrPXYOOTz33qZr746IugBsXUILZGiRAhIQkJquP/EIW5bSMwmF1H5PCl4lGwIwaJFnxfOXKLOr/OG2+9i38Icpw4f4OzFl1ExsHljg2o8ZuHkClF2jG0lEjEJFBptBEiLqwLJRWKoubFZ8dy5NbYmNUZYvnN+h0EWOX6gz6NvfyNH960SUqBua7S25FmOawI+CrS1BNcRUGauxhiNNRlKBFovUTQ0Dp5ft9QMMCgQ3WWcNlk8dOCALIvi+eXl5a8DfOQjH9mb7u5pz/DuaU/fr/oSX+qMnve3Jd9glKJtG7TpHg6+bVlenOMn3/tmfvNz3+Tixghpc7S2TCYzisygbcb61phvjp5nY+MmP/3jH+To/hXkbpVyFJLWBdJuJa5IHqMlMWhc21CHFikkISVEiqwsLTKMgqLsszgc8szzL3H6/EUy5Tl5cIX9y/OQInleENuapmlRSiCFYH1zg3bWkGdD6lYgomEhL/jBd76dhbk5EIk8z5BAU0/Jym7q893Fsj+bnneTSOcRdKbI9gfMRjfZmc3YmVaYIAkxUJbdz6NpZqTYGSkFKJ1T9iy+sVSTinrWoHYTMEImUmqRKIJX1G2LzudQssuO5jonRUcdA5WY4yvPXuLCjRnGaoIMuFaxuQ2bkylLukKgkFqTUsS1jtyW3HF0H1959QzbLiKCZ2MW2W4T87om6gKPJ8SEa2ekFPAIlLHYEFhe3Y+wc1y6do3J1GOzjLIsu8pa54gx0R8MeenMeW5sjjh6YJXgHYIuwyu0QGvL0y++zL/8zd9gc2uLLCvQWqOMxkdHbD133H47i/MLVLMZWVlw4sgxPvzjf4G3v+WtKAQhOuJuxXQI4c+W/1wkJiDLMFYQ2xnjzUu88PI3abYuUUrJoG9IXlHXiaYOWN0tI4oUdxv1wLWO6CVGiV06hkFIQRsio5BYvzljUkcqH7ixvsHKoODeW/pYNihszswNObc55tLWK7x6+Ryf+ezvsbG1RjnodRNi4dG75IfX0W3GGFRMSGXpDRZBdyUfUki01hA8rpl2hy4Eylp8tHzxyae5vjmDQlC7QFKaqDMWjWOh5/jgW+7ioXv207ce4QJCZOSlQuSWMzcmvHR+xlQNEEIh5IS5XokMAybjBpFXHF0I3HNkgTCrqXxDNmiZ7YzQKaKLgteu7/DbXzrD1CdmteEDj8xz5MAqIj0PydO2jsl0m1fTmPsO3snq/DwRR+MTISYEAiEUeV5CmLFTV9zcmrK54wgyJwpD8pqpbxid38Znr3HX8R1uObafhb4hN5KmmdC2gcIWxBBRwhK1wNXd12+dI2lLaRuMsJybLnBzW6JVV11OAq0VZVmmffv2MRgM/qkQovnEJz6hPvKRj+zRGfa0Z3j3tKfvV62tvZgAghu9X9QjRPAiBo8xXXOZSAlD4Lb9JT/7wbfwu1/+Dte2KuJuZee0jrQ+kOU9sIqXL63zT3/7c8z3S3qZ5fZbT/HOt70JQ0vyrsuvxq7hqNidYMmkab0jNg5Jd1WthWSpnzG87TC3Hpjn/KVjTKuKQ/uXWRxkxOAIUZC8p65n9AZzaKMoMs3qfMmZS1dok8EQee+jD3HrwTlcPcXajNDWxASDvMRq+V0j9TqeSkoJ8N1cZwwR1zT0bMa4DUzbluH8MlXVkELF/HyPIiuIMpCSpJ7NmMxqREpYk3WZVjlCmMRsst0ZLgUptiR6jCfdgphzkRBaROjYsl40oDWX16Z8/vHz7LQl/b7C0ZK8ZTZNbE12GM45UsoRUgCyM8rVjNsPL3H3oU0evwL93pDz6xWXthqW+wqfFCIl9i/0uGWlz8baOj2rQEBeaBZXDjCLOS++drUziz1JjJG0u3TV/YwS06al9gJktjvh7ap8lezx2tkL/Oq/+HWu39zoJrEk2tmE4APWKFoBx48cRSmJSl1RxPEjRzhx9CjEhIiJGEPXnJdApO52gAQ+BWKK6AgqOpqNC1x76Qni5CalTOC6qmNBd6DJ84JMw3RnG1I3yFPGoJUkpq7coAWkynE+sDFrefXKJucvbzGpFY1PROUZ1YbVxZrD+xw7fsBGPSTZBVrj2Jp5br3rDYyfepy6rdDKY60GYb9Lf/BdPTkgGE9qLly9yX0nD6ELj2cH5Sbk1tK2TceWRiC0YbQ94fxmTbmwjEwB1zQ0AQKBfWXkp3/wLbzjrmVSs4GPdBgxkWHnhnz7xdf4wjevcvZCzcJK4tjqgGP7DnL7yQV0Srz84kUQ89x5cpn9vQAh4WtJUh5pCsJswnQ646WbUy6NC3wduLm2zXS6zuEDiywt9Jk6idUFh5YOUCjHtc0ph5f7DHIYLiygbI+mbrDKIkRgOm2oZ5HtSQuywLUViUgtAkpCaxQvXtji6vqY/a9e4MHbD3LH8QNdpKHXR4b43Upho7sSEFKg9YE2JArZUqkhz21kVLGH7MAWCCGw1sZ9+/bJPM/X5+fn/yXALkFnT3vaM7x72tP3o15f0kgpHbnwp//oDW68hVVW+qaimSWyorvmzWRES8eth+b5xZ/7MZ4/c40/+MLXiTKn9hEfI7FtcF4hUJy7ukkTNuiVfb79wlmmjePRNz9Iz4DMetRtZLKzSZEZBKC1QUqFkgrXdGgikSJlnhHaQDHIGN56FOc9UkSCa7BZBj7gPVirCcHTOsdwUPL+Rx5mYXmebz/zAiePHeKdD9+Jn62h9T5kZiA46sZTlAOk0ghTIK0F+O4U7nXzG1NCGU0IOWuTTf70yRcYVxV5VlDYgtYGlucLCJ4UElFEjM7wOlLNauq6ot8vMdmQ4Dw27yGj767Oo6P2ls0dh5AJSSKXCUGD9y0Ih81zbq6vM/MatKWuxwipKKwgMw2KCEmQhCBGUFKS2Zy2bclEy5vv2M/zN07jYsbWDL757FnuPPpGTPLEFOkbzU++9yFGWyNyAy5ElubmsMWAZ8+uceHmFuVguIsBc3jvkVJQFCUxevplTr8sISliEkQShS24eH2Nf/Yvf5Nzl66AUlilsNaw7+AhXFMTmpof+aEPcP89d3dmVnX53+C7w4dWipR2+7Bi3OVBA7Ejc3jRYjNJs32Dcy8/y+zqOcpYMch7nfnWLfVsTOsq5G71s9Kmw2ulLrqSQkQbgUiRgCQIzc3tCdfXt1kbe86vzdjYaqicQkqNiy1NO+K2fQW3HFlmJFbZnJRgNCk4hMg4cuxWirLPt7/9VTa3rtMnRyqJlN301jnXTfh3bz0ef/I53vWmNzLsrSB3G/nq2QjfNq/fvoOU7ExrNicNTePoWY2xJTJBW4+5/ch+Hrj7CG19FZEkmD55mTHZ3uH55y/wjVevcGMaePj+I9x3vODo8QV2JomN61sc3Jfx/kdOop0h1BPaaou8twxNQz2rWVyZY9o61rZaXrqwRR0E+xcK7jhxAFxFL+uzMNdjfGNKFJa6bvEqcmPUMJ45BpmmrWcUtqTslcQ2sL6xQduMESlRGpjLJSJA413HqkYSg2B9c8LmyLK+ntjZmmJ1n7tvO07yzW5Nc7ck6XygbduundFoBIrAHK9sWC7uaITKSan+7mE2yzKOHj0qer3er/b7/Wt7y2p72jO8e9rT970+BpC4fkGHamNOpgbXRmFUh5giJlw9Q5JAKjIDKzrw9rsOc+ncfv74OxdQvQEQkQIkibb1hKCQ1iKVJsWMz3/lW0yrhkP7V/DOc+LECVbnl3HTLdqqJmjdLaRo0NZ0Bi5FfIjUtUMBUiTaesr8/DyNgLppu615LZlNXYcZshZIHFhe4APveJi3P3AHVik0Ae8DTT1DAr3BkCLLqSYTkBars+9u6Culd4ssIjF25ssLyY2tEf/4V/8ZTz3zFCEGxqMtCpuRSc+pYwdQKTCtWuqQUECeFaSkmEwm7Ewr8rIkuBkheUJddVM+kzHajmxstUgLmsR8JllazLCFxNcQWoeVglwngvSomKGiwTcbHL9ljgNzfZRv8RKIAu8ipNDlpnHcfrDk9gOGJ84HSl3ywulrPH1hxDvuOUY9mwCClWHBQAW2RiNEVrC0tETVtHzn5dOsjUbYcoBEo7X+LsKrbVtcW3PLQ7ezsjDEuxahuja181eu8M9+43d45cx5XIS6qTHW0Exqkg/ccvQYb3r3u/mxD/4wRinwgSQhiQ5FF2JXDyu1wsgMpRTetRADs9kOSinyLLD+2mtce/U5xHQLKyVNgulkjBQV2ohdk6nwvqapE6qnMcZitMK1jiQVUilG44YoNGevbfLyhZvcGLdMa0HjwCeBsAII6Ni1kYXQMp0qrqSCiVRYalRICJWQSXL3nfdx4viJ+KUv/5E4feZlYYz7s2ILpdDaIpUiBMesiXjdRw0HOOcJLeieQieJm+2QgofYkT2UAN/UNEGTdIGSgdW+4L0PnSTzO4BG2UWqNpEXYIcZ9emaH3r4DbRvjDTNjJ7NeO36Jn/41VdY25SUheSh2woeuf8Aizqg8x7TEMjnSur1TVzrSXbIk6++ytlrnqQSp44POLw6T64sg2GPY4cOcubCiwSZaJwjIDAh46FTywgkrpownswoyoLcWpYWFhG+YH3rJseWCy7f2AE1YDKd4pIgIQmx85+OwKgRXB4FXr28wYlj+8nTlC6Hq5HCEoLfjb50caIiONbSfp6+aWijRcu6O+AkUEql1dVVUZblaGFh4f++9wzY057h3dOe/hzoscdeFACXzr64XI3Wk3EtwQWRlCAlQVM7UgykFGkQKBmRfkKv7PPB97yVMzd2eOXqBlIryqLcvS5UXQmB8/iZRxnNzEk+86VvEiJE17B/cchf/siPc99tR5FE8I4kBN4HQkxoawguoaREmYxqNqXMLEpphJQURY/prCJ41wH1U0IhKMuiW0aqPTIF8uDIrcY5AdHQVBXRR4zNsNIgDejd7G9KqTNZAmLqSAOkDvI/rWt+43c/xdefeoas6EM7xurEbLTB+z7wEPfceQuh3sHaDJGgbRpG4zH9fp8ylUxnUyKS3mCe7aqidpHMWLJcceZyxbTtWuKibzm6r8fxI8sIEUF0ZnBlbkhuoHYtgozgIveeXOb977gFSyAGSCKilSaJ8N0paQD6NvLwbau8dOMmoYVJo/idP3kaKQV3njxOhkdGR906PJrBYIHBcI5z61u8dPocUUraeoZWOTbLELuTytY5emXB+97xdowSBCQ+JJ54+kl+79Of4eVzl1A2R1vLIMtJ0dMv5zh26BAP3HMPj77rnfSKnLQ7uXWhy7l0V89dpEMgiTERI11BRGqROJrJJhe/8wLbl1+lJxpyk4hC0+qCJB2h3cG3EqsUIgaICSkh+kjVBsqy991Jq9IZdWu4ujnhiecvc3MCUzIiCiUCkRZJoHUtmbLMz5UM+hmVyxmJPsFoCBUyaYQSzPX7HNx/iKPHj8i7776b3/3kY/Hxb31VCtHFVbzzBCcRQqGk5v4HHqQ3XCRKRTG3Dz9RiDCmADQBEQMeTeNBpMCwl+Pb7lVJP+WdbzrF3ccWod1CSEtMmkwnttYukc3P8aZ776V0LUGNeelmwxefXeeb37pKIzLEXMEswLdf3KYM8L43HqAsMyZNZGlugG8qpuMZtZnj3EaLLJYo5YQTJ3rkuWJaGbbHa6xv76CMxtoC7z2t90xbz9bOBLHfkhuJ3P39bkONr1qEd2QoTh5cZGsa+dqr2zSp+z1SQiD0LnIwNrRBstPA9dGEjdEWRxYMvgWlBN7XgERrSyQiaEBmnL2pWWuHaC0RsSGJbmGwLMt47Ngx1e/3f3l+fv7s3nR3T3uGd097+nOgD6/8LZHSJ8SNb/3OTyxkQoya6EIIJjkPokM4GZMRUqIJniK3gKVqEwdW5/hf/9wP8yffep6nX73ItfVtVN6HJBCSLkfYekJVYbQBKfEuoPOcCze2eezTnyP/qR/h8GIPoxzBJUSS+HpK2i1SUMYw6A9w1QSlFVJp1tY3WFpYpMx7HfarmmDzkvF4RDkedzGFzIHQtEhKk4OfIQnIlOiXOZBo2pbc5oRQY1NJokAIQfAVIElaY4qCadXwqT/8HJ//0pcJCXYmE/pFnyyfctuBg/zcjz5KgadNGmESMniUkeAE2zs7lGWPLDekGJCmoBgsddPFVCNrx9XRlBkgUomI2+wbGooUqSaOpHKGuWa+F+n1DFtrLQ0KoRrececpjuYZVTXDZgqZVFcAISVKZwigaRrqpuHug4u85fiYL764jcqWuLox5R/9yy/ww4+8ib/wyIPIpss0R51jyh41lqdffpmL10comaOiQ0toXYsPUOQ5MdQ89MY38sAd9xBRXNve4bHf+yyPP/UU69vbhCSgrrC5RabIW9/4EB/+sR/n+JGD9MsCKQUxBCASYkCKjBA9PjUoJQCDSJKEA5G6bfzpNjuXX2bz/MtU2zcplKRxHucFUgW0rlHaIrMBJE9sG9q2InlHWQiUFLQ+MasbUgwEwPvINMDpK1ts1JqpTx1/WUdsmZGCQiSDJSFDw8EFy9LcPJtpQCWHqNRlhL2SFDZL80uL4sCh/dP+YPjrxth3/dW/8ou3D/vL4U+/+jklMsnCXI9QJ0SQ3HLyCI++4230s5zQNAhdEssV/Cxgi4T0La+9+hrXt2q+8+plJtOmKxuRkraZct/t+3jPw7dSV2NiEvQHJdFNMSajGKxQbY8opKIS4PQC33zhEn/8jcuQFE4K9NSRKU+j+7xwteXB4xOGZcZwbpnJzoR9B47xzCsX+frTp1mfOBItPSvplYrtquabT1zkyXNXuDLaYm5+EasVRnYxhRAc21VLGyQyeYq8O0REN6N1FQiFyvvMW8vx1ZZXLk9YG2tmtSeXjizLkaaLLSnZYe6u3tzh+dPXmX/jHQwHOaLawjVT2pAw5RCIKCU40xzgmZsCISIxJUgFUoExJq2ursqyLKvFxcVf2XsC7GnP8O5pT39OJB591IPkwhf/ux9xow2kFsqHbkLoowMhuu1q0V1na9WxTl0KSCT7lpf5iz/8KD/0aMt/94//BS9dWsf05okiR4mEEhGjDcE7kuuynzJFsjzj9LkL/NanPstP/egPstgrsFqCq8myjGZ3Q905x3i8Q11XxNRB+9u6YTabECMYYxnOzeE3G5q6YrS9DUha7xgM5xFS7F6Npi4LKXYzurCbEU3UVY3QDcaUWG13UVcQkuDStet85evf4NO//7mukUsZrNaMx2MODDL++l/5afYvzuGrEbacx4caV0/QOiezAu+mHXfYWMajbapmTK4lc3N96oknRtiZ1Xj3+qEA5ub6XY5zMoWUIOUszw+44/AcV25exas+S0VkqZ8Tg0MoTaSbhie6ytSUEkoq8jzDtTUWx5vvOMzpqztc2R4hbUaIPb72xEvcfmQf9x6dJ4ZtellBJiU3tmd8/Tsv0yaN0RoLYA0qJcDj6gknjx7kJ370g6iiz7W1Df7Zb/4mX/zqNwlSkuU5hcnQSjKdjLj9tlv5Kz/7M5w8fPj1qoDdsge3m8+NJN1xXnMvEQ4a2TKTNVYZTGjZuX6GK688xezGeUyYYZRGakNhuuKIGCNN00DjEFIiRUcCNlrT+JbxdMJKr09pBb6eEkLi5rTh2mibMxevc2l9ShNy0q4BxwVcJZAqI7ewMmc5NJ9x36pEK8WaWCTstgpGaV6vDo5HjhxRg+Hwq4cOHfk7GxvXHxCCX/nwR3763v0HVuKVK2fFI+98s8hkIrY1Rw8fYtDvE1zbVXOTMDYnM/u4cukCn/zM1/nm40+wM2lwUYIyNBh8U3N0TvGe+49TaoVoJUoYphNP0Z9j5hLazmMsbI0voecGfOfla3ztiYsM5/sIIdmuFKmdMNAeKSoWraAwlo2NEUuHBjijee7CBr/3+EVevjYmZXPQBnJTEcUcn/zyS7zw6k1aZYiyx2wGKEe/p8itJYSWzUnLdpOYM9BMZmS9PsXcEqVU3610ns6mVE1FYSW5ijRaIIRhVrUIlygzSWYKUoKbG2OeeuEcWmvuOXWEpUEPPcxQoSG4GhEj23I/z12aMfHzJKMRKSBF9/9hMBjEU6dOqbm5uV+Zm5t7bW+6u6c9w7unPf05UOpACSml0H/psb85TONtnG+QSJRSIBM+dogrqSAvBx10X2okXb2rqxvK3HDswAI/9xM/xD/+l5/k0vo2LmmiEqgsJyZF3IW9xxhpmwaALC84c/Eaj33mj1lenGfffI/7Th5hvp8j6TK80QeakJBCUFcVRmuGw363POW6woHBsIeIIIVCiIQUkWY2w2hDbB3eNEgpO+h/hMa1SOfQtkM+SSlQRn0Xe6WQKAUb2zt84pOf4euPP04bIlJ1BAMpIOvn/MxP/TgP3HMXcXKJPOvhU45WFtkmnGuwtgBER5wwlszmbG5vgRbI2C2vOWFpxBpKJgQeBGRGYHLDUA2pm5qd8QiXat5+9wFevrDFa1uOlZ5kaBPBe6JQSLGL0xfd1LSp6m55Lc/RRiNcy8nVOX7krbfz2198jo02IeyQjemM3/rDr5J98C0s9hSFVWRFyVeefJXzaxNkvtjlVdsK33rmhn32LS3z8P338sPvfy+HDhzgxuYO/+TXf5NvPfMcvcVFqqpbDlJSUk2nHNm/n7/zi3+D2285ga8r4i4CLnjXIdikonYtvqpBZSSRo4REy4TE4Tav8fKz32b70kvodptcCpCKynlC2/FqleoYylorhFC0bdtFEIwECcbkBO9o2xpJhwdzsuCVKxs8f2GN8cwxngVcrFDadstVztG0ASFbSiXZP9/jwVvm2Je13HCS7f4+AgodW7y0SKnT/Py8HA4GbZmVvySEaIDHNzdv/GUh9d9/5JEf/NHTr77CdGcnnrzrqJzraYILRNeRSRCCJLrsamZKvv38WT73+Ku0YYiXDUYEjE5EDPO54AcfPsKti5LZqCvlIHla56nrlsFgjvH6FlmesR16PPWti3z1qSuMgsV4CdF1hIoYeMMtC9x35zFMs0WhAkYrcpPYaSO/9tlv8eqGRs3Po7xkqCrefP8xbq7VPPnqFlVUFFmBkpbkISsyWjcj+paeVkwqx/bUsbjawyRHCi07k4hWsqN5uBZIDAqNFY6B9ijTowmCkGpSil0+XyWyssTaHlfWZzz7ynVms5rh/BxLcwMOL5UMdQ7a8Nx1y8WJIJr+d3PPUkSyvIhHjx6V/X7/7OLi4v8xpSQ+9rGP7T0I9vT/E6m9H8Ge9vS/nD6WPqE+/vHH0sf+9s++WdUX/nM/uhGC98q5gBRid1sajLUYY0naEpNBqBK0oTccokyB0BnTxrO8so8H7rmbXEWOrc5x64lj7OzsMJlO0MYiVGfMtNYoqQkx4hNcunad0+cv8+rps2xubnLw4H5y29EahOjKQwUJ17Z413ZGTmsyq6mbmnpWoZSims2YTnYo8gxrLEJ2FcdSKZxrMMaQ93rEBMbmaJMhpEYpjSl7KJ119a4xsD2Z8M8/8VtcvHqDtY1NZnUDCHzTsLQw5O/+4i/yg48+CqFGCU9MgbqNeO/J86zDT7Ut1mqca3Gu4w6L5InRUzUeaUteujLhc996jSBM1wAmPe+4a4XD8wqEwFqNNgZlMgqryHvzvHLmAneu5jxy31G0tbQxIZMjpl2qRIxorZBC0jQ1MQastViV2L+yyL4D+7l2c4PtcYXKS2ZNw9raDU6dvIWF5VW2K/iN3/8KW04hlCK6quPG5gVGwM//xY/wcx/+SUqrSTHxL377k/9v9v4z2tLzPM8Erzd9YceTQ+VCLmQQYKYFgKQkiooWDVCWbEuyuyXbS9LYy57unm7bQM2aaXstr7Y9bctuhx5L6h5bAmhKlESJokgWKOYAkMixUIXKp07e6Qtvmh/fBoetUdsKlESb++YPrIVFAHV2ON/9Pu/9XDe/9pGPIrMWUQoSpTFSkCi46/Zb+ds/89PcfP112KpENyQziqIg+CYDLLXAW4eum/z2RDhUGoijbfZffJbXvvwxrr78RXS5QyI8aINTbaROIDaoryaP2yyECSIxehKjEQLq2jbUB63xUTAsI/tF4OWLOzzxylU2RwEvEiobKKuaGDyJasghaZLRTgVr8wnXHeiz1m0M9VV9lKvmMCBJYo1QhlbeCiduOiHn5hZ+88ixoydjjBIQ733v91z5J//kn/xmWVrf787fFbzPzp494/I8E+2sLRr0c1ONHaJASIktJ3zoN36LC9t7pO0eSoJwNcKXCFfy3nfcwTtuWiF1Y2yQFM5SlBOkiHhXEKoRcy3FM+c3+MXffIovPLXDWKTUIVCMGhNopaevHO+6bYm7b1hjoSOpRztkqSbtdHnm7A6Pn96hEl2i8Ihij3tOHOLgeo/PP3GaUd189qwNCBy5inQShZAQgqdlJJmGTqpYW+rRayVEbyE6CBZvKwiWVqLpdLokaRvvKiaVY1AFhDa0k+Z7XNY1njglkQh8bMgMW5PAy69dwhaW7vwql8aGr1w0FLqPF6phYQM6kczPL4Zbb71VLiws/DfLy8ufueWWW9RP/dRPzaa7M80mvDPN9F+8Hm3+8sSzXz6499yrLLohwQukUDhX44Jr8qAKpJQEqZBJCy8TolQEmRJFxAVI0gRiZG2xxw99/3ubrvusxcc//Xn+Px/8MHtFgUozog8omkKCGEPD5UybK3wfAk+eucziV57l3W++HWkd2gDThrE0TSjLkslohNYKYzSp0V9j+mZpxt7eJuPxEK1SYgykiUEpSTEugUje6+FFaCafShG8w9Y15XhML+mQJClawUc++Rj/4cO/Tr+3OI0HSLyrUXge+IHv4z3338vO5g5CdlFJRXQWJUpIoKrKhi4QDd7WpCZjUhTsD/fA22brP++xXQZ+/dPPcHHX0cqa16Pdylmb6yJ9pLAWJSEIg9SG1Ne85YZlFvrfRpcCSaAUCWnikTZiY0MyCDGgRdO01tJ5UxsrFQJPEga86YYD+HArj378K1wpC2KS88rmkI9+4Vne9/3H+dQTT/HK5T2Szoz8sAIAAQAASURBVDzGF6jMoFt9YoR+nnDL9TdgixJXOYxJ2dnaQ0hNVdXEqiRD8Y43vZEffN/3cPMNN5IpQzkeN/GSKBEqkGcphEBZFpRlQXQRozQtHcnsHhtPP8uZr3yOuLdLN4PFjiF6TWUtLlQ4EUnynCRpPhPWNhSEoizBe/KsITt428QnnI84XzG2NRtjePXiFpc299keWkoncfWYLMvJOgZnq4aTHC2pqFhtwz3XLnJooYUMJXtymV29ThZKKpXjhSKVgU63J7rdLnP97r+OMQpAnDx50j/00ENSCLEH/J2Nje1P6VQ8PL+8+JYXnn+W9aU6XHfNIenqESE2jOPEZJy9dJEzFy8ToydNJL28x3Y1RPrAd73lBO+8eZk0TBCtPqIMaFfgIyANMskZushobPitL5zlq6/uo5IOOYY0ERhAxZIYJKvrfa4/vIB0+7R7HfL0IMNxxdOvXOW3Pvcam4UhTSUJFdefWGd1rcNvf+ZFLuwG+r02acyaApE4YHWhR1tFNnZrTNZmNBmxIQIvXhkgteSWYyus9dvk0WJ9wEUPUjCY1CAC1x1aYHGui3rmIpeeuUhd1wgCOm/R7XewzuLqgig0W7sjqqqGLJIIz1xWEs7XXKp7FKIDU7SfRqOEJmvl/rrrr1NZln3+wIEDP//QQw/JBx54YGZ2Z5oZ3plm+paY8D77swLgqReeec+nPvDb/NC7jsX1ThvvQoNzEooAjCcF0kRaWR+hDFEb0naHIBRBePJUo40iIrDWUTuPDYJYjHn73bdhkpzf+eKTXNnZJ4bA3mCI8w5tDJlsFq3KosQiECLhq8+f5sTxw9xweAU7GTeTXglGKTJjsIB1lno8od1uIYRuammzDCkkw8GAxOR4BEneIpGKVruNEILJZNJUHIdAkhhckE0MoLaUozGtrmRQFHz+icfxQnB18yoxRrI0pZunvPGee/ju7/h2qsEIKRRBtqljQaKHJEnTCCaloRiO0ErhHcQY6LYyjJpjPATnJyiT8+rpc5y+tI/KFrC+BF/Ry1v0shQp6iYSEQPWg/eCVpZhXMW9tx1h5+oVivEOExHIEo9qwLIYrSmrisKWjYFsZUidUCHxrkT4Csbb3H58kfLeO/jFU19lhCBmfZ48fZmNX/gA28OKVn8eKQQqemJQWBcJtmTl8Dr9XpfoPIQGH3XXXXfw+Scep3AWJSVvf/Pd/JW/9Bc4cniduiypbY2SGiEUw9EQa2varQwpoCwrhBfkuWEw2Wfj1ZfYefbz7L36JIksERpGoUWSdZoYhJDE4EhUBK+xU1Zyq9VqJsdlCdFR1ZFYNcUVclqGYV1kc1Dy1Gv7nLkyIEaNRZGlmiACMVhChDRRGC1Z6CUcXzQcntMcmYNoB0zqwE67y1DOkcSSOqYEoUiU8Ovr68okyVNLq6sfFULEGJt2i5MnT4bXDbAQ4rdijJ++eHHj7x673vzM3ua5/MyFq/7w+pzClQgajvLZyzvsTSqEam4xLIHaR779rffwXW+7HjU8j5cJFSnoQFsF8rzLixd3+MJTLzIOilHpObdl6a0uEUKJLSuijxhj0akgx9DrJLTyhDQNVN6i8xxbGz777Auc3pYMvaYe77OUwvFjq7x85jUu7CZUWrM3GpCFnKwdue6aZf7Mm27n4vkdznzqq2Q6QaqUsYfXtit29s6xNy65+4bDrHY1JslIWhnGpLSQVGWBCiWJ8Cx0M1qpRklDtCW1dQgPkYCScjrBh9ILBlv7LPTabI7BjzKG+TpGOGQsm5hPlCRpK66uHxRLy8vlwsLCTwsh7DS7OyuamGlmeGea6b90CSE4efKTPsaY/J3/9kfe8trVmt94Ylv+8NsSMgQuRoyUBCHxWYpKOwSRQPRIBUmWEYUA4YhKUTmaYgCpybIcaS14hwyee+++jXtuvpHd/SEIwWeffIZf/ugnqSuQWoIMRBWRNhJC4NyW5V994Le5+8Qx3n7HDRxcniNUE4rBHsqkRJk0VALjsJUDmoUlbQTdbpf9/R18aMxX9AIlEmrhSLMUQSQESYzNNbjUKVIblDEQa2J0PPX8izz74ivkaU6nlzKqHGVZYWTkvje/kbm0BV6gs0hpCwJtomjhGSACJCSIJGM03KeqJwQsbaVAJgTTRY0nyGC5OiyIMpIpQ5CCtQXLe+86wFw3x6umMQ2VkKimKUFISe1LitEOectgXU5HSpyDSa1QUtBuZShgFBwyMRTOo2ONVAZtcmLI8D6SxBFvv2kZF+/klz/zAmOfIE2bC5v7oBOkrBFKY0WOrQOhHmFDxeEjh2m1U3xZohKDC5E3veE2RPwRzrx6huPHr+Gtb30LC3MLlKMxzjtMahB4hHMoH/AqobQlqZZkJmdnd4tPn/okT3z2MeL+BjesZKz3BTJoXFMGS11NIATqEDB5j7SziFQGay21rfC1RStFt9Ui4CknkwZHRqCqPUmaUqA5s7XLC69tM64NigqpgOhQElyMTQWgtywt9LnzSId7js8RgfFowMXNCRdHhvzaPkElVEGhQ1NSIrMu62srdHvdXxZClDFGJYTwX/d9i0B85JFHlBBiDPx329t7p9qt7H8cDrfecHFrEJbnc6G9FTIGqtGgOVRIRUDiyorbTtzEd7/zLbSzyCR4quE+yGYZM0jJK5tjfuETT3Nl3yFi00AodYNK00qSpoKy9JSlZOJSOow43G1j8pw6FqhgQUWePL3Jk+cqvM7oMEDHyMrqApt725y5uEtiVki0o64FpXMsa7j3tmOUwxFPv3KZubUlnKsIQRFtzX4VqPOMlzYdne4ARcbyahdjctCa4EOTya4c+5OSXrfNYi64UnvIOgRbEXxA0ERsooKoItaWSBGJ2TLpwdvwyRrGgtQCQUYEdGrozXfDrTfdpPr93t9fXl7+8vQ9mFUIzzQzvDPN9K2gX/qlX1Lvf/+D/umnP/fW8y+/esP+uA6fffqibCvLD77jJnCTZinIVQipyNKEKGKTpvWWcjwiyXOMMU3dbDNjbGpfgU67DTFQVyXORzrtnF6/T4yRdq/LlSsbfO5Lz1CUDcIrzTqgIUQoq4qt4YiPfeZxTp9+le9+97dx903HyNKEnZ1dhuU+iZIs9Dv4YBFR0m63mUyGpGnGpCgZTwoWFg0+xoZnO23WSozG+ebPqZTEOkcIBYk05FmG0ZLRaEhV1QTnGdVDgk7pdjocXpvn5htvYjQaoWSCNCCNJk/m8KLGxhJf7hKCa5rQ8hbKaIpqTGUt42KCDI40NXidsTuylAIIBf0k8APffjtvve4Ayg6JEYL1KG1IddJc+wPaGIajIWmSIKWcwvQjSIkPnsFwiDGSTrfXQPhj834gJW5KxwCBEOBi4G1vuI2dKuE3P/0VgsyRaZsYJc5WyGhJUk1iEurasdRe5O1vfDMygA/gCCAl7VaXd9//Heh3yYZnHALCRox8PR4TcMHjaouWmnZqCMFy5pWX+Z1Tn+fTv/NptrcukCrBUrtpwdsbG3rtlCTL6JgWLaPBV8i6wkhDdAEfPe1Op+En25raWpx1VMGTpintVgfnakJd44NgNK7Y2hsidUJL59TFiOAdZVDkSYYRnlwXHO6lXLukOJRaqtEAb1psjuHJcwOuhGVuv/0gMUw/7U1zV5ybm1NKyWJxcfFXpl+x33N6+OCDD/rptFdOp72fuXQh+4fD/a2/uj/Yo5vKYIOXe8MBtbWoLKWqKo6urfNX/uKPc7DrGWyeozO/SqI1RIcPHm8Njz/7HBeu7CFbc6gYSLOcylaE2uMFpFmGMZo8y4jRsSgDx1f7aBmIXhBVwvbY89WXLjGsHFbUtLOEuU6LpZUVzl24iPU5VTVAWEUrT8izIe/+M7eidIuPfeILnL4yZu3AIdIkwcWqObRJzbiOnLu0xcGu5K4jx0ikoS4mOCEIsSmtybKcAyuGfGS587p1Pv7Ey1RBoo3BC4uITTY4hECUAmsFnbk1brzlrWSdZawHrSNS64YGIyWtVsufOHFCZVn220cPH/0H01z1LMow08zwzjTTt4qeffZnRYzwy//uF+567fSrwvrgXZTy8y/v8u43lCwkzTTNB4FAELxAq4SgdPMkD812eYwSqRK0UqAU3gfqqp4uT3ligDTNsM5STMbEKOnlhj//ve/h0PI6z59+hTMXL7K1O0CohCggIjB5h7Td5eJ+wSO/+Tt02jl3XHuIQ60Wu8Mx+/t7jCYFUsimnEJpsqxFkmq2t7bY3LjK4sIKebuLtSWtPCPNsqYNTEqMMUg1rTZQGgiMRkOSPGcyHqOEpNVqUYyHECPj4T43fdubOHr0CLYOuACVr5oq3yRHmC4iXQBXUE0GyBjRxpBIhRCamAaEGjPevoJUioHXnLs6JKRd7NjTaVkOdkGUu6DAJA0Crp6WMcTYINqMSSiLalrvKynLEikledYwhKuyoKoqhI/k7S6JSaeT0IrRaIjQCq2b90mZFi2jWJ/vkIiARVA6gRGKdrtDXQ2J1ZAkb3HgwArf+57v48Q111GOSyKhiW8gUEIiwusTN4mWElQkxoAQCm0SIhLrJwRg//TjnDv9PL/0wV/juRcvIdMcpVvUQXBpv8ITuDqsIRYkaUI/32W13+LogSXytEGRpVoycY6iKIlAr9+nLAqCs5TDitJZYl02S21BIJRkb1SxNyqJaEJ0JEajdELtItbXtDLF8dVlVlLLWj8BAa9cLdgtR1zanfDSVs3yrTcR8gXi6wuVQpCmaThw4IBstdqfa7fbT8YYxX8MdTWd9vrppHEE/LVLr136yiCof+IZ51UIYWNvX5beEoclK/ML/KX3v5+bb7wJX+wTo8AOLtKZh7oYUNU1I6e5sjchzVvUoUFwKZ2Qa0UIzULf682BdZiQ6Mjhg4scP7pKZiAog3eely8OeHWzJOnMkYgE4cdMxiUXrlxlb0+A7JN1RiRkRDvkbW9ZYW0h5SOnnmVkO2RdqG0FISFG37ChpaGyliihsgFXN3SVxOjGwDo3pbhIMhlY7UruuH6dS8OSzz77GlKlGKXwzgMCKRVl7eksHOSWu95B3l6hcgKlQSg/bbIzZFkWjh8/rlZWVjZXVlZ+UghRz6IMM80M70wzfQtp+kD2Mcb+3/tbP/bje3ujKE0iE+8pJo7SCXQnJ40VWaqpZY5vzeNFgogCESKp0kipiFEQAsTYtGUJIVFa4bwj+CYLjAClNKmc1rl6y2K/zfd9x/3cX76Fs5cu8qu/8XG++tzLJFmzLZ9mLWzd/FkGVwec+sKTLHYzOtKTd7r0e3NUxZiqKvEhEidjksSQJDkHDx3mpedfZGd7k4PtFkUxASHJspwQmqlpXddEUZLmHYTWoMA7S1WWxBAoy5Kk3aPfn2N/OKbbynnLm+7Be09EkGYJRmiqumI8KVERlGojTBeTB0JdNNPFEAlR4WPEmISs1aFygo9+8ileePUisr9CYiJLc9DWmljVWGWammbRRE+CbyaWVTlulgG1xgdPlmbEGLG2oRBAJG+18ElCZV3z/iCpqpper9e8JyHgfSAEkNIwmlQ88eQzOBcoY03toCbSSnJuve4o3/aOt3DtddexvLROK5vHVc2CEaJBg4UQgIqIxegEKZtrZ6QiBsmoqNm6ss25C5fY3NzEYDm++ym2LpzheMvRvWmJiwPP1jAycgHvJRd2qqbAQCukdGRywtX9AVm/y4GFNlobYqLQcmrcVUPasM6TpjkraUIxGlDVlojCC83+sODK9ojKaWrnKYqCVEY0OUpBImuUShg7y/m6wBtNZQNXdkt2RiVF5bGqw/r6IUQI0896Y3jzPBeLi4ui3W4/Os3uKuA/eWX+ddNeIYT4V5cuXTrnxvrfjqvdtfOXrwSjjexkbf7yX/gR3vLGu/HOo7Ie3XlPpWrCZBstJU6VnD17gfObI4RJUD4CgfFkgpSBNDUopaemd8o+JrC0usj8why+2iaKhCBTXjx7hoE1yFSA96gomdQj9i8NSfU8nkCaC6iG3HxsnjfccoIvfellnj29TbqwRK/fhlATQ0OdIEAQgqzVYi6LLPS7SKUaVrSP04+RxoVAjAIRfIOrUwnGSLTRECV1VTeIMZWDzDh+w/Ucuf52kDmVl00jYWwiLDFGjDHh4MGD4siRI2W/33///Pz8mRlzd6aZ4Z1ppm85PdyEQstzS3b/3O1lVcckzWUWHM5HHv3kc7z3Lbdw7WKGcGNAUniHjAodJFornA8oDVKbJsYQAz5GlGwmMABBRHwEa11j1JTCEcnaXWIEX3vmWprbrj9EfOdbGeztcHl3F6Ei1WiPorS0Oz206fPyhS02d4Z0Vzrsbm+BbJBTUspmUqsUQkjK0tJqdWm1Wuzu7TK3ME/e6VFXNYP9faQSJKlETiMAIXgUBiki0miIEQnYqmZYbNPvdQBYWOhz7OhhnK2YlIG2VEgdSbXC5AkiRLz1CNdC4QlCUHtH1koIHkbjfYqiwLQXee70ZR57/CVsNNjhPn4ckAcWyVsdjLAEoaiqguAjPgq08bRa+RSvNZ1wTUq8axbvtG7MHjTmV0pJkqQgNFobymKCrROUUIQokUik0qikw8unN3nh/DZOtzFK0m4n2GLC6kKHn/ixP8/1x46QZTlVDVvDgohoan+laOpfp4ccKTUeTeUVw/2C7Z09Nrd3uXR5i3FhCS6glUCHguWqoC4Llns5c3OwMBc4c7ng4o5lohSlFZQe6gBKQqkSfCV49rUtLl3dZm2pz/r6Gt08Jc00ZVEwKUtqa4lAVBJhWtS2ZL+wbA7HbOyOOXd1SGEFJs3RxiC9pXK+mdJrTVlFXruyjyRybts1EYnQkEnq6FhcWGd+fonKN5NGAGNMWFpaklrrrYMHD34Q4OGHH/59TxCFEFEIEU+dOqUPHDjwkcHW1ruubrmP+CgOVUURvvfb3yXve8fbsHVTn4tIQWmkyXDKkHWX2Btv8qkvP8PYQdJuk0ePrytk0lT0lpMJYDFaYxKJkJp+4rnz+oNNaYbK2RhKPvnlF/nqq/ugM2Ksm++61OTtLrmI1JWDEKmLQFtUvPm2dQZbFY+/sIPNNbYYIEOk1U5IWilMC2yITcNh2wjWlvp05+dIW23KsmgiIUqhiUQCIkrwgqvbu1zdHpOYHBEkTigq6xFJl5tuezOLq0dxseEWCxWA0Py7UKRpFlZWVsQ111zD3NzcX19fXz/1uzPVM800M7wzzfQt4XcBRDzz+GN/c9kMYqoJVkjlhSZGx2deGbM/foa/8YN3s6Aj3o+pxpJg5sjaLfIkJUSJELrBIEmBnFICQmyazISYNn4hMUmzLGadJfjm+lJqg8ERnWV3b5dDK30e+N7v5JlXTjPY3ydvdbi8scurZy+wPfbsDi0XN65yw8F5WkRcEPjg0Gn6tUmzrWsikcQYDqyvc/rVV9jZ2uT65RWUzqmsx/lIWdWk0pDkKdZ5gvRoGYkh4KyFCO1Wi+giw9EYISWLc31aWYrRmiybTqori1QCKQxKKkyaE1ynafuKBUmWEuqaqrakiSHp9djYK/m1x77IvtX05+eo3JjSFSgNpfPkMhBCjXMVVemaDK4s0arJBNvaEeLrk9oK5yxpmjbXw4CtK2KMCATeezIlSVON902Tl4iKNEkJSLzSPHv6AsNgmNhAnkBmKrTxfP/3vofDq4uUw120s/ig8aGZ3EqhEFqjpoed2sLOoOS1C6+xtTdie2/IpGzwaEbnKNVGJhHva0wCX35pl8G5XVbm5+h3Ios5JMuGunac2y3RKsG5iPcWgsDGBDv0iFCyn8HFq0N6Fwfcdf0hbjp+kNFwgAiRPGsRgmNURS5v7bOxM+DyXsFeBTsTT1kGIgInHTLYZuFMGkJUjMeWiG/eJ2MobYAosFVJ8CVow8qha4hJB2vB0NxeZFkWDx06RKfT+aAQ4uofZooYY+T+++93MUYthHguxvjeEzfc/MRrLz6n3/yGu4IkSGM02iQEGwhSIJMETIuNnQGP/OrHeOaVs6SdPmVdUdYFiZYok6KiIMtbxNB8NnztSXTg3tuv487Dc0g/YLsU/OsPfpqnL1akWRchHN458M3tTO09USiUkShnSULk3W89wUo/5T98+KtsjB1mLsUEha4DWN1EnWQgMQolFLgKEwXtTJK2E4KMtLpdyrLCuYAQkiggyJwrO/s8f3aDURFRMmMwGtBq9zh+9CgHjp1A5cuUTiNlnA7S66Y8RiS0s044cOigvOnEidjr9H760KFD/3ZmdmeaGd6ZZvoW1EMPPSRFg0lafflX/4cfXeumrPaVvFhanNa0/Qiplnnt8pBPPfca9959HGMCuWwRhKAqS9IkpdVtE6KktjVOSBIl0T6AjCgz3bz2Fh8ingyTpCgpSbzHlTVCeoSMaGVQOiNvK05ce4Dja32qYkCSpWwNPL/wgY9w4cqrZGlC5RVVFGgRGtpC9Djn8C6gVDPVTIwhxsjC4iLD8YDt3W3293ZYWTlIMIZJiMSqRk5ZwEEZhJQImaCEQCPJk6YSV0vZmOLxkJW5HhqJtU2BQVTTK1gpp6YlENDEfAEZwY1rhLVIHTA+EkJTP/v4M0/zzNltatWiZQtaBFYWJXfetEJKgqs9wZXECKnOm8UzImVlMUnGZDIkN5LcGHykYbd68NOCjSxt4ZyjrivSFMrJAE9AC0WWGWoLZe2IQhJczbAYIZUgFwkCx2Qy4sT1B7j5hmPYuqSTZag0JZcZfSUpKk/hYGNnj+39Mdt7QwajprDBTiesSmlMkhNj01wXXNkcgEJEiYSL25HTFydkO5GDCzm3Huyy2K64bq3FoCgZ2ECiGyyej5HaBWob2CtgVEe0jOy6gqWFEYfWA8TmdUtSgxeSjcGA8/s1L7y2y5X9EqEzgo9E0XQLRu+JUwKGklN6RCKJoqlodt4hlUIqjRQ5dRFIOoKF1aPUIUHIISJqpJSx2+3KPM/d3NzcLwA8+uij4g/73RRCuBhPaSHEM1/5wmPvv2Z17YOHDxxERBeffuop8eQzz+FtASLiQ2Bnb8BLr7zK+QuXUVkXLTWJhsIqxmWNspFMeFy2QAIYXzOsLG88tsj33Hk9wg0ZmMgHP/Uir1wSJFkP54eoaEBk+FRQ+QJRerwVpB3N8UXBd95+kLe/4Xo+9vhZTu8X9Hod6spgZcpcusNdNx/k7FbB/l7ZlJMIgzBt0qxp17PBYq3EoNBZG2VrZACkZuItA+8ZA2lvgVCXzB84yPU33Earu4RHUYWA0B4CiCiQ0qCVptVq+2PHr1HHrzleLiws/OSBAwd+YUZkmGlmeGea6Vt1uPvwLeLkSdh57jfv1vVeu5+rcMORVXXl+U1kkoHqIMQAguA3P/cajz+3xeG1eY4fW+f2Ow7Q0gkoBTTLYp12Th0gOtcYvxBxrnmAaWKT561KlBANXspZhFAkSuGDx4U4XTJp6mCzxKBjyng0pJt1ecsbbmE0GpOmCUfWlxFEqtrhXACp0UqjFUghECJOl7kUVqYsrx+htJZLFy+SZm2yToduqhHKoHVC7SpawhArRx37pGlj6lvdHkKnTfuX0CghWJifQ2nFeDTEJBaVJNNWr+mUjmYpKEaBMikiaRF81SzuaBAhcHlnyCe/+Bw2ZNTFgOsPtnjnG25iqRU5ttoiiyVIgTc5xWiECBOUNpgsIziPaWnSNMFVVWN6YiBJGzMXQmOCjDFNK5pSDXe4KAlKo2UzSXQ+gjZok+FNzlx/nlidJ8sUdfC0s5z3vPXNrHR7CGmI6QLndis293bZHZQMRxN2h2N29kd4FCbNMDKdLpI1h40YwjRTzJRi0GzMC6Fiu51FYdrSBk10kvMb+00u++Acq13Pm6+d58pegYsCTM7GqGZjzyKionKWygsUHhdrzlzdR71yAeEsriwQSjG2llFh2dqZsLE/IaqMEOO0etkjokOgm2y080Tpp81/EmsdrrZ43Xy+K+tQqoVOFb3FFbpzS5S+KQMRQmCMiWtrazLLsicWFha+AIgHH3zwj5QRFeJ+d+qhh/Rdb77vly+ce/HP23L/f//FX31U/OKjjzKpa6FFoJxMSLIcISURQUha1MUErT1CCHq9HkIIRqMho3GFq/fpSMu8cdx+yxF++NvfQJ4PcUnOb33yRT771atkvSWCGDIuNcFBFkZQaxJtCJng+AG47841bji6RKuV8rGnXuC3n7qIzzqIOjIeTIim5MC1Lb7jHbfxoc+8wKXdIRpJWVUIpRjFnNc2JhxcDKwut1AuQnCgDFEEonco3abdP0x7IUH7mmvXllhYWAESrG9+XiUFMTTvo5SSNE1jv9/3N954o15bW9uam5v78fX19V+fTXZnmhnemWb6FtZjjz0rAIZ7V9/FaEscXOrGE0dXeOKFC0yqgsrkSG0JUrLncq5cqHnq3Fnmnj3HsafPcGh9lbvuupNrj1+DsxWD/QFzC30Orq6ilAACdT0hOEuuNEJIfPREb0mShDGOGDwt04Lao6RkbB0QkUKBaqD07VYgILnrpuMs9tp02jkHV3qkMqA6bSoL49GY4CdIqZBSYq0lBI9JDMILkiTh8IEDbG5dZbC/izIJQiVYUvbGkbm5HrnKMcJRlRNEbCbOhw6scOjAMtsvvILVCSoGjhw6TPAeicfbCdZbpNIkSYIx0wRiCMTgEUEQRYo07YZUoC0xRD7zxHM8+cpVyBZZ76f8uXe/gTuPLlAPN8GNESHigkZohTKa8d4QnXhkojGmqdFNk5TaB2rv8D5grUdpRWoSmJpu75tnvBQC7wPDSYUUCUki8RGMNkitSbXmHXfdwfbWHmcvXcSKlDvvehPHr72Ll87ssbk3Zq84w+bIMbEN7F8A2iQo3aWVppgkQREJ3hNiE2tpDkQQQohSypAkCXmey7m5ObGytChe+HQfGxVaJgihuLBd0MpbHF9QrPQUK70u0VsqEhLp2Nq32CCJUmG0wbuaSeF59fKAnYnDSIi+qSWufaAsaqraE00GUTZ/JhEQgWlzoGqmz81PQ/CA94DEpFlT8esd1kUQHotk+eANRJ02U/upkU/TNK6trdFqtT4ihHCnTp3S999/v/ujfkfvP3nSffnL/9IcOnLjL77w3FfWP//US/9ot/Ku0+/raD1Z0pnWbdMYxunD1Lsm6rI/GGG0Js1aJO0+fjLguoWUN950kDffeYJFPYZUc2bD86kvbzAKCbLaJRNgYg7GIQlMJglUcGANfvg9d3BzH6KAD372JT7whSsUzJEkhlRY5udauDDhzXdcy9FFw2JHgBZELTEEYvRsbA95STiWOoKsLei2U1yU1ORUMaGsU/ZGkou7mkodZOlwB7SmqgMCgRAKEac/t1BoY0jTzK+srMhbbrlF9/v9z7ZarZ9YX19/9tSpU1oI4Wa/8WeaGd6ZZvoW1eY/fy7GGNOvPvr33pQOd0hVIm67bo13nF/j009foogBaVsNdcFUtOcU3mfYqDm9MeGlyy/xxZcusr66gqsKtne26XdT3v/938+1R66h9jVJKlls5dTOEWqL0QpnK+IU0m9ri60mxAhGa5LEEHxAp4aqLohRkGWtxlRk0MnWKYuSuhijsoQoNVLrBkU1idSuWTASUtLtdIgRYu3A1bRSQ6/Xp/ICKzpsjdq8dnXM0CryfJ/1BcvRtT5ri21SI/G+pt9O+bPfcT+jnasMxiXf/q7v5k33vIGyLEikItK0d2mtqKsSayXpNAYRlUQoQe0sPniEdsggOXv2Eqc+9wwx7SJ8ya3HljhxdJnallTR4OqAChFChS0rpBD0+12stUyGQ5Qx2KpGN+NsjEiQKmKta7K0UhJpSBAAdV03E+AsIwme8WiEnp9rEGFCN4tnVFy3Ps9PPPidbA932SoSLgwyTj2/OwX9C6LQRJmitESJQAhTgFQMqOgxIoBopskKopQyaq1jkiSi3W7L+fl5NTc312DgpLy8MN8/n2TtuwLKhCiwSJzucHpjzGgimWsb1hdazKeatoKjSzkX9h2TzTHOQVQabTKiCjgX2dopIXiSNEErQxSSiQtEoYheTKemzQw+Sk2UijoEmiIP1SxS+kAAlBANoDUGlDJ0c4nGkvYWWFk7hg0N01kEgUpUnJubk0qp8dzc3C8D3Hfffd8wAsA99/ykPXXqlL751rv/8b/8V//TD168dP4dg/GeT5VWWukmImNrord471AyIWm1CFPCSFmWVHUNynD38UV+4gfewWrfEMo9ghM8/uIev/yJFxh4gWo1vG1b9hqMXlpTqRYu76An27z9hgWuWZRUk5JCtHjp0piYzJFaiS8LKilop5JMOfoZZLHgtuNrfPn5c8QYkEIhRWRSVJy5OiTJJd3DN7Kg+owryV6t2C5gvxbUlSLQQaoEHz3CeaQyTekEDblESokxOnR6fa655hq1trYW5ufn/5dDhw79LSFE8cgjj6hvxMFjpplmhnemmf4z1ddwZDCXBfum2gWkVrJjah64/xZOXHeID332Zc5csSglSKIFV5GmLWSSU7uIImFcB1567RJpYjBJhyvDIb/xO18g1p+j0++SJYL33vsObrn+GiaTIT56fFWhdbPcJRKBdXVz9R2aXwMxhKY6OEsZVRXehubqEkeqFWmrzaicUHtJqjV1UWDLAq0ETTRTImKTH9VKg3bYKlB7QWytMLYZV65GdqsKR5ugUqoqMrg44uzGHgeWOhw/tMbB1QWyKLjn9ttY7vcorOWGm24iyzKib5BeCIGMARECEgjOUfmG/4lSzRV52iEEB75mf3+H337sK1zcLmj35sjdLvfccgRcwIemSUuZFI0kWEe1PyRNNFI35jpN0qaIwllKW5OkLYRsogJ5q0WMkbqqcMGTZdnrZQiEGBAx0m1nFJNAMZ7Qm2+hdIqPgVFVYlTFXCbp9ZdIh13O7ZfUtFGmQW6J6CEGiLaZVk+nm0oqlBLRaB2USUnTVLTbbdnr9USv1yNJEoDdPM+/1Gq1Pqe1frxnzFdai4sbta1ei8T1YjwOViEhYT94diuQWyXLOxUHOop2phFJm8Mri2RpxqXNPfYmY0SSo5MUNTWnNRHrYVRMiEGQpClRBEQMxDiNV8gpyQOJtxVaRWSMSAdGqq8xxDSxiT4gmUsVh1fnmD92HaRtRlE0cYZgMMaE9fV1lef5F+fn57/6n2Lv/uFuYx4LIQT5X/2Vv/Hj5y+c/+Rv/MYH14QIwUUvY/AkxmBjpCoqlLRIH/DOobRmfn4B6xyT8ZC33XKEAz3FeDyklWZ85cwO/+ZXvsheodFpSiIVKmnjnKKqS1w9JvgRi/0R99w1x7vvOIwq97GdBb7w4j6nd8ckpgU0uf/gYTzep9+V9NspwdYcX13g5iNrPHVuglMdEiFYWu/S6vbRCwu8sLWK3EmpncSS4KXGa1CJpumki2hiE1VSzQ2OUjIarWOet+KhQwfVwUOHaLfbX+j1en93bW3tt6e/4+QsxjDTzPDONNNMAoj11ZcOKTek21+IYxvQjMl1yRtuWOTMlS1e3TmHEznSG/AQlIDENXnUIJBKEpXAOYsQEFXG2Ak2Lm+zLhN2ti6xe3WLB37w+9jevMTR9TUOry/jnAcRMUYRBVgfqFzV5H6txe7XdLptgmsTXaAsJoBsKlaDpN3pUweHkNDrtRmGplnLmIS8bajKiklRIKf54CRpUUvN5jhwucwoyREyNmzg4BrTqDW10Jze9pzdPMPhlS1OXHOA5bkON1x/AilqKmdxVUOWEFJNiyACtaumGeLmijwQ8HXAuYCWCmNaSOk4d+EKn//Ki4iki3dDbr5uhVuuP4qvSvx4hA4jbF1SuIgQmoXlNapiCKFpURMCjDHTA0KzVBV9pK4tnW4XKRUqUSRKNtNzW2OMaVBwUhCFo9dpgdQQQaLAGCohMSrDUeF9ZK+M1DEliyUxANOflSl6TKgkaK1iYlJa7baan18Q8/Nzam5qcKWU20mSvJDn+ReNMZ/v9/ufb7Va577+A5imKf/3n/6RMwtz3XXvbKzrEusDCIn34EkY7gauDCqMmJC1Igf6OWv9TkP72Nhlf1xTFA4pRXPoygwRQZ7kVJWjKMZNFjzROB+ABl/lqwpDzfpCl/lORqYb1mxVO7wQJFqhRUMciTKy1sm58ZpV9vMulyM0JysQQpPnOYuLi+R5/uvT75Xk98He/YPo5MmTYbp09crZ86/8xaosPv6hD30gpFkaEYjCBrI0p9XPcFVFWUwIPhCtxVpLluUs9HLWF3KEn2DShK1hxQcfe4aRmUcKiysdslIEpUBV1AY65Nx7wyJvurXDkVVNT3mEmOfxF/d49OOvslX0Uc4iY4JIU4wqUUZwcHWRfrdDWdakqeYNt98JKwafr5JKQaoVUqWEAOMoCFIh0iZbrYMljZroK6SMRCWR0qCUjsYQkzSJ3W5Xrayui5XVNVqt9otzvd4/WV1d/V+FEPahhx6SDz/8cJxxdmeaGd6ZZpoJHntYAmHz3FceNHKQ+FC5RGW6RDNyluBHXL/SYy03XB6By5o8n7Mj9J5FZxkmM82ClPcowNcVNkSuXt0EGQk4slaLi4MRP/frv8m5V89w7fIqP/Jnv4/rrz0IusIGBxbyvGkHc85REqnKCeWgMXV5lpOmBmtrxuNJ4yWCxUiJ9x4nJFmrw3h/l+AdgqS570SStFIcgo39lMt7hkGlcUqgdISoiL7huyJACUWSpjHJ2kEJ4s54X3zmq6flXLcllhZ6HFtt026ltPMUcKTGIIE6RkBO2a8CbXQTpRASQsC7CpNqzl3a5X//1VNsFBYhI4sJvO2uO9BCYl1FEL5ZcnOOutpvCBAhwfuA8JbEKKytKIsRrVabLE2bEgudUBfV1CRK8lYbpSR1vY8UctqOF9GpRivTYOSUISiDBYSLGC1w0mNixMRm4l0JQTI1uWrK803TNOR5Lvv9vpxfWGCu30cIQZbnl402L2VZejpJkt+Zn5//nSzLzv6uJisxrXPlZ37mZ/Q//af/tG6tLn/88HL2tqsXJzHmOaoOyGixUSJFBB2xKKJIsJPImXJAO6+JOkEnGVmQ1CFga0cxqVBKkrdytNEkLYNVTZ7VxUBUkpbR5EqQRM/K3BzXri+x0stopwKBh+CRQiClRiCxtiKqyHIrRWeGDbtAITVSjFGugzLEufk5JaXcWVpaeoRmZ/GPpb3rwQcf9KdOndLHDl/3iU9+8hM/de78+X/2/AvPOBGCDnWFVBKjFUnewiQJ3lmKYoQtJ6QSohtiVYuY90nthCeefZnnzu0gkwVSoXCiRGqHj5qqlsy3Aj/y9oPcf8sS9ZSGMigkH336Ah/50nkK2yNVEisrrJWEIhKzwMFe5LvvuY7VuZQrW1uceXWIWbmZ5f4KI9HFqxIfBN4pomgOrUr4Jl8dm4pqhEApg9YyKq1DkmR0u121tLQklpeX0Fq7Tqf7eKfX+7n11dVfEkLsAjzyyCPqwQcf9CdPnpz9jp9pZnhnmmkmePj+kyHGaC7+zr/43nLzNaKIwuTLeBvQuk0QgltuOMp3jgO/9smn2CkqhOrQ7swTrGI0HjK908aYpvCgriqss4yGQ4SAc6+9RquVIZVib3+MjYqnXznLr3z0Y/yNv/qjtFXD+nWiKUmAJpPX6XZJjKacjHHOMRqPMMYAgnx6TW+tpa5rtNYEFxA6o718gHoyJARLmmaotMXYac5ctWwOA7VIcEaDtEgREBggIqXCGBPb7XY4dOiQOnDokNJKM9zf5fLli2xvXvWnz22K02c2ZGIURw6vsb46R68b6HZyFIo8STHQPLABiDjRLG7JmHBla5ef/3e/wpPPncd02sR6wLvf9hZOHDlAPd4lCNWQDqbRBGcLvHdsbV8lVRItmyW0Xq+Hc46iKKisRUlF1k1JkgStDTbCeDyh3c6bLGuWNIgwEahri1SRLO+ikhZBJbioINKg44IFCT4IytISSQlRIIXAmJSlpSWuueYa2ev10FpfTNP06U6n85jW+isrKytPCiE2fvfnbGpwxcMPPxxPnjwZXr9i/pf/8ickEN922zHVuXCAj126wr6LKJUjhSaRgar2TCaOSVXTa+VkiaTwMNgdEZuWC6IQCCFJkuZg4JxlNClQugYEyiQkeUKuHB3tWO4IFrtt1pYOsNBN6ahAJh1GeHx0U5xbhhCq4RwHg0okuYxMRCSQEIVB4hEiohMVDqyvq3a7+5l2u33hjyPO8PW6//773UMP3avvvfedP/v//rmfvWOwv/9fb25e9FknUSJAXXtcvYPSCqTEJAlZmlEVNSeOHuHooaN4N0E7kFGTCMFkvEdMUmI239x2jLa4YbnFe+85wG3HOgzGI9qZ4cJ2zaOfO8dT5yuGQ0kUFWlLkGRAIiEYhBvwtruu5Q03rZGkllc2K37xw09w4i44eM1qg+yLARmbaAKyyXwDSCWjUioqpWKaprTbbdXv90W/31fz8/MAvt1uP5Pn+Se63e4HFhYWPv/6az1ttAuzCMNMM8M700wzfU2vT0Eerq/e/uJLr9wSN0fxyMF55ermGjTPWthYgyz4tjuXWZ1/I59+dpOvnNmmqhIwGa1+H2JAG421jtFwRJKkmDRFCLDWIoSgKGq8txid0mn1GEfBK1cuc+bSFW49toara7RJAfDeTY2sQxAxaYrU+mt///WGNmBqgBsTKKVCaIVMmwrSuqwZ14qru56LOxX7tgNaEiWE6JrN+qARsjHreZ77lZUVdcMNN6gsy650+r2fl5Kr/V733oXFxXe6ynYuXrrMxStbfjweiadeviSfeeUcaaZo54aWlsz3e6ytLNPKUlItm9dABLQydDs9PvvE01zZG7Cwvsbu9hb3nLied7/tDbT8kLGWxGyOyleU4x067RylE0KIZIkkUQKloKoak/865ktKifO+Kbdonvq0Wm2KukQRG1McA0oqpDGYRONcIESBkIooFYlOiEHgYiTGAFFRoxlX5XTSKZFSkGVpOHr0qDx8+PBX+/3+f7u4uPgVIcTm72VwH330UfHAAw9E4P/0Wvlu7gbgyMp8Zq89zKuvXmH/0jahKkmMwgnfYNVcRuoTEBobGwSd0hnW1kDzZ5bSI6RGJQk6SXG+iddkaTOB72dwzXKHw3Oa5W5Gt9VGEsAXaOdIDIgYCdE1/74kaTLkuWmW2IKDGLCig49i2gCmQTqyvE2/P0en0/oof0xxhv+/w+rDj/nnnntQ/fiP/vW/+dILL737wx955ag0aZDSyGASlPA4WxJ8aPL3Cjq9jPf/2e9hZb5HtTfCO8/KQpuVtuCKcLgocONAWzjuvm6Rb7/7IMc7Y8pqTI1GB89jT13ms2cqWtky7ZZlXA8JwhNtRMbmO9vJE6452Ee6HWwl2NirubAD5bOv0Fp7I6bbRtBk21OToIwKUsqYJInM81z0+z0xNzdPp9NBKUWSJFfSNH02TdOPtVqtjy0tLT0thKi+7vM2M7ozzQzvTDPN9B/X4198qvPzHzols8nZ+BPft4AOk6bb3kaQEiEdiR9x+zWLrB48zuBDn+XpC3vQFqStFmpaG2zLGhcg1hatITEaYzTee6qqbIypK0EoklabiSv5t//+EX7ovd/OnSduwPmGGWqSlFxriqKgrixKSZCQJQlhOtF13jcRCqVI0hTvAyH4ZvveVkids18Lnr8wZKvK8LqPNh6EQ8aIQiCDQckEnak4Pz8Xrr/+erWwsFDOz8//m06n84/m5+fPTF+if7S/v3/j3t74z2Xt7o8dvfbQdedeO8eVy2nY2x/EqqjlZOSEizXx4hDx7DkSJdCqqdqNUaKkYnVtkcJLlg+skLQF1x5Z4c9++5+hlUTCsCLRCrIMY1vsDjZxzpOmOa62pKnCaAGxQYFVVfU1wxtpsGOToiBEiWPC2sIicYp+IzaLS1FGhGhyG1JpXARnA8SA9JYoFNqkGDWNZkRDHeqmJpr4OnZL9Pt9er3e31taWvro1GwIQD766KM88MADQQjB73e6efdPzAd+Elprhz6759O/Oa6C7LUyeh3PStewV465sj1GmpRO1sYRKaoCFwTFZII2TVWy1grvLM43OW+BIE0Uc62UVAXmksi16z2uP7TIUjdBAlFmVMUYVzeHH+chSVOEbCpwXVUhYiDPMwKaEAVOwSh2qKKelmZIpHKx2+0rKeWk2+1+nD/GOMPXSwgRH3nkEYQQ469+9Qs/s7O/8Wuf/NRvu163J2JUQqdddNbGTyZINyYJBT/yvu/ljhNHcOUuJlPs7+1xYDnjnhNLfPnMNr4O3LSSc8vBeY4spxD22RrUiKxHnhpeuDTic2cqqiqi6qvIJKHdVVgP0TatfdZXZD3JobU5UlkSEE0JjTZs7Q65cvUix+eWCV7SarVZWlxk/cABOZ3eIoSo0jS9kOf5k8aYJzudzieSJDnd6XQu/+4D+9cdqGZGd6aZ4Z1pppl+by0/2/B3n3nxhe/YmXj2Ltf+tUsDfXw9J4iaygsW5pYp7JhJ6QjVhPWlRb7nnXez+6uf4uJgmxDGtPI2CGi3DfniPEopzm1cxbmGkJAkCUnSRBDKoqAoxiiXkGUp5zd2+MUPf4z19XXW5jrNEhsCrQ3tdoe81cY5y3g4aCijQnyNmSqEJIRAVTWRBikVPgR8THjlyojTGxMK2SUkbQQBEUtEaNidSmh0ktLpdP2BIwfUddddo9rtzsd6vd7fXVpa+vzXTY0QQoR+v/8i8P+MMf7TjY1Xf6qVXftfHT546PjO9j4XL20w2B+GcV1E66z01grvHX6KuiJqhBe8fPYqvY7kyOFr2MkUR9eWWF5coBhvIqNCEHCTEYZAp9Ohdo5Oq42tS1w1QYmGvRtCIM+b1jJra6raEUNAJxqhEgbjAuc9ztYU5ZjUaHSa4CMgZWPUJKAUQeqmXMNbvI/4CNo7VJIwmQQK20Q9iBEhRGy320IIMVxaWnpqajiYmo0/pOF4IAK01t/+1Hb1c+L5sxtCtiSrixnHV9po0+bK/JizV4Zc2t0iioxOnlPZQOFLvLOEGLExEIUgTROEsyRa084U8zlcf3iFEwfnWeymhOBIW1mTAY+RpNUmMQrpHcFW6KwFQDEakBmNi4K9oiKgiCKlsHCpTKjShCgbT6tUjP3ekjAmOdPtdl8/JMU/ie/wgw8+6B955BH1hje89dd/9dcf/fuTUfF/e/rpx51StS7rklbe4siBA7zhxHXcdv0Bbj5+iKIaYkyCTNtEIdGh4N67r+Xg6jJYy5G+oqNq6mqAQ1CRIiycuTrgV75wjv26w1xOg0BTlhgE0ickOiOGCcoOuOv4ARZailgLYpJR1DV5nmMFXDz/CseuvREjc7K8HY9fe61YWV5+rtVq/W/GmBezLDvX7/dfFEKMfo+bA/X6gWJmcmeaGd6ZZprpP6lmKid8fDgmf//v/PR3Da5eQgkpL17e59ihHtaNSXVKRFKVDpOvkLQlUVfcfce1tOZWubQ/Yq7TppVlKKVRWtFqtWi32vzcr/wWn33iaZytEKR4b4lITKJRRmHrwHhvRLfX5cqg4FNfeoI//13vwkfwPjCZFHQ6HXzwSK0bEkKkmTw7N8V9CUKM1HUNgHMOYTqc2ah58XJNbZYQUpP6Ci0CNRlSaJTWpHka5pd63HTiBtVvzV1cWFj4B2tra/9CCOEfeeQR9eyzz/4fHqivZ1CFEAPgf4wx/ourly9/X7fX/5G5xbm3Omc7w/0BVzeusru/H8qiii40jFrnrQgxChkzUVY1CSnHD9zE6oLEOwc6JeoW2o/RocSVE0LwzSJgDGStnMKWOOsIYQpJEK/3uYkpngmss7SzNlkWmYxGCCKuriB6tFLoJG1M7hTZprRBmoQoBNoYhFZNFbKvCDEyqTzWgzTTbKWUsdfriTRNXwEuP/jgg3463f1D6+GHpz8EWOvljg1yIXoZ98aVGExKrl1O6K3mzPcSelfHnL4wZmxVg81qJUQpKSpHZS1Z3iICrSyjlRlMLLju0Cp3Xn+QpV4OQB1Bt9toLzDBNoUcSmMk1LYkOItMND4EXBRU1jNxnnEdmVSRVy9tYhe6tK7JCNSIKJFCxU5njiQxLwshyoceekj+SZIBHnzwQQ/I73nv+/77f/e//dzi6nz/J6p6J6z0O3J1aY21tQOsLi2RCM9uMaFlEnCRRPVYXDzE3pVXWepmLBxTbG1cxkvPMIKLilyn9JSnDJLfevwCLw8y2kyQJsNn8wg3oawtMkSkKlmcd7zn3Sd45+1rtGKB0jlbQ88rl3cgz2kFx2D3KuPxLt1+hxBi6Ha7qtfr/cP19fWf+/qf66GHHpK33HKLAL7+5mBmcmeaGd6ZZprp96/HHntM3X8/bu/Si++8fPrFe668tuXbS/Pqhcsjbqs8xlvyPGM8GOCrbdrLXaLuIJIMnfa489bD3GVSJE1LFQJ8iLz+lP/R972XN99xE6NJwebukE9//nEubu4gTEqiU7QEk2mcq6ij5dQXvszK8hJvvesOuolGKUmUAmcjiTbknS62rlFSUJcOV03QSmNEC20iQVXotMWZDc8LG5ZoOmgRiaEGJfAotNIkSRp7vV44fs1xtba2Qm+u84v9pfX/fj7PzzClB/xeD9WvW4ppWPfNNvjPAz8/GAxuHg73v72Ym3vX0uLyO6x389Y6yrJkMpmwPxowGuzjah9DlKhQxNXVNqtdL6OdEKNGqhSiAxmRWQ8ZIyaMcOM9hIzoPEEERbA11tU4ZwkhEEJsXgetGlqsKxDBUuxvkqQJrTwlxGYk5ryHWDUT7rwPWY/KCXxRItIcITUCgdcJCkEdU6wSaGoQGilVbLfbJElyWQhRfyOM3cmTTdeZEOLsL/3zh19YXV5629jWYeRKtT1xHCWllwQOL/W59cgKz65P+Nxzl7i0PcF7RdQZUmf0MoEQlmERCCFF+RG9Fqwv9klEwDpL7T1GJwjvSU1CYloM9naoJyNUKkFGyiBRqs/lYsLe1QGlDQyKmkHhKGzk6u6Yw21FhxQVC0RM0LIX2x2JMeZyY+IfFn/SdIAYY3zwwQfVn/8LP/rTN1y/fq+hulGU42DrWtbW4azHywDBEJ0kqICSkGR9RNom+BHZ4iLtGAn1BHxgrxzgSNi18OWXNrg4CGgpCNEQajByglfQ7c7jfU2oR/zQO67nnTdnhFTgMeikpNwJXN0oGdeajvQMi4LB7i693kHKsqQoC6qqOvrII4+om2++Wd1yyy2O/0jue6aZZoZ3pplm+oMYXgA+8lu/sXjm7JmYpq04mUx4+dyYre0DHFtMEMCoqGj150BLfIhkpotUCSFG3GSC8wGlzbRUQBIEeO9ZyHPuvfsulElwUXL3zbfw9Isv8+SzL/HKa+eQWmN9IAJpkjKpI//ulz/M2TPneeC7v5PlxT5VXaG1mi6kSZQxiAjtTpeiEBAtIjbTXeQ857cLnj+/TRBz04rVBi3VTJYTWq1WOHTokLzmmmtUu936Yrfb+wdra2u/PDUMry+9/EcfslO8lv864xt6vd5zwHPA/6soiuPD4fDNRVUdt1V1wlp7vLLVAVfVx2KM0qNJlRNJvY0st/D45moYjfPgnUdLjU5zfDkieIeKr5OafHMVrUXTpKUU1tXU9YQ0TUmSFO8s3tUEH4neYbotpNREIMQwhUfExvyGhvGbZhpEk0lFgQsRo6CsPCFKmFbWThf7SJLkeYDXp29/VD3wAOIDH4Aky1+ROr7NFQXSSLYGjs1xpLvSIYbIQlty+5EeqfI8fnqPCzs1W4OC2guUzMkyw4L0yFiz3M+586YjLPZbdDot2p0WRVmRGIOUAqY0C+88Qkh2xoHXLu+xX2xh4yUuXh0yriXORyoHdQCpEqLskrU70HTOIaTE6ExkmUEp9eL0uyX+pL/PQogYGzREvXPl9AObG5efsN4pWxTRhyCEbKb6UUAtDDFYRHCYtENncY3x/mXqSpCaOWKUeFmQL8xxaWfAhx47zekNEEm7OUQaQQieiELHGuHGECp+8K3rvOnaDvuDLfL5NiLL8IzxQeKsBy+ogwMCo+F+swBoK/b39liYm7/3gQce+H8IISx/QnGQmWaaGd6ZZvoW0HPPnYwA569c+f69shSdhXlR2wFXRyXPn93l+tVD2HKEUpq8s4RQKanOGwQUAuc9aZ4zl7UYjSc415Q9CAQmMUgU3jl8PSJGuO3aI9x2w3HeevttPPqrH+bzzz5DLQRKJOAEUWkqAR//zBdYWlrg+9/zLryzxBiJQiKne0AxglKSTmcOV4+x9S6IOV67BM9cHFPJHCVozNuULpAkCXNzc/7GG29UKysrm/1+/x8cPHjwnwshyhijePjhh8Uf9Kr0deM7NcuvEwmCEOIMcOZ3Td/6u7u7x4T3CyNrFxNFSwz0f00l37F5uQgqplILjxQtbHQEX4CAqDXBShQQncP7iEzAB0+aZ3gfyFWCrSrKYkxVVShlSNKUtJ1iraWYFOTtDk18V6GNIUTRvJo+EEQgMTlIw2RSEmmm9D4KJmVNJCFOF9aSJCHLMpRSTzVG9YFvyGfxr9/8kHg0nqQYjz+RdVp/qd69EiFnZyR4/PQue2Xg2uWcZTsiSyTH5qF75wGGPuP0+R0u7xXULmK0pJtJluc6HFpbpp0rZKxJUzWlTMimEU4pyrJEaoVREm9Szu2XPH/Vs7E3wVlPHT1RKbQ2oCUyQvAW6z2BBoPW7AwKsiyVUqjYbqfPAtx3331/KoZNCBFijEoI8fSrLz71U2kS/heH8+VoLINzQoiGyuGQBKVw0VHFmiTr0o2W6EaMxISYdXn5lSGvXB7x7KtbvLqT4NM2IjSJXnAEnRCjAR+pJgPuuXGe77y1h/A76P4iaZrjCUQUbloBbCQYbUAKdrauEr0lCCW3trdZX127C1gFLk1vWWbT3ZlmhnemmWb6o+lrdcIxzv/MX33fnxlO9sjVnMhMxiRJefnCLsPb1+nJikQqRDHA5ylJJyeo6SRQgHOBGEEr3UzNgNrWSCeQSYY0GhEgek9RjUBKjh9a4Yd/8HtZPbLGRz71WYoqElzEOofKDNKknLl4hTpAonRDJZj+b1oKNzVyTTbVtDuc36h47mxJaToE4Zt6XykBSJKE+fl5f8cdd6ilpaXPLS8v/1i/33/p9anu1Oj+kQzK1z+cp+1O4rHHHhObm5vxwQcf9EKIfeDJr/9ntl97Zr3XXnjHYPuy97GWdVGTSUGSpNRVBUrjAjgbiS6QJQnRNDnluq4JMSIQaJ3T7SaI6CjLGhebBT7nLFprBBC8p6gqAoJ2u4NOEpRWOCGw1jWHlbSZ6AsgIKkdjEtLFE1drBAiGpMo733M8/wywKOPPvqN+UDedx+cPMmb3n5v/aXPfTyoy+eFNgmDMrBbw8Zoh/ObCceWc46tdOi1NPOJZS3PObJ4jGEVcSESg0eKSCvPMElz4MrzOdI0pfauOaQlSZNXFgKpFGmWc+7cRV5+bZurQ8vQaYgKFy0+eEywKKEaGoP2CCIBSUSCkAgpY5qlIsQ4TNP26xSBP7UJZfO9PqWFuP1fnj/95YMra0f/7taVC7aajEzwASGbA5QQDikUyBxlIpPJhPNXL7M9GBJp8+EvnuXZMztM6JHnOTpWCOuRwhJ8wDowyuGVZHW1x/vefoxeOzIJOZqAD7apslaaiYfSepTSSCnRQjDY3aIsRmTdTOzu7QXn/dyVK1feATwy/RjONNPM8M4000x/ND388MONc6Ra6vm9NVOMkKkUIRQkwTOXzaOlQGcJSZYDEqkSPLLJcmoD0hBCYDgcorSeGsxmmhpCg8lyoakONdqAckQpEcDa8jw/8F3voXaBD/3mx0jSNkrIryHHNnZ2GRYlq52U4CxCKqqyQEiJFhLvAzFatMm4si946rUrVGkHAago/g9mt9fr+VtvvVUtLy9/cmlp6X39fn/71KlT+r777vN/HAswJ0+eDL87vzmNP4jpFFgCYbBx9pN7O5ejVkKbRFN5x3g8QIQS4WqUiIAmSoULoWHqaoPUEhk0dVkSggARSY1CK0W320YISWUtZTEhy3KkVETXGD3nI3VVU1tHotq0uglRiq8r8KgwWiKTFBdlw+QVEiEkUkjyPENrPUzT9NJ0wvsNMXb33XefB7j2rnf+ZtL5ZyOC6RFC1KkRAkEZPGd2HLtlwZnNCdccWOKa1Q6j7U2CGrO0coC1xS6tTDEZjSjLEo0gyRKSNAWhMKkhILDOkWYZSje4vCTPqZxjMtpHuIgMEtvgLNCxWe5yIeAIKCFI8zZZ1moYxkKgpIxpmgql5X6n09n+0za801fUnzp1Sh++9p6/d/HMU0fWDxz70a0r511dFdrFgFYSo1NiSDi3cYGnv/JlXn3hWV45u8mojEgNtff41CCpidGhhEQlKVppIhFlNcqPSXTF97/1Dm5cz1GpgaioRptUNpKkCSJpcXlnQGGhkpa6KtEKvBsy3Nsh6y0ynkxiURSUZflu4JFv2EFqpplmhnemmb7FDe9998mTJ0+G3Sc/8Z7ve8u10W885c5veNPrLXPDoRa3Hl7E4BBpi9q0gZw86xCEaB52QiKiREn5NRZs85SPKKVQSqFjkxuN1mKjQ2pDq9Wlrku0sOQW7j5xC49/6Uk2x2O0ltRFiTaaq9tbvHb+Auu33EDAIYRETw2KkKCUot/vMCwjz7yywzB2EUlE1wUqGIJqiiS63a6/5ZZb1MrKytPXXHPN+4QQ29OprvsTnrp9jcs6zVmG/Qund2xdC4LD27ohKciIRFJWJdZbpFCoJCPTKcV4gK1KpBQY0/BLY5SEIAje451raBYiYpRGiCbnG0IkSTRaa0za1OSW1n6NYayCeB370CwKxoD1jqIKOK9ASGJDx4hZlgljzLDT6Vz4Rho7IUR84IEHFLCfZP1PCJIfcLYM0USlgifaQCkU2yi2hzUb+xu8fHmIc47K7jLfH3BkfZ4T1x2mn0iyLGsOSdaRCo02KT4GkjQhhiZ3myQJZVkiEKyur3Nd6cg29rg6KNkvAiYRKGFR2mB0RgwRV9eodkbW7hBiE/0QovnvGaP3gK1vhu/3NM/rY3xIwm1/7crpr962vLxy5+7utnfBqf39IZ/44he4srXJq+fOsXF5g7oqCc4gRITaNoul3mGmDYq2jowDCA2pBikd/Zbhh99xLX/mxhYhRnCOXEPpPMZ4dHSMq4rXrmxRBUiyFBFsU4jhHLu7O6wcAWdrsb+/z+Li4h1CCF6nf/yuOuqZZpoZ3plmmukPaHgfeyzEGMWVL/7cD2X1JfH9b75dOlmgdIqabvJLGQgOhBLILEFlOQFDFGpa5SvQSiO0RqrmijhG8DHifQDhSLMUjKSqLDY4irLEugKjFa085cT1x/nLf+H9fPhjH+O5l05j0oy01aEuS14+fY433Xw9Knp8EAhtmixrtEijmKgOT5w7z35RY5KUYJuncVTNctXrk90DBw68sLy8/ANfZ3a/KbBGen5tbLefHyBjb7S3E+1oIKKbMD/fY7JvqYohWisQgiA0mBbBj5Ex4m1sSiqkoHQVUWpiFHgfkEKitWjiIM1aHYiArSoCFqnNdPFNo6SmqkpEolBG4EVAS02CY8caxt6QiApUU/ua5y201heB4Tf69bj55qtCCBH/zT/+H0YvPZWyt1HHEEDLGqU0mTZY5xEo9ic1w0lJq9WitgX7xYjtgeX89oR33H6Mw4s9siwhCX66TCkoJwVKSVqthrOrdXMIECKQZ5EbVjvcsNxmWHnObmwRhKSTJk27XJqSpxkEy45vM1SROnikako8EpOglaqkVO6b5TvemN5HpBCi2Ln04t9UUn0yLce+2N6KH/y1XxOf/uKXqZ1FKgUhYnRGlkNwFdXEU1Y1ShsEkSg9qgWpj3gXiL5Z4rthvcXd1y2gjEAbQVHXmKyF6a8gwwgTSoLrcGFjyLh0pKIkSxMSleHjLnvDDYSXgBU7Ozusr6+f2NnZOT4tfBHMltdm+i9ccvYSzDTTH69OnjwZhZBx9+qZfjuDdqZEbipMaJqlBKB1QqJTpJAYrac1tI25VVoDTQVr8J4YmyxvnOZthZA4V1NMxvgQMEmz3a+1av5/QIwBoyR33X4zP/ljf4H73/6WpiBBaoiCyaRoWKjeY+sa7zxSCoSQCJNz5tIu56+M0SZDhICiYfUqo+h2e/6WW25Rhw4derHf73//3Nzcq/9nuLE/BSMSIoh2u3MxOPdiYgxaEWL01NZSuwBSIZVESAEhYq2j0+nR7nQbGoM2OOcYj4bE6JBKNtf0sinkqOsaay3eNe9P8O5r7F7nHM5ZpJAIBEo2k3rvPXVdU1Y1EBBSE4RpqndFRCoVu90OWuvTQogwRZJ9Aw3JfQAsry2fNYnBKEGiFTppUflIUZQopRtzr1OilIyqMXW0jKqKCsnOqGB3MKKsLT6EhlUs4nTJsY1SCjfFxUkpaLfbmMTQ6bRZ6OR0dGCtq7nzhsPcde0adx1f4Y6jy9y41uXapZSb1ztcf2gRLRWE8HrmOSotkVLY2CAwvmkmk0I86OMjj6iFAzf+zt64+lv9xRX17PPP+S8+8VWcVLT787S6fUzWYjAuGI8nVHWNR2CyFiIxeBGwXiPpkMmElEAaJ+RyxOF+xI132Zk4gmnj0URX0jUaiUaaDld2PRt7Bd25ebRWOGepKo/3jslkQG1LYpRif38/eu+7RVHcDfDoo4/OcrwzzQzvTDPN9IfXQw89JCMQN88eiFW56usyRlkLoRPyVpc0y1E6QSrdbKlnLXTexoUm1yiEREqFkM3STqTBkDnn8N4TQgDRbGNLIb+2ZCWZTsqyNnnWQSmFiJ5YFazOdXnf976X1fk5qtEewtfkabMIp3SCEBLvHd45hEwYloLTZzcQMiViQJjp9r2g3W6HG2+8QR04cODM0tLSe1dWVl6aTna/aba+H33kEQkRSZzE4IkElBLEEKhdU7QhlW4mm1lGcB4tJVo1Bg4xHd5KSfSR8WiEEGCMRiqJlAKpmhY66xxlWU3b1RTGGJRUhNAs/xE9gkCiNXmWobQCFM161utrbKCkjM3VvTkLX8uBf8N0yy23RIDFudWP9npLxFiKTDaFBkoarI3sDwompSeIFIxGZhqvNXWEnf0hlXVUVYXRCilFUyoRmR4AHFmWgZi+btO/7z0ok5HkOVmagK1oqcBi29DWlk7i6SQeFUuEGyMJBNFM3gUgZFPaEYW6Cl/La3/TSEyb2I5e+8Z/5GL+P5tWXw9HQxdszXg0JMSIyVLmlhbpdbscWF0jSxOiaD4BUkm0D/j9fXI35vYj87z9xArvu/d63nzntQwmIwZ7V3FlQaINEcW4VLxw3nLq6X1+8aNPsj10aBHJjcJohaf5HttySFUOQUjKsgxVVVFV1b3wjSOAzDTTN7NmkYaZZvpj1MP33SfFyZNu9+pL70nDYGl7e9srkymdp00sQUSUMSiTEqUGZUAZjMmJSuOmadQGyhARgimeKSKkQDbATyQQpniwGKEqS4JvmsOMMYgp2SHGSKgKFjotvvc73smvf+SjTIqCG649TqQxbkpKZIzIGKi95PT5bfZLiZCGgGwMoIQ8z8ORI0c5dOjQ3tzc3F+cm5t79dSpU/pPOrP7+1Wetau62qMuK5yzKC0RArKsRT0eQpQkqWE0GFAWBUrEJpdbWUQIGCnxIjYTeGtx3iOEQCemMXsNQhchoK4qdJQkeUaMAqkMk8mISVmjSMFqJBI9LRGxPhIQ0/c5oJQSAFrr838cr8UDDz4QAN7+nh966jMf+9DlwaUX1kwIsfSITGuMEAzGJUomRO9wLpIog0lStFIYIjJEWlmriYEECCFQliVJmgEN4ULr5hHjvcf7JpbgfSDEQJ5nSBylLUGnCNPUYgvRmD5chXNNiUmc3rgbpWKW5RilXkfRfdNNJh944IFw6tQpvbB+/d85ct3N9/5f/tpfvWPz6pXw2sWL8urVDeracvs9b+COEzcyP9fjdz71GX7jN34NW07ItOK2axY5vrrC+lKf4wcW0b6kk8LcyjpXNhRh/wJhsInuH+QLL+/x2198hQtXx4xrz8BCkAlJGCJFQOoM0gS8o5cETBwSwwK1tQwG+ywtLd0+HZPPsGQzzQzvTDPN9EfQ5maMMeqLn/pXDxY7Z2KmWpQuQFDE4EgSQ5KkRARRJURpmqttoYhIpNIgJcQ4LYRojK4QzeVMFDT83WkHrpCKxJjpMpvGVxXBeYSWRKnptjsE5xiPC976hju47vhRnA8cObSOr8ZMyoZOoKSACGUduXB1RFBtFJGIR8qmWGJhYSneeNMJ1cpb/9fV1dXPxBi/Kc3uA8vLAsD5+B/SrPcd2phY1CXeFowHjvluF5VkOFtTFA0bt5xMGp9gLXI65Q2xKU1QUhClILpAjOJrtcRiOoXUxqBN1mDOnEMoRQS0VnS7LWTwxOARzcgSD5TWEZhGAoRAayOVUiRJcu6PZRKJiI888IASQuz/+3/8tz8Sbjz649XOnvNR6XFZUVrBXioYVU1jmqsjziuiUeRZl7aBa9b7LC/2m1IUWzcxDinR2kwpFHVzsyAlwb+e74UqQgCCEOgkpW2ayITzkVhHhAKpE5TUuGDwDdgLIUDJZqlLmmQAfzqlE//J11aIGONDQYj7hzHG77z2wOrnq8ne4c2tzbC7uymrYsTywiJ5opEK/tz3vIuD84rnnvgS/TzhjSeWOLpsmkNsPaYajii2C6JQ9OcWGVVDJjHjK1+9wL//xIuc3Q8knS5KJugMTKgJrsYHQVQBREB7OLbaYalt2XcVUUsxGAwoy/KaGOOyEGJztrg208zwzjTTTH8ofR1/t7175fSbh7vnRe4XpUpSsqyHDCVKGWIEoSQmyxBZCy8EnoaOEIXCTzm8QgpCCAgCMTbsWzklBISp4ZVSUVUVQgiyrMmMWmvJkjZCR9ApRue0kdi64vDaGkmeEbylcop2p0sIgfFwiBGS8QRGFQSlEXGMFBKpBN1ux99y4mbVSvN/duzYsX/zp0Fj+IOq9ky0atBv7XYLW9SUk4JtWzU50WZAS6JNYxi8I8ZACKCFoKodQklqYkN6AIxRWOt43SfESDPx9J4YG+6uxiCEwvtAUZWkWiDQRAJRgxSGqnJEmomzAJRWrxc3TOAbyOD9Ou2+e17yKOHEDdd9cf+17MeGY0iUpK0FRS3ITUrhE7yU4CXjckIZPEoWHFqe566bDzDXS1EoYnRfM/x1XTe3CtMWwOAccppbJka0Nqi8hR/vE6LA+UBCJNXNQSoA40lJsAVetpvDIE265GsRiW/yz5oQJ8OXv/xlI4TYuPTCl/9hp7f6s/uD0s7PI0W3C94ibIkBdLC88823820n1nGjHeq9DfavbqJUJEtE83tBaur9TdqJoEpW+ORTr/GZpy6yZ3MW5gw+OogOaS1ags+7zWdM1FgRSaRifS5jLnOMR47aB7m/P4jOuQNbW1u3Ax+nuaPws9/cM80M70wzzfQH1KMyxhj2vvgrb0lG59vRKT/yE5UmOUp6imJCp90nhEDEEKIkUQapMiIaYoOtEv+/pyhKCoQI6FRjXWA4GpK3enR6LYJrFqdeX2bztkYZg5YC5ywihua/FSNRalq9nCgk1jrqskIJgRQavKWVaITpcPnSVax3aOUhNoY6S1vh+NHjqtvtPnfs+LH/Zpqj/Oa/EjVJ7uyE4EqUFjipyPOUsqymhwlPiA4lBT4GqspTFQ5iwIimWUzLJvurdDJdSGuy1mq69FbZBm/mI/gAeSshyKbWOVQFDRlZNcuAQkKo8HXEyj4mekSEIA1aNeEGIcQYvnEM3q/XT1xa9z8J8Y573vWxr37mQ+L5ndO68jlzuUDEyKhyWKFpicChtS7zc+u4EIjesbqyyFKn2zxAQsNuBnDOEl1FlF1CVLjgUK8fyGIgeI8ODuls81prQeE9tQ20giFJAzEEBpOai5tjBh1F6KcQHAIFUoqIQwuzDX96LWu/H73xjffYU6dO6fUb7/43Z1948t755bUHr17Y9yJYlWmQQqFNJFQ19XiXUBcIrVBZj3pvQKYFkxC5uDFge+hQScLeucs8eXqbZ8/ugOyQ6hzhPUgHwlF7z6TwyBBoZxoZofQGlUjaeYe2DqRqSBU7TOpRQEZlS3st8PFvxmn5TDPNDO9MM/1noMce/llx/8kH45kP/f0HZLlv8rTrahdITUKoPT4keA9RSnSSotIWUicEJEon5K02w/EIpRRIibU1UirGlecLX3qSJ55+nnPnLnLb7bfxbW9/G3u726wszHP86GF8XeNj0+4UhQLnaOVtpDbUVU2I4JlSGKRESEVdFIRQQ3DNdNdGLm0OEKJ5cEY0WhnmenMcOHCAubm5k0KI4psJP/Z76r77AkBvae3zwwtbEwFZUZSxrq1oGUUry5ASbHBMRiOEtwRXo6QgSfMmyuGrJtJAxCQJETXNRDcmL/iAoJlwNnSCxv+HEAjT3G+SJjgvqCqLFB6TZegGDEHlm9y0AKIQUSotAC+lrP64h5GsXDfR7bX985vj/tDGmDIR3cww8QoXa9bnc4KzzHdytDHkrZxOp4Ota3YHBZGmsY4YSVJDkkiu7o2pSsvifA+PJ9cKKTVRltSTEbEckRDIVEpQEZXmOGcpa8d+UfDa1pjnzw3IjyrknARsc1CQUobgUd8kDN7/mGKExx57LNx///0uxviXz730xTt68/M3TvZs0Ap58eoWe/s75LFkLo2M94YYLUmFo7s6x0tnrvCZL73Ci+eGXN0DacAkkahzhO7inKOsdjHaIEyDx8vaOXlLU7uC4CqiTKdZf4ekYfp2UseoslirYzEpKIriHuBffzMfHmaaaWZ4Z5rpm/ZhF8XDQoQYY+/ZD/x33x1sDVGpXCsSqanryNzcCj5YAhFhMtK8jRcNkkwqRe0cMYJSGqU1zloEUNSeD37007x4fpPEGC489gU+/vknqG3FXJ7x/h/8Pt75jjcjbUCqpsnKO49OAymiaWqLsdk8mxpepQ2m3cF7S1GMcVFydXvEYFwjVW9aIABaa3/o8CGVJMln1tbWPhhjlP8ZTHcjwH5x08uufrZIW51WYbIYvSX4epqHFpjEkCYJvm6YyNY7EqOn0ZGE4Gucd0Rbg2gMr1KymfJKEDEgp1lf2RBVmxxrmuK9xxYlkYbcYLQmIqgqh9cJ1noa6i0IImmSoJTaSdN0E+Dhhx/+xjvdkyfDAw+ghBCXfuF/+tsfkWb+/cVoFHySqnISiaI5EG3u1xBqtkclnW6HlZVlYJcQLJUXOC/wIVJMSrIsYWGhx95ghPeB5fkRo70dVpfmaWcJxgRULElDpDPNpqso0FJR4XBBMrQpL126xItXBtx0zNAWX/uARa21mJavbMAfT9TjG6mTJ0+GGB9RQojx1YvP/XAlwhdIJ/JLT345fuBXPyouX9kgp+Q9976Ze269jiQRDPcFX/rKq/zWZ55iYxiRaRfXUUjriD6C0AgV0YlASzFF2QHCT5ceBcYIQjAENMoWZKqg35Ik0dIzgd2qgNqIyaTC+rA+/Y7MFtdmmhnemWaa6Q+mhx9+WJ0E910f/g93f/LTXzx0SG+Hm48dkq4cEuoJUSZEAl5osk6XIBTjskYmKdIYtE6obZPrbNq3BMakiLpivtdieXGJ01f2MWmGEQ5jMkzSZWd3m//wwQ9z8zXXcmxtAVdbpM4QRk1xWQJtGgwXSjfs2Rgp6xoZPXK6SBRJuLj5/2Xvv8PtOs/zTvj3vGWVXU5HBwiABSQBihKLKKqTli05kmXHjkErsR07zRr7Sr7UyTiZSQAk86XMN18mXyb+YtkZp9gT26BcYjuyqgE1Suy9E70f4NTdVnnL/LE2aDuJHduxCsn904Xr8OJFQOfstbD3/T7rfu77FFW0aHTjD1RNy9XmzZvpdDq/IiLuyJEj5t5773WvhWuyaxfZsctZ7jzYJMOogBs66so1CRd1idKaJM8hOOo6IloRQyQQmwpl0cQQm3IJ1yyxWWPHmcVCWZUYEdCCREXtK7RRpGnKsCgRbV6NlkMUMcBoVFPUofmzo0MJMUlT0VqvtlqtlfH9FP/zCuU/Dvbufa/A57m4oj9h8unvaw0GUeUdhqOSuqpReIoiMKqEaW+JK6s8dWoZZGybCRElhtnZBZaXlwnBk2UJOmvR7kyxOBpw9sRZWukFWqnFaEU7TZjJFVvnW2yeaZFbYbSyxvrAUYXIutOcWa5ZKQWn0lctPU0UnkZEfJZlq/C1sXr8sR8s5D7/yCMfsxu37X3s0rkX/t7w8qV//Kuf/Jw7eXHZDAtYrmo+/skvMCgdt9+yhyNffIEvP3KcvmtTqYANnpYpUWnCsBScr3BljdXQShPSVgqUZO2UsvIUwxEoaTzh0TNrS+65/Tpu3r2RwbAglwHTNmNAS/V7A+q6uCvG3iYRuXTgwAF16NChifCdMBG8EyZM+AMTtDGsXX7u7/zWlx6ObtAPH3p3UG/fu4OMAlFQuhFBd4kqaYSQtvio0MoSxpvsxjb/XJcliGCAzAjXbVvgiWefe7Wqthw1zW1T07MUdcmzLx5jz+6d9PvraAVpkuN9bKaPkqK0JUjTqJaYhHYIuGJEVY0IUdEbec4v9cHkNMUIHqWSODMzo4H1mZmZTwDcM7YLfHMLDonjSfRQafVQ0ureU65K8N7rq7W33tWIUsS6ZlgMGy80oEShDQTvQSKZbRIsQggMh0NcXRKDxuhmCc2MG9eKYoRSltFogG1NY4why5tpe13X1CFgkpQ8y3EuwQUhSpNrJsLVpI0RUH0tX5t9+zZGgPd9+L7nTjz56aJ3YZDERMcsb0lqFQYo60ivKhkul+R5jrKWQGzqbWONFkVHEsqYUFYjojX4fk2/HrJ9yzQj1WI4qgn9AhUVEktUHLFtY5e9e7aTSMWlS8sMh7Cy3mNQBQZek2ZtrNWv1mmLCGmaYq2tRGR9fBB4TbwZ3HHHj7gDB86rjVtv/Gef+ORv/ujp8ys7lDah3TZK2hnBl3zqgcf53AMP0S8L7EyHtIDEKfyoYDRwJB0hzTRJVBAyiIq69oxGNd0pw/XX7eb48VOMBkMkqKbVzfV5953X8B3v3Uesh9hWQigKBmGIi7MyGo2CMmy8eHHpe4Gf2Ldv38THO+F1y6R4YsKEP2ZijOrQoUPBDZ66fffC2rfeeu018Xw1a379S6/wwBMnqEJKknVA6Sa+ykMQjVYJlXOcOHmStX4fpS1KGazNyLIWWjS1WOqoefMte2lbqKuCoCwoKOo+I1/hE8unvvhlPv7JT7Pc6xN9oKqrRjBrg0kSROsm/1cZoihskpLmKVmek7dmuLIyYFgGUJaIR8RjrQ1btmwhTdMHut3uC+MUitfGNOjoUSUilTX2hXZnCm1MbBbHmjY0rTVZlqH1q+kIJInFeQdKkKsZxjESYng1YzbLMtI0IcRIMT4wlEVBYhLyVk630yGGwGg0wjlH8IHEWmySQIzEAC4EAkJEjzOWuTrJLLXWX1Nv9P79hwPA7Xfd/tS3vufO0bveskNtmEowypMbsNSIihgxxLJm2Osz7A/xtUMLaNWYMJzzVGVNDAoRQ5ZYqIZY8cS6JsaIKINOFCoJFCFw6uIqjz1/nideXuGZ0wOePLvG8SslKyNwXkh0JJFmyfJqc12aphhjVqanp9fGgvc14Tsdx30pEan23LDv4HU37pOy6HujPD54os3QU/OMdIuSlKqKSPBY5enOT6EXZqnQqNDYXoyOKF2j00DpCspRxbHjxxn0e2ilUWJxlWO+m/C2fdeQ+xVsGJAaR8tUtGxFahTOVbEo+5Tl6L4Yo9y3/77JdHfCRPBOmDDhDyquDiqAy888sV+vnZU/8Y494W17NzGqNL/2pZP8+kPHWa/BoqiVJUjzF7EfLB//9EP8Hz9zP//28K/z4okzTWRZaKZoMWqUzYkxsvfaa/ixP/sR3nnbzcx3E+oQUTbH1xWj/jrnLl3m3338N/h//4uf5NmXT5LaVmNfME1rVZamWGsIMRKj4ELE+YAYjcpSLi4PCVjU1Q4wZWm1WjI3N8f09PSvXv0Af81ck3uaL1lrJvU6Q9IWURuCqwl1QVkMKYohaEFbSxTTLPQBvg5I1AhC8I6yKKnrepyL3KQtaKPJ8xZKNEpoltIUGBVJjMWYFFcHvA+vFoUQI1EcddS4aBApERQiOuZ5jrX2eAiBP/5a4d8txA7v36+BsDA9+5U79m7nO+7aFt5z4xy5clxZHVKMApnVdFrNwtNMomiJwviIxLG9oy4wVog4qqrAWoXRgcFgnTSxBFcTy4JiMEAQWnkLpS2LS2ucubTCUr+kjoZumhFNSlFXJHFEkubjamxQSsWmMtucBZavTn1fKxw6dMgdOHBAveu9H/g3d9313k9s2bLTVlXtlEizvFhVGCV0OrP4YKkj1HiKUKBTod3NUQIxeFw9Ik0ieR7YvanF3XtnSZwDP4NoRYiBbTOW++65mV0bU6p60OSNjQ9ZWtd0kiV0Xaql5QHDsrh9NBpdg3D1aciECRPBO2HChN+f+y/vizFGdfn8mduL/oBOWsmf/rZbuXHnLCM0jx5b4qEXLlGonKzTJbEao4Vev+Cpl09zcb3iC489zbPHT4I1OF8zKkeU3qGMwWpNZoT33HUbP/bDf4Yf2v9h9uzajria1BiUMYzKmmgSjl+4zK9+6nO8fPI0q70RQVusbR6HNmH+Ml7K0iAa0YbF5R7nF1ebmuHoUUpIkixs2LBBGWMWu93ur7yWpmvjixIBynr0yz6qGHQiQQRRikQbVBRCiPgQ8ECa5c00UWtiaKLhrDaE4MnzjFarTYyRcT1rky+rLQDBO6qqpD9YJ47b2K4WLxhtKIsC52uUEpBA5SMhKkRqBIUxJqZZioicHr/OX1NVt+HH9oqIuPntux9MrY3XTMX4nn2buPOmzcx1EzqpUFc1UeeorEttMyplqXWkjp7aRcq6QicJyqYUPtIvK8qgePn0eYYukranMGkLxDAYFFSVI6rmOOViAEWThlGXhBhIUsX112wmSdPxhFcQkdg0sUl/bFNp6tdeQxw8eDD+/b8f1Y/92F/7oTe/5a2PpVnbGKNC9BWuLgGNKwdkSSBNNWmWEOqaqtejjpFCw2w3sP99e/kb++/kb37nHv7m976F/d/2ZrbOTVFWFRGHLwe8ec8U77h1A8ZXWDVNjCkSCnJbkcqIliwjridr68MQgu6sr6x8G8D9998/sTVMeF0y8fBOmPDHyO8om9haV6N3udGIiFILieNb776WpcHjXF4J/MYXj7M6qviuD2ygbZpSgplWwqa5LheXe/RHPR55+hne84472TzdJpYVWgvVuCTBCNR1STtLeNedb2H71i381L//D7x0ZhHTnkYyB75CjOaZl4/xzz/2r5mdnebWN9/K93/P95GlhhDqJsQ/RoxN8HWNR/HSK6eoSlCpJkjz3yRJErdu3crU1NQnu93u4mtuuWX/+ISv03WbtUS0FVEWlMFmggoBrTW99bVmSqsa20KI4wpnFYnR4+qaUYwkSUqWZa9OequqJsaiaRrTGq01JrEE56nKAl2PSLIWWgveg6trgm9qoGMITevauHhCa02apiRJsgRf+zaxey7viwBbbrj1s+rCA4fWjy+qJK5y2+4ptN7JK2eXuLIaKFDUVlMEjbaCUgEGJeIU4hO00mQtS6RpViuKUZNJ7CowCmM1edJmOOwzqgrSNG/SR5yD4FBG8KJwZcX8nOG67ZsotGIwLvO4urSmta5fq+8PV4W6iFxZXj79w8PB+oNffOAztt1JxHsrzhlCLDHRNQ2MMZJnKdYoNsyl3Lh9nruvm+Wu62fo2hqtNlAGxZeePsfS2gBpBXwV2DmfcOfeOYJbx48CRncwJkX0kJkc/DBytjckJqsM1pdYW9lIqjofjTH+vIgMJq1rEyYT3gkTJvz+HD2qAZZf/MwHN3R8PjM77WY6Xcn9iJuvmeLtt11Lag292vLZR17h4adfpiKlqCDVsPf6nYQYSJOc4y+f5NFHnsLVINGQ6QSrm4Wh2geUKCyRUAy5ZsM0H/qWd5FbTVUW+BDQStFqd4g25cziEk++8Aq/8Mu/xgOPPIYY00x4G5VOWVSISVgfek6dW0ZMdlXCo5Si1WqrdrtNp9P5pRijfK2njl8DxRsAulPpC4NRdabVnpU078aIoahqKueJSo99083yWIiNntcarFVYa0nTjBAio9GIuq6biDFrSRKL0oqIp65rIgFRCptYlIoYDa4uCK55bJ1ZTWoNqvHq0uRKxatteYrmEf4V+DqUK+zfHwCZu/6WF+uYnIy2JSaxUcWKma7h+uu28bZbNnDbroRds54tec0cBTsyy1037uStN+3g2g0tNndgc1vY1IbNXcX1m6a4bmObnQs5W6c0121sceOOWW7atYkt81MIHu8DonQT7+YdyibkmWGhbZjvWJT4xtYzNjePD2j1eFr6mpxEikg4cuSImZu75unv+M7v+tGbb77FrK6tu6ZYRpG3OkSVstqrWB/UVLUnRs+33L6Hv/an7uU9N2+hFfrUZckgpJxaLvjS46c5sxKpSFFe+PA793HLtnn8KBBiScmAEZErg4zHnrnC4pUeLW2R4hJ+sCSXF5diVVVvWTx//l3jKe9EG0yYTHgnTJjw+wneewNAtX5xv+9dEC8iSZ5hsoxcwT1vvpH+auCB585RkPPJLz9Nd24rN+9YQBUDbty1hblui5VeiSbw0suneMdb38ZUnhNFSFODDzVVWY17bDWuKhANb7ppD3feciOfOPIAYjNCkpB1Whht0LnBK2Fp6TJHH/gS77j7Lpoyr/HjYqXJ2x1OPvcMvaIiSTqE6FASMSYJGzdtUUmSvLCwsPDZ8ZTqNbXccnVa1d3ylsUTD//aMDglARN0kovGUxQl3kPe6uCLPt6XTcOcUVgDPtQYiSRJQow0rWzjZTTvPXmek9gE5+vxGCFSlgWJtaS5JcbGrlD7pgzEGEOM46izq2L31eIKJSEGRGT16/jaiMj00pMf/wf9My8+L71zV8LpS1fk1OUByra4fkubfTds5mbRhNCirjV5njC/YYYQI2XtGFUVZdWkW1RFgatrjE1o5Rnddg6+JlQFlfO8cm6Zl85e4dJyn6JyRO+ISggIWjwb2pbNc20ulxBdU639euLee+91+/fv1+9///f+u1/8xX/95sQkf/3Rh7/qE6N1kpgmUkxpVPTUwzXe+da9vP2ut6IzTVWuYkiwKqBcRdsmzMxuhHACSmHGCLsWBDUqUTHFtBJeurjK5x5+iXMXC86cGTA1pfnT3/N+2nMKVy7KqLfV17E2w7r6M8CnXgtxbxMmTATvhAnfSA4S48Goz3/h/7chUSU9USJBERJDEi27ZyLf+617Weqv8MCLfZ4fef79r3yW/d9yG2+/eRtbZ9vs2rGJ80++RLuV8fK5C3zlqWcZrK3S7/V4z9vewq5rdozLKSxRKSpfYLSllWm+78N/gululwcefZbzy2uMBiNaWYrRKVEUU3OzXFi6zGpvjQ2zs0TnUKLIsxa93pCXj58kak3Ag7jGv5umccuWrbRarf8kIsNv+ma134Ox55PzT376mLQ6N1b9JCqbAhUpkCRZ45d0zUSt1WqjtCCxBO8heEajAqM1Nk0pi4IYY9Os5hw+OLQGbSwxqmYRsK4JuiTogizvoE1CVTlcVWES02T8/u6zQ9Ray/jP7Y2nbV/z1+bAgQNy8OBBHvvNjx376stLt5w6fTaqrIuTBRhVPPbKKmujyNvefD0bpqcwaRudpyitcN7TjTkoTZJk5HmL3toKo+EAH8aP5FUkhhoZNtXLwhy9YUlvUACCrz1BGwKKRGDzwhTdzCDVfyHO0aL96+Gt4vDhwwERaf/wX/kb9//8v56ebeV//vy5F/3q2opeWx3S1pZulnDP297D93z73bSNoGJNsJZIC++H1MM+U9rw3jfNcfHyWY6dDezZPs3UtGNU1mASBmWXzz1wli+/vE7IpiimNCuDii888Cwf/tCbMPUK9agvl5YuYbV8a7/f3yIiFya2hgkTwTthwoTfS1ApEQlLp564Capb69rFXHVVMEJZOQajdWa6GfOzM3zbu+7i/OKXObPuOX5xhX/7q0dQ3Mudb7mFt+y5loeffpn+qMRH4Rd+49P4uqQYDHj8mWf4y3/hz3Lt9i0QHca2mZ2doXSOqnbMTU/zp7/nu3nb297OT//sz3Py4iVGZYEzkdI5sjzlzPkLPPjkU7z/3e8mFkPQCkm7PPvSGZZWRpisM/aVKhKbxIX5eZVnSdntdn/h6o/62rxCR7XIve7EE5/60tx094PV+kzojdZ10V/CEjFWU9aONO/gpMYoR12NwJdY3dQIR8ARmzQFY8hsQgiOshg1zWTKkhoDEVJtEGXxkuCliZBLc0ue26ZyOHpUDKjoGzfD+H9aa5Qol6bpCnx9yhXuueceJSLuoc/90n9cl+nv7LsLUVcBF2s0oFSbY8se98xFdmyqmJru0p5qMzXVQYtiOBrQ6w1AhKnpWTpZSpq0UCFQowgIiRbEpERXsm2hy5XeiJMXrrC0XtNJWngJFKFmUzun20oZ1g4bm4IOEYVSKmoD6FAAvNYzY6/6eYci6oPf+ZG/sWV+5h3Lpx+9aenSqbB48bJKjGfH1o3cdMMupkwANwKp8NFTjEao6LFZG0PCNfMVf+79ezm7OGJquk1qBFV6pPL0Qs2FVUfppwgugegJ2rJUDUmrEdNmmbOjS+ry4lzYvmHj1v7q+ncBPzm2NfjJO/uEieCdMGHC7+LRR39KA0EX699tpdRDh7OSmlJqjBgkdYx8TTVU3HTd9Xznt1T83Ce+zLJPuFx4/uMXHmNh8zZu2L2TG3fv4JmXT1FXjpW631Sw6oSzSwMeeeZFrtu1AyMKHwPRVQQfSJMUYmRUVdyweyff8f5v4d/90i9TYSiLGqOE6DyDuuLf//wvsGfnTq7ftonSOwajkudfOY1S2ThqCoyxZFkn7Ny5U7da2ScWFhYeHUdkvUazOpukhqzdPTbonydJcpV25gjlKlINcMEhWjAqI/qU6CoSq3BB8FWFNgabJozKGptoisqhYsDVFWmiMUnOqKwZDgYoAWNSdKJI2gl5u83aYOz7TfPx5FjQCvQ44xcRZCx8Y8PXbTnr6NGjAeBNd7zri0nnp6WqK5OqGCNaPFBUntoZTvg1Lq0MybIEmzQeZRCcDwyLghDApinbN23kmg2zKAkErel22myZzrBiUaFGK0c3t+RpSgxD+oMS0Y5SgaGFVgqTaJKRH5+vmmxkYwSl1VJzEHjtv2c0ovewEpG18688/wNmdPGRjozYd80mMl3ggseNelSJRWsNGARDcJFi2EcrQ3d2EzbRbOwO2TKtqYKidgA1Ksnp9RSrRYkPHqqKVK4WqQhdHXF6nYv+LOX6fFxd30Ri298fY/wYk6rhCa8zJsb0CRP+2BRv82XYu7wRXyM6AdP4MptGrxwQJHgSat522y3ccct1tLVnZmaGCytDfuk3j6CMZd+N15FqT2qE1DZb/94HCgdfevhJjn71cb748FM89dJx+pXD0fhMtYJ2nkL03LLvZq69ZiepVky120x1p0izjDzLuLx4ic8dOUoQg7YtXnjpGCurayijX/WWGmOYmuqqbrfrp6amPiYi8TU9VTv4bOPjnd76RRfTSlmrtbUxyzvYLCfEQPDu1fl17QM2SUls2jTf+UBwDi0aYxOIAii8h7L0aG3JsgxjLFobQmzSGOrK4QPkaRtjEmJUEBWCQmnVNLxF/mtz86/7a51Nb1zatHnLxTRv0+52aXc6ZFlGYix1VdPrjVjtFawOHVd6Na9c7PHcmSVevrDO4hBWKs3F9ZonXj7L0cdf4POPPc+Rrz7Jo8+8xPqwxBiN4PAuNNFkCHmWoJTgYsSIMBwOKcqSFEdLORQRiWHsnRZiiC2Ar4PT4+skeu/zhw8f1luvv/nRbG7rv57asEm5euCL/ohQeFzhWF9fxdc1uEBwAaUs7byDrzzrK1dQJgAWXwk6RKyNuFxxvo58+ksvsj4QbBbQ2uGjJ0tG3LVvA9MdTUrJnO8hvUV97vxFhmX5tqWl4Vt/R0PhhAkTwTthwoSGGKPc+dGP1jFGK1J+sB4OSLK28ipAgEik9o4YDUppykEfGyu+41vexeauoR71CLbNsycu8Ftf+iq7d+1kZqqL9zXOubEI1XhlOLu4wr/9hV/mJ37mZ/lXP/OzfPGhx6gDBBFcCKRJQitL2bxhA3/1x36U973nPbhqnP2qVROplec8+8LzDCvPpeUejz/9AoxzZCMRQTDG+B07dkie51/duHHj5w4cOKDuu+++1+wjTjl0KMR4WLc37LycZlMP5lMdQtNnRUSjlcYoTQx+LEKFoqjR40QLV9cQIjF4vItNVXOIZFkOoWkbizG+er2sMU01dAhU5e9IdLAWaxNCCI0POES0buLhrv6Shq/b+/OhQ4fCe9/7XiMiKzOzC4+3Ol1CiL72jkjEWkOa53gUQxdZKzxrFZRegc4IKKrKU9W+EfqSslIIiz3HueUhpy9c4crKGnUIBJ3gdUoZLHUQvHMorbFJ1ky7URR1ZDTskeoaTQ1EQohSOQ9RZgCeffbZ142/dP/+/SEePqxvuP39/wNJ9+HO9KwSUR7nSYwhz1uMRiMGvSHDoqYYOYrSkyQZVTmirguCCMWowNWOkbOcXBV+4TNP8/CzK/g4hRKNVQmpzXn3XTt5xy2bET8i055ZWcMWV1hfWQrD4cAurS7+7ddizvGECRPBO2HC115OAaBNUhe9C2k97DOqPKOqQBCUgPOBOkAdFGIttauZn875/u/+AAutiHclIWnxuQce5tGnnqM7PYvzv11oppXQynJsklG6iDMZF1YHfP7BRyk8dKbmQCcMigrnmhaw7Zu38B0feD+bNm5gbX2Nfr/PYDAk4FlZX+Xi0iqPPvkCg9KjTAKiGuFnDVNTUzI/P0+n0/kJEXGvdc/kb0/UxAXSh0yWoUyCJ6EKgaIoUAqSxAKN4PUBaudx9ThCSyLGaCDggyO8uqgmhOCo6+aAUrua2tXjqmJBKSjLRowgER9cM0W3TX1xjL87iSDGKHVdf13fn+8Zf920eeuTeavzauICRMb1cSR5St5qkaQpQUAUaIlkiaWVWhIl1IMe62srDEcjKhdI8hZp3iLGQL/wrHnDyct9jp1dYm1QUlYVla9xwRODR6ctRt6gdUKiAhqH0NQvex/wPiSvu3cPkciGDSIiftuuff8qX7hevLbRi2NU9BgVFZUL1N6jbYbJ2kQxJElOZgzVaIi2CVFBFS2feegMP3n/Ezz5SoGzbbwIdREpBjWhgo3JPHNiISjEVMxMrdBtL1P2LsuFMydCXRXffWnp0vtEJB4+fFhP3t8nTATvhAkTALj//sMKwI+O3z3VtvOK4J0TKV3J+soq5WiAiOCDImDwGKJOiNFz6/U7+NB73oq4EauDEQNv+MJXHuXS0hpZewoZR1hVZUE57OGrEkThReNNwulLV/iNT3+GL371q+PH8BlKWxBDORqxdeMG3nbXW0nSlDxvYbRiNBhQOc+Jk2c4d3ERZTJ8EEQaK0OapmHnzp0qy7JHtm7d+vEYo+xv8lpf0xw9uqGJHvbqARcCMepokxZaN5NY72qqqqIOAZvnaGMR0Y14q0qc8wigtJCmFq0VZVlQuxIAY5q6ZgHquqYsCxAI0SEKjBHqusL5CogYrUmshdgsxX0juedgI3lvv/XWI/MbNoVqPHlVCiIB7x3gUTpirIyzhR3r6wNciCiTEGIky1t08oREeYyCLE3otFu0M0stmmdPLXLkq0/x0plFRk6R5jmiFCF4XFWyvl6y1K8ofCRNExTNVD2M6699CAZeY01/fxDRe++97siRI2b6mrv+jelu+Rdbdu42edvUNtFEDDFoirJC2YTuzCweYVgWpNbiy4r+cJ20k3F5dcSvf+Ekz57JGdYdvB4Q1TrWpihrKfwq062CKb1OECGYaS5dXOfFF04QR2uydvl8HPbXVb/X/yi8vibpEyaCd8KECf+dbNjQCKn1c8fmLC5PtY4hKkEMUWCtP6Q/KMaPvQWiah5lixBD4F133cH73347XRuahi6xjApHXXskgjUWa1OsMWitCQiEgI5QVp7f+NwX+Gcf+zf81P99mOVRSdLqkFqDtQalFO97z7u5/ZZbMFpj8hYqzXFRePnUOWqn0BiIAfAYY5ieno6bN29menr6fxeRGlCvh4iiqyUO7ZnpclTiibVgNS6CkoiLirIKhFEP7QoGgx42MczMzpCmKc5VVOWQuhiSGEViFVmWkOcpSjyhLpAYCVGwSYr3AVcVRFdhJGK0YK2QJhbE4V1EhRolAUQTFIxf5sjXeWnonnsOeoAb7viWBzds2b4y2zGmbV3wpoXJu2R5RmINMTgkOvLEkqYJeadNWZX0++sk1tBu57RbGVPtnF2bZ9m7Y569u7aQ5V0urJQ8dfwip5f6rA5GRAKVq7FpijEpSdrCqciJSys89MI5RtWQHE8QQ5BKin4F3m+PMaa/o174dcM999zjjxw5YDbe+Oa/P7Dzx9LZDbbdsj5vp2TtNkmSoVSGCwqTpPgIoNFRcJLy/KWS//jQCZaDkOSaOgZ6w0hdCF3l2D3jed+t89x5XUoVPUF5WiJ85cklvvrVF6h6F+mPBursqfNxVA3ff259/aaDBw9OvLwTXhdMUhomTPjjmR0iAlVZ3hIHPfq9IY42URQ6SUh0U7nqQ6AuRiQJJGkLJQqPJs9bfOf772W1P+CrT79A1ClKa5wrqapq3PKVotAQIcaAJuJ8jRiLyaaAwBcfeYLtu3bzofe/HxUc3ekZtLFs27SJd731rbzw/IvUxmBMSrs9S1E1jW2N7aJZvErT1F933XU6y7LPbt68+ZcPHDigeP1sbAeAM2tLXykXV1Y3tafm14siKrS40QiVtpHEkJJQD1aoRgPK3OBDIAJZ2ojY0aCPNoJpIsQQNBIDOnqUKJSyTTWsKEKMWGlsLXVdNTaKGFAarKRkiaAJRDRRrqYSEI0xX/fXfCwg12+++eaXdk313r6+cjE+/Mo6vVGNUpG6aqqmfYC6cIjSZKkm1pFNCzNcs3UTdTEkTTM2b1xg80yLlgWtFUXpOXbyApeu9CFpY3ygrkbEEKjKZkKeGIOyMCg8x8+tsWHzJXIzzypTeGop+iNCVe1cGa1sBk6N29ZeNxPIsYUgisytXb7w9F+Mi+Y3vHshDVUdo6ol63SIIVLXDsGRJxFfj1BJzsmzjp/8pac5ueSx3S65cQiCrzTTLc+33rGR226YYeNMxrSqKL1CUaNjwUAyVkdLrC+fZGFhiywvLbvSbZ8a9Zb/okxN/a2J4J0wEbwTJkz4HWIBQjF6h9VC1u5QDCMSIlXlyfIWqGZ6WLmmocumrabCV5rHlZs2zPMXfvAH2PH5L/L5hx5lvd8jM4p0eprZuVmWlpbo90qUsch4yQlgNBqiq5J2twWiePyp5zh/8TInj5/gpptu5Du/40Ps3L6V97zjbp5++hk+eeQoJm+zc+d1WJvg6sbvO7YzxA0bNsjc3Nxgw4YN/7OI1ON84dfVY819+97u/+Vv/IqmXOKeO95Cns3Qk3OMeqtk7RalRJS1dDtttGpSMoJIs8CmInnSTNrLoqAoh2ijSZMUm1rEBHyIDIdDTJJhs1bTT6xUs+iGJwpEPNYEbNLYBohh3LX2jdEWIhIf+djH7J0f/Wh97IFf+nxyDXePVk/HrVsv88q5dcrK47yj9MKV1QHnFpcIwSNEpjoZt+29gVtu2E2iA6FuJtoER5ZniDKcv3QF7wOEZrnKWkuWJOCbgyAxUDvPqHZk1lBYGPaGZAtDjBvhXIuyLiiqMjEutAAOHjzIoUOHXlfvI/fdd5+PMRoRObp6/NF/aE32TxZPPeHQzjidkipNkgZqt0Z/tcK7CjGGLz99hgurmiTfQF320OIwxrJp2vGhd+7g29+6jSys4dyQ2hsMFVFZhiFlZb2iFwyLl8+wa/cuVtc36pPHTse9N8j3x17830RkcVJEMWEieCdMeMML3SgHDx4MMcapcw/82z3rVxah9kprQ1E7lElwUWO1Je8kGOdxPlKHQAyKJM3QOiH6wIbpDn/6uz7EW2+/nVdeOYbWmvmFBbZv38YjjzzCz33813DRo3WCaA1VhdYO0TTLaD7yyqnTnL5wkaqsufDlryBK8dE/90NMtdv86F/6S8wubOT42cvMzmzEu6tLcU3FsLU27Nq1S7darV+YmZl56LXaqvb7iTqa9bD+euFPfuaTn33LU888F++65Rp5864FUr2CqgqoS2JwaIG6LtFawFrKqqSua4wxqEyR5xmtPKMa/3trhSRNcC4QZFwPqw1l7amp6M7ME7WmKkpccFRlSdQJWgHBIxiabTAR59zXXfne8SM/4vnoR5mdmf1k8NmP5zn6bTduYt91O3FBKMqatVHN+aU+L504x8r6AC3Cjk3z3LhzC/Mdw1QrpSoryqqidoHV/ojl/jrnFle40hsRRdHKcyQ4dHTkCVRBKKJFomI0cmgs64WnLj3zqoeRKWrfkaLsx0C0o5HfCTz/en1PEREXH3nEquvu/KdnnvjULe2FTT9QjZb9sROL+ujnv4JJhWK4yuKFK+y9doFrd1tOrvaI3YDoEblzBCd4Fem0InuumWFK1RgyQpZR+ogvBijd4qHnL3Lq4jK6Nc/FC8vY0RIm6cni2WW/55rNm0+unv/zwD85evSoBtzkHX/CRPBOmPBG5eBBOXToUDh48K90i9XLN62vrWJiJq4sEBMxaQ46Q6wlRMErRZRmySfvtJuFFAQRjXcOIXLjju3cvGsXSoSyLFFac+9b7+L4qbMcefARxFt6/T6ptWRpsyxUOU/E0xv0SX1OYixJlnP2wkVGRUHW7jA/v5F77/0A4YsP4YP9nR+wGGPj3Ny8tFqtampq6qdfr7FEBw4c0CLifvqn/7+fTdvTb/nyE0+FJ196Rt163Rbet3cXt2zq0NEJdayoQ4VECMGjtGDFom3jd/beoaRZKFRayHSK8xHnHSiNNhqbpJg0wzmD8017XV3XiIDVGiUC0SMSmkcEUQgBQgg6hJB/Q85vIGy47uXV3suXRNRGQhE3tqwYm1LWQh3b7Nw8z5bZFkurQ7K8w3S3RTdPSI1QO09AqDwM6sgzx87x8umLXF4f0u8Nqb1DRUeuAru2zLN9ocNSb8iL565QVBXtVo4i0s4t3USTsopmBh234uoiKC26LMsbYoyfOnr06OvJbvOfnT7u8DFGtt36rv/l2EOX73vh+Sf1b376y/Ghx16QEqEKEW07vHhunfmH+1wYRCIaV5bgLDrJ8GqIlUhHK8pBTUlKTCytTsooao5d6PMLn3mWtUoTW57V9ciVC2eZ3bmbpfUZOX9xOe5INn4kxvjPgHoy5Z3wWmbiy5kw4Y+J019+MlNVz6epofIBUQqjNCIWm3dpz8xj8jYqydBpG5u3QUGSJeg0oY6Rqq5wrqaqCkKoQUKTxVsXdLot3vH2u5jqdAgE0jRDjMb7pla41emwcdNGup0Owdc4VzIqRly4tMiJE6eYmpplaaXHVx55gsqpZpqIjGOzFHmeh+uuu07lef6JhYWFBw8ePCiv3Va135t9+/ZFgLe85ZZf7Xa6MTeJCtLlgecu8vOf+gqnrqxRaTCpJUktITh88DjXZMyKgDGKNE0xRuN83byORpOkCUmaIlrhfSDGSJpmTE3P0mp38BHKssJVNXVVorUmMXp8rmgyeIMPABJjzADuv//+r9tilohEDhwQ2bDzvM5nTmftGUGpUFcFVdnHGkitkIjnuh2bedubb2LftVvoJIostWTtKbxKCAjD4YBLi0ucPHOey6vrrPYGDMoKFz02UezcsZE337SDd73lOu7et5O918yzkEVmUs+GduRN183x5uu3ct01c8x2LCEILtRxMBhQu/o2EYmXL19+3YovEQkHDhwwIq1T/aL7Px999BX9zJkLId+wFduZIWt3UcDlwZDjKz0qZwkjQTlFFKGqS8JoyNbZWTa0WlhKvIwY1etUIdCa3sDiSDhfJQQUbtCnNwwM3IBZe5FYralTFy9GKYe3Xjp/ab+IxHHd8IQJr0kmE94JE/57ObhP4sEoi0/+5n63Gsygp3y309ZWNGU9YlRW2E4ky1rUQTHTmSFEKMsSVzlEeYxtltRi9MQQcOPTqHcOjCYCNZGb99zAzm2befLF47Sn5iBEijLifYlzjsHQkyYJWZriXI1WhrKo+Ln7f5GZ+XlOn1thZbkgzTvE2EwcGwFn4ubNm2V2dna4YcOGfzgWhvJ6vmy7tl1fzU/Py+kQY2IsujvHlcElnj5xlo1z2/F1j27ewio7ztctqV0NBIw2KC1E75usXQElQgCUgtymjCqH855ApBgNwRhENdN0mySAbqLIlKC0gItAFB9C0EqpGOP8N+hEIDFG6b/4qceStPVWK5oyRnztUFRETRNxpTK0SohugJWIxqPwqBgxxtDKc3rrFxrbRlXSTRTz3S4xeOa7Obfs3szNuzcylSvarZQEz5aOYlgFFuZn2b1xmg3TLZhKaa23CGuRuhqq5StXmJvb/M4YY1tEBq/nqePBgwf9c889p9/8ng//86NffuDDTzx74t3ro4G3idIJBm8q6mEfoxWuNojSpFYjuqYuanZuanHvXVug7hGsoG1Au4rBsOSFC5pf//xxrGS0c48XIVYw32mxPVvnQn2BldVuvLJ4QZnU/I+XL1/+tYWFhf5kyjthIngnTHijIvcFgXj6q//3fb2VK7gyilATDSRpGxcLhMBwNKRyEZPZJmrMKpIkoXbgQ0SbpmY2zQwuNJ8n3nu0NphxFm9uDPe+620889JLjNZW0CpBZQmdLCV4T1EUFEVBq93GpjlKCYHIs68c4//8mX/LjTe8GWszYohECWil0NowPT3tb7jhBtNqtX5mdnb2sfGimn89Xq5xnrAsbLn2pW2btz33ONy83rsSRWtp65znji9x1y3XsDHJKIsSrQxJYkisIdBMZqP3xNgs++WtFtHXzaP80Ajf2hVkeRtMilKK4CuKoiDNW7TbLUKIxAg6GmIUwnh0HAV8cEFrrZxzW+C3I+++fi/QBhGROHjlgcej8xSDtWg60xCFclRQxyGkU+h0msoJrfbUeIkyEL0D7xCl6LQ6bNu6lfVhzcJcn+mZadrtHCVCt5Wzay6npUaU3mEFdm2aYmE6J9JMixOjqL3DjaB2kdjYSNTS5aW4a7e/bnFp6Z3Ap6+eDV+Xby0i8cCBAyIi7tmnHvqHjz/5+GdOP3iEbqfNcFCTtjKi7jAaeoSAtYIowXlFalLecet2dm72MPBUoU1qDBrhYr/k4VeGnFxxGO8hZtR1wa45w/Xz08zokh2dFdaGy/rY6fNhdvOmN0fnPigivxhj1K/X13vCRPBOmDDh92D8hDvGGLvHjv7kVN7uoK0hiiJG8ESSPMdmbQIKmyYom+JcoNVpoVC4WDZVtoDRGq0NNtH4ECmKESLNhxgBgne8/W13sbQ+4IknnmU0qjh7+TLBG0SEdruN955iNEJrDeKJAdr5LFOdTdSVEAkgjK0MmlarFW688UbT6XSe3rVr1//yeq8UFZEYjxwxIrL2xBd//eeGq6f/0a998hMu6c6YMiScXh7ym195me96xy1sbI1w9QVSSTF6ikAkTTT93oDgAyZJIEac94gIMQbKqgAUynuUDsTgyfMck9LYFSTgnMP5CjGKECFGaUwN47SCEAJA/o15he4JAK2Z6Sd652MRcElRVjGxmWitCTFQliPElEQCtbfUPuBcTZrmeBUY9FbRCua6GbfdcgM+0lhwpEmwsNqQ+AHRQZLkUA2pg8PY5v7PsgzV3PC4oKmdB+WpA/RGQ195b0b9/t1jwfu65tChQ27//v1675ve+lt33/vu31pePv0tUva96zi9vD5kiMEnChsc0XtqHyhQGCmYyxxTdgrbibggiNJoq6nrivOXz6M7lmLNM+xHcm34zrt2s3XeUqqazXmP5dE5Lq4txOW1Ucw7o48Av/h6K/yYMBG8EyZM+INw+LDivvv88PRje1LlrguJDq1kSpVVhdKaqnb4GEm1RXTaRJEpgyiPj0JZjtA2QSdZUyMsitp7jDRRTXmrRfCBECIiihhq8sTwp77zQ/zJP/Eh1taHfOzf/TsefPIpTJIRQhh7Sw3ee0KMIJob9ryJDfPXULuAqECTyqDJsixec801bN26tTc1NfWXRGRtPN0Nr+vrds/lGGOUweVjT37o29/mn37sy+ryoMsg9BBT8dUXrtBffpLv/9A+tmyYJQ6GOFdTxxKtIWvlCBGlFKPhEO8cNk3JbII0IQswzuD13lH7EWKb4oYgqun4gPF/I/hwNY4sEqInxoj3/hv1/twImvm9L9TqN0UniQp1FYP3KEBJQEeHqvtE26Eua8rhEOc9eNBK0e50GxuHOGY6OcZaQowE7xFR+AhaFNFBluVgNaNqSPQeiR5CjbYpJjF4OgwrTdQ1MWjKupb13jqzM51b4PXXuPZfY+/evVFEwpUrZ35ohvhCO17ODcP49PMvyGMPPk5ReC4NhHWXopUiCTVbpwLXbshJIiAOpROcF9qZxihFf7UkUR20rfDVEnfs3cxdN0xhZcQI6IZFrm2nLI1W1fnzZ2V6unvPYBC3tVqcP3jw4Ov/PWLCRPBOmDDhtzk6ftxcDFa+Vdc9yrKKEQUiWJugraWqPTFEXHCgA0Y3H/LeeZwL5JnFWIsYwWhDxAMKayxGa4ZuhNEWawxlEairmjqU5EmL7Vs2ccP11/LYs89hrGU0GuF905amtSZ4zZvedAfX7Li2mZKJAmQcQWaYnp4O119/vW632//jli1bHny9xZD93uwPIhIfe+yxhzfNJPG9d+zRH//UK7E7rcRLZNDXPH5qBT75KN//4dvZMZOj6hGWFiKCilCUBd570ixDSCnKkuGwR5JYEpsiyiNiIARCjNTFENGWdncGbKAKkSAK5yMhgCjdiD2aAw5NfNo3RvGOG8xMa/aMbXWvTyoXdRTp9QcMqxEqn0KLUNWeteGIXm/AqKgJrGMTTZq2EFEolTCqa6hKjM1opSkxxibPuKqohpH19XVmp7pMzS0Qx/XCznuCaCoN66OMYWlAB2IwxIAMhwOc8ztijImIVK93X+mhQ4dCjIe1yI6zV1589MeLpef+z8sXvuJmWjvNu69tY5zn4185xhefOY8W2DGl+eA7bmDbxg7RVbhYEXSOBMG5gpmphI54kvVFrt2ccuet13PjtVNkaoSPQiIRGx0zts+WelGWr5zzrt49c/nymb+8a9c1f+f11nA3YSJ4J0yY8N8aFDbjMDm9urwnDUPwPiptqJ1nfXWdJEkwNsXXDoxqHjmWFQpNDA6bJmhrCJHGgtAElBFjxBrdCOW6Riuhds0EWGtLFAeh8UzOTM8gSjce3zwnxkhVVQyHAzZvvo7tW/eMI7Ga4Z1SGmMMWZb7a6+9Vqdp+oXt27f/X+M2pTfS1EZuu+02rnzpCysfePfeDc8eO8GzJ/vodJ4sG1Hj+eILy3TTE/zwn7yRlllFSwetMupiHVfXIE3tMwJKa9IswdU1Re2xaY5VCcE7rM1IbQ5aN1YIbQm6iaJzo4APIEqBuPEl+MYJ3sbyccDIvYfWLn/lXz7Q0cn1a5ULorVaLyNrI8/KyjJL/XVqyVhdH3JpcZmV1R6194gW2u2c+ZlptizMsGl+lnaegi8RZdFKo8SQZjkxy1AhgjL4qBmNBqRWkyQpAUu0cGVRMXIp0QoEC8ETfY0ICWCB6o1xu+4Phw8f1vN7bv9XL3zl5Afy6S3fUfcLLzbXrXTI991zI2/ZZiHU7Ng6z8aFFOU9+ISoFToxmJgwGi6T53O8/dY53rS74K03bmZhSuPCkJEvMXaGtB4SdI6RwA57kSvDzerCqeMxy7M/PxjEnwDOvSGeBE2YCN4JEyY0UzAR8TFGs/7Jj70n7a3hfVTRVXhX42PTcRCiIlhLlrVIEkNAE4InRMHYBKV0s90vNLFXKExqQRuUhqmZGaqyahIbUGhjSEyO0RZtEt7yplvYvX07p86fJyoQbQHNhvmt3P6WuxEsMdbN/0EEEYW1Nm7atEnm5+fL6enpvyMi7vDhw/q+++57Q3yAiUg8cuSAEZHL54/8/7963fbZD/+tP/c+/0ufecE8+MQ51quSmFla85t48uXTPPFMwj13bcT5gFIRLYq8PY2PgWo0QGKFAkySoJVGUETRRMI449gQlUJZTaSJOBOl0Amgmtpp8IwvIKIEEfmGhfwfHX8dSJJcvjRg8cqA5eGQpaVVzi1e5tLakLVhZGltRMQ0h7rm5qUKNZnWpOYSWWKYauds2byRrVu3snurZeP8LKKag1feaUNVN4khxpJ2pyF4fIQsSanSjMVRhWiDhIiSGiUmJkmOiFwCRnwDJ+Ff94NIPIyI+CtXXvzby8eqD2btoRRlYLWIdNWIu2/agIQRYoTKlUAGBJRYEIVJE4KzSLXO7dfPYUWRS0WsAwpL5Wt8DFjRBBQRz7TtMVcvyfnz5/22nTdsvLh47O9dt/v6jx4+fHgSUTZhIngnTHhDcP/9CsEvn3zsztRUu+vK+6Ct9s5BjE30lCjQBjEWFwI6BExiCKIBjQgM+kOSVo6VBG0M2hi8CC42rk6lLD7WJGmOTizD4ZBEZdgsI4TI7h3X8ON//a/x65/+FEce+BLrw5JOd4677nwPrdYUtfco0RCbzN00TVhYWPC33nqrabfbBzZt2vTAG8fK8F9hYccJt/gKO/KUH/nI23nv25f5yZ89wtm1ASbx9ELCF19Z5/obr2P7nEP8kCAeURo8iBZMNHjX5OsmWYbzoEyCsRaP4JxDqaRZQBRQKhKjoKIj0iYoGQveBBE7rnqW8hsmeI82kvf8esWDDz7H6bPL9CrHcFjQG1YE0SRZRpJ1KWtHWVcEIqKELE1pJTnD4Yi1UclaCRfWTvPUyye5+9Z9fPt73k5qhOgcURRKQ12PsFmGMgkxRsQHQqgZFDmrdVPHrKIFNUDZ2dhqdzHGnBSRcPjw4TfMvStynz9y5IhZWLjx+fMvfOkXZmL/z1yoR67AmEG9hEgktxoJZfPeEUp8PSR6g1IeSR1J0qIe9Uh9hUQhiAcrCJEcoWZEqVQTMxeFIIZt2SVWhjPqlZePhZuzPT+03Fv+ibnu3FOTKe+E1xKTE9qECX9UUbDhWSHC6uLZ75ZQ6qiakiqRJmYqBPCx2Yy240luVTuquhpv4cdmsYymjKCq6+b3xthsqqcZNrEordBGYxKLtZZ2q4PSevxnNNv9N1y3m3ve+U7aaQvxmn1730yrPdUILZFXhVaSJMzOzro3v/nNJs/zj+3ateufvgGtDADcc0+z7DQ1M/spaW9gfVTKqNfj5h2b+IEPv4MOBWsrq6z7nOevRP7lLz/AJx46x8Uqp8pyMAFxPawERGfopIvWmqqqGRWjZkkrNlN1lEaUpq4ctQugdLOwhjQ5Hyji+B+VUkIEa+2V5vu85xvmTX3y2efdM8cvsLjSo6hqxFh0kuBjpN8fMSyG2NTQnZ4iz9vUVWBtbcClpRVKF0nzNjbLMNZS1ZHVtXX6gwGgMSZBiWBURGtFDJ66HKGJWNukjowKj3MJSNNGqLAYa6WVZ2RZ9hh8A2LbvsFcLdvYcuOb/sFSlZS1nZLuzCw6SUEay4yrA1ocSeqxeQpAGI2ol1cohzWlytBZxKYlQUbgHalNkJYiyzyJqoCmuY0gzOoR2/RFuXzpROz1Bml/8dI/FpnYeCdMBO+ECa97YkSOHiXEGLt1sfwni/XLoJRSWpMkCaI1LkS0aWLIEIOIQZuEKIKPkSiRMBahxlh8CAxHI5wPxPFTWmOa1ipjLChN7QLaWnRiUcogSiEIoa4pB0NGvYp9N9/G5o3bca55bHwVrTXtdtvffPPNZnp6+pO7du36f4UQBIhvyCD58XZ/e/s7H6nV7ErWbitLiNXaeW6/boZ73nEnRI+p+/SWlzh2dp2f/a0T/NJXlnn0hREq3YqSFBWbZAUEjDWE8XVnPNkVpUnSHJukqKS5/i7QRNeJxkOTphEFAbQWFUJAa734jXppnntuY4wxSlRqzusMTC5BFEEMWd4mTXO0SQjBM+yv0+utobViy5atbFjYRJLmFFWJCw7vm4NZnufMzs7iYyBGIUlyjE0xSUrWajXNyjFSlSV17TBJxqhQFNVv3+dKEjqdrtJW6jRNn/mdAvCNwn333eebqfb0i6evFB8/f2Wok9T6vNUhikZMjs26VLHLqZWEJ07XXKnamKxNiAVVNYCyRlcFgchQzfDCJc1DLxacWtRUZYI4QaEQCSjlsXHExmwd/Lp6+cSpMOoNv3V1dXWPiITxgXnChG96JpaGCRP+SGLpgBw6dCgc/Os/sCmNxQ3e17igRWg20JVJMElG2urg0RAh0RabJCStFojBx4irHNAkOtgkJSqNKIWrHXXtsNZijEVbS13VRH57aihakHHWL0qx3i+YX9jKNdfcQO3G0Vg0X43WtDudcO211+qFhYXzmzdv/kvj7fY37CNJOXQoxOZx+OLyIz/7qfbcwkf0cM2Xa4u6LJb54N03oPyQzz91hl7ZCK66rnnxxIBHvnSCWFveuXcTur5CqMumeAFNmmYEZQgoRGtQirKqSW2LJM1xHlxdN4capfCBpnENAYlRay0hhBhjXL96vvr6HuYabzowf922re95RBw+orRoyqqmKCqcD1ibkmdter0eeI8hElxJYjTz021GmaYoCnyoyaa6XL9rJ/tuvIG5uXmMTRhVBYqEIAGJDpNosiTD1RWDUYUyGV6leAmIeCQqEpOFhfkNSifm2Pz8/NPwapHIG4r9+/dHQLbvvusfP7949iN1FFpTGylD4PT5s7z44knOX1rl9Irj8vqI67e0+f7372XzlCH1gdCvkVgzMlM8eKLg1488T13B1hnFD337m7hm3hJECLFC64CLmpYpWUh6cunyubA83J3ExZW/C/wwbxAP9YSJ4J0w4Q3Jox/equPBGM89/ZlvTaWOKjV+FHMTfZOeIIBNLFE0WickaRvRmhAZx4MFfIxYmyCiqWtPlJoka/ybSpo6YTUupAgxooxuPHXNwAwfmmrgSMQBJm9z4823giRIFPTY1qi0IcvzuH37dnbt2jXqdrs/3G63z76hfbtj7udZDYS8vXDKxg51vx91kmFMxQZbs/+9N3DtNRv5wiMvcvrCGktFTdrqsJp1+eKTz7Frx51sbrdQVd2USujGlyAC1jbLgxEICFVdoVUyFsIGxKCNxnnX+EmUgnDVfiLRGPONnlzKQhbVzTs389LpdTwBm0SEIT4EtDFkSUa71W7uWdUIfGsNRhvSZAGbWDTC1o3z7Ll2Nzu2bEBBc2gzOWurPYaDdRLl2TI3i5JIZlKijYhJ6I0KojKIVI2dQSdhYWGDarezL4jI4I3k3/1dF0YkxAMHlNx227MPH/n5j7347IM/dvL4y35teVG//MpJXj55mZmpNjWKK6Oc0akeJ08tMXttG6cE0QblLXVo88XHn+bUSkQnKb3lHsMQMUbTLwtEBG0CYjpILNmmLtAv2urlk6fjHdPpD165cvbnROSz44XXSfvahIngnTDh9cbx47PhzjslvvD5n3n7VN2X0gs6STi/NuTK8ipbN21AOY+hxqZdlDXNFE8EVztEG6xNUVoTI9iksS7EGAkedNJEhymtQYSqbjbZA+MlKVF4HwkxkGUZZy+v8/wr50AlVyeFzQejUqRpyoYNG8LNN9+sZ2Zm/sq2bds+MxG7V3nOA9Fr9VtXVqv/SQenUmshJpTekSaeu66b4k2b9/Ly2T4/+5kXKashkmkurg947thJ5m6aJ4keZSzKaLyP+HG8XFAKjyZNc8SkTeBYiCjTeFR9FHpVE0dnIiDxVcEbY/wGXZ+jOsYDoTzx4Dt3z6XZPbfv8du3DHRRetJWl9o5+v0hMUCW54jSjMqKdrfL/PwcwXuM1njv8SHSynJmpzrMz06homcwHNLr9Th/cZEz584wKgds2zCHqJzZVmQ6zUmtYYiw1PeIJCgiImCsljRLMSZ5Gt54/t3fxcGD8QCH1J33fOTH/+N/+s3vPnLkwc3Rh+C9Ua49x1IxREVPlA4VjpdPX+bmbTlROaLNqHXOF584zrmlGtPqUBUrXL+7zexCTiUj2q2cEIVQO4JvDhwLtqCXrsqppZNhZWlOpSb5pzHGdwHF6z0LecJE8E6Y8IYjxgNK5D4/unT6+pWXP/m9w5X10Fdt/dhXH+E3vvIUK4OaO27ezfd/8D1oA6WL1MNh49VNMpQYFJbQuBlQSmFsgihDo4lVI4x8QCNobbEmwTmHp6melRBRAbRN6fVrPnv0Udb7kSRpfJUxRqJSWGuZmpryt9xyi261Wv/btm3b/q8Yo+YNuKT2X2P//r0R4MxqOEXoMK8XxZcVkOPqiiRvU7semRpw6zUZH7pjB//hc89T2A14urx0fIW798xiVHP4MLFpxFPSLKVFNAFD7QIqOmyWoJMmuYEQ8BjWfYYQ0EGI2l9NaAha629MSsP9l6PcdyhceuyW/Rv1QN20peN2bOxQuwRHiyBQ1SVEA8ZShUBZQ5J1mZ2dI4Ymim1Ulqys9egNhlxZWWFUFGgFvVGPk6fP8ugTz9IbFERtOHZ2mVEh3LV3hmljUBIolbBeJCjRSBSU1jFtJ9o7Fzpp6xGAe+655w17H4tIfO9736tFpPfTP/VPfmX66Yd/bHVxyYvTqmUcznmCT0hM45lZKz0kCYmv8QEeObHCL3/1LL24GSi5abPlB++9mY5VDApPbiNRaSoRiCUqGKIPbEiWWCusOnFiwW+c23D74sUzH9m05Zp/E+NhDUwO0RMmgnfChNcNR5unsqvLx29OVGwVpuWeeOKY+finv8KaV3jvOHbiFGU0dNMOpfcoZRonZmyim5RS46KBZqpbVzXKgFIabcc2hhBQqvnzIk1lq0JD8IRQEbTGozny5Qe5tLhEkrRgXHcLYIyh3W77ffv26U6nc2TXrl3/84EDBxQQJpOYV8dkwCE2zW9MTy4GnE1p5S18UZOmTQ6peMF7i9KB2960lVcurPOph86zqrs8dsqx/bFFPvCWbZhYMOiP8CHQak9jrKC1QZsMFw0BcD6itaC0QeuIR1GXFRE7Puw0v0cp7bIs6339D3OHNdwX4uIT3zG68OXvW1u9FLKYmVRqko6hckLhajINMQSirzFKkWQJ0SiqqsSYBDGW5SvLPPTEM5w9f4m19R5CpN1KiRK4fGWJ0agAoCoKXFnzyqmz3LpnhqASRAnDUqh8eNUhqsZPK5IkqYwxlyf3Lnz+85/349azH//iFz/3wTOnTu/s5DPBlVZF2ybaQHAOV43YurAVqRNc0QfrgJyyVgzLFTalJfe+aRdb57u4oo+VSFXVRBVQJkErhQ8OYoHVig1Zzbm1s3LxwvborflrMcb/AFSTKe+Eb2Ym25UTJvxhubwvxhhVtXr5x0b9dY6fuyyfOPIVBmqKoDNGwxHX7r6W9vQCSWuKqekp2u1OU0ErihACzlc4XwPNI+wokdhsLlHXNSEEkiR5VbxCo5c1Ci2KoASdZXz1sad5/tgFbNomNpJpXBtsabfb4YYbbtALCwtnNm7c+BdFxO3bt2/ygfRfYfba2/0LJy+GBx5/hSqmaKUwprkWvo4gKbVzqHqJD7z9Wm7YklBVq5xd9zx2ss+FpT55K6fVmaYzNYuYFB8UAYMyKe2pGdpTM+MltaY6WFAEFKULjaeXpvZZNweiWJbl1316efTosyJC7F849hdyd9ZEE0JdCyoKWhm0aLqtNqmx4DwWh4kVmVWkVqFV8+vKyjpHv/wgDz/xNGevrHJhpcepxVWeO3meF46f58rakCAGlEEEitLRL0dcWe0RokFlOeuFofC/a/ky5nmOMWZxenp6+Xf8tXgjEz/60Y8aEem9/wPf9ct7bt4ng6Ifhv11XC2IpCQS2Dht2bVtDlf3KV1F6Tw3bpvmhz9wE9/ztjn+zPv3cNv1C/jhChaHhEjwoYnYGwwYDXpE70h0pGs9G7OSjbanLp47FcuyuvX86vkPiki8//77J5piwjctkwnvhAl/qAlYVE272tION1z6lsXLV+L9n/68OnVhkZ5LSHXN937HB/iT3/6tdDrdJls1hnFmrkLppkmrqf8tqH0gTdOmcU2rxn6LoFXj3dXjKXBdu2a5KQRCjCTtaZ556QRffeRpdDJDJKKU0CQ+WFqtVty9e7fatWtXv91u/9DMzMzxyWLJf8k4oUIBL3710Rcf61988s4N0y1/05ZpHcXSbhuqekTtAq522FCxqRP4rnuup/+5p1gshcvrJefWhizMKJRtkSZNeYSXhBAtCoOLglKaJGvyZEUUMUREJ0SpieMQXqVVTNNUtNZr09PTva+nqIuHD2u59z4Xy6V9xTO/8u39yxc8tqVVonEeqlEANCFEXBXRJCQWyrrG+RqbNUtrETh+4iQvnThNb1SxPuyjlCZNU5wrQZr4sfX+kNQqstTSbk9hrZAmKSKKKgiXVjxVNCTj709rHWdmZkjT9GURWZlMExs+9rGPuZ/6qZ+S7/7uj/wfw97q/pRf2n722LHgS6fEexJVcPueTWya08xMG1Z7nrIK5NUi77oGzN5N1JKgokJ7TwgB7xtrTmIMwXuCr3CuOaCrUJOaNpunZ1lZv8TypfOkWf5PYoxHJ9dlwkTwTpjweuHoUQWEYw9//nu6SWU/+fzL/onjZ03Wyhj1HW+//Vb2f/Bb6KSaoCBEjYqBOJ7s+RBQusnEtYmlqv1V4UUIjfgVNY6yKgpijCRp+mqebsCjVcaJk5f5/BcfxyRtogpjSSRorcmyLG7fvj1ce+211dTU1A9u27btyGRJ7b8pfN1f/St/tjy97PmNzz7Ixu95H3PdDBUD4MEm2GQWVVgGy8vcvDXj+7/1Tdx/5BhLayMurNbcfF0Hi6KOjY1BdEbemUXZjLKqiRKxphG8WhuUQBkM4BFR4+9DkecttNbngeWv66294VkBGJ48+veywQtZXQSni0IqWxDyGRKTUztFVZdEFbA6aZ46JArRGUppfAhUdclav0/lI1EJWTqWrLEmsYoYBNEKlWjqsqTXH5DOTLFpvsPmhXmIMBoNWVypCaZLjK7xuRtDp9MhSZJHxt/yuI/5DX/vxiNHjph2e+Hsi4/+1sf2bEz/16cf+ryXaqTK/goqDLh9z0a0X0eSLehWQqbWmDJt6nqI9yVGAplp4VSCRohRWF1ZxeiANYI1CZLkiBZCqKhGPZKsYCYfqXMnXgkzMzv2nDl16h/FGP9yMxeITETvhG82Jo8fJkz4g3+0cPDo0RDj6TxUg79w7OQp+a2vPKJqDJVzbNs8x33f+e1YBXVdNZMsAiKN/zaxFqOvennBaku71cIY8+qf3/h2G1tClmUkyXhZLXiIEZNmnL+yzCc/+wWG44lbs/3WLAqlacrc3Fy4+eab9dTU1I9v27btV48cOWImYve/JRoUznkKZ3ny5CqPPnsS7zXrvR4eh9KW2kd8sLRbs6TWsG/nLH/irj1kKuHF06tUktGZnsdms6BzbN5GjMUkCa3uFGmWwzhmTpRgjKF0wqgCQTWWFqVjK8+w1pwXEX/gwAH19RAO8fBhffnyvhjLi28KSy9/b//C88HWpTblMr5eRamIdyOs9Vgb0UaoQ8lo/JSC8YFNjYvlNszNMTPVYarTZn5uiulOSttErDQNgxHBpm06U7OkaYam5MZdO+hmBp3CemnpF5rG0ROv2nQkSRKSpElomPDb3HPPPSHGKAsbNv/HbVu3hne/4y36zlt3c+/dN/Etb9/LbMeQJZbgNbH2pErQ+TyhtQFn22ht0WKoo+ABm6aYJMOHSFU7hoMRIXrydpd8ap68M4VEx2weoVhRL73wjO8PR//D+Utn/tykanjCNyuTCe+ECX9QURB/UYvc5/+nH/62t3Rs/aZfefLluNRzKtWGshhx9x23snPLHFpb0IYQAlo1H+4+RBRNZXCoPXXlmm1+pSA0AsLHSOWqZlirLFYJNjNQBbxzKFGsrld89vMPsTYqMWmbGGPj/Bz7drvdrt+3b59O0/Rfbd++/SfGiQwTsfvfvLZw197rkxce+xKXeilffvwVbtu9mU6nSbsw0qYcLONcicXgkpxMV9x2fYcHX5zl5IVL9EaBrZu6aGk1y4ji8NERXY1JNMpY8B4FuBAIVc36IGHoDJqI6BrReWwlBq31KsC+ffu+PrFb++E+uc+vP/azf7e88pymHLo8wYxUBbIVVSmGo2VsVqJ0SqITRr5GJZ4YHN4VGJ1gEwti2bl1I+97++08/fwrmMSycW4aE0tOnrvA8ycvUjrBeUhUZH66w+037eTGrdux0VPZimOLCWWdYfSrf09iq9VSQJ1l2fGrl21y5149sEmI8YCa23HwhWMvfvmhC+fO3f3sY0/74aCvd26bYb4lzHbaFIOaelTTTVKSIEg9ItUlojN80kJcTb93hbIqaLW6gFBWA/xoBL6iKCt0axqxbazR5BKZaXnOLJ2Uk2c2cG2y8++PVlePisgrb+RSmwkTwTthwmuaR39qRcUYw+WXv/Cnzl+4EB946HHvVGKsUWyZ7fD+d9yBxPjbUWPGIkRCXRNiwDtAFMoojDJNUgMKHyP4gDZN/Jg2Bo80y02lJwSIKIKkfOFLD3DlSg9rc4IXRCKiBWsNnU7H33LLLXpmZubo7t27/yrj6LHJo8XfnwMHDqhDhw6FhY75+PU7t7/18pPPxtOLPc5fvMzOLRZtWkjLgjIUw2UGtcNbw1yek8TALTfMcPLieV46ucwte29G6RxBECX46Bt/7lhVa62bJSzn0UahEwNSj7WbABptUoxSiwD79+//2ov9w4e1yH2+PvOF7x299Ik/VayfDLnVZr2K1GS029M458gSg/M1zgsqMWhjICpq74ghErynLAqUSZntdrlt715uvv56gq/RFPjhKnt2bmR+usvLx08zLCqsglv3Xs9b37SHuekMqx2DYFla6yOm09QNj5NHpqenSZLk/Nzc3HMTwftfct99z8nHf0m7v/PX7zv10qNH775yeRB7zqMefol2oskTQyvP6SaGe++4jjtuMmgR6oFCckWwDmtyQlCUVQVJY6lSGvJOmyCKui4bm08URDTe17TbOapfq3OnTvhrtm/bsTzo7Qf+8f333z9pYJswEbwTJrwWhyh3fPRHnP4xE5/6wn/48K//5qfl1PlLqk6mSSTyp7/9g9y4YxOjOlL5gAs1eSuB4FFaYXWTywrNVFdrjR93yibWUodIDAGjNFGEGEBJI1mdj9isw9NPv8TLJ86TpG0CihgCSgvGGlqtlt+zZ4+em5t75dprr/2IiNSTCcsfjHvugUOHYO/1O/WLOzfwyFOOnk9ZHcGm0rG+vMzcwiwRRXSOSCDUnsGowGSOG7elPLttgWNnVhgUge60onaR1LQwauwBjo1lofnVeLiTRKO0IlLBuKhCUKKURbReBjh69OjXVDRcvUdijAvDh3/y37vzj9upVMcghiIoqtrQjnWTSZxlIHoszCNXazFEaUxi0UmTyeuDJwaNEk03UygEEz1eWVLtePdt17Nn+wI+RPI8ZcPcFJlEVCiQtMWFy4GVoUP0uIQDsNaG+fl5lef5V0RkbXJv/5fcf//9IcYof+dv/6VtS0NNqbtiMoP4mv6oYK0fKJZKXDXk1OJTdGdv59aNbcKgWUIc1qvMzu0ktRkmSQl1ZK23TtYy6LSFKLBWo7UiKIWjWbRMtDDT0lzuLcmZU6ejkl0/GGP85yIymiywTfhmYuLhnTDhDzYFU4LE5eMPvv/xh7507aNPP+8XNm5S7dSw74bdvPfuuygGPUSEdqtNK28TQ6QoSpxrPI7NL6hcTX84oHY1zvmmYjhJSNMMlCKExqIQY+MttSZldb3g0adeJKgEF8cZvTQTw3arE3bvvk7v2LFjZXp6+vtF5NJEEPzBOXr0UACYmpn+no3twJSppV84njl5hdpMEzAUgwFLi4uECEqnzWKPQOFgxgSu29ih3x+wuNQjqkYExmgYDgrKsmwOO6IIEXyIhAjBCz5qgmhQcezr1RhtiDHWXyeZJCIS+yc+8Q/MlafyxNeuHmophhVGQ6uVMRpeBN9nsL7K6vIVvKsRIPjYbPOjKIuKuq4xWje3+Xi67VyJcyUhOFrtNnPTHRa6CTdes4Gbdm1iz/aNbJxtMzPdJJqsV5FjFyqGPkWkqehWSpFlGTMzM5Ln+RfGB4HJZ9d/xriEIi5evnyyV9YMRsM4WrlELIdYgUSEVqJpdaY43xd+5VOPcPZyD50mJGlCWRTUdYG1muGoT1kVdDttEpswqkrKusC7qim+0RrEYJMMq4VOImgqdfH86VhV9c2XLl36/rEIn1ynCRPBO2HCa2p6wv3EGPNHH33wHzz1+INmdeQJMWJ9wR37bmB2eoYolrp2xAhJkmKMxdoEIjjnqKoK5xxKBGssxhi00fjQRACFCLVz4wICjSDEGNDK8PjjT3NlbYhYg6cm4lA6kqdZ3LJtB9ded13dbrd/cMuWLQ8dPnxYT8TuH5yD46+j9Uvlnm1dNs8YtBG+9NRxHnv5IkmSI66glRiqINR1ihuVlHGEymfIYsLeHVPkiePM2fMEqRAJKNEk1gIBQfCuiXyyNkFrjdKW4bAmRAFRiAoYq7BGkyTJBYB77rnnazYdi/Gw5uCzMYSz79JXHvvR9UvP+ZBlBkkR53HDVcLIoWJEi0eixyhIrKGqKrRW5FmLPMtJ05QQPBDG92xFqoYkMiSRAvEldTEiBk+302Kqk9FKLVcffETR2HaHnocLq4K3bSIeFQPGmDgzM6NFpDc1NfX58esyub//MzZu3BhjjOncfHdH1kqYXZiRqdmpxqAePYKjlQrtjtDutjh9fsSx8z0KXSMmkCdtyqqPMYFQl7i6xnuP1oaZ2Tk6nTaJNcQYaPYrLSEaGFeoz7QtxXA9rqwssbq6/hdjjGr//v2BV6tDJkyYCN4JE76piTHK933fxz2Qnzrx/B15ptm1Y6Oq+1e4Yfsc73zrrQQC0WbYNEOUphqXR6RZ1mw8G4u1dtycFl71+GZphjXNglvtmq7hxgbcTIRtknPq3EWee/EVkqRFCAGRgDZCkiRxbn4+3HD9DWqqO/23duzY8Z+OHDliJlm7fzTWV86zY2Pjxe6YwMBFjjz4DIsrA2IMGNXkzGrdPNavQsX6YIBWKddsnGHPzk1UVcVo2GTNigSsVaRJCtog2oyLRyIhNIJhMPAE30QbxEBUGl27Eq31lfGE7Gv28x49+qzIoUPhysOf+HvFmUeiEhcLV6OsIs1Sog+4qsJVwmg4QvC02y2UCHVZUQybSLH+sCBiyPIOIdKIKzdAuTVMHKF9SawL6qpoMl5DQIwhy1tYm+F9wEVHLZrnji3RKzWiFCIRJYokSfyWLVtiq9X6YrfbfX6cXDERvP/Ze9T999/vgW41rN6+cuksg/VlVZNgutOEtINPMoYhMirWkGqZjXNdFjbOo5NIWQ6x2hB8iVbC9MwMMQYGg2FTkqIgyTK0NRhjmuZIlWBN2mRUuxprQEtQlxYvxaIY3ba0tHSXiMT4qol9woRvLBMP74QJ/w3uv/9+FWP0j3/24z/gBmdk02zmv+3ud+uyfCvzCxvZsqlL5Ud4ZTEmJUkzqrp5xFvVnhjBGoOSJt9SKcZ1wg7EYJIUdVUMKdVMdr0DZVgbeb748JOUQaEVqNgsNimVkHe6Ye++vXqq2/q5HTu2/YtJIsMfSSiMPazFnmOf/Ue39c9fiHsW5tXdN2zkC8+d5cyy55VLQ7ZMt6j6fRyR7pymlc/hoyPEwCh4EhI2dVOchmIQ0FQknQK8b7KYx2K50WkBLU0ebQgp0EyEiTlKIiF6Up26r+3PfViL3OeGx478QP3KL3xbr7ce2qpjBI/zJYgl7baog6esCiJCpCSM+qhgMaqFtilBDEEZahJcJVgjpCoSqwpXDQlKNwIpSZva5Bjx3lETMGgSSdCJ4KTk1JWS04sZ2iSYOEQpISpDnucyMzMj7Xb7N8eZs/rQoUMTwft78L73vLuckyvJmRMnOH6xx9pwACrFiKGdBG69YTv7dsxw044pds4KqnLUKqH0Dl+W9CohSVI6s1NUZY1Smno0xIUclWRYo8BYnEpJTEY0gVpGiHgSY6UYjrwPPllfX/8R4KsHDx6cXJQJE8E7YcI3OyLCfffdF2OM3c/d///5G4zW9I1bN4at3ZTO5gUcFoqSJE2oHGDi+DGgxvtmYc2HgPceAZI0I8bGqnA1e7V2NTpE8lYbnaSNxzNUBFE8+JUnuXRpHZu08KHJMFWiyLI0XLNjh+p2u6c3bNj0txhvEk0WRP5orJ94UarBoOUHgzjTnpO33nQNxy+NePLYImcurxOvn2LKegbpBrxtk8oaWlnSPKUsHN5Htmya4dJ6iY6OxBpCjIgyxABCJEaPtRYtqsnPEEAHUB6QJuGjOfDUIn4IsH///j/26xljVBw8GGOM1w4f+4n/3V84Q4YIxiNRY7Wl8o7gwVqLKItAc3hzDq8KVJoTaOwZNRpHIPoKjCX6GiWQJAlXn2bXdd0soGmDsglGAtEV1L5qhK2d47ljZyi9QtJx1F402CSJ8/Pz2hizPDMz86swsTP8fhw//mj9ppv38M5bfpTV86/wwrNPcfriOdbX+/hhwQ3XLPCWm7bSigNCOSCMBvgQcGIg0bQU9HsDhsMaYyxT01MEV6MVYAwhMl6uVXibsLjWZ7VfEiJoEXKrGFRDdXlxkSxNv+vKlSvbFxYWzl5NQplcoQkTwTthwjcpIQR98ODBuHr2iTupz+zsah+2zbaVcX2GvRqVTxNcB50o0lYLbRN6/V5jRzCWQCReTU8SoaoqRDTGaLTSY90jaGOoncNF0MaiUsuJExd47oUTGNvFx0DEIQjWZkxPT8ddu3apbrf7d7vd7qVJk9ofjaNHDyogFMXFuzMd49D7YGyhd84n3LN3OydOXeaJ44u8afcMd27p0rIJ2ghKxjXQAlne+LTzjkEZhbgRWmYRUYhOSHXTklfHgHcRnaYoaXJ5oxqXkyCIAmMsaFuoJFn/2v3QB5UcOuSqH7n7I3bt8U3rq6sun5kytURcFWi1FFYSqtrhqib7S2tNmlhEaYaupPY9bDcFJRidkKUZEahHfVw9IrXN4p5Sv+2aq6qKKkYSkzaLedREcYjqcOxMwdklBUlOlOZwqJUlz9rhmmuu0d1u91fb7fbZsT99cp//l6gYY+hdfunNYuvcr6+HjfPTav7Om3m7XMdgvUcYDMjiAF9eQdF4sz0WHz0eBxKbNrtus3BbljXDYY9Ou4XRBi8aMQZtEqLWKGVY669ROCEgJBJJdMBFL4NBP8QY55wrvx341wcPHuTQoUOTqzThG/uXZPISTJjwe3P//fdz6NChcO7lh/9WufhC3DrdimkSMIkhbbeRNKdSGmcNKs9xzqPGbVpVXRHH2avWWkTAe4/3jhA8znuMMbRarVe3251v/v36wPGVR56iioKPEEMz2TXGkOd52LNnj261Wp/dunXrz8cYFePM3Ql/OLovbZUYo/jiwjt01RfnfBwO11G+4u175vje997EYDTiU0+c5fggI00UncSTtFokaQ6oZtEs0SQmsmPLPK3MUpcFo+GQqhjh6wodI6k1IE1yh48RtKX0jVggRoQY8zzHWLva8Z3z42/xDz3hjTFKjFHFIwfMIx/7mI1HDphHHvmYjfGIiYf3a7oXBGDl5We+q3/xZEymZ4SkxagCH6Asy+YpQpo3VgxROA9l5XBVjR4bjuvaMShKysrjXEArQUvAqkBdjSiKgqqqmqcb4+ZAbTRFWTHsF43FRxsGvsWzx1aoYosg46cfUWOMjnMLM6rdag06ndl/CV+biffr5J0KEYn93uoPd1qJ8c6FsoaChKBz6qAQk+BEMwyaOp2lsh2czbGtFlPtnMwIZV0hSiNa0eq0aXfaON8I4yCaLO8gOiFgCKKZW9jY1GQr03izJZLYpneldnUcDkffF2NMx9F3Ey/vhG8okwnvhAm/l3A4fFjLfff5wfmH/tT5p37p27dYG7J2R5d1QR00rTxBpR2SZAoxGcFHqrLE2KYlzXuP8w5feYzShBBIkoQQIs55tBJc7UCVqPGHhgBGax5//EUuLvYxSQsfHMSAUpo8b8UdO3YwNze3tnHjxr86/iBREyvDH+H6RkTko3X8kR9Rrlx+nxuso2yuqugwToOMeN/duxnUJZ9/8hSfeSxj87ftZXe7sZ1IVBAF7wqqcohNNCIeoscqjUkSPJ7gSmoY55haYtRoY3Aust6rgRShvLqghTZmyDSDP/TPA0I8rMYT0Pj7HIJ8vfLo+9aO/PSda5fWMQvz2roBaliirKEsa0LUGJsQYyT4SDQZglCWJSbPSLIcZxN00kInKSJQlSMkOozyRBeaCXYIBGn+LjSpJI3Aj9ESxKOSFs+/3OfiikOl4KPDoNEYkiwL1+7Zrdudzr/fuHH28UnU3u95wFEi4ldWXtgd+/2PDIf9mGYd7aIn4vB+QGJbWJ0QK48qRyiVUlOik4jEgNUpwUMIJcZYvI8458jzFonV1NGgkxbKtnBohqVnubdKLSlaa1wdG/OKgDYapZQaDkaSZ/k7L1++vBd4nKsBzhMmTATvhAnflFMTLh17/G/r/nG10Oq6oFOKWKOjAi8oEkzSTFBiHcblEjRNRTFibGNr8K55THt14pskCSJNy1qT2jCOILMJlxZXeOrpV1A6Jza/GxFNkqTMzMyEG264QXe73f91amrquckj3v8OpPFoA9lw5VK7bRVmZo5eNUJVkX7pMWHAd739euanZnjgmWP8p6MP85E/cSdznZwQQCswNkHpJnsWhBg8hBqFJxJQWqNU80jf2ASTJihl6Y88w5HDYJu3YgGlQIkU/CGXD18Vg3KfjzEa+k/etHripferqty01uvF+YUF1PxGFS+++KvJhhtuWX/xS/9IrZ2U1LSpqInliJYkBCUgBq01o1EB0kz7lNJNJnTaTGWDqEboJhaldaNjgif4ihhrtDFEpZqv43u+rmoCHqNzcBofHetDeOn0OsG0QGqEgERDkmZhy+bNqt3OV+fn5//ZZDr4e3P06FEVY4yXTz7+N+dn8nyw2vNJ1tKxHpIqQ1l6MqNIomVYQGoSuolB14q6ds218YJOWqTGjD3YEZukiGgcgk5z0lYXj8FhKQNUwTMY9qmdau4TBUoUYi3GWPHeBaVUXhTFu4DHJ81rEyaCd8KEb8apSTPdDXHp5bef/urP3zFa7vtCpSY6oW0UXoYEXyDB4WNEW4XSGiNps6ymTLOVrg0qQrThqsYCQIkmRE80QivvYE3K6P9h770D9Dqqs/HnnJlb3rZ9V71YcpcN2KYTkJzQEkp+FOkL+dLDB4HkCyGNkMJKgUASElIhwSEJkC8UCZIQCDgEbAlTjLHB3ZasXlbS9vLWe2fm/P6495VkWdKupJVkwzxwvavdu/edO/WZM+c8J63DcYD7dwyh2kwRxQrOAABDaYVCIXaXX365iuP4jmXLlv21d2U4T6Jw+6CSmzeZ6cf+5/9UgnhhNa2bmEMdSAyj6ugqdsBaA9EpfvjZK7Csr4Td+/dibKKO/o4KjG2i0WhCKUYYRAAYTApaAS6dgdEC0VFmLSWHKIqhKIRICCcaTQQQrRA2GrCqAKUEgTDyfAtzateMCG5hIrIionB02/+avvdf3iFT+59WSkbgTA29JkHY1LD7LVot81sydCeaI4cgziDuLsI2G0gSoBURrEmhdAhrBCCNMC4iSQ3EWjgxUEEIR4y4UIRhoJHMIAoFIYVZXcHCQiHQGmmawtjM/9fZLFFKYh1ckiAWwMURHj7QwFgjAGnOAzk1SBOiciirV6/mSrHj77q6unZ66+7p25+IjIjogPB6abXArCl1TRgigBUcEZgZqTEIiyXUbR2JAYKoE8ZRlvTENZE6A8eMmBUQaCSIkQiBWSEhDUUhjERoSAynY2ghOCgIK4g4MGUnGBwWoaIIRCSZC5d9mYh8MO+jPvOahye8Hh5PKqx/SADI0O6735XOHFEBxxZxEbVGiqZLwS6AGAulGOIEoQ7QyrV3M79HalsPAUieOU1AnJEi6yRLNgBGkrbArBHFRdQN49Dho9A6G5qZ1UQhiiJZtGgRent7W11dXb9GRIl3ZTg/orBlyxYRkcrw3f/6W3ZmFOVCzKZpYYUQFcqwrQZEDFTAUDBYc/UiLF/WgVKcbW4ijjKLLDMgCgIBB5mVl5XOVTiyi1QRSgWwliCkMyICghFAwMhaUUSrAIppipkdAJypfU8ggbZ6+O5XTD/4iXfryYduUFN7UataqaHopDUqSXMGkVYwaRPCgYKIs2nCiojEGmhWWQS+tVkGLRCSNAWrAEmSgFlBBLAmhTUGCAWhqSNgBesYpu6ggxLSpAalMp1dSGbxFhGk+bjQWiHgEKwMBBqjUwU8tvsgoIvZSYZkQYBRFLklS5dwHMf7Lltx2ftz667v56cGA7DD+x/54a5i2GtNwwZRrGwKWAogOkAQx3BNC9gUzqUQsTA2Uw4Jwwg2bSIIIyjJlDGsSWFVEbrQg6RWw+Gh/UhZY+GKXlhdRgsx0kTQaKYwlvNEOQTFAZQKISrItXqZsgQl6mnNZnMFgD0bN270belxSQeLh4fHSdZdYJNMPXbr85tHH3hZdfyQKxYrioQRFjRUIYQK4+zIDwxjLIwxx6y3kjmHAshSAAPZ4kLtIUcMHYaISyUUixWwYrSSFlhF2LXnEMYmJ6GDACICgKC1Rmdnp7viiiu4o6PjfQMDA9/12dTO276rNmzYYOtj9/xCwR1ZQq0JG6mAOQjR2duNclc3HDOgQhBCiDMQU0dHnFnsJ6dnUG+2EMYFRIUiwkIMHYZITJoH/mQJRBRraB0DFCKVEIZjpBQgJcZUs4l6KwUrlSdZIERxBFZ6SEQwODjIs5Hdyf0PXp4O3fmp1uh9n3PjO25oHDpoUU1dpISIZ1QQBbpYLGmlWBcKsQ41URAoVSrEFEUhCII0TSDOgEgQx0UEYXQs8NKaBCRZQFqgNULNCGCRzEygNT2KUFooKgdJq7BJDdY0IQI4ETBznqTjeKpsGIKQQSPQeOCxBpqtEsCAQ7ZRDMMQlUoFq1atou7u7j8jogkAfmN3ul68dSuJiA4D96thrHWaGklSB4iGDiKQUhAVgMIIFgTrLKJQZzsLEA4fHcauvQcwOdOEUiEUAYZjuGIfXKkfLurCTAuYqVvsH65hPI0x3ggw3SAYS2g7iyvFCMIQjoLMvSv36M03O331en0xAHhNXg9PeD08nmQggozs2/UuN7Gb4kDJTL2JWr0OsTbTSmUNhywdMChbSKzLotG11scsuicQFLT/5wCoIARzCOeyrFJgQbWW4sGHd8FRdrwLZNbDQqHgVq1apQqFwveWLVv25yek7PQ4lw3N4CADN1sR6bGju34jre5zioVr9QQURojLBTQbDSgVolTuhbgCmEKYJIVLgTgsQmsNYyxqtRqazVaealUhCGLEcQEgghPAOocoTyzioCAqhuUQjkOklpBYggMDEARaSVwoQAfRWE4O6HRkF4BIc/dVWka+ivq+/yXjR9m6wKF3lZoKBjhFESUOoFhlFuQsfy8YDHICYgVrBUEQo1gsIwhiKJWlxm6lCUAEZgIBaLUaaDbqcNaAIAiYQc4BYtFqNDJ/Tw0UCwG0ZijOSG6SJnlmQDo2Bpy1SF2ERw7UsPNIDaJiiGRkn5kRRZFbvnw5BUHw0OLFiz+eW3d9Xz91P6Cbb77ZjIw80s9kX5rWa1BaKRDDIcsoXKvWkVrAcQSoAlRQAFQACiJY0tg/NIwDh0cxPtOC0wVYHUAVinBBhAY00qCImtOYSYDDo9MYnaihnjoYKEBFYKUysqs1giAEqQAUFHKfb2rPgzpJktC3mIcnvB4eT6ZFJFdmkCN3v8aO7npJc3rGhsWyauUBOWwt2BEoDzxjpSEkuYU3O5M9LkN2fKEnArTK/XwDDQHBCgHItFsLxRhj49MYHpnKouPbA5QZnZ2d1N/f77q6ut5JRNUtW7Z4P7hzJwmMdeuYlZbW4a/+ZzixfRnSGordXaTiDlBQwOT0BGpT4ygUQhRKJRRLHSAmpC6BY0JcKGdpoeMClM4s8dZYiDBYFxBGRbAKQQyIpKjXJ2FMEzpQAGs4BDmBFlghUD4NsyJixVAq2Hn68oOALUTE0jhy5KMFmV4+MTKUQPWSUR2cRhF0TxdSDjE61sShw+OoNlJYBEhSwDqGQKOVOhghJFZgHCCsYIVhhZCaTBqPmaCYESgFJkHSasCkrWwjx4wwikE6RDMxaLSaaKUtiFgoRVlqbMkSTgCZHy8rhTAEGkkFD+1xSGKGcAvK6UyLWil0dHRg2bJl1N3d/W4imoa37p5xXw4AsbFd7JwiybSPFWsIAZMT43jgvvtx+PBREMegsASnSnAcw0EhFYKKyggrPQhKXUDcBRP3QcVdIAphDODCDkQ9S9GwjDRN0ZgeA9smrLNoWgewglIaSmfzGOsQOipBBwGYKTcekCilfGCtxyWH9+H18DgBW/sfIoCw56E7f9+O72HFgU2cAAGhGEVQ0DAJgJAz2SWlMmtG7ueoifKsUlkAhxPJTC0QMCkYAEEQI4gKsAIwFEQsSIXYf3AXGs0EqhwDlOnuRlFkly1bpuI4/srAwMCXBwcHecOGDd7idU5kd7Dt8+rqQ3f+tBn/9gvsxB6jWGvLGqWOCmpJHWnaQqkQotWcQa1ZR0epB0IOHDHiUhG1Zh1TU2PorFQQxSGEABUGUDpCYiyaiYHSGsScEWVjgSSBjjO93czyH2BqpgERAuUJLLTSxMRgkjMknRAiIlvd++0Pqubkc8cnR4wKSqEJQwSIUEQBY0MT2LNnJyJlUCxUEIQhhAQqiEAgWMmsrjpgiAAGhDCKYIyFc4BWmYxYmqYQm/VDZoB1dn9qLRwDSWJBkQJrDZO2wMxwxsCRhWIFIgUQYBIDEoLSDIkjPPLYFCaqEahsAWtAtgAiRhzH9vLLL1dRFG1duHDhf/igzDkZrByg15Y6ClwfG7aitDJiQDbB5PgIxBoUCh0AxxAWcFgGkwPCFmrpJCgsIoBC6hRaUshkxqyB4wDOBRBVxMDiKzExOYG0lSKtjqKhGMWexRAOEGgNrTXCIASRBjg4dsIFZHOgUmqSmUd8c3l4wuvh8WQhRLffrunmm83wo19+48yjX346TN2gUNL16bFMXiouQgcKcbkERDFSB5ADoDSisADnLJTmnCwYQARhFMKJQCjIrB7WwgiDXSbVJJJCoNFINA4eHYFlB7GAAoEVo1QqUU9PDzo6Oj5JRCIiPkXn3Cy5uTvAFgb6CRgRyiS7ujD8jd+fOvCd32iOPWbjINQQBpIUM/VJmDRFlLFPuJYFjMH05DDSNEEQFBHHBbQaVRTCAEmjCTEOQbEA6AIMGQApmGIQERwEjBDFQgckKCM1GqQEhcBAFzrQsgFIAKUBznx9iZmhI54AsqQnpyLszZFHrkrG972lPnnIagWVqABOIpAGjo4cxY4d29EZFbGovxuhDgHbgmlMgQhZ1j9SUCQAFEgHcJLi0JEjGB+fRndnFxYvWgDRmaY0SEM4S3sspMA6hLAGhAFrIGkDAkAToFSI1CmkxsAlTbiQwZFCpBicMlQQ4OExhfuPNKCDEEjDLOmGcojCAP39/dTb25v29fX9ARG1Nm/erPzmbnZYlxZJhRAisU4ypYzGDGbGD4OJAN2FlIpgJTDOAXGcySC2YjjZAy0tVGsNVFOCoRhggYCz4ErLKBa60d2zGKNH9kFLC/WpEXBYQqF7EYJAI44YQVBAKhWooIiADZgUiFjiOCal1MO9vb272t3Yt5iHJ7weHpeWILWlnZYd3vY3f1I99BCFKmQiBhMQxblFVmlEUQzDmVmu7WTZajYBOAgCaBUAoToeqEOcJaPQARBEJ5issmcoHWJqqo7RsXEopZF7RiAMQ9ff389hGB5duHDh5wFg48aNfsGYjehu3aqIyLT5QPt3tZF9i+sH7/rPIk3flNbGXaC0EmcyhwJnQc4hYEaaJkitARPDiYNYAzEGjgxMqwlnDQqFGOIIrcSgEEbIlA0sCkHm7+vgAJLMBscM4gBhXIQKNBLThBOCczjm56iUkiiKSCkFZj4AnCqr2DoGNrlGbfxVMTXJMAQUEkQjhMX4kcPYteMhDCxYgIGOAlyrjqYDAlLgIIKkTRABDEHLpFDMELHYf2Afjo4OIwwqWLS4G6lTIFhEcQQASFIDlyeQYCJwEAIqguMIDgwSB0H7ZEMhjEJYTWgZgakbRAGB4xLGkgLue+QQnMS5LF+m3ao0UKmU7LXXrlHlcvmfenp6vp6TXX8MPqdObwVwmcuMCEgItWYN1Vo1T36ikFhCSCFIO1ixSB3QtAEaqYK2GuQUDAIklJ0C5GdScCIg69DRuwRTU1NwrSkQUtQmhhDGIQqlpeAgglUFWCplfsAcICA+Fs+gtf7GCaoyfgPj4Qmvh8clRS7ePvbAp26Rw/f2qFZikwgcQkHrAGEYw4ERRQFq9RlwWEQUZ8fTYRhkAWwWcA6wJJkYPxEcMlkxZgUrkvtFKjhkkewggmKNQ4cPYKbehAqLcHlWtTAMZdGiRahUKp8jotHBwUFv3Z190+IAmNzCu7B69LHromLw7Fat8XKVHL5cu8mFM+MHTDEKNLiItGnRqNWhlUIURWg1GpkLirVomRZIgIAZKtSw1qA2MwlAkMJCBxGCOEIQZNmmAheCOII4BSEHYgdigrUOTmXEk0iBdYyGAYbHJ46pGOQBW2DmVhRF1VO/4TonIuH4o//9emOrgkCTcQWESmPqyHY88sD3sHBhPwYW9sE26wjLMbRWSKoTmV60aYEkC6wkpWGFMHxkGEeHRxAWylh1+RosWbIC05MjqM+MIQ4ZRLlPATGYGDYn9pnLTgidS48dV2YgGGOgQkZBKSij0DLTmCGDu3aMY6wWg4IQIpn8GREQx5FbsWIll0rF3QsWLBj0MmRznrRykykXYFIYk8IRAQRYa7JUv1AgpZA6gggDTiNJBc4CCDvhgg5M1+oIyaBUNdCVOMshQrknFmU+5lGlH4tWXoUj+7bDtGYAV0dtbD+CsIigdwBEDFIBWAX5Rt+J0iEbY5qVSuU231YenvB6eDwZiFLuypCO7Xm5m9z+8rHDuw1zt6YwgXNZlrM0MSiUyzmxclkGNclkx5wIlM78eElrUJ5GGGDoMIBSGk4yGaATbLvZYkIKzcTgkR27IJSRAKZM0qlcLlO5XEYYhp/KSQBt2rTJN9ip2jDPOLf/wQd7+hYH7584cu/1LHJ9MQriIFYInIGrNVGfmXTWWA1RIIRgXUZQICSNBpzJLJWBDqCZQMRZQFqawCYJhBiBVlmKXA5hGXCcRcS3anUEcQRSAZxQFvSlODv+Zw0VxXCkYW129N9MGUkLYKZjus1xHENrPVKpVEbbr3Wi5ZqI3NTUVAW2eZ1NG2SlwKQCzEyM4LFHH8KCgT6svGwl0jSFijWiOELSrKHlGGQFZAFxDkprKB2gXksxMjIKrSMsWLQcfQtXgHQIcYJCXIBNG7AQIIgRhgUQa6hCBKgITUtIrYWmzKroRDKroADWWthEoEUgaQoudODAeIo9wylEd4PIZAF+DAShRldXl6xYsYI7Ojp+u1QqDYmIzx44J6wDAIRaG4SRsNKw1sGYBM4JnLOotVpIjYUGo2UJzjKsaIAZQTFEZ+8SJI0amibF8Og4BiorstlJstMnVtlX5xjdfUtRKETYt/NhNKuTSBt1TBzaBcWCcn8JmgQgAwUCJJA4iklr/UBfX993Tu7PHh6e8Hp4XCDLH9BOa7keyCJ/HABs3rxZYetWJ3Jk1dGtn/zQyKPfsgmDC5FDWStY0nCOIdnZNFqtFqI4ho5iiA4RFEuA0rDCmYcCa0RxjCRJISCwCiCU6ZEyq2P6l87lOqWaMDNRx+j4FHQQZ9JRJAgC5QYGBjgIggcXLlx4V+6/6627p2zfzYpogx0fenhtuaD+Joj19coA9XoNtZYTXZu0zExoGYYqslNNOLGAydL+BrECqwDTU5PQQQQ4i1YjBSkN5yyEFUhl6XYhBLEA6ay9C8USorgAY2pIkwQqiDOVBqfQsikYAVRQAIcxUjBSKyBr0UoB4wDnBOIcRETCMCRmHgMwdgprngJgaHrnukpBx42WGMehZrLYt/sBpCbFistWwYEQRCXEHTGq09OoN5pgYgRRDKWBpNmAI4BYMDwyhGarhe6+HnT3DYDDEuqNSVjTRMQCDkMEYREpR7Cis6A0RzA2hQpjCGUavkycberQDtR0SFIASMFsMZWU8eCuKaRShKZcmI8cSCsUirG95uo1Ki6UPrdo0aJ/94FqZ9f1AUAr/aBtpgRhzqTfCM4iU8pwFs4aiBCsFVhDEA5AJBDFKPf0Yma8DMBAxMHZBDqIsmQpuVScUgxyhJYxKHYtxuVryhg+tB9TY8MwjSqODB1CT7QAhS5CoBmcq9JE2Qbum0Q04zOseXjC6+FxYQguYetWhZERoQ0b7Jn8xvKgGNn/Iwv+Pjj6jcuKiVirQzZ2FLUxDd3ZAR0WUSxWsoAPODgnWYS6JmgOANawkgUEmdQgjASFYgnGuZzYKqhctzXzawsy7V5rYCwwNjEF6zJJIWdsJsAfRK6vr4+jKPo8EdW81et0bT3IRBvsxMEdN4ScfjlAGtZGJlKGUpGKyFhLJrUaJNBcAscRQqUBUwDCGGRbaM6MgChEodyJZnUKzqZotAyaSQLFQKAYQRRBsYLNDPdQWiGIY8TFAoSAQrGQW3SzLGXEjDAqQYclOApghWBzOYbMFsoAM0CZfrNyTnI5u2a7vx7P1If26TWqtenlIacqMWIQKYyOHMbYyD5cedV1EB0iNQblYiFPbhIhjmMY1wAQwDkDFRXBTJiamcDhoyOwxqJc6YQOC2AdIkmbAEymFa1CWArhuIAwKiBQGo1mHU4sQqWzwCcJANKwziLJE27oIEAUxIBzoJiwc/cUxmZi6DAAqJG5RyhGFIVu+fIV3N3VdWTZkiVvJyLnswfOHe1UvcDQ1urBkZEw0P2pFQdh1jpCoVCCMy3UZmYQFnuyE6lcLq6dWKSrpw9Hgwg2TWGTOkxrBnEYwohAscpVGBTEZEG2jhhBsRuLV5awcOFKzEwewdFqiummQ9q0KGpCrElKQcDOuTQIgv9oF9dbeD084fXwmE+iiy2cE0MDAEqHMBM7r29iciEmZ6xeulJpLN6jw2inSVoKgJp64DMfHLv/8y+Znpo2cSHQsU2RugguIrSSBEIKSaKRyU5qEDEUB0hFo5kYFAILJoKoEKzCTFvVAawCKJ3N9c46GGMyK684KGIoIQhr7Nx9ELWGhY40hB3AIeJCQYVhiDAMvf/bGdsbIiM/UWnZ1n9obcLajBioODAmgSJCEAQAMj9TSyFSUWDFiAtdIFtDmsyAXAhTm4DmJqISkDZqKKoCuDqB2uQoEASQIEQUKQRRJurgQkAHnLm8sM6spsTQ7fYPSuCoAscRRBfhJAYRoOCgVAhjUxibgttuLLkPLxENA8DJ/to534Ui1W1Ei+gQQAND+x9FIQrRN7AMFgpxrNBqttBKawhZEMVFKALS+jSSZgqyFqViiImahYtLKFRClLsXQ0cdeXIUhoo7ABXCgOGIEYURdFgASCEsaGhxeTplQLHKTzEsghgAWaQpwEkTKgow2qxgz9AEFHdBKM2yckEh1BH6ewfkitWXc6lU+p1CobDHb+rOCUy0pD5+9NHfiEN8HM2WI+dYOAYVK6DmDMgICIyGy3TEI1bQOoQDoONOlPqW4MjehxEFNbSmD6Kj1AOlI4i2EBI4x9CRQswEiEHSSsE6RNDdgVrYA5OOIWlpYGYGWgNaxVIodFMQ6G8tXLjQuzN4eMLr4THP5Ke9WFoRKdmRe39yfGjnM5KxIy/Zc/tHVnXHTjVNCru3H406N/Zv+9DQ6D0fh5h6MHVo+/LG5LAEOtC1eh3WpNBBDBVoCCRLt5mmmX+mAwAGq8ySpcIQksnmI4qL4IzhwjkH6xyUUhlBVgpFrdFqtZAkDWitEQQaM/UGDh8+Cq2DLCc9AK0DN9A/wFEU7V6yZEl7wfDHvKdc7MlOH9j+hkpPcXltYtgQR9o5m7ksCAOiM79qARgWTAKTAtWZKhq1KRRKIUrdi9AKYrSmD4NVC8wJbDqDYqGIKFiAmZmZzDfSOkSxRhgVANYohEUYCzgDBGExP9YnBGEE0SU4ikG6AB2VAcqSiZADtNJITROpMQBUbvVXKBaL0Fo/DGRZ1k701163Lie8YfF75JqknMHo6GGMDR/G8sWLwDpAoEOEoUZ1ug7nHBKTQojASiOIi9AMSFKHcxaNeh0EQhAWQGEEHRVhQEigEBU64cBQOoRWGSG3IoDYTFvYAcwKIoLENABnwCpCqGKQAHAMSw3YoILtOxqYaDAosoAImDSU0iiVSu7aa69VxWLxEytXrvyYZFFsvo+fg5V38+bNqmfB1f8yMXT/mzq7un9oZOiQAay21kDSFGljBrBNaKVgUgsnAuMsiBUMGEtXXI5WbQbViaOYmZhBd3cTlf4+pEihiAHLcGmCNN9AhsVOJE5hrNrA8EQTFhGcA5qNBlgJGAY8sBBa6zuJqDY4OOjVGTw84fXwmBeymwcsHT58uBQ3Drzl6J3/+EtR69Bq1ZyBHR2Ca9VwpNmwUSGEOyIgXSi0RqLV0806YBpo1GsuigrMIGhWAGcEliwBZBEohiPKshjpTIqpZVKEgUYYF6BVDCENEQ0RgWIG68xf1xgDaw2U0gh0gDAIEIUaxjmIIhw8PILJ6TpYV2CdyS19oSxYuBDlcvHLRDTl5XxObd0lIjs1dbBXqpPvbs1URQRKYMAgcKAzLdFjgYKCkFM0azMYHhlHvd5CoVhCWZdggxC6I4RxWWS7cAMmMWiaFMVSEd19JYizMNZAmDPrlxNYI1A6hIOCcyoLOuQAKiiD4y5YVYSlCKlkfYE4k/siFaDZTGGsQIUKSrWVQEJorY8CwNatW09KK7zODg4Ocm95xVeGho7s7AqC1dNHDjnlLPf0L0RqDQSCNK3D2axvWmORWpsFqikNDmMIM2zSBAQQJ1BhDA5iUBDBkQbHHTDIgvegAqggC7pMm01Ykx7z67QimZxaqGCMg00dtDCYBWABF8rYOWqx85CFjTognCA0nFl3w9AtX76cOjo6Di9YsOA325Z678pwPuNhkGsjhbclxt1WLFU6k6TqKqUiTw8ZuGQayjUR6QooDOCsA8Rlc51kG5xVV92AnY/ci+nxI5gYP4K4UoEKwyxJThjAGKCVOjSsQisBppsttAxBhWWEsKDEwhiDVqMJrSHGWHHOtQBgzZo15FvIwxNeD4/zJD3ARiLaYMeP7P5xbYbez/bIFc36PoweeshGWolzCaswJK50KTiLEjsY46TVaghLmvnVinB9ZhpBGCMIIwRRmAmnwwEqQGocoAlRVIQKipiu1QE2CEijmVjEYa6ByQqAQWoMiCTT3g0CMDukRuBaTYSaQMwQYlhhPPjITljHUHmgBxEhKhQoiiNEUeG23OjrF4wnIAvisvWZn+zuLg7Ux6qGSWkHQOBAkskziTgoFohtYffu7Th08CB6+xbhstVXoVjqQMukSI3L2iTsBBcNtLPo5BAz01OYajXQHRdRiEIoxTAmBUgQFrIgLdEKKigAEgAqBlQMp2NAFYEgs+wqpSDOwoIhOfGt1hsQZKl7M2t/kCciEXMaS56IDCqi/pmJvd/8E26m/zA9NWGjgDmKCgh0AHEWzeoU4BJAZ1ZjRQEgDs6mcMJgDkGRQhiVEMYNBIUSwmIFibVQgQJHcZasAATrHJIkBbMgyn05nXPZ6YWxWZCmZmgdAs7BmBqcdtBRESMNhe8+NoEWegEKQUgzzV2l0dnVKcuXL+dKpfLOcrl8eHO+YfV9+tywYcMGKyJcHqDvDu966FVxXPpyVOyMi5UBp6NDXG/MIG1WAVWEtQ6KAK2zjQxT5m5VrPRixeo12GsbmJg+gmiyiK6eJTAAUnFQqoAEFtNVi4Z1sBSAWIM1EJJAawtrElhnJOAAzExRFG0HTqUn7eHhCa+Hx9mCiDa5IzvvfldopzfZ2hhq08PGRR3MfVeq6bFDKEKgxEJJgpZxqEMDUFRvpiQmhViCgwazZClTrUMhjkEkCMMQTgjVRopioQgVleE4wkRtEtIk9K4sgcMCmDO/UNIEgobWAMC5IkMWIKJ1JmhKBDghqCDG9p37sOfAYbAuI5fkhVIslY4O1krVOzs77wJyDXiPk7BOAECceYZLMtldEgaUy7KC5TEyigWuOYOHv/dtTFbruGrN07Bw4VJYUWgkSa55zIBjcFCCxAZKABWU0FnoQgey36etGo6OHMXkxDistbh2zRpEhRCWCFbFULoCpWM4IlgEUKyzVNNhAGYNJwJrBc4BxhFmag04oVyzVMDM5JyD1noSANatWydP7Oyb2vrCHxt5+Iu/CRVfGejUKQI7ERAMCqFGmmaarMSEIIhhjAEUoDkj3mItWhZopIKyBIjLHRAInEmQtBKEYXYS4axFwArOZZZipTirKyKoICO/raYBUwuxYiBgUNyJsabGNx8ax1izABU4aGsACgBlERa0XX3ZalUsFr++ZMmSj/vTi3mbCN3tt9+uB1avuePw3odfHxZ6Nxe6l8WFziGpTe6jqalRlMJuGCMgDUAikJNjaa1T69DRuxCXXfkM7Du0E0YIRiKwxGgmDo1WiqYRWOhM5QEEyucs1gAFGhDlAh3IylWXqTAMv7RgwYLNXlPZwxNeD4/zRNsqdHTP9/6wu4Q/mD56yKDVYEm1ZheiFEQgHYJadQgJGo0WSAUINJC2arDNmcySJVnmqdQJSh0dKFTKmKnOwNkErUQQFzpR6exGUKpAVITEKUzONFEoRlkUfqEMiEAo02tVinO/3WyWdy47HibKUgWTywJIZqoJ7rr7fgg0iFTm30mEMAzdggULuVyu3FEoFA609Vd9i59s4M2O/AuR2skBUWosmBQEAuIsgIyYIGkD9971DUwcOYCbXvRSDCxbjaSVwjqBFQciATkHAiGMi0jEotVKIUxQcQTNDmIT7H5sB0ZHjgJwWLL4MkSVRSCVKWvooATWFRhrAGVBFAAqACuduUGYLLCNc51mHeSnBnmwWr4pYmMMlFLDwBPTCh/HFibakLaOfPcPo66Bf5XRRhooCgkEcQCRRRgQnMp8wq0TGJsnSAlCCFkoBaiwBKgpTNVqqNVqKBcLcNYh1AoEwNkUihzCIASI0Gy1sqxzzmZkmhTCMEJRaySNJowIdFTB8HSIux6awOFqByhSEKlBSwSgCA6MdPV2UW9fr+np6RkkItm8ebOXIZsn3Hzzzebuu+8OFq289r8OHdj+a+WeZbeUew6YRmNU1xotlEGI4xAiBmIBySXiSCmEkQZRgI6+1VgcFDA908TwWAu1VhPQBBVXEISZ73pGdAWEbPyAIEEYuUpHh+rvX4AwCD/V3dX1K0SUejkyD094PTzOk+xu2LDBTh2++zlopH8wcbhuozhW45MHqT5yCEl1ArXqCLoKQDlgWGPBEmBqJsXI6AGMH9gNUiEWLF+NBX2dSBuTYMpkp0yjhUIQwYUR0qSJtNXIgs7KvQhLPZiemkGSGFS6i2BWSByggxgBZ9FLqRCcETBnWafa3giSi1EZsQijEu6553s4NDKNKCwiO8UmMCsUC2Xq6+miQiH+TC7TpHBCelyPtoF3nQMAY82PgAOU4wIlBrDaQSxgEkKsHfbt/B5GR/Zg9XXPQf/Sy9FsGRAxwA4qDxgTKxBrQIoRF3sRxN1ITB1sW6iN7cWuh+/CxNFxhHEfrrj+eixctgKsY1gnUBSCdQShAMqlcKYJKwRQiCAogEnDSiZPp/O4LGKBMQ6KQlhrwUyilCIiagZBcBg4/TEw0Qa7efNmFS288RN3/8/H1neUi/+fcmmqRQdNU0dq6lBkoVUEcgpCDA5LaDUN0lYKEkIUFNHRvwpHJ8YAM4PpkWEUl6wEBQFCKIg4iDKAAA3TBCNAEBcA5yBJkgX+OYdWq4lIEwrlMqZMCTv2N7F97yjqaaZO4pyBQwAoglIG5WLZXnPltbpcLv9rf3//be103r4zzx9uuukmIyKKmP9h/64dL+1b9azXT5qiaaYtvXs0QaM5CdgU/Z2d6O7pQhCEIMdAw6GRNjGdMGr1Iup1oNHI3H1CRChYQDuBYnfcwYpIlA5cuVxWfX39KgiCfYW4sGnJkiUfzXXDPdn18ITXw+N80N/fTyJCR3Z/6xe6AghUXYYP7aXtO76L6ugw4BT6+npBMaOZTiIgjaEDB7Fr30FAAWIARwFWdPUjiBQkrSEqFtBqtOCMQ1SIwWGAIC6BJAuDktQhDCIk6RTS1IC1BoiQpEkW7BMyFCtoCo4dU4tkc33bkuycIAiL2L3/EO594BGosJidCeb+u2EYuoGBAdJaDy1evPg/89f11q8zIEldaOsJWklmwScQRCwEBlMTE9j92GPo7unFqivXZH7ULguuIaJjaX0Fma6uSOZuAAkQxiVwE3hgxz6MjTURFwdw03Nfiv7lK1FttiDQUFoBpDJtU1YIQgA2QmIsHAhWcGzTw0wgSyCl0EoMZqo1tOXSgEySLAiCZhRF4wCwcePG077z+vXrnWzerPDi9T975IHPf4HdxAvryZhhDR26EpzLfMYtBGQNlIqhwxAgAxKBNUBP3yIUDnagMV3H+PgYFi5enmcNTKGVhqIQACPQjDQxSG0TmYtIEYo0iBIYqWGsFeHwUYs9w4dxdJpgVREUBFmfBrKMalohikN32crLdE9P75HVq1f/Xn7U7THPyImmQIR6Fyx+29FDw5ctXfWMm/bu3Z1OTYwGo6MNNBsNjE0bdFUdSsUSiCn3zRakkuntclBAKBpIUjgnsNbCOQuVJaQQrbUrFouqv79fRVE0Gcfx33Z1df1tpVI5ChwLKvVk18MTXg+P85nTb775ZkPEOLjj6y82pk5HDzzAD9x7F2pJC4uXrsSqy5+GjlIFrcn9mD6yHUeG9mDn7j0gBjQFkHIPrrnheViyeBGaY/vgHODSFIViBGsciBWsFcRRAcVKB6AitHQnLEIkqUNqHaZnpmGtQWdHCZYCpKaFxBpo1dZ+zdmqc0iSFkIVIohiTNVa+Ood30bTEkhriGQGLqUU4jiWyy67jMvl8j8Q0bAP5jlzPwAAFRT/yjrzQit1kM2z2zFQLDD279yHWrWOlZddAVZxLgMGaK1BRLDWAkQIlAZgIY4Ap8AAQjB27HgI1ckp6KgPa258PgZWrUE1cVBhBSSZpUtAWVCYOLRyq60KGUyAdQ6pzcg1OcCKgWaN6ak6JqerAKtsExSwxHFMWuvhYrE4mRNeOV0a6XbWPSKaFpEfHd39ta9y3TynOT7qunTAzji0RIBQw1nKnMCJs4QPjExXNQT6FyzFnukJTExPY2T0CAYWLEAKgyS14JaDVhGCEAgjIDUhjKQwqganIjSTIoZHCA/un8FIXQBVhNMhHBgslAV8kiDQCnEcu+XLl8uq1atsoVD4JSI64DV3LyjpdTIoTCUaGh2a/mnSesvKVVessbtJWolzlqZUQgEaJgBbDYVsPJASBJLk7lVZ1jwigjEORCQ50ZVisah6e3tVEAQzxWLxXyuVyt/29vY+lBNdBcB5suvhCa+Hx3mibTkY3vvQTcXALhndu9fteuRBCoixdPFVeNpNz4cOK2jUqkglwNHRaezfdxAcRHA2gRXCldfdgAWLl2F64ijqE2Mg62DTBJoYQRjAkYbSIaJiBxpGI4xKCMq9KHT2oVCaQhCEmJocweFD+3BN/2LUE4soDOGcAslx6+7xTFmZMoMVja/ecQeGJ6pQYRlWXBawRIQoityyZcs4juPD/f39f59bwLx19/SLupXBQaYFV3524sBDX+js7nlldXrCmjRVzIxAGVRnxqCI0NXVD1IBkmYNWmUR6kAWTGisQTNJAXJZKlRS0AJMjBzCwb0PI0mqWLDiaixafRWqaQLLIUQcmBzECUACKAJJ9m8nCmIzaS4ihiKBCCAicDBQqoADh8YwU2shLJRBEBCRRFEEZj4KoH4WljzOsvBN/tjoI/haFAVrkmS/ZdSVogBKKnCscg1dQeY1TGCVuS30L1yOgwf3I2lMYv+B3ejsqKBQqcAqB0ksnDTQNA4IBQGXEIZdmDIt7B2p47H9wxiZDGBRBnSWtYuEoGFz306GCgIUCgW7bNkytWbNGpRKpV9evnz55/xG7iKMj03HstY9Mj4+/mNQ7gOXX3HZ67p7O9SunbukXm85TUCoGForgQg5EQABtV0WtBYEQSDMhDAsqJ6eHurs7AQz1+I4/kqpVPrzgYGBO/J5mZFJy/l29fCE18NjPi17zrVWFLWKDu5+1DZaMywUYvXVN0BHHWg2G0iSFianJrFv/34kxiFUWbT8yiuvwsKlK5HWZ1AbOQiXNhEXioiIYGwCFgLrEAKF1BFUXIblGM4FiDhCd98CdFQqaCQz2LfrUSxeuhJxpQ/1eqahG4bRMZeGer0OpRQKhSJIxfjGXffi0Z0HoOIKxAEamZUwDEN0dXXJ6tWrubOz893lcvlI20/ZN/cZsHEjYdMmEAd/bUVeSQoSUgiIgkmqaNQmEYYRCoUyWjbJZLcApGkKIKt3IoKFAcBotBJocghDxs4d96FRH0ex0ocrrn0mDMcwrgWFBIws0Exg4ZyAhMBEeRa9TM4LTgACFDNACpYMhIF6kuCRHfsA0hBYEBgiksvX8VQeoDin4+B2ZD5R1/jU3qNvMhTdcXRoGkWlpcQglVqwziy6AEOxgwjgDMFIimK5B6uuuB7bH/4mJqfGsGfXTlxz3Q155D3BguE4RssxxhPB8NA0dh9OMTxNSKgIjjgj9+LAeV9mAFozgrDgyh0dcuWVV6pFixZNlUqlty9fvvyffb++yJbejPTuB/D6kZFDPx5Hwa9VSuV1SaulnHMoFAoIwhAmTdBqpWglDtamyEhugDiOEEUR0tSmURQ9WigUvlAulz/Z09PzAJBlBNy4cSN8YK2HJ7weHvONPDo/joMfqU0PY3x0rzTNDLr6V6HY1YVW2oR1TRASTIwdRSttQuvsaLe7vx/9Sy+DDkIkM6MocgoUI6RgEAFxHMFIFrEvRNBRERSXoaIypNiJ1DG6unpRLJaRJNOAbeHeu+/E1dc/E939iwAVgojzQCSFOI6zRBRKYc+BI7jz7vvAQQFOCAwBiwPrAOVy2V511VUqjuOvL1my5CNequksrLyZJfz2icP33lMK9U2NqrFBUFBp4pCaBGmrhWqthq5+zvxKXWbZPebSACAIQijNoDSBAmFmZhzjYwchEPQtWI7uvuWoGgOlDEIrcEJwBCgVQEv2HGcJRBakgUArGGMh1mW8lxjiHChkHNx/BEeHx6CCENY5UGZpljiOEQTBGABs3ryZ50oKb775ZpO7B3xz997d75Se5/zJrl33mS6eVANlSyEyvVytFaCydMDWMTRlWeGWLl0OhQkc2PUgDh86gEK5E6tXr4IQwUiMiRmNXQeq2D1ex3QCCGKooAgFC2VSWBYIS5bJTimEUcGVyxUsXbKEly1bio6Ojjs7Ozt/ra+v79s+SO2SkV7Kv/8cQJ8bGRleV69XX5EYU9HMTTA3Ia7LGllijCwBpBeQhlJ8IAzVAebg/nK5vLWrq2s7ETXaj24ryJzO9cbDwxNeD4/zQa5PqnXxgYnJYaTNKhWiHixbdiXAhKTRgmm2IGkTjUYTnZ29kKSJeq2Gjr7F0FEXyBFcmiKIY6QmBRODOABFMQIVICh2wFIMo0sgXQQVuhGWu8C6AKU0Fl3xDIzeM4WINZrTo7j3W1/BwOKV6F20DIVCJ4rlIoIwgI5CNOsppiar2PbtB5AiQqA0JNOPAimNOC64ZcuWcU9Pz1hXV9cvtqV84LUrz2JNJzN5ZPuGVqt5Txyiq55UHVHA5VI/Zo6Oozo9hj66Ijvaz62u2Sk/QSAwJkErcZkbSxxgengKSFogClHo7EQ9rYKgEDqVJahwDoA7FpSoAgVYB2cBcgRwFqSomDM3ApdCM5BKEY88dj8aziCkMNMyzdO15mmFtwNZUOZZ1oHbvHmzWrVy1Z/u2bN/FS5/1psfvO875r6hcRVQi+AaKJWKKMchCmEAzUAcWGhlELIg7liNlVcNYPeuXdg/JqAujemmw9BEDUMTBvVUA1yCCvJuKU2ItKVDGJoVoihyxVJJli5dqpYuXYpyqbSjUql8YNGiRR8lopb32b2kAyTTrM7boL+/fyuArae6V0RiAEUATQCNk08actcFEJH30/XwhNfD42KAg2hvkho0mi0QR1A6hAigWMERIbUGMzM1GCsw1qHc04cly1cjKnUiSVtocYQo7ERYYDgdgTkA6wCOFSQsIYrKmYpCWIbTBTjHCHUIUgFWXXEdalOj2P7g9xArQaAZBx+7Dwf2PIIwLqNcLiIMAtRagqiyEJN1YOjoCHRYyMgusuj9MIqkf6BfLr/8cu7q6vqNgYGBHZ4YnIsFa7Miumr3xND2X4QO/x81xmKSREqlAoEdZmozMIbyZBQOxwUCBJRnFEtTAycKRhMmxsczTdqggI6ObhibQqvM9UAyjgfOXRGstceyugWBBiPzC3Yu0zdlZjAyK//IRA37DgxBByFEMldJUoxisaiYOS0Wi3dme7p1cpZ1ICLicjLy1kOHePL6m573jnvvvVeGDh+0jVpV2aNjYHEgsRkR11l0viZAMUERQdwqWNvEYw9OwDjACoN1BBUwCJL3XcoDnAhMjDAMXalUksWLF6vly5ejVCo9Vi6X/2rJkiUfJ6KZNknyffpJMVasiNCWLVsYyKTvtmzZQuvXrwcy/1tHRM2c7AI45rLQ3oCLP3ny8ITXw+PiQQAgLvQearRatTAqFAElIkKSR85bZ2GNyTJOWQE4QFjsRFiqIC53QUBopQZpfRIcx9CFDrAOwcywzma+u7qEsNAJHWcJJ1RUBsBI0xRChGuf/lwU4jK2P3g3Go1paE3QzsG1DEanDqM2U0dCZUilgdF6gCAsHSO7RAStNTo6Oty1116risXiPy5duvRjPpjnXBfyDTbfKPzb5JFdr6ag63NipuLO/j4Esaap8RGY2jR0oZyrIeOYdRbIfHnDMEJqBa1mC9VqFa2khSguoqPShahQRppatFp1kCLoIMoDv7Jn2DxDH2sCSMDMCIIAzjlAkCk1hCF27dmLRqMJHXZkihBZile3aNEijuP4wb6+vm+0Sfy5WPHyQEkB8Dv79++v3vD0p727p6dX7dm7z1RrVU5aLXYCGHEQSkFiYRwg1gGU+SUb6gQphlIOChYsFiwCS5QFomUkXqIocpVymRctXsxLlixBFEV7u7q6/n7x4sUfIaK2a4Zav3698yTpSUV6BWfQ9T5ZLs67LHh4wuvhcWknbCAMHzIGU4VCqWQdXBTFlBiLerUK02gijmIUSmXUbR3MjEZqMFNrQBctoAso9yyGKXRAKMsiJKxBmqABsAMECnXDCA2jXChCBSHSzCETiXVoUITla56FrgVLsHvHg6hOj8JZg9RYVEp9uOzqRTg0luD+fRNoqSJUHqnPnJGGUqnkrrnmGtXR0fGtyy677JcHBwd5/fr1nhicn/VKE9FXdj722KdazegXpqqwUaVPzUxOoDF6ED0rrkbTZh4HbQUNlyeFYBUgikJoCjL1BmNgrUGSJojyTUoch7AiWfY8yfxi2+3pnIM4l/nl0vEMakQEhwC1psNjew6AVdiOZ4NiRrFYkAULFqBcLn+OiJLzsfC3xf7z798zNDT0SBhG71m6aNHVu/fuweEjR6XRaNk0SUhbDRIhK0JOjuWvJgcHIYvMmJtJmQkrBCyiAy1RFElPT49atmyZqlQqKJfLD3R0dPzDwoULP0VEIzlpaktT+c3bU3V+9fDwhNfD49Iic0bLNO2ds3uJ9WLTSsQJoVKuwNoUJmmBAo1yVw9mJkcQxwGEFfbv3YMoLkMVFZQOEBa7cqIbw9gUVgBSCjqKoXUEHcTQQYTUOCSNBoIwhA4DOAFYFFJxKPYswjXP7IEiAcRABCiUurHnwBgee/QOJFwCWAHOgZmO6e0uXrwYfX190319fW/OfRzZLzbnDSciNNPCn+3d+9jLx+qlxTOtLieuxUcmpzFwRQidWjibZq4IOfEVERhjwEJQQUZUi8UirLWoVqdR7DVwThAGOnNhzcmtMXlikTa5ZQZJnk46t/46axEVKnjggZ04OjIJFZXhHMBw0EpJrmc63dfX99ETu/j5Epa8P312YmLiq/Xq9Fvi+PKfX7li6RXNZkvX6w00WgkazSYazQbSJEViDayxTiUNiDNihCHEIBWCVcAd5Zi6u7uov78fURS1Ojs7v1SpVD7a19f33/kxuCe6Hh4envB6eMybBQKQu2/5cPDMN1P60Fdu2dZRqTy/Vh+WickJDCwnRGEMqWQauIuWrsDk6BDEJWAQGtVpHD10AFc8YzGsKLi0BSuMWGmEgYKDZJJkrKF0jKhQyYPLDJw1GSl2FkorBEhBrNBMDawopEZQiIsItMZ9jxzAV79+L6otQCuGtk0IaTBrhGGIzs5Od9VVV6lyufyunp6eB7zf7rxZp5yIcEdMjxw6MvpzatXTv7DPqXBovzbbR1uatu9EX1cXyuUSlNJQmmCMzUybuWqDY0GlUsl9ew0mp8awiAnNNIVLBUGYyTQZk2baus4dz9zGnCky5BrMzgmiKMTe/UP49l33ARQAYIAcCA5xIXa5pfSzxWJx3+Dg4LypcxCR27x5s+ru7p4E8D4R+buxseEfrlZrP2TSdHnLmj5jzQJnbJe1acE5VwqDQFur4KyDEwFTOwOdA5OaiuNob6FQ+EpHR8fHe3p67j+2CfVE18PD46nBHzw8nlpoy3Yd2XHHcx+9+6vfmth/r1u47Dq+/MaXoZbW4GwNAUXQkmL7fXdhdGg3YGoQl8IiwuJV1+CK626ADototRKAGFFchFIaxJxlwJLMZ5GRWWW1VrklMIW47FgcKovIdw4gClFrGHzr3h148OEdcFAgpQCxmWorK4RhiEqlYq6//nq9cOHCb1x++eUvRRYgIt66O38YHBzkTZs2ucMHh9dPTo9/ZGxsuOPRHY/YqYlx0gpcKcXo7+nE6lXLsGigF7HSEEmR2hQKQGPiCO7++q1oNSdR7lmEF/zIa+FUV5YoBCmkHaiGzK3BWgMBwCJg5yCKoaMC6i3gwYcew13ffQBTDQulNbKgr+zvFixYIDfeeJNbtmzZS/v7+2+7EBsfEaGtW7eqm2++2ZzidyFm0NGS6e5mmnablu1qMnVaa4osEorAhaGqM8t0pdL1cBzHB4kobT93y5YtnPvo+r7r4eHhCa+Hx4VAW8D+ri/+0yeqh+95w8zMeLrm2S8PugcuQ7VagxMHDSCpT+Cxh76H6tQRiGmCRGAs0LdoBa685ukodfUidQRWUZaBiwgqCAEIjLUAVDtQB8xZpirnHNIkyYKOoghKF7Bn3yHc8fXv4NB4A2EcA+KOZdjinOyWyyV37bXX8pIlSw4vWLDghV1dXbva5My36IXpH4cPH352vV5/f61Wf9GRo2PYs2e3nRgf5lazSoosFvT34orly7B02QA6u8uIgwgFcrj321/FgZ3fgwC45hkvwKprbkQjsZmyAhyU0nAulyVTKv9UBWItpDWNT9ePfv3OezoffnhXzEERwpwpN9AxtxZ73XXX84oVy++65pprfgh5INGFIo8nENR22uLcbffs63X9+vU+Wt/Dw8MTXg+Pi4HBwUEGgI0bN3Z/99aPbj984Nu9QUzmuc/+cZ24Ihq2DhKBgkVSn8b+fbswOX4Urdo4pNUErIXjIlZd/xxcteaGPECHkJjMD5dYQWsNVgxns2AkZoaAoJUCK4aQwoGhETy6Yy927DqAZstCR9ExItQOjAqC48klVqxYcaCzs3PDwoUL7/QJJi4s2vUrIjw0NPTzjUbrl2dmqjfs2rkTQ0OHbK1e5VarSZK2UCxodPd1YlH/Iixb0A/bmsD+R74NMnUEpQqe88J1KJS7oSQGBQwHC2cF1gqYNawRTDcS7Dl0FPsPHMCR4TFUay2QCiGSJTZpuzoEQYCenh7z/Oc/X3d0dLxt5cqVf30p3FpOiMinOawHbVkqb8318PDwhNfD46Iu2IODTJs2udbY2Jrt93/5H48euv85fQNL3arLn8aptXDWAM7kPoiEZqOG8dFDSKbGESlByyhUBlZiYOllma9u7n8plNnxiARwCSAEsAKRzrK0GYsj45PYvmM3Ht2xF80EIF0ASIOQPi5CPwgCVCoVc8UVV+jly5fPdHZ2vmTRokXf9n67F5f05t9HQ0MH3zk1NfXbk1NThX0HDmBickKatdSlaQOtpMY2daSFEAYOFZ0i1g6qEGDpihXo61uCNFFoJE3Ukxoa9RaajRStVoo0tRibmMR0vQGAoXUIsIbkkyxDQMzQSqFSqZjrrrtOL168+O6BgYGXdHV1TeX9xZNJDw8PD094PTxOT3pFpHDk0W9+af/QvrUG7LpKHdxRKSKOAjAxTGrQShKEkUZnIYK4NAs4EoXUWLg8BbAOwoykkAIRwOQgpJCkgrGxSew7MIQ9+w5geHIaSeqgdTGXmspOiNuchZmRSzjJmjVruLe3d0+xWPzpJUuWfMOT3Ys/z52Y/GB8/NAP1RrpL06MT7w8TdOFSUKYmh7H0aOHMDNdt816isTUGaZJYgxIEawAxgqcyxIvWLHHsrUplSWcAAOsGASVZXETC2IBE4FACMNQOjo67NVXX60XLVp0dPHixTd3dHQ84t1aPDw8PDzh9fCYnfTefrumm282IrLsoYcefvCee79XGhnaz6VyRIsW9KIQxpienEG9VkWpVMSixYtRLhXRWYlRihgKDkR5GlgQQAxrDY6OTuDIZBVT0zWMjk9jdGwS9WYKEEMrBrMGHGd+nWRA5AAOoJSSUqlklyxZoq+44gpUKpXPxnH8m4sWLdrr3RguYT/JjvDpBIvvwtHRo2uq1daLjG3cXK/PPMdaDoePTODIyCFMT03YpJnCpkTGCotYWEpAQiCXBZ9JrpEHAI4kC3YEZ2mDYcFaRGslYVRyvT09+tprr0VnZ+f3Ojs7f3FgYOB7vj94eHh4XBx4WTKPp/6uLSO7iogO7Ny9/4NPf9oz3vmtWi2dGB/TY+P7SSsFZgVAYMdr2L7vKESAOArQUS4gV9nPLiIwE0yaYmJqGvVWFtxOpKB1gDAKMl9MOEAERJm+LrGCVoFEcdH19vaqK664Qlcqlane3t53LFy48MNAFvDjLbuXsJ9k5ncREd64cSOI6AiAIwC+KiKbqtWJ66amqi8tFSuv6RvofqZzNpyanML4+CT+BhMNAAA5oElEQVSmp6alXq+7VsKUpill0hsA5T4LzAxFJEQszFnaXa01SuWC6uvto4EFC7lcLrvOzs6/KRQKvz8wMFD1ZNfDw8PjIq4Bvgo8vh9wQgBOYffOnZ+fnpn54fsfeMBNT0+LiJATIecciQictbC5fqoxFuIy3VGIgDgjvkopKGYwUZaOVpB/lSypABGUYjArCYLAhWGIvr4+tWLFCpTL5XqlUvlkd3f3H3d1de1EdqROntw8+fpMW7ng5I3IxMTEjdXp6o83k+Zzm83mmiRpLUlTg9HRUYyPj2cppiFQrKC0RhgECIIAhUIBYRggzPV6mRmFQumxUqnwtVKp9LGBgYE78s/2ZNfDw8PDE14Pj3MjMEQkk5OT3ZOTkx+cnJz8iZmZGZqcnMT09DQa9bprJYlYa7PgtPxyzpExhiRzvMyelSs2SZ7a7QSJMWEm0VpLsVhER0eHGhgYQH9/H5TSEx0dHZ/r7Oz8q+7u7ns9sXnKbZjaLg/2pN8tGBkZuanRaLw8SZIfqlarV6RpGhERM3NCRKnWusXMo0qpg0qphlJqLIqih8Iw/E5/f//dRFRv9wd4tQMPDw8PT3g9POaD9ALA8PDw2kaj8VONRuP59Xr9chEJkyRBvV4HkOmnOucwPT2NarWKer0uSZK4NiHOsmVlXLWtuFAsFlVHRwe6u7vR0dEBpVSrVCp9s1Qq/VuxWPxCd3f33hOIDTzZfWqTX2QZxOSE38VTU1NLRaRCRJymaU0pVe/u7q4BaLSJ7cnw+rUeHh4envB6eFwI0gvkwvoiEler1StqtdpzGo3Gc40xy51zjojqIhIYY65stVr9ItJtrYUxJnNbwHHtVKWy5BHOuVYcx/sLhcIDURTd2dnZ+aVKpfLgCZ/tie73YX/KXR/mRFgHBwd5zZo1tH79emzZsgU+G5mHh4eHJ7weHheSqPDGjRsxm+STiBQajcbA5OTkGmvtFSKyUERKzjmIiMmJ83QYhnuLxeK93d3dO4iocdIzFLKjak90v8/J78nz5saNG7Fx40bJNzrHNloeHh4eHh4eHheVpIgIb968WW3evFnlhIUGBwf5hGC3s0L+t6pt0fXw8PDw8PDw8PB4UhPiEwisahPjzZs3q/bPTrjOmSR7eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4PGlBvgo8PDwu1fwiIvPzQUQAcLYPo8HBQdq4ceO8FGLjxo3nNZ9u2rTJXYo2EpF5Xwe2bNnyuGeuX7/eEdF51bOI0JYtW/hCV8hDDz0k59sWg4ODvGbNGnqyl1VE+OS2utCYj77g4eHh8ZTE5vXrFQC+xMXg9Vk5/Mb1PBZ5AJe6Dmnt2rXab+bPSDgu5XjjzZs3q6dKWc9mTsjvpadAWelJMN+SH6MeP5ALpccPNBQAq5RCoVBAq9WaN6vfqdB+NhFBRMDMCMMQrVYLxphj5TnTM4IgRBDoOZeTiGDSFEmaYrbnan32fLHZaJyVaZOIEEZRtuLk9XCme9M0bdfNGRdcAI6ZUSgUkKYpWq1WAWe2utIZCLI6zff2NM+pFwqFhIjQaDTm2hc0gAUAmqchAHwWc6QACACEAKTZbJ7x7+I4FgA03WqpCKAoipqKeb+TC274YgAuCAJorVGv14OZmZkriIiSJAEzB2machAEIiKu3X7GGAWAgiCYUwGNMZx/llhr9YIFC3YWi8VRYwzSbBwwgNkskwRAwjAEM6PRaJSHh4efZowhrbUYY857/dJaw1qr8v4gRESLFi3aXSgUDooIWq3WnOaEE9oVIoLJycnLqtXqymq1KnPpQ2caX6f6ndZaurq6qFQq7eru7tnvnEGaGmD9eoUtW+yZxrOIQGsNpRQefPDBGwF0GtMUY05fzjmM/zmNkTiO6eqrr34giqLRJEmQV7m39np4wuvx/Y3BQfAf/iG5zZ/455f+++e//HMTExM3PvTQQ2g0GsTMZ0V8z4UkW2tRLne4K6+8nHp6eu59wXN++KO/9ptvuVVETrkYD65dqzdt22Z+5idf8/Z9B8d+qZUkFrNaNMWBmDu6Fj3y31/87OuIyJ2KBGqt8br/70dv3X9g+DIrcICc0gLj2izMORjnpNLTR2vX/cgbNv3+O743ODhIZzre3Lx5s9qwYYPd+vktL/zrWz76kd0HDlmttTqx7kgEAoIQwCJGh5Eu9a38q69+4ZMfWrt2UG/btsk8sR0H+d3vfo/790989LlbvvDFXxoaOvrcR3fs4Ga9HuWuBqdnX8x8moWZsy/U/j57f+fcKYgmA2gsXrw4Wb368tEVV139kT//o3d/PK9rOrG+2wusiMS/8DNv2Pblr95xpRPXOh3hpRNe4HR9LCcRopTSWms91/5JRMg7ui0VK+7V//uNf/De3/3Vv147OKi3bdpk5n+8DfJ73vMed8uH/vyHvnzbt35937591+7fvz+I43hZ+z2VUrr9ys45adcdEfFsbXniuzLz4zaVMzMzRxcuXDjRNzDwwEt/9JX//hv/962fdPIuBk7dX9evX68+//nP2z9973tffMe3vvXru3fvXjU0NFTs6elZNpdN2lktgifcLyKo1WoTnZ2dR1ddcfnOZz1r3Ufe+du/8jkMDjJOPbZo/fr1vHnzZve+9737FXfffe/bH3300SVJkiwulUqVJ3bXc9+kn2LsYGpqaqqjo+PwkiXL7nvBC178kT/4g1//yuDgIJ9mHqD8efzTP/2/P3r33d99VpqmVxUKRTjn8nqQWT//XA0SIgKlNFqtxtErr7z6seuue+Yb/vRPNx08eYx6eHh4fF+hffz2+h//sTdfsWqZaKXai+sluVgpWb78KnnDT/2fXyE6Xr4TcVNmwcPqRaU/Pdvn9y25eq+IhG3SdfKzoyjE069esffsy67kR175un/TWmO2I832UfLmD7//FasXL5jz89WiNZvyGghO1Y5EhA+8749++WnXXCla8SVtRwDSO7BIXvOGn/8PEdEnHzO3615ECq94yQ9NXOqy5pcpRhX5+V9/33sB4KY3vSm4EOONmPHn73vXb1xz5SphpovxXu6krwKQLF99lbzhF97yViI6ZZ9t/+x3fv3//vpVl686+Zn2IlzZZxHJkuVXyk/9zFt+Jt+XqVOQOAqCAH/4e7/1F6svW/GEdr0IVzZ/kZKFi1ebV73uJ3+8vbk5FUcWEf6J17z6n+MovNjlfEKZn/HsH3q0KrIIF8iP3MPDw+NJYNnNJuN/3/yvN1175WUCwGpWKStlieicr3NZ3IjIMrNVWqcA7GWXr5F//uznnnuqRaNNeK9d2fueKFCWiFrtvz/dpRSnRGQXrbj+IREJzkR4n/W0yx/WRJZZp6d7HrHKnstkA60sAekVa25M73l019NOJLVnIrz//k9/8bIrly+1RJSc/HzNZJm1JdZWETWDoGCLy5/++6civPl70MMPf7v3GdddPQNAVP5MpfV5teUJlzvF9YR7lMrrRSkDoNU1sFx++o2/+koAyH16n0B4X/3ydUNE5JRWp/ucC3oxkWNiR0Stro5e94u/9ScbLwThFcm8V771lc8tuHHNVXVkricntv3JZZP8Ot3PZ7scEQkzywlfXT5WUgB25dVPb379nkcWnzwe2mPurju+sOrq1StmABhWfOJ4kAt9EZFjJhuEQQrAXX/D8+TQ+Pjyk8vaJua33vr5Z1+z+jIDICVWhplt9oyLU1atlI3CKAEg19/4vGpdZBmygEx+Yr+f6r3hmitTAEZrbY4/S+XXhS2vUloCnfX5vsWXya/+zuArAWD9Wfh1e3icK7SvAo+Lja1btzIA98lPfeKlBw4OCREZ61wol+BU65hPr3MMUDJ0eCi47cu3vRzAnYcPH1Y4hWuDc46cE85dH/jMx6uACBiguQS0sIiwkECcO21QSdsp0ImDgN2+XY/pP/y9338tgPs/+MEPzmopcdaRiLBkBX9C+QUuN/0IO3Hs3KmtL+vWrVMAzH9+5vMv23/gYJmJrACBcy6vtQvWnnSqNmm/B7OWydGjbnxy7I1hGHxh27Zt7jSNzyJCIoJLaWESCOXluCBl2LBhPQNb7Fdu/9qP7dt/oEBMVkQCEZnNh5vOp33az82/tl3GmUilw0eHoy9/6Ys/C+B9b37zmzWA9MS54b8+/5XXDw+PlInIiBMtclHnBhIBITVMRGb//r3qw7f80ysA/N3GjRtVbqXE8PAwAcCH/uqvnn5o6LAiIiNiVbuoF6nMJM6RFcNElB4ZGir91Qc+vBbA/8st0g4ANub+Cu9+x+8MHNi/XwBoa81FrlYAJBAIAcQTY2NOrHslgC9smcO85eFxvmBfBR4XG9u2bbOFQgGlcnRzvZkQQSm5hO7kIoBzAibhtFWnhx94eFkQBLjlllvcmYjs2UAReD7GWzu0WfIFlYhU0pyRfQf2/4qI9G/bts2e5jjzvMp/KlxVrRIAjI6NPtMYI05EsqAruuit+fiV2zKc4dHhkSty998nvX+gZKT9gjy7Tcwa9eazUmNFnEh7c3nRGY8TiFjYJJVv3/OdDgC45557nnBbmqbPajSakm9GLtnEICJIkibd9j9bg5yQnziPCTNj6bJlP1ZtNAUidCl6WjZ/OYgIVavT8p///gU6uaxrNm8mAHje8553baVUCjIiTHQpOrq0L+eYifv8iujhCa/H9zNEKUa11lhlnYAQnBVDIiI8/ijujEd+c6KRBAIzsTMtLF2y4sXFUgmYY2T2nE0bF2SxcwTA7tm1p3fTn/3tLwCQrRdpXLdpyh1fv6OZpu2I+TYld3NpR5mLK0rutnB2NU2MXbt3J8ak8/7eeTDchfAdvaA6vPfdd3/TWktgBs7CmJxH0c/WRnPesDERUmPo7rvuNhnhfdxuGADw6I7HmnIOu2DK6vAMZZ1bX2rrdhEDjfoMgii+RmuFbdu2PWEcHz06UhaAztY+TzRLWefc7zmbwRSoUavTDc+4ab1S/Liy9vf3EwD0dHUtLxULyPoan9WcO3v/pXOZFlN4eFwkeJcGj0tkPBEkzWYLAByl2ZZ/tmBdAiAsIu6sjn9VvgpmfyKnMzzkJEBg06Ql82xtYyZ9YTaYAiLiqbEj8j9f+uJPicgHiMjMb9mZZrEw8eM3D2duQiJASEOcOUGW7Axtk1v4NAFGMHs/kSxOijmgMy3Cc9uCcP5ODgTJ/ivC89NyuY1NSAGMWJpFALjphM3EfKLenGIIHfeJkTmQHCKIc5S55JxKaYIh4rLTBrQNnKd/sGQuPiBxUIF6gt/mtnZZq1M8O9/NXoLybwUMEcez1boIZi1r1oMIBLBYgyvW3Pi8b9/+XzCm4U7umzPT05ba3W7WjbWACHByvB+1Se3j1FIo+7dgdulAacee5SXTcVA6+Z62tXdqcnqo0Wweq7G5biPyz1dZufJh1Z6ziTIxGgiYAAcFEXumXp9/7yA28q4MHp7wenzfU15we+Yjk5PNM6zC+a+VCulpT78RlUoww5CYWbd9UMU554gIcE6IlKsnprFv9/bO0eFhpYhhMsfXMywbOpuEyZyRKDGfDRnO3kkxK8wiYXZMr0zOTJJOVSQi5x599JE1v/vev3k2gG+uX79ebTmDHufcjVCACtpSW2WZS7vKLKSXiWFJYdWVV9Ztc/q7tZmZZiOxSdvsSETQWisiojRNzUB/f3c5UM9+9LGdzERwx1Tj5LT1CFgY0CwiwDRH4kvZqQIgOipRX3/fA7XpiQNtiTOlFAHHXBLmbsnPVX7FaFOpdOq+WD8AANu3b78gpwGsDEgUIGbWl84dbsUJ0RXXXD9TnZq4w5rkFBWjpBIHZUnTF+4dOkIgDRFz+rbJ5O4IYsBhkPere+RUu5FsH2VxxgkhJ5AgFqU0dff0PaxZ9tITNbZIay1RpIr1meqLjhwZYyGGgzltizkQlGS9qUXhaVVqFeGJ+ncnNbPLbca5KqHouEgD/f0PanL7WeU8Mie1SikiIikVC91jY2PPOzQ0hLZM46mI77HYh9wGYJA8odIefvhhAYB9hw/uq2U61QyZ0ykMRIBFK1ahoxh8WQtM6hQcWTBsRiEogE1qwdTo0XWTM7WAWEHs6ccngbMykwUk9kuhhye8Hj9ImMMRI5GIE1q0bMnhr9y+dX1PJdid919+nFHm+LrDABqDf/DOX/rwh/7+D4fHpwwx6+9Hscfcl9eNDx/VX/3v/3wjEX1jy5Yt89Y2M1MzzXlraWZY57BkxVJ84G/+5kf/92tf/bV20o8Tj29z/V045zDKhPf85Z/88Nt+/R3/PTpV1SASXASnb8bxAD4igXVwlUq3+su//9gfbXjF2k8z8wn6pXiCle5sMDU1ive8710AgG3btplLPiKzuqflK1fh7/7+wy9+6c0/dNfJhKv93jNxjJ987at/Z8t/fP59M/WGIZC+OAGocowdiwiWLl9Rv/Pe7/7wwkrl6MlW0XZZoyjCT73h9X/5iU989m31VsvMfQ0894BCOXGTTxDjgKVLlo3u2/nI84lo5nRlLZaKeMP61330//3rJ3+2lRoDkJ7TfuoMYyPWYXA27kEiYsMoVi9+8Y/+/qc+fssfZQko5Jg1m3LzumLGG17zis985j/+63VN586iXj08Lh68D6/HU4bXAUBXZ/eB3o7wG0R0mIgOENG+/NpPRAfznx3M/z3yvGc9/aFiHLYj4b9/twzESkzDjR49+hN3fu+hKwG4uQSvzUJ6yDmD5z7/2deEYQhgnTv/cmYNuWDREvz4S394qFar0Qte8AINQInIscs5p6y16sYbbwymp2fo2qtWP7howQBl5P5ib8Vcnn0B4khjaHi4G4B66UtfGp1cbmRW/HO6zre95rlDAQD6BxbiR170vMPOOXXjjTcGJ5ZXRNTLXvayqNFo0LJliw4XC1FG3Ojil1VEqK9vQBaUywaAetGLXqRPVdZms8nLli8+WIxDZMc9dLGnMACggYGFKYAkL9spy1qr1uiypUuGoyDAvAXvibNnMf4BAIVSBQcOH/lKmqbqmmuuCUVOLCvU6tWrI2OtWnPtmppimotvxwlw8PC4WPC7MI9Luaqe9X1RHAciojZu3HjGWfVVr1qsbrrpTWbrl7aEKp+42/6Gc7BqPPV2AwICkT2wb098yz/8428CeNPWrVvV+awoRETWGVx/3XUvfPRrn0eSbHLzUM7s2UoDeRrerVu3ujwQ7Al45StfKffcc49ExbAIOks+OJuP6iz9T07sfyIQgWgdobu7vxeAfc473kG33nrrvAU2btq06YJbN2S2uqFT/iAEYPO2eFw7Pec5z6Fbb71ViqVSiDkHrmUWzTOqUjDN4nVxan/i/DXt1q1bn5CyNi+ri8MobDu7nG+KL8Lsmd1O+UkqbMfF2cx6fMqyig5UgHmcj4w17ezVs3ryyAn1WunoLgGwa9aswcMPP/y4Pr9kyRLauXOnZXIqI+ZuzrUnzidY8/CE18PjdLOwhGFo0zQ941q1bt3tTETyndu/0F8IwznQn6f+3kERqbRZw2233f6jR0XKC4hqECGcZ656Y9PGvG0CqN2MZycXFgbaXfyudpwm0uNI+1N1lXYXrJ3kxA4ymz/+hd1Az6Gs9ljIaxZGJhevR0n7zGBu9fq46Fw6W+vpvG2m4UTN2nmI2kIVnsR6PDnhXRo8nipEN18o5jaZtqOSW63WeDNNT5bQOTHNpQXECGAEzgAwTGKf7NXxuEUQeUS3gEBiRo4cWfonf/DnvygiWJslhzjfT+P5L7lc4LphzCaKKjRbSdQJUqXtr/YpPG0WIG3SS2c58GaBQnoiS5tjQ53/xoHb7YRc7GKOxL9t3Z+rlZPdfPTY47GwdBabDzrFdxd/8jVnWVYPD094PTzOaXI8vkC5Of3lmjVrBADGZxrj9VaiAETibNv3TJ9wKUA0kWgihAC0c0nXJZBkB2NumsF5cH9+hKuOsTcnAmKi6sQRue/b3/ilYrEoW7dtOwV512dV9xfCqCQAWhe0X2moMyg5nEh4T1cZ1NYTJsCJPkaWIPSUNGEJYgclhogNhMxJGz8DwJDAQHD89+LM3PpumvfMNuGlWfmzc+fTs3LtbOSKaQAEc8vInPn58AnFodP2o7YAHcv59seTRdDMnGZCx/IkIJECmLMhvOSpr8eTEt6lweP7EuvXr3cAEMedO5/9nOf820M7dg339S/oJDg6TuREiIiNSZLJyckqWDuTWn3NlZebr976X2jLTj3ZaMsx25A4tI+pCS47mnVQAOy999276nf/8P0vot/6la/Nk0TZJYWTSChPcEBEcibHScrUryQT9p/fhZeIoBQ/JedNx6oEZg1YfbIixvG6yw74MxkshyAIvGHE46w2sh4envB6eFxEtInqS1/1qseiKHqdMQZ79+499SQtAmvtscX/A3/2/rbUl8xjeebF7NEWfi+VOl0UMk9MjGdR6pBjJ8nMjInxo+E9d9+9UUReQrThFAvTU8sCUy4HiliFIgKxZ05KZgAFJEiTVmme35KMSVGt1scAACekbn0yY2BgQADguuuuv9OCe5vN1DKfThM6t3kyizii5cuXTwA4DAAbN26UCx1Y53GBCalzci60VERIRGjjxo1PSPrz5je/mbZu3Urv3/g7dCmyFXt4eMLr8VSgpXO+qy0jL85RkrTUxnUbac0vr3nczH0q7dlrh4dp07ZtdPnll/POnTtPO9O//OUvPzHi3p2RUfE5GLwy/4PzXg0U4AwxFzv7H33Ny35oz8c/9rFXJBCbSwW1D2rZmrrcf+99N9/xvceuArY8fKLklYWaZ0vMuRgA51aCNslauPIZ48985o3/09k/0ONICzlz2rrUipxwxL0LFu/47Cc/Nl8bFghATgS1ej0BoL/97W+r+azFwcFBt2nTpnkPzmtb9//6g3/3zwD++Wz+9lvf+gY+/al/edwm8mLg3EzKFy6u8Sml3HKKsl577bUCAK2mMSe8i8xlTsoyvlGSt785xaYnveWWW/D+jb9nT9iV++XNwxNeD4/zY3zKEFE2sW6b+5/t3LnzjL+/9dZbAQD58f+TVxySAILG1Exd1r/mlZtuu/WLL915+KgiRRCbhWmxOCKCObBnl/7bP/+rNxLRrz/88MO0Zs2ap96WKCdZRDTNzC/Veu5TlnOuTVRknqoe1jn0Diw+CMDc+t9fntcEERfaejo4OMibNm06Ky65du1abN261T75XHs8zgVBGKo5J57ISWujUUd3X/f/FpFd2Z77CenvNADzU699Zck4l8s/2rkOKt+vPDzh9fh+x6km3TPm1CUASBq1ng/89QdfMT58+Jz8a9uuCxl3VkiSBEuWL8eznv285LnPvOFrRNTCpdFUmlM9kABCFmGoOl7+2v/1nRfeeN2X9h8dflUisCAokSwVKDFxmlTx3bvvfJ1z7p1ElFx77bUK+Yo1nwePF8vB0znHSZKcbUXK+bdDpi1KDE5q0/inv9z4vh+++eY3psZlCQCdO4/nE6x1tr9/gfqx171hyy/97IZPr9+8WW3ZsGHefa5z67EMDg6qTZs2zalutm3bdkZ3nE2btjAATkze8Y5Vm5zrJOBxAbH/4M5aK0lSAgXHA/bcmTacKm028F+f3fyW59x358+TGHLCeR4WB8kYK5FY2fnII0FiXbYjP0ODtzmuCASwyreKhye8Ht//cG2FAQaJPe0SKRC0lTN3bX9k9Z/9yXu/0F5cHyf/eYr0nKc3Xsix1LVhFCOKCuju7Nj7jnf8/h/86Z/+0f9zzp2BUF8YAzBRpgsgdAY3O2HkEd5kjaFXveZVH9+zd/+r9w2PAwyIOFgA5IgBZw8P7V7+c2/5zQ0A/mXv3r0agIm0hZoTD5ETednpCS9fNN7i5re+Z6Oj9oQqMBAHco1p3HH7l57BzM84/y1flgHbiUNnpRc9l920C8Cnd3/lK3lCgnnfRhEBsmnTJqO1BvP5b1WYdyfOhVi84uqWmpvIyIkJx+gHlQ1f7BP/tmvQq398/cin/+0rwcTOvU6pAE5A4uQ4CT3FPAkAU2NDuGtsKJ7by7kzDjomgRNIHHVQtTlyOwCsxVkd2Hl4eMLr8f2PNE1l6NChC+VysHJ8uv4vH/v0F4aI6Lb16zerLVs2PKnUDRwxQA5OYNdvFv719fjCpz72yQf2DY9fl60jbUV7ByJCvTolOx979HdF5DPr1q1LfQ+al42Jc8658z0I4LydBJJaZwMnrn7hCFamOCIi6v1//MdveGTHjldqrZc2m822BXfWDeIp+6MQxZGW//jcfy0Yn5wCA8onz3pS9lkBoJ7+/JdO3nDTTR85MjzyxrHpWqbGkStz0Gyb8VlO1EQczUrkScGIEREEq6+4ovGTP/szX/3nD32A1q1b57Zt85TXwxNej+9XKwedk52DmFmdaRE+h9UgC0pyrrVv797wM5/Z/Hpmvm14+INPQiPTcVW19ddCEVHrN9708x/bdejwn43P1CxBsRzXn1Uizj62Y8fVG99/ywu3bdv25RNq33fAcyePnPHV86tDefy3GhfQOySPrg9e+aMv+ez37nvolUOHD8/7Z/BJHXTWzZuzzvemiwpLRKK1+j+/+7a37vz0v3/+d3bs3tuRt9kZ2WyW2EbOaz7MPWOkUChjw0/85MM/9srX/vxLnvOMHblvue8LHhccXl/R41JZHKBZh+dANuCcOxaQNC+Xc3DOgogCk1TJGbOuXC5j27Zt5uINmjlmfhIBKLtv/ZrMe+E9f/KBf7ts+fIaAMUMOZ4XVqCIZHjoAL7y31/8P0rlJTc4+8QTnh9fnG3MBcDmzZvVpk2b3N/++R//zD133/PKocOHEyKy83kxZWnT3LFePHuH4TPIGRPzHBWu5Ky3cI9z5Zhz/JY7/a1EJyRcmMNYOpsF+hxkvuTM3cylqaHxam283qhr0PnqiGVeuTTXeQQCa43s2rmzdNvW25f5ke/hCa/H932/M8YiioPditnNPRfphSUcbT82ZyV8slacgjsxKEgAcKG7e8/KFUv/oaiZRJwFHV+EFEHBJm70yNHXfeMbdz0XEAL5QJHz3axdiOtC4YMfzE4qHrz//ptmZqqOSbEIlIjM2+UELHNdTijbuKmAtY9auzgQERocHCQRqfyv17zis5/89GduOXB4uMys6Jjt9fR8Pt8mn+oS007NjlnzDwsIjmzaoju+dtuKz2z+zGfe+Yfvf/2mTZvc+vXr/Zzk4Qmvx/cf1q5dy81mE0EQfqoUhyzOGIDM6SfVc7+IyDFmm9Lb/PFY+uIzGmLO6extnhJP4HFcFxgczL55x2//30+sWrlcnAhnQWSZFoMVIRC5vbt30Pvf/xevB0iaxvpxf7wK57QVonyyJBBExImIPd/LiVgnzoqIrTebFq55QV93+/aHGiSOnVyI0+NZ8jSfUOdORJTWogRp1gQ30emf9xTYAEmWpvpClJjnyRSwceNGtWnTJven7/rNN9x5512vGZucTlgFyARG5IztKgIQkY7jWEdRdNIV6yiKdRxHWhHpEwjyGUgvSHOQjh49hK/8961vF5HgVBrqHh7zDe/D63HRsW3bNguA/ukTt/zb1Kt/8u1f/9Z3rp+arsI6i7bEExGds49uFkrEEGLAJtAAHBEsTuf3y/mkzyfQ2VPM2jcBuAd54gk6m+KAFfN8bDAtGBAHyVeVTZvgBgF+1tpX3b1s+ftv275r7w8b5yyIlUj2NkROtRrj8vDOPT+9Y1T+8IFPvrd51hmR5nz73I6zz4UcnK0V6Nprr5Uz+Qa2zxXOeL5AbZprst5BCn39A1yMAzjnztsym4lCsSpXerG4K+YTu9l8I4yJIYTZpKie0E5zekeZU+syM5zAhVFEP7ruxdV/3P4QbrrpJtxzzz2nGZNn0ZOeSrkh5lhYhfmRJtm0aZMLoxA7H3l0w/4jo46IlbPpKaqOchcNh0wqhKVvYJFZc82VnyS4ISJikcfvmKwojpS4xtT4wke27/ipyXpDnc7f1zmAIRBFGq4pzdrUDQC6AQw/OVO5e3jC6+FxvvM9QEQ9UyLyot/7nd969YGDR185MjZ6zB1uLkTiTLJKRExQWiLYZV/9ny8/e6reBIi/P2XO165lIjLv3/S7f/XQgw//yP7hMYD4+Ktmi485dPDAwN/+1V/8xM89a9H3hJ56Rt52xrCLBQYgYiFggAgOcIVKF7/9t97xF0v6u77SahkmOr0Ir1Kz83MFwHAopbiTVq5cfv8fv+dd+PCHP2xuueWWJ81Anc80Y9ZaByDq7euZfNpNaz4GgO655xYDjwsOAlCrtXoAsGD2zBBEcHCOl122evfd37nzZ2u1M4uIxHGEq1Ytf8H4w49dQUQuD+480/6IrIg77CMEPDzh9fjBIL00CeDj+TWvk7sAOPDoPU973je+9r3JWoO+b4U9161z2LaNfvNdf7Tttq1fO7h/+OtLicSJ4BjrZSKeGT8qX/2vf1//tle/e09q0nY1PTU6i0j4yY9//GlHpqdRDAIAafv/p0QQBGi1WvW3ve1tD59/P3IACE7ERsUOXnL5mh0/+/+9+IsXjJg8aaxcDCJCZ1cXac2zRlzNtkklIvT19anOrt6HnvtDz/uFt73pTQfx+GMVjws6hoDUGnPm/i5oG2epnc8dCtVqTT3zmc/kcrks1Wr1cQ3d/tndd9/tnnfj08+uhxFT2TeNhye8Hj8Qc7AIrVu3Ts23BuPLLr9c3bpzp/3G1+/sRZYaSGZjvHJh3/QC7BcybNq0SdauXauIaPqdb3/rX37j2/e8f7rRdMxgkYyoEIQdjBzYu/Pmb97/2L3GisMl9OEXEcwlZ1pbsmji8J5F//IvH/3Og9t3gnUEcglOl5eUCXACdPUMbFdKXW2tPSfBXDlV+5FC4tzA5s2b1eFyWS+qVufNOrl+/Xr3ZCG7zArOWay5/ga85a1vffV37vzGIWZmN8e0cmEY4uSseHEcyxvf+Ba66aanPUBEaX6E7eZvRFzaqjurzz+LW3ke5xqakw9OHrwr7U8nFAoF22w2z2gVLhQKeMY1V1ziedHDwxNejycnOJ9/z3bRm/X+X7jhBrl1505bLMSOLwahnQOzv5BF2Lp1qyUieu8HPvixr95+x7vvuveBOHfjJYiABGCtaXp8RH30o//yE6mxTyl798T4uOzdszc9cOCAwqy53+AAcLWRNs/Hx1aO0Q0BHct+JyCB2bBhgx28/XZ624/9mP1+GpAn7wziQhFvffMbv0O/9H+OzMfz//7v//7Ese8tu0+ytn/iznC+E5F7eHjC6/GDCRcEwdxdBIlgjZnT/f1vfSthyxYsXdR3eUe5CIxNWgLpS0V6gyAIAAQXbLEikrVr12oA48+44frN9z/8yM+2UmeATOxUADhrQTrA7XfcsfR4PvunhoUlBhDFERMREwcCMXS6sjMBAsUqjDFHg+RpoHIGkIfhQ3KL1FNX5ELO8vfWOTSbKA8ODraDLs+LpG7cuBEA5NKTXZpjrZxfNr2nbi+hXJtk7v2d4H1TPDzh9fB4AsIwwKZ3/uYnbrvj2yud1k4M+HQyjgyGkHOOFV9x5TXbP/J3f/vzzrk5rURFsiHn2j4EN6elS2ZdBHnORo92Ptfe3t5+AAMAhi/UKrpu3TpHRO5zH//b99z23/+zfufQSAxWAhGyACAWYmxmozwb3QWRWavjQlOCAgC4LFEIw8GKgOTUh8hOAIFFC+EZFQZmM/4SCAILEOBEA0jzVf2pOW1aALPa9Y/1zHzMCCGO4TZt2uQGBwdxvhmxNm3a9CSoiRNVVmSWmSA/3j/DWzOd2F9k3kt68WhuXi9kAdE4pu7o5iaOQo/TehAfiebhCa+HR0Z4Q9z1nbtf8D+33bb8bP5udHSyWykN55I53S9PEvOMiMy2up432gLur/35t+182brnfnnf0bEfT521Txzn4s8oPTw8PDx+oOAF6D0uGQHUTDNEZFnplEifIW0pW1acZvdy1dfe6TE8PEzWWnrthp/45yULBwji6EJm8brIvcY3sIeHh4eHJ7weTy04CIuIEsyeuhTHU6GefZ89W550KfxaCXmSg/N7lW3bthkA9Itv+pUvLlo4cA9ljqju/Nrp0qNxrJKeYgV/Mk32DDxV9j58DolnLo3uIJ2wjM4h4Qqd/aRE85XF7RwfcmGdE/wm1uPiwbs0eDylQCBKkpbeuHEj1qxZIw899BC1v65btw4AsHXrVuzFXr1582YREm6vMj8oCjhr80QUv/WWn7xl585dHx6Zqjmavyyl89SQhBRQg4ODesuWLTw4OHg6esqDg4OOjVHMc0xfe6E3aiI8ODiosXevHhwcnLfnbty40T7ZMk0RCK28ndptMZ9Veb4+wY8jTFkiGjU4OKhvueUWGhwcPLku9eDgIASXPrW2HC+PPnz4MC1atOgJZV27di0A8KXnhEKNRkPnAYdn6r94zo1P84uUhye8Hh5nNjnIHBYIQqvVNER0yui2xwXEbMoi4B746n9UUys/UNaEtkTZn37oz//jtjvu+qPRqZ29YBY4l0vJ07zWB5/UonKmmLz8x61mAz3AxKZNm+akY7tx469N1BuNfONysUy3T3wHJkIxjmp5uec1Q9jFCOg6261CYhJEZ9FOl4Q45jvZRqMuAMbPUFYDAO8d/O3GMfUOmb2+5qpTMKeA2Hb/bzWlUCxWm3mfPl1Zf/QFz264izpvtUN2JTMti4BJjFLKzKZ48kfveTee+fSnucfX3Ok/wcPDE16PHxiya3DcYsfI5EzdKe0LAhIigGRiZOyqv/jrv33zi9a+cGejPhNp0oFkCvYsIqyUQpIkllwaQHHjPX/51y88MDYFzs5ITzPNupwJzE1Slc/BPjTf07s7wwMziTJookXDG3507Yd2PLbnXTMpLBMrFgfTVpmQ+ZGQDZzk5mMCQ2BJgcSe8ijUOQcilsN7d9Jbf+VXf/ELX/rSI2kzZWZ2J2bitTYrmzFGRZG2b3nzbz17eGKKiciJs3wmmQsighCgnDnPirc4Jr/LBhBSjZlJDD1299Wf+9zn1lerVaWUmlMltt/n8VBQsLAAwnIBfUuW377uppvG2m043yNOsYaS042yx3dUEQERuSOHh/j/vv23f+8jH/nnb1rbUIA6z05jkaZO+hYsoO6+xY+87OYXPNhOLvKEgtDsI8oBgKRExG5saG/hV3717e/60Ic+dH+rZVjrE1x5rEXLtJgcuS/d+qWfmK5NgYjU6eeE45s5B4BOs8kSQlsH74wbvWOqBaSIADd66GDPT/30z73jyssv222MeZwmsbUWQcA8PT3tNn/xS8+bbiVgInawpy1rlrYyY9TudO07a49yJwh0WAhlRyoHdt/X+9a3vvUNCxcuNLVajYIgkBPb01rLhULB1Wr1xZ/+1KeWZjPt6VpPYIFj8z2gUPGLoYcnvB7f7+CTzR5nWNuyCZQxMjLc8Sfv+5O//8sPfACKAT4F+xQRKCakSYqRkRHU6nUoZmV/gJw6160bdNu2baJ3Db7j09v3Hvi9+x7ZTcR8RqJ8sSxIRIrGx0bxyX/91023fvGLJ/hqulO2pVaMsbExTE1Pg3BpzvxFBCDFtZlJvO+9735TR7n4Jucszs+9gvNUrg7Fzi68/JXr/+DmZz7zPW9605vy3MmXsJVEoFTAI0eP4J8+8pFf6+4s/1q2ITw/d5J26togKqF/0cK/BPD2L3zhCwrn6HEtAChvm+HhI/iXj3389zs6iqfUX2YCnHUYGR2BtS6bUOb8OWdKX9YmxrP3TCcCYs0jR49Gn/7UJ/+4XCocS8ncLnPGoQnGGIyMjuabODDmpsQ4G4ef8xs7lwW8jowcXfCJT3ziE3EcP2HjRsfqltBsNjE+OQnFDDur/rW38Hp4wuvxg4TjZ+tznP4ye86RwwccMOdzeWJmtiJz9uEV99SfjHPdVL7hhT/+8Mte/KLPPbh972uciMnGvJvX9eZskztkwVOMyclxOzk5PteSEDMpcZdG35OQHe+CGBNjI25ibF53T6kaHgtqk9UQAO6558K8gzXmLNvVgplRr07aenViPqvdAFpXjUsJwD333POEZ1trZfbp4xgZBZOAQJieHrfT02fuU0TEZ+vTrlhFp1M7Mc7NWeePRABnoZTCzPSkmZmenKXfgZlzJXGam8iiYo5OP7edfSYWIpLx8XE7t7F9lsl9yDNfD094Pb7PQQTEgbZtK4E7Yy4GOkZ4c6uDaqd8PfXf0AnWDoGbC4EV5JYWgQ6DSyLlNbdPPO5jt3GWO9esWUNpmuJ1r331P9z/vQdeu//IcPZeZxm9N9sGoFiMhRUDqZvT1sUa084NrEA0pywcc27Hdj0SgZWSM1fq3DNISdsVQByIiDEvCjftdxeJ46KGCi7o4r9oYKEQPXLMN3PWdhcHEXesneYDDEBIQVRBF4sdeuykxl8LYBuAhYsXaiLK3FPmUNbM2o45lVXk5NEmZxqPQqwwU53eabINwxO665KFCyICZi1r3taAWFhjAUDTHMqaWUtnHyUCgJRGrV7bfapyEBM6KuXCnMf98WfQXMua0Wk5m/6g4XMXe1wkeFkyj4uOtWvX6nq9gUOH9v9nIdDi2qvVGRaKE68s1WuWdev014kL2+P++rQf4kSc0rGMjY1/tV6rAVmq3vkZaJnrxUUdbxs2bHAA+Ofe+Kvbrr1q9XYGFIgdgc6qIMz6lLffdNNNAICXvuQlQaC1O5tTaTphlZTZ2rPtzznXpiQCrMN1a9boMDj3bM7Ht1N0LNEq5URg/i6X9VXHF8z+kIuX4PqnPy1gpbLBMQt5ab8rX5B3thmRVsT0xMkBALBsycJJolmo7kn9gE4gaqe+CCJ0VnOCsZByZ7e0GvWtrVaCtVmK5WN3ZCV09wWa5XRs98Rt+cmfevq568Sy8uxlzR9W6epCtVb7H+cEa9cOnvgHZI1FrTH1Lc0kOIcznjPV6RPrdU4mBomLhUlk7jue9Hp4wuvx/Yd167Jj8Oc//3mjxTgkECQzmtEs9AOzWmXO3dhGEBEXFUr0jBuesccYg5uuuopObU06+w9vNBpNAM1ZGdacCeOcbpZcoqzx9OvXvLejVHCSmcjn/lFESFr1an4S+rj6mJh4sQOABQsHbi+Vi5nxji/9uiWAJR24uBRvTZMU69ev51lo9yVGmyRcKB/zdQ4A+vv7/7NSqRCQ+VzOtUpo3msq41t0iqODgYGBzJbu7Kc7OzsJWUDqpVkcOYuijMKAbl57814AGFiz5liZB9euBUTQWe76amdHBwngmC/Nkqqyz5UoitwrXvXKQwDwy798QlkH15IxBmuuvfab3Z0VgojjSzZWKct2zoq6u7v+h4gmAKgnmySfh4eHxzxgkAHQnbd/cenTr71qMl8BE4BSACkRneLKfw7kF6Xt+594ne7nx5/NzCnRE+6Tq667sfqlb31rJQAafLw1BzcBAQDcsGblewPNKbJ8COmZLiJKAErW3PCCERFZnluFnrDSRHGE5954/UMAUmLVOt3zmKgFIO3uX7JXRAqzMbf8s0j+//buNrapKgwA8Puec7axFmkHsxBZwEhYSBNQwqYbrHRIgMwhBEgH+MMY8IMMEkZYFkymZTEg/lADxgBRY4wjwooag/6BP2vEAGEhUYOwsAFjk49K7GDsg7X3vP7o7dhqO7vPRvI+yZJlP27fe7569p5zzyWyLMqbfxcAQlLK3kRlFC3fSOyiGzA9NC9/8SdKSQAAGefagogs7qLCBoVmPSKG45TteP7QbOc8OvT5V3kAAB6PR8bEDESUubZkeRsAhKQQvamKNVLW2JVpnRx6vbzCCwCwYMGbaWPQ6QQRpRUXLfzFrKdU1k83iIzQnLl5B8wJoooXq6vg+fMiMglKRf2EAcRDEGlU5H6xwXzhjUzQtyYWFeRfNsex0Hi1/ejnYOQIs14hFa3d8GojESnz/AiME6tjycKC29ExV2By4+botncRAgAj5+lc2vfh/oLIhNzLyTc25ngPL0uBGg0AomDJS21VO7YtVyr9p6aWG9ldXd3mcifEWR3EvozjwL8gDCd7h4h9JzwIRMi0WGDa9BmtxcWLN5YUFl6Pf1RSRNggqxBKCREetP8QEQghQGsNWoft5hc3xQsOAUFryEJEJYU0c33UF2u/hCsgIZAOZ0ES58AiInk8HqmU6ip/47Xai41Xtt/v7AYhJUC8o5Yw8mxM5HehQEhA3Wsh+nehIiJ5vV5ExK6TJ45vrK7Z+2XLjdZFwWA7aKIhvylrRDkjjLxfxGq1wsxZuV0bXtn4/rYtmxs8Ho/0+Xxxt8yggGwhhJJKARjGGMeHfW0iJtcFmoRSaQqQtHUMQyBEDO/du2tVT0/Pseutfy4NtrcnOC5tLHN7AICoNAhQCm1muQwoFK/XC4gYPn7ki/VCydrGpmuFwWAQtNbj0qaEEIAoYEq2Q87Pe+HSvo8/2IyI2hwTYtu/QMQHhw/vLwWRdqz52rUFwWAQwv0eEEwm5qFmsYUQ5nURlBLgcEyV+QWLLnx66MB6RDS8Xi/W1DxaMugXa6CutnaZyEg/+tvvF533O+6be+P7NuyMdW4X0jMy4elZuTD32ec2vb1z+1kAECN/AQljSY4/jKUkz2tOKv++eXPm/sOflTY2Xs73++sjc5EES4MjWd6MvaaUEgzD0C6XC+fMmX2hutpbi4jBRJPd6ORpdcnSdZevtr788GFIY8x22DhxU1hrzJkx687p+lPvIGJvZJV24PKdUgpWliz76OKlK9kkhAFax71REZmmom1K9l8NZ89UmdcZ9Jsq+nkHDx6cfvTI13vabt2h9AkTUCd4aj9yDxqQ0FAZVjnJPuX4af/JHxNNHqPlRUS2yoqK+TcDd0qbm68+2dHRQcJcN02m3oZb50IIMAwDnE4n5eTknKqsrD47bZr9Kjw6RjVemYiKLZveqz9zfrpKm0BaG5hsbMNpg/HuLXqVMKExKWuyLFmx4oeqnRXfezx10ucrG/WZaLQdWK1W2Lr1rYV377avbmtrm9rZ2UnRzLcQAkZ7WX5geRGAJiPD8oScaLOd+K7um29j21V05QARDSLCqqodRR0dPetaWm7YOzsfkJQShzd57H9fOm7dGIZBdrsd7XZ78zO5zp+rd1WeQ8TueH02piqJiHD37t2ue/furWlqasrq6enpa/9jNOElm82GFovlj7y8vHPl5eWnEdEYbDyI3gcRpe/Z825pc3Prqtu3b0WeA06yPw6nfSAiGEaYbDY7PJWT07xq5ZoTLlfBr4P1UcYYe9wIjufx+OeF65GTHI9jm0omDo6V+yjjwY+xpAbp+vp6AQDg9/vH/fPNd9ZHX8mbzJrekI+lcrvd4Pf7/2sLgky+T7oBwD/U172i2+2WwyhjDUlkYYgIy8rKRCAQwFTVo8PhIKfTSckskbrdbpWKOBPFXlxcrMdpaRc9Ho8IBAKYyj7n9xdrc3vTiGON9uHR5HA4qK6uTg/hYaoBsY4nh8NBPp8vuXMBY/pqKtr7OLZ1xhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxtj/3T80CpAGq3qmxgAAAABJRU5ErkJggg==";
const TigerLogo = ({ height = 80, className = '' }) => (
  <img
    src={TIGER_LOGO_DATA}
    alt="MANSU HEALTH"
    style={{ height, width: 'auto', objectFit: 'contain' }}
    className={className}
    draggable={false}
  />
);

// 너틸러스 OFFICIAL TRAINING CENTER 로고 - 홈 화면용
const NAUT_OFFICIAL_LOGO_DATA = "data:image/png;base64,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";
const NautilusOfficialLogo = ({ height = 100, className = '' }) => (
  <img
    src={NAUT_OFFICIAL_LOGO_DATA}
    alt="NAUTILUS OFFICIAL TRAINING CENTER"
    style={{ height, width: 'auto', objectFit: 'contain' }}
    className={className}
    draggable={false}
  />
);


/* =========================================================
   ░░░ 5. UI PRIMITIVES ░░░
   ========================================================= */

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const styles = {
    success: 'bg-emerald-500 text-white',
    error: 'bg-red-500 text-white',
    warning: 'bg-amber-500 text-white',
    info: 'bg-blue-600 text-white'
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] animate-slideDown">
      <div className={`${styles[type]} px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-semibold text-sm`}>
        {type === 'success' && <Check className="w-4 h-4" />}
        {type === 'error' && <AlertCircle className="w-4 h-4" />}
        {type === 'warning' && <AlertTriangle className="w-4 h-4" />}
        {message}
      </div>
    </div>
  );
};

const Modal = ({ open, onClose, children, title }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-900 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">{title}</h3>
            <button onClick={onClose} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3.5 text-base' };
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-lg shadow-blue-500/30',
    secondary: 'bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white',
    ghost: 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-emerald-500 hover:bg-emerald-600 text-white'
  };
  return (
    <button
      className={`${sizes[size]} ${variants[variant]} font-bold rounded-xl transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const DifficultyBadge = ({ level }) => {
  const config = { 1: { label: '초급', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' }, 2: { label: '중급', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300' }, 3: { label: '고급', color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300' } };
  const c = config[level];
  return <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${c.color}`}>{c.label}</span>;
};

/* =========================================================
   ░░░ 6. MEMBER SCREENS ░░░
   ========================================================= */

/* ── Home Screen ── */
const HomeScreen = ({ settings, announcements, onNav }) => {
  return (
    <div className="space-y-5">
      {/* Hero - 흰 배경 + 파란 테두리 */}
      <div className="relative overflow-hidden rounded-3xl bg-white border-2 border-blue-600 p-7 shadow-xl shadow-blue-500/10">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600/5 rounded-full blur-3xl" />

        <div className="relative">
          <div className="flex items-center justify-center">
            <NautilusOfficialLogo height={150} />
          </div>
          <p className="text-slate-700 text-xs text-center font-semibold mt-2">대구·경북권 3번째 너틸러스 공식 지정 센터</p>
        </div>
      </div>

      {/* 공지사항 & 이벤트 - 너틸러스 미니멀 */}
      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={() => onNav('notices')} className="bg-slate-900 hover:bg-slate-800 rounded-2xl p-5 text-left active:scale-[0.98] transition relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-400/20 transition" />
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <Megaphone className="w-5 h-5 text-blue-400" strokeWidth={2.5} />
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition" />
            </div>
            <div className="text-[9px] font-black text-blue-400 tracking-[2px] mb-0.5">NOTICE</div>
            <div className="text-base font-black text-white">공지사항</div>
            <div className="text-[10px] text-slate-400 mt-1">중요 안내 확인</div>
          </div>
        </button>
        <button onClick={() => onNav('events')} className="bg-slate-900 hover:bg-slate-800 rounded-2xl p-5 text-left active:scale-[0.98] transition relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-400/20 transition" />
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <Sparkles className="w-5 h-5 text-blue-400" strokeWidth={2.5} />
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition" />
            </div>
            <div className="text-[9px] font-black text-blue-400 tracking-[2px] mb-0.5">EVENT</div>
            <div className="text-base font-black text-white">이벤트</div>
            <div className="text-[10px] text-slate-400 mt-1">진행 중인 행사</div>
          </div>
        </button>
      </div>

      {/* Main Actions - PT Booking */}
      <button onClick={() => onNav('booking')} className="w-full group">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-3xl p-6 shadow-xl shadow-blue-500/30 text-left relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition">
            <Calendar className="w-32 h-32 text-white" />
          </div>
          <div className="relative">
            <div className="text-xs font-bold text-blue-100 mb-1">매달 1회 무료</div>
            <h2 className="text-2xl font-black text-white mb-4">1:1 PT 예약</h2>
            <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur px-4 py-2 rounded-xl text-white text-xs font-bold">
              지금 예약하기 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </button>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => onNav('machines')} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-left hover:border-blue-500 transition active:scale-95">
          <Dumbbell className="w-7 h-7 text-blue-600 mb-2" />
          <div className="font-black text-slate-900 dark:text-white text-sm">머신 가이드</div>
          <div className="text-xs text-slate-500 mt-0.5">사용법·운동 영상</div>
        </button>
        <button onClick={() => onNav('routines')} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-left hover:border-blue-500 transition active:scale-95">
          <Target className="w-7 h-7 text-blue-600 mb-2" />
          <div className="font-black text-slate-900 dark:text-white text-sm">운동 루틴</div>
          <div className="text-xs text-slate-500 mt-0.5">부위별 추천</div>
        </button>
        <button onClick={() => onNav('mybookings')} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-left hover:border-blue-500 transition active:scale-95">
          <UserCheck className="w-7 h-7 text-blue-600 mb-2" />
          <div className="font-black text-slate-900 dark:text-white text-sm">내 예약</div>
          <div className="text-xs text-slate-500 mt-0.5">확인·취소</div>
        </button>
        <button onClick={() => onNav('membership')} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-left hover:border-blue-500 transition active:scale-95 relative overflow-hidden">
          <Crown className="w-7 h-7 text-amber-500 mb-2" />
          <div className="font-black text-slate-900 dark:text-white text-sm">회원권 안내</div>
          <div className="text-xs text-slate-500 mt-0.5">멤버십 · 가격</div>
        </button>
      </div>

      {/* Info link */}
      <button onClick={() => onNav('info')} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-3 active:scale-95 transition">
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
          <Info className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1 text-left">
          <div className="font-black text-slate-900 dark:text-white text-sm">센터 정보</div>
          <div className="text-xs text-slate-500">상담 · 운영시간 · 소셜미디어</div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400" />
      </button>
    </div>
  );
};

/* ── Booking Screen ── */
const BookingScreen = ({ slots, members, settings, currentUser, onBook, onWaitlist, showToast }) => {
  const [step, setStep] = useState('purpose'); // purpose | datetime
  const [purpose, setPurpose] = useState(null);
  const [selectedDate, setSelectedDate] = useState(fmtDate(new Date()));
  const [bookingSlot, setBookingSlot] = useState(null);
  const [waitlistSlot, setWaitlistSlot] = useState(null);

  // Generate next 14 days
  const datesAvail = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      arr.push(fmtDate(d));
    }
    return arr;
  }, []);

  const daySlots = useMemo(() => {
    return slots
      .filter(s => s.date === selectedDate)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [slots, selectedDate]);

  // 목적 선택 단계
  if (step === 'purpose') {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-black text-slate-900 mb-1">PT 예약</h2>
          <p className="text-sm text-slate-500">매월 1회 무료 · 어떤 상담이 필요하세요?</p>
        </div>

        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-md shadow-blue-500/40 ring-4 ring-blue-200">1</div>
            <span className="text-[11px] font-bold text-blue-600">목적 선택</span>
          </div>
          <div className="w-6 h-0.5 bg-slate-200 rounded" />
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center text-xs font-black">2</div>
            <span className="text-[11px] font-bold text-slate-400">날짜·시간</span>
          </div>
          <div className="w-6 h-0.5 bg-slate-200 rounded" />
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center text-xs font-black">3</div>
            <span className="text-[11px] font-bold text-slate-400">완료</span>
          </div>
        </div>

        <div className="text-xs font-bold text-slate-500 mt-2 mb-2 px-1">상담 목적</div>

        <button
          onClick={() => { setPurpose('운동을 배우고 싶어요'); setStep('datetime'); }}
          className="w-full bg-white border-2 border-slate-200 hover:border-blue-500 rounded-3xl p-6 text-left transition active:scale-95 group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 flex-shrink-0">
              <Dumbbell className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-bold text-blue-600 tracking-widest mb-0.5">TRAINING</div>
              <div className="text-lg font-black text-slate-900 mb-0.5">운동을 배우고 싶어요</div>
              <div className="text-xs text-slate-500">머신 사용법 · 자세 교정 · 운동 루틴</div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition" />
          </div>
        </button>

        <button
          onClick={() => { setPurpose('맞춤 식단을 상담하고 싶어요'); setStep('datetime'); }}
          className="w-full bg-white border-2 border-slate-200 hover:border-emerald-500 rounded-3xl p-6 text-left transition active:scale-95 group"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 flex-shrink-0">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-bold text-emerald-600 tracking-widest mb-0.5">NUTRITION</div>
              <div className="text-lg font-black text-slate-900 mb-0.5">맞춤 식단을 상담하고 싶어요</div>
              <div className="text-xs text-slate-500">목표별 식단 · 영양 관리 · 체중 변화</div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition" />
          </div>
        </button>

        <div className="bg-blue-50 rounded-2xl p-4 mt-3">
          <p className="text-[11px] font-bold text-blue-700 mb-1">📌 안내</p>
          <p className="text-xs text-slate-700 leading-relaxed">
            매월 1회 무료로 1:1 PT 예약이 가능합니다. 신청 후 트레이너 승인을 거쳐 확정됩니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 mb-1">PT 예약</h2>
          <p className="text-sm text-slate-500">트레이너 {settings.trainerName} · 매월 1회 무료</p>
        </div>
        <button onClick={() => { setStep('purpose'); setPurpose(null); }} className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg">
          <ChevronLeft className="w-3.5 h-3.5 inline -mt-0.5" /> 목적 변경
        </button>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center justify-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
          <span className="text-[11px] font-bold text-emerald-600">목적</span>
        </div>
        <div className="w-6 h-0.5 bg-emerald-500 rounded" />
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-md shadow-blue-500/40 ring-4 ring-blue-200">2</div>
          <span className="text-[11px] font-bold text-blue-600">날짜·시간</span>
        </div>
        <div className="w-6 h-0.5 bg-slate-200 rounded" />
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center text-xs font-black">3</div>
          <span className="text-[11px] font-bold text-slate-400">완료</span>
        </div>
      </div>

      {/* 선택한 목적 표시 */}
      <div className={`rounded-2xl p-4 flex items-center gap-3 ${
        purpose === '운동을 배우고 싶어요' ? 'bg-blue-50 border border-blue-200' : 'bg-emerald-50 border border-emerald-200'
      }`}>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
          purpose === '운동을 배우고 싶어요' ? 'bg-blue-600' : 'bg-emerald-600'
        }`}>
          {purpose === '운동을 배우고 싶어요' ? <Dumbbell className="w-5 h-5 text-white" /> : <Heart className="w-5 h-5 text-white" />}
        </div>
        <div className="flex-1">
          <div className="text-[10px] font-bold text-slate-500">선택한 상담</div>
          <div className="text-sm font-black text-slate-900">{purpose}</div>
        </div>
      </div>

      {/* 전체 슬롯이 하나도 없을 때 - 트레이너 일정 미등록 상태 */}
      {slots.filter(s => !isPastSlot(s.date, s.time)).length === 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/40 dark:to-cyan-950/40 border-2 border-blue-200 dark:border-blue-800/40 rounded-2xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-black text-slate-900 dark:text-white mb-1 text-sm">아직 등록된 PT 시간이 없어요</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                트레이너 {settings.trainerName}님이 가능한 시간을 등록하면 여기에 표시됩니다.
                직접 카카오톡으로 문의도 가능해요!
              </p>
            </div>
          </div>
          <a
            href={settings.kakaoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full block text-center bg-gradient-to-r from-yellow-400 to-amber-500 text-amber-900 font-bold rounded-xl px-4 py-2.5 text-sm shadow active:scale-95 transition"
          >
            <MessageCircle className="w-3.5 h-3.5 inline mr-1.5" />
            카카오톡으로 문의하기
          </a>
        </div>
      )}

      {/* Date Picker */}
      <div>
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 px-1">날짜 선택</div>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {datesAvail.map(d => {
            const dt = new Date(d);
            const isToday = d === fmtDate(new Date());
            const isSelected = d === selectedDate;
            const slotCount = slots.filter(s => s.date === d && s.status === 'available').length;
            return (
              <button
                key={d}
                onClick={() => setSelectedDate(d)}
                className={`flex-shrink-0 w-16 py-3 rounded-2xl flex flex-col items-center transition active:scale-95 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/40'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className={`text-[10px] font-bold ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                  {isToday ? '오늘' : DAYS_KO[dt.getDay()]}
                </div>
                <div className="text-xl font-black mt-0.5">{dt.getDate()}</div>
                {slotCount > 0 && (
                  <div className={`text-[9px] font-bold mt-0.5 ${isSelected ? 'text-blue-100' : 'text-emerald-500'}`}>
                    {slotCount}자리
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Slot list */}
      <div>
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 px-1">
          {fmtDisplay(selectedDate)} 시간 선택
        </div>
        {daySlots.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center">
            <Calendar className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-500">이 날짜는 예약 가능 시간이 없어요</p>
            <p className="text-xs text-slate-400 mt-1">다른 날짜를 선택해주세요</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {daySlots.map(slot => {
              const past = isPastSlot(slot.date, slot.time);
              const isAvailable = slot.status === 'available' && !past;
              const isPendingMine = slot.status === 'pending';
              const isConfirmed = slot.status === 'confirmed';
              const waitlistCount = slot.waitlist?.length || 0;

              return (
                <button
                  key={slot.id}
                  disabled={past || (!isAvailable && !isConfirmed && !isPendingMine)}
                  onClick={() => {
                    if (isAvailable) setBookingSlot(slot);
                    else if (!past) setWaitlistSlot(slot);
                  }}
                  className={`p-4 rounded-2xl text-left transition active:scale-95 ${
                    isAvailable
                      ? 'bg-white dark:bg-slate-900 border-2 border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30'
                      : isPendingMine
                      ? 'bg-amber-50 dark:bg-amber-900/30 border-2 border-amber-500'
                      : isConfirmed
                      ? 'bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700'
                      : 'bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-lg font-black text-slate-900 dark:text-white">{slot.time}</div>
                    {isAvailable && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                  </div>
                  <div className={`text-[10px] font-bold ${
                    isAvailable ? 'text-blue-600' :
                    isPendingMine ? 'text-amber-600' :
                    isConfirmed ? 'text-slate-500' :
                    'text-slate-400'
                  }`}>
                    {past ? '지난 시간' :
                     isAvailable ? '예약 가능' :
                     isPendingMine ? '승인 대기' :
                     isConfirmed ? `마감${waitlistCount > 0 ? ` · 대기 ${waitlistCount}` : ''}` :
                     '마감'}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {bookingSlot && (
        <BookingFormModal
          slot={bookingSlot}
          currentUser={currentUser}
          members={members}
          settings={settings}
          purpose={purpose}
          onClose={() => setBookingSlot(null)}
          onConfirm={onBook}
          showToast={showToast}
        />
      )}
      {waitlistSlot && (
        <WaitlistFormModal
          slot={waitlistSlot}
          currentUser={currentUser}
          settings={settings}
          onClose={() => setWaitlistSlot(null)}
          onConfirm={onWaitlist}
          showToast={showToast}
        />
      )}
    </div>
  );
};

/* ── Booking Form ── */
const BookingFormModal = ({ slot, currentUser, members, settings, purpose, onClose, onConfirm, showToast }) => {
  const [note, setNote] = useState('');
  const [step, setStep] = useState('form');

  const submit = () => {
    if (!currentUser) return showToast('로그인이 필요합니다', 'error');

    const member = members.find(m => m.id === currentUser.id);
    const now = new Date();
    const thisMonth = fmtMonth(now);

    // Check monthly limit
    if (member && member.lastBookingMonth === thisMonth && member.bookingsThisMonth >= settings.monthlyLimit) {
      return showToast(`매월 ${settings.monthlyLimit}회만 신청 가능합니다`, 'error');
    }
    // Check no-show restriction
    if (member && member.noShowCount >= settings.noShowLimit) {
      return showToast(`노쇼 ${settings.noShowLimit}회로 신청이 제한되었습니다. 트레이너에게 문의하세요.`, 'error');
    }

    onConfirm({ slotId: slot.id, note, purpose });
    setStep('confirm');
  };

  if (step === 'confirm') {
    return (
      <Modal open onClose={onClose}>
        {/* Progress Stepper - all done */}
        <div className="flex items-center justify-center gap-2 mb-5">
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
            <span className="text-[11px] font-bold text-emerald-600">선택</span>
          </div>
          <div className="w-6 h-0.5 bg-emerald-500 rounded" />
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/40 ring-4 ring-emerald-100 dark:ring-emerald-900"><Check className="w-3.5 h-3.5" /></div>
            <span className="text-[11px] font-bold text-emerald-600">완료</span>
          </div>
        </div>

        <div className="text-center py-2">
          <div className="w-16 h-16 mx-auto bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center mb-4 animate-pulse">
            <Check className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">신청 완료!</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
            {fmtDisplay(slot.date)} {slot.time}
          </p>
          <p className="text-xs text-amber-600 dark:text-amber-400 mb-5 font-semibold">
            아직 확정 전이에요. 트레이너 승인 후 확정됩니다.
          </p>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-4 mb-5">
            <p className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-2">⚡ 빠른 확정 팁</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              카카오톡 오픈채팅으로 트레이너 {settings.trainerName}에게 메시지를 보내면 더 빠르게 확정됩니다.
            </p>
          </div>
          <div className="space-y-2">
            <a
              href={settings.kakaoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-lg shadow-blue-500/30 font-bold rounded-xl px-6 py-3.5 text-base active:scale-95 transition"
            >
              <MessageCircle className="w-4 h-4 inline mr-2" />
              카카오톡으로 알리기
            </a>
            <Button variant="secondary" size="lg" className="w-full" onClick={onClose}>닫기</Button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open onClose={onClose} title="PT 예약 신청">
      {/* Progress Stepper */}
      <div className="flex items-center justify-center gap-2 mb-5">
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-md shadow-blue-500/40">1</div>
          <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">시간 확인</span>
        </div>
        <div className="w-6 h-0.5 bg-blue-500 rounded" />
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shadow-md shadow-blue-500/40 ring-4 ring-blue-200 dark:ring-blue-900">2</div>
          <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">신청</span>
        </div>
        <div className="w-6 h-0.5 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-black">3</div>
          <span className="text-[11px] font-bold text-slate-400">완료</span>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-950/30 rounded-2xl p-4 mb-4">
        <div className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">선택한 시간</div>
        <div className="text-lg font-black text-slate-900 dark:text-white">
          {fmtDisplay(slot.date)} · {slot.time}
        </div>
      </div>

      {/* 선택한 상담 목적 */}
      {purpose && (
        <div className={`rounded-2xl p-3 mb-4 flex items-center gap-3 ${
          purpose === '운동을 배우고 싶어요' ? 'bg-blue-50 border border-blue-200' : 'bg-emerald-50 border border-emerald-200'
        }`}>
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
            purpose === '운동을 배우고 싶어요' ? 'bg-blue-600' : 'bg-emerald-600'
          }`}>
            {purpose === '운동을 배우고 싶어요' ? <Dumbbell className="w-4 h-4 text-white" /> : <Heart className="w-4 h-4 text-white" />}
          </div>
          <div className="flex-1">
            <div className="text-[10px] font-bold text-slate-500">상담 목적</div>
            <div className="text-sm font-black text-slate-900">{purpose}</div>
          </div>
        </div>
      )}

      {/* 회원 정보 자동 표시 */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 mb-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-black flex-shrink-0">
          {currentUser?.name?.[0] || '?'}
        </div>
        <div className="flex-1">
          <div className="text-[10px] font-bold text-slate-500">신청자</div>
          <div className="font-black text-slate-900 dark:text-white">
            {currentUser?.name} <span className="text-xs text-slate-400 ml-1">****-{currentUser?.phone4}</span>
          </div>
        </div>
        <UserCheck className="w-5 h-5 text-emerald-500" />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 block">메모 (선택)</label>
        <textarea
          placeholder="운동 목표, 부상 부위, 특이사항 등"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm outline-none transition resize-none"
        />
      </div>

      <div className="mt-5 space-y-2">
        <Button variant="primary" size="lg" className="w-full" onClick={submit}>예약 신청하기</Button>
        <Button variant="ghost" size="md" className="w-full" onClick={onClose}>취소</Button>
      </div>
      <p className="text-[10px] text-slate-400 text-center mt-3 leading-relaxed">
        • 매월 1회 무료 · 6시간 전까지 취소 가능 · 노쇼 3회 시 신청 제한
      </p>
    </Modal>
  );
};

/* ── Waitlist Form ── */
const WaitlistFormModal = ({ slot, currentUser, settings, onClose, onConfirm, showToast }) => {
  const submit = () => {
    if (!currentUser) return showToast('로그인이 필요합니다', 'error');
    onConfirm({ slotId: slot.id });
    onClose();
  };

  return (
    <Modal open onClose={onClose} title="대기자 등록">
      <div className="bg-amber-50 dark:bg-amber-900/30 rounded-2xl p-4 mb-4">
        <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">⏳ 대기 신청</div>
        <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
          {fmtDisplay(slot.date)} · {slot.time}
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-400">
          예약자 취소 시 순서대로 알림을 받게 됩니다.
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 mb-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black flex-shrink-0">
          {currentUser?.name?.[0] || '?'}
        </div>
        <div className="flex-1">
          <div className="text-[10px] font-bold text-slate-500">대기 신청자</div>
          <div className="font-black text-slate-900 dark:text-white">
            {currentUser?.name} <span className="text-xs text-slate-400 ml-1">****-{currentUser?.phone4}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Button variant="primary" size="lg" className="w-full bg-amber-500 hover:bg-amber-600 shadow-amber-500/30" onClick={submit}>
          대기 등록
        </Button>
        <Button variant="ghost" size="md" className="w-full" onClick={onClose}>취소</Button>
      </div>
    </Modal>
  );
};

/* ── My Bookings ── */
const MyBookingsScreen = ({ slots, settings, currentUser, onCancel, showToast }) => {
  const name = currentUser?.name || '';
  const phone4 = currentUser?.phone4 || '';

  const mySlots = useMemo(() => {
    if (!currentUser) return [];
    return slots.filter(s => {
      if (s.booking && s.booking.name === name && s.booking.phone4 === phone4) return true;
      if (s.waitlist?.some(w => w.name === name && w.phone4 === phone4)) return true;
      return false;
    }).sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  }, [slots, name, phone4, currentUser]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">내 예약</h2>
        <p className="text-sm text-slate-500">예약 현황을 확인하고 취소할 수 있어요</p>
      </div>

      <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-950/30 rounded-2xl p-3 px-4">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-black text-sm">
          {name[0]}
        </div>
        <div className="flex-1 text-sm">
          <span className="font-bold text-slate-900 dark:text-white">{name}</span>
          <span className="text-slate-400 mx-1.5">·</span>
          <span className="text-slate-500 dark:text-slate-400">****-{phone4}</span>
        </div>
      </div>

      {mySlots.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center">
          <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <p className="font-bold text-slate-500 mb-1">예약 내역이 없어요</p>
          <p className="text-xs text-slate-400">PT 예약 페이지에서 신청해보세요</p>
        </div>
      ) : (
        <div className="space-y-2">
          {mySlots.map(slot => {
            const isMine = slot.booking?.name === name && slot.booking?.phone4 === phone4;
            const isWaitlist = !isMine;
            const hours = hoursUntil(slot.date, slot.time);
            const canCancel = hours > settings.cancelHoursBefore;

            return (
              <div key={slot.id} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-base font-black text-slate-900 dark:text-white">
                      {fmtDisplay(slot.date)} · {slot.time}
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      {isWaitlist ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 rounded">대기 중</span>
                      ) : slot.status === 'pending' ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 rounded">승인 대기</span>
                      ) : slot.status === 'confirmed' ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded">예약 확정</span>
                      ) : null}
                      {isMine && !canCancel && hours > 0 && (
                        <span className="text-[10px] text-red-500 font-semibold">취소 마감</span>
                      )}
                    </div>
                  </div>
                  {((isMine && canCancel) || isWaitlist) && (
                    <button
                      onClick={() => onCancel(slot.id, name, phone4, isWaitlist)}
                      className="text-xs text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg"
                    >
                      {isWaitlist ? '대기 취소' : '예약 취소'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ── Machine Catalog ── */
const MachineCatalogScreen = ({ machines, userPrefs, onMachineSelect, onTogglePref }) => {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    let list = machines;
    if (cat !== 'all') list = list.filter(m => m.category === cat);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.primary.some(p => p.toLowerCase().includes(q)) ||
        m.secondary.some(p => p.toLowerCase().includes(q))
      );
    }
    return list;
  }, [machines, cat, query]);

  const favorites = userPrefs.favorites || [];
  const recents = (userPrefs.recents || []).slice(0, 5);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">머신 가이드</h2>
        <p className="text-sm text-slate-500">너틸러스 정품 머신 사용법 · 운동법</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="머신명 · 부위 검색"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-blue-500 text-slate-900 dark:text-white font-semibold outline-none transition"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <button onClick={() => setCat('all')} className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition active:scale-95 ${cat === 'all' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}`}>
          전체
        </button>
        {CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)} className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition active:scale-95 ${cat === c.id ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}`}>
            {c.emoji} {c.name}
          </button>
        ))}
      </div>

      {/* Favorites */}
      {favorites.length > 0 && cat === 'all' && !query && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">즐겨찾기</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {favorites.map(id => {
              const m = machines.find(x => x.id === id);
              if (!m) return null;
              return (
                <button key={id} onClick={() => onMachineSelect(m)} className="flex-shrink-0 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 text-left active:scale-95">
                  <div className="text-xs font-bold text-blue-600 mb-1">{m.line}</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white leading-tight">{m.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Recents */}
      {recents.length > 0 && cat === 'all' && !query && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">최근 본 머신</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {recents.map(id => {
              const m = machines.find(x => x.id === id);
              if (!m) return null;
              const catInfo = CATEGORIES.find(c => c.id === m.category);
              return (
                <button key={id} onClick={() => onMachineSelect(m)} className="flex-shrink-0 w-40 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 text-left active:scale-95">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-base">{catInfo?.emoji}</span>
                    <span className="text-[10px] font-bold text-slate-500">{m.line}</span>
                  </div>
                  <div className="text-xs font-black text-slate-900 dark:text-white leading-tight line-clamp-2">{m.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Machine List */}
      <div className="space-y-2.5">
        {filtered.map(m => {
          const isFav = favorites.includes(m.id);
          const catInfo = CATEGORIES.find(c => c.id === m.category);
          return (
            <div key={m.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <button onClick={() => onMachineSelect(m)} className="w-full p-4 text-left active:bg-slate-50 dark:active:bg-slate-800">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-xl">
                    {catInfo?.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">{m.line}</span>
                      <DifficultyBadge level={m.difficulty} />
                    </div>
                    <div className="font-black text-slate-900 dark:text-white text-sm">{m.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {m.primary.join(' · ')}
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); onTogglePref('favorites', m.id); }}
                    className="flex-shrink-0 p-1.5"
                  >
                    <Heart className={`w-5 h-5 ${isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-300 dark:text-slate-600'}`} />
                  </button>
                </div>
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">검색 결과가 없어요</div>
        )}
      </div>
    </div>
  );
};

/* ── Machine Detail ── */
const MachineDetailScreen = ({ machine, userPrefs, onBack, onTogglePref }) => {
  const isFav = (userPrefs.favorites || []).includes(machine.id);
  const catInfo = CATEGORIES.find(c => c.id === machine.category);

  return (
    <div className="space-y-4 pb-6">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-bold text-slate-600 dark:text-slate-300">
        <ChevronLeft className="w-5 h-5" />
        머신 목록
      </button>

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 rounded-3xl p-6 text-white relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 text-9xl opacity-10">{catInfo?.emoji}</div>
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold tracking-widest bg-white/20 backdrop-blur px-2 py-1 rounded">{machine.line}</span>
            <DifficultyBadge level={machine.difficulty} />
          </div>
          <h1 className="text-2xl font-black mb-2 leading-tight">{machine.name}</h1>
          <p className="text-blue-100/90 text-sm leading-relaxed">{machine.description}</p>
        </div>
      </div>

      {/* Quick info */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3">
          <div className="text-[10px] font-bold text-slate-500 mb-1">자극 부위</div>
          <div className="text-xs font-black text-slate-900 dark:text-white leading-relaxed">{machine.primary.join(', ')}</div>
          {machine.secondary.length > 0 && (
            <div className="text-[10px] text-slate-400 mt-1">보조: {machine.secondary.join(', ')}</div>
          )}
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3">
          <div className="text-[10px] font-bold text-slate-500 mb-1">권장 세트·횟수</div>
          <div className="text-xs font-black text-slate-900 dark:text-white">{machine.sets}</div>
          <div className="text-[10px] text-slate-400 mt-1">{machine.reps}</div>
        </div>
      </div>

      {/* Muscle Visualization */}
      <div className="bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 dark:from-rose-950/30 dark:via-orange-950/30 dark:to-amber-950/30 border border-rose-200 dark:border-rose-900/30 rounded-2xl p-5">
        <h3 className="text-sm font-black text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-rose-600" />
          타겟 근육
        </h3>
        <div className="space-y-2">
          {machine.primary.map((muscle, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0" />
              <span className="text-sm font-bold text-slate-900 dark:text-white flex-1">{muscle}</span>
              <span className="text-[10px] font-black px-2 py-0.5 bg-rose-500 text-white rounded">주근육</span>
            </div>
          ))}
          {machine.secondary.map((muscle, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex-1">{muscle}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-400 text-white rounded">보조</span>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
        <h3 className="text-sm font-black text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
          <PlayCircle className="w-4 h-4 text-blue-600" />
          사용법
        </h3>
        <ol className="space-y-2.5">
          {machine.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg flex items-center justify-center text-xs font-black">{i + 1}</span>
              <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Cautions */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-2xl p-5">
        <h3 className="text-sm font-black text-amber-800 dark:text-amber-200 mb-3 flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4" />
          주의사항
        </h3>
        <ul className="space-y-1.5">
          {machine.cautions.map((c, i) => (
            <li key={i} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex gap-2">
              <span className="text-amber-500">•</span>
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Video Section */}
      {machine.videoUrl ? (
        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="bg-gradient-to-r from-red-500 to-rose-600 px-4 py-2.5 flex items-center gap-2">
            <Youtube className="w-4 h-4 text-white" />
            <span className="text-xs font-black text-white tracking-wide">운동 영상 가이드</span>
          </div>
          <div className="aspect-video bg-black">
            <iframe
              src={getYoutubeEmbed(machine.videoUrl)}
              className="w-full h-full"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              title={machine.name}
            />
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800/50 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 mx-auto bg-slate-200 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-3">
            <Video className="w-7 h-7 text-slate-400 dark:text-slate-600" />
          </div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">운동 영상 준비 중</p>
          <p className="text-[11px] text-slate-400">관리자가 곧 영상을 등록할 예정입니다</p>
        </div>
      )}

      {/* Fav button */}
      <button
        onClick={() => onTogglePref('favorites', machine.id)}
        className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition active:scale-95 ${
          isFav
            ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
        }`}
      >
        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
        {isFav ? '즐겨찾기 해제' : '즐겨찾기 추가'}
      </button>
    </div>
  );
};

/* ── Routines ── */
const RoutinesScreen = ({ machines, onMachineSelect }) => {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">운동 루틴</h2>
        <p className="text-sm text-slate-500">부위별 추천 머신 순서</p>
      </div>

      {ROUTINES.map(r => (
        <div key={r.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-white">
            <div className="text-4xl mb-2">{r.emoji}</div>
            <h3 className="text-xl font-black mb-1">{r.name}</h3>
            <p className="text-xs text-blue-100 leading-relaxed">{r.description}</p>
          </div>
          <div className="p-4 space-y-2">
            {r.machines.map((mid, idx) => {
              const m = machines.find(x => x.id === mid);
              if (!m) return null;
              return (
                <button
                  key={mid}
                  onClick={() => onMachineSelect(m)}
                  className="w-full flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-left active:scale-95"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xs font-black">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400">{m.line}</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{m.name}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ── 공지사항 / 이벤트 화면 ── */
const NoticeImageSlider = ({ images }) => {
  const [idx, setIdx] = useState(0);
  if (!images || images.length === 0) return null;

  const next = () => setIdx(i => (i + 1) % images.length);
  const prev = () => setIdx(i => (i - 1 + images.length) % images.length);

  return (
    <div className="relative w-full bg-slate-100">
      <img
        src={images[idx]}
        alt={`${idx + 1}/${images.length}`}
        className="w-full h-auto object-contain max-h-[500px]"
        draggable={false}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* 카운터 + 인디케이터 */}
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            {idx + 1} / {images.length}
          </div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const NoticesEventsScreen = ({ announcements, type, onBack }) => {
  const isNotice = type === 'notice';
  const items = announcements
    .filter(a => a.active && (a.type || 'notice') === type)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const title = isNotice ? '공지사항' : '이벤트';
  const subtitle = isNotice ? '센터 안내 사항' : '진행 중인 이벤트';
  const Icon = isNotice ? Megaphone : Sparkles;

  return (
    <div className="space-y-4 pb-6">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-bold text-slate-600">
        <ChevronLeft className="w-5 h-5" />
        홈으로
      </button>

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500 tracking-wider">{subtitle.toUpperCase()}</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <Icon className="w-14 h-14 mx-auto mb-3 text-slate-300" />
          <p className="font-bold text-slate-500 mb-1">
            {isNotice ? '등록된 공지사항이 없어요' : '진행 중인 이벤트가 없어요'}
          </p>
          <p className="text-xs text-slate-400">
            {isNotice ? '새로운 공지가 등록되면 여기에 표시됩니다' : '곧 새로운 이벤트가 시작될 예정입니다'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(item => {
            // 기존 imageUrl 호환
            const itemImages = item.images && item.images.length > 0
              ? item.images
              : (item.imageUrl ? [item.imageUrl] : []);

            return (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                {itemImages.length > 0 && <NoticeImageSlider images={itemImages} />}
                <div className="p-5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 mb-3 rounded bg-slate-900 text-white">
                    <Icon className="w-3 h-3" />
                    <span className="text-[10px] font-black tracking-widest">{isNotice ? 'NOTICE' : 'EVENT'}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-2 leading-tight">{item.title}</h3>
                  {item.body && (
                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{item.body}</p>
                  )}
                  {item.createdAt && (
                    <div className="text-[10px] text-slate-400 mt-3 font-bold tracking-wider">
                      {new Date(item.createdAt).toLocaleDateString('ko-KR')}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ── Center Info ── */
const InfoScreen = ({ settings }) => {
  return (
    <div className="space-y-4 pb-6">
      <div>
        <h2 className="text-2xl font-black text-slate-900 mb-1">센터 정보</h2>
      </div>

      {/* Phone */}
      <a href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`} className="block">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center gap-4 active:scale-95 transition">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Phone className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="flex-1">
            <div className="text-[11px] font-bold text-slate-500">전화 문의</div>
            <div className="font-black text-slate-900">{settings.phone}</div>
          </div>
          <ExternalLink className="w-4 h-4 text-slate-400" />
        </div>
      </a>

      {/* Kakao */}
      <a href={settings.kakaoLink} target="_blank" rel="noopener noreferrer" className="block">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center gap-4 active:scale-95 transition">
          <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="flex-1">
            <div className="text-[11px] font-bold text-slate-500">카카오톡 오픈채팅</div>
            <div className="font-black text-slate-900">MANSU HEALTH</div>
          </div>
          <ExternalLink className="w-4 h-4 text-slate-400" />
        </div>
      </a>

      {/* Naver Place - 공식 홈페이지 */}
      {settings.naverPlaceLink && (
        <a href={settings.naverPlaceLink} target="_blank" rel="noopener noreferrer" className="block">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center gap-4 active:scale-95 transition">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600 fill-current">
                <path d="M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845Z"/>
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-[11px] font-bold text-slate-500">네이버 공식 홈페이지</div>
              <div className="font-black text-slate-900">MANSU HEALTH</div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </div>
        </a>
      )}

      {/* Instagram - 공식 인스타그램 */}
      {settings.instagramLink && (
        <a href={settings.instagramLink} target="_blank" rel="noopener noreferrer" className="block">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center gap-4 active:scale-95 transition">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-orange-400 rounded-xl flex items-center justify-center flex-shrink-0">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-[11px] font-bold text-slate-500">공식 인스타그램</div>
              <div className="font-black text-slate-900">@mansu._.health</div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </div>
        </a>
      )}

      {/* Hours */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-blue-600" />
          <span className="font-black text-sm text-slate-900 dark:text-white">운영 시간</span>
          <span className="ml-auto text-[10px] font-bold text-emerald-500 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded">연중무휴</span>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">평일</span>
            <span className="font-bold text-slate-900 dark:text-white">05:00 ~ 24:00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">토요일</span>
            <span className="font-bold text-slate-900 dark:text-white">05:00 ~ 19:00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">일요일</span>
            <span className="font-bold text-slate-900 dark:text-white">09:00 ~ 19:00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Membership Plans ── */
const MembershipScreen = ({ settings }) => {
  const iconMap = { flame: Flame, trophy: Trophy, gem: Gem, crown: Crown };
  const [tab, setTab] = useState('membership'); // membership | pt

  const plans = tab === 'membership' ? MEMBERSHIPS : PT_PACKAGES;

  return (
    <div className="space-y-4 pb-6">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">회원권 안내</h2>
        <p className="text-sm text-slate-500">MEMBERSHIP & PT · VAT 포함 가격</p>
      </div>

      {/* Top brand badge */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-5 text-white relative overflow-hidden">
        <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/15 rounded-full blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 mb-2 bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-full">
            <Crown className="w-3 h-3 text-amber-300" />
            <span className="text-[10px] font-black text-blue-200 tracking-widest">NAUTILUS OFFICIAL CENTER</span>
          </div>
          <div className="text-lg font-black mb-1" style={{ fontFamily: "'Bebas Neue',sans-serif", letterSpacing: '2px' }}>
            MANSU HEALTH × NAUTILUS®
          </div>
          <p className="text-xs text-blue-200/70">12종 너틸러스 정품 머신 · 트레이너 {settings.trainerName}</p>
        </div>
      </div>

      {/* 카테고리 탭 */}
      <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
        <button
          onClick={() => setTab('membership')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition flex items-center justify-center gap-1.5 ${
            tab === 'membership'
              ? 'bg-white dark:bg-slate-900 shadow text-slate-900 dark:text-white'
              : 'text-slate-500'
          }`}
        >
          <Crown className="w-3.5 h-3.5" />
          일반 회원권
        </button>
        <button
          onClick={() => setTab('pt')}
          className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition flex items-center justify-center gap-1.5 ${
            tab === 'pt'
              ? 'bg-white dark:bg-slate-900 shadow text-slate-900 dark:text-white'
              : 'text-slate-500'
          }`}
        >
          <Dumbbell className="w-3.5 h-3.5" />
          개인 PT
        </button>
      </div>

      {/* 탭 헤더 */}
      {tab === 'membership' ? (
        <div className="text-center py-2">
          <div className="text-[11px] font-black text-blue-600 dark:text-blue-400 tracking-widest mb-1">MEMBERSHIP</div>
          <div className="text-lg font-black text-slate-900 dark:text-white">자유 이용 회원권</div>
          <p className="text-[11px] text-slate-500 mt-0.5">매월 1회 무료 PT 포함 · 시설 자유 이용</p>
        </div>
      ) : (
        <div className="text-center py-2">
          <div className="text-[11px] font-black text-amber-600 dark:text-amber-400 tracking-widest mb-1">PERSONAL TRAINING</div>
          <div className="text-lg font-black text-slate-900 dark:text-white">1:1 개인 레슨 수강료</div>
          <p className="text-[11px] text-slate-500 mt-0.5">시설 이용료 별도 없음 · 주 2~3회 권장</p>
        </div>
      )}

      {/* Plans */}
      <div className="space-y-3 animate-fadeIn" key={tab}>
        {plans.map(plan => {
          const Icon = iconMap[plan.icon];
          return (
            <div key={plan.id} className={`relative bg-white dark:bg-slate-900 rounded-3xl border-2 overflow-hidden ${
              plan.recommended ? 'border-amber-400 shadow-xl shadow-amber-500/20' : 'border-slate-200 dark:border-slate-800'
            }`}>
              {plan.recommended && (
                <div className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 z-10">
                  <Star className="w-2.5 h-2.5 fill-current" />
                  추천
                </div>
              )}

              <div className={`bg-gradient-to-r ${plan.gradient} p-5 text-white relative overflow-hidden`}>
                <div className="absolute -right-2 -bottom-2 opacity-15">
                  <Icon className="w-24 h-24" />
                </div>
                <div className="relative">
                  <div className="text-[10px] font-bold opacity-80 tracking-widest mb-1">{plan.tagline}</div>
                  <div className="text-xl font-black mb-0.5" style={{ fontFamily: "'Bebas Neue',sans-serif", letterSpacing: '1px' }}>{plan.name}</div>
                  <div className="text-xs opacity-85">{plan.kr}{plan.duration ? ` · ${plan.duration}` : ''}{plan.sessions ? ` · ${plan.sessions}회` : ''}</div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">{plan.price.toLocaleString()}</span>
                  <span className="text-sm text-slate-500 font-bold">원</span>
                </div>
                {plan.perSession && (
                  <div className="mb-3 inline-flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-500">회당 단가</span>
                    <span className={`text-sm font-black bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                      {plan.perSession.toLocaleString()}원
                    </span>
                  </div>
                )}
                <div className="space-y-2 mt-4">
                  {plan.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center flex-shrink-0`}>
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PT 목표 해시태그 (PT 탭일 때만) */}
      {tab === 'pt' && (
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 rounded-2xl p-4 border border-orange-200 dark:border-orange-900/40">
          <div className="text-[11px] font-black text-orange-700 dark:text-orange-300 mb-2.5 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" />
            함께할 수 있는 목표
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PT_GOALS.map(g => (
              <span key={g} className="text-[11px] font-bold px-2.5 py-1 bg-white dark:bg-slate-900 border border-orange-300 dark:border-orange-800/50 text-orange-700 dark:text-orange-300 rounded-full">
                #{g}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Notice */}
      <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl p-4 text-xs text-slate-600 dark:text-slate-400 space-y-1.5 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 mb-1">
          <Info className="w-3.5 h-3.5" />
          {tab === 'membership' ? '이용 안내' : 'PT 운영 안내'}
        </div>
        {tab === 'membership' ? (
          <>
            <p>• 모든 회원권은 VAT 포함 가격입니다</p>
            <p>• 등록 시 일시정지·환불 규정이 적용됩니다</p>
            <p>• 자세한 문의는 트레이너 {settings.trainerName}에게 연락주세요</p>
          </>
        ) : (
          PT_POLICIES.map((p, i) => <p key={i}>• {p}</p>)
        )}
      </div>

      {/* 연락처 CTA - 전화 + 카카오톡 */}
      <a
        href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`}
        className="w-full block bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-5 flex items-center gap-4 active:scale-95 transition shadow-lg shadow-emerald-500/20"
      >
        <Phone className="w-8 h-8 text-white" />
        <div className="flex-1">
          <div className="text-[10px] font-black text-emerald-100 tracking-widest">PHONE</div>
          <div className="text-base font-black text-white">전화 문의 · {settings.phone}</div>
        </div>
        <ExternalLink className="w-5 h-5 text-white/80" />
      </a>

      <a href={settings.kakaoLink} target="_blank" rel="noopener noreferrer" className="block">
        <div className="bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl p-5 flex items-center gap-4 active:scale-95 transition">
          <MessageCircle className="w-8 h-8 text-amber-900" />
          <div className="flex-1">
            <div className="text-[10px] font-black text-amber-900/70 tracking-widest">KAKAOTALK</div>
            <div className="text-base font-black text-amber-900">카카오톡으로 바로 상담하기</div>
          </div>
          <ExternalLink className="w-5 h-5 text-amber-900" />
        </div>
      </a>
    </div>
  );
};

/* =========================================================
   ░░░ 7. MEMBER AUTH SCREENS ░░░
   ========================================================= */

/* ── 로그인 / 회원가입 통합 화면 ── */
const AuthScreen = ({ settings, members, onLogin, onSignup, showToast }) => {
  const [mode, setMode] = useState('login'); // login | signup
  const [name, setName] = useState('');
  const [phone4, setPhone4] = useState('');

  const submit = () => {
    if (!name.trim() || name.trim().length < 2) return showToast('이름을 정확히 입력해주세요', 'error');
    const p4 = fmtPhone(phone4);
    if (p4.length !== 4) return showToast('전화번호 뒷 4자리를 입력해주세요', 'error');

    const mId = memberId(name.trim(), p4);
    const existing = members.find(m => m.id === mId);

    if (mode === 'login') {
      if (!existing) return showToast('가입된 정보가 없습니다. 회원가입을 진행해주세요.', 'error');
      if (existing.approvalStatus === 'pending') return showToast('관리자 승인 대기 중입니다', 'warning');
      if (existing.approvalStatus === 'rejected') return showToast('가입이 거절되었습니다. 트레이너에게 문의해주세요.', 'error');
      onLogin(existing);
    } else {
      if (existing) {
        if (existing.approvalStatus === 'approved') {
          return showToast('이미 가입된 회원입니다. 로그인을 이용해주세요.', 'info');
        } else if (existing.approvalStatus === 'pending') {
          return showToast('이미 신청 완료. 관리자 승인 대기 중입니다.', 'warning');
        }
      }
      onSignup({ name: name.trim(), phone4: p4 });
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        {/* Brand Hero */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center">
            <TigerLogo height={120} />
          </div>
          <div className="text-[10px] text-slate-500 tracking-widest mt-2">NAUTILUS OFFICIAL TRAINING CENTER</div>
        </div>

        {/* Tab Switch */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl mb-5">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition ${mode === 'login' ? 'bg-white dark:bg-slate-900 shadow text-slate-900 dark:text-white' : 'text-slate-500'}`}
          >
            로그인
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition ${mode === 'signup' ? 'bg-white dark:bg-slate-900 shadow text-slate-900 dark:text-white' : 'text-slate-500'}`}
          >
            회원가입
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="mb-5">
            <h2 className="text-lg font-black text-slate-900 dark:text-white mb-1">
              {mode === 'login' ? '회원 로그인' : '회원가입 신청'}
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              {mode === 'login'
                ? '센터에 등록된 정보로 로그인해주세요'
                : '관리자 승인 후 이용할 수 있어요'}
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 block">이름</label>
              <input
                type="text"
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white font-semibold outline-none transition"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 block">전화번호 뒷 4자리</label>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="1234"
                maxLength={4}
                value={phone4}
                onChange={(e) => setPhone4(e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => e.key === 'Enter' && submit()}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white font-semibold outline-none transition tracking-widest"
              />
            </div>
          </div>

          <Button variant="primary" size="lg" className="w-full mt-5" onClick={submit}>
            {mode === 'login' ? '로그인' : '가입 신청'}
          </Button>

          {mode === 'signup' && (
            <div className="mt-4 bg-amber-50 rounded-xl p-3">
              <p className="text-[11px] text-amber-700 font-semibold mb-1">📌 신청 후 안내</p>
              <p className="text-[10px] text-slate-600 leading-relaxed">
                관리자 승인 이후 이용 기간이 부여됩니다. 빠른 승인을 원하면 전화 문의 주세요.
              </p>
            </div>
          )}
        </div>

        <a
          href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`}
          className="mt-4 w-full block text-center bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-xl px-4 py-3 text-sm transition active:scale-95 shadow-lg shadow-emerald-500/30"
        >
          <Phone className="w-4 h-4 inline mr-1.5" />
          전화 문의 · {settings.phone}
        </a>

        <p className="text-[10px] text-slate-400 text-center mt-5 leading-relaxed">
          본 앱은 {settings.centerName} 회원 전용 서비스입니다.
        </p>
      </div>
    </div>
  );
};

/* ── 승인 대기 화면 ── */
const PendingApprovalScreen = ({ user, settings, onLogout, onRefresh }) => (
  <div className="min-h-[85vh] flex items-center justify-center px-4">
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-xl text-center">
        <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4">
          <Clock className="w-8 h-8 text-amber-600 animate-pulse" />
        </div>
        <h2 className="text-xl font-black text-slate-900 mb-1">승인 대기 중</h2>
        <p className="text-sm text-slate-500 mb-5">관리자 승인이 필요합니다</p>

        <div className="bg-slate-50 rounded-2xl p-4 mb-5 text-left">
          <div className="text-[11px] font-bold text-slate-500 mb-0.5">신청 정보</div>
          <div className="font-black text-slate-900">
            {user.name} <span className="text-xs text-slate-400 ml-1">****-{user.phone4}</span>
          </div>
        </div>

        <div className="bg-amber-50 rounded-2xl p-4 mb-5">
          <p className="text-xs font-bold text-amber-700 mb-2">⚡ 빠른 승인 안내</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            전화 또는 카카오톡으로 만수무강 헬스에 연락 주시면 더 빠르게 승인됩니다.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-2">
          <a
            href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`}
            className="block text-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl px-3 py-3 text-sm shadow active:scale-95 transition"
          >
            <Phone className="w-4 h-4 inline mr-1" />
            전화 문의
          </a>
          <a
            href={settings.kakaoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-gradient-to-r from-yellow-400 to-amber-500 text-amber-900 font-bold rounded-xl px-3 py-3 text-sm shadow active:scale-95 transition"
          >
            <MessageCircle className="w-4 h-4 inline mr-1" />
            카카오톡
          </a>
        </div>

        <button
          onClick={onRefresh}
          className="w-full text-center bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-xl px-4 py-3 text-sm mb-2 active:scale-95 transition flex items-center justify-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" />
          승인 상태 확인하기
        </button>
        <Button variant="ghost" size="md" className="w-full" onClick={onLogout}>
          로그아웃
        </Button>
      </div>
    </div>
  </div>
);

/* ── 회원권 만료 화면 ── */
const ExpiredScreen = ({ user, settings, onLogout }) => {
  const expDate = new Date(user.expiresAt);
  const daysAgo = Math.floor((new Date() - expDate) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200 dark:border-slate-800 shadow-xl text-center">
          <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white mb-1">회원권 만료</h2>
          <p className="text-sm text-slate-500 mb-5">이용 기간이 종료되었습니다</p>

          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 mb-5 text-left space-y-2">
            <div>
              <div className="text-[11px] font-bold text-slate-500 mb-0.5">회원 정보</div>
              <div className="font-black text-slate-900 dark:text-white">
                {user.name} <span className="text-xs text-slate-400 ml-1">****-{user.phone4}</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-500 mb-0.5">만료일</div>
              <div className="text-sm font-bold text-red-600">
                {expDate.toISOString().slice(0, 10).replace(/-/g, '.')} ({daysAgo}일 경과)
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 mb-5">
            <p className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-2">🎟 회원권 갱신 안내</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              회원권 연장이 필요하시면 트레이너 {settings.trainerName}님에게 연락주세요.
            </p>
          </div>

          <a
            href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`}
            className="w-full block text-center bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl px-4 py-3 text-sm shadow-lg shadow-blue-500/30 active:scale-95 transition mb-2"
          >
            <Phone className="w-4 h-4 inline mr-1.5" />
            전화 문의
          </a>
          <a
            href={settings.kakaoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full block text-center bg-yellow-400 text-amber-900 font-bold rounded-xl px-4 py-3 text-sm shadow active:scale-95 transition mb-2"
          >
            <MessageCircle className="w-4 h-4 inline mr-1.5" />
            카카오톡 문의
          </a>
          <Button variant="ghost" size="md" className="w-full" onClick={onLogout}>
            로그아웃
          </Button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   ░░░ 8. ADMIN SCREENS ░░░
   ========================================================= */

const AdminLoginScreen = ({ settings, onLogin, onBack }) => {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');

  const submit = () => {
    if (pw === settings.adminPw) onLogin();
    else { setErr('비밀번호가 일치하지 않습니다'); setPw(''); }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
          <ChevronLeft className="w-4 h-4" /> 돌아가기
        </button>
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200 dark:border-slate-800 shadow-2xl">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mb-5 mx-auto shadow-lg shadow-blue-500/30">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-xl font-black text-center text-slate-900 dark:text-white mb-1">관리자 로그인</h2>
          <p className="text-xs text-center text-slate-500 mb-6">트레이너 {settings.trainerName}</p>

          <div className="relative mb-3">
            <input
              type={show ? 'text' : 'password'}
              placeholder="비밀번호"
              value={pw}
              onChange={(e) => { setPw(e.target.value); setErr(''); }}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              className="w-full px-4 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white font-semibold outline-none transition pr-12"
            />
            <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400">
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {err && <p className="text-xs text-red-500 font-semibold mb-3">{err}</p>}
          <Button variant="primary" size="lg" className="w-full" onClick={submit}>로그인</Button>
        </div>
      </div>
    </div>
  );
};

/* ── Admin Dashboard ── */
const AdminDashboard = ({ slots, members, settings, announcements, machines, onLogout, onAction, showToast }) => {
  const [tab, setTab] = useState('overview');

  const pendingSlots = slots.filter(s => s.status === 'pending').sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  const upcomingConfirmed = slots.filter(s => s.status === 'confirmed' && !isPastSlot(s.date, s.time)).sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  const todayStr = fmtDate(new Date());
  const todaySlots = slots.filter(s => s.date === todayStr);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-black rounded">ADMIN</div>
            <span className="text-xs text-slate-500">트레이너 {settings.trainerName}</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">관리자 대시보드</h2>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 px-3 py-2 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl text-xs font-bold active:scale-95 transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          로그아웃
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
        {[
          { id: 'overview', icon: BarChart3, label: '현황' },
          { id: 'pending', icon: Bell, label: `대기 ${pendingSlots.length}` },
          { id: 'slots', icon: CalendarPlus, label: '일정' },
          { id: 'members', icon: Users, label: '회원' },
          { id: 'stats', icon: TrendingUp, label: '통계' },
          { id: 'machines', icon: Dumbbell, label: '머신' },
          { id: 'announce', icon: Megaphone, label: '공지·이벤트' }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'overview' && (
        <AdminOverview slots={slots} members={members} pendingCount={pendingSlots.length} upcomingCount={upcomingConfirmed.length} todaySlots={todaySlots} onTab={setTab} />
      )}
      {tab === 'pending' && (
        <AdminPending pendingSlots={pendingSlots} onAction={onAction} showToast={showToast} />
      )}
      {tab === 'slots' && (
        <AdminSlots slots={slots} onAction={onAction} showToast={showToast} />
      )}
      {tab === 'members' && (
        <AdminMembers members={members} slots={slots} onAction={onAction} showToast={showToast} />
      )}
      {tab === 'stats' && (
        <AdminStats slots={slots} members={members} machines={machines} />
      )}
      {tab === 'machines' && (
        <AdminMachines machines={machines} onAction={onAction} showToast={showToast} />
      )}
      {tab === 'announce' && (
        <AdminAnnouncements announcements={announcements} onAction={onAction} showToast={showToast} />
      )}
    </div>
  );
};

const AdminOverview = ({ slots, members, pendingCount, upcomingCount, todaySlots, onTab }) => {
  const thisMonth = fmtMonth(new Date());
  const monthBookings = slots.filter(s => fmtMonth(s.date) === thisMonth && (s.status === 'confirmed' || s.status === 'completed'));
  const noShowCount = slots.filter(s => s.status === 'completed' && s.booking?.noShow).length;
  const completedCount = slots.filter(s => s.status === 'completed').length;
  const noShowRate = completedCount > 0 ? Math.round((noShowCount / completedCount) * 100) : 0;

  // Popular times
  const timeFreq = {};
  slots.filter(s => s.status === 'confirmed' || s.status === 'completed').forEach(s => {
    timeFreq[s.time] = (timeFreq[s.time] || 0) + 1;
  });
  const popularTimes = Object.entries(timeFreq).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <div className="space-y-3">
      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => onTab('pending')} className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-4 text-white text-left active:scale-95 transition">
          <Bell className="w-5 h-5 mb-2 opacity-90" />
          <div className="text-3xl font-black">{pendingCount}</div>
          <div className="text-xs font-bold opacity-90">승인 대기</div>
        </button>
        <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-4 text-white">
          <Calendar className="w-5 h-5 mb-2 opacity-90" />
          <div className="text-3xl font-black">{upcomingCount}</div>
          <div className="text-xs font-bold opacity-90">예정된 예약</div>
        </div>
      </div>

      {/* Today's */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
        <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3">오늘 일정</h3>
        {todaySlots.length === 0 ? (
          <p className="text-xs text-slate-400">등록된 일정이 없습니다</p>
        ) : (
          <div className="space-y-2">
            {todaySlots.sort((a, b) => a.time.localeCompare(b.time)).map(s => (
              <div key={s.id} className="flex items-center gap-3 text-sm">
                <div className="font-black text-slate-900 dark:text-white w-14">{s.time}</div>
                <div className="flex-1">
                  {s.booking ? (
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{s.booking.name} <span className="text-slate-400 text-xs">****-{s.booking.phone4}</span></span>
                  ) : (
                    <span className="text-slate-400 text-xs">비어있음</span>
                  )}
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  s.status === 'confirmed' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' :
                  s.status === 'pending' ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300' :
                  'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}>
                  {s.status === 'confirmed' ? '확정' : s.status === 'pending' ? '대기' : '오픈'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Month stats */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
        <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3">이번 달 통계</h3>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <div className="text-[10px] font-bold text-slate-500 mb-0.5">월 PT</div>
            <div className="text-xl font-black text-slate-900 dark:text-white">{monthBookings.length}<span className="text-xs font-bold text-slate-400 ml-0.5">회</span></div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-500 mb-0.5">총 회원</div>
            <div className="text-xl font-black text-slate-900 dark:text-white">{members.length}<span className="text-xs font-bold text-slate-400 ml-0.5">명</span></div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-500 mb-0.5">노쇼율</div>
            <div className="text-xl font-black text-slate-900 dark:text-white">{noShowRate}<span className="text-xs font-bold text-slate-400">%</span></div>
          </div>
        </div>
      </div>

      {/* Popular times */}
      {popularTimes.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
          <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-blue-600" /> 인기 시간대
          </h3>
          <div className="space-y-2">
            {popularTimes.map(([time, count], i) => (
              <div key={time} className="flex items-center gap-3">
                <div className="text-xl font-black text-slate-400 w-6">{i + 1}</div>
                <div className="font-bold text-slate-900 dark:text-white">{time}</div>
                <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600" style={{ width: `${(count / popularTimes[0][1]) * 100}%` }} />
                </div>
                <div className="text-xs font-bold text-slate-500">{count}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const AdminPending = ({ pendingSlots, onAction, showToast }) => {
  if (pendingSlots.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center">
        <Check className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
        <p className="font-bold text-slate-500">대기 중인 예약이 없어요</p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {pendingSlots.map(s => (
        <div key={s.id} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-amber-300 dark:border-amber-700/50 shadow-sm">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <div className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-1">⏳ 승인 대기</div>
              <div className="font-black text-slate-900 dark:text-white">{fmtDisplay(s.date)} · {s.time}</div>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 mb-3 text-sm">
            <div className="flex items-center gap-2 mb-1">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-900 dark:text-white">{s.booking.name}</span>
              <span className="text-xs text-slate-400">****-{s.booking.phone4}</span>
            </div>
            {s.booking.purpose && (
              <div className={`text-xs font-bold mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg ${
                s.booking.purpose === '운동을 배우고 싶어요'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}>
                {s.booking.purpose === '운동을 배우고 싶어요' ? '🏋️ 운동 학습' : '🥗 식단 상담'}
              </div>
            )}
            {s.booking.note && (
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                💬 {s.booking.note}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="success" size="sm" className="flex-1" onClick={() => { onAction('confirm', s.id); showToast('예약이 확정되었습니다', 'success'); }}>
              <Check className="w-3.5 h-3.5 inline mr-1" /> 확정
            </Button>
            <Button variant="danger" size="sm" className="flex-1" onClick={() => { onAction('reject', s.id); showToast('예약을 거절했습니다', 'info'); }}>
              <X className="w-3.5 h-3.5 inline mr-1" /> 거절
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

const AdminSlots = ({ slots, onAction, showToast }) => {
  const [mode, setMode] = useState('view');
  const [date, setDate] = useState(fmtDate(new Date()));
  const [time, setTime] = useState('');
  const [bulkDays, setBulkDays] = useState([]);
  const [bulkWeeks, setBulkWeeks] = useState(2);
  const [bulkTimes, setBulkTimes] = useState([]);

  const addSingle = () => {
    if (!time) return showToast('시간을 선택하세요', 'error');
    const exists = slots.some(s => s.date === date && s.time === time);
    if (exists) return showToast('이미 등록된 시간입니다', 'error');
    onAction('addSlot', { date, time });
    showToast('시간을 등록했습니다', 'success');
    setTime('');
  };

  const addBulk = () => {
    if (bulkDays.length === 0 || bulkTimes.length === 0) return showToast('요일과 시간을 선택하세요', 'error');
    const startDate = new Date();
    let added = 0;
    for (let w = 0; w < bulkWeeks; w++) {
      for (let d = 0; d < 7; d++) {
        const dt = new Date(startDate);
        dt.setDate(startDate.getDate() + w * 7 + d);
        if (bulkDays.includes(dt.getDay())) {
          const ds = fmtDate(dt);
          bulkTimes.forEach(t => {
            if (!slots.some(s => s.date === ds && s.time === t)) {
              onAction('addSlot', { date: ds, time: t });
              added++;
            }
          });
        }
      }
    }
    showToast(`${added}개 시간을 등록했습니다`, 'success');
    setMode('view');
    setBulkDays([]);
    setBulkTimes([]);
  };

  const futureSlots = slots
    .filter(s => !isPastSlot(s.date, s.time) || s.status === 'pending')
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));

  const grouped = {};
  futureSlots.forEach(s => {
    if (!grouped[s.date]) grouped[s.date] = [];
    grouped[s.date].push(s);
  });

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button variant={mode === 'view' ? 'primary' : 'secondary'} size="sm" className="flex-1" onClick={() => setMode('view')}>일정 현황</Button>
        <Button variant={mode === 'single' ? 'primary' : 'secondary'} size="sm" className="flex-1" onClick={() => setMode('single')}>단건 등록</Button>
        <Button variant={mode === 'bulk' ? 'primary' : 'secondary'} size="sm" className="flex-1" onClick={() => setMode('bulk')}>반복 등록</Button>
      </div>

      {mode === 'single' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1.5 block">날짜</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} min={fmtDate(new Date())} className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1.5 block">시간</label>
            <div className="grid grid-cols-4 gap-1.5">
              {TIME_SLOTS.map(t => (
                <button key={t} onClick={() => setTime(t)} className={`py-2 rounded-lg text-xs font-bold transition ${time === t ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <Button variant="primary" size="lg" className="w-full" onClick={addSingle}>등록하기</Button>
        </div>
      )}

      {mode === 'bulk' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1.5 block">반복 요일</label>
            <div className="flex gap-1.5">
              {DAYS_KO.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setBulkDays(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition ${bulkDays.includes(i) ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1.5 block">반복 시간</label>
            <div className="grid grid-cols-4 gap-1.5">
              {TIME_SLOTS.map(t => (
                <button key={t} onClick={() => setBulkTimes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])} className={`py-2 rounded-lg text-xs font-bold transition ${bulkTimes.includes(t) ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1.5 block">반복 주수: {bulkWeeks}주</label>
            <input type="range" min="1" max="8" value={bulkWeeks} onChange={e => setBulkWeeks(+e.target.value)} className="w-full accent-blue-600" />
          </div>
          <Button variant="primary" size="lg" className="w-full" onClick={addBulk}>일괄 등록</Button>
        </div>
      )}

      {mode === 'view' && (
        <div className="space-y-3">
          {Object.entries(grouped).length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center">
              <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
              <p className="font-bold text-slate-500 mb-1">등록된 일정이 없어요</p>
              <p className="text-xs text-slate-400">'단건 등록' 또는 '반복 등록'으로 시작하세요</p>
            </div>
          ) : Object.entries(grouped).map(([d, items]) => (
            <div key={d} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
              <div className="font-black text-slate-900 dark:text-white mb-2 text-sm">{fmtDisplay(d)}</div>
              <div className="grid grid-cols-2 gap-1.5">
                {items.map(s => (
                  <div key={s.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2 px-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-black text-slate-900 dark:text-white">{s.time}</div>
                      <div className={`text-[9px] font-bold ${
                        s.status === 'confirmed' ? 'text-emerald-600' :
                        s.status === 'pending' ? 'text-amber-600' :
                        'text-blue-600'
                      }`}>
                        {s.status === 'confirmed' ? `✓ ${s.booking.name}` :
                         s.status === 'pending' ? `⏳ ${s.booking.name}` :
                         '오픈'}
                      </div>
                    </div>
                    {!s.booking && (
                      <button onClick={() => { onAction('deleteSlot', s.id); showToast('삭제됨', 'info'); }} className="p-1 text-slate-400 hover:text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AdminMembers = ({ members, slots, onAction, showToast }) => {
  const [editMember, setEditMember] = useState(null);
  const [memo, setMemo] = useState('');
  const [expDate, setExpDate] = useState('');
  const [filter, setFilter] = useState('all'); // all | pending | active | expired | rejected

  const pendingMembers = members.filter(m => m.approvalStatus === 'pending');

  const filtered = useMemo(() => {
    let list = members;
    if (filter === 'pending') list = list.filter(m => m.approvalStatus === 'pending');
    else if (filter === 'active') list = list.filter(m => m.approvalStatus === 'approved' && !isExpired(m));
    else if (filter === 'expired') list = list.filter(m => m.approvalStatus === 'approved' && isExpired(m));
    else if (filter === 'rejected') list = list.filter(m => m.approvalStatus === 'rejected');
    return [...list].sort((a, b) => {
      // pending 우선
      if (a.approvalStatus === 'pending' && b.approvalStatus !== 'pending') return -1;
      if (a.approvalStatus !== 'pending' && b.approvalStatus === 'pending') return 1;
      return (b.registeredAt || b.createdAt || 0) - (a.registeredAt || a.createdAt || 0);
    });
  }, [members, filter]);

  const openEdit = (m) => {
    setEditMember(m);
    setMemo(m.memo || '');
    setExpDate(m.expiresAt ? new Date(m.expiresAt).toISOString().slice(0, 10) : '');
  };

  const quickApprove = (m, days) => {
    onAction('approveMember', { memberId: m.id, expiresAt: addDaysFromNow(days) });
    showToast(`${m.name}님 ${days}일 회원권으로 승인`, 'success');
  };

  const reject = (m) => {
    if (!confirm(`${m.name}님 가입을 거절하시겠습니까?`)) return;
    onAction('rejectMember', m.id);
    showToast('거절했습니다', 'info');
  };

  const saveEdit = () => {
    if (!editMember) return;
    const payload = { memberId: editMember.id, memo };
    if (expDate) {
      payload.expiresAt = new Date(expDate + 'T23:59:59').toISOString();
    }
    onAction('updateMember', payload);
    showToast('저장되었습니다', 'success');
    setEditMember(null);
  };

  const deleteMember = (m) => {
    if (!confirm(`${m.name}님 정보를 완전히 삭제하시겠습니까?`)) return;
    onAction('deleteMember', m.id);
    showToast('삭제되었습니다', 'info');
    setEditMember(null);
  };

  return (
    <>
      {/* 가입 대기 알림 배너 */}
      {pendingMembers.length > 0 && filter !== 'pending' && (
        <button
          onClick={() => setFilter('pending')}
          className="w-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-3 flex items-center gap-3 text-left text-white shadow active:scale-95 transition mb-3"
        >
          <UserCheck className="w-5 h-5" />
          <div className="flex-1">
            <div className="text-xs font-bold opacity-90">가입 승인 대기</div>
            <div className="text-sm font-black">{pendingMembers.length}명이 기다리고 있어요</div>
          </div>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

      {/* 필터 탭 */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 mb-3">
        {[
          { id: 'all', label: '전체', count: members.length },
          { id: 'pending', label: '승인 대기', count: pendingMembers.length },
          { id: 'active', label: '활성', count: members.filter(m => m.approvalStatus === 'approved' && !isExpired(m)).length },
          { id: 'expired', label: '만료', count: members.filter(m => m.approvalStatus === 'approved' && isExpired(m)).length },
          { id: 'rejected', label: '거절', count: members.filter(m => m.approvalStatus === 'rejected').length }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setFilter(t.id)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold transition ${
              filter === t.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {t.label} {t.count > 0 && <span className={filter === t.id ? 'opacity-90' : 'text-blue-600'}>{t.count}</span>}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center">
          <Users className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
          <p className="font-bold text-slate-500 text-sm">
            {filter === 'all' ? '등록된 회원이 없어요' :
             filter === 'pending' ? '대기 중인 가입 신청이 없어요' :
             filter === 'active' ? '활성 회원이 없어요' :
             filter === 'expired' ? '만료된 회원이 없어요' :
             '거절된 신청이 없어요'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(m => {
            const memberSlots = slots.filter(s => s.booking?.name === m.name && s.booking?.phone4 === m.phone4);
            const isPending = m.approvalStatus === 'pending';
            const isRejected = m.approvalStatus === 'rejected';
            const expired = m.approvalStatus === 'approved' && isExpired(m);
            const daysLeft = daysUntilExpiry(m);
            const isWarning = m.approvalStatus === 'approved' && daysLeft !== null && daysLeft <= 7 && daysLeft >= 0;

            return (
              <div key={m.id} className={`bg-white dark:bg-slate-900 rounded-2xl p-4 border ${
                isPending ? 'border-amber-300 dark:border-amber-700/50' :
                expired ? 'border-red-300 dark:border-red-700/40 opacity-75' :
                isRejected ? 'border-slate-300 opacity-50' :
                'border-slate-200 dark:border-slate-800'
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black flex-shrink-0 ${
                    isPending ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300' :
                    expired ? 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300' :
                    'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                  }`}>
                    {m.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-black text-slate-900 dark:text-white">{m.name}</span>
                      <span className="text-xs text-slate-400">****-{m.phone4}</span>
                      {isPending && <span className="text-[9px] font-bold px-1.5 py-0.5 bg-amber-500 text-white rounded">대기</span>}
                      {expired && <span className="text-[9px] font-bold px-1.5 py-0.5 bg-red-500 text-white rounded">만료</span>}
                      {isRejected && <span className="text-[9px] font-bold px-1.5 py-0.5 bg-slate-500 text-white rounded">거절</span>}
                      {isWarning && <span className="text-[9px] font-bold px-1.5 py-0.5 bg-amber-400 text-white rounded">D-{daysLeft}</span>}
                    </div>
                    {m.approvalStatus === 'approved' && m.expiresAt && !expired && (
                      <div className="text-[11px] text-blue-600 dark:text-blue-400 font-bold mt-0.5">
                        만료 {new Date(m.expiresAt).toISOString().slice(0, 10).replace(/-/g, '.')} (D-{daysLeft})
                      </div>
                    )}
                    {expired && (
                      <div className="text-[11px] text-red-500 font-bold mt-0.5">
                        {new Date(m.expiresAt).toISOString().slice(0, 10).replace(/-/g, '.')} 만료됨
                      </div>
                    )}
                    {!isPending && !isRejected && (
                      <div className="text-xs text-slate-500 mt-0.5">
                        PT {memberSlots.length}회 · 노쇼 {m.noShowCount || 0}회
                      </div>
                    )}
                    {isPending && (
                      <div className="text-xs text-slate-500 mt-0.5">
                        신청: {m.registeredAt ? new Date(m.registeredAt).toLocaleDateString('ko-KR') : '-'}
                      </div>
                    )}
                    {m.memo && <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 line-clamp-1">📝 {m.memo}</div>}
                  </div>
                </div>

                {/* 액션 버튼 */}
                {isPending ? (
                  <div className="mt-3 space-y-2">
                    <div className="text-[10px] font-bold text-slate-500 mb-1">빠른 승인 (회원권 기간 선택)</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      <Button variant="success" size="sm" onClick={() => quickApprove(m, 30)}>30일</Button>
                      <Button variant="success" size="sm" onClick={() => quickApprove(m, 90)}>90일</Button>
                      <Button variant="success" size="sm" onClick={() => quickApprove(m, 180)}>180일</Button>
                      <Button variant="success" size="sm" onClick={() => quickApprove(m, 365)}>1년</Button>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" className="flex-1" onClick={() => openEdit(m)}>
                        <Edit3 className="w-3 h-3 inline mr-1" />
                        직접 입력
                      </Button>
                      <Button variant="danger" size="sm" className="flex-1" onClick={() => reject(m)}>
                        <X className="w-3 h-3 inline mr-1" />
                        거절
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => openEdit(m)} className="mt-2 w-full text-xs font-bold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 py-1.5 rounded-lg flex items-center justify-center gap-1">
                    <Edit3 className="w-3 h-3" />
                    상세 관리
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {editMember && (
        <Modal open onClose={() => setEditMember(null)} title="회원 정보 관리">
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
              <div className="text-xs font-bold text-slate-500">회원</div>
              <div className="font-black text-slate-900 dark:text-white">
                {editMember.name} <span className="text-xs text-slate-400">****-{editMember.phone4}</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {editMember.approvalStatus === 'pending' ? '🟡 가입 승인 대기' :
                 editMember.approvalStatus === 'rejected' ? '🔴 거절됨' :
                 isExpired(editMember) ? '🔴 회원권 만료' :
                 '🟢 활성 회원'}
              </div>
            </div>

            {/* 회원권 유효기간 */}
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                회원권 만료일
              </label>
              <input
                type="date"
                value={expDate}
                onChange={e => setExpDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-white font-semibold outline-none focus:bg-white dark:focus:bg-slate-900 transition"
              />
              <div className="flex gap-1.5 mt-2">
                <button onClick={() => setExpDate(new Date(addDaysFromNow(30)).toISOString().slice(0, 10))} className="flex-1 text-[10px] font-bold py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">+30일</button>
                <button onClick={() => setExpDate(new Date(addDaysFromNow(90)).toISOString().slice(0, 10))} className="flex-1 text-[10px] font-bold py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">+90일</button>
                <button onClick={() => setExpDate(new Date(addDaysFromNow(180)).toISOString().slice(0, 10))} className="flex-1 text-[10px] font-bold py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">+180일</button>
                <button onClick={() => setExpDate(new Date(addDaysFromNow(365)).toISOString().slice(0, 10))} className="flex-1 text-[10px] font-bold py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">+1년</button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">메모</label>
              <textarea
                rows={3}
                value={memo}
                onChange={e => setMemo(e.target.value)}
                placeholder="예: 어깨 부상 회복 중, 하체 위주 운동 선호"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-white outline-none resize-none focus:bg-white dark:focus:bg-slate-900 transition"
              />
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/30 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-amber-700 dark:text-amber-300">노쇼 카운트</div>
                  <div className="text-lg font-black text-slate-900 dark:text-white">{editMember.noShowCount || 0}회</div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { onAction('changeNoShow', { memberId: editMember.id, delta: -1 }); setEditMember({ ...editMember, noShowCount: Math.max(0, (editMember.noShowCount || 0) - 1) }); }} className="w-8 h-8 bg-white dark:bg-slate-800 rounded-lg font-bold text-slate-700 dark:text-slate-300">−</button>
                  <button onClick={() => { onAction('changeNoShow', { memberId: editMember.id, delta: 1 }); setEditMember({ ...editMember, noShowCount: (editMember.noShowCount || 0) + 1 }); }} className="w-8 h-8 bg-white dark:bg-slate-800 rounded-lg font-bold text-slate-700 dark:text-slate-300">+</button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {editMember.approvalStatus === 'pending' && (
                <Button variant="success" size="lg" className="w-full" onClick={() => {
                  if (!expDate) return showToast('만료일을 선택해주세요', 'error');
                  onAction('approveMember', {
                    memberId: editMember.id,
                    expiresAt: new Date(expDate + 'T23:59:59').toISOString(),
                    memo: memo
                  });
                  showToast('승인되었습니다', 'success');
                  setEditMember(null);
                }}>
                  <Check className="w-4 h-4 inline mr-1" />
                  가입 승인하기
                </Button>
              )}
              {editMember.approvalStatus !== 'pending' && (
                <Button variant="primary" size="lg" className="w-full" onClick={saveEdit}>저장</Button>
              )}
              <button onClick={() => deleteMember(editMember)} className="w-full text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 py-2 rounded-lg">
                <Trash2 className="w-3 h-3 inline mr-1" />
                회원 완전 삭제
              </button>
              <Button variant="ghost" size="md" className="w-full" onClick={() => setEditMember(null)}>닫기</Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

const AdminStats = ({ slots, members, machines }) => {
  // 최근 6개월 예약 추이
  const monthly = useMemo(() => {
    const arr = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const count = slots.filter(s => fmtMonth(s.date) === monthKey && (s.status === 'confirmed' || s.status === 'completed')).length;
      arr.push({
        month: `${d.getMonth() + 1}월`,
        '예약': count
      });
    }
    return arr;
  }, [slots]);

  // 요일별 분포
  const byDay = useMemo(() => {
    const counts = [0, 0, 0, 0, 0, 0, 0];
    slots.filter(s => s.status === 'confirmed' || s.status === 'completed').forEach(s => {
      const d = new Date(s.date);
      counts[d.getDay()]++;
    });
    return DAYS_KO.map((d, i) => ({ day: d, '예약': counts[i] }));
  }, [slots]);

  // 시간대별 분포
  const byTime = useMemo(() => {
    const counts = {};
    slots.filter(s => s.status === 'confirmed' || s.status === 'completed').forEach(s => {
      counts[s.time] = (counts[s.time] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0])).map(([t, n]) => ({ time: t, '예약': n }));
  }, [slots]);

  // 부위별 분포
  const byCategory = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach(c => { counts[c.id] = 0; });
    machines.forEach(m => { counts[m.category] = (counts[m.category] || 0) + 1; });
    return CATEGORIES.map(c => ({ name: c.name, value: counts[c.id] || 0, color: c.id }));
  }, [machines]);

  // 핵심 KPI
  const thisMonthBookings = slots.filter(s => fmtMonth(s.date) === fmtMonth(new Date()) && (s.status === 'confirmed' || s.status === 'completed')).length;
  const lastMonthBookings = (() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return slots.filter(s => fmtMonth(s.date) === fmtMonth(d) && (s.status === 'confirmed' || s.status === 'completed')).length;
  })();
  const growth = lastMonthBookings > 0 ? Math.round(((thisMonthBookings - lastMonthBookings) / lastMonthBookings) * 100) : 0;
  const totalCompleted = slots.filter(s => s.status === 'completed').length;
  const totalNoShow = slots.filter(s => s.status === 'completed' && s.booking?.noShow).length;
  const noShowRate = totalCompleted > 0 ? Math.round((totalNoShow / totalCompleted) * 100) : 0;
  const restrictedMembers = members.filter(m => m.noShowCount >= 3).length;

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div className="space-y-3">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-5 h-5 opacity-80" />
            {growth !== 0 && (
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${growth > 0 ? 'bg-emerald-400/30' : 'bg-rose-400/30'}`}>
                {growth > 0 ? '↑' : '↓'} {Math.abs(growth)}%
              </span>
            )}
          </div>
          <div className="text-3xl font-black">{thisMonthBookings}</div>
          <div className="text-xs font-bold opacity-90">이번 달 예약</div>
        </div>
        <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-5 h-5 opacity-80" />
          </div>
          <div className="text-3xl font-black">{noShowRate}<span className="text-base">%</span></div>
          <div className="text-xs font-bold opacity-90">노쇼율 · {restrictedMembers}명 제한</div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
        <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-blue-600" /> 월별 예약 추이
        </h3>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthly} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #cbd5e1' }} />
              <Line type="monotone" dataKey="예약" stroke="#1a60c8" strokeWidth={2.5} dot={{ fill: '#1a60c8', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Day of Week */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
        <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-emerald-600" /> 요일별 분포
        </h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byDay} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="예약" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Time of Day */}
      {byTime.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
          <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-600" /> 시간대별 분포
          </h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byTime} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="예약" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Machines by category */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
        <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3 flex items-center gap-1.5">
          <Dumbbell className="w-4 h-4 text-purple-600" /> 부위별 머신 보유 현황
        </h3>
        <div className="flex items-center gap-4">
          <div className="w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCategory} dataKey="value" cx="50%" cy="50%" innerRadius={28} outerRadius={56} paddingAngle={2}>
                  {byCategory.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-1.5">
            {byCategory.filter(c => c.value > 0).map((c, i) => (
              <div key={c.name} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="font-bold text-slate-700 dark:text-slate-300 flex-1">{c.name}</span>
                <span className="font-black text-slate-900 dark:text-white">{c.value}대</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const AdminAnnouncements = ({ announcements, onAction, showToast }) => {
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState('notice');
  const [images, setImages] = useState([]); // 다중 이미지 배열
  const [filter, setFilter] = useState('all');

  const startEdit = (a) => {
    if (a) {
      setEditing(a.id);
      setTitle(a.title);
      setBody(a.body || '');
      setType(a.type || 'notice');
      // 기존 imageUrl(단일)도 호환
      setImages(a.images && a.images.length > 0 ? a.images : (a.imageUrl ? [a.imageUrl] : []));
    } else {
      setEditing('new');
      setTitle('');
      setBody('');
      setType('notice');
      setImages([]);
    }
  };

  const save = () => {
    if (!title.trim()) return showToast('제목을 입력하세요', 'error');
    const payload = { title: title.trim(), body: body.trim(), type, images };
    if (editing === 'new') {
      onAction('addAnnouncement', { ...payload, active: true });
    } else {
      onAction('updateAnnouncement', { id: editing, ...payload });
    }
    showToast('저장되었습니다', 'success');
    setEditing(null);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    if (images.length + files.length > 10) {
      return showToast('이미지는 최대 10장까지 가능합니다', 'error');
    }

    let processedCount = 0;
    const newImages = [];

    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        showToast(`${file.name}: 이미지 파일이 아닙니다`, 'error');
        processedCount++;
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast(`${file.name}: 5MB 초과`, 'error');
        processedCount++;
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1000;
          const ratio = Math.min(1, maxW / img.width);
          const w = img.width * ratio;
          const h = img.height * ratio;
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          newImages.push(dataUrl);
          processedCount++;
          if (processedCount === files.length) {
            setImages(prev => [...prev, ...newImages]);
            showToast(`${newImages.length}장 업로드 완료`, 'success');
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    e.target.value = ''; // input reset
  };

  const removeImage = (idx) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const moveImage = (from, to) => {
    if (to < 0 || to >= images.length) return;
    setImages(prev => {
      const arr = [...prev];
      const [item] = arr.splice(from, 1);
      arr.splice(to, 0, item);
      return arr;
    });
  };

  const filteredItems = useMemo(() => {
    if (filter === 'all') return announcements;
    return announcements.filter(a => (a.type || 'notice') === filter);
  }, [announcements, filter]);

  const noticeCount = announcements.filter(a => (a.type || 'notice') === 'notice').length;
  const eventCount = announcements.filter(a => a.type === 'event').length;

  return (
    <div className="space-y-3">
      <Button variant="primary" size="lg" className="w-full" onClick={() => startEdit(null)}>
        <Plus className="w-4 h-4 inline mr-1" /> 공지·이벤트 등록
      </Button>

      <div className="flex gap-1.5">
        <button onClick={() => setFilter('all')} className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${filter === 'all' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
          전체 {announcements.length > 0 && <span className={filter === 'all' ? 'opacity-90' : 'text-slate-500'}>{announcements.length}</span>}
        </button>
        <button onClick={() => setFilter('notice')} className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${filter === 'notice' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
          공지 {noticeCount > 0 && <span className={filter === 'notice' ? 'opacity-90' : 'text-slate-500'}>{noticeCount}</span>}
        </button>
        <button onClick={() => setFilter('event')} className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${filter === 'event' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
          이벤트 {eventCount > 0 && <span className={filter === 'event' ? 'opacity-90' : 'text-slate-500'}>{eventCount}</span>}
        </button>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">
          <Megaphone className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="font-bold text-slate-500 text-sm">등록된 항목이 없어요</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredItems.map(a => {
            const itemType = a.type || 'notice';
            const isNotice = itemType === 'notice';
            // 기존 imageUrl 호환
            const itemImages = a.images && a.images.length > 0 ? a.images : (a.imageUrl ? [a.imageUrl] : []);

            return (
              <div key={a.id} className={`rounded-2xl p-4 border ${a.active ? 'bg-slate-50 border-slate-300' : 'bg-white border-slate-200'}`}>
                <div className="flex items-start gap-3 mb-2">
                  {itemImages.length > 0 && (
                    <div className="relative flex-shrink-0">
                      <img src={itemImages[0]} alt="" className="w-16 h-16 object-cover rounded-lg border border-slate-200" />
                      {itemImages.length > 1 && (
                        <div className="absolute -top-1 -right-1 bg-slate-900 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                          +{itemImages.length - 1}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-slate-900 text-white tracking-wider">
                        {isNotice ? 'NOTICE' : 'EVENT'}
                      </span>
                      {a.active && <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500 text-white rounded">활성</span>}
                    </div>
                    <div className="font-black text-slate-900 text-sm leading-tight">{a.title}</div>
                    {a.body && <p className="text-xs text-slate-600 leading-relaxed mt-1 line-clamp-2">{a.body}</p>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onAction('toggleAnnouncement', a.id)} className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-2.5 py-1 rounded-lg">
                    {a.active ? '비활성화' : '활성화'}
                  </button>
                  <button onClick={() => startEdit(a)} className="text-xs font-bold text-slate-600 hover:bg-slate-100 px-2.5 py-1 rounded-lg">수정</button>
                  <button onClick={() => { if (confirm('삭제하시겠습니까?')) { onAction('deleteAnnouncement', a.id); showToast('삭제됨', 'info'); } }} className="text-xs font-bold text-red-500 hover:bg-red-50 px-2.5 py-1 rounded-lg">삭제</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing && (
        <Modal open onClose={() => setEditing(null)} title={editing === 'new' ? '공지·이벤트 등록' : '수정'}>
          <div className="space-y-4">
            {/* 종류 선택 */}
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">종류</label>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setType('notice')}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                    type === 'notice' ? 'bg-slate-900 text-white shadow' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Megaphone className="w-4 h-4" />
                  공지사항
                </button>
                <button
                  onClick={() => setType('event')}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                    type === 'event' ? 'bg-slate-900 text-white shadow' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  이벤트
                </button>
              </div>
            </div>

            {/* 다중 이미지 업로드 */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-500">
                  이미지 {images.length > 0 && <span className="text-blue-600">({images.length}/10)</span>}
                </label>
                {images.length > 1 && (
                  <span className="text-[10px] text-slate-400">슬라이드로 표시됩니다</span>
                )}
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative group">
                      <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute top-1 left-1 bg-slate-900/80 text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                        {idx + 1}
                      </div>
                      <button
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow active:scale-90"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <div className="absolute bottom-1 left-1 flex gap-1">
                        {idx > 0 && (
                          <button onClick={() => moveImage(idx, idx - 1)} className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center shadow text-[10px] font-black">←</button>
                        )}
                        {idx < images.length - 1 && (
                          <button onClick={() => moveImage(idx, idx + 1)} className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center shadow text-[10px] font-black">→</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {images.length < 10 && (
                <label className="block w-full">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-5 text-center cursor-pointer transition">
                    <Plus className="w-7 h-7 text-slate-400 mx-auto mb-1" />
                    <div className="text-xs font-bold text-slate-600">
                      {images.length === 0 ? '이미지 업로드' : '이미지 추가'}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">여러 장 선택 가능 · 5MB 이하</div>
                  </div>
                </label>
              )}
            </div>

            {/* 제목 */}
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">제목</label>
              <input
                type="text"
                placeholder={type === 'notice' ? '예: 9월 첫째 주 휴무 안내' : '예: 신규 회원 30% 할인 이벤트'}
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 text-slate-900 font-semibold outline-none focus:bg-white border border-transparent focus:border-slate-300"
              />
            </div>

            {/* 내용 */}
            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block">내용 (선택)</label>
              <textarea
                rows={5}
                placeholder="상세 내용을 입력하세요"
                value={body}
                onChange={e => setBody(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 text-slate-900 text-sm outline-none resize-none focus:bg-white border border-transparent focus:border-slate-300"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="ghost" size="md" className="flex-1" onClick={() => setEditing(null)}>취소</Button>
              <Button variant="primary" size="md" className="flex-1" onClick={save}>저장</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

const AdminMachines = ({ machines, onAction, showToast }) => {
  const [editing, setEditing] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');

  const startEdit = (m) => {
    setEditing(m);
    setVideoUrl(m.videoUrl || '');
    setSets(m.sets || '');
    setReps(m.reps || '');
  };

  const save = () => {
    onAction('updateMachine', {
      id: editing.id,
      videoUrl: videoUrl.trim(),
      sets: sets.trim(),
      reps: reps.trim()
    });
    showToast('저장되었습니다', 'success');
    setEditing(null);
  };

  const byCategory = {};
  machines.forEach(m => {
    if (!byCategory[m.category]) byCategory[m.category] = [];
    byCategory[m.category].push(m);
  });

  return (
    <div className="space-y-3">
      <div className="bg-blue-50 dark:bg-blue-950/30 rounded-2xl p-4 flex gap-3">
        <Youtube className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="font-bold text-slate-800 dark:text-slate-100 mb-0.5">머신 정보 관리</div>
          유튜브 영상 URL을 등록하면 머신 상세 페이지에 임베드됩니다. 세트·횟수도 수정 가능합니다.
        </div>
      </div>

      {Object.entries(byCategory).map(([catId, list]) => {
        const cat = CATEGORIES.find(c => c.id === catId);
        return (
          <div key={catId} className="space-y-2">
            <div className="flex items-center gap-1.5 px-1 pt-2">
              <span className="text-lg">{cat?.emoji}</span>
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">{cat?.name}</span>
            </div>
            {list.map(m => (
              <button
                key={m.id}
                onClick={() => startEdit(m)}
                className="w-full bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-left active:scale-95 transition flex items-center gap-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 mb-0.5">{m.line}</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white truncate">{m.name}</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    {m.videoUrl ? (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded inline-flex items-center gap-1">
                        <Check className="w-2.5 h-2.5" /> 영상 등록됨
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded">영상 미등록</span>
                    )}
                  </div>
                </div>
                <Edit3 className="w-4 h-4 text-slate-400 flex-shrink-0" />
              </button>
            ))}
          </div>
        );
      })}

      {editing && (
        <Modal open onClose={() => setEditing(null)} title="머신 정보 수정">
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
              <div className="text-[10px] font-bold text-blue-600 mb-0.5">{editing.line}</div>
              <div className="font-black text-slate-900 dark:text-white">{editing.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">{editing.primary.join(' · ')}</div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 mb-1.5 block flex items-center gap-1">
                <Youtube className="w-3.5 h-3.5 text-red-500" />
                유튜브 영상 URL
              </label>
              <input
                type="text"
                placeholder="https://youtu.be/XXXXX 또는 https://youtube.com/watch?v=XXXXX"
                value={videoUrl}
                onChange={e => setVideoUrl(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 transition"
              />
              <p className="text-[10px] text-slate-400 mt-1">유튜브 일반 링크·short 링크 모두 가능</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 mb-1.5 block">세트</label>
                <input
                  type="text"
                  value={sets}
                  onChange={e => setSets(e.target.value)}
                  placeholder="3~4세트"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 transition"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 mb-1.5 block">횟수</label>
                <input
                  type="text"
                  value={reps}
                  onChange={e => setReps(e.target.value)}
                  placeholder="10~12회"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 transition"
                />
              </div>
            </div>

            {/* Live preview */}
            {videoUrl.trim() && (
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-[10px] font-black text-slate-500">미리보기</div>
                <div className="aspect-video bg-black">
                  <iframe
                    src={getYoutubeEmbed(videoUrl)}
                    className="w-full h-full"
                    allowFullScreen
                    title="미리보기"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Button variant="primary" size="lg" className="w-full" onClick={save}>
                <Save className="w-4 h-4 inline mr-1.5" />
                저장하기
              </Button>
              <Button variant="ghost" size="md" className="w-full" onClick={() => setEditing(null)}>취소</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* =========================================================
   ░░░ 8. MAIN APP ░░░
   ========================================================= */

export default function App() {
  const [route, setRoute] = useState({ name: 'home' });
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // 로그인된 회원

  // Shared state
  const [slots, setSlots] = useState([]);
  const [members, setMembers] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [announcements, setAnnouncements] = useState([]);
  const [machines, setMachines] = useState(DEFAULT_MACHINES);

  // Personal state
  const [userPrefs, setUserPrefs] = useState({ favorites: [], recents: [] });

  // Load data
  useEffect(() => {
    (async () => {
      const [s, m, st, a, mch, up, savedSession] = await Promise.all([
        STORAGE.get('mh:slots', true),
        STORAGE.get('mh:members', true),
        STORAGE.get('mh:settings', true),
        STORAGE.get('mh:announcements', true),
        STORAGE.get('mh:machines', true),
        STORAGE.get('mh:user', false),
        STORAGE.get('mh:session', false)
      ]);
      setSlots(s || []);
      const memberList = m || [];
      setMembers(memberList);
      setSettings({ ...DEFAULT_SETTINGS, ...(st || {}) });
      setAnnouncements(a || []);
      // 저장된 머신 수정사항(영상 URL 등) 머지
      if (mch && Array.isArray(mch)) {
        const merged = DEFAULT_MACHINES.map(d => {
          const saved = mch.find(x => x.id === d.id);
          return saved ? { ...d, ...saved } : d;
        });
        setMachines(merged);
      }
      if (up) {
        setUserPrefs(up);
      }
      // 저장된 세션 복원 (members에서 최신 정보 가져오기)
      if (savedSession?.userId) {
        const found = memberList.find(mem => mem.id === savedSession.userId);
        if (found) setCurrentUser(found);
      }
      setLoading(false);
    })();
  }, []);

  // members가 변경되면 currentUser 정보도 동기화 (관리자가 만료일 수정 시 즉시 반영)
  useEffect(() => {
    if (currentUser) {
      const updated = members.find(m => m.id === currentUser.id);
      if (updated && JSON.stringify(updated) !== JSON.stringify(currentUser)) {
        setCurrentUser(updated);
      }
    }
  }, [members]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
  };

  const persistSlots = (newSlots) => { setSlots(newSlots); STORAGE.set('mh:slots', newSlots, true); };
  const persistMembers = (newMembers) => { setMembers(newMembers); STORAGE.set('mh:members', newMembers, true); };
  const persistAnnouncements = (newA) => { setAnnouncements(newA); STORAGE.set('mh:announcements', newA, true); };
  const persistMachines = (newM) => {
    setMachines(newM);
    // 변경된 필드만 저장 (videoUrl, sets, reps)
    const customData = newM.map(m => ({ id: m.id, videoUrl: m.videoUrl, sets: m.sets, reps: m.reps }));
    STORAGE.set('mh:machines', customData, true);
  };
  const persistUserPrefs = (newPrefs) => { setUserPrefs(newPrefs); STORAGE.set('mh:user', newPrefs, false); };

  // ─── Auth actions ───
  const handleSignup = ({ name, phone4 }) => {
    const mId = memberId(name, phone4);
    const newMember = {
      id: mId, name, phone4,
      approvalStatus: 'pending',
      expiresAt: null,
      registeredAt: Date.now(),
      approvedAt: null,
      noShowCount: 0,
      memo: '',
      bookingsThisMonth: 0,
      lastBookingMonth: null,
      createdAt: Date.now()
    };
    persistMembers([...members, newMember]);
    setCurrentUser(newMember);
    STORAGE.set('mh:session', { userId: mId }, false);
    showToast('가입 신청이 완료되었습니다', 'success');
  };

  const handleLogin = (member) => {
    setCurrentUser(member);
    STORAGE.set('mh:session', { userId: member.id }, false);
    setRoute({ name: 'home' });
    showToast(`${member.name}님 환영합니다`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    STORAGE.set('mh:session', null, false);
    setRoute({ name: 'home' });
  };

  // ─── Booking actions ───
  const handleBook = ({ slotId, note, purpose }) => {
    if (!currentUser) return showToast('로그인이 필요합니다', 'error');
    const { name, phone4 } = currentUser;

    const newSlots = slots.map(s =>
      s.id === slotId
        ? { ...s, status: 'pending', booking: { name, phone4, note, purpose, requestedAt: Date.now() } }
        : s
    );
    persistSlots(newSlots);

    // Update member booking count
    const thisMonth = fmtMonth(new Date());
    const updated = members.map(m =>
      m.id === currentUser.id
        ? {
            ...m,
            lastBookingMonth: thisMonth,
            bookingsThisMonth: m.lastBookingMonth === thisMonth ? (m.bookingsThisMonth || 0) + 1 : 1,
            lastBookingAt: Date.now()
          }
        : m
    );
    persistMembers(updated);
  };

  const handleWaitlist = ({ slotId }) => {
    if (!currentUser) return showToast('로그인이 필요합니다', 'error');
    const { name, phone4 } = currentUser;
    const newSlots = slots.map(s =>
      s.id === slotId
        ? { ...s, waitlist: [...(s.waitlist || []), { name, phone4, requestedAt: Date.now() }] }
        : s
    );
    persistSlots(newSlots);
    showToast('대기자로 등록되었습니다', 'success');
  };

  const handleCancel = (slotId, name, phone4, isWaitlist) => {
    if (isWaitlist) {
      const newSlots = slots.map(s =>
        s.id === slotId
          ? { ...s, waitlist: (s.waitlist || []).filter(w => !(w.name === name && w.phone4 === phone4)) }
          : s
      );
      persistSlots(newSlots);
    } else {
      const newSlots = slots.map(s =>
        s.id === slotId
          ? { ...s, status: 'available', booking: null }
          : s
      );
      persistSlots(newSlots);
    }
    showToast('취소되었습니다', 'success');
  };

  // ─── Admin actions ───
  const handleAdminAction = (action, payload) => {
    switch (action) {
      case 'confirm': {
        persistSlots(slots.map(s => s.id === payload ? { ...s, status: 'confirmed' } : s));
        break;
      }
      case 'reject': {
        persistSlots(slots.map(s => s.id === payload ? { ...s, status: 'available', booking: null } : s));
        break;
      }
      case 'addSlot': {
        const newSlot = {
          id: `slot_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          date: payload.date,
          time: payload.time,
          status: 'available',
          booking: null,
          waitlist: []
        };
        persistSlots([...slots, newSlot]);
        break;
      }
      case 'deleteSlot': {
        persistSlots(slots.filter(s => s.id !== payload));
        break;
      }
      case 'updateMemberMemo': {
        persistMembers(members.map(m => m.id === payload.memberId ? { ...m, memo: payload.memo } : m));
        break;
      }
      case 'changeNoShow': {
        persistMembers(members.map(m =>
          m.id === payload.memberId
            ? { ...m, noShowCount: Math.max(0, (m.noShowCount || 0) + payload.delta) }
            : m
        ));
        break;
      }
      case 'addAnnouncement': {
        // payload: { title, body, active, type, images[] }
        persistAnnouncements([{
          id: `a_${Date.now()}`,
          ...payload,
          type: payload.type || 'notice',
          images: payload.images || [],
          createdAt: Date.now()
        }, ...announcements]);
        break;
      }
      case 'updateAnnouncement': {
        persistAnnouncements(announcements.map(a =>
          a.id === payload.id
            ? {
                ...a,
                title: payload.title,
                body: payload.body,
                ...(payload.type !== undefined ? { type: payload.type } : {}),
                ...(payload.images !== undefined ? { images: payload.images } : {})
              }
            : a
        ));
        break;
      }
      case 'deleteAnnouncement': {
        persistAnnouncements(announcements.filter(a => a.id !== payload));
        break;
      }
      case 'toggleAnnouncement': {
        persistAnnouncements(announcements.map(a => a.id === payload ? { ...a, active: !a.active } : a));
        break;
      }
      case 'updateMachine': {
        persistMachines(machines.map(m =>
          m.id === payload.id
            ? { ...m, videoUrl: payload.videoUrl, sets: payload.sets || m.sets, reps: payload.reps || m.reps }
            : m
        ));
        break;
      }
      case 'approveMember': {
        // payload: { memberId, expiresAt, memo? }
        persistMembers(members.map(m =>
          m.id === payload.memberId
            ? {
                ...m,
                approvalStatus: 'approved',
                expiresAt: payload.expiresAt,
                approvedAt: Date.now(),
                ...(payload.memo !== undefined ? { memo: payload.memo } : {})
              }
            : m
        ));
        break;
      }
      case 'rejectMember': {
        persistMembers(members.map(m =>
          m.id === payload
            ? { ...m, approvalStatus: 'rejected' }
            : m
        ));
        break;
      }
      case 'updateMemberExpiry': {
        // payload: { memberId, expiresAt }
        persistMembers(members.map(m =>
          m.id === payload.memberId
            ? { ...m, expiresAt: payload.expiresAt }
            : m
        ));
        break;
      }
      case 'updateMember': {
        // payload: { memberId, memo?, expiresAt? }
        persistMembers(members.map(m =>
          m.id === payload.memberId
            ? {
                ...m,
                ...(payload.memo !== undefined ? { memo: payload.memo } : {}),
                ...(payload.expiresAt !== undefined ? { expiresAt: payload.expiresAt } : {})
              }
            : m
        ));
        break;
      }
      case 'deleteMember': {
        persistMembers(members.filter(m => m.id !== payload));
        break;
      }
    }
  };

  // ─── User Prefs ───
  const togglePref = (type, id) => {
    const arr = userPrefs[type] || [];
    const newArr = arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
    persistUserPrefs({ ...userPrefs, [type]: newArr });
  };

  // Track recent machines
  const handleMachineSelect = (m) => {
    setRoute({ name: 'machine-detail', machine: m });
    const recents = [m.id, ...(userPrefs.recents || []).filter(x => x !== m.id)].slice(0, 10);
    persistUserPrefs({ ...userPrefs, recents });
  };

  // ─── 인증 상태 판단 ───
  const isLoggedIn = !!currentUser;
  const userExpired = currentUser && isExpired(currentUser);
  const userPending = currentUser && currentUser.approvalStatus === 'pending';
  const userRejected = currentUser && currentUser.approvalStatus === 'rejected';
  const userActive = currentUser && currentUser.approvalStatus === 'approved' && !userExpired;

  // 회원 화면 접근 가능 여부 (관리자가 아니고, 로그인된 회원이며, 승인되어 있고 만료 안 됨)
  const canAccessMemberArea = isAdmin || userActive;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Noto+Sans+KR:wght@300;400;500;700;800;900&display=swap');
        body, html, #root { font-family: 'Noto Sans KR', -apple-system, sans-serif; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slideDown { from { transform: translate(-50%, -100%); opacity: 0; } to { transform: translate(-50%, 0); opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(26, 96, 200, 0.3); } 50% { box-shadow: 0 0 30px rgba(26, 96, 200, 0.6); } }
        .animate-slideDown { animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-slideUp { animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 2.5s ease-in-out infinite; }
        button:active { transition: transform 0.1s ease; }
        * { -webkit-tap-highlight-color: transparent; }
        .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">
        {/* 인증 화면 표시 시 — 로그인 안 됨 + 관리자 아님 + 관리자 로그인 화면 아님 */}
        {!isAdmin && !isLoggedIn && route.name !== 'admin-login' && (
          <>
            <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800/50">
              <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-end">
                <button onClick={() => setRoute({ name: 'admin-login' })} className="p-2 hover:bg-slate-100 rounded-lg">
                  <Lock className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </header>
            <main className="max-w-md mx-auto">
              <AuthScreen
                settings={settings}
                members={members}
                onLogin={handleLogin}
                onSignup={handleSignup}
                showToast={showToast}
              />
            </main>
          </>
        )}

        {/* 승인 대기 화면 */}
        {!isAdmin && isLoggedIn && userPending && (
          <main className="max-w-md mx-auto">
            <PendingApprovalScreen user={currentUser} settings={settings} onLogout={handleLogout} onRefresh={async () => {
              // 저장소에서 최신 회원 정보 다시 로드
              const fresh = await STORAGE.get('mh:members', true);
              if (fresh && Array.isArray(fresh)) {
                setMembers(fresh);
                const updated = fresh.find(m => m.id === currentUser.id);
                if (updated) {
                  setCurrentUser(updated);
                  if (updated.approvalStatus === 'approved') {
                    showToast('승인되었습니다! 환영합니다 🎉', 'success');
                  } else if (updated.approvalStatus === 'rejected') {
                    showToast('가입이 거절되었습니다', 'warning');
                  } else {
                    showToast('아직 승인 대기 중입니다', 'info');
                  }
                }
              }
            }} />
          </main>
        )}

        {/* 거절된 회원 */}
        {!isAdmin && isLoggedIn && userRejected && (
          <main className="max-w-md mx-auto px-4 py-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200 dark:border-slate-800 shadow-xl text-center max-w-sm mx-auto mt-10">
              <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                <X className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-xl font-black mb-2 text-slate-900 dark:text-white">가입 거절됨</h2>
              <p className="text-sm text-slate-500 mb-5">트레이너에게 문의해주세요</p>
              <Button variant="ghost" size="md" className="w-full" onClick={handleLogout}>돌아가기</Button>
            </div>
          </main>
        )}

        {/* 만료된 회원 */}
        {!isAdmin && isLoggedIn && userExpired && currentUser.approvalStatus === 'approved' && (
          <main className="max-w-md mx-auto">
            <ExpiredScreen user={currentUser} settings={settings} onLogout={handleLogout} />
          </main>
        )}

        {/* 관리자 로그인 화면 */}
        {route.name === 'admin-login' && !isAdmin && (
          <main className="max-w-md mx-auto">
            <AdminLoginScreen settings={settings} onLogin={() => { setIsAdmin(true); setRoute({ name: 'admin' }); }} onBack={() => setRoute({ name: 'home' })} />
          </main>
        )}

        {/* 정상 진입 (회원 또는 관리자) */}
        {canAccessMemberArea && (
          <>
            {/* Top Bar */}
            <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800/50">
              <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
                <button onClick={() => setRoute({ name: 'home' })} className="flex items-center active:scale-95 transition">
                  <BrandLogo height={28} />
                </button>
                <div className="flex items-center gap-1">
                  {/* 회원: 사용자 정보 + 로그아웃 */}
                  {!isAdmin && currentUser && (
                    <div className="hidden sm:flex items-center gap-2 mr-1 px-2 py-1 bg-blue-50 dark:bg-blue-950/40 rounded-lg">
                      <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-[10px] font-black">
                        {currentUser.name[0]}
                      </div>
                      <div className="text-[10px] leading-tight">
                        <div className="font-bold text-slate-700 dark:text-slate-200">{currentUser.name}</div>
                        {currentUser.expiresAt && (
                          <div className="text-slate-500">D-{daysUntilExpiry(currentUser)}</div>
                        )}
                      </div>
                    </div>
                  )}
                  {!isAdmin && currentUser && (
                    <button onClick={handleLogout} className="p-2 hover:bg-slate-100 rounded-lg" title="로그아웃">
                      <LogOut className="w-4 h-4 text-slate-400" />
                    </button>
                  )}
                  {!isAdmin && (
                    <button onClick={() => setRoute({ name: 'admin-login' })} className="p-2 hover:bg-slate-100 rounded-lg">
                      <Lock className="w-4 h-4 text-slate-400" />
                    </button>
                  )}
                </div>
              </div>
              {/* 모바일: 사용자 정보 별도 줄 */}
              {!isAdmin && currentUser && (
                <div className="sm:hidden max-w-md mx-auto px-4 pb-2 flex items-center gap-2">
                  <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-[9px] font-black flex-shrink-0">
                    {currentUser.name[0]}
                  </div>
                  <div className="text-[11px] flex-1 flex items-center gap-1.5">
                    <span className="font-bold text-slate-700 dark:text-slate-200">{currentUser.name}</span>
                    {currentUser.expiresAt && (
                      <>
                        <span className="text-slate-300">·</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">
                          D-{daysUntilExpiry(currentUser)} 남음
                        </span>
                        <span className="text-slate-400">
                          ({new Date(currentUser.expiresAt).toISOString().slice(0, 10).replace(/-/g, '.')} 까지)
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </header>

            {/* Main Content */}
            <main className="max-w-md mx-auto px-4 py-5 pb-24">
              {route.name === 'home' && (
                <HomeScreen settings={settings} announcements={announcements} onNav={(n) => setRoute({ name: n })} />
              )}
              {route.name === 'booking' && (
                <BookingScreen slots={slots} members={members} settings={settings} currentUser={currentUser} onBook={handleBook} onWaitlist={handleWaitlist} showToast={showToast} />
              )}
              {route.name === 'mybookings' && (
                <MyBookingsScreen slots={slots} settings={settings} currentUser={currentUser} onCancel={handleCancel} showToast={showToast} />
              )}
              {route.name === 'machines' && (
                <MachineCatalogScreen machines={machines} userPrefs={userPrefs} onMachineSelect={handleMachineSelect} onTogglePref={togglePref} />
              )}
              {route.name === 'machine-detail' && (
                <MachineDetailScreen machine={route.machine} userPrefs={userPrefs} onBack={() => setRoute({ name: 'machines' })} onTogglePref={togglePref} />
              )}
              {route.name === 'routines' && (
                <RoutinesScreen machines={machines} onMachineSelect={handleMachineSelect} />
              )}
              {route.name === 'info' && (
                <InfoScreen settings={settings} />
              )}
              {route.name === 'notices' && (
                <NoticesEventsScreen announcements={announcements} type="notice" onBack={() => setRoute({ name: 'home' })} />
              )}
              {route.name === 'events' && (
                <NoticesEventsScreen announcements={announcements} type="event" onBack={() => setRoute({ name: 'home' })} />
              )}
              {route.name === 'membership' && (
                <MembershipScreen settings={settings} />
              )}
              {route.name === 'admin' && isAdmin && (
                <AdminDashboard
                  slots={slots}
                  members={members}
                  settings={settings}
                  announcements={announcements}
                  machines={machines}
                  onLogout={() => { setIsAdmin(false); setRoute({ name: 'home' }); }}
                  onAction={handleAdminAction}
                  showToast={showToast}
                />
              )}

              {/* Footer */}
              {!isAdmin && (
                <footer className="mt-10 pt-6 pb-2 border-t border-slate-200 dark:border-slate-800/50">
                  <div className="flex items-center justify-center mb-3">
                    <BrandLogo height={36} />
                  </div>
                  <div className="text-center text-[10px] text-slate-400 dark:text-slate-600 mb-1 tracking-widest">
                    NAUTILUS OFFICIAL TRAINING CENTER
                  </div>
                  <div className="text-center text-[10px] text-slate-400 dark:text-slate-600 leading-relaxed">
                    {settings.address}<br />
                    <a href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`} className="text-blue-500 hover:underline font-semibold">{settings.phone}</a> · 만수무강 헬스
                  </div>
                  <div className="text-center text-[9px] text-slate-300 dark:text-slate-700 mt-3 tracking-wider">
                    © 2026 MANSU HEALTH. All rights reserved.
                  </div>
                </footer>
              )}
            </main>

            {/* Bottom Nav (member only) */}
            {!isAdmin && (
              <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800/50">
                <div className="max-w-md mx-auto px-2 py-2 grid grid-cols-5 gap-1">
                  {[
                    { id: 'home', icon: Home, label: '홈' },
                    { id: 'booking', icon: Calendar, label: '예약' },
                    { id: 'machines', icon: Dumbbell, label: '머신' },
                    { id: 'membership', icon: Crown, label: '회원권' },
                    { id: 'info', icon: Info, label: '정보' }
                  ].map(item => {
                    const Icon = item.icon;
                    const active = route.name === item.id || (item.id === 'machines' && route.name === 'machine-detail');
                    return (
                      <button
                        key={item.id}
                        onClick={() => setRoute({ name: item.id })}
                        className={`py-2 rounded-xl flex flex-col items-center gap-0.5 transition active:scale-95 ${
                          active ? 'text-blue-600' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${active ? 'fill-blue-600/20' : ''}`} />
                        <span className="text-[10px] font-bold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </nav>
            )}
          </>
        )}

        {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </div>
  );
}
