<template>
  <v-card class="saper-section">
    <div class="table-scroll">
      <v-table>
        <thead>
          <tr>
            <th v-for="header in headers" :key="header.key">{{ header.title }}</th>
            <th class="text-right">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredItems" :key="String(item.id)">
            <td v-for="header in headers" :key="header.key">
              {{ formatValue(item[header.key]) }}
            </td>
            <td class="text-right">
              <v-btn icon="mdi-pencil-outline" variant="text" size="small" @click="emit('edit', item)" />
              <v-btn icon="mdi-delete-outline" variant="text" color="error" size="small" @click="emit('delete', String(item.id))" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export interface DictionaryHeader {
  title: string;
  key: string;
}

const props = defineProps<{
  headers: DictionaryHeader[];
  items: Record<string, unknown>[];
  search: string;
}>();

const emit = defineEmits<{
  edit: [item: Record<string, unknown>];
  delete: [id: string];
}>();

const filteredItems = computed(() => {
  const query = props.search.trim().toLowerCase();
  if (!query) {
    return props.items;
  }

  return props.items.filter((item) =>
    Object.values(item).some((value) => String(value ?? '').toLowerCase().includes(query)),
  );
});

function formatValue(value: unknown): string {
  if (typeof value === 'boolean') {
    return value ? 'Да' : 'Нет';
  }
  return String(value ?? '—');
}
</script>
