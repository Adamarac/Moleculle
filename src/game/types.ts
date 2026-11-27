export type AttributeKey =
  | 'classification'
  | 'functionalClasses'
  | 'elements'
  | 'atomCount'
  | 'molarMass'
  | 'state25C'
  | 'polarity'
  | 'acidBase'
  | 'uses';

export type Status = 'correct' | 'partial' | 'wrong';

// "higher" significa que a molécula secreta tem valor maior que o chute.
export type Direction = 'higher' | 'lower';

export interface AttributeFeedback {
  attribute: AttributeKey;
  status: Status;
  direction?: Direction;
  value: string | number | string[];
}

export interface Guess {
  moleculeId: string;
  feedback: AttributeFeedback[];
  isCorrect: boolean;
}

export type HintKey = 'formula' | 'firstLetter' | 'structure' | 'description';
