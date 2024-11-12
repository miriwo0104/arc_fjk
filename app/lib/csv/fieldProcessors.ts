import type { NameAndIdList } from './types';

export function removeSurroundingQuotes(str: string): string {
  if (str.startsWith('"') && str.endsWith('"')) {
    return str.slice(1, -1).replace(/""/g, '"');
  }
  return str;
}

export function determineLocationAreaId(
  city: string,
  prefectureId: number,
  twentyThreeWardNameAndIdList: NameAndIdList,
  specificPrefIdAndSearchAreaId: NameAndIdList,
  prefectureIdList: Array<number>
): number | null {
  if (twentyThreeWardNameAndIdList[city]) {
    return twentyThreeWardNameAndIdList[city];
  } else if (specificPrefIdAndSearchAreaId[prefectureId]) {
    return specificPrefIdAndSearchAreaId[prefectureId];
  } else if (prefectureId === 13) {
    return 24;
  } else if ([25, 29, 30].includes(prefectureId)) {
    return 31;
  } else if (prefectureIdList.includes(prefectureId)) {
    return 32;
  } else {
    return null;
  }
}
