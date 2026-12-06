import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { QUIZ_QUESTIONS, type ServiceOption } from '../data/portfolioData';

interface QuizSectionProps {
  onApplyQuizRecommendation: (service: ServiceOption, summaryNote: string) => void;
}

export function QuizSection({ onApplyQuizRecommendation }: QuizSectionProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([null, null, null]);
  const [showError, setShowError] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progressPercent = Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (option: string) => {
    const updated = [...answers];
    updated[step] = option;
    setAnswers(updated);
    setShowError(false);
  };

  const handleNext = () => {
    if (!answers[step]) {
      setShowError(true);
      return;
    }
    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setShowError(false);
      setStep((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers([null, null, null]);
    setShowError(false);
    setShowResult(false);
  };

  const handleDiscuss = () => {
    const selectedService = (answers[0] || 'A combination of services') as ServiceOption;
    const challenge = answers[1] || '';
    const engagement = answers[2] || '';
    const summaryNote = `I completed the client-fit assessment. Primary support needed: ${selectedService}. Current challenge: ${challenge} Looking for: ${engagement}`;
    onApplyQuizRecommendation(selectedService, summaryNote);
  };

  return (
    <section
      id="quiz"
      className="bg-surface-container dark:bg-on-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <p className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
              Interactive Assessment
            </p>
            <h2 className="font-display font-bold text-3xl leading-9 md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-on-surface dark:text-inverse-on-surface text-balance">
              Let&apos;s Find the Right Support for Your Business
            </h2>
          </div>

          <div className="bg-surface-container-lowest dark:bg-inverse-surface p-6 md:p-10 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20">
            {!showResult ? (
              <div>
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2 tabular-nums">
                    <span className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
                      Question {step + 1} of {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="font-label text-xs font-semibold tracking-[0.05em] text-on-surface-variant dark:text-surface-variant">
                      {progressPercent}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container dark:bg-on-surface overflow-hidden">
                    <div
                      className="h-full bg-primary-container dark:bg-inverse-primary transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface mb-6">
                    {currentQuestion.question}
                  </h3>

                  <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
                    {currentQuestion.options.map((option) => {
                      const isSelected = answers[step] === option;
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? 'border-primary-container bg-primary-fixed/30 dark:border-inverse-primary dark:bg-on-surface'
                              : 'border-outline-variant/50 dark:border-outline/30 hover:border-secondary-container'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`quiz-q-${step}`}
                            value={option}
                            checked={isSelected}
                            onChange={() => handleSelectOption(option)}
                            className="w-4 h-4 accent-primary-container dark:accent-inverse-primary focus:ring-2 focus:ring-secondary-container"
                          />
                          <span className="font-body text-base leading-6 text-on-surface dark:text-inverse-on-surface">
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {showError && (
                    <p
                      role="alert"
                      className="text-error dark:text-error-container font-body text-sm mt-4"
                    >
                      Please select an option to continue.
                    </p>
                  )}

                  <div className="flex justify-between items-center mt-8 pt-6 border-t border-outline-variant/30 dark:border-outline/20">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-5 py-2.5 rounded-lg border border-outline-variant dark:border-outline text-on-surface dark:text-inverse-on-surface font-label text-sm font-semibold tracking-[0.04em] hover:bg-surface-container dark:hover:bg-on-surface transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                      >
                        Back
                      </button>
                    ) : (
                      <span />
                    )}
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary font-label text-sm font-semibold tracking-[0.04em] hover:bg-primary transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                    >
                      {step === QUIZ_QUESTIONS.length - 1 ? 'See Result' : 'Next'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-primary-container dark:text-inverse-primary">
                  <CheckCircle2 className="w-8 h-8 shrink-0" aria-hidden="true" />
                  <h3 className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
                    Recommended Support Plan
                  </h3>
                </div>

                <p className="font-body text-lg leading-7 text-on-surface-variant dark:text-surface-variant">
                  Based on your responses, Lend My Hand Digital can support your business with{' '}
                  {answers[0]}—helping you address &ldquo;{answers[1]}&rdquo; through{' '}
                  {(answers[2] || '').toLowerCase()}
                </p>

                <div className="p-4 rounded-lg bg-surface-container dark:bg-on-surface space-y-2 font-body text-sm leading-6 text-on-surface dark:text-inverse-on-surface">
                  <p>
                    <strong className="font-semibold">Primary Support:</strong> {answers[0]}
                  </p>
                  <p>
                    <strong className="font-semibold">Current Challenge:</strong> {answers[1]}
                  </p>
                  <p>
                    <strong className="font-semibold">Engagement Type:</strong> {answers[2]}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="button"
                    onClick={handleDiscuss}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary font-label text-sm font-semibold tracking-[0.04em] hover:bg-primary transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                  >
                    <span>Discuss Your Support Needs</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-outline-variant dark:border-outline text-on-surface dark:text-inverse-on-surface font-label text-sm font-semibold tracking-[0.04em] hover:bg-surface-container dark:hover:bg-on-surface transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                  >
                    Restart
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
