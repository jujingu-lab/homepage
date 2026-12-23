import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FadeIn from "@/components/FadeIn";

interface ReviewItem {
  author: string;
  role?: string;
  tag?: string;
  title: string;
  quote?: string;
  content: string[];
  images?: string[];
  video?: {
    url: string;
    embedUrl: string;
    title?: string;
  };
}

const programs: Record<string, {
  icon: string;
  title: string;
  subtitle: string;
  target?: string;
  desc: string;
  details?: string[];
  cta: string;
  pdfUrl?: string;
  coachingUrl?: string;
  formUrl?: string;
  reviews?: ReviewItem[];
}> = {
  부지런: {
    icon: "📚",
    title: "부.지.런 독서모임",
    subtitle: "부와 지혜를 LEARN하고, 배운 지혜를 RUN하다.",
    desc: "부.지.런은 책을 통해 부와 지혜를 배우고, 배운 내용을 삶과 경제활동에 적용하는 실천 중심의 독서모임입니다.",
    cta: "부.지.런 독서모임 신청하기",
  },
  이키가이: {
    icon: "✦",
    title: "이키가이",
    subtitle: "이키가이 브랜딩 & 챌린지",
    target: "자신만의 가치와 삶의 의미를 찾고 싶은 청장년층",
    desc: "일본의 삶의 철학 '이키가이(生き甲斐)'를 통해 나만의 쓸모와 가치, 일과 삶의 교차점을 발견합니다.",
    details: [
      "이키가이 4원소(좋아하는 것, 잘하는 것, 세상이 필요로 하는 것, 보상받을 수 있는 것) 탐색",
      "나만의 이키가이 지도 완성",
      "14일 실천 다이어리 '이키가이 챌린지' 제공",
      "1:1 개인 코칭 또는 소그룹 워크숍 형태 운영",
    ],
    cta: "이키가이 상담 신청하기",
    coachingUrl: "/ikigai.html",
    reviews: [
      {
        author: "hani** 님",
        role: "한의사 · 작가 / hani***",
        tag: "이키가이 브랜딩 챌린지",
        title: "이제는 나를 말할 수 있게 되었습니다 — 쉼을 건네는 이름, hani***",
        quote: "나를 정리하는 시간이 이제는 남에게 닿는 언어가 되었습니다.",
        content: [
          "진료실에서 환자를 만나고, 책과 콘텐츠를 통해 이야기를 나누며 살아가고 있었지만, 어느 순간 '나는 누구이고, 내가 좋아하는 것은 무엇일까?'라는 질문을 던지게 되었습니다.",
          "14일 동안 매일 하나의 질문에 답하며 천천히 나를 꺼내보는 과정은 깊고도 따뜻한 몰입의 시간이었습니다. '회복', '쉼', '균형'이라는 키워드가 내 삶 곳곳에서 조용히 반복되고 있었다는 걸 깨달았습니다.",
          "챌린지를 마친 뒤 이어진 1:1 코칭은 제가 모아놓은 조각들을 '100세 시대 건강한 삶의 든든한 동반자, 쉼을 건네는 한의사 hani***'이라는 하나의 브랜드로 구체화해주는 소중한 시간이었습니다.",
        ],
        images: [
          "/reviews/ikigai-review-0.jpg",
          "/reviews/ikigai-review-1.jpg",
          "/reviews/ikigai-review-2.jpg",
        ],
      },
      {
        author: "락*** 님",
        role: "이키가이 챌린지 참여자",
        tag: "이키가이 챌린지",
        title: "4주 동안 나에 대해 깊이 들여다본 보람찬 시간",
        quote: "4주 동안 진지하게 생각하고, 나에 대해 생각을 많이 해보는 시간이었습니다.",
        content: [
          "4주 동안 보람찬 시간이었습니다. 매일 조금씩 나에 대해 생각해보는 시간을 가졌습니다.",
          "때로는 질문에 대한 대답을 내 자신 깊숙한 곳에서 찾느라 시간이 걸리기도 했고, 며칠은 질문의 무게감에 고민하기도 하고 부담감에 도망치기도 했습니다.",
          "하지만 4주 동안 진지하게 생각하고 나에 대해 생각을 많이 해보는 시간이었습니다. 감사합니다. 꾸벅!",
        ],
        images: [
          "/reviews/ikigai-review-rakwon.jpg",
        ],
      },
      {
        author: "이*영 님",
        role: "빌리브라더스 대표 · 1인 기업가",
        tag: "단초TV 인터뷰",
        title: "이미 해오던 일과 기록을 하나로 연결해 더 단단한 나만의 브랜드를 만들다",
        quote: "단초샘의 이키가이 브랜딩 수업을 통해 이미 해오던 사업과 기록들이 하나로 연결되었습니다.",
        content: [
          "단초샘의 이키가이 브랜딩 수업을 통하여 이미 해오던 사업과 일상의 기록들을 하나로 연결하고, 정리해 온 강점을 더 단단하게 만들고 실행할 수 있었습니다.",
          "나만의 이키가이를 정립한 이후 비즈니스 정체성을 명확히 하며 작가이자 1인 기업가로서도 꾸준하고 단단하게 활동을 이어가고 있습니다.",
        ],
        video: {
          url: "https://www.youtube.com/watch?v=YJ_PrhSQEt8&t=1046s",
          embedUrl: "https://www.youtube.com/embed/YJ_PrhSQEt8?start=1046",
          title: "단초TV 인터뷰 - 빌리브라더스 이*영 님",
        },
      },
    ],
  },
  나살롱: {
    icon: "◎",
    title: "나살롱",
    subtitle: "독서 기반 내면 탐구 프로그램",
    target: "책을 통해 자신을 돌아보고 치유하고 싶은 사람",
    desc: "도서를 매개체로 자신의 내면을 깊이 들여다보고, 소그룹 안에서 진솔하게 나누는 치유·소통 프로그램입니다.",
    details: [
      "매월 선정된 1권의 도서를 함께 읽고 나누기",
      "책 속 이야기를 통해 자신의 이야기 발견하기",
      "소그룹(4~8명) 형태의 안전한 나눔 공간",
      "월 1회 정기 모임 운영",
    ],
    cta: "나살롱 참여 신청하기",
  },
  골든라이프디자인: {
    icon: "◈",
    title: "골든라이프디자인",
    subtitle: "웰다잉에 이르는 웰빙 코칭",
    target: "인생 후반기를 아름답고 후회 없이 설계하려는 중장년·시니어",
    desc: "지나온 삶을 긍정적으로 수용하고, 앞으로의 인생을 나답게 주도적으로 설계하는 코칭 프로그램입니다.",
    details: [
      "지나온 삶 돌아보기 — 감사와 수용의 시간",
      "나의 강점과 자원 재발견",
      "퓨처셀프를 만나는 비전 지도 만들기",
      "나의 점을 잇는 레거시 기획",
    ],
    cta: "골든라이프 코칭 신청하기",
    pdfUrl: "/단초샘의 골든라이프디자인_과정소개.pdf",
    reviews: [
      {
        author: "로즈** 님",
        role: "골든라이프 1기 참여자",
        tag: "골든라이프 1기",
        title: "웰빙부터 웰 이그지스트까지 아우르는 새로운 패러다임",
        quote: "우리의 본질을 짚어 주시면서 '진짜 우리의 가치'를 알려주셨습니다.",
        content: [
          "단초샘의 수업은 한 마디로 정의하자면, 웰빙부터 웰 이그지스트, 그 이후의 삶까지 모두 아우르는 새로운 패러다임을 연 수업이라고 말씀드리고 싶어요.",
          "남들이 가벼운 삶의 가치에만 집중하는 시기에 우리의 본질을 짚어주시며 '진짜 우리의 가치'를 알려주셨습니다.",
          "내 본질을 명확히 짚어가며 나도 몰랐던 나에 대한 진실을 마주했을 때, 당황하고 놀란 감정을 추스르도록 충분한 멈춤과 버퍼링의 시간을 있는 그대로 인정해 주셨습니다. 직접 경험하지 않은 사람은 줄 수 없는 진정한 '바라봐줌'이었습니다.",
          "나의 존재를 알아가면서도 서로의 입장을 바꿔 이해하는 인문학적 접근법이 동화책을 통해 재미있게 전달되어 일상과 업무 협의에서도 다양하게 적용할 수 있었습니다.",
        ],
        images: [
          "/reviews/goldenlife-review-1.jpg",
          "/reviews/goldenlife-review-2.jpg",
        ],
      },
      {
        author: "이*현 님",
        role: "골든라이프 1기 참여자",
        tag: "골든라이프 1기",
        title: "서랍 속 마음을 꺼내 나만의 아이덴티티 '연결자'를 찾은 시간",
        quote: "내가 살아온 흔적들을 하나씩 들여다 보면서 '어! 이게 다 연결되네?!' 생각이 들었답니다.",
        content: [
          "오랫동안 먼지 쌓인 서랍 속에 넣어 두었던 마음을 꺼내는 시간이었습니다.",
          "내가 살아온 흔적들을 하나씩 들여다 보면서 '어! 이게 다 연결되네?!' 생각이 들었고, 제 아이덴티티를 '연결자'로 정했습니다.",
          "'유쾌한 연결자'라는 그림동화로 저의 퓨처셀프를 표현해보았습니다.",
          "위로와 위안이 필요한 분, 자신의 브랜딩이 필요한 분, 내면을 들여다보고 명확한 미래를 그려보고 싶은 분들께 강력 추천합니다!",
        ],
        images: [
          "/reviews/goldenlife-review-lee.jpg",
        ],
      },
      {
        author: "고*서 님",
        role: "골든라이프 1기 참여자",
        tag: "골든라이프 1기",
        title: "오로지 나를 위한 선물 같은 시간, 내면의 변화를 만났습니다",
        quote: "가깝지만 멀게 느껴졌던 나 자신을 조금씩 탐구하고 알아가는 귀한 시간이었습니다.",
        content: [
          "단초샘의 수업은 정말 오로지 나를 위한 선물 같은 시간이라고 말하고 싶어요.",
          "그동안 내가 나를 잃고 살아왔구나 하는 생각이 들었고, 단초샘의 수업을 들으며 가깝지만 멀게 느껴졌던 나 자신을 조금씩 탐구하고 알아가는 시간이었습니다.",
          "또한 '나에게 이런 면이 있었지' 하고 다시 인지할 수 있었던 귀한 시간이었고, 나를 위한 탐구의 시간이었기에 내면의 변화도 많이 느낄 수 있었습니다.",
          "나를 잃어가고 있는 분들, 일로 바빠 여유가 없는 분들, 그리고 자신만의 브랜딩이 필요한 분들께 꼭 추천드리고 싶습니다. 바쁜 일상 속에서도 나를 만나고 싶은 분들께 큰 도움이 될 수 있는 수업이라고 생각합니다.",
        ],
        images: [
          "/reviews/goldenlife-review-ko.jpg",
        ],
      },
    ],
  },
  배움성장코칭: {
    icon: "◇",
    title: "배움성장코칭",
    subtitle: "학생·학부모 맞춤 성장 코칭",
    target: "자기주도 학습을 원하는 학생 & 자녀와 건강하게 소통하고 싶은 부모",
    desc: "학생의 잠재력을 발현시키는 학습 코칭과 부모-자녀 소통을 돕는 학부모 코칭을 함께 제공합니다.",
    details: [
      "[학생] 학습 유형 및 강점 파악",
      "[학생] 자기주도 학습 습관 형성 코칭",
      "[학부모] 자녀와의 대화법 및 소통 코칭",
      "[학부모] 자녀 성장 단계 이해 및 지원 방법",
    ],
    cta: "배움성장코칭 신청하기",
  },
  마음돋보기: {
    icon: "◉",
    title: "마음돋보기",
    subtitle: "그림책 정서 수업",
    target: "그림책을 통해 자신의 감정을 이해하고 마음을 치유하고 싶은 사람",
    desc: "그림책을 보며 나의 마음을 알아보고 돌보는 감성 치유 프로그램입니다.",
    details: [
      "정서 발달에 선별된 그림책 활용",
      "그림과 이야기 속 감정 언어 탐색",
      "나의 감정 인식 및 수용 연습",
      "성인 대상 / 아동 대상 수업 분리 운영",
    ],
    cta: "마음돋보기 수업 신청하기",
  },
  책쓰기: {
    icon: "❖",
    title: "책쓰기",
    subtitle: "내 이야기 출간 기획 코칭",
    target: "자신의 이야기를 책으로 남기고 싶은 예비 작가",
    desc: "내 안의 경험과 진솔한 이야기를 엮어 세상에 단 하나뿐인 책으로 출간하는 기획 코칭입니다.",
    details: [
      "책 주제 및 콘셉트 발굴 코칭",
      "목차 구성 및 원고 작성 가이드",
      "독자 설정 및 차별화 전략",
      "전자책 종이책 자가 출판 프로세스 안내",
    ],
    cta: "내 삶을 쓰는 에세이 코칭 신청",
    formUrl: "https://forms.gle/qATeLseejz1QnW8EA",
  },
  "My Media": {
    icon: "📰",
    title: "품격있는 브랜딩, My Media",
    subtitle: "인터넷 신문사 창업 과정",
    target: "나만의 미디어를 만들고 싶은 누구나",
    desc: "인터넷 신문사 창업을 안내하는 과정입니다. 신문사 정체성 수립 부터 인터넷 신문사 솔루션 세팅, 기사 발행을 가이드합니다.",
    details: [
      "신문사 정체성 및 브랜딩 수립",
      "인터넷 신문사 솔루션 세팅",
      "기사 작성 및 발행 가이드",
      "미디어 운영 전략 코칭",
    ],
    cta: "My Media 상담 신청하기",
  },
};

