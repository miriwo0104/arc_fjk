import DetailListWrap from "./DetailListWrap";
import DetailSubHeading from "./DetailSubHeading";
import DetailList from "./DetailList";

const WorkOverview = () => {
  return (
    <section>
      <DetailListWrap titleId="sect-profile" titleText="会社概要" isOpen={true}>
        <DetailSubHeading
          id="sect-profile-1"
          text="企業情報"
        ></DetailSubHeading>
        <DetailList>
          <dt>本社所在地</dt>
          <dd>
            〒154-8504
            <br />
            東京都世田谷区世田谷４丁目２１−２７
          </dd>
          <dt>設立年</dt>
          <dd>2010年5月1日</dd>
          <dt>資本金</dt>
          <dd>1,000万円</dd>
          <dt>売上高</dt>
          <dd>16億円</dd>
          <dt>社員数</dt>
          <dd>150人（アルバイト含む）</dd>
          <dt>ミッション（理念）</dt>
          <dd>ラーメンで世の中を笑顔にする。</dd>
          <dt>ビジョン</dt>
          <dd>
            お客様の健康を第一に考え、常に挑戦を続ける”ラーメン屋”であり続ける。
          </dd>
          <dt>バリュー</dt>
          <dd>
            1.お客様を大切にする。
            <br />
            2.共に働く仲間を大切にする。
            <br />
            3.お取引先様を大切にする。
          </dd>
          <dt>MMV浸透への取り組み</dt>
          <dd>
            MVVへの取り組み度合いを評価基準に組み込む。
            <br />
            店長以上に関しては浸透ワークを定期的に開催。
            <br />
            具体例を動画化し社員向けに公開。
            <br />
            不定期に理解度アンケートを実施。
          </dd>
          <dt>事業優位性・会社特徴・将来性</dt>
          <dd>
            地域密着型で店舗展開。グランドメニューはベースとしてあるものの、客層によって店舗オリジナルメニューを展開。「お客様を笑顔に」をモットーに「お客様に喜んで頂く為には」を常に考え店舗に反映している。
          </dd>
          <dt>その他の情報</dt>
          <dd>なし</dd>
        </DetailList>
        <DetailSubHeading
          id="sect-profile-2"
          text="その他・備考"
        ></DetailSubHeading>
        <DetailList>
          <dt>その他・備考</dt>
          <dd>
            【離職率】
            <br />
            12期離職率16,9%
            <br />
            無理な出店をやめてスタッフが揃った状態で出店する方向に変更。
            <br />
            1店舗当たり社員2名体制になりアルバイトも定着した為スタッフ全員の休みが取得出来るようになった。
            <br />
            また、様々な事情の方が働いているのでそのような方も働きやすいように制度を構築。
            <br />
            フルタイムで働ける社員に不満が出ないよう評価制度も新設。
            <br />
            店舗で出来る事と本部で出来ることを切り分け、本部ポジションも用意。
            <br />
            近日中にマーケティングチームも立ち上げ予定。
            <br />
            これらの取り組み等の効果もあり、一時期50%まであった離職率は大幅に減少。
          </dd>
        </DetailList>
      </DetailListWrap>
    </section>
  );
};

export default WorkOverview;
