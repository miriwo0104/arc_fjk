import SidebarHeading from "./SidebarHeading";
import SidebarSubHeading from "./SidebarSubHeading";
import SidebarLabel from "./SidebarLabel";
import SmallButton from "../SmallButton";

{
  /* pc時のみ表示 */
}
const Sidebar = () => {
  return (
    <div className="hidden md:block [&_details~details]:mt-10">
      <details
        className="[&_.minus]:hidden [&_.plus]:plus [&_.minus]:open:block [&_.plus]:open:hidden"
        open
      >
        <summary className="block mb-2 list-none cursor-pointer">
          <span className="flex item-center justify-between">
            <SidebarHeading text="業態" icon="bowl"></SidebarHeading>
            <span className="inline-block">
              <svg className="plus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
              </svg>
              <svg className="minus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
              </svg>
            </span>
          </span>
        </summary>
        <div>
          <div className="[&>div]:my-1">
            <SidebarSubHeading text="和食"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="和食（割烹/懐石/会席）"></SidebarLabel>
            <SidebarLabel text="すし（低単価・回転/立ち）"></SidebarLabel>
            <SidebarLabel text="すし（高単価・カウンター）"></SidebarLabel>
            <SidebarLabel text="鉄板焼き（高単価・肉/魚）"></SidebarLabel>
            <SidebarLabel text="鉄板焼き（低単価・お好み焼き/焼きそば/もんじゃ）"></SidebarLabel>
            <SidebarLabel text="おでん"></SidebarLabel>

            <SidebarSubHeading text="西洋料理"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="フランス料理"></SidebarLabel>
            <SidebarLabel text="イタリア料理"></SidebarLabel>
            <SidebarLabel text="アメリカ料理"></SidebarLabel>
            <SidebarLabel text="スペイン料理"></SidebarLabel>
            <SidebarLabel text="フレンチビストロ"></SidebarLabel>
            <SidebarLabel text="イタリアンバル"></SidebarLabel>
            <SidebarLabel text="ピザ/パスタ"></SidebarLabel>
            <SidebarLabel text="洋食屋"></SidebarLabel>
            <SidebarLabel text="ステーキ/ハンバーグ（グリル/炉釜）"></SidebarLabel>

            <SidebarSubHeading text="中華料理"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="中華（高単価）"></SidebarLabel>
            <SidebarLabel text="中華（低単価）"></SidebarLabel>

            <SidebarSubHeading text="焼き物／揚げ物／鍋"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="天ぷら"></SidebarLabel>
            <SidebarLabel text="焼き鳥（高単価）"></SidebarLabel>
            <SidebarLabel text="串焼き"></SidebarLabel>
            <SidebarLabel text="うなぎ"></SidebarLabel>
            <SidebarLabel text="とんかつ"></SidebarLabel>
            <SidebarLabel text="からあげ"></SidebarLabel>
            <SidebarLabel text="鍋（すき焼き/しゃぶしゃぶ）"></SidebarLabel>
            <SidebarLabel text="焼肉/ホルモン焼き"></SidebarLabel>

            <SidebarSubHeading text="酒／アルコール"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="居酒屋"></SidebarLabel>
            <SidebarLabel text="立ち飲み"></SidebarLabel>
            <SidebarLabel text="バー"></SidebarLabel>

            <SidebarSubHeading text="軽食"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="カフェ（フルサービス）"></SidebarLabel>
            <SidebarLabel text="カフェ（セルフサービス）"></SidebarLabel>
            <SidebarLabel text="ベーカリー"></SidebarLabel>

            <SidebarSubHeading text="エスニック／民族料理"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="メキシコ料理"></SidebarLabel>
            <SidebarLabel text="カレー"></SidebarLabel>
            <SidebarLabel text="韓国料理"></SidebarLabel>
            <SidebarLabel text="タイ料理/ベトナム料理"></SidebarLabel>

            <SidebarSubHeading text="麺／丼／ファストフード"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="ラーメン/つけ麺"></SidebarLabel>
            <SidebarLabel text="ファストフード/丼ぶり"></SidebarLabel>
            <SidebarLabel text="ハンバーガー"></SidebarLabel>
            <SidebarLabel text="うどん"></SidebarLabel>
            <SidebarLabel text="そば"></SidebarLabel>

            <SidebarSubHeading text="施設"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="ホテル/旅館"></SidebarLabel>
            <SidebarLabel text="ウェディング"></SidebarLabel>
            <SidebarLabel text="温浴施設"></SidebarLabel>
            <SidebarLabel text="給食（学校・保育）"></SidebarLabel>
            <SidebarLabel text="高齢者施設"></SidebarLabel>
            <SidebarLabel text="病院"></SidebarLabel>
            <SidebarLabel text="社員食堂"></SidebarLabel>

            <SidebarSubHeading text="食品製造／販売"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="セントラルキッチン"></SidebarLabel>
            <SidebarLabel text="食品/飲料メーカー"></SidebarLabel>
            <SidebarLabel text="工場"></SidebarLabel>
            <SidebarLabel text="精肉"></SidebarLabel>
            <SidebarLabel text="鮮魚"></SidebarLabel>
            <SidebarLabel text="パティスリー"></SidebarLabel>
            <SidebarLabel text="和菓子"></SidebarLabel>
            <SidebarLabel text="たこ焼き/たい焼き"></SidebarLabel>
            <SidebarLabel text="テイクアウト（惣菜/弁当）"></SidebarLabel>
            <SidebarLabel text="キッチンカー"></SidebarLabel>
            <SidebarLabel text="ジューススタンド"></SidebarLabel>

            <SidebarSubHeading text="アミューズメント／娯楽"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="アミューズメント（飲食）"></SidebarLabel>
            <SidebarLabel text="アミューズメント（娯楽）"></SidebarLabel>
            <SidebarLabel text="アミューズメント（レジャー）"></SidebarLabel>

            <SidebarSubHeading text="その他"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="ビュッフェ"></SidebarLabel>
            <SidebarLabel text="ファミレス"></SidebarLabel>
            <SidebarLabel text="デリバリー"></SidebarLabel>
            <SidebarLabel text="物販（お土産/百貨店）"></SidebarLabel>
            <SidebarLabel text="コンビニ"></SidebarLabel>
            <SidebarLabel text="ケータリング（出張調理）"></SidebarLabel>
          </div>
          <div className="mt-4">
            <SmallButton text="再検索" icon="search"></SmallButton>
          </div>
        </div>
      </details>

      <details
        className="[&_.minus]:hidden [&_.plus]:plus [&_.minus]:open:block [&_.plus]:open:hidden"
        open
      >
        <summary className="block mb-2 list-none cursor-pointer">
          <span className="flex item-center justify-between">
            <SidebarHeading text="職種" icon="shirt"></SidebarHeading>
            <span className="inline-block">
              <svg className="plus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
              </svg>
              <svg className="minus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
              </svg>
            </span>
          </span>
        </summary>
        <div>
          <div className="[&>div]:my-1">
            <SidebarSubHeading text="店舗運営／接客"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="ホール"></SidebarLabel>
            <SidebarLabel text="店長"></SidebarLabel>
            <SidebarLabel text="販売スタッフ"></SidebarLabel>
            <SidebarLabel text="個人オーナー"></SidebarLabel>
            <SidebarLabel text="委託オーナー"></SidebarLabel>

            <SidebarSubHeading text="店舗運営／調理"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="キッチン"></SidebarLabel>
            <SidebarLabel text="料理長"></SidebarLabel>

            <SidebarSubHeading text="店舗運営／専門職"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="ソムリエ"></SidebarLabel>
            <SidebarLabel text="バーテンダー"></SidebarLabel>
            <SidebarLabel text="バリスタ"></SidebarLabel>
            <SidebarLabel text="パティシエ"></SidebarLabel>
            <SidebarLabel text="ブーランジェ"></SidebarLabel>
            <SidebarLabel text="和菓子職人"></SidebarLabel>
            <SidebarLabel text="ピッツァイオーロ"></SidebarLabel>

            <SidebarSubHeading text="店舗運営／その他"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="レセプション/フロント"></SidebarLabel>
            <SidebarLabel text="ウエディングプランナー"></SidebarLabel>
            <SidebarLabel text="栄養士"></SidebarLabel>
            <SidebarLabel text="管理栄養士"></SidebarLabel>

            <SidebarSubHeading text="工場／セントラルキッチン"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="製造（工場/セントラル）"></SidebarLabel>
            <SidebarLabel text="精肉加工"></SidebarLabel>
            <SidebarLabel text="鮮魚加工"></SidebarLabel>
            <SidebarLabel text="ブッチャー"></SidebarLabel>

            <SidebarSubHeading text="本部／運営・マネジメント"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="AM（直営）"></SidebarLabel>
            <SidebarLabel text="SV（FC）"></SidebarLabel>
            <SidebarLabel text="支配人（ホテル等）"></SidebarLabel>
            <SidebarLabel text="工場長"></SidebarLabel>
            <SidebarLabel text="教育/トレーナー"></SidebarLabel>

            <SidebarSubHeading text="本部／開発"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="加盟店開発（FC）"></SidebarLabel>
            <SidebarLabel text="業態開発"></SidebarLabel>
            <SidebarLabel text="商品企画/開発"></SidebarLabel>
            <SidebarLabel text="物件開発"></SidebarLabel>
            <SidebarLabel text="営業"></SidebarLabel>

            <SidebarSubHeading text="本部／食品・商品管理"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="品質保証/食品表示"></SidebarLabel>
            <SidebarLabel text="生産管理"></SidebarLabel>
            <SidebarLabel text="購買/物流"></SidebarLabel>
            <SidebarLabel text="衛生管理"></SidebarLabel>

            <SidebarSubHeading text="本部／技術職／専門職"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="施工管理"></SidebarLabel>
            <SidebarLabel text="意匠設計・内装設計"></SidebarLabel>
            <SidebarLabel text="販促・マーケティング"></SidebarLabel>
            <SidebarLabel text="社内SE"></SidebarLabel>

            <SidebarSubHeading text="本部／管理（バックオフィス）"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="内部監査"></SidebarLabel>
            <SidebarLabel text="経理/財務"></SidebarLabel>
            <SidebarLabel text="広報"></SidebarLabel>
            <SidebarLabel text="採用"></SidebarLabel>
            <SidebarLabel text="労務"></SidebarLabel>
            <SidebarLabel text="総務/事務"></SidebarLabel>
            <SidebarLabel text="経営企画"></SidebarLabel>
            <SidebarLabel text="バックオフィス全般"></SidebarLabel>

            <SidebarSubHeading text="経営幹部／営業幹部"></SidebarSubHeading>
            <SidebarLabel text="全て選択"></SidebarLabel>
            <SidebarLabel text="CFO"></SidebarLabel>
            <SidebarLabel text="CEO"></SidebarLabel>
            <SidebarLabel text="営業部長"></SidebarLabel>
            <SidebarLabel text="管理部長"></SidebarLabel>
          </div>
          <div className="mt-4">
            <SmallButton text="再検索" icon="search"></SmallButton>
          </div>
        </div>
      </details>

      <details
        className="[&_.minus]:hidden [&_.plus]:plus [&_.minus]:open:block [&_.plus]:open:hidden"
        open
      >
        <summary className="block mb-2 list-none cursor-pointer">
          <span className="flex item-center justify-between">
            <SidebarHeading text="エリア" icon="shirt"></SidebarHeading>
            <span className="inline-block">
              <svg className="plus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
              </svg>
              <svg className="minus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
              </svg>
            </span>
          </span>
        </summary>
        <div>
          <div className="[&>div]:my-1">
            <SidebarSubHeading text="東京都"></SidebarSubHeading>
            <SidebarLabel text="東京都全域"></SidebarLabel>
            <SidebarLabel text="千代田区"></SidebarLabel>
            <SidebarLabel text="中央区"></SidebarLabel>
            <SidebarLabel text="港区"></SidebarLabel>
            <SidebarLabel text="新宿区"></SidebarLabel>
            <SidebarLabel text="文京区"></SidebarLabel>
            <SidebarLabel text="台東区"></SidebarLabel>
            <SidebarLabel text="墨田区"></SidebarLabel>
            <SidebarLabel text="江東区"></SidebarLabel>
            <SidebarLabel text="品川区"></SidebarLabel>
            <SidebarLabel text="目黒区"></SidebarLabel>
            <SidebarLabel text="大田区"></SidebarLabel>
            <SidebarLabel text="世田谷区"></SidebarLabel>
            <SidebarLabel text="渋谷区"></SidebarLabel>
            <SidebarLabel text="中野区"></SidebarLabel>
            <SidebarLabel text="杉並区"></SidebarLabel>
            <SidebarLabel text="豊島区"></SidebarLabel>
            <SidebarLabel text="北区"></SidebarLabel>
            <SidebarLabel text="荒川区"></SidebarLabel>
            <SidebarLabel text="板橋区"></SidebarLabel>
            <SidebarLabel text="練馬区"></SidebarLabel>
            <SidebarLabel text="足立区"></SidebarLabel>
            <SidebarLabel text="葛飾区"></SidebarLabel>
            <SidebarLabel text="江戸川区"></SidebarLabel>
            <SidebarLabel text="その他の東京エリア"></SidebarLabel>

            <SidebarSubHeading text="関東"></SidebarSubHeading>
            <SidebarLabel text="神奈川県"></SidebarLabel>
            <SidebarLabel text="埼玉県"></SidebarLabel>
            <SidebarLabel text="千葉県"></SidebarLabel>

            <SidebarSubHeading text="関西"></SidebarSubHeading>
            <SidebarLabel text="大阪府"></SidebarLabel>
            <SidebarLabel text="京都府"></SidebarLabel>
            <SidebarLabel text="兵庫県"></SidebarLabel>
            <SidebarLabel text="その他の関西エリア"></SidebarLabel>

            <SidebarSubHeading text="その他"></SidebarSubHeading>
            <SidebarLabel text="その他の道県"></SidebarLabel>
          </div>
          <div className="mt-4">
            <SmallButton text="再検索" icon="search"></SmallButton>
          </div>
        </div>
      </details>
    </div>
  );
};

export default Sidebar;
