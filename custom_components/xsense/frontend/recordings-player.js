/* Presentation adapted from Tuya Recordings. Transport remains owned by X-Sense. */
(() => {
  const asset = "/xsense_recordings_static/vendor/videojs/";
  const keys = ["timeline", "recorded", "gap", "zoomIn", "zoomOut", "reset", "waiting", "tap"];
  const translations = {
    en: ["Recording timeline", "Recorded video", "No recording at this time", "Zoom in", "Zoom out", "Reset zoom", "Waiting for video", "Tap play to start"],
    as: ["ৰেকৰ্ডিঙৰ সময়ৰেখা", "ৰেকৰ্ড কৰা ভিডিঅ'", "এই সময়ত ৰেকৰ্ডিং নাই", "ডাঙৰ কৰক", "সৰু কৰক", "জুম ৰিছেট কৰক", "ভিডিঅ'ৰ বাবে অপেক্ষা", "আৰম্ভ কৰিবলৈ প্লে টিপক"],
    ar: ["المخطط الزمني للتسجيل", "فيديو مسجل", "لا يوجد تسجيل في هذا الوقت", "تكبير", "تصغير", "إعادة ضبط التكبير", "بانتظار الفيديو", "اضغط تشغيل للبدء"],
    cs: ["Časová osa záznamů", "Nahrané video", "V tomto čase není záznam", "Přiblížit", "Oddálit", "Obnovit přiblížení", "Čekání na video", "Spusťte přehrávání"],
    da: ["Optagelsestidslinje", "Optaget video", "Ingen optagelse på dette tidspunkt", "Zoom ind", "Zoom ud", "Nulstil zoom", "Venter på video", "Tryk på afspil for at starte"],
    de: ["Aufnahme-Zeitleiste", "Aufgezeichnetes Video", "Keine Aufnahme zu diesem Zeitpunkt", "Vergrößern", "Verkleinern", "Zoom zurücksetzen", "Warten auf Video", "Zum Starten Wiedergabe drücken"],
    el: ["Χρονογραμμή εγγραφών", "Εγγεγραμμένο βίντεο", "Δεν υπάρχει εγγραφή αυτή την ώρα", "Μεγέθυνση", "Σμίκρυνση", "Επαναφορά ζουμ", "Αναμονή για βίντεο", "Πατήστε αναπαραγωγή"],
    es: ["Línea de tiempo de grabaciones", "Vídeo grabado", "No hay grabación a esta hora", "Acercar", "Alejar", "Restablecer zoom", "Esperando vídeo", "Pulse reproducir para comenzar"],
    et: ["Salvestiste ajajoon", "Salvestatud video", "Sellel ajal pole salvestist", "Suurenda", "Vähenda", "Lähtesta suum", "Video ootamine", "Alustamiseks vajutage esitusnuppu"],
    fa: ["خط زمانی ضبط", "ویدیوی ضبط‌شده", "در این زمان ضبطی وجود ندارد", "بزرگ‌نمایی", "کوچک‌نمایی", "بازنشانی بزرگ‌نمایی", "در انتظار ویدیو", "برای شروع پخش را بزنید"],
    fi: ["Tallenteiden aikajana", "Tallennettu video", "Tältä ajalta ei ole tallennetta", "Lähennä", "Loitonna", "Palauta zoomaus", "Odotetaan videota", "Aloita painamalla toista"],
    fr: ["Chronologie des enregistrements", "Vidéo enregistrée", "Aucun enregistrement à cette heure", "Zoom avant", "Zoom arrière", "Réinitialiser le zoom", "En attente de la vidéo", "Appuyez sur lecture pour démarrer"],
    he: ["ציר זמן של הקלטות", "וידאו מוקלט", "אין הקלטה בשעה זו", "הגדלה", "הקטנה", "איפוס תצוגה", "ממתין לווידאו", "לחצו על ניגון כדי להתחיל"],
    hi: ["रिकॉर्डिंग समयरेखा", "रिकॉर्ड किया गया वीडियो", "इस समय कोई रिकॉर्डिंग नहीं है", "ज़ूम इन", "ज़ूम आउट", "ज़ूम रीसेट करें", "वीडियो की प्रतीक्षा है", "शुरू करने के लिए प्ले दबाएँ"],
    hr: ["Vremenska crta snimki", "Snimljeni video", "Nema snimke u ovo vrijeme", "Povećaj", "Smanji", "Vrati zum", "Čekanje videozapisa", "Pritisnite reprodukciju za početak"],
    hu: ["Felvételek idővonala", "Rögzített videó", "Ebben az időpontban nincs felvétel", "Nagyítás", "Kicsinyítés", "Nagyítás visszaállítása", "Várakozás a videóra", "Indítsa el a lejátszást"],
    id: ["Linimasa rekaman", "Video terekam", "Tidak ada rekaman pada waktu ini", "Perbesar", "Perkecil", "Atur ulang zoom", "Menunggu video", "Tekan putar untuk memulai"],
    it: ["Cronologia registrazioni", "Video registrato", "Nessuna registrazione a quest'ora", "Ingrandisci", "Riduci", "Reimposta zoom", "In attesa del video", "Premi riproduci per iniziare"],
    ja: ["録画タイムライン", "録画映像", "この時刻の録画はありません", "拡大", "縮小", "ズームをリセット", "映像を待機中", "再生を押して開始"],
    ko: ["녹화 타임라인", "녹화된 영상", "이 시간에는 녹화가 없습니다", "확대", "축소", "확대 초기화", "영상 대기 중", "재생을 눌러 시작"],
    lt: ["Įrašų laiko juosta", "Įrašytas vaizdas", "Šiuo metu įrašo nėra", "Priartinti", "Atitolinti", "Atkurti mastelį", "Laukiama vaizdo", "Paspauskite leisti"],
    lv: ["Ierakstu laika skala", "Ierakstīts video", "Šajā laikā nav ieraksta", "Tuvināt", "Tālināt", "Atiestatīt tālummaiņu", "Gaida video", "Nospiediet atskaņot"],
    nl: ["Opnametijdlijn", "Opgenomen video", "Geen opname op dit tijdstip", "Inzoomen", "Uitzoomen", "Zoom herstellen", "Wachten op video", "Druk op afspelen om te beginnen"],
    no: ["Opptakstidslinje", "Innspilt video", "Ingen opptak på dette tidspunktet", "Zoom inn", "Zoom ut", "Tilbakestill zoom", "Venter på video", "Trykk på spill av for å starte"],
    pl: ["Oś czasu nagrań", "Nagrane wideo", "Brak nagrania o tej porze", "Powiększ", "Pomniejsz", "Resetuj powiększenie", "Oczekiwanie na wideo", "Naciśnij odtwarzanie, aby rozpocząć"],
    pt: ["Cronologia de gravações", "Vídeo gravado", "Sem gravação nesta hora", "Ampliar", "Reduzir", "Repor zoom", "A aguardar vídeo", "Prima reproduzir para começar"],
    "pt-BR": ["Linha do tempo das gravações", "Vídeo gravado", "Sem gravação neste horário", "Ampliar", "Reduzir", "Redefinir zoom", "Aguardando vídeo", "Toque em reproduzir para começar"],
    ro: ["Cronologia înregistrărilor", "Video înregistrat", "Nu există înregistrare la această oră", "Mărește", "Micșorează", "Resetează zoomul", "Se așteaptă videoclipul", "Apasă redare pentru a începe"],
    ru: ["Шкала записей", "Записанное видео", "В это время записи нет", "Увеличить", "Уменьшить", "Сбросить масштаб", "Ожидание видео", "Нажмите воспроизведение"],
    sk: ["Časová os záznamov", "Nahrané video", "V tomto čase nie je záznam", "Priblížiť", "Oddialiť", "Obnoviť priblíženie", "Čakanie na video", "Spustite prehrávanie"],
    sl: ["Časovnica posnetkov", "Posnet video", "Ob tem času ni posnetka", "Povečaj", "Pomanjšaj", "Ponastavi povečavo", "Čakanje na video", "Za začetek pritisnite predvajaj"],
    sv: ["Inspelningstidslinje", "Inspelad video", "Ingen inspelning vid denna tid", "Zooma in", "Zooma ut", "Återställ zoom", "Väntar på video", "Tryck på spela upp för att börja"],
    th: ["ไทม์ไลน์การบันทึก", "วิดีโอที่บันทึก", "ไม่มีการบันทึกในเวลานี้", "ขยาย", "ย่อ", "รีเซ็ตการซูม", "กำลังรอวิดีโอ", "กดเล่นเพื่อเริ่ม"],
    tr: ["Kayıt zaman çizelgesi", "Kaydedilen video", "Bu saatte kayıt yok", "Yakınlaştır", "Uzaklaştır", "Yakınlaştırmayı sıfırla", "Video bekleniyor", "Başlatmak için oynata basın"],
    uk: ["Шкала записів", "Записане відео", "У цей час запису немає", "Збільшити", "Зменшити", "Скинути масштаб", "Очікування відео", "Натисніть відтворення"],
    vi: ["Dòng thời gian bản ghi", "Video đã ghi", "Không có bản ghi vào lúc này", "Phóng to", "Thu nhỏ", "Đặt lại thu phóng", "Đang chờ video", "Nhấn phát để bắt đầu"],
    "zh-CN": ["录像时间轴", "已录制视频", "此时没有录像", "放大", "缩小", "重置缩放", "正在等待视频", "点击播放以开始"],
    "zh-TW": ["錄影時間軸", "已錄製影片", "此時沒有錄影", "放大", "縮小", "重設縮放", "正在等待影片", "點選播放以開始"],
  };
  const label = (language, key) => (translations[language] || translations.en)[keys.indexOf(key)] || key;
  let library, loadAttempt = 0;
  function loadPlayer() {
    const ready = () => customElements.get("video-player") && customElements.get("video-neutral-skin") && customElements.get("media-i18n");
    if (ready()) return Promise.resolve();
    if (!library) library = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.type = "module";
      script.src = `${asset}videojs.min.js?v=10.9.0&attempt=${loadAttempt++}`;
      script.onload = () => { if (ready()) resolve(); else script.onerror(); };
      script.onerror = () => { script.remove(); library = null; reject(new Error("Player unavailable")); };
      document.head.append(script);
    });
    return library;
  }

  function orderedClips(clips) {
    return clips.filter(clip => Number.isFinite(clip.start) && Number.isFinite(clip.end) && clip.end > clip.start)
      .slice().sort((a, b) => a.start - b.start || a.end - b.end);
  }

  function clipAt(clips, epoch) {
    return orderedClips(clips).find(clip => clip.start <= epoch && epoch < clip.end) || null;
  }

  function nextClip(clips, current) {
    const ordered = orderedClips(clips).filter(clip => clip.playback_url
      && clip.entry_id === current.entry_id && clip.serial === current.serial);
    const index = ordered.findIndex(clip => clip.entry_id === current.entry_id && clip.serial === current.serial
      && clip.start === current.start && clip.end === current.end);
    return index < 0 ? null : ordered.slice(index + 1).find(clip => clip.start !== current.start || clip.end !== current.end) || null;
  }

  function attachZoom(video, surface, signal) {
    const pointers = new Map();
    let scale = 1, x = 0, y = 0, moved = false;
    const originalTouchAction = surface.style.touchAction;
    const isControl = event => event.composedPath().some(node =>
      node.matches?.("button, input, media-controls, [role=button], [role=slider]"));
    surface.style.touchAction = "pan-y";
    const paint = () => {
      const bounds = surface.getBoundingClientRect();
      x = Math.max(-bounds.width * (scale - 1) / 2, Math.min(bounds.width * (scale - 1) / 2, x));
      y = Math.max(-bounds.height * (scale - 1) / 2, Math.min(bounds.height * (scale - 1) / 2, y));
      video.style.transform = scale === 1 ? "" : `translate(${x}px, ${y}px) scale(${scale})`;
      surface.style.touchAction = scale > 1 || pointers.size > 1 ? "none" : "pan-y";
    };
    const zoom = (value, clientX, clientY) => {
      const bounds = surface.getBoundingClientRect();
      const next = Math.min(4, Math.max(1, value)), ratio = next / scale;
      const px = clientX - bounds.left - bounds.width / 2, py = clientY - bounds.top - bounds.height / 2;
      x = px + (x - px) * ratio; y = py + (y - py) * ratio; scale = next; paint();
    };
    const on = (type, callback, options = {}) => surface.addEventListener(type, callback, { ...options, signal });
    on("wheel", event => {
      if (isControl(event)) return;
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault(); zoom(scale * Math.exp(-event.deltaY * 0.005), event.clientX, event.clientY);
    }, { passive: false });
    on("pointerdown", event => {
      if (isControl(event)) return;
      if (event.button !== 0) return;
      if (!pointers.size) moved = false;
      if (scale === 1 && event.pointerType === "mouse") return;
      pointers.set(event.pointerId, [event.clientX, event.clientY]);
      try { surface.setPointerCapture(event.pointerId); } catch (_) { /* Detached surface. */ }
      paint();
    });
    on("pointermove", event => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const point = [event.clientX, event.clientY];
      const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
      if (other) {
        const before = Math.hypot(previous[0] - other[0], previous[1] - other[1]);
        if (before) zoom(scale * Math.hypot(point[0] - other[0], point[1] - other[1]) / before,
          (point[0] + other[0]) / 2, (point[1] + other[1]) / 2);
        moved = true;
      } else if (scale > 1) {
        x += point[0] - previous[0]; y += point[1] - previous[1]; moved = true;
      }
      pointers.set(event.pointerId, point); paint();
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) on(type, event => {
      pointers.delete(event.pointerId); paint();
    });
    on("click", event => {
      if (!moved) return;
      moved = false; event.preventDefault(); event.stopImmediatePropagation();
    }, { capture: true });
    on("dblclick", event => {
      if (isControl(event)) return;
      event.preventDefault(); scale = 1; x = y = 0; paint();
    });
    signal.addEventListener("abort", () => {
      video.style.transform = ""; surface.style.touchAction = originalTouchAction;
      pointers.clear();
    }, { once: true });
  }

  async function attach(panel, video) {
    const controller = new AbortController(), { signal } = controller;
    const current = () => !signal.aborted && !panel.detached && panel.shadowRoot.getElementById("viewer-video") === video;
    let waitingTimer, scrubbing = false, cancelled = false, zoom = 1, center, statusKind = "";
    const on = (target, event, callback, options = {}) => target?.addEventListener(event, callback, { ...options, signal });
    const status = panel.shadowRoot.getElementById("playback-status");
    const slider = panel.shadowRoot.getElementById("recording-seek");
    const clock = panel.shadowRoot.getElementById("recording-clock");
    const label = key => panel.playerLabel(key);
    const position = () => Math.min(panel.selectedClip.end, panel.selectedClip.start + (Number(video.currentTime) || 0));
    const clips = () => orderedClips((panel.camera?.clips || []).filter(clip => clip.date === panel.selectedDate));
    const message = (text, kind = "notice") => {
      if (current() && status) { statusKind = text ? kind : ""; status.textContent = text; status.hidden = !text; }
    };
    function refresh() {
      if (!current() || !slider) return;
      video.closest("media-i18n")?.setAttribute("lang", panel.language());
      const records = clips();
      if (!records.length) return;
      const first = records[0].start, last = records.reduce((end, clip) => Math.max(end, clip.end), first);
      const span = Math.max(1, (last - first) / zoom);
      const focus = center ?? position();
      const start = Math.max(first, Math.min(last - span, focus - span / 2)), end = start + span;
      slider.min = String(start); slider.max = String(end); slider.step = "0.1";
      slider.setAttribute("aria-label", label("timeline"));
      const segments = panel.shadowRoot.getElementById("recording-segments");
      segments.replaceChildren();
      for (const clip of records) {
        if (clip.end <= start || clip.start >= end) continue;
        const segment = document.createElement("span");
        segment.style.left = `${Math.max(0, (clip.start - start) / span * 100)}%`;
        segment.style.width = `${(Math.min(clip.end, end) - Math.max(clip.start, start)) / span * 100}%`;
        segments.append(segment);
      }
      panel.shadowRoot.getElementById("recording-start").textContent = panel.formatTime(start);
      panel.shadowRoot.getElementById("recording-end").textContent = panel.formatTime(end);
      panel.shadowRoot.getElementById("recording-legend").textContent = label("recorded");
      for (const [id, text] of [["timeline-in", "zoomIn"], ["timeline-out", "zoomOut"], ["timeline-reset", "reset"]]) {
        const button = panel.shadowRoot.getElementById(id);
        button.title = label(text); button.setAttribute("aria-label", label(text));
      }
      panel.shadowRoot.getElementById("timeline-in").disabled = zoom >= 32;
      panel.shadowRoot.getElementById("timeline-out").disabled = zoom === 1;
      panel.shadowRoot.getElementById("timeline-reset").disabled = zoom === 1;
      update();
    }
    function update() {
      if (!current() || !slider || scrubbing) return;
      const epoch = position();
      if (epoch < Number(slider.min) || epoch > Number(slider.max)) { center = epoch; refresh(); return; }
      slider.value = String(epoch); slider.setAttribute("aria-valuetext", panel.formatTime(epoch));
      clock.textContent = panel.formatTime(epoch);
    }
    function clearWaiting(event) {
      clearTimeout(waitingTimer); waitingTimer = null;
      if (statusKind === "tap" && event?.type !== "playing") return;
      message("");
    }
    on(video, "timeupdate", update);
    for (const type of ["playing", "canplay", "seeked", "pause"]) on(video, type, clearWaiting);
    on(video, "waiting", () => {
      clearTimeout(waitingTimer);
      waitingTimer = setTimeout(() => { if (current() && !video.paused && video.readyState < 3) message(label("waiting"), "waiting"); }, 1200);
    });
    on(slider, "pointerdown", () => { scrubbing = true; cancelled = false; });
    on(slider, "input", () => {
      scrubbing = true; cancelled = false; const epoch = Number(slider.value);
      clock.textContent = panel.formatTime(epoch); slider.setAttribute("aria-valuetext", panel.formatTime(epoch));
      message(clipAt(clips(), epoch) ? "" : label("gap"));
    });
    on(slider, "change", () => {
      scrubbing = false;
      if (cancelled) { cancelled = false; update(); return; }
      const epoch = Number(slider.value);
      if (!clipAt(clips(), epoch)) { message(label("gap")); return; }
      void panel.seekRecording(epoch, !video.paused);
    });
    on(slider, "pointercancel", () => { scrubbing = false; cancelled = true; update(); });
    on(slider, "pointerup", () => { scrubbing = false; });
    on(slider, "blur", () => { scrubbing = false; });
    for (const [id, factor] of [["timeline-in", 2], ["timeline-out", 0.5], ["timeline-reset", 0]]) {
      on(panel.shadowRoot.getElementById(id), "click", () => {
        center = Number(slider.value); zoom = factor ? Math.min(32, Math.max(1, zoom * factor)) : 1; refresh();
      });
    }
    const surface = video.closest(".video-surface");
    if (surface) attachZoom(video, surface, signal);
    refresh();
    const dispose = () => { controller.abort(); clearTimeout(waitingTimer); };
    dispose.refresh = refresh;
    dispose.playBlocked = () => message(label("tap"), "tap");
    // Install ownership synchronously so closing during the library load cancels it.
    panel.playerUI = dispose;
    try {
      await loadPlayer();
      if (!current()) return dispose;
      video.controls = false;
    } catch (_) {
      // Native controls remain available if the optional presentation fails.
      if (current()) video.controls = true;
    }
    return dispose;
  }
  window.XSensePlaybackUI = { attach, orderedClips, clipAt, nextClip, label };
})();
