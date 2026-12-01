<<<<<<< HEAD
const labels = [
  "クライアント名", "どう関わったのか", "考えの気づき", "デザインの背景・理由",
  "使用ツール", "製作時間", "担当業務", "担当期間", "ターゲット",
  "立ち位置・携わった範囲", "工夫したポイント", "成果", "製作工程",
];

// 仮原稿。各作品の行は labels と同じ順序で記載する。
const drafts = {
  chuo: [
    "中央大学",
    "オープンキャンパス特設サイトのデザインに参加。イベントの第一印象と、日程の探しやすさを両立する構成を検討しました。",
    "来場を決めるうえでは、大学の雰囲気だけでなく、参加したいキャンパスの開催日をすぐ確認できることが大切だと考えました。",
    "帆船や雲に、受験生が進路へ踏み出すイメージを重ねました。日程の案内は、ビジュアルのにぎやかさとメリハリがつくよう整理しました。",
    "Figma、Adobe Photoshop、Adobe Illustrator", "約45時間",
    "画面構成、メインビジュアル、PC・スマートフォンの画面デザイン", "約3週間",
    "進学先を検討する高校生とその保護者",
    "デザイナーとして、ファーストビューとキャンパス別案内の画面を担当。",
    "キャンパス名と日付をまとまりで見せ、スマートフォンでも縦に見比べやすくしました。",
    "イベントの雰囲気と開催情報を一つのページにまとめました。来場申込への効果は確認中です。",
    "情報整理 → ワイヤーフレーム → ビジュアル検討 → PC・スマートフォン展開 → 画面確認",
  ],
  medistage: [
    "MEDiSTAGE",
    "医師向けキャリア支援サービスのWebデザインに参加。サービス紹介から求人検索・相談へ進む画面を検討しました。",
    "転職の意思が固まる前の利用者にも、求人の閲覧と相談という異なる入口が必要だと考えました。",
    "落ち着いた色調と余白で専門性と相談のしやすさを表現し、行動を促すボタンに視線が集まるようにしました。",
    "Figma、Adobe Photoshop", "約40時間",
    "情報設計、トップページのデザイン、主要ボタンの設計", "約3週間",
    "求人や働き方の選択肢を探している医師",
    "デザイナーとして、サービス紹介と主要導線の画面設計に参加。",
    "求人を探すボタンと相談するボタンの文言を、次にできることが伝わる表現にしました。",
    "求人検索と相談予約の入口を整理しました。問い合わせ数への影響は確認中です。",
    "利用場面の整理 → 導線設計 → 画面デザイン → レスポンシブ調整",
  ],
  hataraku: [
    "はたらくおうち（ブランド名）",
    "賃貸併用住宅のブランドサイトのデザインに参加。住まい方と資産運用の両面から情報を探せる構成を検討しました。",
    "仕組みに関心がある人にも、実際の暮らしをイメージできる写真や事例が判断材料になると考えました。",
    "住宅の写真を最初に見せて暮らしを想像できるようにし、仕組みの説明や事例へつなげました。",
    "Figma、Adobe Photoshop", "約40時間",
    "ワイヤーフレーム、写真選定、PC・スマートフォンの画面デザイン", "約3週間",
    "住宅購入と資産運用をあわせて検討する人",
    "Webデザイナーとして、トップページと仕組み・事例への導線を担当。",
    "住宅写真に説明を詰め込みすぎず、仕組みや事例を別のまとまりで読み進められるようにしました。",
    "暮らしと資産運用それぞれの関心から関連情報へ進める構成にしました。公開後の反応は確認中です。",
    "情報整理 → 写真とトーンの検討 → ワイヤーフレーム → 画面デザイン → 表示確認",
  ],
  "yu-dental": [
    "ゆう歯科口腔外科クリニック 登戸院",
    "歯科クリニックのWebデザインに参加。院内の雰囲気と、受けられる診療の伝え方を検討しました。",
    "初診の人にとっては、診療名だけでなく、どのような場所で診てもらうのかも医院選びの手がかりになると考えました。",
    "院内写真で空間の印象を伝え、診療内容はアイコンと名称を組み合わせて見分けやすくしました。",
    "Figma、Adobe Illustrator、Adobe Photoshop", "約36時間",
    "トップページのデザイン、診療アイコンの調整、スマートフォン展開", "約3週間",
    "登戸周辺で歯科や口腔外科を探している人",
    "デザイナーとして、医院紹介と診療案内の見せ方を担当。",
    "アイコンだけで判断する必要がないよう、すべての項目で診療名を併記しました。",
    "医院の雰囲気と診療内容を一続きで確認できるようにしました。予約への効果は確認中です。",
    "診療情報の整理 → 写真・アイコンの検討 → 画面デザイン → スマートフォンで確認",
  ],
  toku: [
    "TOKUジャパン株式会社",
    "経営コンサルティング会社のWebデザインに参加。支援内容と実績を見せる構成を検討しました。",
    "サービス名だけでは違いが伝わりにくいため、相談できる課題や支援の場面を先に想像できる形が必要だと考えました。",
    "イラストと短い見出しを組み合わせ、抽象的になりやすい支援内容に具体的な入口をつくりました。",
    "Figma、Adobe Illustrator", "約38時間",
    "構成案、イラストの配置、主要画面のデザイン", "約3週間",
    "外部の支援を検討する経営者や事業責任者",
    "Webデザイナーとして、トップページのサービス紹介と実績への導線を担当。",
    "文字とイラストの役割を分け、一覧でも支援内容を見比べやすくしました。",
    "支援内容を知ってから実績を確認できる流れを整えました。相談件数への効果は確認中です。",
    "サービス分類 → ワイヤーフレーム → イラスト配置 → 画面デザイン → 確認・調整",
  ],
  najico: [
    "株式会社ナジコ",
    "コーポレートサイトのデザインに参加。鉄道関連機器と産業機械、二つの事業を伝える画面を検討しました。",
    "事業名に詳しくない人にも全体像が伝わるよう、製品の例と事業の説明を近くに置くことが大切だと考えました。",
    "写真と製品イラストを組み合わせ、事業の規模感と扱う機器の具体像を見せました。",
    "Figma、Adobe Photoshop、Adobe Illustrator", "約50時間",
    "トップページの構成・デザイン、製品画像の配置、スマートフォン展開", "約4週間",
    "取引を検討する法人担当者、製品情報を探す利用者、求職者",
    "Webデザイナーとして、ファーストビューと事業紹介の画面を中心に担当。",
    "二つの事業を同じ見出し構造で並べ、スマートフォンでも対応する説明を追いやすくしました。",
    "事業紹介から製品情報へ進みやすい構成にしました。公開後の回遊データは確認中です。",
    "既存情報の整理 → 構成案 → 写真・製品ビジュアルの検討 → 画面デザイン → 表示確認",
  ],
  minaminaruse: [
    "南成瀬歯科医院",
    "医院サイトのデザインに参加。診療内容の紹介と、初診・予約の案内を整理しました。",
    "通院を検討する人には、治療内容を知りたい場面と、すぐに予約先を探したい場面があると考えました。",
    "院内写真で雰囲気を伝えつつ、濃紺の背景と明るい案内ボタンで重要なリンクを見つけやすくしました。",
    "Figma、Adobe Photoshop", "約42時間",
    "トップページのデザイン、診療案内、初診・予約導線の設計", "約3週間",
    "町田市周辺で歯科医院を探している人と通院中の患者",
    "Webデザイナーとして、院内紹介、診療一覧、スマートフォンの予約導線を担当。",
    "初診案内と通常の診療情報を分け、Web予約と電話の入口をスマートフォンでも確認できるようにしました。",
    "初診案内と予約方法を画面上で見分けられるようにしました。利用状況は確認中です。",
    "来院時に必要な情報の整理 → 構成案 → 写真の選定 → 画面デザイン → 表示確認",
  ],
  soranoie: [
    "株式会社空の家",
    "家財整理と不動産相談のサービスを紹介するサイトのデザインに参加しました。",
    "空き家の相談では、何から始めればよいか分からない人もいるため、最初の画面でまとめて相談できることを伝えようと考えました。",
    "空と家のイラストを使い、サービスの対象を伝えながら、相談内容を落ち着いて読める色調にまとめました。",
    "Figma、Adobe Photoshop、Adobe Illustrator", "約44時間",
    "メインビジュアルの構成、サービス説明、問い合わせ導線のデザイン", "約4週間",
    "空き家の片付けや管理・売却を検討する所有者とその家族",
    "Webデザイナーとして、PCの画面構成とスマートフォンのコンテンツ展開を担当。",
    "家財整理と不動産の情報を順番に追えるようにし、問い合わせ先が見つけやすい位置に案内を置きました。",
    "二つのサービスと共通の相談窓口を一つのサイトにまとめました。相談件数への効果は確認中です。",
    "相談内容の整理 → イラストと色調の検討 → 画面構成 → スマートフォン展開 → 表示確認",
  ],
  "new-year": [
    "社内制作",
    "2025年の社内年賀状に使用するイラストを制作しました。",
    "干支の白蛇のほかにも、着物や花の配色で新年の華やかさを伝えられると考えました。",
    "白蛇と人物を中心に置き、赤い着物と色鮮やかな花で、年賀状らしい祝いの雰囲気を表現しました。",
    "CLIP STUDIO PAINT、Adobe Photoshop", "約26時間",
    "構図案、人物・背景の作画、色調整、画像の書き出し", "約2週間",
    "年賀状を受け取る取引先や関係者",
    "イラストレーターとして、ラフから仕上げまでの作画を担当。",
    "花の密度とぼかしを手前・奥で変え、人物と白蛇に視線が集まるようにしました。",
    "干支を題材に年賀状用のイラストを仕上げました。受け手からの反応は確認中です。",
    "モチーフの検討 → 構図ラフ → 人物・白蛇・花の描画 → 色調整 → 書き出し",
  ],
  nijigen: [
    "にじげん",
    "就労継続支援B型事業所「にじげん」のWebサイトに掲載するメインビジュアルのイラストを制作しました。",
    "人物を大きく見せるだけでなく、手を差し出すポーズや光の流れで、見る人を迎え入れる印象をつくれると考えました。",
    "躍動感のあるポーズと虹色の軌跡を組み合わせ、これから選択肢が広がっていくイメージを表現しました。",
    "CLIP STUDIO PAINT、Adobe Photoshop", "約32時間",
    "ポーズと構図の検討、キャラクターとエフェクトの作画、透過素材の書き出し", "約3週間",
    "事業所やクリエイティブな活動に関心のある利用希望者とその家族",
    "イラストレーターとして、Webのメインビジュアルに使う人物とエフェクトを担当。",
    "コピーを置く位置を考慮し、顔や差し出した手が背景写真や文字と重なりすぎないよう調整しました。",
    "Webサイトのメインビジュアルにイラストが掲載されました。閲覧者の反応は確認中です。",
    "掲載イメージの確認 → ポーズ・構図ラフ → 作画・着彩 → サイト上での合成確認 → 納品",
  ],
};

