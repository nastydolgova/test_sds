<template>
  <div class="search-container">
    <el-input
      v-model="searchQuery"
      placeholder="Введите название города..."
      clearable
      @keyup.enter="handleSearch"
      :disabled="isLoading"
      class="search-input"
      aria-label="Поиск города для отображения погоды"
      :aria-busy="isLoading"
    >
      <template #suffix>
        <el-icon class="is-loading" v-if="isLoading">
          <Loading />
        </el-icon>
        <el-icon v-else @click="handleSearch" class="search-icon">
          <Search />
        </el-icon>
      </template>
    </el-input>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Search, Loading } from '@element-plus/icons-vue';

interface Emits {
  search: [cityName: string];
}

interface Props {
  isLoading?: boolean;
}

defineProps<Props>();

const emit = defineEmits<Emits>();

const searchQuery = ref('');

const handleSearch = (): void => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim());
    searchQuery.value = '';
  }
};
</script>

<style scoped>
.search-container {
  margin-bottom: 24px;
}

.search-input :deep(.el-input__wrapper) {
  background-color: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  border: none;
}

.search-input :deep(.el-input__input) {
  font-size: 16px;
  padding: 12px 16px;
}

.search-input :deep(.el-input__input::placeholder) {
  color: #bbb;
}

.search-icon {
  color: #667eea;
  cursor: pointer;
  font-size: 18px;
  transition: color 0.3s ease;
}

.search-icon:hover {
  color: #764ba2;
}

.is-loading {
  color: #667eea;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 480px) {
  .search-input :deep(.el-input__input) {
    font-size: 14px;
    padding: 10px 12px;
  }
}
</style>
