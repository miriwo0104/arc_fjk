import DetailListWrap from "./DetailListWrap";
import DetailSubHeading from "./DetailSubHeading";
import DetailList from "./DetailList";

const Treatment = () => {
  return (
    <section>
      <DetailListWrap titleText="待遇・アピアランス" titleId="sect-treatment">
        <DetailSubHeading id="sect-treatment-1" text="待遇"></DetailSubHeading>
        <DetailList>
          <dt>休日・休暇</dt>
          <dd>
            月9回公休（2月のみ8回）
            <br />
            有給休暇：10日
            <br />
            その他休暇制度：夏期休暇、年末年始休暇、慶弔休暇、産前・産後休暇、育児休暇、介護休暇
          </dd>
          <dt>休日・休暇の補足</dt>
          <dd>
            年間休日は105日ですが、計画有休5日があるので実質年110日休みです。
          </dd>
          <dt>各種保険</dt>
          <dd>健康保険、厚生年金、雇用保険、労災保険</dd>
          <dt>年間休日</dt>
          <dd>105日</dd>
          <dt>諸手当</dt>
          <dd>
            交通費全額支給 （自転車通勤可、車通勤不可）
            <br />
            退職金、制服貸与、役職手当、家族手当（既婚者10,000円＋子女1人につき5,000円/月）
            <br />
            残業・深夜手当、公休出勤手当、調整手当、オープン手当、正月出勤手当
          </dd>
          <dt>福利厚生・社内制度等</dt>
          <dd>
            ★時間・曜日限定制度……育児や家庭の事情でフルタイム出勤などが難しい方に対して様々な働き方を用意。
            <br />
            ★ファミリーコンベンション（年1回）
            ……経営方針説明や表彰式等を行うイベント
            <br />
            ◆アカデミー……入社時研修、ネクストプレジデント研修（入社２か月目から４か月間で計６回のマネジメント研修）合同プレジデント会議、予算編成会議
            <br />
            ◆復職トレーニング研修……（産休明け等休職していた社員に向けての研修）
            <br />
            ◆寮・社宅……独身寮、家族寮あり。
            <br />
            ◆初任地の転居手当……遠方の方の場合、応談可能。
          </dd>
        </DetailList>
        <DetailSubHeading
          id="sect-treatment-2"
          text="アピアランス"
        ></DetailSubHeading>
        <DetailList>
          <dt>タトゥー</dt>
          <dd>可</dd>
          <dt>タトゥー補足</dt>
          <dd>見えなければOKです。</dd>
          <dt>髪色</dt>
          <dd>可</dd>
          <dt>髪補足</dt>
          <dd>派手な色で無ければOKです。</dd>
          <dt>髭</dt>
          <dd>可</dd>
          <dt>髭補足</dt>
          <dd>最低限の清潔感は必要です。</dd>
          <dt>ネイル</dt>
          <dd>可</dd>
          <dt>ネイル補足</dt>
          <dd>最低限の清潔感は必要です。</dd>
          <dt>ピアス</dt>
          <dd>可</dd>
          <dt>ピアス補足</dt>
          <dd>小ぶりのものならOKです。</dd>
        </DetailList>
      </DetailListWrap>
    </section>
  );
};

export default Treatment;
