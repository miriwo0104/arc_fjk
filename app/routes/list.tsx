import type { MetaFunction, LoaderFunctionArgs } from '@remix-run/cloudflare';
import { useState, useEffect } from 'react';
import { useScrollToAnchor } from '../components/useScrollToAnchor';
import { useInView } from 'react-intersection-observer';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TopicPath from '../components/TopicPath';
import Sidebar from '../components/list/Sidebar';
import SelectedArea from '../components/list/SelectedArea';
import ResultItem from '../components/list/ResultItem';
import Pagination from '../components/list/Pagination';
import SpFixedArea from '../components/list/SpFixedArea';
import Contact2 from '../components/top/Contact2';
import ZeroFound from '../components/list/ZeroFound';
import SpSearchButton from '../components/list/SpSearchButton';
import { useLoaderData } from '@remix-run/react';
import type { MastersAndJobs, Condition } from '~/types';
import { getCurrentEnvironment } from '~/utils/GetCurrentEnvironment';

// TODO: 冗長性排除
const initialState: Condition = {
  occupation_type_ids: [],
  search_area_ids: [],
  service_type_ids: [],
};

export const meta: MetaFunction = () => {
  return [
    { title: '求人一覧 | 飲食店の正社員求人・転職はエフジョブ求人' },
    {
      name: 'description',
      content: '理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人',
    },
    {
      property: 'og:title',
      content: '求人一覧 | 飲食店の正社員求人・転職はエフジョブ求人',
    },
    {
      property: 'og:description',
      content: '理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人',
    },
    {
      property: 'og:type',
      content: 'article',
    },
    {
      property: 'og:image',
      // NOTE: 関数外で現環境を特定する方法がぱっとわからなかったので、ハードコーディング使用
      // NOTE: 環境関係なく本番のR2を見に行くようにしている
      content: 'https://public.fjob-kyujin.com/public/ogimage.png',
    },
    {
      property: 'og:url',
      content: 'https://fjob-kyujin.com/',
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
  ];
};

export const loader = async ({ request, context }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const currentDomain = url.hostname;
  const currentEnvironment = getCurrentEnvironment(currentDomain);
  const parameterOccupationTypeIds =
    url.searchParams.get('occupation_type_ids')?.split(',').map(Number) || [];
  const parameterSearchAreaIds =
    url.searchParams.get('search_area_ids')?.split(',').map(Number) || [];
  const parameterServiceTypeIds =
    url.searchParams.get('service_type_ids')?.split(',').map(Number) || [];
  // TODO: マジックナンバー排除
  const currentPage = Number(url.searchParams.get('page')) || 1; // 設定されていなかったらデフォルト値の1ページを設定
  // TODO: マジックナンバー排除
  const pageSize = 20; // 1ページあたりの表示数

  const jobsWhereCondition = {
    ...(parameterOccupationTypeIds.length > 0 && {
      occupation_type_id: {
        in: parameterOccupationTypeIds,
      },
    }),
    // 一覧に出さない求人を弾く設定
    access_level: 1, // 一般公開のみ取得
    is_company_not_public: 0, // 企業名が公開状態のみ取得
    title: {
      not: '-', // タイトルがハイフン（システムで設定しているデフォルト値）のものは除外
    },
    salary_min: {
      not: 0, // 月給の下限が0円のもの（テーブルカラムデフォルト値 or 本当に0円）は除外
    },
    prefecture_id: {
      not: 48, // 都道府県が指定なしのものは除外
    },
    search_area_id: {
      not: 33, // エリアが指定なしのものは除外
      ...(parameterSearchAreaIds.length > 0 && {
        in: parameterSearchAreaIds,
      }),
    },
    job_service_types: {
      some: {
        ...(parameterServiceTypeIds.length > 0 && {
          service_type_id: {
            in: parameterServiceTypeIds,
          },
        }),
      },
    },
  };

  // クエリパラメーターの検証（型の検証）
  const isValidIdArray = (arr: number[]) =>
    arr.every((id) => Number.isInteger(id) && id > 0);
  const isValidPage = (page: number) => Number.isInteger(page) && page > 0;

  if (
    !isValidIdArray(parameterOccupationTypeIds) ||
    !isValidIdArray(parameterSearchAreaIds) ||
    !isValidIdArray(parameterServiceTypeIds) ||
    !isValidPage(currentPage)
  ) {
    throw new Response('Invalid query parameters', { status: 400 });
  }

  try {
    // クエリパラメーターの値が有効なIDか検証（値の有効性の検証）
    // マスターテーブルから有効なIDを取得
    const [validOccupationTypeIds, validSearchAreaIds, validServiceTypeIds] =
      await Promise.all([
        context.db.occupation_types
          .findMany({ select: { id: true } })
          .then((data) => data.map((item) => item.id)),
        context.db.search_areas
          .findMany({ select: { id: true } })
          .then((data) => data.map((item) => item.id)),
        context.db.service_types
          .findMany({ select: { id: true } })
          .then((data) => data.map((item) => item.id)),
      ]);

    // クエリパラメーターの値が有効なIDに含まれているかを検証
    const isValidIds = (ids: number[], validIds: number[]) =>
      ids.every((id) => validIds.includes(id));

    if (
      !isValidIds(parameterOccupationTypeIds, validOccupationTypeIds) ||
      !isValidIds(parameterSearchAreaIds, validSearchAreaIds) ||
      !isValidIds(parameterServiceTypeIds, validServiceTypeIds)
    ) {
      throw new Response('Invalid query parameters', { status: 400 });
      // クエリパラメーターのIDの値がマスターテーブルのIDに含まれていない場合は400エラーを返す
      // ただし、本try catchのcatch側で500が返るようになっている
    }

    const [
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes,
      pagingJobs,
      jobsCount,
    ] = await Promise.all([
      context.db.search_area_categories.findMany(),
      context.db.search_areas.findMany({
        where: {
          id: {
            not: 33,
          },
        },
        orderBy: [{ search_area_category_id: 'asc' }, { display_order: 'asc' }],
      }),
      context.db.service_type_categories.findMany(),
      context.db.service_types.findMany({
        orderBy: [
          { service_type_category_id: 'asc' },
          { display_order: 'asc' },
        ],
      }),
      context.db.occupation_type_categories.findMany(),
      context.db.occupation_types.findMany({
        where: {
          id: {
            not: 53,
          },
        },
        orderBy: [
          { occupation_type_category_id: 'asc' },
          { display_order: 'asc' },
        ],
      }),
      context.db.jobs.findMany({
        where: jobsWhereCondition,
        orderBy: [{ last_update_datetime: 'desc' }],
        include: {
          prefectures: true,
          occupation_types: true,
          job_service_types: {
            include: {
              service_types: true,
            },
          },
        },
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
      }),
      context.db.jobs.count({
        where: jobsWhereCondition,
      }),
    ]);

    return {
      parameterOccupationTypeIds,
      parameterSearchAreaIds,
      parameterServiceTypeIds,
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes,
      pagingJobs,
      jobsCount,
      currentPage,
      currentEnvironment,
      pageSize,
    };
  } catch (error) {
    console.error('Failed to load masters and jobs:', error);
    throw new Response('Internal Server Error', { status: 500 });
  }
};

export default function Result() {
  const { scrollToAnchor } = useScrollToAnchor({ smooth: true });
  useEffect(() => {
    scrollToAnchor();
  }, [scrollToAnchor]);

  const { ref, inView } = useInView({
    root: null,
    rootMargin: '-1% 0% -99% 0%',
    threshold: 0,
  });

  const mastersAndJobs = useLoaderData<MastersAndJobs>();
  const currentEnvironment = mastersAndJobs.currentEnvironment; //TODO: いずれroot.tsxだけで取得してくる
  const masters = {
    searchAreaCategories: mastersAndJobs.searchAreaCategories,
    searchAreas: mastersAndJobs.searchAreas,
    serviceTypeCategories: mastersAndJobs.serviceTypeCategories,
    serviceTypes: mastersAndJobs.serviceTypes,
    occupationTypeCategories: mastersAndJobs.occupationTypeCategories,
    occupationTypes: mastersAndJobs.occupationTypes,
  };
  const parameterOccupationTypeIds = mastersAndJobs.parameterOccupationTypeIds;
  const parameterSearchAreaIds = mastersAndJobs.parameterSearchAreaIds;
  const parameterServiceTypeIds = mastersAndJobs.parameterServiceTypeIds;
  const listLoadConditions = {
    occupation_type_ids: parameterOccupationTypeIds,
    search_area_ids: parameterSearchAreaIds,
    service_type_ids: parameterServiceTypeIds,
  };
  const [selectedConditions, setSelectedConditions] = useState({
    occupation_type_ids: parameterOccupationTypeIds,
    search_area_ids: parameterSearchAreaIds,
    service_type_ids: parameterServiceTypeIds,
  });
  const pagingJobs = mastersAndJobs.pagingJobs;

  const pagingJobsCount = pagingJobs.length;

  const jobsCount = mastersAndJobs.jobsCount;
  const jobsCountText = jobsCount.toLocaleString();

  const currentPage = mastersAndJobs.currentPage;

  const pageSize = mastersAndJobs.pageSize;
  const totalPages = Math.ceil(jobsCount / pageSize);

  // 何件〜何件の部分の表示データ作成
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, jobsCount);

  // 検索条件の追加
  const handleAddCondition = (
    type: keyof Condition,
    value: string | string[]
  ) => {
    setSelectedConditions((prevConditions) => {
      const newValue = Array.isArray(value) ? value : [value];
      const updateValue = newValue.filter(
        (id) => !prevConditions[type].includes(id)
      );
      return {
        ...prevConditions,
        [type]: [...prevConditions[type], ...updateValue],
      };
    });
  };

  // 検索条件の削除
  const handleSubCondition = (
    type: keyof Condition,
    value: string | string[]
  ) => {
    setSelectedConditions((prevConditions) => {
      const newValues = Array.isArray(value) ? value : [value];
      return {
        ...prevConditions,
        [type]: prevConditions[type].filter((id) => !newValues.includes(id)),
      };
    });
  };

  // 検索条件のリセット
  const handleResetConditions = () => {
    setSelectedConditions(initialState);
  };

  return (
    <div>
      <Header></Header>
      <TopicPath>
        <li>
          <a href="/">TOP</a>
        </li>
        <li>求人一覧</li>
      </TopicPath>
      <main ref={ref}>
        <div className="px-4 mt-14 pb-20 md:px-7 md:pb-[104px]">
          <div className="md:grid md:grid-cols-[1fr_238px] md:gap-10 md:max-w-[1040px] md:mx-auto">
            <section>
              <h2 className="mb-8 text-center text-[32px] leading-normal font-black md:text-5xl md:leading-normal">
                求人一覧
              </h2>
              <div className="my-8">
                <SelectedArea
                  listLoadConditions={listLoadConditions}
                  masters={masters}
                ></SelectedArea>
              </div>
              <div className="md:hidden flex justify-center mt-8 mb-14 [&>button]:w-[280px]">
                <SpSearchButton
                  masters={masters}
                  handleAddCondition={handleAddCondition}
                  handleSubCondition={handleSubCondition}
                  handleResetConditions={handleResetConditions}
                  selectedConditions={selectedConditions}
                  setSelectedConditions={setSelectedConditions}
                  initialState={initialState}
                ></SpSearchButton>
              </div>
              <div className="flex items-center justify-between mt-8 mb-6">
                <p className="text-sm font-bold leading-normal">
                  <strong className="mr-1 text-2xl text-primary font-bold">
                    {jobsCountText}
                  </strong>
                  件中{' '}
                  <strong className="mx-1 text-lg font-bold">
                    {pagingJobsCount === 0 ? '0' : `${startItem}~${endItem}`}
                  </strong>
                  件表示
                </p>
                <div className="relative text-sm leading-tight font-bold rounded border-[1.5px] border-default bg-gray-light">
                  <select
                    name=""
                    id=""
                    className="relative bg-transparent z-10 py-2 pl-5 pr-10"
                  >
                    <option value="">新着順</option>
                  </select>
                  <svg className="absolute right-4 top-[50%] translate-y-[-50%] block w-3 h-3 mx-auto fill-default">
                    <use xlinkHref="/symbol-defs.svg#icon-chevron-bottom"></use>
                  </svg>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {/* 求人がない場合はZeroFoundコンポーネントを表示 */}
                {pagingJobsCount !== 0 ? (
                  pagingJobs.map((pagingJob) => (
                    <ResultItem
                      key={pagingJob.id}
                      // is_company_not_publicが1の場合企業名非公開
                      company={
                        pagingJob.is_company_not_public
                          ? '企業名非公開'
                          : pagingJob.company_name
                      }
                      title={pagingJob.title}
                      // salary_display_typeが1の場合範囲表示 2の場合最低額表示（万円単位の少数第一位までの表示）
                      payment={
                        pagingJob.salary_display_type === 1
                          ? (pagingJob.salary_min / 10000).toFixed(1) +
                            '万~' +
                            (pagingJob.salary_max / 10000).toFixed(1) +
                            '万'
                          : (pagingJob.salary_min / 10000).toFixed(1) + '万~'
                      }
                      location={
                        pagingJob.location_city === null
                          ? pagingJob.prefectures.name
                          : pagingJob.prefectures.name + pagingJob.location_city
                      }
                      holiday={
                        pagingJob.holiday_schedule === null
                          ? ''
                          : pagingJob.holiday_schedule
                      }
                      linkUrl={
                        currentEnvironment === 'production'
                          ? `/detail/${pagingJob.job_key}.html`
                          : `https://preview.public.fjob-kyujin.com/detail/${pagingJob.job_key}.html`
                      }
                    >
                      <li>{pagingJob.occupation_types.name}</li>
                      {pagingJob.job_service_types.map((jobServiceType) => (
                        <li key={jobServiceType.service_types.id}>
                          {jobServiceType.service_types.name}
                        </li>
                      ))}
                    </ResultItem>
                  ))
                ) : (
                  <ZeroFound
                    masters={masters}
                    handleAddCondition={handleAddCondition}
                    handleSubCondition={handleSubCondition}
                    handleResetConditions={handleResetConditions}
                    selectedConditions={selectedConditions}
                    setSelectedConditions={setSelectedConditions}
                    initialState={initialState}
                  ></ZeroFound>
                )}
              </div>
              {/* 求人がない場合はPaginationコンポーネントを非表示 */}
              {pagingJobsCount !== 0 ? (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  selectedConditions={selectedConditions}
                />
              ) : null}
            </section>
            <aside>
              <Sidebar
                masters={masters}
                handleAddCondition={handleAddCondition}
                handleSubCondition={handleSubCondition}
                selectedConditions={selectedConditions}
                setSelectedConditions={setSelectedConditions}
                initialState={initialState}
              ></Sidebar>
            </aside>
          </div>
        </div>
        <Contact2></Contact2>
      </main>
      <Footer></Footer>
      {inView && (
        <SpFixedArea
          masters={masters}
          handleAddCondition={handleAddCondition}
          handleSubCondition={handleSubCondition}
          handleResetConditions={handleResetConditions}
          selectedConditions={selectedConditions}
          setSelectedConditions={setSelectedConditions}
          initialState={initialState}
        ></SpFixedArea>
      )}
    </div>
  );
}
