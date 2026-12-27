const date = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });
const describe = ({ time, books, slots, heroes }) =>
  date.format(time) + '\n열전 ' + books.size + '편 · 수동 저장 ' + slots + '개 · 내 장수 ' + heroes + '명';

export function backupMenu(vault, show, close, reload, daily) {
  let copy, parent;
  daily.then(value => { copy = value; });
  const back = { label: '뒤로', back: true, run: () => open() };
  const error = '파일이 손상됐거나 이 버전에서 지원하지 않는 기록이에요. 게임을 최신 버전으로 바꾸고 다시 확인해 주세요.';
  function preview(data) {
    const current = vault.snapshot();
    const note = '가져올 기록\n' + describe(vault.inspect(data)) + '\n\n현재 기기\n' + describe(vault.inspect(current))
      + '\n\n이 기기의 모든 열전과 저장 칸을 교체해요. 파일에 없는 기록은 사라져요. 다른 세계사 열전 창을 닫고 진행하세요.';
    show('전체 기록 복원', note, [
      back,
      { label: '전체 기록 교체', context: note, sure: '확인하고 복원하기', run() {
        try {
          vault.restore(data, current);
          reload();
        } catch (e) {
          try { vault.recover(); } catch {
            show('복구 대기 중', '다른 게임 창을 닫고 공간을 확보한 다음 다시 열어 주세요. 사이트 데이터는 지우지 마세요.', [{ label: '다시 열기', run: reload }]);
            return;
          }
          open(e.message === 'changed' ? '진행이 바뀌어 복원을 멈췄어요. 다시 확인해 주세요.'
            : '복원하지 못했어요. 저장 공간과 브라우저 설정을 확인해 주세요.');
        }
      } },
    ]);
  }
  async function download() {
    try {
      const data = vault.snapshot();
      const file = new Blob([await vault.pack(data)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = '세계사열전-' + new Date(data.time).toISOString().replace(/[:.]/g, '-') + '.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      open('다운로드 목록에서 파일을 확인해 주세요.\n' + describe(vault.inspect(data)));
    } catch (e) {
      open(e.message === 'empty' ? '아직 백업할 기록이 없어요.' : '백업 파일을 만들지 못했어요. 저장 기록을 확인해 주세요.');
    }
  }
  function choose() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        if (file.size > 32 * 1024 * 1024) throw Error('size');
        preview(await vault.unpack(await file.text()));
      } catch { open(error); }
    };
    input.click();
  }
  function confirmReset() {
    let expected;
    try { expected = vault.resetState(); }
    catch { open('저장소에 접근할 수 없어 초기화를 시작하지 않았어요.'); return; }
    const warning = [
      '초기화 전에 반드시 백업하세요.',
      '이 브라우저의 모든 열전 진행, 자동·수동 저장, 전투 기록, 도감, 내 장수, 즐겨찾기, 설정, 자동 백업과 복원 직전 기록까지 삭제됩니다.',
      '삭제 후에는 되돌릴 수 없어요. 내려받은 백업 파일은 남지만 즐겨찾기와 설정은 파일에 포함되지 않아요.',
      '다른 세계사 열전 창을 닫고 다운로드한 파일을 확인해 주세요.',
    ].join('\n\n');
    show('게임 데이터 초기화', warning, [
      { label: '백업 파일 받기', primary: true, run: download },
      { label: '취소', back: true, run: back.run },
      { label: '전체 데이터 삭제', danger: true, context: warning, sure: '모두 삭제하고 초기화', async run() {
        show('초기화 중', '저장 기록을 삭제하고 처음 화면으로 돌아갑니다.', []);
        try {
          await daily;
          await vault.reset(expected);
          copy = null;
          reload();
        } catch (e) {
          open(e?.message === 'changed' ? '진행이나 설정이 바뀌어 초기화를 취소했어요. 다시 백업해 주세요.'
            : '초기화를 완료하지 못했어요. 다른 게임 창을 닫고 브라우저 저장소 권한을 확인해 주세요.');
        }
      } },
    ]);
  }
  function open(note = '') {
    let old;
    try { old = vault.previous(); } catch { /* 백업 내보내기는 계속 제공한다. */ }
    const dirty = vault.dirty();
    const changed = vault.conflict();
    show('저장 관리', [
      note || '진행과 수동 저장, 도감, 내 장수를 한 파일에 보관해요. 다른 기기에서도 불러올 수 있어요.',
      changed ? '다른 창에서 기록을 바꿨어요. 이전 진행으로 덮어쓰지 않았어요. 이 창의 진행을 보관하려면 먼저 백업 파일을 받고 게임을 다시 열어 주세요.'
        : dirty ? '기기에 저장하지 못한 진행이 있어요. 창을 닫기 전에 파일로 보관하세요.' : '',
    ].filter(Boolean).join('\n\n'), [
      { label: '백업 파일 받기', primary: true, run: download },
      ...(changed ? [{ label: '다시 열기', sure: '이 창의 미저장 진행을 닫고 다시 열기', run: reload }] : [
        ...(dirty ? [{ label: '기기에 다시 저장', run() { vault.retry(); open(vault.dirty() ? '' : '기기에 저장했어요.'); } }] : []),
        { label: '파일에서 복원', disabled: dirty, run: choose },
        ...(copy ? [{
          label: '자동 백업 불러오기', detail: date.format(copy.time), disabled: dirty,
          run() { try { preview(copy); } catch { open(error); } },
        }] : []),
        ...(old && Object.keys(old.entries).length ? [{
          label: '복원 직전으로 되돌리기', detail: date.format(old.time), disabled: dirty,
          run() { try { preview(old); } catch { open(error); } },
        }] : []),
        { label: '게임 데이터 초기화', detail: '초기화 전에 반드시 백업하세요.', danger: true, run: confirmReset },
      ]),
      parent ? { label: '뒤로', back: true, run: parent } : { label: '닫기', run: close },
    ]);
  }
  return (backTo) => {
    parent = typeof backTo === 'function' ? backTo : null;
    open();
  };
}
