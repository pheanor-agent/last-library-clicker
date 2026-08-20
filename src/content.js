export const MANIFEST = [
  { id: 'ruins.01', stage: 'ruins', title: '첫 소실 기록', author: '이안', type: '기록', body: '첫 장은 온전했지만, 마지막 문장만 종이의 결을 거슬러 사라져 있었다.', requirement: { kind: 'first-record' } },
  { id: 'ruins.02', stage: 'ruins', title: '불을 지키는 필경사', author: '마라', type: '인물 기록', body: '마라는 불빛이 닿지 않는 책상에서 같은 문장을 세 번 베껴 쓰고 있었다.', requirement: { kind: 'upgrade-level', upgrade: 'scribe', level: 1, predecessor: 'ruins.01' } },
  { id: 'ruins.03', stage: 'ruins', title: '첫 번호와 날짜의 이상', author: '이안', type: '목록', body: '목록은 03번 다음에 05번을 가리켰다. 보관 목록에는 04번 문서가 없다.', requirement: { kind: 'document', predecessor: 'ruins.02' } },
  { id: 'survivors.01', stage: 'survivors', title: '관리국 공문', author: '관리국 기록관', type: '공문', body: '백지화에 관한 공식 기록은 그것이 존재하지 않았다고 단정한다.', requirement: { kind: 'milestone', totalKnowledge: 300, predecessor: null } },
  { id: 'survivors.02', stage: 'survivors', title: '복사할 수 없는 문장', author: '마라', type: '증언', body: '그 문장을 옮겨 적는 순간, 원본의 문장 하나가 먼저 사라졌다.', requirement: { kind: 'document', predecessor: 'survivors.01' } },
  { id: 'survivors.03', stage: 'survivors', title: '상충하는 증언', author: '생존자 미상', type: '증언', body: '한 증언은 도서관이 불탔다고 말하고, 다른 증언은 불이 도서관에서 시작됐다고 말한다.', requirement: { kind: 'document', predecessor: 'survivors.02' } },
  { id: 'chronicle.01', stage: 'chronicle', title: '최초 명령', author: '최초 사서', type: '연대기', body: '기록하라. 단, 누가 무엇을 지웠는지는 기록하지 말 것.', requirement: { kind: 'milestone', totalKnowledge: 8200, predecessor: 'survivors.03' } },
  { id: 'chronicle.02', stage: 'chronicle', title: '7번 서가의 고백', author: '이안', type: '고백', body: '7번 서가는 책을 보관하는 곳이 아니라, 책이 기억하는 사람을 보관하는 곳이었다.', requirement: { kind: 'document', predecessor: 'chronicle.01' } },
  { id: 'chronicle.03', stage: 'chronicle', title: '미완성 색인', author: '마라', type: '색인', body: '마지막 항목은 비어 있다. 그러나 빈칸 아래에 다음 문장을 쓸 자리는 남아 있다.', requirement: { kind: 'document', predecessor: 'chronicle.02' } }
];
export const MANIFEST_BY_ID = new Map(MANIFEST.map((item) => [item.id, item]));

export const CHAPTERS = [
  { id: 'ruins', label: '폐허의 시대', threshold: 0, goal: '첫 기록을 남기세요.' },
  { id: 'survivors', label: '생존자의 시대', threshold: 850, goal: '생존자의 흔적을 모으세요.' },
  { id: 'whispers', label: '속삭임의 시대', threshold: 2_200, goal: '지워진 목소리의 출처를 추적하세요.' },
  { id: 'resistance', label: '저항의 시대', threshold: 4_050, goal: '기록을 지우는 손에 맞서세요.' },
  { id: 'archive', label: '심층 보관소의 시대', threshold: 6_400, goal: '도서관 아래의 원본을 깨우세요.' },
  { id: 'echoes', label: '메아리의 시대', threshold: 9_250, goal: '서로 다른 시간의 메아리를 맞춰 보세요.' },
  { id: 'mirror', label: '거울 기록의 시대', threshold: 12_600, goal: '기록하는 자와 기록되는 자를 구분하세요.' },
  { id: 'threshold', label: '경계의 시대', threshold: 16_450, goal: '도서관과 바깥의 경계를 확인하세요.' },
  { id: 'dawn', label: '새벽의 시대', threshold: 20_800, goal: '아직 쓰이지 않은 첫 문장을 지키세요.' },
  { id: 'chronicle', label: '연대의 시대', threshold: 25_650, goal: '최초 명령의 진짜 의미를 기록하세요.' }
];

