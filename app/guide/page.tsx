import type { Metadata } from "next";

/**
 * 해피간병 사용방법 — 공개 안내 페이지.
 *
 * 병원에는 QR 안내문만 게시되고, 가족간병인은 자기 휴대폰으로 스스로
 * 등록하고 매일 일지를 쓴다. 이 페이지는 그 사람이 별도 설명서 없이
 * 휴대폰에서 이용 방법을 확인하는 곳이다.
 *
 * *** 설명 전용 ***
 * 로그인·세션·QR 증표를 보지 않고 DB도 읽지 않는다. 그래서 여기에는
 * 작성 화면·내 사례·가족 참여로 직접 들어가는 링크를 두지 않는다 —
 * 간병일지는 병원 QR을 거쳐야 쓸 수 있다는 정책(hc_qr_pass)을 이 페이지가
 * 우회 진입점으로 약화시키면 안 된다. 사용자에게 행동을 요구할 때는
 * "병원에 비치된 QR을 스캔해 주세요"로만 안내한다.
 *
 * 문구는 실제 화면·정책과 맞춘다(2026-09-07 감사 기준): 최초 등록 순서,
 * 간병활동 5개, 위치정보 동의 선택, 사진 하루 1장, 작성 후 1시간 정정.
 * 정책이 바뀌면 이 페이지도 같이 고쳐야 한다.
 *
 * 이미지·영상은 아직 없다. 준비되면 Hero 아래·각 STEP 안에 넣으면 되지만,
 * 그 전까지 빈 자리나 "준비중"을 보여주지 않는다.
 */

export const metadata: Metadata = {
  title: "해피간병 사용방법",
};

const PINK = "#D94C72";
const PINK_LIGHT = "#EC6A8E";

const FLOW = ["병원 QR 스캔", "최초 등록", "매일 QR 스캔", "간병일지 작성"];

const REGISTER_STEPS = [
  "간병인 정보 및 본인인증",
  "입원 정보",
  "환자 정보",
  "보험/설계사 정보",
  "확인 및 동의",
  "등록 완료",
];

const ACTIVITIES = ["식사보조", "이동보조", "배설보조", "위생관리", "체위변경"];

const RECORD_FIELDS = [
  "작성시간",
  "작성자",
  "환자와의 관계",
  "간병활동",
  "위치 확인",
  "특이사항",
  "첨부 사진",
];

const FAMILY_EXISTING = ["가족코드 확인", "복사 또는 공유", "추가되는 가족에게 전달"];

const FAMILY_NEW = [
  "본인 휴대폰으로 병원 QR 스캔",
  "가족간병인 추가 선택",
  "전달받은 가족코드 입력",
  "성명·주민등록번호·관계·휴대폰 입력",
  "본인 휴대폰 인증",
  "전체 동의",
  "등록 완료",
];

const FAQ = [
  {
    q: "매일 환자를 다시 등록해야 하나요?",
    a: "아니요. 최초 한 번만 등록합니다. 이후에는 병원 QR을 통해 간병일지를 작성해 주세요.",
  },
  {
    q: "간병일지는 어디에서 작성하나요?",
    a: "병원에 비치된 해피간병 QR을 매일 스캔한 뒤 간병일지 작성을 선택해 주세요.",
  },
  {
    q: "사진은 꼭 첨부해야 하나요?",
    a: "아니요. 사진은 선택사항이며 첨부하지 않아도 간병일지는 정상적으로 저장됩니다.",
  },
  {
    q: "사진은 몇 장까지 첨부할 수 있나요?",
    a: "하루에 1장까지 첨부할 수 있으며 간병기간 전체 사진 수 제한은 없습니다.",
  },
  {
    q: "가족이 교대로 간병할 수 있나요?",
    a: "네. 기존 등록 가족에게 가족코드를 받은 후, 추가되는 가족 본인의 휴대폰으로 병원 QR을 스캔해 가족간병인 추가를 진행하면 됩니다.",
  },
];

