export const MANIFEST = [
  {
    id: 'ruins.01', stage: 'ruins', title: '첫 소실 기록', author: '이안', type: '기록',
    body: '첫 장은 온전했지만, 마지막 문장만 종이의 결을 거슬러 사라져 있었다.',
    requirement: { kind: 'first-record' }
  },
  {
    id: 'ruins.02', stage: 'ruins', title: '불을 지키는 필경사', author: '마라', type: '인물 기록',
    body: '마라는 불빛이 닿지 않는 책상에서 같은 문장을 세 번 베껴 쓰고 있었다.',
    requirement: { kind: 'upgrade-level', upgrade: 'scribe', level: 1, predecessor: 'ruins.01' }
  },
  {
    id: 'ruins.03', stage: 'ruins', title: '첫 번호와 날짜의 이상', author: '이안', type: '목록',
    body: '목록은 03번 다음에 05번을 가리켰다. 보관 목록에는 04번 문서가 없다.',
    requirement: { kind: 'document', predecessor: 'ruins.02' }
  },
  {
    id: 'survivors.01', stage: 'survivors', title: '관리국 공문', author: '관리국 기록관', type: '공문',
    body: '백지화에 관한 공식 기록은 그것이 존재하지 않았다고 단정한다.',
    requirement: { kind: 'milestone', totalKnowledge: 100, predecessor: null }
  },
  {
    id: 'survivors.02', stage: 'survivors', title: '복사할 수 없는 문장', author: '마라', type: '증언',
    body: '그 문장을 옮겨 적는 순간, 원본의 문장 하나가 먼저 사라졌다.',
    requirement: { kind: 'document', predecessor: 'survivors.01' }
  },
  {
    id: 'survivors.03', stage: 'survivors', title: '상충하는 증언', author: '생존자 미상', type: '증언',
    body: '한 증언은 도서관이 불탔다고 말하고, 다른 증언은 불이 도서관에서 시작됐다고 말한다.',
    requirement: { kind: 'document', predecessor: 'survivors.02' }
  },
  {
    id: 'chronicle.01', stage: 'chronicle', title: '최초 명령', author: '최초 사서', type: '연대기',
    body: '기록하라. 단, 누가 무엇을 지웠는지는 기록하지 말 것.',
    requirement: { kind: 'milestone', totalKnowledge: 1000, predecessor: 'survivors.03' }
  },
  {
    id: 'chronicle.02', stage: 'chronicle', title: '7번 서가의 고백', author: '이안', type: '고백',
    body: '7번 서가는 책을 보관하는 곳이 아니라, 책이 기억하는 사람을 보관하는 곳이었다.',
    requirement: { kind: 'document', predecessor: 'chronicle.01' }
  },
  {
    id: 'chronicle.03', stage: 'chronicle', title: '미완성 색인', author: '마라', type: '색인',
    body: '마지막 항목은 비어 있다. 그러나 빈칸 아래에 다음 문장을 쓸 자리는 남아 있다.',
    requirement: { kind: 'document', predecessor: 'chronicle.02' }
  }
];

export const MANIFEST_BY_ID = new Map(MANIFEST.map((item) => [item.id, item]));

export const STORY_FRAGMENTS = [
  { id: 'ruins.fragment.01', chapter: 'ruins', text: '꺼진 서가 사이로, 누군가 아직 마르지 않은 잉크를 남겨 두었다.', weight: 1 },
  { id: 'ruins.fragment.02', chapter: 'ruins', text: '불은 책장을 태웠지만, 같은 문장만은 이상하리만큼 오래 버텼다.', weight: 1 },
  { id: 'ruins.fragment.03', chapter: 'ruins', text: '필경사의 자리에는 의자 하나와, 주인이 돌아오지 못한 이유만 남아 있었다.', weight: 1 },
  { id: 'ruins.fragment.04', chapter: 'ruins', text: '목록의 빈칸은 실수처럼 보였지만, 누군가는 그 자리를 일부러 비워 두었다.', weight: 1 },
  { id: 'survivors.foreshadow.01', chapter: 'survivors', text: '문을 닫은 뒤에도 도서관 안쪽에서 종이를 넘기는 소리가 들렸다는 증언이 있다.', weight: 0.12, foreshadow: true },
  { id: 'survivors.fragment.01', chapter: 'survivors', text: '생존자들은 도서관이 불탔다고 기록했지만, 불이 시작된 곳은 적지 않았다.', weight: 1 },
  { id: 'survivors.fragment.02', chapter: 'survivors', text: '관리국 공문은 사라진 문서가 처음부터 존재하지 않았다고 단정한다.', weight: 1 },
  { id: 'survivors.fragment.03', chapter: 'survivors', text: '같은 문장을 베껴 쓸 때마다 원본에서 다른 단어 하나가 먼저 지워졌다.', weight: 1 },
  { id: 'survivors.fragment.04', chapter: 'survivors', text: '누군가는 기록을 보존했고, 누군가는 보존된 기록을 다시 지우고 있었다.', weight: 1 },
  { id: 'chronicle.foreshadow.01', chapter: 'chronicle', text: '최초의 사서는 기록하라는 명령과 함께, 한 가지 이름만은 남기지 말라고 했다.', weight: 0.12, foreshadow: true },
  { id: 'chronicle.fragment.01', chapter: 'chronicle', text: '7번 서가는 책을 보관하는 곳이 아니라, 책이 기억하는 사람을 보관하는 곳이었다.', weight: 1 },
  { id: 'chronicle.fragment.02', chapter: 'chronicle', text: '최초 명령의 마지막 줄은 누가 썼는지보다, 누가 지웠는지가 더 선명했다.', weight: 1 },
  { id: 'chronicle.fragment.03', chapter: 'chronicle', text: '색인의 마지막 항목은 비어 있었지만, 다음 문장을 위한 자리는 남아 있었다.', weight: 1 },
  { id: 'chronicle.fragment.04', chapter: 'chronicle', text: '도서관은 끝난 이야기를 보관하지 않는다. 아직 읽히지 않은 이야기만 남긴다.', weight: 1 }
];

export const STORY_FRAGMENTS_BY_ID = new Map(STORY_FRAGMENTS.map((item) => [item.id, item]));
