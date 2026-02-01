import axios, { AxiosInstance } from 'axios';
import { WeatherData, GeolocationCoordinates } from '@/types/weather';

const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

class WeatherService {
  private api: AxiosInstance;
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY || '';
    
    if (!this.apiKey) {
      throw new Error('OpenWeatherMap API key не настроен. Пожалуйста, добавьте OPENWEATHER_API_KEY в файл .env');
    }

    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });
  }
  
  async getCurrentLocation(): Promise<GeolocationCoordinates> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Геолокация не поддерживается вашим браузером'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          let message = 'Произошла неизвестная ошибка';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Доступ запрещен. Пожалуйста, разрешите доступ к местоположению в настройках браузера';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Информация о местоположении недоступна';
              break;
            case error.TIMEOUT:
              message = 'Запрос местоположения превысил время ожидания';
              break;
          }
          reject(new Error(message));
        }
      );
    });
  }

  async getWeatherByCoordinates(
    latitude: number,
    longitude: number,
    units: 'metric' | 'imperial' = 'metric'
  ): Promise<WeatherData> {
    try {
      const response = await this.api.get<WeatherData>('', {
        params: {
          lat: latitude,
          lon: longitude,
          appid: this.apiKey,
          units: units,
          lang: 'ru',
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Неверный API key. Пожалуйста, проверьте ваш OpenWeatherMap API key');
        }
        throw new Error(error.message || 'Не удалось получить данные о погоде');
      }
      throw error;
    }
  }

  async getWeatherByCity(
    cityName: string,
    units: 'metric' | 'imperial' = 'metric'
  ): Promise<WeatherData> {
    try {
      const response = await this.api.get<WeatherData>('', {
        params: {
          q: cityName,
          appid: this.apiKey,
          units: units,
          lang: 'ru',
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          throw new Error(`Город "${cityName}" не найден`);
        }
        if (error.response?.status === 401) {
          throw new Error('Неверный API key');
        }
        throw new Error(error.message || 'Не удалось получить данные о погоде');
      }
      throw error;
    }
  }
}

export default new WeatherService();