const CHAPTER_TEXT = {
  ruins: [
    ['꺼진 서가 사이로, 아직 마르지 않은 잉크가 남아 있었다.', '먼지가 쌓였는데도 한 칸의 손잡이만 매일 닦여 있었다.', '창문 너머의 재는 바깥이 아니라 안쪽으로 날아들고 있었다.', '무너진 천장 아래에서 누군가의 발자국만 선명하게 이어졌다.', '서가의 그림자가 불빛보다 먼저 움직였다.'],
    ['필경사의 의자는 비어 있었지만, 잉크병은 방금 사용한 듯 따뜻했다.', '잉크병 바닥에는 글자가 아니라 작은 숫자들이 가라앉아 있었다.', '의자를 뒤집어 둔 사람은 책상 아래를 보라는 듯 다리를 문 쪽으로 향겼다.', '목록의 빈칸은 실수처럼 보였지만 누군가는 그 자리를 일부러 비워 두었다.', '마라는 자신의 필체로 쓴 경고를 읽고도 그것을 쓴 기억이 없었다.'],
    ['기록을 시작하자 닫혀 있던 서랍 하나가 아주 조금 열렸다.', '서가의 그을음은 위에서 아래가 아니라 안쪽에서 바깥쪽으로 번졌다.', '첫 장의 점 세 개는 문장보다 오래된 약속의 표시처럼 보였다.', '마지막 재 속에서 다음 시대의 관리국 도장이 반쯤 드러났다.', '서랍 안쪽에서 아직 도착하지 않은 열쇠의 소리가 났다.']
  ],
  survivors: [
    ['생존자들은 도서관이 불탔다고 기록했지만 불이 시작된 곳은 적지 않았다.', '관리국 공문은 사라진 문서가 처음부터 존재하지 않았다고 단정한다.', '밤이 되면 보관실 안쪽에서 한 장씩 넘겨지는 소리가 났다.', '불탄 서가에서 건진 종이는 젖은 적이 없는데도 가장자리가 물결쳤다.', '살아남은 사람들의 명단에는 죽은 사람의 서명이 붙어 있었다.'],
    ['같은 문장을 베껴 쓸 때마다 원본에서 다른 단어 하나가 먼저 지워졌다.', '공문 하단의 도장은 세 번 찍혔지만 세 날짜는 서로 달랐다.', '마라는 자신이 본 것을 증언하지 않고 누가 보지 못했는지를 적었다.', '상충하는 증언 사이에는 모두가 피한 단어 하나가 있었다.', '불을 본 사람들은 모두 불빛이 아니라 검은 물을 먼저 기억했다.'],
    ['생존자들의 지도에는 도서관보다 먼저 사라진 길 하나가 표시되어 있었다.', '누군가는 기록을 보존했고 누군가는 보존된 기록을 다시 지우고 있었다.', '도서관 바깥의 감시탑에서 매일 같은 시간에 불빛이 한 번 깜박였다.', '불이 도서관에서 시작된 것이 아니라 기록에서 시작됐다는 말이 나왔다.', '지도 뒷면에는 도서관이 사람을 기다린다는 문장이 거꾸로 적혀 있었다.']
  ],
  whispers: [
    ['서가 깊은 곳에서 읽히지 않은 이름들이 낮은 목소리로 서로를 불렀다.', '빈 책의 페이지를 넘기면 아직 오지 않은 날의 날짜가 나타났다.', '속삭임은 벽 안쪽에서 들렸지만 벽에는 방 하나가 들어갈 틈이 없었다.', '누군가의 목소리가 아니라 여러 사람이 숨을 참는 소리였다.', '책장을 닫아도 마지막 단어만 방 안에 남았다.'],
    ['마라는 속삭임이 사라진 문장이 아니라 남겨진 문장이라고 주장했다.', '기록할수록 목소리는 가까워졌고, 가까워질수록 말의 주어가 사라졌다.', '같은 단서를 서로 다른 사람이 먼저 발견했다고 증언했다.', '관리국의 금지 목록에는 존재하지 않는 책의 제목들이 적혀 있었다.', '속삭임은 문을 여는 방법 대신 문이 이미 열려 있었다고 말했다.'],
    ['속삭임은 다음에 기록할 단어를 미리 알고 있었다.', '벽 너머에서 들린 문장은 이 도서관이 하나가 아니라고 말했다.', '사라진 사람들의 이름이 아니라 아직 살아 있는 사람들의 이름이 불려졌다.', '마지막 속삭임은 지하로 내려가는 계단의 수를 정확히 세어 주었다.', '계단 아래에서 올라온 목소리는 위층의 당신을 과거형으로 불렀다.']
  ],
  resistance: [
    ['누군가는 밤마다 금지된 기록을 다시 서가에 꽂고 있었다.', '찢긴 공문 뒤에는 관리국의 명령이 아니라 반대 서명이 남아 있었다.', '기록을 지우는 도구와 기록을 되살리는 도구가 같은 칼날을 공유했다.', '도서관의 종이 울릴 때마다 바깥의 감시탑 하나가 어두워졌다.', '누군가 지운 문장마다 다른 책의 여백이 검게 물들었다.'],
    ['마라는 필경사들이 서로에게 암호가 된 문장을 건넨 사실을 밝혀냈다.', '저항자들은 불을 끄는 대신 불이 닿지 않는 순서로 책을 옮겼다.', '누군가 기록을 훔쳐 가는 것이 아니라 기록이 스스로 자리를 바꾸고 있었다.', '공식 역사와 살아남은 기억이 처음으로 같은 사건을 가리켰다.', '저항의 암호는 문장이 아니라 문장 사이의 침묵이었다.'],
    ['저항의 신호가 도서관 전체에 켜졌지만 신호를 보낸 사람은 아무도 없었다.', '관리국의 마지막 명령에는 서가가 아니라 독자를 봉인하라는 문장이 있었다.', '지하로 내려가는 열쇠는 가장 많이 지워진 문장의 여백에 숨겨져 있었다.', '문을 열기 전, 누군가는 안쪽에서 먼저 문을 두드렸다.', '두드림은 세 번이었고, 기록에는 네 번으로 남았다.']
  ],
  archive: [
    ['심층 보관소의 공기는 오래된 종이보다 금속 냄새에 가까웠다.', '아래로 내려갈수록 책등의 제목이 사람 이름으로 바뀌었다.', '보관소의 시계는 모두 다른 시간을 가리켰지만 초침은 같은 박자로 움직였다.', '가장 오래된 서가에는 먼지가 아니라 얇은 소금이 쌓여 있었다.', '금속 서랍을 열 때마다 위층에서 한 권의 책이 닫혔다.'],
    ['원본들은 복사본보다 늦게 쓰인 것처럼 보였다.', '누군가의 생애가 한 권의 색인으로 묶여 있었고 마지막 장만 뜯겨 있었다.', '보관소는 기록을 숨기는 장소가 아니라 기록이 선택되는 장소였다.', '마라는 자신의 필체가 적힌 책을 발견했지만 쓴 기억은 없었다.', '원본의 여백에는 읽는 사람의 그림자가 다음 문장을 적고 있었다.'],
    ['원본의 첫 문장은 지금까지의 모든 챕터를 다른 순서로 배열했다.', '지하의 서가는 도서관이 불타기 전부터 이미 폐허를 기록하고 있었다.', '책을 펼칠 때마다 현재의 기록 한 줄이 과거의 기록으로 바뀌었다.', '심층 보관소의 문지기는 사람이 아니라 아직 기록되지 않은 사건이었다.', '문지기는 당신이 들어온 것이 아니라 기억되었다고 말했다.']
  ],
  echoes: [
    ['서로 다른 시대의 발자국이 같은 먼지 위에 포개져 있었다.', '한 문장의 끝에서 다른 시대의 시작 소리가 들렸다.', '메아리는 벽이 아니라 기록 사이의 빈 곳에서 돌아왔다.', '읽지 않은 페이지들이 먼저 당신의 발음을 따라 했다.', '어제의 종소리가 아직 울리지 않은 방에서 들렸다.'],
    ['이안의 이름 뒤에 마라의 날짜가 붙고, 마라의 이름 뒤에 당신의 시간이 붙었다.', '같은 사건이 세 번 일어났지만 매번 목격자는 한 명씩 줄었다.', '메아리는 질문에 대답하지 않고 질문이 생긴 순간을 되돌려 주었다.', '서로 모순되는 기록들이 한 문장을 만들 때만 잠잠해졌다.', '도서관은 과거를 반복하는 것이 아니라 반복될 과거를 고르고 있었다.'],
    ['마지막 메아리는 아직 일어나지 않은 화재의 냄새를 품고 있었다.', '모든 소리가 한 점으로 모인 곳에 아무것도 쓰이지 않은 책이 놓였다.', '당신이 읽은 문장이 아니라 읽지 않은 문장이 문을 열었다.', '메아리의 주인은 도서관이 아니라 도서관 밖의 독자였다.', '다음 챕터의 문장은 이미 지금의 침묵 속에서 시작됐다.']
  ],
  mirror: [
    ['거울처럼 닦인 책장에는 책 대신 읽는 사람의 얼굴이 비쳤다.', '기록하는 손과 기록되는 손의 그림자가 서로 다른 방향으로 움직였다.', '거울 속 서가에는 현실보다 한 칸 많은 책이 있었다.', '비친 글자는 원문보다 한 박자 늦게 나타났다.', '누군가 당신의 뒷모습에 아직 오지 않은 이름을 붙였다.'],
    ['마라는 거울 속에서만 보이는 필경사를 따라갔다.', '거울의 기록은 사실을 반사하지 않고 숨긴 의도를 확대했다.', '당신이 터치한 조각들은 서로 다른 손에서 쓰였지만 같은 잉크를 기억했다.', '문서의 주어가 사라질 때마다 거울 속 인물이 한 명 늘었다.', '기록자는 독자를 바라보며 자신이 먼저 읽혔다고 말했다.'],
    ['거울을 깨도 조각마다 하나의 도서관이 계속 비쳤다.', '원본과 복사본을 가르는 것은 글자가 아니라 망설임이었다.', '당신의 기록은 오래된 기록을 비추는 거울이 아니라 새 거울의 첫 흠집이었다.', '거울 속 마지막 서가는 현실의 입구를 가리키고 있었다.', '반사된 문장은 당신이 누구인지보다 무엇을 남길지 물었다.']
  ],
  threshold: [
    ['경계에는 문이 없고, 문을 기억하는 벽만 남아 있었다.', '바깥의 바람은 안쪽의 종이 냄새를 알고 있었다.', '한 발은 도서관에, 다른 발은 아직 기록되지 않은 장소에 닿았다.', '경계선 위의 잉크는 어느 쪽으로도 번지지 않았다.', '도서관의 그림자가 바깥보다 먼저 새벽을 맞았다.'],
    ['경계를 넘은 기록은 문장이 아니라 선택의 흔적이었다.', '관리국의 지도는 도서관을 표시하지 않고 도서관이 보지 못하는 곳을 표시했다.', '누군가는 바깥에서 도서관을 기록했고, 누군가는 안에서 바깥을 지웠다.', '경계에 선 사람의 이름은 양쪽 목록에서 동시에 사라졌다.', '당신이 보관한 조각 중 하나는 도서관 밖에서 쓰였다.'],
    ['경계 너머에는 폐허가 아니라 아직 결정되지 않은 도서관이 있었다.', '문을 열면 밖으로 나가는 것이 아니라 다른 독자의 시작점으로 돌아간다.', '도서관은 세계의 끝이 아니라 세계가 기록되는 방식의 경계였다.', '경계의 문지기는 당신에게 돌아갈 곳이 아니라 남길 곳을 물었다.', '다음 페이지는 안쪽과 바깥쪽 어느 쪽에도 속하지 않았다.']
  ],
  dawn: [
    ['새벽빛이 닿기 전, 책장 사이에서 첫 문장의 윤곽이 떠올랐다.', '어둠이 물러난 자리에 누군가 아직 쓰지 않은 날짜가 놓였다.', '모든 시계가 처음으로 같은 시간을 가리켰다.', '새벽은 불을 밝히지 않고 지워진 것들의 모양을 드러냈다.', '마라는 마지막 밤을 기록하지 말라는 경고를 발견했다.'],
    ['첫 문장을 쓰면 어떤 문장이 사라질지 아무도 말하지 않았다.', '오래된 이름들은 새벽빛 아래서 서로의 증언이 되었다.', '당신이 모은 조각들은 하나의 결말이 아니라 여러 시작을 가리켰다.', '도서관의 침묵은 끝난 것이 아니라 독자를 기다리는 방식이었다.', '최초 사서의 기록에는 지우개 자국보다 망설임이 깊었다.'],
    ['새벽의 첫 문장은 기록하라가 아니라 함께 읽으라고 시작했다.', '도서관은 보존된 지식이 아니라 보존하기로 한 선택으로 되살아났다.', '마지막 어둠 속에서 누군가 당신이 남긴 조각들을 순서대로 불렀다.', '새벽은 모든 비밀을 밝히지 않고 다음 질문이 자랄 만큼만 밝혔다.', '아직 쓰이지 않은 한 줄이 도서관의 심장처럼 천천히 뛰었다.']
  ],
  chronicle: [
    ['최초 명령은 기록하라가 아니라 누가 읽을지를 먼저 정하라고 적혀 있었다.', '연대기의 빈 날짜들은 미래가 아니라 다시 쓰인 과거를 가리켰다.', '최초 사서의 필체는 마지막 장으로 갈수록 다른 사람의 손처럼 변했다.', '7번 서가의 이름표 뒤에는 책이 아니라 사람의 생년월일이 적혀 있었다.', '마지막 장의 모서리에는 처음부터 있던 접힌 자국이 남았다.'],
    ['명령문은 보존을 말했지만 그 아래에는 지워야 할 목록이 붙어 있었다.', '마라는 마지막 빈칸을 채우지 않았다. 빈칸이 누구를 기다리는지 알고 있었기 때문이다.', '책장이 모두 차도 도서관에는 한 사람 몫의 어둠이 남았다.', '기록의 주인은 문장을 쓴 사람이 아니라 문장을 끝까지 남긴 사람으로 바뀌었다.', '최초 사서는 독자가 자신을 수정할 수 있도록 일부러 거짓말을 남겼다.'],
    ['최초 명령의 진짜 목적은 과거를 보존하는 것이 아니라 미래의 독자를 증언자로 만드는 일이었다.', '지워진 이름들이 하나의 이름을 가리키고 있었고 그 이름은 아직 살아 있었다.', '마지막 장에는 플레이어가 지금까지 터치한 조각의 순서가 새겨졌다.', '도서관은 끝난 이야기를 보관하지 않는다. 아직 읽히지 않은 이야기를 계속 만든다.', '책을 덮은 뒤에도 이야기는 독자가 남긴 조합 속에서 계속 읽혔다.']
  ]
};