/** 세로 흐름 목록. 항목 사이에 ↓ 를 두어 순서가 읽히게 한다. */
function FlowList({ items }: { items: string[] }) {
  return (
    <ol className="text-[13px] text-gray-800 leading-snug">
      {items.map((item, index) => (
        <li key={item} className="flex flex-col items-start">
          <span className="rounded bg-gray-100 px-2 py-1">{item}</span>
          {index < items.length - 1 && (
            <span className="pl-3 text-gray-400" aria-hidden="true">
              ↓
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/** 핑크 강조 박스 — /log의 "처음 이용하시나요?" 박스와 같은 색이다. */
function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg px-3 py-2.5 bg-[#FFF2F5] border border-[#FFE1E8] text-[13px] font-bold text-[#D94C72] leading-snug">
      {children}
    </div>
  );
}

/** 단계 카드. 번호 → 제목 → 본문 순이며, 본문은 호출부가 채운다. */
function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-lg shadow px-4 py-3 space-y-2.5">
      <h2 className="flex items-start gap-2 font-bold text-[15px] text-gray-900">
        <span
          className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full text-white text-xs"
          style={{ backgroundColor: PINK_LIGHT }}
          aria-hidden="true"
        >
          {number}
        </span>
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

export default function GuidePage() {
  // 공개 채널 주소만 사용한다. 값이 없으면 문의 영역을 통째로 생략한다
  // (/log와 같은 규칙 — 깨진 링크를 보여주지 않는다).
  const kakaoChannelUrl = process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL || "";

  return (
    <main className="min-h-[100dvh] bg-gray-50 p-3">
      <div className="max-w-md mx-auto space-y-2.5">
        {/* Hero — 여기까지만 읽어도 기본 사용법을 알 수 있어야 한다. */}
        <header className="bg-white rounded-lg shadow px-4 py-3 space-y-2.5">
          <div>
            <p className="text-xs text-gray-500">해피간병 전자간병일지</p>
            <h1 className="text-xl font-bold">처음 이용하시나요?</h1>
          </div>

          <div
            className="rounded-lg px-4 py-3 bg-[#FFF2F5] border border-[#FFE1E8]"
            role="note"
          >
            <p className="font-bold text-[15px] leading-snug" style={{ color: PINK }}>
              처음 한 번 간병인과 환자를 등록한 뒤,
              <br />
              간병일지는 매일 병원에 비치된 QR을 스캔해 작성해 주세요.
            </p>
          </div>

          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-gray-800">
            {FLOW.map((item, index) => (
              <li key={item} className="flex items-center gap-1">
                <span className="rounded-full border border-gray-300 bg-gray-50 px-2.5 py-1">
                  {item}
                </span>
                {index < FLOW.length - 1 && (
                  <span className="text-gray-400" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </header>

        <Step number="1" title="병원에 비치된 QR을 스캔하세요">
          <p className="text-[13px] text-gray-800 leading-snug">
            해피간병 전자간병일지는 병원에 비치된 QR을 통해 이용합니다. 스캔하면
            나오는 화면에서 다음을 선택해 주세요.
          </p>

          <ul className="text-[13px] text-gray-800 leading-snug space-y-1">
            <li>
              처음 이용한다면 → <b>간병인 &amp; 환자 최초 등록</b>
            </li>
            <li>
              이미 등록했다면 → <b>간병일지 작성</b>
            </li>
          </ul>

          <Highlight>
            간병일지를 작성할 때는 매일 병원에 비치된 QR을 다시 스캔해 주세요.
          </Highlight>
        </Step>

        <Step number="2" title="처음 한 번 간병인과 환자를 등록하세요">
          <p className="text-[13px] text-gray-800 leading-snug">
            처음 이용할 때만 간병인과 환자 정보를 등록합니다. 아래 순서로
            진행됩니다.
          </p>

          <FlowList items={REGISTER_STEPS} />

          <p className="text-[13px] text-gray-800 leading-snug">
            최초 등록은 한 번만 진행합니다. 이후에는 병원 QR을 통해 간병일지를
            작성해 주세요.
          </p>
        </Step>

        <Step number="3" title="하루 한 번 간병일지를 작성하세요">
          <p className="text-[13px] text-gray-800 leading-snug">
            그날 실제로 수행한 간병 내용을 선택하고, 필요한 경우 특이사항을
            적습니다.
          </p>

          <ul className="flex flex-wrap gap-1.5 text-[13px]">
            {ACTIVITIES.map((item) => (
              <li key={item} className="rounded border border-gray-300 bg-gray-50 px-2 py-1">
                {item}
              </li>
            ))}
          </ul>

          <Highlight>실제로 수행한 간병 내용만 기록해 주세요.</Highlight>
        </Step>

        <Step number="4" title="위치정보 이용 여부를 선택하세요">
          <p className="text-[13px] text-gray-800 leading-snug">
            간병일지 작성 시 위치정보 이용에 동의할지 선택합니다.
          </p>

          <ul className="text-[13px] text-gray-800 leading-snug space-y-1">
            <li>
              <b>동의</b> → 작성 시점의 위치를 확인해 위도·경도와 확인 시각이
              함께 기록됩니다.
            </li>
            <li>
              <b>거부</b> → 위치정보 없이 간병일지를 작성할 수 있습니다.
            </li>
          </ul>

          <Highlight>
            위치정보 이용에 동의하지 않아도 간병일지는 작성할 수 있습니다.
          </Highlight>
        </Step>

        <Step number="5" title="필요한 경우 사진을 첨부하세요">
          <p className="text-[13px] text-gray-800 leading-snug">
            사진은 선택사항이며 하루에 1장까지 첨부할 수 있습니다.
          </p>

          <p className="text-[13px] text-gray-800 leading-snug">
            간병기간 전체 사진 수 제한은 없습니다. 사진을 첨부하지 않아도
            간병일지는 정상적으로 저장됩니다.
          </p>

          <p className="text-xs text-gray-600 leading-snug">
            예: 10일 동안 간병하는 경우 필요한 날마다 하루 1장씩 첨부할 수
            있습니다.
          </p>
        </Step>

        <Step number="6" title="작성한 간병일지를 확인하세요">
          <p className="text-[13px] text-gray-800 leading-snug">
            작성한 간병일지는 작성기록 화면에서 날짜별로 확인할 수 있습니다.
          </p>

          <ul className="flex flex-wrap gap-1.5 text-[13px]">
            {RECORD_FIELDS.map((item) => (
              <li key={item} className="rounded border border-gray-300 bg-gray-50 px-2 py-1">
                {item}
              </li>
            ))}
          </ul>

          <p className="text-[13px] text-gray-800 leading-snug">
            작성 후 1시간 이내에는 본인이 작성한 간병일지를 수정할 수 있습니다.
          </p>
        </Step>

        <Step number="7" title="가족이 함께 간병한다면">
          <div className="space-y-1.5">
            <p className="text-[13px] font-bold text-gray-900">기존 등록 가족</p>
            <FlowList items={FAMILY_EXISTING} />
          </div>

          <div className="space-y-1.5">
            <p className="text-[13px] font-bold text-gray-900">추가되는 가족</p>
            <FlowList items={FAMILY_NEW} />
          </div>

          <Highlight>
            가족코드는 전달하되, 추가되는 가족도 본인의 휴대폰으로 병원 QR을
            스캔해 등록해 주세요.
          </Highlight>

          <p className="text-[13px] text-gray-800 leading-snug">
            간병일지 작성도 병원에 비치된 QR을 통해 진행해 주세요.
          </p>
        </Step>

        {/* FAQ — 네이티브 details/summary. 스크립트 없이 열리고 닫히며
            키보드·스크린리더가 그대로 다룬다. */}
        <section className="bg-white rounded-lg shadow px-4 py-3">
          <h2 className="font-bold text-[15px] text-gray-900 mb-1">자주 묻는 질문</h2>

          <div className="divide-y">
            {FAQ.map((item) => (
              <details key={item.q} className="py-2 group">
                <summary className="cursor-pointer list-none flex items-start gap-2 text-[13px] font-bold text-gray-900 min-h-[44px] py-1">
                  <span className="shrink-0" style={{ color: PINK_LIGHT }} aria-hidden="true">
                    Q.
                  </span>
                  <span className="flex-1">{item.q}</span>
                  <span
                    className="shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  >
                    ▾
                  </span>
                </summary>
                <p className="pl-6 pr-4 pb-1 text-[13px] text-gray-800 leading-snug">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 문의 — 카카오채널 하나로 통일한다. 대표자·전화·이메일은 싣지 않는다. */}
        {kakaoChannelUrl && (
          <section className="rounded-lg px-4 py-3 bg-white border border-[#FFE1E8]">
            <h2 className="font-bold text-sm text-gray-800 mb-1">
              이용 중 도움이 필요하신가요?
            </h2>

            <p className="text-xs text-gray-600 leading-snug mb-2">
              해피간병 이용 중 궁금한 사항은 카카오채널로 문의해 주세요.
            </p>

            <a
              href={kakaoChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="block text-center border border-[#EC6A8E] text-[#D94C72] font-bold text-sm px-4 py-2.5 rounded-lg min-h-[44px]"
            >
              해피간병 카카오채널 문의하기
            </a>
          </section>
        )}

        <p className="text-center text-xs text-gray-500 pb-4">
          간병일지 작성은 병원에 비치된 QR을 스캔한 뒤 진행해 주세요.
        </p>
      </div>
    </main>
  );
}
