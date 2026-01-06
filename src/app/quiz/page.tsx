import Link from 'next/link'
import Quiz from './Quiz'

export default function QuizPage() {
  return (
    <div className="quiz-wrapper">
      <Link href="/" className="quiz-header">
        <span className="small">store</span>
        <span className="big">SJEF</span>
      </Link>
      <main className="quiz-page">
        <h1>Er du storesjef, mellomsjef eller lillesjef?</h1>
        <p>Svar på 5 spørsmål og finn ut hva slags sjef du egentlig er!</p>
        <Quiz />
      </main>
    </div>
  )
}
