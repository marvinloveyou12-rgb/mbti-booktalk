// ===== MBTI DATA =====
const MBTI_NICKNAMES = {
  INTJ: '용의주도한 전략가', INTP: '논리적인 사색가',
  ENTJ: '대담한 통솔자', ENTP: '뜨거운 논쟁가',
  INFJ: '선의의 옹호자', INFP: '열정적인 중재자',
  ENFJ: '정의로운 사회운동가', ENFP: '재기발랄한 활동가',
  ISTJ: '청렴결백한 논리주의자', ISFJ: '용감한 수호자',
  ESTJ: '엄격한 관리자', ESFJ: '사교적인 외교관',
  ISTP: '만능 재주꾼', ISFP: '호기심 많은 예술가',
  ESTP: '모험을 즐기는 사업가', ESFP: '자유로운 영혼의 연예인',
};

const MBTI_DESC = {
  INTJ: '전략적 사고와 독립적인 성격을 가진 당신에게는 깊은 통찰을 담은 책이 잘 맞아요.',
  INTP: '논리와 분석을 즐기는 당신에게는 복잡한 아이디어를 탐구하는 책이 딱이에요.',
  ENTJ: '리더십과 결단력이 넘치는 당신에게는 비전과 전략을 다룬 책을 추천해요.',
  ENTP: '창의적 토론을 즐기는 당신에게는 다양한 관점을 제시하는 책이 흥미로울 거예요.',
  INFJ: '깊은 공감 능력을 가진 당신에게는 인간의 내면을 탐구하는 책이 울림을 줄 거예요.',
  INFP: '이상주의적이고 창의적인 당신에게는 감성적이고 문학적인 책이 마음에 들 거예요.',
  ENFJ: '사람과의 연결을 중요하게 생각하는 당신에게는 사회와 관계를 다룬 책이 좋아요.',
  ENFP: '열정적이고 자유로운 당신에게는 새로운 가능성과 영감을 주는 책이 맞아요.',
  ISTJ: '성실하고 체계적인 당신에게는 실용적이고 깊이 있는 정보를 담은 책이 좋아요.',
  ISFJ: '헌신적이고 따뜻한 당신에게는 사람들의 따뜻한 이야기가 담긴 책이 어울려요.',
  ESTJ: '규칙과 체계를 중시하는 당신에게는 조직과 리더십을 다룬 실용서가 딱이에요.',
  ESFJ: '사교적이고 배려심 깊은 당신에게는 인간관계와 공동체를 다룬 책이 좋아요.',
  ISTP: '실용적이고 논리적인 당신에게는 구체적인 기술과 원리를 다룬 책이 흥미로워요.',
  ISFP: '감각적이고 예술적인 당신에게는 아름다운 이야기와 감성적인 책이 어울려요.',
  ESTP: '현실적이고 행동력 있는 당신에게는 도전과 모험을 다룬 역동적인 책이 딱이에요.',
  ESFP: '활기차고 즉흥적인 당신에게는 유머와 재미가 넘치는 가벼운 책이 잘 맞아요.',
};

const MBTI_EMOJI = {
  INTJ: '🔭', INTP: '🧠', ENTJ: '👑', ENTP: '💡',
  INFJ: '🌿', INFP: '🦋', ENFJ: '🌟', ENFP: '🎨',
  ISTJ: '📋', ISFJ: '🛡️', ESTJ: '⚡', ESFJ: '💛',
  ISTP: '🔧', ISFP: '🌸', ESTP: '🚀', ESFP: '🎉',
};

// 알라딘 API 키
const ALADIN_API_KEY = 'ttbpopi07062229001';
const ALADIN_BASE = 'https://www.aladin.us/ttb/api/';

// MBTI별 큐레이션 도서 키워드 (알라딘 검색에 활용)
const MBTI_KEYWORDS = {
  INTJ: ['전략', '미래', '철학', '과학'],
  INTP: ['논리', '수학', '물리', '프로그래밍'],
  ENTJ: ['리더십', '경영', '성공', '비전'],
  ENTP: ['창업', '혁신', '토론', '아이디어'],
  INFJ: ['심리', '명상', '성장', '감성'],
  INFP: ['소설', '시', '감성', '문학'],
  ENFJ: ['커뮤니케이션', '봉사', '교육', '관계'],
  ENFP: ['창의', '여행', '도전', '자기계발'],
  ISTJ: ['역사', '법', '재무', '관리'],
  ISFJ: ['가족', '돌봄', '요리', '따뜻함'],
  ESTJ: ['조직', '경영', '규칙', '실용'],
  ESFJ: ['소통', '친구', '공동체', '배려'],
  ISTP: ['공학', '기술', '제작', '분석'],
  ISFP: ['예술', '음악', '자연', '감각'],
  ESTP: ['모험', '스포츠', '비즈니스', '도전'],
  ESFP: ['유머', '여행', '연예', '즐거움'],
};

// 로컬스토리지에서 하트 데이터 관리
function getHearts() {
  return JSON.parse(localStorage.getItem('mbti_hearts') || '{}');
}
function toggleHeart(bookIsbn, mbtiType) {
  const hearts = getHearts();
  const key = `${mbtiType}_${bookIsbn}`;
  if (hearts[key]) {
    hearts[key]--;
    if (hearts[key] <= 0) delete hearts[key];
  } else {
    hearts[key] = (hearts[key] || 0) + 1;
  }
  localStorage.setItem('mbti_hearts', JSON.stringify(hearts));
  return hearts[key] || 0;
}
function getHeart(bookIsbn, mbtiType) {
  const hearts = getHearts();
  return hearts[`${mbtiType}_${bookIsbn}`] || 0;
}

// MBTI별 추천 도서 목록 (로컬스토리지 기반)
function getRecommendedBooks(mbtiType) {
  return JSON.parse(localStorage.getItem(`recs_${mbtiType}`) || '[]');
}
function addRecommendedBook(mbtiType, book) {
  const books = getRecommendedBooks(mbtiType);
  if (!books.find(b => b.isbn === book.isbn)) {
    books.unshift({ ...book, addedAt: Date.now() });
    localStorage.setItem(`recs_${mbtiType}`, JSON.stringify(books));
  }
}
