export type AppScreen = 'TITLE' | 'ROOM' | 'DOOR' | 'NOTEBOOK' | 'VICTORY';

export type ChamberSceneId =
  | 'rivers'
  | 'sumerVillage'
  | 'archive'
  | 'workshop'
  | 'ziggurat'
  | 'astronomy'
  | 'gardens'
  | 'stele'
  | 'society'
  | 'ishtar';

export type RobyPhotoId = 'sumerianHero' | 'babylonianScribe';

export type CivilizationTag = 'Sumeri' | 'Babilonesi' | 'Sumeri e Babilonesi';

export interface MultipleChoiceQuestion {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
  hint: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  explanation: string;
}

export interface OrderingItem {
  id: string;
  text: string;
  detail?: string;
}

export type RoomStage =
  | {
      type: 'multiple-choice';
      title: string;
      instructions: string;
      questions: MultipleChoiceQuestion[];
    }
  | {
      type: 'matching';
      title: string;
      instructions: string;
      leftHeading: string;
      rightHeading: string;
      pairs: MatchingPair[];
      hint: string;
    }
  | {
      type: 'ordering';
      title: string;
      instructions: string;
      startLabel: string;
      endLabel: string;
      /** Items in the exact correct order */
      correctOrder: OrderingItem[];
      /** Deterministic shuffled initial order so puzzles always start scrambled */
      initialOrderIds: string[];
      hint: string;
      explanation: string;
    };

export interface DigitRiddle {
  question: string;
  hint: string;
  correctDigit: number;
  explanation: string;
}

export interface RoomData {
  id: number;
  numberLabel: string;
  title: string;
  shortTitle: string;
  civilization: CivilizationTag;
  eraLabel: string;
  scene: ChamberSceneId;
  robyPhoto: RobyPhotoId;
  robySpeech: string;
  introStory: string;
  stages: RoomStage[];
  riddle: DigitRiddle;
  notebookSummary: string;
  notebookKeyFacts: string[];
}

export interface GameProgress {
  playerName: string;
  solvedRoomIds: number[];
  /** Room ID -> unlocked digit (0-9) */
  unlockedDigits: Record<number, number>;
  /** Key: `${roomId}-${stageIndex}` -> completed */
  completedStages: string[];
  correctAnswers: number;
  mistakes: number;
  hintsUsed: number;
  elapsedSeconds: number;
  doorUnlocked: boolean;
  doorAttempts: number;
  startedAt: number | null;
}

export const INITIAL_PROGRESS: GameProgress = {
  playerName: 'Roby',
  solvedRoomIds: [],
  unlockedDigits: {},
  completedStages: [],
  correctAnswers: 0,
  mistakes: 0,
  hintsUsed: 0,
  elapsedSeconds: 0,
  doorUnlocked: false,
  doorAttempts: 0,
  startedAt: null,
};
