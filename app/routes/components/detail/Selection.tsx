import DetailListWrap from "./DetailListWrap";
import DetailSubHeading from "./DetailSubHeading";
import DetailList from "./DetailList";

const Selection = () => {
  return (
    <section>
      <DetailListWrap titleId="sect-selection" titleText="選考フロー">
        <DetailSubHeading
          id="sect-selection-1"
          text="選考フロー"
        ></DetailSubHeading>
        <DetailList>
          <dt>面接回数</dt>
          <dd>2回</dd>
          <dt>適性検査有無</dt>
          <dd>あり</dd>
          <dt>適性検査補足</dt>
          <dd>書類テストあり</dd>
          <dt>調理テスト有無</dt>
          <dd>あり</dd>
          <dt>調理テスト補足</dt>
          <dd>30分程度の調理テスト。手際や調理速度をチェックします。</dd>
        </DetailList>
      </DetailListWrap>
    </section>
  );
};

export default Selection;
