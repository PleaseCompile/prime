// Game Types for Prime Minister Simulator

export interface Choice {
  id: string;
  text: string;
  effects: {
    economy: number;
    qualityOfLife: number;
    environment: number;
    inequality: number;
    stability: number;
  };
}

export interface GameEvent {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  choices: Choice[];
}

export interface GameState {
  economy: number;
  qualityOfLife: number;
  environment: number;
  inequality: number;
  stability: number;
  turn: number;
  maxTurns: number;
}

export type GameScreen = 'menu' | 'game' | 'gameover';

export interface GameOverReason {
  type: 'bad' | 'good';
  title: string;
  message: string;
}

export const INITIAL_GAME_STATE: GameState = {
  economy: 50,
  qualityOfLife: 50,
  environment: 50,
  inequality: 50,
  stability: 50,
  turn: 1,
  maxTurns: 20
};

export const STAT_LABELS = {
  economy: { label: 'เศรษฐกิจ', color: 'bg-yellow-500' },
  qualityOfLife: { label: 'คุณภาพชีวิต', color: 'bg-red-500' },
  environment: { label: 'สิ่งแวดล้อม', color: 'bg-green-500' },
  inequality: { label: 'ความเหลื่อมล้ำ', color: 'bg-purple-500' },
  stability: { label: 'เสถียรภาพ', color: 'bg-blue-500' }
};

export const MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

export function getGameOverReason(state: GameState): GameOverReason | null {
  if (state.economy <= 0) {
    return {
      type: 'bad',
      title: 'ประเทศล้มละลาย!',
      message: 'เศรษฐกิจพังพินาศ ค่าเงินบาทร่วงหนัก ธนาคารปิดตัว ประชาชนอดอยาก'
    };
  }
  if (state.qualityOfLife <= 0) {
    return {
      type: 'bad',
      title: 'ประชาชนอพยพหนี!',
      message: 'คุณภาพชีวิตต่ำมาก ประชาชนต่างหนีไปอยู่ต่างประเทศ ประเทศร้าง'
    };
  }
  if (state.environment <= 0) {
    return {
      type: 'bad',
      title: 'ภัยพิบัติสิ่งแวดล้อม!',
      message: 'สิ่งแวดล้อมพังทลาย ภัยธรรมชาติถาโถม ประเทศไม่น่าอยู่'
    };
  }
  if (state.inequality >= 100) {
    return {
      type: 'bad',
      title: 'ปฏิวัติประชาชน!',
      message: 'ความเหลื่อมล้ำสูงลิ่ว ประชาชนก่อการปฏิวัติโค่นรัฐบาล'
    };
  }
  if (state.stability <= 0) {
    return {
      type: 'bad',
      title: 'รัฐประหาร!',
      message: 'เสถียรภาพล่มสลาย กองทัพทำรัฐประหารยึดอำนาจ'
    };
  }
  if (state.turn > state.maxTurns) {
    return {
      type: 'good',
      title: 'ครบวาระสำเร็จ!',
      message: 'คุณบริหารประเทศจนครบวาระ ประชาชนรักคุณและเลือกคุณอีกสมัย'
    };
  }
  return null;
}

export function clampValue(value: number, min: number = 0, max: number = 100): number {
  return Math.max(min, Math.min(max, value));
}
