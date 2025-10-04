type SurveyResponse = {
  [key: string]: string;
};

class SurveyStore {
  private responses: SurveyResponse[] = [];

  addResponse(response: SurveyResponse) {
    this.responses.push(response);
  }

  getResults(questionId: string): { [key: string]: number } {
    const results: { [key: string]: number } = {};
    this.responses.forEach(response => {
      const answer = response[questionId];
      results[answer] = (results[answer] || 0) + 1;
    });
    return results;
  }

  getTotalResponses(): number {
    return this.responses.length;
  }
}

export const surveyStore = new SurveyStore();
