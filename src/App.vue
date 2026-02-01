<template>
  <div class="app-container">
    <LoadingSpinner :loading="isLoadingInitial" text="Определяется местоположение..." />

    <div class="content">
      <div class="header">
        <h1 class="title">Погода</h1>
        <el-button
          type="primary"
          round
          @click="refreshWeather"
          :loading="isLoading"
          :disabled="!weather"
        >
          <template #default>
            <el-icon class="refresh-icon"><Refresh /></el-icon>
            Обновить
          </template>
        </el-button>
      </div>

      <SearchBar :is-loading="isLoading" @search="handleCitySearch" />

      <el-alert
        v-if="errorMessage"
        type="error"
        :title="errorMessage"
        :closable="true"
        @close="errorMessage = ''"
        class="error-alert"
      />

      <WeatherCard v-if="weather" :weather="weather" />

      <div v-if="!weather && !isLoadingInitial" class="empty-state">
        <el-icon class="empty-icon"><LocationFilled /></el-icon>
        <p>Не удалось определить местоположение</p>
        <p class="empty-hint">Попробуйте включить геолокацию или поищите город вручную</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { Refresh, LocationFilled } from '@element-plus/icons-vue';

import weatherService from '@/services/weatherService';
import { WeatherData } from '@/types/weather';
import WeatherCard from './components/WeatherCard.vue';
import SearchBar from './components/SearchBar.vue';
import LoadingSpinner from './components/LoadingSpinner.vue';

const weather = ref<WeatherData | null>(null);
const isLoading = ref(false);
const isLoadingInitial = ref(true);
const errorMessage = ref('');

const fetchWeatherByLocation = async (): Promise<void> => {
  try {
    isLoadingInitial.value = true;
    errorMessage.value = '';

    const coordinates = await weatherService.getCurrentLocation();
    const weatherData = await weatherService.getWeatherByCoordinates(
      coordinates.latitude,
      coordinates.longitude
    );

    weather.value = weatherData;
    ElMessage.success('Погода определена по местоположению');
  } catch (error) {
    const errorText = error instanceof Error ? error.message : 'Unknown error';
    errorMessage.value = errorText;
    console.error('Ошибка при получении погоды по местоположению:', error);
  } finally {
    isLoadingInitial.value = false;
  }
};

const handleCitySearch = async (cityName: string): Promise<void> => {
  try {
    isLoading.value = true;
    errorMessage.value = '';

    const weatherData = await weatherService.getWeatherByCity(cityName);
    weather.value = weatherData;
    ElMessage.success(`Погода в городе ${weatherData.name} получена`);
  } catch (error) {
    const errorText = error instanceof Error ? error.message : 'Unknown error';
    errorMessage.value = errorText;
    console.error('Ошибка при получении погоды по городу:', error);
  } finally {
    isLoading.value = false;
  }
};

const refreshWeather = async (): Promise<void> => {
  if (!weather.value) return;

  try {
    isLoading.value = true;
    errorMessage.value = '';

    const weatherData = await weatherService.getWeatherByCity(weather.value.name);
    weather.value = weatherData;
    ElMessage.success('Погода обновлена');
  } catch (error) {
    const errorText = error instanceof Error ? error.message : 'Unknown error';
    errorMessage.value = errorText;
    console.error('Ошибка при обновлении погоды:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchWeatherByLocation();
});
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  width: 100%;
  max-width: 600px;
  animation: slideIn 0.5s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  color: white;
}

.title {
  font-size: 36px;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.5px;
}

.refresh-icon {
  margin-right: 8px;
}

.error-alert {
  margin-bottom: 24px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: white;
}

.empty-icon {
  font-size: 64px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 16px;
  display: block;
}

.empty-state p {
  font-size: 18px;
  font-weight: 500;
  margin: 0 0 8px 0;
}

.empty-hint {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

@media (max-width: 768px) {
  .app-container {
    padding: 16px;
    align-items: flex-start;
    min-height: auto;
    padding-top: 20px;
  }

  .header {
    margin-bottom: 24px;
  }

  .title {
    font-size: 28px;
  }
}

@media (max-width: 480px) {
  .app-container {
    padding: 12px;
    padding-top: 16px;
  }

  .header {
    margin-bottom: 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .title {
    font-size: 24px;
  }
}
</style>