export async function generateStaticParams() {
  return Object.keys(programs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = programs[decodeURIComponent(slug)];
  if (!program) return {};
  return {
    title: `${program.title} | 단초샘`,
    description: program.desc,
  };
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs[decodeURIComponent(slug)];
  if (!program) notFound();

  const hasThreeTopButtons = Boolean(
    (program.coachingUrl || program.pdfUrl) && program.reviews && program.reviews.length > 0
  );

  return (
    <div className="pt-16">
      <section className="bg-[var(--color-beige)] py-20 px-6 text-center">
        <FadeIn>
          <span className="text-5xl block mb-4 text-[var(--color-brown)]">{program.icon}</span>
          <p className="text-sm tracking-widest text-[var(--color-olive)] mb-2">{program.subtitle}</p>
          <h1 className="text-4xl font-bold text-[var(--color-brown-dark)] mb-4">{program.title}</h1>
          {program.target && (
            <p className="text-xs bg-[var(--color-beige-dark)] inline-block px-4 py-2 rounded-full text-[var(--color-text-muted)]">
              대상: {program.target}
            </p>
          )}
        </FadeIn>
      </section>

      <section className="py-24 px-6 max-w-3xl mx-auto">
        <FadeIn>
          <p className="text-lg text-[var(--color-text-muted)] leading-relaxed mb-12 break-keep">{program.desc}</p>

          {program.details && program.details.length > 0 && (
            <>
              <h2 className="text-xl font-bold text-[var(--color-brown-dark)] mb-6">프로그램 구성</h2>
              <ul className="space-y-4 mb-12">
                {program.details.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <span className="text-[var(--color-olive)] mt-1 shrink-0">✦</span>
                    <span className="text-[var(--color-text-muted)]">{d}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {hasThreeTopButtons ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {program.coachingUrl && (
                <a
                  href={program.coachingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-4 rounded-full bg-[var(--color-brown)] text-white font-medium text-center hover:bg-[var(--color-brown-dark)] transition-colors whitespace-nowrap text-sm sm:text-base flex items-center justify-center"
                >
                  1:1 개인코칭 자세히 보기
                </a>
              )}
              {program.pdfUrl && (
                <a
                  href={program.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-4 rounded-full border border-[var(--color-brown)] text-[var(--color-brown)] font-medium text-center hover:bg-[var(--color-beige)] transition-colors whitespace-nowrap text-sm sm:text-base flex items-center justify-center"
                >
                  상세 과정소개(PDF) 보기
                </a>
              )}
              {program.reviews && program.reviews.length > 0 && (
                <a
                  href="#reviews"
                  className="px-4 py-4 rounded-full border border-[var(--color-olive)] text-[var(--color-olive)] font-medium text-center hover:bg-[var(--color-beige)] transition-colors whitespace-nowrap text-sm sm:text-base flex items-center justify-center"
                >
                  참여 후기 보기 ({program.reviews.length})
                </a>
              )}
              {program.formUrl ? (
                <a
                  href={program.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-4 rounded-full bg-[var(--color-brown)] text-white font-medium text-center hover:bg-[var(--color-brown-dark)] transition-colors whitespace-nowrap text-sm sm:text-base flex items-center justify-center"
                >
                  {program.cta}
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="px-4 py-4 rounded-full bg-[var(--color-brown)] text-white font-medium text-center hover:bg-[var(--color-brown-dark)] transition-colors whitespace-nowrap text-sm sm:text-base flex items-center justify-center"
                >
                  {program.cta}
                </Link>
              )}
              <Link
                href="/programs"
                className="sm:col-start-2 px-4 py-4 rounded-full border border-[var(--color-brown)] text-[var(--color-brown)] font-medium text-center hover:bg-[var(--color-beige)] transition-colors whitespace-nowrap text-sm sm:text-base flex items-center justify-center"
              >
                다른 프로그램 보기
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              {program.coachingUrl && (
                <a
                  href={program.coachingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-[var(--color-brown)] text-white font-medium text-center hover:bg-[var(--color-brown-dark)] transition-colors whitespace-nowrap"
                >
                  1:1 개인코칭 자세히 보기
                </a>
              )}
              {program.pdfUrl && (
                <a
                  href={program.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full border border-[var(--color-brown)] text-[var(--color-brown)] font-medium text-center hover:bg-[var(--color-beige)] transition-colors whitespace-nowrap"
                >
                  상세 과정소개(PDF) 보기
                </a>
              )}
              {program.reviews && program.reviews.length > 0 && (
                <a
                  href="#reviews"
                  className="px-8 py-4 rounded-full border border-[var(--color-olive)] text-[var(--color-olive)] font-medium text-center hover:bg-[var(--color-beige)] transition-colors whitespace-nowrap"
                >
                  참여 후기 보기 ({program.reviews.length})
                </a>
              )}
              {program.formUrl ? (
                <a
                  href={program.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-[var(--color-brown)] text-white font-medium text-center hover:bg-[var(--color-brown-dark)] transition-colors whitespace-nowrap"
                >
                  {program.cta}
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="px-8 py-4 rounded-full bg-[var(--color-brown)] text-white font-medium text-center hover:bg-[var(--color-brown-dark)] transition-colors whitespace-nowrap"
                >
                  {program.cta}
                </Link>
              )}
              <Link
                href="/programs"
                className="px-8 py-4 rounded-full border border-[var(--color-brown)] text-[var(--color-brown)] font-medium text-center hover:bg-[var(--color-beige)] transition-colors whitespace-nowrap"
              >
                다른 프로그램 보기
              </Link>
            </div>
          )}
        </FadeIn>
      </section>

      {program.reviews && program.reviews.length > 0 && (
        <section id="reviews" className="py-20 px-6 bg-[var(--color-beige)]/40 border-t border-[var(--color-beige-dark)]">
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <div className="text-center mb-12">
                <p className="text-xs tracking-widest text-[var(--color-olive)] uppercase mb-2">REVIEWS</p>
                <h2 className="text-3xl font-bold text-[var(--color-brown-dark)] mb-3">참여자 생생 후기</h2>
                <p className="text-sm text-[var(--color-text-muted)]">
                  단초샘과 함께 나다움과 삶의 가치를 발견한 분들의 진솔한 이야기입니다.
                </p>
              </div>

              <div className="space-y-8">
                {program.reviews.map((r, idx) => (
                  <div key={idx} className="p-8 rounded-2xl bg-white border border-[var(--color-beige-dark)] shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <span className="font-bold text-lg text-[var(--color-text)] mr-2">{r.author}</span>
                        {r.role && <span className="text-xs text-[var(--color-text-muted)]">{r.role}</span>}
                      </div>
                      {r.tag && (
                        <span className="text-xs px-3 py-1 rounded-full bg-[var(--color-olive-light)]/20 text-[var(--color-olive)] font-medium">
                          {r.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[var(--color-brown-dark)] mb-3">{r.title}</h3>
                    {r.quote && (
                      <p className="text-sm italic text-[var(--color-olive)] bg-[var(--color-beige)]/60 px-4 py-2.5 rounded-lg mb-4 border-l-4 border-[var(--color-olive)]">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                    )}
                    <div className="space-y-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {r.content.map((c, i) => (
                        <p key={i}>{c}</p>
                      ))}
                    </div>

                    {r.images && r.images.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-[var(--color-beige-dark)]/60">
                        <p className="text-xs font-semibold text-[var(--color-olive)] mb-3 flex items-center gap-1.5">
                          <span>📷</span> 원본 후기 캡처
                        </p>
                        <div className={`grid grid-cols-1 gap-4 ${r.images.length === 1 ? 'max-w-md' : r.images.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 md:grid-cols-3'}`}>
                          {r.images.map((imgSrc, imgIdx) => (
                            <a
                              key={imgIdx}
                              href={imgSrc}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block overflow-hidden rounded-xl border border-[var(--color-beige-dark)] hover:shadow-md transition-shadow group bg-[var(--color-beige)]/20"
                              title="클릭하여 원본 이미지 크게 보기"
                            >
                              <img
                                src={imgSrc}
                                alt={`${r.author} 후기 캡처 ${imgIdx + 1}`}
                                className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-200"
                              />
                              <span className="block text-center py-2 text-xs text-[var(--color-text-muted)] bg-white/90 border-t border-[var(--color-beige-dark)]/40 font-medium">
                                크게 보기 🔍
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {r.video && (
                      <div className="mt-6 pt-6 border-t border-[var(--color-beige-dark)]/60">
                        <p className="text-xs font-semibold text-[var(--color-olive)] mb-3 flex items-center gap-1.5">
                          <span>🎬</span> 생생 인터뷰 영상 (단초TV)
                        </p>
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[var(--color-beige-dark)] shadow-sm bg-black">
                          <iframe
                            src={r.video.embedUrl}
                            title={r.video.title || `${r.author} 인터뷰 영상`}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        </div>
                        <div className="mt-3 text-right">
                          <a
                            href={r.video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-[var(--color-brown)] hover:underline font-medium"
                          >
                            <span>YouTube에서 전체 인터뷰 보기 →</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}
    </div>
  );
}
