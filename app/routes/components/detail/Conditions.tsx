import DetailListWrap from "./DetailListWrap";
import DetailSubHeading from "./DetailSubHeading";
import DetailList from "./DetailList";

const Conditions = () => {
  return (
    <section>
      <DetailListWrap titleText="募集要項" titleId="sect-conditions">
        <DetailSubHeading
          id="sect-conditions-1"
          text="採用情報"
        ></DetailSubHeading>
        <DetailList>
          <dt>募集職種</dt>
          <dd>店長候補</dd>
          <dt>募集背景（事業計画、課題）</dt>
          <dd>
            人が揃ってきたので今年中に2店舗の出店を予定している為の増員募集です。
          </dd>
          <dt>雇用形態</dt>
          <dd>正社員</dd>
          <dt>試用期間の有無</dt>
          <dd>あり</dd>
          <dt>試用期間</dt>
          <dd>3ヶ月</dd>
          <dt>試用期間中と本採用後の労働条件</dt>
          <dd>同条件</dd>
          <dt>試用期間中の給与額</dt>
          <dd>
            試用期間中は月給にて給与を支払います。
            <br />
            給与額は280,000～350000円。
          </dd>
          <dt>試用期間中の固定残業代の有無</dt>
          <dd>あり</dd>
          <dt>試用期間中の固定残業代</dt>
          <dd>
            40,000～55,000円
            <br />
            ※超過分は別途支給します
          </dd>
          <dt>試用期間中の固定残業代(時間)</dt>
          <dd>30時間</dd>
          <dt>試用期間中のその他の条件</dt>
          <dd>なし</dd>
        </DetailList>
        <DetailSubHeading
          id="sect-conditions-2"
          text="エリア・募集店舗"
        ></DetailSubHeading>
        <DetailList>
          <dt>勤務地①</dt>
          <dd>東京都世田谷区</dd>
          <dt>勤務地②</dt>
          <dd>東京都渋谷区</dd>
          <dt>その他 勤務地</dt>
          <dd>
            都内のサンプル
            ラーメン三軒茶屋店、池尻大橋店、中野店、吉祥寺店、三鷹店、国分寺店、都立大学店、自由が丘店
            <br />
            焼肉のサンプル
            巣鴨店、大塚店、日吉店、和光店、板橋店、成増店、練馬店。
            <br />
            ※本人の特性や今後のキャリア、店長とのマッチングを重視して決定します。
          </dd>
          <dt>通勤方法</dt>
          <dd>自動車通勤は不可。</dd>
          <dt>転勤の有無</dt>
          <dd>なし</dd>
        </DetailList>
        <DetailSubHeading
          id="sect-conditions-3"
          text="勤務時間"
        ></DetailSubHeading>
        <DetailList>
          <dt>勤務時間</dt>
          <dd>10:00～23:00</dd>
          <dt>休憩時間</dt>
          <dd>60分</dd>
          <dt>勤務時間補足</dt>
          <dd>
            所定労働時間は1日8時間、月間178時間。平均残業時間は25時間程度です。
          </dd>
        </DetailList>
        <DetailSubHeading id="sect-conditions-4" text="給与"></DetailSubHeading>
        <DetailList>
          <dt>月給</dt>
          <dd>240,000円～400,000円</dd>
          <dt>固定残業代の有無</dt>
          <dd>あり</dd>
          <dt>固定残業代</dt>
          <dd>
            40,000～55,000円
            <br />
            ※超過分は別途支給します
          </dd>
          <dt>固定残業代(時間)</dt>
          <dd>30時間</dd>
          <dt>年収</dt>
          <dd>3,360,000円～5,600,000円</dd>
          <dt>賞与等</dt>
          <dd>
            賞与は6月、12月に支給
            <br />
            前期は●月、後期は●月までの入社で全額支給
            <br />
            12期全社員の平均賞与は1ヵ月/回
          </dd>
          <dt>給与補足</dt>
          <dd>
            役職手当（店長：１万円）
            <br />
            昇給年2回（4月、10月）
          </dd>
          <dt>評価制度・評価ポイント</dt>
          <dd>昇給・昇格随時（上長からの推薦と筆記試験）</dd>
          <dt>モデル年収</dt>
          <dd>
            モデル年収例 年収560万円 ／ 33歳 SV職 経験5年
            <br />
            年収450万円 ／ 26歳 店長職 経験2年
            <br />
            年収350万円 ／ 24歳 一般職 経験1年
            <br />
            <br />
            【キャリアパス充実】
            <br />
            エリアマネージャー・ブロック長・事業部長といった営業ラインでのキャリアアップ、
            <br />
            採用・教育・開発・FC等本社スタッフへのキャリアチェンジ等が可能です。
            <br />
            （本社スタッフの7割は現場出身者です）
            <br />
            <br />
            キャリアアップ例
            <br />
            ※飲食業経験者
            <br />
            ●入社6か月で店長⇒入社11か月でエリアマネジャー（33歳居酒屋AM経験者）
            <br />
            ●入社7か月で店長⇒入社4年半でしゃぶしゃぶ業態事業部長（41歳50店舗飲食チェーン事業部長経験者）
            <br />
            ●入社4か月で店長⇒入社2年半で商品開発部（28歳高級懐石副料理長、店舗での商品開発経験有）
            <br />
            <br />
            ※飲食未経験者
            <br />
            ●入社6か月で店長（24歳 前職アパレル店長）
            <br />
            ●入社7か月で店長⇒入社4年でエリアマネジャー（35歳
            前職ドラッグストアAM）
          </dd>
        </DetailList>
      </DetailListWrap>
    </section>
  );
};

export default Conditions;
