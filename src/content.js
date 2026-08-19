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
