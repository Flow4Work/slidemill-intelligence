type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "listings",
    "name": [
      "Directory and review listings",
      "디렉터리·리뷰 등재 관리"
    ],
    "steps": [
      "Find every directory and review site that should carry Slidemill, compare how rivals are listed, then claim and complete each profile with one canonical description and current pricing.",
      "슬라이드밀을 실어야 할 디렉터리·리뷰 사이트를 모두 찾고 경쟁사 등재 방식과 비교한 뒤, 하나의 표준 소개 문구와 최신 요금으로 각 프로필을 등록·완성합니다."
    ],
    "measurement": [
      "Live, complete profiles and referral signups per directory.",
      "등록 완료 프로필 수와 디렉터리별 유입 가입 수."
    ],
    "channels": [
      "docs",
      "product"
    ]
  },
  {
    "id": "answers",
    "name": [
      "Community answers",
      "커뮤니티 질문 답변"
    ],
    "steps": [
      "Watch Reddit, Quora and LinkedIn for real TikTok slideshow questions, answer them usefully while saying you work for Slidemill, and link only when the link is the answer.",
      "레딧·쿼라·링크드인에서 실제 틱톡 슬라이드쇼 질문을 찾아 슬라이드밀 직원임을 밝히고 유용하게 답하며, 링크가 곧 답일 때만 겁니다."
    ],
    "measurement": [
      "Useful answers per week, thread engagement and referral signups from community threads.",
      "주별 유용한 답변 수, 스레드 반응, 커뮤니티 유입 가입 수."
    ],
    "channels": [
      "reddit",
      "docs"
    ]
  },
  {
    "id": "studies",
    "name": [
      "Weekly data study pitches",
      "주간 데이터 스터디 제안"
    ],
    "steps": [
      "Take each new study from the research page, make a shared chart or short slideshow clip, and pitch it to newsletters and journalists who cover social media and creator tools.",
      "리서치 페이지의 새 스터디를 가져와 공유용 차트나 짧은 슬라이드쇼 클립을 만들고, 소셜 미디어와 크리에이터 툴을 다루는 뉴스레터·기자에게 제안합니다."
    ],
    "measurement": [
      "Pitches sent, reply rate, pickups or citations, and study downloads.",
      "제안 건수, 회신률, 인용 건수, 스터디 다운로드 수."
    ],
    "channels": [
      "gmail",
      "docs",
      "video"
    ]
  },
  {
    "id": "affiliate",
    "name": [
      "Affiliate programme",
      "제휴 프로그램 운영"
    ],
    "steps": [
      "Recruit creators and reviewers who already make slideshow content, give each a tracked link and a one-page guide, and check monthly that links work and copy is accurate.",
      "슬라이드쇼 콘텐츠를 이미 만드는 크리에이터·리뷰어를 모집해 추적 링크와 한 장 가이드를 주고, 매달 링크와 문구가 정확한지 확인합니다."
    ],
    "measurement": [
      "Active affiliates and affiliate share of signups.",
      "활성 제휴사 수와 전체 가입 중 제휴 비중."
    ],
    "channels": [
      "gmail",
      "analytics"
    ]
  },
  {
    "id": "attribution",
    "name": [
      "Signup attribution and weekly report",
      "가입 유입 추적과 주간 보고"
    ],
    "steps": [
      "Tag every outbound link, store the first source at signup, and send the founder a plain weekly note on what brought sign-ups, with the next action.",
      "모든 외부 링크에 태그를 달고 가입 시 첫 유입 경로를 저장한 뒤, 가입을 데려온 것과 다음 행동을 매주 창업자에게 담백하게 보고합니다."
    ],
    "measurement": [
      "Signups by source each week and accuracy of source coverage.",
      "주별 유입 경로별 가입 수와 유입 경로 기록률."
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "attribution",
  "baseline-metrics": "attribution",
  "listing-audit": "listings",
  "attribution-setup": "attribution",
  "answer-map": "answers",
  "weekly-source-report": "attribution",
  "rival-profiles": "listings",
  "directory-profiles": "listings",
  "community-answers": "answers",
  "study-pitch": "studies",
  "study-clips": "studies",
  "affiliate-program": "affiliate",
  "signup-ab-test": "attribution",
  "pricing-proof": "attribution",
  "affiliate-onboarding": "affiliate",
  "review-requests": "listings",
  "next-quarter-tests": "attribution",
  "channel-review": "attribution"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
