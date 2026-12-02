import { PrecisionKey } from "@/components/PrecisionPublicHeader";
import { PhaseFivePage, publicPageMetadata } from "@/components/PhaseFivePage";
import "./phase-five.css";

export const metadata = publicPageMetadata(
  "life-after-school",
  "Life After School | Where Do You Start?",
  "Picture your Ideal Tuesday, find what your life could cost and try one small move before your next big decision.",
);

export default function Page() {
  return (
    <PhaseFivePage slug="life-after-school" design="guide" metadata={metadata}>
  <main id="main" tabIndex={-1}>
    <section className="phase5-hero guide-hero">
      <div className="wrap hero-grid">
        <div><p className="eyebrow"><span className="mark"></span>Life after school</p><h1>Not sure where<br className="wide-break" /> to start?<span>Start here.</span></h1><p className="lead">You don&apos;t need your whole life figured out. Start with the question that&apos;s on your mind right now, and make one useful move.</p><p className="hero-caption">Five real questions. Practical things you can do today.</p>
        </div>
        <aside aria-label="Choose a question" className="housing question-housing"><span className="shell-face" aria-hidden="true"></span>
          <div className="cap whitecap"><span className="recess"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"></path></svg></span>What&apos;s on your mind?<span aria-hidden="true" className="stripes"><i></i><i></i><i></i><i></i></span>
          </div>
          <nav aria-label="Jump to a question" className="insert"><a className="question-key" href="#direction" style={{"--accent": "var(--blue)"}}><span className="recess qicon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"></path></svg></span><span>I have no idea what I want to do.</span><span className="q-arrow"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"></path></svg></span></a><a className="question-key" href="#choices" style={{"--accent": "var(--yellow)"}}><span className="recess qicon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="6" cy="5" r="2"></circle><circle cx="6" cy="19" r="2"></circle><circle cx="18" cy="7" r="2"></circle><path d="M6 7v10M18 9c0 5-4 6-12 6"></path></svg></span><span>I’m worried about making the wrong choice.</span><span className="q-arrow"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"></path></svg></span></a><a className="question-key" href="#money" style={{"--accent": "var(--purple)"}}><span className="recess qicon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 6h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2V6Zm0 0 14-3v3M21 11h-6v4h6"></path></svg></span><span>I don’t know how much money I’ll need.</span><span className="q-arrow"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"></path></svg></span></a><a className="question-key" href="#uni" style={{"--accent": "var(--mint)"}}><span className="recess qicon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"></path></svg></span><span>I’m thinking about university.</span><span className="q-arrow"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"></path></svg></span></a><a className="question-key" href="#ahead" style={{"--accent": "var(--pink)"}}><span className="recess qicon"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="m13 2-9 12h7l-1 8 10-12h-8l1-8Z"></path></svg></span><span>I want to get ahead, but don’t know how.</span><span className="q-arrow"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"></path></svg></span></a>
          </nav>
        </aside>
      </div>
    </section>
    <section className="wrap section guide-list" id="questions">
      <div className="heading">
        <div><p className="eyebrow"><span className="mark" style={{"background": "var(--blue)"}}></span>Find your next move</p><h2>One question at a time.</h2>
        </div><p>Read the one that matters to you. You don&apos;t need to go through them in order.</p>
      </div>
      <article className="housing guide-card" id="direction" style={{"--face": "var(--blue)"}} tabIndex={-1}><span className="shell-face" aria-hidden="true"></span>
        <header className="cap whitecap"><span className="recess"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"></path></svg></span><span className="guide-num">01</span><h2>I have no idea what I want to do.</h2><span aria-hidden="true" className="stripes"><i></i><i></i><i></i><i></i></span>
        </header>
        <div className="insert">
          <div className="guide-grid">
            <div className="guide-copy"><h3>Start with your days, not a job title.</h3><p>Think about an ordinary Tuesday in a life you would actually enjoy. Where are you? Who are you around? Are you working with your hands, solving problems, making things or talking to people? You can explore a direction before committing to it.</p>
              <div className="example"><strong>For example</strong><p>More time outdoors. Solving practical problems. Working with a small team. Less time sitting at a desk.</p>
              </div>
            </div>
            <div className="action-panel"><p className="eyebrow"><span className="mark"></span>Try this today</p>
              <ol>
                <li><span className="step-num">1</span><span>Write down three things you want more of in your day.</span>
                </li>
                <li><span className="step-num">2</span><span>Write down one thing you would rather avoid.</span>
                </li>
                <li><span className="step-num">3</span><span>Find one kind of work or activity that could give you more of the first three.</span>
                </li>
              </ol><p className="action-note">You now have something specific to explore, rather than a blank page.</p>
            </div>
          </div>
          <div className="tool-row"><p>Explore your direction with the free Tuesday Type beta.</p><PrecisionKey hero label="Find your Tuesday Type" href="/tuesday-type" tone="blue" icon="right" style={{ "--face": "var(--blue)", color: "var(--white)" }} className="phase5-cta" />
          </div>
        </div>
      </article>
      <article className="housing guide-card" id="choices" style={{"--face": "var(--yellow)"}} tabIndex={-1}><span className="shell-face" aria-hidden="true"></span>
        <header className="cap"><span className="recess"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="6" cy="5" r="2"></circle><circle cx="6" cy="19" r="2"></circle><circle cx="18" cy="7" r="2"></circle><path d="M6 7v10M18 9c0 5-4 6-12 6"></path></svg></span><span className="guide-num">02</span><h2>I’m worried about making the wrong choice.</h2><span aria-hidden="true" className="stripes"><i></i><i></i><i></i><i></i></span>
        </header>
        <div className="insert">
          <div className="guide-grid">
            <div className="guide-copy"><h3>Test the day before you commit to the years.</h3><p>A job title or course description doesn&apos;t tell you what your actual days will feel like. Compare the options you&apos;re considering by getting closer to the real experience, not just reading about it.</p>
              <div className="example"><strong>For example</strong><p>Curious about design? Try making a poster for a real event. Ask a designer which parts of their week are creative and which are admin.</p>
              </div>
            </div>
            <div className="action-panel"><p className="eyebrow"><span className="mark"></span>Try this today</p>
              <ol>
                <li><span className="step-num">1</span><span>Choose one path you are curious about.</span>
                </li>
                <li><span className="step-num">2</span><span>Ask someone doing it what a normal day looks like, or try a small project or introductory session.</span>
                </li>
                <li><span className="step-num">3</span><span>Write down what surprised you, what you enjoyed and what you would want to try next.</span>
                </li>
              </ol><p className="action-note">If you are under 18, involve a trusted adult when arranging to meet someone or visit a workplace.</p>
            </div>
          </div>
          <div className="no-tool"><span className="mark"></span><p>No tool needed. Start with the action above.</p>
          </div>
        </div>
      </article>
      <article className="housing guide-card" id="money" style={{"--face": "var(--purple)"}} tabIndex={-1}><span className="shell-face" aria-hidden="true"></span>
        <header className="cap whitecap"><span className="recess"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 6h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2V6Zm0 0 14-3v3M21 11h-6v4h6"></path></svg></span><span className="guide-num">03</span><h2>I don’t know how much money I’ll need.</h2><span aria-hidden="true" className="stripes"><i></i><i></i><i></i><i></i></span>
        </header>
        <div className="insert">
          <div className="guide-grid">
            <div className="guide-copy"><h3>The salary you want means more when you know what it needs to cover.</h3><p>Start with the life you would like to afford. Think about housing, food, transport, having fun, travel and money to put aside. A first estimate doesn&apos;t have to be perfect. It gives you a useful number to work with.</p>
              <div className="example"><strong>For example</strong><p>Would sharing a place rather than living alone give you more room in your budget for travel or savings?</p>
              </div>
            </div>
            <div className="action-panel"><p className="eyebrow"><span className="mark"></span>Try this today</p>
              <ol>
                <li><span className="step-num">1</span><span>Look up a realistic rent for a place you might live.</span>
                </li>
                <li><span className="step-num">2</span><span>List your other weekly, monthly and yearly expenses.</span>
                </li>
                <li><span className="step-num">3</span><span>Estimate what you would need to earn before tax, then compare what changes if you adjust one expense.</span>
                </li>
              </ol><p className="action-note">Use your own estimates. The calculator is a starting point, not a promise about future prices or income.</p>
            </div>
          </div>
          <div className="tool-row"><p>Use the free Your Number calculator to add up your expenses and estimate the income required.</p><PrecisionKey hero label="Work out your number" href="/your-number" tone="purple" icon="right" className="phase5-cta" />
          </div>
        </div>
      </article>
      <article className="housing guide-card" id="uni" style={{"--face": "var(--mint)"}} tabIndex={-1}><span className="shell-face" aria-hidden="true"></span>
        <header className="cap"><span className="recess"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"></path></svg></span><span className="guide-num">04</span><h2>I’m thinking about university.</h2><span aria-hidden="true" className="stripes"><i></i><i></i><i></i><i></i></span>
        </header>
        <div className="insert">
          <div className="guide-grid">
            <div className="guide-copy"><h3>Choose the pathway, not just the qualification.</h3><p>University might be the right move for you. So might TAFE, an apprenticeship, work or more time to explore. Start with what you want to learn or do, then compare the different ways of getting there.</p>
              <div className="example"><strong>For example</strong><p>Compare two pathways side by side: what they cost, how long they take, what you get to learn and what they let you do afterwards.</p>
              </div>
            </div>
            <div className="action-panel"><p className="eyebrow"><span className="mark"></span>Try this today</p>
              <ol>
                <li><span className="step-num">1</span><span>Find the actual course fees, entry requirements and key deadlines.</span>
                </li>
                <li><span className="step-num">2</span><span>Find out whether a qualification is necessary for the work you want, and compare other ways in.</span>
                </li>
                <li><span className="step-num">3</span><span>If you may use a HELP loan, explore possible repayments and check what happens if you change direction.</span>
                </li>
              </ol><p className="action-note">Check current course information and census dates with your provider before enrolling. Estimates are not financial advice.</p>
            </div>
          </div>
          <div className="tool-row"><p>The free HECS Debt Calculator helps you explore how income and life changes could affect your repayments.</p><PrecisionKey hero label="Explore HECS repayments" href="/hecs-debt-calculator" tone="mint" icon="right" className="phase5-cta" />
          </div>
        </div>
      </article>
      <article className="housing guide-card" id="ahead" style={{"--face": "var(--pink)"}} tabIndex={-1}><span className="shell-face" aria-hidden="true"></span>
        <header className="cap"><span className="recess"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="m13 2-9 12h7l-1 8 10-12h-8l1-8Z"></path></svg></span><span className="guide-num">05</span><h2>I want to get ahead, but don’t know how.</h2><span aria-hidden="true" className="stripes"><i></i><i></i><i></i><i></i></span>
        </header>
        <div className="insert">
          <div className="guide-grid">
            <div className="guide-copy"><h3>Build something you can point to.</h3><p>You don&apos;t have to wait until you know your future job to develop useful skills. Choose something small enough to finish, put it into practice and learn from the result. Real experiences can tell you more than another week of thinking.</p>
              <div className="example"><strong>For example</strong><p>Want to get better at communicating? Explain something you know in a one-minute video. Watch it back, improve it and try again.</p>
              </div>
            </div>
            <div className="action-panel"><p className="eyebrow"><span className="mark"></span>Try this today</p>
              <ol>
                <li><span className="step-num">1</span><span>Pick one skill you would like to get better at.</span>
                </li>
                <li><span className="step-num">2</span><span>Choose a small project that uses it and give yourself a week to finish.</span>
                </li>
                <li><span className="step-num">3</span><span>Ask someone you trust for feedback. Record what you learnt and choose your next move.</span>
                </li>
              </ol><p className="action-note">Keep a simple record of what you did. Over time, you will have evidence of what you can do and what you enjoy.</p>
            </div>
          </div>
          <div className="no-tool"><span className="mark"></span><p>No tool needed. Start with the action above.</p>
          </div>
        </div>
      </article>
      <div className="back-row"><a className="quiet" href="#main">Back to the questions <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 20V4m-6 6 6-6 6 6"></path></svg></a>
      </div>
    </section>
    <section className="closing">
      <div className="wrap closing-inner">
        <div><h2>Your future gets clearer<br />when you start building it.<span> Make a move.</span></h2><p>Try something. Notice what you learn. Use that to choose what comes next.</p>
        </div>
        <div className="hero-actions"><PrecisionKey hero label="Explore the tools" href="/#modules" tone="mint" icon="right" className="phase5-cta" /><a className="quiet" href="/about">Why All That&apos;s Next exists <span className="arrow">↗</span></a>
        </div>
      </div>
    </section>
  </main>
    </PhaseFivePage>
  );
}
