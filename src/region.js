import { REGIONS } from '../data/regions.js';

const inside = ([west, south, east, north], { lon, lat }) => lon >= west && lon <= east && lat >= south && lat <= north;
// 칠한 네모로는 이웃 지역에 들어가는 곳(만주의 허투알라)은 home.region에 지역을 적는다.
export const regionOf = ({ home }) => REGIONS.find(({ id, box }) => (home.region ? id === home.region : inside(box, home)));
