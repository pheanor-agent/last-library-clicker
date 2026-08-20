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

export const CHAPTERS = [
  { id: 'ruins', label: '폐허의 시대', threshold: 0, goal: '첫 기록을 남기세요.' },
  { id: 'survivors', label: '생존자의 시대', threshold: 100, goal: '생존자의 흔적을 모으세요.' },
  { id: 'whispers', label: '속삭임의 시대', threshold: 500, goal: '지워진 목소리의 출처를 추적하세요.' },
  { id: 'resistance', label: '저항의 시대', threshold: 1_500, goal: '기록을 지우는 손에 맞서세요.' },
  { id: 'archive', label: '심층 보관소의 시대', threshold: 4_000, goal: '도서관 아래의 원본을 깨우세요.' },
  { id: 'chronicle', label: '연대의 시대', threshold: 10_000, goal: '최초 명령의 진짜 의미를 기록하세요.' }
];

const CHAPTER_TEXT = {
  ruins: [
    ['꺼진 서가 사이로, 아직 마르지 않은 잉크가 남아 있었다.', '먼지가 쌓였는데도 한 칸의 손잡이만 매일 닦여 있었다.', '창문 너머의 재는 바깥이 아니라 안쪽으로 날아들고 있었다.', '무너진 천장 아래에서 누군가의 발자국만 선명하게 이어졌다.'],
    ['필경사의 의자는 비어 있었지만, 잉크병은 방금 사용한 듯 따뜻했다.', '잉크병 바닥에는 글자가 아니라 작은 숫자들이 가라앉아 있었다.', '의자를 뒤집어 둔 사람은 책상 아래를 보라는 듯 다리를 문 쪽으로 향겼다.', '목록의 빈칸은 실수처럼 보였지만 누군가는 그 자리를 일부러 비워 두었다.'],
    ['기록을 시작하자 닫혀 있던 서랍 하나가 아주 조금 열렸다.', '서가의 그을음은 위에서 아래가 아니라 안쪽에서 바깥쪽으로 번졌다.', '첫 장의 점 세 개는 문장보다 오래된 약속의 표시처럼 보였다.', '마지막 재 속에서 다음 시대의 관리국 도장이 반쯤 드러났다.']
  ],
  survivors: [
    ['생존자들은 도서관이 불탔다고 기록했지만 불이 시작된 곳은 적지 않았다.', '관리국 공문은 사라진 문서가 처음부터 존재하지 않았다고 단정한다.', '밤이 되면 보관실 안쪽에서 한 장씩 넘겨지는 소리가 났다.', '불탄 서가에서 건진 종이는 젖은 적이 없는데도 가장자리가 물결쳤다.'],
    ['같은 문장을 베껴 쓸 때마다 원본에서 다른 단어 하나가 먼저 지워졌다.', '공문 하단의 도장은 세 번 찍혔지만 세 날짜는 서로 달랐다.', '마라는 자신이 본 것을 증언하지 않고 누가 보지 못했는지를 적었다.', '상충하는 증언 사이에는 모두가 피한 단어 하나가 있었다.'],
    ['생존자들의 지도에는 도서관보다 먼저 사라진 길 하나가 표시되어 있었다.', '누군가는 기록을 보존했고 누군가는 보존된 기록을 다시 지우고 있었다.', '도서관 바깥의 감시탑에서 매일 같은 시간에 불빛이 한 번 깜박였다.', '불이 도서관에서 시작된 것이 아니라 기록에서 시작됐다는 말이 나왔다.']
  ],
  whispers: [
    ['서가 깊은 곳에서 읽히지 않은 이름들이 낮은 목소리로 서로를 불렀다.', '빈 책의 페이지를 넘기면 아직 오지 않은 날의 날짜가 나타났다.', '속삭임은 벽 안쪽에서 들렸지만 벽에는 방 하나가 들어갈 틈이 없었다.', '누군가의 목소리가 아니라 여러 사람이 숨을 참는 소리였다.'],
    ['마라는 속삭임이 사라진 문장이 아니라 남겨진 문장이라고 주장했다.', '기록할수록 목소리는 가까워졌고, 가까워질수록 말의 주어가 사라졌다.', '같은 단서를 서로 다른 사람이 먼저 발견했다고 증언했다.', '관리국의 금지 목록에는 존재하지 않는 책의 제목들이 적혀 있었다.'],
    ['속삭임은 다음에 기록할 단어를 미리 알고 있었다.', '벽 너머에서 들린 문장은 이 도서관이 하나가 아니라고 말했다.', '사라진 사람들의 이름이 아니라 아직 살아 있는 사람들의 이름이 불려졌다.', '마지막 속삭임은 지하로 내려가는 계단의 수를 정확히 세어 주었다.']
  ],
  resistance: [
    ['누군가는 밤마다 금지된 기록을 다시 서가에 꽂고 있었다.', '찢긴 공문 뒤에는 관리국의 명령이 아니라 반대 서명이 남아 있었다.', '기록을 지우는 도구와 기록을 되살리는 도구가 같은 칼날을 공유했다.', '도서관의 종이 울릴 때마다 바깥의 감시탑 하나가 어두워졌다.'],
    ['마라는 필경사들이 서로에게 암호가 된 문장을 건넨 사실을 밝혀냈다.', '저항자들은 불을 끄는 대신 불이 닿지 않는 순서로 책을 옮겼다.', '누군가 기록을 훔쳐 가는 것이 아니라 기록이 스스로 자리를 바꾸고 있었다.', '공식 역사와 살아남은 기억이 처음으로 같은 사건을 가리켰다.'],
    ['저항의 신호가 도서관 전체에 켜졌지만 신호를 보낸 사람은 아무도 없었다.', '관리국의 마지막 명령에는 서가가 아니라 독자를 봉인하라는 문장이 있었다.', '지하로 내려가는 열쇠는 가장 많이 지워진 문장의 여백에 숨겨져 있었다.', '문을 열기 전, 누군가는 안쪽에서 먼저 문을 두드렸다.']
  ],
  archive: [
    ['심층 보관소의 공기는 오래된 종이보다 금속 냄새에 가까웠다.', '아래로 내려갈수록 책등의 제목이 사람 이름으로 바뀌었다.', '보관소의 시계는 모두 다른 시간을 가리켰지만 초침은 같은 박자로 움직였다.', '가장 오래된 서가에는 먼지가 아니라 얇은 소금이 쌓여 있었다.'],
    ['원본들은 복사본보다 늦게 쓰인 것처럼 보였다.', '누군가의 생애가 한 권의 색인으로 묶여 있었고 마지막 장만 뜯겨 있었다.', '보관소는 기록을 숨기는 장소가 아니라 기록이 선택되는 장소였다.', '마라는 자신의 필체가 적힌 책을 발견했지만 쓴 기억은 없었다.'],
    ['원본의 첫 문장은 지금까지의 모든 챕터를 다른 순서로 배열했다.', '지하의 서가는 도서관이 불타기 전부터 이미 폐허를 기록하고 있었다.', '책을 펼칠 때마다 현재의 기록 한 줄이 과거의 기록으로 바뀌었다.', '심층 보관소의 문지기는 사람이 아니라 아직 기록되지 않은 사건이었다.']
  ],
  chronicle: [
    ['최초 명령은 기록하라가 아니라 누가 읽을지를 먼저 정하라고 적혀 있었다.', '연대기의 빈 날짜들은 미래가 아니라 다시 쓰인 과거를 가리켰다.', '최초 사서의 필체는 마지막 장으로 갈수록 다른 사람의 손처럼 변했다.', '7번 서가의 이름표 뒤에는 책이 아니라 사람의 생년월일이 적혀 있었다.'],
    ['명령문은 보존을 말했지만 그 아래에는 지워야 할 목록이 붙어 있었다.', '마라는 마지막 빈칸을 채우지 않았다. 빈칸이 누구를 기다리는지 알고 있었기 때문이다.', '책장이 모두 차도 도서관에는 한 사람 몫의 어둠이 남았다.', '기록의 주인은 문장을 쓴 사람이 아니라 문장을 끝까지 남긴 사람으로 바뀌었다.'],
    ['최초 명령의 진짜 목적은 과거를 보존하는 것이 아니라 미래의 독자를 증언자로 만드는 일이었다.', '지워진 이름들이 하나의 이름을 가리키고 있었고 그 이름은 아직 살아 있었다.', '마지막 장에는 플레이어가 지금까지 터치한 조각의 순서가 새겨졌다.', '도서관은 끝난 이야기를 보관하지 않는다. 아직 읽히지 않은 이야기를 계속 만든다.']
  ]
};

