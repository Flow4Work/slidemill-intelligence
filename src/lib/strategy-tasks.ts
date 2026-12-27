export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Try Slidemill end to end",
    "ko": "슬라이드밀 직접 써보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Generate a slideshow from a real site and post to drafts.",
      "Open What's working, copy a format and check the 3-day trial flow."
    ],
    "stepsKo": [
      "실제 사이트로 슬라이드쇼를 만들어 초안 게시까지 해봅니다.",
      "What's working에서 포맷을 복사하고 3일 체험 흐름을 확인합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline-metrics",
    "phase": 0,
    "start": 2,
    "end": 6,
    "kind": "analytics",
    "en": "Baseline signup sources",
    "ko": "가입 유입 경로 기준선 기록",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Record weekly trial starts, paid plans and their source.",
      "Count every source that exists before any work starts."
    ],
    "stepsKo": [
      "주간 체험 시작·유료 전환·유입 경로를 표에 기록합니다.",
      "작업 전에 이미 존재하는 유입 경로를 모두 셉니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "listing-audit",
    "phase": 0,
    "start": 2,
    "end": 8,
    "kind": "planning",
    "en": "Audit directory and review listings",
    "ko": "디렉터리·리뷰 등재 현황 점검",
    "channels": [
      "docs",
      "searchconsole"
    ],
    "steps": [
      "Check every directory and review site for a listing.",
      "Note missing, duplicate and outdated listings with a link."
    ],
    "stepsKo": [
      "디렉터리·리뷰 사이트마다 슬라이드밀 프로필 유무를 확인합니다.",
      "누락·중복·오래된 등재를 링크와 함께 적어 둡니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "attribution-setup",
    "phase": 0,
    "start": 8,
    "end": 16,
    "kind": "building",
    "en": "Set up signup source tracking",
    "ko": "가입 유입 추적 세팅",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Tag every link with UTMs and store the source at signup.",
      "Add a hidden source field to the trial and contact forms."
    ],
    "stepsKo": [
      "모든 링크에 UTM을 붙이고 가입 시 유입 경로를 저장합니다.",
      "체험·문의 폼에 유입 경로 숨은 필드를 추가합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics",
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "answer-map",
    "phase": 0,
    "start": 4,
    "end": 10,
    "kind": "research",
    "en": "Map where buyers ask questions",
    "ko": "질문 올라오는 채널 목록화",
    "channels": [
      "reddit",
      "docs"
    ],
    "steps": [
      "Find subreddits, Quora topics and LinkedIn groups to join.",
      "List the real TikTok slideshow questions people already ask."
    ],
    "stepsKo": [
      "답변할 레딧·쿼라·링크드인 주제를 찾아 목록으로 정리합니다.",
      "사람들이 이미 올린 틱톡 슬라이드쇼 질문을 모읍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "weekly-source-report",
    "phase": 3,
    "start": 7,
    "end": 84,
    "kind": "analytics",
    "en": "Report signup sources weekly",
    "ko": "매주 가입 유입 경로 보고",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Send the founder a plain weekly note on signups by source.",
      "One page: source, signups, trials, paid, next action."
    ],
    "stepsKo": [
      "가입을 데려온 채널을 매주 짧게 정리해 창업자에게 보냅니다.",
      "한 장에 유입·가입·체험·유료·다음 할 일만 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics"
    ],
    "repeatEvery": 7
  },
  {
    "id": "rival-profiles",
    "phase": 1,
    "start": 14,
    "end": 28,
    "kind": "research",
    "en": "Check how rivals are listed",
    "ko": "경쟁사 등재 방식 비교",
    "channels": [
      "docs",
      "searchconsole"
    ],
    "steps": [
      "See where ReelFarm, Volume and Postdom are listed.",
      "Record their category, wording and rating on each site."
    ],
    "stepsKo": [
      "경쟁 툴이 어느 디렉터리와 리뷰에 올라가 있는지 봅니다.",
      "각 사이트의 카테고리·문구·평점을 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "listing-audit"
    ]
  },
  {
    "id": "directory-profiles",
    "phase": 1,
    "start": 10,
    "end": 24,
    "kind": "documentation",
    "en": "Complete directory and review profiles",
    "ko": "디렉터리·리뷰 프로필 정리",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Fill every profile with the same copy and screenshots.",
      "Use one canonical short description across all sites."
    ],
    "stepsKo": [
      "모든 프로필에 같은 소개·스크린샷·링크를 채워 넣습니다.",
      "모든 사이트에 같은 짧은 소개 문구를 씁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "listing-audit",
      "product-preview"
    ],
    "repeatEvery": 30
  },
  {
    "id": "community-answers",
    "phase": 1,
    "start": 11,
    "end": 86,
    "kind": "seeding",
    "en": "Answer TikTok slideshow questions",
    "ko": "틱톡 슬라이드쇼 질문에 답하기",
    "channels": [
      "reddit",
      "docs"
    ],
    "steps": [
      "Reply to real questions and say you work at Slidemill.",
      "Say you work for Slidemill and link only when it answers the question."
    ],
    "stepsKo": [
      "슬라이드밀 직원임을 밝히고 실제 질문에 답합니다.",
      "질문에 답이 될 때만 링크를 겁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "answer-map"
    ],
    "repeatEvery": 7
  },
  {
    "id": "study-pitch",
    "phase": 1,
    "start": 14,
    "end": 38,
    "kind": "campaign",
    "en": "Pitch the weekly data study",
    "ko": "주간 데이터 스터디 제안",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Send each study to newsletters and journalists on social.",
      "Lead with one chart and the frozen sample size."
    ],
    "stepsKo": [
      "새 스터디를 소셜 미디어를 다루는 뉴스레터와 기자에게 보냅니다.",
      "차트 하나와 고정된 표본 수로 시작합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "rival-profiles"
    ],
    "repeatEvery": 7
  },
  {
    "id": "study-clips",
    "phase": 1,
    "start": 18,
    "end": 32,
    "kind": "video",
    "en": "Cut each study into a clip",
    "ko": "스터디를 짧은 영상으로 제작",
    "channels": [
      "youtube",
      "tiktok"
    ],
    "steps": [
      "Turn the study's key chart into a 30-second slideshow video.",
      "Post it from the Slidemill account with a link to the study."
    ],
    "stepsKo": [
      "스터디 핵심 차트를 30초 슬라이드쇼 영상으로 만듭니다.",
      "슬라이드밀 계정에 스터디 링크와 함께 올립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "study-pitch"
    ]
  },
  {
    "id": "affiliate-program",
    "phase": 1,
    "start": 22,
    "end": 45,
    "kind": "partner",
    "en": "Launch the affiliate programme",
    "ko": "제휴 프로그램 출시",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Set up a creator affiliate offer with a tracked signup link.",
      "Write the terms, payout rule and a short welcome email."
    ],
    "stepsKo": [
      "추적 링크를 붙인 크리에이터 제휴 조건을 만듭니다.",
      "조건·정산 규칙·짧은 환영 메일을 작성합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "attribution-setup",
      "directory-profiles"
    ]
  },
  {
    "id": "signup-ab-test",
    "phase": 2,
    "start": 31,
    "end": 52,
    "kind": "testing",
    "en": "Test the homepage signup path",
    "ko": "홈 가입 경로 A/B 테스트",
    "channels": [
      "analytics"
    ],
    "steps": [
      "A/B test the hero call to action against the current one.",
      "Run until each arm has 400 sessions, then pick a winner."
    ],
    "stepsKo": [
      "첫 화면 버튼 문구를 기존 안과 A/B로 비교합니다.",
      "각각 400세션이 모이면 이긴 안을 고릅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "attribution-setup",
      "study-clips"
    ]
  },
  {
    "id": "pricing-proof",
    "phase": 2,
    "start": 31,
    "end": 48,
    "kind": "conversion",
    "en": "Add proof to the pricing page",
    "ko": "가격 페이지에 근거 보강",
    "channels": [
      "product"
    ],
    "steps": [
      "Add a short proof block and FAQ next to the two plans.",
      "Answer the card, cap and platform questions the reviews page names."
    ],
    "stepsKo": [
      "두 요금제 옆에 짧은 근거 문단과 FAQ를 붙입니다.",
      "카드·게시 한도·지원 플랫폼 질문에 먼저 답합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "attribution-setup",
      "rival-profiles"
    ]
  },
  {
    "id": "affiliate-onboarding",
    "phase": 2,
    "start": 44,
    "end": 76,
    "kind": "partner",
    "en": "Onboard and support affiliates",
    "ko": "제휴 크리에이터 온보딩",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Send new affiliates links, assets and a one-page guide.",
      "Check their tracked links monthly and fix anything broken."
    ],
    "stepsKo": [
      "새 제휴사에 링크·소재·짧은 가이드를 보냅니다.",
      "매달 추적 링크를 점검하고 끊긴 것을 고칩니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "affiliate-program"
    ],
    "repeatEvery": 14
  },
  {
    "id": "review-requests",
    "phase": 2,
    "start": 36,
    "end": 80,
    "kind": "conversion",
    "en": "Ask trial users for reviews",
    "ko": "체험 사용자에게 리뷰 요청",
    "channels": [
      "gmail",
      "product"
    ],
    "steps": [
      "Email trial users who posted slides and ask for a review.",
      "Point them to the review site that fits their tool stack."
    ],
    "stepsKo": [
      "슬라이드쇼를 게시한 체험 사용자에게 리뷰를 부탁합니다.",
      "사용자에게 맞는 리뷰 사이트를 안내합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "directory-profiles",
      "study-pitch"
    ],
    "repeatEvery": 14
  },
  {
    "id": "next-quarter-tests",
    "phase": 3,
    "start": 62,
    "end": 86,
    "kind": "experiment",
    "en": "Queue next quarter's tests",
    "ko": "다음 분기 실험 목록 정리",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Rank the next experiments by expected signups per hour.",
      "Write one test card per idea with its metric and guardrail."
    ],
    "stepsKo": [
      "다음 실험을 시간 대비 가입 기대값 순으로 정렬합니다.",
      "아이디어마다 지표와 가드레일을 적은 카드를 만듭니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "channel-review",
      "signup-ab-test"
    ]
  },
  {
    "id": "channel-review",
    "phase": 3,
    "start": 58,
    "end": 75,
    "kind": "monitoring",
    "en": "Review channels that bring signups",
    "ko": "성과 채널 점검",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Compare signups per channel and stop the three weakest.",
      "Move the saved hours to the channel with the best signups."
    ],
    "stepsKo": [
      "채널별 가입 수를 비교하고 약한 세 개는 접습니다.",
      "아낀 시간을 가장 성과 좋은 채널에 넣습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-source-report",
      "community-answers"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261226-slidemill-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'slidemill-growth-strategy-v1';
    const revisionKey = 'slidemill-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run the whole Slidemill flow as a customer: paste a site, generate a slideshow, open What's working, send a post to TikTok drafts and look at the 3-day trial. The posting says you should know TikTok and Instagram as a user, so the first week is hands-on product time.",
    "briefKo": "고객처럼 슬라이드밀 전체 흐름을 써 봅니다. 사이트 붙여넣기, 슬라이드쇼 생성, What's working 열기, 틱톡 초안 보내기, 3일 체험 확인까지 합니다.",
    "kpi": "All five core flows completed and written up in one page.",
    "kpiKo": "핵심 흐름 다섯 가지를 모두 해 보고 한 장으로 정리.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline-metrics": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Before any listing or answering work, fix the starting line: weekly trial starts, paid plans and where each came from. The posting asks you to track what brings sign-ups, so this sheet is the number every later task is judged against.",
    "briefKo": "등재·답변 작업 전에 기준선을 고정합니다. 주간 체험 시작, 유료 전환, 유입 경로를 기록해 이후 모든 작업의 비교 기준으로 씁니다.",
    "kpi": "A weekly table with trial starts, paid plans and source for every signup.",
    "kpiKo": "체험 시작·유료 전환·유입 경로가 매주 채워진 표.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "listing-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Slidemill's own reviews page says it is new and has no independent reviews to link as of 22 December 2026, so most directories are likely missing or stale. Walk every directory, review site and AI-tool listing and record what exists.",
    "briefKo": "슬라이드밀 리뷰 페이지는 2026년 12월 22일 기준 독립 리뷰가 없다고 밝히고 있어 대부분의 디렉터리가 비어 있거나 오래됐을 가능성이 큽니다. 디렉터리·리뷰·AI 툴 목록을 하나씩 확인해 기록합니다.",
    "kpi": "A sheet of every directory and review site with status: missing, duplicate, outdated or correct.",
    "kpiKo": "디렉터리·리뷰 사이트별 상태(누락·중복·오래됨·정상) 시트.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "attribution-setup": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Give each channel its own tagged link and store the first source at signup, so directories, answers, pitches and affiliates can be compared on signups rather than clicks. Without this the weekly report is guesswork.",
    "briefKo": "채널마다 UTM 링크를 따로 주고 가입 시점에 첫 유입 경로를 저장합니다. 그래야 디렉터리·답변·제안·제휴를 클릭이 아닌 가입 수로 비교할 수 있습니다.",
    "kpi": "100% of outbound links tagged and source stored on every new signup.",
    "kpiKo": "외부 링크 전부 UTM 태깅, 신규 가입 전수에 유입 경로 저장.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "answer-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the list of places where real TikTok slideshow questions are asked: subreddits, Quora topics and LinkedIn groups. The posting names Reddit, Quora and LinkedIn, so the map starts there and records the actual question threads.",
    "briefKo": "틱톡 슬라이드쇼 질문이 실제로 올라오는 곳을 정리합니다. 공고가 레딧·쿼라·링크드인을 명시하므로 그 세 곳에서 시작해 실제 질문 스레드를 적습니다.",
    "kpi": "30+ real question threads with links across Reddit, Quora and LinkedIn.",
    "kpiKo": "레딧·쿼라·링크드인 실제 질문 스레드 30개 이상 링크 확보.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "weekly-source-report": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting asks you to report what brings sign-ups plainly each week. One short note to the founder: signups by source, trial starts, paid conversions and the single next action.",
    "briefKo": "공고는 가입을 데려온 것을 매주 담백하게 보고하라고 합니다. 창업자에게 유입 경로별 가입, 체험 시작, 유료 전환, 다음 한 가지 행동만 짧게 보냅니다.",
    "kpi": "A report sent every week on the same day, 12 weeks in a row.",
    "kpiKo": "12주 연속 같은 요일에 주간 보고 발송.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "rival-profiles": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "See which directories and review sites already carry slideshow rivals such as ReelFarm, Volume and Postdom, and how they are categorised. Their listings show which sites are worth Slidemill's time first.",
    "briefKo": "ReelFarm, Volume, Postdom 같은 경쟁 툴이 어느 디렉터리와 리뷰 사이트에 어떤 카테고리로 올라가 있는지 봅니다. 먼저 공을 들일 사이트를 고르는 기준이 됩니다.",
    "kpi": "A ranked shortlist of 15 directories and review sites by rival presence.",
    "kpiKo": "경쟁사 등재 기준 상위 15개 사이트 순위 목록.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "directory-profiles": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Claim and complete Slidemill's profiles on the sites from the audit, using one canonical short description and current screenshots. Refresh the copy every 30 days so pricing (Core €29.99, Pro €69.99) never goes stale.",
    "briefKo": "점검에서 나온 사이트의 슬라이드밀 프로필을 등록하고 같은 소개 문구와 최신 스크린샷으로 채웁니다. 요금(Core €29.99, Pro €69.99)이 낡지 않도록 30일마다 문구를 갱신합니다.",
    "kpi": "Profiles live and complete on the top 10 sites, 0 outdated price mentions.",
    "kpiKo": "상위 10개 사이트 프로필 등록·완성, 오래된 가격 표기 0건.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "community-answers": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Answer real TikTok slideshow questions on Reddit, Quora and LinkedIn, always saying you work for Slidemill and linking only when the link answers the question. This is a weekly loop because threads appear continuously.",
    "briefKo": "레딧·쿼라·링크드인에서 틱톡 슬라이드쇼 질문에 답합니다. 항상 슬라이드밀 직원임을 밝히고 답이 될 때만 링크를 겁니다. 새 질문이 계속 올라오므로 매주 반복합니다.",
    "kpi": "8 useful answers a week, reply rate and referral signups per thread.",
    "kpiKo": "주 8건 답변, 스레드별 반응률·유입 가입 수.",
    "gate": "If a thread has no real question, skip it rather than force a mention.",
    "gateKo": "실제 질문이 없는 스레드는 억지로 언급하지 말고 건너뜁니다.",
    "url": "/market-research/channels"
  },
  "study-pitch": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Slidemill publishes a weekly data study from its dataset of real TikTok slideshows (five studies listed on the research page, 1 to 22 December 2026). Pitch each new study to newsletters and journalists, leading with one chart and the frozen sample size.",
    "briefKo": "슬라이드밀은 실제 틱톡 슬라이드쇼 데이터로 매주 스터디를 발행합니다(리서치 페이지에 2026년 12월 1일~22일 다섯 편). 새 스터디를 뉴스레터와 기자에게 차트 하나, 고정 표본 수와 함께 제안합니다.",
    "kpi": "20 pitches a week, reply rate, pickups and study downloads per pitch.",
    "kpiKo": "주 20건 제안, 회신률, 인용 건수, 제안당 스터디 다운로드.",
    "gate": "Only pitch outlets that actually cover social media or creator tools.",
    "gateKo": "소셜 미디어나 크리에이터 툴을 실제로 다루는 매체에만 제안합니다.",
    "url": "/market-research/channels"
  },
  "study-clips": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn each week's study into a 30-second slideshow clip posted from Slidemill's own TikTok and YouTube, using the product's own format. It gives pitching emails a visual and shows the tool working on itself.",
    "briefKo": "매주 스터디를 30초 슬라이드쇼 클립으로 만들어 슬라이드밀 틱톡·유튜브에 올립니다. 제안 메일에 보여 줄 자료가 생기고, 제품을 제품 스스로 보여 줍니다.",
    "kpi": "1 clip per study, views and click-through to the study page.",
    "kpiKo": "스터디당 클립 1편, 조회수와 스터디 페이지 클릭.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "affiliate-program": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set up and run an affiliate programme for creators and reviewers, one of the posting's five duties. Start with a simple tracked link, a clear payout rule and a short welcome email rather than a heavy platform.",
    "briefKo": "공고의 다섯 가지 업무 중 하나인 크리에이터·리뷰어 제휴 프로그램을 만듭니다. 무거운 플랫폼 대신 추적 링크, 명확한 정산 규칙, 짧은 환영 메일로 시작합니다.",
    "kpi": "Programme page live, first 10 affiliates approved with working links.",
    "kpiKo": "제휴 페이지 공개, 추적 링크가 작동하는 제휴사 10곳 승인.",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "signup-ab-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The homepage offers free slideshows with no account and no card, then asks for a card to start the 3-day trial. Test whether leading with the free generator converts more visitors than leading with the trial button.",
    "briefKo": "홈은 계정·카드 없이 무료로 슬라이드쇼를 만들 수 있다고 한 뒤 3일 체험에 카드를 요구합니다. 무료 생성기를 먼저 보여 주는 안이 체험 버튼을 먼저 보여 주는 안보다 전환이 높은지 시험합니다.",
    "kpi": "Trial start rate per arm, with sessions and signups recorded.",
    "kpiKo": "안별 체험 시작률, 세션·가입 수 기록.",
    "gate": "Stop the test if trial-to-paid drops below the current baseline.",
    "gateKo": "체험→유료 전환이 현재 기준선 아래로 떨어지면 중단합니다.",
    "url": "/market-research/search"
  },
  "pricing-proof": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Slidemill's own reviews page names the real objections: no free plan, card needed for the 3-day trial, 60 or 300 post caps, TikTok and Instagram only, English-only app. Put a short proof block and FAQ beside the two plans to answer them before the signup click.",
    "briefKo": "슬라이드밀 리뷰 페이지가 실제 반론을 적어 두었습니다. 무료 플랜 없음, 3일 체험에 카드 필요, 60·300건 게시 한도, 틱톡·인스타그램 전용, 영어 전용 앱입니다. 두 요금제 옆에 짧은 근거와 FAQ로 먼저 답합니다.",
    "kpi": "Pricing page trial start rate and FAQ open rate.",
    "kpiKo": "가격 페이지 체험 시작률, FAQ 열람률.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "affiliate-onboarding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit creators and reviewers who already make slideshow content, send each one links, assets and a one-page posting guide, and check that tracked links still work. Repeat every two weeks while the programme is small.",
    "briefKo": "이미 슬라이드쇼 콘텐츠를 만드는 크리에이터와 리뷰어를 모집해 링크·소재·한 장 가이드를 보내고 추적 링크가 살아 있는지 확인합니다. 프로그램이 작은 동안 2주마다 반복합니다.",
    "kpi": "Active affiliates, affiliate signups and share of signups from affiliates.",
    "kpiKo": "활성 제휴사 수, 제휴 가입 수, 전체 가입 중 제휴 비중.",
    "gate": "Drop affiliates that spam or misstate pricing.",
    "gateKo": "스팸을 뿌리거나 가격을 잘못 안내하는 제휴사는 정리합니다.",
    "url": "/creator-scout"
  },
  "review-requests": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Since the reviews page has no independent reviews to link as of 22 December 2026, ask trial users who posted slides to leave one on the review site they already use. Honest requests only, no incentives tied to a positive rating.",
    "briefKo": "리뷰 페이지에 연결할 독립 리뷰가 2026년 12월 22일 기준 없다고 밝히고 있으므로, 슬라이드쇼를 게시한 체험 사용자에게 평소 쓰는 리뷰 사이트에 리뷰를 남겨 달라고 부탁합니다.",
    "kpi": "Independent reviews collected per month and directory rating.",
    "kpiKo": "월별 독립 리뷰 수, 디렉터리 평점.",
    "gate": "Never offer a reward for a positive review.",
    "gateKo": "긍정 리뷰 대가로 혜택을 절대 제안하지 않습니다.",
    "url": "/market-research/opportunities"
  },
  "next-quarter-tests": {
    "priority": "P2",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn what the first 60 days taught into a ranked test slate for the next quarter, each card with a metric, a guardrail and an owner. Keep only tests tied to a channel that showed signups.",
    "briefKo": "첫 60일의 결과를 다음 분기 실험 목록으로 정리합니다. 카드마다 지표, 가드레일, 담당을 적고 가입이 나온 채널에 연결된 실험만 남깁니다.",
    "kpi": "A ranked slate of 10 tests with metric, guardrail and expected signups.",
    "kpiKo": "지표·가드레일·기대 가입이 적힌 실험 10개 우선순위 목록.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "channel-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Monthly look at signups by channel: directories, community answers, study pitches, affiliates. Keep the two or three that bring signups, pause the rest and write down why.",
    "briefKo": "매달 디렉터리·커뮤니티 답변·스터디 제안·제휴별 가입을 봅니다. 가입을 데려오는 두세 개만 남기고 나머지는 접으며 이유를 적습니다.",
    "kpi": "Signups per channel, cost in hours, and channels paused.",
    "kpiKo": "채널별 가입 수, 투입 시간, 접은 채널 수.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  }
};
