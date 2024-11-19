import type {
  JobLocationInfo,
  JobPaymentInfo,
  ResultsListProps,
} from "~/types";
import ResultItem from "./ResultItem";
import ZeroFound from "./ZeroFound";

const formatPayment = ({
  salary_min,
  salary_max,
  salary_display_type,
}: JobPaymentInfo): string => {
  const min = (salary_min / 10000).toFixed(1);
  if (salary_display_type === 1) {
    const max = (salary_max / 10000).toFixed(1);
    return `${min}万~${max}万`;
  }
  return `${min}万~`;
};

const formatLocation = ({
  location_city,
  prefectures,
}: JobLocationInfo): string => {
  return location_city === null
    ? prefectures.name
    : `${prefectures.name}${location_city}`;
};

export const ResultsList = ({
  pagingJobs,
  masters,
  currentEnvironment,
}: ResultsListProps) => {
  return pagingJobs.length > 0 ? (
    pagingJobs.map((pagingJob) => (
      <ResultItem
        key={pagingJob.id}
        company={
          pagingJob.is_company_not_public
            ? "企業名非公開"
            : pagingJob.company_name
        }
        title={pagingJob.title}
        payment={formatPayment(pagingJob)}
        location={formatLocation(pagingJob)}
        holiday={pagingJob.holiday_schedule ?? ""}
        linkUrl={
          currentEnvironment === "production"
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
    <ZeroFound masters={masters} />
  );
};