function makeFragments(chapter, phases) {
  return phases.flatMap((texts, phaseIndex) => texts.map((text, textIndex) => ({ id: `${chapter}.fragment.${phaseIndex * 5 + textIndex + 1}`, chapter, phase: phaseIndex + 1, text, weight: 1 })));
}

const foreshadows = [
  { id: 'survivors.foreshadow.01', chapter: 'survivors', phase: 3, text: '문을 닫은 뒤에도 도서관 안쪽에서 종이를 넘기는 소리가 들렸다는 증언이 있다.', weight: 0.12, foreshadow: true },
  { id: 'whispers.foreshadow.01', chapter: 'whispers', phase: 3, text: '다음 시대의 목소리는 이미 폐허의 첫 장에서 당신을 불렀다.', weight: 0.12, foreshadow: true },
  { id: 'resistance.foreshadow.01', chapter: 'resistance', phase: 3, text: '금지된 기록의 첫 반역자는 관리국 사람이 아니라 도서관 자체였다고 한다.', weight: 0.12, foreshadow: true },
  { id: 'archive.foreshadow.01', chapter: 'archive', phase: 3, text: '심층 보관소에는 아직 한 번도 쓰이지 않은 원본이 당신의 이름을 기다린다.', weight: 0.12, foreshadow: true },
  { id: 'echoes.foreshadow.01', chapter: 'echoes', phase: 3, text: '다음 메아리는 당신이 아직 하지 않은 선택을 기억하고 있다.', weight: 0.12, foreshadow: true },
  { id: 'mirror.foreshadow.01', chapter: 'mirror', phase: 3, text: '거울 속 독자는 당신보다 먼저 다음 조각을 터치했다.', weight: 0.12, foreshadow: true },
  { id: 'threshold.foreshadow.01', chapter: 'threshold', phase: 3, text: '경계 너머의 도서관은 이쪽 도서관을 오래전부터 읽고 있었다.', weight: 0.12, foreshadow: true },
  { id: 'dawn.foreshadow.01', chapter: 'dawn', phase: 3, text: '새벽이 오면 첫 문장이 아니라 마지막 독자가 먼저 나타난다.', weight: 0.12, foreshadow: true },
  { id: 'chronicle.foreshadow.01', chapter: 'chronicle', phase: 3, text: '최초의 사서는 마지막 독자가 누구인지 알고 있었지만 이름을 남기지 않았다.', weight: 0.12, foreshadow: true }
];

