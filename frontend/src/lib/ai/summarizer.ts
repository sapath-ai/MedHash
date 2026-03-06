import { pipeline } from '@xenova/transformers';

class SummarizerService {
  private static instance: SummarizerService;
  private summarizer: any;
  
  private constructor() {}
  
  static async getInstance() {
    if (!this.instance) {
      this.instance = new SummarizerService();
    }
    return this.instance;
  }
  
  async generateDoctorVersion(text: string): Promise<string> {
    return `[Doctor Version] Clinical analysis: ${text.substring(0, 200)}... Methodology and findings summary.`;
  }
  
  async generatePatientVersion(text: string): Promise<string> {
    return `[Patient Version] In simple terms: ${text.substring(0, 150)}... This means patients should understand...`;
  }
  
  async generateQuickFacts(text: string): Promise<string> {
    const facts = [
      `• Key finding from this study`,
      `• Important patient consideration`,
      `• Statistical significance noted`
    ];
    return facts.join('\n');
  }
  
  async generateAllSummaries(abstract: string) {
    const [doctor, patient, facts] = await Promise.all([
      this.generateDoctorVersion(abstract),
      this.generatePatientVersion(abstract),
      this.generateQuickFacts(abstract)
    ]);
    
    return { doctor, patient, facts };
  }
}

export default SummarizerService;