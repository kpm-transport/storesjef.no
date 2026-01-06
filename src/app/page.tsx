import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="small">store</span>
            <span className="big">SJEF</span> 
          </h1>
        </div>
      </header>

      <section className="section section-what">
        <div className="container">
          <span className="section-label">Hva er egentlig dette?</span>
          <h2>Noen sjefer er <em>større</em> enn andre</h2>
          <p>
            En storesjef finnes kun i noen ytterst få selskaper i Norge, og er ellers
            kun å finne i store internasjonale selskaper som IBM, Mercedes-Benz og Disney.
          </p>
          <p>
            Det finnes imidlertid et lite transportselskap på Klepp Stasjon som bestyres
            av en storesjef; nemlig <a href="https://kpmtransport.no">KPM Transport AS</a>.
          </p>
        </div>
        <br></br>
        <div className="container">
          <Image
            src="/1.png"
            alt="Storesjefen selv"
            width={552}
            height={408}
            className="storesjef-image"
          />
        </div>
      </section>

      <section className="section section-cta">
        <div className="container">
          <span className="section-label"><em>Quiz</em></span>
          <h2>Hvilken type sjef er du?</h2>
          <p>Ta vår høyst vitenskapelige quiz og finn ut om du kvalifiserer som storesjef.</p>
          <br></br>
          <Link href="/quiz" className="cta-button">
            Ta quizen
          </Link>
        </div>
      </section>

      <section className="section section-contact">
        <span className="section-label">Hvor finner jeg en storesjef?</span>
        <h2>Ta kontakt!</h2>
        <p className="contact-intro">Det er mulig å ta kontakt med selveste storesjefen via epost, men det finnes selvfølgelig ingen garanti for at du får svar.</p>
        <br></br>
        <a href="mailto:kurt@storesjef.no" className="contact-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          kurt@storesjef.no
        </a>
      </section>

      <footer className="footer">
        <span>
          Fintenkt og utviklet av{' '}
          <a href="https://lemonsaur.us" className="rainbow-link">Lemonsaurus</a>
          {' '}på vegne av{' '}
          <a href="https://kpmtransport.no" className="footer-logo-link">
            <Image
              src="/kpm_logo.png"
              alt="KPM Transport"
              width={91}
              height={35}
              className="footer-logo"
            />
          </a>
        </span>
      </footer>
    </div>
  )
}
