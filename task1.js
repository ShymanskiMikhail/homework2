const room = 'bedroom';
const timeOfDay = 20;
const sensorTemp = null; 

const currentTemp = sensorTemp ?? 22;

const isLightOn = timeOfDay >= 18 || timeOfDay < 6 ? true : false;

switch (room) {
  case 'bedroom':
    console.log(`Спальня: Свет ${isLightOn ? 'включен' : 'выключен'}, Температура ${currentTemp}`);
    room === 'bedroom' && console.log("Увлажнитель воздуха включен");  // && выполняет правую часть только если левая true
    break;
  case 'kitchen':
    console.log(`Кухня: Работает вытяжка. Свет ${isLightOn ? 'включен' : 'выключен'}`);
    break;
  default:
    console.log('Неизвестная комната');
}