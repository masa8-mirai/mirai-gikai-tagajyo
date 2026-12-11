// 多賀城市議会 過去定例会アーカイブデータ（令和8年第1〜3回定例会）
// 出典は多賀城市議会公式サイト（議案・意見書案一覧、一般質問者一覧）のみ。
// 答弁要旨は未収集のため記載していない。

export interface ArchiveBillMeta {
  numberLabel: string;
  name: string;
  result: string;
  proposalType: "cabinet" | "member";
}

export interface ArchiveSession {
  slug: string;
  name: string;
  startDate: string;
  endDate: string;
  sourceUrl: string;
  bills: ArchiveBillMeta[];
  questionsContent: string;
}

export const archiveSessions: ArchiveSession[] = [
  {
    "slug": "tagajo-r8-1",
    "name": "令和8年第1回定例会（多賀城市議会）",
    "startDate": "2026-02-03",
    "endDate": "2026-03-06",
    "sourceUrl": "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
    "bills": [
      {
        "numberLabel": "報告第1号",
        "name": "報告第1号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第1号",
        "name": "議案第1号 専決処分の承認を求めることについて（令和7年度多賀城市一般会計補正予算（第6号））",
        "result": "原案承認",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第2号",
        "name": "議案第2号 人権擁護委員の推薦につき意見を求めることについて",
        "result": "意見なし同意",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第3号",
        "name": "議案第3号 市長等の給与に関する条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第4号",
        "name": "議案第4号 教育委員会教育長の給与及び勤務時間等に関する条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第5号",
        "name": "議案第5号 議員報酬、費用弁償及び期末手当に関する条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第6号",
        "name": "議案第6号 特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第7号",
        "name": "議案第7号 多賀城市母子健康センター条例を廃止する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第8号",
        "name": "議案第8号 多賀城市損失補償契約に係る回収納付金を受け取る権利の放棄に関する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第9号",
        "name": "議案第9号 多賀城市道路占有料等条例等の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第10号",
        "name": "議案第10号 多賀城市営住宅条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第11号",
        "name": "議案第11号 市道路線の認定について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第12号",
        "name": "議案第12号 工事請負変更契約の締結について（令和6年度多賀城市庁舎耐震対策等事業エントランス棟増築（建築）工事）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第13号",
        "name": "議案第13号 工事請負変更契約の締結について（令和6年度多賀城市庁舎耐震対策等事業エントランス棟増築（電気設備）工事）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第14号",
        "name": "議案第14号 工事請負変更契約の締結について（令和6年度多賀城市庁舎耐震対策等事業エントランス棟増築（機械設備）工事）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第15号",
        "name": "議案第15号 工事請負変更契約の締結について（令和7年度山王小学校校舎長寿命化改良等（建築）工事（第3期））",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第16号",
        "name": "議案第16号 令和7年度多賀城市一般会計補正予算（第7号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第17号",
        "name": "議案第17号 令和7年度多賀城市国民健康保険特別会計補正予算（第4号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第18号",
        "name": "議案第18号 令和7年度多賀城市後期高齢者医療特別会計補正予算（第4号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第19号",
        "name": "議案第19号 令和7年度多賀城市介護保険特別会計補正予算（第4号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第20号",
        "name": "議案第20号 令和7年度多賀城市水道事業会計補正予算（第3号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第21号",
        "name": "議案第21号 令和7年度多賀城市下水道事業会計補正予算（第4号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第22号",
        "name": "議案第22号 令和8年度多賀城市一般会計予算",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第23号",
        "name": "議案第23号 令和8年度多賀城市国民健康保険特別会計予算",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第24号",
        "name": "議案第24号 令和8年度多賀城市後期高齢者医療特別会計予算",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第25号",
        "name": "議案第25号 令和8年度多賀城市介護保険特別会計予算",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第26号",
        "name": "議案第26号 令和8年度多賀城市水道事業会計予算",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第27号",
        "name": "議案第27号 令和8年度多賀城市下水道事業会計予算",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第28号",
        "name": "議案第28号 多賀城市介護保険条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第29号",
        "name": "議案第29号 訴えの提起について（多賀城市営住宅新田住宅の明渡し等の請求）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第30号",
        "name": "議案第30号 令和7年度多賀城市一般会計補正予算（第8号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      }
    ],
    "questionsContent": "## 一般質問\n代表質疑は公式サイトに掲載がありません。答弁要旨は未収集です。\n\n### 齋藤裕子（公明党多賀城市議団）\n- 子どもの自殺防止について\n- 保育所におけるサブスクリプションサービスの導入について\n- 木造住宅耐震改修補助拡大の取り組みについて\n\n### 大場和晃（自由民主党多賀城市議団）\n- 消防団第5分団・第6分団ポンプ車置き場の立地と津波浸水想定への対応について\n- 津波注意報・警報発表時における避難行動について\n\n### 昌浦泰已（市民クラブ）\n- 市長の施政方針から\n\n### 伊藤真弓（日本共産党多賀城市議団）\n- 学校給食費の「無償化」について\n- 多賀城市物価高騰対策について\n- 市役所の開庁時間変更について\n\n### 中田定行（日本共産党多賀城市議団）\n- 胃がん検診内視鏡検査について\n- 文化センター内に点字誘導ブロック及び階段等に警告ブロックを敷設することについて\n\n### 峪道子（日本共産党多賀城市議団）\n- 高齢者福祉施設の整備について\n- 介護事業所、介護職員への支援について\n- 高齢者福祉計画「第10期介護保険事業計画」について\n\n### 池田純（多賀城の未来を照らす会）\n- 情報公開の在り方について\n- 学区再編について\n- スポーツウェルネス施設について\n\n### 千葉文昭（自由民主党多賀城市議団）\n- 行政及び教育分野におけるAIの活用について\n\n### 阿部正幸（公明党多賀城市議団）\n- 南門等周辺整備について\n- 児童・生徒の不登校、心のケア等の対策について\n- 市庁舎エントランス棟市民ホールの活用について\n\n出典: 多賀城市議会公式サイト「一般質問者一覧」 https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/ichiran.html"
  },
  {
    "slug": "tagajo-r8-2",
    "name": "令和8年第2回定例会（多賀城市議会）",
    "startDate": "2026-06-12",
    "endDate": "2026-06-25",
    "sourceUrl": "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
    "bills": [
      {
        "numberLabel": "報告第2号",
        "name": "報告第2号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第3号",
        "name": "報告第3号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第4号",
        "name": "報告第4号 繰越明許費繰越計算書について（一般会計）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第5号",
        "name": "報告第5号 繰越計算書について（水道事業会計）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第6号",
        "name": "報告第6号 繰越計算書について（下水道事業会計）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第7号",
        "name": "報告第7号 事故繰越し繰越計算書について（一般会計）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第31号",
        "name": "議案第31号 専決処分の承認を求めることについて（多賀城市税条例及び多賀城市都市計画税条例の一部を改正する条例）",
        "result": "原案承認",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第32号",
        "name": "議案第32号 専決処分の承認を求めることについて（多賀城市復興産業集積区域における固定資産税及び都市計画税の課税免除に関する条例の一部を改正する条例）",
        "result": "原案承認",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第33号",
        "name": "議案第33号 専決処分の承認を求めることについて（多賀城市地方活力向上地域における固定資産税及び都市計画税の不均一課税に関する条例の一部を改正する条例）",
        "result": "原案承認",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第34号",
        "name": "議案第34号 専決処分の承認を求めることについて（多賀城市国民健康保険税条例の一部を改正する条例）",
        "result": "原案承認",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第35号",
        "name": "議案第35号 専決処分の承認を求めることについて（多賀城市介護保険条例及び多賀城市介護保険条例の一部を改正する条例の一部を改正する条例）",
        "result": "原案承認",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第36号",
        "name": "議案第36号 農業委員会委員の任命につき同意を求めることについて",
        "result": "同意",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第37号",
        "name": "議案第37号 多賀城市行政手続条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第38号",
        "name": "議案第38号 多賀城市税条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第39号",
        "name": "議案第39号 多賀城市都市公園条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第40号",
        "name": "議案第40号 財産の取得について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第41号",
        "name": "議案第41号 令和8年度多賀城市一般会計補正予算（第1号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第42号",
        "name": "議案第42号 令和8年度多賀城市国民健康保険特別会計補正予算（第1号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第43号",
        "name": "議案第43号 令和8年度多賀城市介護保険特別会計補正予算（第1号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議員提出",
        "name": "多賀城市議会ハラスメント防止条例について",
        "result": "原案可決",
        "proposalType": "member"
      }
    ],
    "questionsContent": "## 一般質問\n代表質疑は公式サイトに掲載がありません。答弁要旨は未収集です。\n\n### 中田定行（日本共産党多賀城市議団）\n- 原谷地川の改修計画について\n- 市営住宅の長寿命化計画について\n- 物価高騰対策について\n\n### 昌浦泰已（市民クラブ）\n- 小・中でのギャンブル依存症対策について\n- ハクビシンの駆除について\n\n### 池田純（多賀城の未来を照らす会）\n- 官民連携の推進について\n- きょうだいの同一保育施設への入所について\n- 文化観光の推進について\n\n### 大内裕太（自由民主党多賀城市議団）\n- 効果的な事業の構築について\n- 自治振興交付金（町内会等補助）の拡充について\n- 部活動地域展開運用に向けて\n\n### 齋藤裕子（公明党多賀城市議団）\n- 地域猫活動（TNR）の推進について\n- 発達性ディスレクシア（読み書きに困難を抱える）の支援について\n- 誰もが安心して利用出来る公共施設環境整備について\n\n### 佐藤雅博（自由民主党多賀城市議団）\n- 多賀城セントラルパークのオープン状況について\n\n### 伊藤真弓（日本共産党多賀城市議団）\n- 水道の「ウォーターPPP導入」について\n- 市民プール移転後の土地利用について\n- 学校の断熱化と体育館のエアコン設置について\n\n### 根本朝栄（公明党多賀城市議団）\n- 市営住宅の保証人撤廃について\n- 山王地区公民館にエレベーターの設置について\n\n### 阿部正幸（公明党多賀城市議団）\n- 学校行事や部活動等の遠征における安全な輸送体制について\n- 防犯カメラの増設について\n- 認知症高齢者の見守りや「はいかい」対策を目的とした顔認証技術活用アプリの導入について\n\n### 千葉文昭（自由民主党多賀城市議団）\n- 上下水道の官民連携（ウォーターPPP）導入について\n- 宮城オルレ多賀城コースについて\n\n出典: 多賀城市議会公式サイト「一般質問者一覧」 https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/ichiran.html"
  },
  {
    "slug": "tagajo-r8-3",
    "name": "令和8年第3回定例会（多賀城市議会）",
    "startDate": "2026-09-04",
    "endDate": "2026-10-02",
    "sourceUrl": "https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/gian.html",
    "bills": [
      {
        "numberLabel": "報告第8号",
        "name": "報告第8号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第9号",
        "name": "報告第9号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第10号",
        "name": "報告第10号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第44号",
        "name": "議案第44号 人権擁護委員の推薦につき意見を求めることについて",
        "result": "意見なし同意",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第45号",
        "name": "議案第45号 教育委員会委員の任命につき同意を求めることについて",
        "result": "同意",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第46号",
        "name": "議案第46号 監査委員の選任につき同意を求めることについて",
        "result": "同意",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第47号",
        "name": "議案第47号 多賀城市印鑑条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第48号",
        "name": "議案第48号 多賀城市廃棄物の減量及び適正処理に関する条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第49号",
        "name": "議案第49号 多賀城市水道事業及び下水道事業の設置等に関する条例の一部を改正する条例について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第50号",
        "name": "議案第50号 工事請負変更契約の締結について（令和7年度多賀城市八幡保育所大規模改修工事）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第51号",
        "name": "議案第51号 財産の取得について（災害用備蓄品）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第52号",
        "name": "議案第52号 財産の取得について（タブレット端末用充電器）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第53号",
        "name": "議案第53号 財産の取得について（指導者用タブレット端末）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第54号",
        "name": "議案第54号 令和7年度多賀城市水道事業会計未処分利益剰余金の処分について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第55号",
        "name": "議案第55号 令和7年度多賀城市下水道事業会計未処分利益剰余金の処分について",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第56号",
        "name": "議案第56号 令和7年度多賀城市一般会計決算及び各特別会計決算の認定について",
        "result": "認定",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第57号",
        "name": "議案第57号 令和7年度多賀城市水道事業会計決算の認定について",
        "result": "認定",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第58号",
        "name": "議案第58号 令和7年度多賀城市下水道事業会計決算の認定について",
        "result": "認定",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第11号",
        "name": "報告第11号 令和7年度決算に基づく健全化判断比率について",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第12号",
        "name": "報告第12号 令和7年度決算に基づく資金不足比率について",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第59号",
        "name": "議案第59号 令和8年度多賀城市一般会計補正予算（第2号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第60号",
        "name": "議案第60号 令和8年度多賀城市国民健康保険特別会計補正予算（第2号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第61号",
        "name": "議案第61号 令和8年度多賀城市後期高齢者医療特別会計補正予算（第1号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第62号",
        "name": "議案第62号 令和8年度多賀城市介護保険特別会計補正予算（第2号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第63号",
        "name": "議案第63号 令和8年度多賀城市下水道事業会計補正予算（第1号）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "報告第13号",
        "name": "報告第13号 専決処分の報告について（和解及び損害賠償の額の決定）",
        "result": "報告",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第64号",
        "name": "議案第64号 和解について（仙台簡易裁判所令和8年（ハ）第1265号貸金請求事件）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第65号",
        "name": "議案第65号 和解について（仙台地方裁判所令和8年（ワ）第891号貸金請求事件）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議案第66号",
        "name": "議案第66号 工事請負契約の締結について（令和8年度多賀城市庁舎耐震対策等事業西庁舎大規模改修工事）",
        "result": "原案可決",
        "proposalType": "cabinet"
      },
      {
        "numberLabel": "議員提出",
        "name": "消炎鎮痛剤や抗アレルギー薬など、薬の追加負担を行わないことを求める意見書の提出について",
        "result": "原案可決",
        "proposalType": "member"
      },
      {
        "numberLabel": "議員提出",
        "name": "国民健康保険財政への定率国庫負担の増額を求める意見書の提出について",
        "result": "原案可決",
        "proposalType": "member"
      },
      {
        "numberLabel": "議員提出",
        "name": "子ども・子育て支援金制度の創設に伴う支援納付金に係る保険料負担が実質負担増とならないよう財政支援措置等を求める意見書の提出について",
        "result": "原案可決",
        "proposalType": "member"
      },
      {
        "numberLabel": "議員提出",
        "name": "選択的夫婦別姓制度の法制化を求める意見書の提出について",
        "result": "原案可決",
        "proposalType": "member"
      }
    ],
    "questionsContent": "## 一般質問\n代表質疑は公式サイトに掲載がありません。答弁要旨は未収集です。\n\n### 昌浦泰已（市民クラブ）\n- 市道舟橋街路1号線の道路改良工事について\n- 施設の売却及び利用促進について\n\n### 千葉文昭（自由民主党多賀城市議団）\n- 上下水道の受援体制の確立について\n- 介護人材の確保・定着と地域の支え手の育成について\n- 学校プールの今後の在り方と水泳教育について\n\n### 本間圭（自由民主党多賀城市議団）\n- 教育長就任から約1年を迎えての教育行政について\n- 多賀城小学校におけるチーム担任制の成果と今後の展開について\n- 多賀城小学校通学路における仙塩診療所前横断歩道の安全対策について\n\n### 齋藤裕子（公明党多賀城市議団）\n- 使用済み食用油の資源活用で、脱炭素の推進について\n- 放課後児童クラブの取り組みと支援体制について\n- リトルベビー（低出生体重児）への寄り添う支援について\n\n### 阿部正幸（公明党多賀城市議団）\n- 熊本地震の教訓を生かした本市の災害への備えについて\n\n### 佐藤雅博（自由民主党多賀城市議団）\n- 政庁南大路と南北大路の一体的な整備に伴う新たな交通体系の考え方について（名古層線の延伸と史跡整備への効果）\n\n### 伊藤真弓（日本共産党多賀城市議団）\n- 高齢者を支援する政策を求める\n- 個々の特性やニーズに応じた多様な学びの条件整備を\n- 市民の声を聴き、市民に開かれた市役所庁舎に\n- 公共の施設は、取り壊すのではなく市民が使えるよう残していく努力を\n\n### 根本朝栄（公明党多賀城市議団）\n- 市道新田線の歩行者安全対策について\n- 帯状疱疹ワクチン接種費用の自己負担額の見直しについて\n\n### 中田定行（日本共産党多賀城市議団）\n- 水道事業の官民連携「ウォーターPPP導入」について\n- 特別史跡内の道路建設事業について\n\n### 池田純（多賀城の未来を照らす会）\n- 交通安全対策について\n- ふるさと納税の一層の活用について\n- スポーツウェルネス施設について\n\n### 峪道子（日本共産党多賀城市議団）\n- 東部地域の公共交通の充実と移動手段の確保について\n- 小中学校体育館へのエアコン設置について\n- 放課後児童クラブの夏休み期間の弁当支援について\n- 資源物ストックヤードに関する国の法令化及び県条例制定について\n\n出典: 多賀城市議会公式サイト「一般質問者一覧」 https://www.city.tagajo.miyagi.jp/gikai/shise/shigikai/terekai/ichiran.html"
  },
];
