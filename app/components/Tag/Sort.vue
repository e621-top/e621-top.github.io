<script setup lang="ts">
const sort = useSort()

const { getParameter, setParameter } = useHash();
onMounted(() => sort.value = getParameter('sort') || 'default')

function onSortClick(value: Sort) {
  setParameter('sort', value);
  sort.value = value;
}

const options: SortOptions = [
  { key: 'default', value: 'Total count' },
  { key: 'D', value: '∆D - Last day' },
  { key: 'W', value: '∆W - Last week' },
];
</script>
<template>
  <div class="dropdown">
    <button class="btn btn-primary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
      Sorting
    </button>
    <ul class="dropdown-menu">
      <li v-for="option in options" :key="option.key">
        <button class="dropdown-item" :class="{ active: sort == option.key }" type="button" @click="onSortClick(option.key)">
          {{ option.value }}
        </button>
      </li>
    </ul>
  </div>
</template>