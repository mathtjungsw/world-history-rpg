import { events } from '../../history/group37-abumuslim.js';

// 같은 장면에 기록과 각색이 함께 있어도, 발화 위치와 자료의 성격은 따로 표시한다.
export const voice=(id,mode,role,why)=>[mode,role,why,events[id][4]];