export const STORY_FRAGMENTS = [...Object.entries(CHAPTER_TEXT).flatMap(([chapter, phases]) => makeFragments(chapter, phases)), ...foreshadows];
export const STORY_FRAGMENTS_BY_ID = new Map(STORY_FRAGMENTS.map((item) => [item.id, item]));

export const STORY_COMBINATIONS = [
  { id: 'combination.01', requiredFragmentIds: ['ruins.fragment.1', 'survivors.fragment.6', 'whispers.fragment.11'], minimumFragments: 2, title: '불이 시작된 곳', text: '재는 도서관에서 시작된 것이 아니었다. 첫 기록의 빈칸, 생존자의 상충하는 증언, 그리고 속삭임이 가리킨 곳은 모두 같은 방향이었다. 불은 종이를 태운 것이 아니라 사람들이 믿던 시작점을 태웠다.' },
  { id: 'combination.02', requiredFragmentIds: ['ruins.fragment.7', 'survivors.fragment.10', 'resistance.fragment.12'], minimumFragments: 2, title: '세 번의 문', text: '서랍, 지도, 그리고 지하의 문은 서로 다른 장소가 아니었다. 세 문은 기록이 지워질 때마다 다른 시대에 나타났고, 누군가는 안쪽에서 늘 먼저 두드렸다.' },
  { id: 'combination.03', requiredFragmentIds: ['survivors.fragment.5', 'whispers.fragment.6', 'mirror.fragment.10'], minimumFragments: 2, title: '주어가 사라진 증언', text: '주어가 사라진 문장들은 거짓말이 아니었다. 기록하는 사람과 기록되는 사람이 바뀌는 순간마다 문장은 자신을 보호하기 위해 누가 말했는지를 감췄다.' },
  { id: 'combination.04', requiredFragmentIds: ['whispers.fragment.12', 'resistance.fragment.9', 'archive.fragment.15'], minimumFragments: 2, title: '계단 아래의 독자', text: '계단은 아래로 내려가는 통로가 아니라 읽는 사람을 바꾸는 장치였다. 내려갈수록 도서관은 책을 보여 주는 대신 독자가 무엇을 숨겼는지 보여 주었다.' },
  { id: 'combination.05', requiredFragmentIds: ['resistance.fragment.8', 'archive.fragment.6', 'threshold.fragment.11'], minimumFragments: 2, title: '경계의 칼날', text: '기록을 지우는 칼날과 되살리는 칼날이 같았던 이유는 간단했다. 경계는 보존과 삭제를 나누지 않고, 누가 선택했는지만 남겼다.' },
  { id: 'combination.06', requiredFragmentIds: ['archive.fragment.9', 'echoes.fragment.2', 'dawn.fragment.13'], minimumFragments: 2, title: '서로 다른 시간의 같은 방', text: '원본은 복사본보다 늦게 쓰였고 메아리는 아직 오지 않은 날을 알고 있었다. 시간은 방을 만든 것이 아니라, 같은 방을 여러 번 읽은 흔적이었다.' },
  { id: 'combination.07', requiredFragmentIds: ['echoes.fragment.7', 'mirror.fragment.6', 'chronicle.fragment.10'], minimumFragments: 2, title: '누가 먼저 읽혔는가', text: '메아리는 질문을 되돌리고 거울은 의도를 비췄다. 최초 사서가 남긴 거짓말은 독자가 자신을 수정할 수 있게 하려는 초대장이었다.' },
  { id: 'combination.08', requiredFragmentIds: ['mirror.fragment.4', 'threshold.fragment.8', 'chronicle.fragment.14'], minimumFragments: 2, title: '밖에서 온 기록', text: '도서관 밖에서 쓰인 조각은 안쪽에서 지워진 조각과 같은 잉크를 기억했다. 경계는 장소가 아니라 한 이야기를 두 사람이 다르게 살아낸 틈이었다.' },
  { id: 'combination.09', requiredFragmentIds: ['threshold.fragment.13', 'dawn.fragment.6', 'chronicle.fragment.12'], minimumFragments: 2, title: '아직 결정되지 않은 도서관', text: '경계 너머에는 완성된 세계가 없었다. 보존된 조각들은 결말을 고정하지 않고, 다음 독자가 선택할 수 있는 새벽의 여백을 만들었다.' },
  { id: 'combination.10', requiredFragmentIds: ['dawn.fragment.15', 'chronicle.fragment.11', 'ruins.fragment.15'], minimumFragments: 2, title: '마지막 도서관의 첫 문장', text: '처음의 재와 마지막의 새벽은 서로 반대가 아니었다. 도서관은 끝난 이야기를 저장하는 장소가 아니라, 독자가 남긴 조합 속에서 계속 시작되는 기록이었다.' }
];
export const STORY_COMBINATIONS_BY_ID = new Map(STORY_COMBINATIONS.map((item) => [item.id, item]));
