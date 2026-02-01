<template>
  <div class="weather-card">
    <div class="weather-header">
      <div class="location">
        <el-icon class="location-icon"><Location /></el-icon>
        <span>{{ weather?.name }}, {{ weather?.sys.country }}</span>
      </div>
      <div class="temperature">
        {{ Math.round(weather?.main.temp || 0) }}°C
      </div>
    </div>

    <div class="weather-content">
      <div class="weather-icon-section">
        <img
          v-if="weather?.weather[0]"
          :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`"
          :alt="weather.weather[0].description"
          class="weather-icon"
        />
      </div>

      <div class="weather-description">
        <p class="main-description">{{ weather?.weather[0]?.main }}</p>
        <p class="description">{{ weather?.weather[0]?.description }}</p>
      </div>
    </div>

    <div class="weather-details">
      <div class="detail-item">
        <el-icon class="detail-icon"><ColdDrink /></el-icon>
        <div class="detail-text">
          <p class="detail-label">Влажность</p>
          <p class="detail-value">{{ weather?.main.humidity }}%</p>
        </div>
      </div>

      <div class="detail-item">
        <el-icon class="detail-icon"><WindPower /></el-icon>
        <div class="detail-text">
          <p class="detail-label">Скорость ветра</p>
          <p class="detail-value">{{ weather?.wind.speed }} м/с</p>
        </div>
      </div>

      <div class="detail-item">
        <el-icon class="detail-icon"><Compass /></el-icon>
        <div class="detail-text">
          <p class="detail-label">Давление</p>
          <p class="detail-value">{{ weather?.main.pressure }} гПа</p>
        </div>
      </div>

      <div class="detail-item">
        <el-icon class="detail-icon"><View /></el-icon>
        <div class="detail-text">
          <p class="detail-label">Видимость</p>
          <p class="detail-value">{{ (weather?.visibility ?? 0) / 1000 }} км</p>
        </div>
      </div>
    </div>

    <div class="feels-like">
      <span>Ощущается как:</span>
      <strong>{{ Math.round(weather?.main.feels_like || 0) }}°C</strong>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Location, ColdDrink, WindPower, Compass, View } from '@element-plus/icons-vue';
import { WeatherData } from '@/types/weather';

interface Props {
  weather: WeatherData | null;
}

defineProps<Props>();
</script>

<style scoped>
.weather-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.weather-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 16px;
}

.location {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.location-icon {
  color: #667eea;
  font-size: 20px;
}

.temperature {
  font-size: 48px;
  font-weight: bold;
  color: #667eea;
  line-height: 1;
}

.weather-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.weather-icon-section {
  display: flex;
  justify-content: center;
}

.weather-icon {
  width: 120px;
  height: 120px;
  filter: drop-shadow(0 4px 8px rgba(102, 126, 234, 0.2));
}

.weather-description {
  text-align: center;
}

.main-description {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  text-transform: capitalize;
}

.description {
  font-size: 14px;
  color: #999;
  margin: 0;
  text-transform: capitalize;
}

.weather-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.detail-item:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
}

.detail-icon {
  color: #667eea;
  font-size: 24px;
  flex-shrink: 0;
}

.detail-text {
  flex: 1;
  min-width: 0;
}

.detail-label {
  font-size: 12px;
  color: #999;
  margin: 0 0 4px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-value {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.feels-like {
  text-align: center;
  padding: 12px;
  background: linear-gradient(135deg, #667eea20 0%, #764ba220 100%);
  border-radius: 8px;
  color: #333;
}

.feels-like span {
  font-size: 14px;
  color: #666;
}

.feels-like strong {
  display: block;
  font-size: 20px;
  color: #667eea;
  margin-top: 4px;
}

@media (max-width: 768px) {
  .weather-card {
    padding: 16px;
  }

  .weather-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .temperature {
    font-size: 36px;
    align-self: flex-end;
    width: 100%;
    text-align: right;
  }

  .weather-content {
    gap: 12px;
  }

  .weather-icon {
    width: 100px;
    height: 100px;
  }

  .weather-details {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .detail-item {
    flex-direction: column;
    text-align: center;
    padding: 10px;
  }

  .main-description {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .weather-card {
    padding: 12px;
  }

  .temperature {
    font-size: 28px;
  }

  .weather-details {
    grid-template-columns: 1fr;
  }

  .weather-content {
    flex-direction: column;
  }

  .main-description {
    font-size: 18px;
  }
}
</style>