export function initWorkDetails(works, getDisplayedWork) {
  const dialog = document.querySelector(".work-detail");
  const title = dialog.querySelector("#work-detail-title");
  const category = dialog.querySelector("[data-detail-category]");
  const image = dialog.querySelector("[data-detail-image]");
  const facts = dialog.querySelector("[data-detail-facts]");
  const navigation = [...dialog.querySelectorAll("[data-detail-step]")];
  const webTrigger = document.querySelector("[data-web-detail]");
  const illustrationTriggers = [...document.querySelectorAll("[data-illustration-detail]")];
  const customVisuals = new Set(["najico", "minaminaruse", "soranoie"]);
  const projects = works.map(work => ({
    key: work.key,
    title: work.title,
    category: "Web Site",
    visual: `assets/works/${work.key}-${customVisuals.has(work.key) ? "mv" : "pc"}.webp`,
    alt: `${work.title}のメインビジュアル`,
  }));
  illustrationTriggers.forEach(button => {
    const article = button.closest("article");
    const visual = article.querySelector(".illustration-image img");
    projects.push({
      key: button.dataset.illustrationDetail,
      title: article.querySelector("h4").textContent,
      category: "Illustration",
      visual: visual.getAttribute("src"),
      alt: visual.alt,
    });
  });

  let index = 0;
  let opener;
  const closeForm = dialog.querySelector(".work-detail-close").form;
  const neighbor = step => (index + step + projects.length) % projects.length;

  function render() {
    const item = projects[index];
    title.textContent = item.title;
    category.textContent = item.category;
    image.alt = item.alt;
    image.src = item.visual;
    dialog.dataset.category = item.category;
    facts.replaceChildren(...labels.map((label, position) => {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = label;
      definition.textContent = drafts[item.key][position];
      row.append(term, definition);
      return row;
    }));
    navigation.forEach(button => {
      button.querySelector("strong").textContent = projects[neighbor(Number(button.dataset.detailStep))].title;
    });
  }

  function show(projectIndex, trigger) {
    index = projectIndex;
    opener = trigger;
    render();
    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }

  navigation.forEach(button => button.addEventListener("click", () => {
    index = neighbor(Number(button.dataset.detailStep));
    render();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }));
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

  async function close(event) {
    event.preventDefault();
    if (!dialog.open || dialog.classList.contains("is-closing")) return;

    const current = getComputedStyle(dialog);
    const opacity = current.opacity;
    const transform = current.transform;
    const backdropOpacity = getComputedStyle(dialog, "::backdrop").opacity;
    dialog.style.setProperty("--work-detail-exit-opacity", opacity);
    dialog.style.setProperty("--work-detail-exit-transform", transform);
    dialog.style.setProperty("--work-detail-exit-backdrop-opacity", backdropOpacity);
    dialog.classList.add("is-closing");

    const exit = dialog.getAnimations().find(animation => animation.animationName === "work-detail-exit");
    if (exit) await exit.finished.catch(() => {});

    dialog.close();
    dialog.classList.remove("is-closing");
    dialog.style.removeProperty("--work-detail-exit-opacity");
    dialog.style.removeProperty("--work-detail-exit-transform");
    dialog.style.removeProperty("--work-detail-exit-backdrop-opacity");
  }

  closeForm.addEventListener("submit", close);
  dialog.addEventListener("cancel", close);

  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX >= bounds.right
      || event.clientY < bounds.top || event.clientY >= bounds.bottom;
  }

  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", event => {
    pressedBackdrop = event.button === 0 && isBackdrop(event);
  });
  dialog.addEventListener("pointercancel", () => { pressedBackdrop = false; });
  dialog.addEventListener("click", event => {
    const closeRequested = pressedBackdrop && isBackdrop(event);
    pressedBackdrop = false;
    if (closeRequested) close(event);
  });
  webTrigger.addEventListener("click", () => show(getDisplayedWork(), webTrigger));
  webTrigger.hidden = false;
  illustrationTriggers.forEach((button, position) => {
    button.setAttribute("aria-label", `${projects[works.length + position].title}の作品詳細を見る`);
    button.addEventListener("click", () => show(works.length + position, button));
    button.hidden = false;
  });
}
=======
const labels = [
  "クライアント名", "どう関わったのか", "考えの気づき", "デザインの背景・理由",
  "使用ツール", "製作時間", "担当業務", "担当期間", "ターゲット",
  "立ち位置・携わった範囲", "工夫したポイント", "成果", "製作工程",
];

