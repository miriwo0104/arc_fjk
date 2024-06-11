import DetailListWrap from "./DetailListWrap";
import DetailSubHeading from "./DetailSubHeading";
import DetailList from "./DetailList";

const Remarks = () => {
  return (
    <section>
      <DetailListWrap titleId="sect-remarks" titleText="その他・備考">
        <DetailSubHeading
          id="sect-remarks-1"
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

export default Remarks;
