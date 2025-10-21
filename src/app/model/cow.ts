interface CowEvent {
  type: string;
  date: Date;
  details: string;
  weight?: number;
  fromPen?: string;
  toPen?: string;
}

interface Cow {
  id: string;
  earTag: string;
  sex: string;
  pen: string;
  status: string;
  weight?: number;
  events: CowEvent[];
}
