import DetailListWrap from "./DetailListWrap";
import DetailSubHeading from "./DetailSubHeading";
import DetailList from "./DetailList";

const Target = () => {
  return (
    <section>
      <DetailListWrap titleId="sect-target" titleText="募集対象者">
        <DetailSubHeading id="sect-target-1" text="採用条件"></DetailSubHeading>
        <DetailList>
          <dt>年齢</dt>
          <dd>〜60歳</dd>
          <dt>年齢制限の理由</dt>
          <dd>
            定年年齢を上限として、当該上限年齢未満の労働者を期間の定めのない労働契約の対象として募集・採用する場合
          </dd>
          <dt>学歴</dt>
          <dd>不問</dd>
          <dt>経験・スキル</dt>
          <dd>
            歓迎する経験
            <br />
            ・業界を問わず、店長（店長同等含む）などのマネジメント経験
            <br />
            ・エリアマネジャー等、複数店舗管理経験
            <br />
            ・仕事でのリーダー経験
          </dd>
          <dt>必要資格</dt>
          <dd>なし</dd>
        </DetailList>
      </DetailListWrap>
    </section>
  );
};

export default Target;
