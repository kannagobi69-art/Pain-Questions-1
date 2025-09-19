import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy, BookOpen } from 'lucide-react';

const ReactQuestionnaire = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    {
      id: 1,
      A 45-year-old patient with uncontrolled diabetes develops painful, burning, and tingling sensations in their feet, which are not relieved by prescribed NSAIDs. A diagnosis of diabetic neuropathy is made. 
      question: "Which class of medication would the nurse anticipate the physician adding to the treatment plan as a first-line adjuvant for this specific type of pain??",
      options: [
        "Serotonin reuptake inhibitors (SSRIs)js",
        "Tricyclic antidepressants (TCAs)",
        "Corticosteroids",
        "Benzodiazepines"
      ],
      correct: 1,
      explanation: "b) Tricyclic antidepressants (TCAs) or gabapentinoids (not listed, but also a strong option). "
      Rationale: TCAs like amitriptyline or anticonvulsants like gabapentin are first-line adjuvant treatments specifically for neuropathic pain. NSAIDs are ineffective for this type of pain. SSRIs are generally not first-line, and corticosteroids and benzodiazepines are inappropriate. 
    },
    {
      id: 2,
      question: "What is JSX in React?",
      options: [
        "A new programming language",
        "A syntax extension for JavaScript",
        "A CSS framework",
        "A testing library"
      ],
      correct: 1,
      explanation: "JSX is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript, making component creation more intuitive."
    },
    {
      id: 3,
      question: "What is the purpose of useState hook?",
      options: [
        "To make API calls",
        "To manage component state",
        "To handle routing",
        "To optimize performance"
      ],
      correct: 1,
      explanation: "useState is a React hook that allows functional components to have local state management."
    },
    {
      id: 4,
      question: "What is a React component?",
      options: [
        "A CSS class",
        "A reusable piece of UI",
        "A database table",
        "A server endpoint"
      ],
      correct: 1,
      explanation: "A React component is a reusable piece of UI that can accept inputs (props) and return JSX elements describing what should appear on screen."
    },
    {
      id: 5,
      question: "What are props in React?",
      options: [
        "Component styling options",
        "Data passed from parent to child components",
        "Event handlers",
        "State variables"
      ],
      correct: 1,
      explanation: "Props (properties) are read-only data passed from parent components to child components, enabling component communication."
    },
    {
      id: 6,
      question: "What is the Virtual DOM?",
      options: [
        "A new browser API",
        "A lightweight copy of the real DOM kept in memory",
        "A CSS framework",
        "A database structure"
      ],
      correct: 1,
      explanation: "The Virtual DOM is React's in-memory representation of the real DOM, allowing for efficient updates and rendering optimizations."
    },
    {
      id: 7,
      question: "Which method is used to render a React component?",
      options: [
        "React.display()",
        "ReactDOM.render()",
        "React.show()",
        "ReactDOM.display()"
      ],
      correct: 1,
      explanation: "ReactDOM.render() is used to render React components into the DOM (though in React 18+, createRoot().render() is preferred)."
    },
    {
      id: 8,
      question: "What is the purpose of useEffect hook?",
      options: [
        "To create state variables",
        "To handle side effects in functional components",
        "To create components",
        "To handle form submissions"
      ],
      correct: 1,
      explanation: "useEffect allows you to perform side effects in functional components, such as API calls, subscriptions, or manual DOM manipulation."
    }
  ];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateScore();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correctAnswers = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'Excellent! You have a strong understanding of React!';
    if (percentage >= 60) return 'Good job! You have a solid foundation in React.';
    return 'Keep learning! Practice more React concepts to improve.';
  };

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <div className="text-center mb-8">
          <Trophy className="mx-auto text-yellow-500 w-16 h-16 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
          <div className={`text-6xl font-bold mb-2 ${getScoreColor()}`}>
            {score}/{questions.length}
          </div>
          <p className="text-xl text-gray-600 mb-4">{getScoreMessage()}</p>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Review Your Answers:</h3>
          {questions.map((question, index) => {
            const userAnswer = selectedAnswers[index];
            const isCorrect = userAnswer === question.correct;
            
            return (
              <div key={question.id} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-start gap-3 mb-3">
                  {isCorrect ? (
                    <CheckCircle className="text-green-500 w-6 h-6 mt-1 flex-shrink-0" />
                  ) : (
                    <XCircle className="text-red-500 w-6 h-6 mt-1 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Question {index + 1}: {question.question}
                    </h4>
                    <div className="space-y-1 mb-3">
                      <p className="text-sm">
                        <span className="font-medium">Your answer: </span>
                        <span className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                          {question.options[userAnswer] || 'No answer selected'}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm">
                          <span className="font-medium">Correct answer: </span>
                          <span className="text-green-600">
                            {question.options[question.correct]}
                          </span>
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded">
                      <BookOpen className="inline w-4 h-4 mr-1" />
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={resetQuiz}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-5 h-5" />
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-800">React.js Knowledge Quiz</h1>
          <div className="bg-blue-100 px-4 py-2 rounded-lg">
            <span className="text-blue-800 font-semibold">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {questions[currentQuestion].question}
        </h2>

        <div className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full text-left p-4 rounded-lg border-2 transition duration-200 ${
                selectedAnswers[currentQuestion] === index
                  ? 'border-blue-500 bg-blue-50 text-blue-800'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedAnswers[currentQuestion] === index
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}>
                  {selectedAnswers[currentQuestion] === index && (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={prevQuestion}
          disabled={currentQuestion === 0}
          className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <button
          onClick={nextQuestion}
          disabled={selectedAnswers[currentQuestion] === undefined}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          💡 <strong>Tip:</strong> This interactive questionnaire is built with React hooks (useState) 
          and demonstrates React's component-based architecture, state management, and dynamic UI updates!
        </p>
      </div>
    </div>
  );
};

export default ReactQuestionnaire;