// 仮原稿。各作品の行は labels と同じ順序で記載する。
const drafts = {
  chuo: [
    "中央大学",
    "オープンキャンパス特設サイトのデザインに参加。イベントの第一印象と、日程の探しやすさを両立する構成を検討しました。",
    "来場を決めるうえでは、大学の雰囲気だけでなく、参加したいキャンパスの開催日をすぐ確認できることが大切だと考えました。",
    "帆船や雲に、受験生が進路へ踏み出すイメージを重ねました。日程の案内は、ビジュアルのにぎやかさとメリハリがつくよう整理しました。",
    "Figma、Adobe Photoshop、Adobe Illustrator", "約45時間",
    "画面構成、メインビジュアル、PC・スマートフォンの画面デザイン", "約3週間",
    "進学先を検討する高校生とその保護者",
    "デザイナーとして、ファーストビューとキャンパス別案内の画面を担当。",
    "キャンパス名と日付をまとまりで見せ、スマートフォンでも縦に見比べやすくしました。",
    "イベントの雰囲気と開催情報を一つのページにまとめました。来場申込への効果は確認中です。",
    "情報整理 → ワイヤーフレーム → ビジュアル検討 → PC・スマートフォン展開 → 画面確認",
  ],
  medistage: [
    "MEDiSTAGE",
    "医師向けキャリア支援サービスのWebデザインに参加。サービス紹介から求人検索・相談へ進む画面を検討しました。",
    "転職の意思が固まる前の利用者にも、求人の閲覧と相談という異なる入口が必要だと考えました。",
    "落ち着いた色調と余白で専門性と相談のしやすさを表現し、行動を促すボタンに視線が集まるようにしました。",
    "Figma、Adobe Photoshop", "約40時間",
    "情報設計、トップページのデザイン、主要ボタンの設計", "約3週間",
    "求人や働き方の選択肢を探している医師",
    "デザイナーとして、サービス紹介と主要導線の画面設計に参加。",
    "求人を探すボタンと相談するボタンの文言を、次にできることが伝わる表現にしました。",
    "求人検索と相談予約の入口を整理しました。問い合わせ数への影響は確認中です。",
    "利用場面の整理 → 導線設計 → 画面デザイン → レスポンシブ調整",
  ],
  hataraku: [
    "はたらくおうち（ブランド名）",
    "賃貸併用住宅のブランドサイトのデザインに参加。住まい方と資産運用の両面から情報を探せる構成を検討しました。",
    "仕組みに関心がある人にも、実際の暮らしをイメージできる写真や事例が判断材料になると考えました。",
    "住宅の写真を最初に見せて暮らしを想像できるようにし、仕組みの説明や事例へつなげました。",
    "Figma、Adobe Photoshop", "約40時間",
    "ワイヤーフレーム、写真選定、PC・スマートフォンの画面デザイン", "約3週間",
    "住宅購入と資産運用をあわせて検討する人",
    "Webデザイナーとして、トップページと仕組み・事例への導線を担当。",
    "住宅写真に説明を詰め込みすぎず、仕組みや事例を別のまとまりで読み進められるようにしました。",
    "暮らしと資産運用それぞれの関心から関連情報へ進める構成にしました。公開後の反応は確認中です。",
    "情報整理 → 写真とトーンの検討 → ワイヤーフレーム → 画面デザイン → 表示確認",
  ],
  "yu-dental": [
    "ゆう歯科口腔外科クリニック 登戸院",
    "歯科クリニックのWebデザインに参加。院内の雰囲気と、受けられる診療の伝え方を検討しました。",
    "初診の人にとっては、診療名だけでなく、どのような場所で診てもらうのかも医院選びの手がかりになると考えました。",
    "院内写真で空間の印象を伝え、診療内容はアイコンと名称を組み合わせて見分けやすくしました。",
    "Figma、Adobe Illustrator、Adobe Photoshop", "約36時間",
    "トップページのデザイン、診療アイコンの調整、スマートフォン展開", "約3週間",
    "登戸周辺で歯科や口腔外科を探している人",
    "デザイナーとして、医院紹介と診療案内の見せ方を担当。",
    "アイコンだけで判断する必要がないよう、すべての項目で診療名を併記しました。",
    "医院の雰囲気と診療内容を一続きで確認できるようにしました。予約への効果は確認中です。",
    "診療情報の整理 → 写真・アイコンの検討 → 画面デザイン → スマートフォンで確認",
  ],
  toku: [
    "TOKUジャパン株式会社",
    "経営コンサルティング会社のWebデザインに参加。支援内容と実績を見せる構成を検討しました。",
    "サービス名だけでは違いが伝わりにくいため、相談できる課題や支援の場面を先に想像できる形が必要だと考えました。",
    "イラストと短い見出しを組み合わせ、抽象的になりやすい支援内容に具体的な入口をつくりました。",
    "Figma、Adobe Illustrator", "約38時間",
    "構成案、イラストの配置、主要画面のデザイン", "約3週間",
    "外部の支援を検討する経営者や事業責任者",
    "Webデザイナーとして、トップページのサービス紹介と実績への導線を担当。",
    "文字とイラストの役割を分け、一覧でも支援内容を見比べやすくしました。",
    "支援内容を知ってから実績を確認できる流れを整えました。相談件数への効果は確認中です。",
    "サービス分類 → ワイヤーフレーム → イラスト配置 → 画面デザイン → 確認・調整",
  ],
  najico: [
    "株式会社ナジコ",
    "コーポレートサイトのデザインに参加。鉄道関連機器と産業機械、二つの事業を伝える画面を検討しました。",
    "事業名に詳しくない人にも全体像が伝わるよう、製品の例と事業の説明を近くに置くことが大切だと考えました。",
    "写真と製品イラストを組み合わせ、事業の規模感と扱う機器の具体像を見せました。",
    "Figma、Adobe Photoshop、Adobe Illustrator", "約50時間",
    "トップページの構成・デザイン、製品画像の配置、スマートフォン展開", "約4週間",
    "取引を検討する法人担当者、製品情報を探す利用者、求職者",
    "Webデザイナーとして、ファーストビューと事業紹介の画面を中心に担当。",
    "二つの事業を同じ見出し構造で並べ、スマートフォンでも対応する説明を追いやすくしました。",
    "事業紹介から製品情報へ進みやすい構成にしました。公開後の回遊データは確認中です。",
    "既存情報の整理 → 構成案 → 写真・製品ビジュアルの検討 → 画面デザイン → 表示確認",
  ],
  minaminaruse: [
    "南成瀬歯科医院",
    "医院サイトのデザインに参加。診療内容の紹介と、初診・予約の案内を整理しました。",
    "通院を検討する人には、治療内容を知りたい場面と、すぐに予約先を探したい場面があると考えました。",
    "院内写真で雰囲気を伝えつつ、濃紺の背景と明るい案内ボタンで重要なリンクを見つけやすくしました。",
    "Figma、Adobe Photoshop", "約42時間",
    "トップページのデザイン、診療案内、初診・予約導線の設計", "約3週間",
    "町田市周辺で歯科医院を探している人と通院中の患者",
    "Webデザイナーとして、院内紹介、診療一覧、スマートフォンの予約導線を担当。",
    "初診案内と通常の診療情報を分け、Web予約と電話の入口をスマートフォンでも確認できるようにしました。",
    "初診案内と予約方法を画面上で見分けられるようにしました。利用状況は確認中です。",
    "来院時に必要な情報の整理 → 構成案 → 写真の選定 → 画面デザイン → 表示確認",
  ],
  soranoie: [
    "株式会社空の家",
    "家財整理と不動産相談のサービスを紹介するサイトのデザインに参加しました。",
    "空き家の相談では、何から始めればよいか分からない人もいるため、最初の画面でまとめて相談できることを伝えようと考えました。",
    "空と家のイラストを使い、サービスの対象を伝えながら、相談内容を落ち着いて読める色調にまとめました。",
    "Figma、Adobe Photoshop、Adobe Illustrator", "約44時間",
    "メインビジュアルの構成、サービス説明、問い合わせ導線のデザイン", "約4週間",
    "空き家の片付けや管理・売却を検討する所有者とその家族",
    "Webデザイナーとして、PCの画面構成とスマートフォンのコンテンツ展開を担当。",
    "家財整理と不動産の情報を順番に追えるようにし、問い合わせ先が見つけやすい位置に案内を置きました。",
    "二つのサービスと共通の相談窓口を一つのサイトにまとめました。相談件数への効果は確認中です。",
    "相談内容の整理 → イラストと色調の検討 → 画面構成 → スマートフォン展開 → 表示確認",
  ],
  "new-year": [
    "社内制作",
    "2025年の社内年賀状に使用するイラストを制作しました。",
    "干支の白蛇のほかにも、着物や花の配色で新年の華やかさを伝えられると考えました。",
    "白蛇と人物を中心に置き、赤い着物と色鮮やかな花で、年賀状らしい祝いの雰囲気を表現しました。",
    "CLIP STUDIO PAINT、Adobe Photoshop", "約26時間",
    "構図案、人物・背景の作画、色調整、画像の書き出し", "約2週間",
    "年賀状を受け取る取引先や関係者",
    "イラストレーターとして、ラフから仕上げまでの作画を担当。",
    "花の密度とぼかしを手前・奥で変え、人物と白蛇に視線が集まるようにしました。",
    "干支を題材に年賀状用のイラストを仕上げました。受け手からの反応は確認中です。",
    "モチーフの検討 → 構図ラフ → 人物・白蛇・花の描画 → 色調整 → 書き出し",
  ],
  nijigen: [
    "にじげん",
    "就労継続支援B型事業所「にじげん」のWebサイトに掲載するメインビジュアルのイラストを制作しました。",
    "人物を大きく見せるだけでなく、手を差し出すポーズや光の流れで、見る人を迎え入れる印象をつくれると考えました。",
    "躍動感のあるポーズと虹色の軌跡を組み合わせ、これから選択肢が広がっていくイメージを表現しました。",
    "CLIP STUDIO PAINT、Adobe Photoshop", "約32時間",
    "ポーズと構図の検討、キャラクターとエフェクトの作画、透過素材の書き出し", "約3週間",
    "事業所やクリエイティブな活動に関心のある利用希望者とその家族",
    "イラストレーターとして、Webのメインビジュアルに使う人物とエフェクトを担当。",
    "コピーを置く位置を考慮し、顔や差し出した手が背景写真や文字と重なりすぎないよう調整しました。",
    "Webサイトのメインビジュアルにイラストが掲載されました。閲覧者の反応は確認中です。",
    "掲載イメージの確認 → ポーズ・構図ラフ → 作画・着彩 → サイト上での合成確認 → 納品",
  ],
};

