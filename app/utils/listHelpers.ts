import type { NameAndIdList, Prefecture, SearchArea } from '~/lib/csv/types';

export function makeNameAndIdList(
  data: Array<{ name: string; id: number }>
): NameAndIdList {
  return data.reduce((acc, item) => {
    acc[item.name] = item.id;
    return acc;
  }, {} as NameAndIdList);
}

export function makeIdList(
  data: Array<{ name: string; id: number }>
): number[] {
  return data.map((item) => item.id);
}

export function createPrefIdAndSpecificSearchAreaId(
  searchAreas: SearchArea[],
  prefectures: Prefecture[],
  validIds: number[]
): Record<number, number> {
  return searchAreas
    .filter((area) => validIds.includes(area.id))
    .reduce((acc, area) => {
      const prefectureId = prefectures.find(
        (pref) => pref.name === area.name
      )?.id;
      if (prefectureId !== undefined) {
        acc[prefectureId] = area.id;
      }
      return acc;
    }, {} as Record<number, number>);
}
