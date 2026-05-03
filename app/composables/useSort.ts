export const useSort = () => {
  const state = useState<Sort>('sort', () => 'default');

  return state;
};

export type Sort = 'default' | 'D' | 'W';

export type SortOptions = { key: Sort, value: string }[];
