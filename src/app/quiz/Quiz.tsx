'use client'

import { useState, useMemo } from 'react'
import './quiz.css'

type SjefType = 'storesjef' | 'mellomsjef' | 'lillesjef'

interface Answer {
  text: string
  type: SjefType
}

interface Question {
  question: string
  answers: Answer[]
}

const questions: Question[] = [
  {
    question: 'Du får en e-post merket med "Haster".',
    answers: [
      { text: 'Leser den med én gang.', type: 'lillesjef' },
      { text: 'Sender den videre til noen som kan ta seg av det med det samme.', type: 'mellomsjef' },
      { text: 'Du ber eposten om å roe seg ned, slik at den slutter å haste.', type: 'storesjef' },
    ],
  },
  {
    question: 'En kunde har tatt med to paller med gods som skulle vært identiske og påstår de har ulik vekt.',
    answers: [
      { text: 'Jeg veier pallene på nytt, og rydder opp i ulikheten.', type: 'lillesjef' },
      { text: 'Jeg får terminalarbeiderene til å veie pallene mens jeg gjennomgår alle fraktdokumentene grundig.', type: 'mellomsjef' },
      { text: 'Jeg løfter begge pallene - de veier det samme.', type: 'storesjef' },
    ],
  },
  {
    question: 'Et viktig møte startet for 45 minutter siden, men du har fortsatt ikke ankommet.',
    answers: [
      { text: 'Jeg løper til møterommet og beklager på det sterkeste at jeg er for sen.', type: 'lillesjef' },
      { text: 'Jeg sender min nestleder for å representere meg i møtet.', type: 'mellomsjef' },
      { text: 'Jeg ankommer. De andre møtedeltakerne sier unnskyld for at de var 45 minutter for tidlige.', type: 'storesjef' },
    ],
  },
  {
    question: 'Du har spist et godt måltid på restaurant, men er ikke helt fornøyd med servicen.',
    answers: [
      { text: 'Du tipser uansett 10%. Alle kan ha en dårlig dag.', type: 'lillesjef' },
      { text: 'Du gir aldri tips, det er en prinsippsak. I Norge skal alle få god nok lønn til å leve godt.', type: 'mellomsjef' },
      { text: 'Kjøkkensjefen kommer ut og gir deg 15% tips.', type: 'storesjef' },
    ],
  },
  {
    question: 'Du må krysse over veien, men det er fryktelig mye trafikk.',
    answers: [
      { text: 'Du ser begge veier før du løper over veien.', type: 'lillesjef' },
      { text: 'Du stopper trafikken slik at det vil være trygt å krysse over.', type: 'mellomsjef' },
      { text: 'Du humrer til deg selv, mens selve veien flytter seg til den andre siden av deg.', type: 'storesjef' },
    ],
  },
]

const results: Record<SjefType, { title: string; description: string; emoji: string }> = {
  storesjef: {
    title: 'STORESJEF',
    description: 'Hvis du kommer for sent til toget, snur toget for å hente deg. Du skrur ikke på lyset, du skrur av mørket. Hvis du leser en bok, blir boka smartere. Du trenger ikke tilpasse deg verden - verden vil tilpasse seg til deg.',
    emoji: '👑',
  },
  mellomsjef: {
    title: 'mellomsjef',
    description: 'Du har lært kunsten å delegere og vet at en god leder ikke gjør alt selv. Du holder fast ved dine prinsipper, og sørger for at ting blir gjort - bare ikke nødvendigvis av deg.',
    emoji: '📋',
  },
  lillesjef: {
    title: 'lillesjef',
    description: 'Du er hands-on, engasjert og tar ansvar. Når noe må gjøres riktig, gjør du det selv. Du er den som holder hjulene i gang og sørger for at alt fungerer som det skal.',
    emoji: '🔧',
  },
}

function shuffleAnswers(answers: Answer[]): Answer[] {
  const storesjef = answers.find((a) => a.type === 'storesjef')!
  const others = answers.filter((a) => a.type !== 'storesjef')
  // Randomly swap the first two answers
  if (Math.random() > 0.5) {
    ;[others[0], others[1]] = [others[1], others[0]]
  }
  return [...others, storesjef]
}

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<SjefType[]>([])
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const shuffledQuestions = useMemo(() => {
    return questions.map((q) => ({
      ...q,
      answers: shuffleAnswers(q.answers),
    }))
  }, [])

  const handleAnswer = (type: SjefType, index: number) => {
    setSelectedAnswer(index)

    setTimeout(() => {
      const newAnswers = [...answers, type]
      setAnswers(newAnswers)

      if (currentQuestion < shuffledQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
      } else {
        setShowResult(true)
      }
    }, 300)
  }

  const calculateResult = (): SjefType => {
    const counts: Record<SjefType, number> = {
      storesjef: 0,
      mellomsjef: 0,
      lillesjef: 0,
    }

    answers.forEach((type) => {
      counts[type]++
    })

    return Object.entries(counts).reduce((a, b) => (b[1] > a[1] ? b : a))[0] as SjefType
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
    setSelectedAnswer(null)
  }

  if (showResult) {
    const resultType = calculateResult()
    const result = results[resultType]

    return (
      <div className="quiz-container">
        <div className="quiz-result">
          <span className="result-emoji">{result.emoji}</span>
          <h2>Du er en {result.title}!</h2>
          <p>{result.description}</p>
          <button onClick={resetQuiz} className="quiz-button restart">
            Ta quizen på nytt
          </button>
        </div>
      </div>
    )
  }

  const question = shuffledQuestions[currentQuestion]

  return (
    <div className="quiz-container">
      <div className="quiz-progress">
        <div className="progress-text">
          Spørsmål {currentQuestion + 1} av {shuffledQuestions.length}
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentQuestion + 1) / shuffledQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="quiz-question">
        <h2>{question.question}</h2>
      </div>

      <div className="quiz-answers">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(answer.type, index)}
            className={`quiz-answer ${selectedAnswer === index ? 'selected' : ''}`}
            disabled={selectedAnswer !== null}
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  )
}