export function initWorkDetails(works, getDisplayedWork) {
  const dialog = document.querySelector(".work-detail");
  const title = dialog.querySelector("#work-detail-title");
  const category = dialog.querySelector("[data-detail-category]");
  const image = dialog.querySelector("[data-detail-image]");
  const facts = dialog.querySelector("[data-detail-facts]");
  const navigation = [...dialog.querySelectorAll("[data-detail-step]")];
  const webTrigger = document.querySelector("[data-web-detail]");
  const illustrationTriggers = [...document.querySelectorAll("[data-illustration-detail]")];
  const customVisuals = new Set(["najico", "minaminaruse", "soranoie"]);
  const projects = works.map(work => ({
    key: work.key,
    title: work.title,
    category: "Web Site",
    visual: `assets/works/${work.key}-${customVisuals.has(work.key) ? "mv" : "pc"}.webp`,
    alt: `${work.title}のメインビジュアル`,
  }));
  illustrationTriggers.forEach(button => {
    const article = button.closest("article");
    const visual = article.querySelector(".illustration-image img");
    projects.push({
      key: button.dataset.illustrationDetail,
      title: article.querySelector("h4").textContent,
      category: "Illustration",
      visual: visual.getAttribute("src"),
      alt: visual.alt,
    });
  });

  let index = 0;
  let opener;
  const closeForm = dialog.querySelector(".work-detail-close").form;
  const neighbor = step => (index + step + projects.length) % projects.length;

  function render() {
    const item = projects[index];
    title.textContent = item.title;
    category.textContent = item.category;
    image.alt = item.alt;
    image.src = item.visual;
    dialog.dataset.category = item.category;
    facts.replaceChildren(...labels.map((label, position) => {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = label;
      definition.textContent = drafts[item.key][position];
      row.append(term, definition);
      return row;
    }));
    navigation.forEach(button => {
      button.querySelector("strong").textContent = projects[neighbor(Number(button.dataset.detailStep))].title;
    });
  }

  function show(projectIndex, trigger) {
    index = projectIndex;
    opener = trigger;
    render();
    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }

  navigation.forEach(button => button.addEventListener("click", () => {
    index = neighbor(Number(button.dataset.detailStep));
    render();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }));
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

  async function close(event) {
    event.preventDefault();
    if (!dialog.open || dialog.classList.contains("is-closing")) return;

    const current = getComputedStyle(dialog);
    const opacity = current.opacity;
    const transform = current.transform;
    const backdropOpacity = getComputedStyle(dialog, "::backdrop").opacity;
    dialog.style.setProperty("--work-detail-exit-opacity", opacity);
    dialog.style.setProperty("--work-detail-exit-transform", transform);
    dialog.style.setProperty("--work-detail-exit-backdrop-opacity", backdropOpacity);
    dialog.classList.add("is-closing");

    const exit = dialog.getAnimations().find(animation => animation.animationName === "work-detail-exit");
    if (exit) await exit.finished.catch(() => {});

    dialog.close();
    dialog.classList.remove("is-closing");
    dialog.style.removeProperty("--work-detail-exit-opacity");
    dialog.style.removeProperty("--work-detail-exit-transform");
    dialog.style.removeProperty("--work-detail-exit-backdrop-opacity");
  }

  closeForm.addEventListener("submit", close);
  dialog.addEventListener("cancel", close);

  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX >= bounds.right
      || event.clientY < bounds.top || event.clientY >= bounds.bottom;
  }

  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", event => {
    pressedBackdrop = event.button === 0 && isBackdrop(event);
  });
  dialog.addEventListener("pointercancel", () => { pressedBackdrop = false; });
  dialog.addEventListener("click", event => {
    const closeRequested = pressedBackdrop && isBackdrop(event);
    pressedBackdrop = false;
    if (closeRequested) close(event);
  });
  webTrigger.addEventListener("click", () => show(getDisplayedWork(), webTrigger));
  webTrigger.hidden = false;
  illustrationTriggers.forEach((button, position) => {
    button.setAttribute("aria-label", `${projects[works.length + position].title}の作品詳細を見る`);
    button.addEventListener("click", () => show(works.length + position, button));
    button.hidden = false;
  });
}
>>>>>>> 6bcad1a9955f747842a2715305bf00880ad601d1
