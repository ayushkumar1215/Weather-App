export const convertTemperature = (temp: number, unit: 'celsius' | 'fahrenheit'): number => {
  if (unit === 'fahrenheit') {
    return Math.round((temp * 9) / 5 + 32);
  }
  return Math.round(temp);
};

export const getTemperatureUnit = (unit: 'celsius' | 'fahrenheit'): string => {
  return unit === 'fahrenheit' ? '°F' : '°C';
};

export const getTemperatureColor = (temp: number): string => {
  if (temp < 10) return '#4FC3F7'; // Cold - Light Blue
  if (temp > 25) return '#FF7043'; // Hot - Orange
  if (temp >= 15 && temp <= 25) return '#66BB6A'; // Cool - Green
  return '#42A5F5'; // Moderate - Blue
};

export const getBackgroundGradient = (temp: number): string[] => {
  if (temp < 10) return ['#E3F2FD', '#BBDEFB']; // Cold gradient
  if (temp > 25) return ['#FFF3E0', '#FFE0B2']; // Hot gradient
  if (temp >= 15 && temp <= 25) return ['#E8F5E8', '#C8E6C9']; // Cool gradient
  return ['#E1F5FE', '#B3E5FC']; // Moderate gradient
};
