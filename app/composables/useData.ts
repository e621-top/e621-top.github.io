export const useData = (category: Category, limit: Ref<number>) => {
  const endpoint_site = useAppConfig().url;
  const { data, pending } = useFetch<Data>(`${endpoint_site}/data/${category}.json`, { server: false });

  const filter = useFilter();
  const sort = useSort();

  function filterFunction() {
    const { hideMLP, include, exclude } = filter.value;
    return (t: Tag) => (
      !(hideMLP && t.name.endsWith('_(mlp)'))
      && (!include || t.name.match(include))
      && (!exclude || !t.name.match(exclude))
    );
  }

  function sortFunction() {
    switch (sort.value) {
      case 'D':
        return (a: Tag, b: Tag) => (b.post_delta_day ?? -Number.MAX_SAFE_INTEGER) - (a.post_delta_day ?? -Number.MAX_SAFE_INTEGER);
      case 'W':
        return (a: Tag, b: Tag) => (b.post_delta_week ?? -Number.MAX_SAFE_INTEGER) - (a.post_delta_week ?? -Number.MAX_SAFE_INTEGER);
      default:
        return (a: Tag, b: Tag) => a.position - b.position;
    }
  }

  const filtered = computed(() => {
    const { hideMLP, include, exclude } = filter.value;
    return hideMLP || !!include || !!exclude || sort.value != 'default';
  });

  const tags = computed(() => {
    let index = 1;
    const tags = data.value?.tags
      .filter(filterFunction())
      .sort(sortFunction())
      .map(t => ({ local: index++, ...t }))
      .splice(0, limit.value);

    return tags || [];
  });

  return { data, pending, tags, filtered };
};
