class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private isMuted: boolean = false;
  private voices: SpeechSynthesisVoice[] = [];
  private selectedGender: 'female' | 'male' = 'female';
  private volume: number = 1.0;
  private rate: number = 1.0;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  public setGender(gender: 'female' | 'male') {
    this.selectedGender = gender;
  }

  public getGender(): 'female' | 'male' {
    return this.selectedGender;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public getVolume(): number {
    return this.volume;
  }

  public setRate(r: number) {
    this.rate = Math.max(0.5, Math.min(2.0, r));
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted && this.synth) {
      this.synth.cancel();
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  private findVoice(): SpeechSynthesisVoice | null {
    if (!this.voices || this.voices.length === 0) {
      this.loadVoices();
    }

    const ruVoices = this.voices.filter(v => v.lang.startsWith('ru'));
    if (ruVoices.length > 0) {
      if (this.selectedGender === 'female') {
        const female = ruVoices.find(v => 
          v.name.toLowerCase().includes('female') || 
          v.name.toLowerCase().includes('жен') || 
          v.name.toLowerCase().includes('tatyana') || 
          v.name.toLowerCase().includes('elena') ||
          v.name.toLowerCase().includes('irina') ||
          v.name.toLowerCase().includes('daria') ||
          v.name.toLowerCase().includes('anna')
        );
        if (female) return female;
      } else {
        const male = ruVoices.find(v => 
          v.name.toLowerCase().includes('male') || 
          v.name.toLowerCase().includes('муж') || 
          v.name.toLowerCase().includes('dmitry') || 
          v.name.toLowerCase().includes('ivan') || 
          v.name.toLowerCase().includes('pavel') ||
          v.name.toLowerCase().includes('maxim')
        );
        if (male) return male;
      }
      return ruVoices[0];
    }

    return this.voices.find(v => v.lang.startsWith('en')) || this.voices[0] || null;
  }

  public speak(text: string, onEnd?: () => void): boolean {
    if (this.isMuted || !this.synth) {
      if (onEnd) onEnd();
      return false;
    }

    try {
      this.synth.cancel();
      const cleanText = text.replace(/[*#_`]/g, '').slice(0, 800);
      const utterance = new SpeechSynthesisUtterance(cleanText);
      const voice = this.findVoice();
      if (voice) {
        utterance.voice = voice;
      }
      utterance.volume = this.volume;
      utterance.rate = this.rate;
      utterance.pitch = this.selectedGender === 'female' ? 1.15 : 0.85;

      utterance.onend = () => {
        if (onEnd) onEnd();
      };
      utterance.onerror = () => {
        if (onEnd) onEnd();
      };

      this.synth.speak(utterance);
      return true;
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      if (onEnd) onEnd();
      return false;
    }
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }
}

export const speechService = new SpeechService();