function makeFragments(chapter, phases) {
  return phases.flatMap((texts, phaseIndex) => texts.map((text, textIndex) => ({
    id: `${chapter}.fragment.${phaseIndex * 4 + textIndex + 1}`,
    chapter,
    phase: phaseIndex + 1,
    text,
    weight: 1
  })));
}

const foreshadows = [
  { id: 'survivors.foreshadow.01', chapter: 'survivors', phase: 3, text: '문을 닫은 뒤에도 도서관 안쪽에서 종이를 넘기는 소리가 들렸다는 증언이 있다.', weight: 0.12, foreshadow: true },
  { id: 'whispers.foreshadow.01', chapter: 'whispers', phase: 3, text: '다음 챕터의 목소리는 이미 폐허의 첫 장에서 당신을 불렀다.', weight: 0.12, foreshadow: true },
  { id: 'resistance.foreshadow.01', chapter: 'resistance', phase: 3, text: '금지된 기록의 첫 반역자는 관리국 사람이 아니라 도서관 자체였다고 한다.', weight: 0.12, foreshadow: true },
  { id: 'archive.foreshadow.01', chapter: 'archive', phase: 3, text: '심층 보관소에는 아직 한 번도 쓰이지 않은 원본이 당신의 이름을 기다린다.', weight: 0.12, foreshadow: true },
  { id: 'chronicle.foreshadow.01', chapter: 'chronicle', phase: 3, text: '최초의 사서는 마지막 독자가 누구인지 알고 있었지만 이름을 남기지 않았다.', weight: 0.12, foreshadow: true }
];

export const STORY_FRAGMENTS = [
  ...Object.entries(CHAPTER_TEXT).flatMap(([chapter, phases]) => makeFragments(chapter, phases)),
  ...foreshadows
];

export const STORY_FRAGMENTS_BY_ID = new Map(STORY_FRAGMENTS.map((item) => [item.id, item]));
