export type InputType = 'quickReply' | 'text';

export interface ChatStep {
  id: string;
  botMessage: string;
  inputType: InputType;
  options?: string[];
  placeholder?: string;
  validation?: (value: string) => boolean | string;
}

export interface ChatMessage {
  id: string;
  variant: 'bot' | 'user';
  message: string;
  time?: string;
}

export class ChatEngine {
  private steps: ChatStep[];
  private currentStepIndex = 0;
  private answers: Record<string, string> = {};
  private history: ChatMessage[] = [];
  private isComplete = false;
  private isTyping = false;
  private subscribers: (() => void)[] = [];

  constructor(steps: ChatStep[]) {
    this.steps = steps;
  }

  subscribe(callback: () => void) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  private notify() {
    this.subscribers.forEach(cb => cb());
  }

  start() {
    this.history = [];
    this.answers = {};
    this.currentStepIndex = 0;
    this.isComplete = false;
    this.showNextBotMessage();
  }

  private showNextBotMessage() {
    if (this.currentStepIndex >= this.steps.length) {
      this.isComplete = true;
      this.isTyping = true;
      this.notify();
      setTimeout(() => {
        this.isTyping = false;
        this.history.push({
          id: `bot-final-${Date.now()}`,
          variant: 'bot',
          message: 'Thanks for sharing your requirements! Our team will get in touch with you shortly with the best options.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        this.notify();
      }, 600);
      return;
    }

    this.isTyping = true;
    this.notify();

    const delay = Math.floor(Math.random() * 300) + 600; // 600-900ms
    setTimeout(() => {
      this.isTyping = false;
      const step = this.steps[this.currentStepIndex];
      this.history.push({
        id: `bot-${Date.now()}-${this.currentStepIndex}`,
        variant: 'bot',
        message: step.botMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      this.notify();
    }, delay);
  }

  submitAnswer(value: string) {
    if (this.isComplete || this.isTyping) return;

    const step = this.steps[this.currentStepIndex];
    
    // Add user message first
    this.history.push({
      id: `user-${Date.now()}-${this.currentStepIndex}`,
      variant: 'user',
      message: value,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    if (step.validation) {
      const isValid = step.validation(value);
      if (isValid !== true) {
        // Push an error bot message if validation fails
        this.history.push({
          id: `bot-err-${Date.now()}-${this.currentStepIndex}`,
          variant: 'bot',
          message: isValid as string,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        this.notify();
        return isValid; // Return error message
      }
    }
    
    // Save answer
    this.answers[step.id] = value;
    
    // Advance step
    this.currentStepIndex++;
    
    this.notify();
    this.showNextBotMessage();
    
    return true;
  }

  getState() {
    return {
      currentStep: this.currentStepIndex + 1,
      totalSteps: this.steps.length,
      progress: this.currentStepIndex / this.steps.length,
      history: this.history,
      answers: this.answers,
      isComplete: this.isComplete,
      isTyping: this.isTyping,
      currentStepDef: this.steps[this.currentStepIndex]
    };
  }
}
