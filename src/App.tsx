import { useState, useEffect } from "react"
import "./App.scss"

function App() {
  const [countdownTime, setCountdownTime] = useState({
    day: 8,
    hour: 23,
    minutes: 55,
    seconds: 5,
  })

  const [spinField, setSpinField] = useState<string | null>(null)

  useEffect(() => {
        const interval = setInterval(() => {
            setCountdownTime((prev) => {
                let { day, hour, minutes, seconds } = prev
                let changed = "seconds"

                if (seconds > 0) {
                seconds--
                changed = "seconds"
                } else {
                seconds = 59
                if (minutes > 0) {
                    minutes--
                    changed = "minutes"
                } else {
                    minutes = 59
                    if (hour > 0) {
                    hour--
                    changed = "hour"
                    } else {
                    hour = 23
                    if (day > 0) {
                        day--
                        changed = "day"
                    }
                    }
                }
                }

                setSpinField(changed)
                return { day, hour, minutes, seconds }
            })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <article className="main">
      <h1>WE'RE LAUNCHING SOON</h1>
      <div className="countdown">
        <section className="countdown__box">
          <div className="content">
            <p>{countdownTime.day}</p>
            <div
              className={`spinner ${spinField === "day" ? "spin" : ""}`}
            ></div>
          </div>
          <h2 className="title">DAYS</h2>
        </section>

        <section className="countdown__box">
          <div className="content">
            <p>{countdownTime.hour}</p>
            <div
              className={`spinner ${spinField === "hour" ? "spin" : ""}`}
            ></div>
          </div>
          <h2 className="title">HOURS</h2>
        </section>

        <section className="countdown__box">
          <div className="content">
            <p>{countdownTime.minutes}</p>
            <div
              className={`spinner ${spinField === "minutes" ? "spin" : ""}`}
            ></div>
          </div>
          <h2 className="title">MINUTES</h2>
        </section>

        <section className="countdown__box">
          <div className="content">
            <p>{countdownTime.seconds}</p>
            <div
              className={`spinner ${spinField === "seconds" ? "spin" : ""}`}
            ></div>
          </div>
          <h2 className="title">SECONDS</h2>
        </section>
      </div>
      <div className="social-media"> 
            <a href="#"> 
                <img src="/images/icon-facebook.svg" alt="Facebook" title='Facebook' /> 
            </a> 
            <a href="#"> 
                <img src="/images/icon-pinterest.svg" alt="Pinterest" title='Pinterest' /> 
            </a> 
            <a href="#"> 
                <img src="/images/icon-instagram.svg" alt="Instagram" title='Instagram' /> 
            </a> 
        </div>
    </article>
  )
}

export default App
