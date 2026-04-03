import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    timerLimitInMinutes: 25,
    timeElapsedInSeconds: 0,
    isTimerRunning: false,
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  onClickStartOrPause = () => {
    const {timerLimitInMinutes, timeElapsedInSeconds, isTimerRunning} =
      this.state

    const isTimerCompleted = timeElapsedInSeconds === timerLimitInMinutes * 60

    if (isTimerCompleted) {
      this.setState({timeElapsedInSeconds: 0})
    }

    if (isTimerRunning) {
      clearInterval(this.intervalId)
    } else {
      this.intervalId = setInterval(this.incrementTimeElapsed, 1000)
    }

    this.setState(prevState => ({isTimerRunning: !prevState.isTimerRunning}))
  }

  incrementTimeElapsed = () => {
    const {timerLimitInMinutes, timeElapsedInSeconds} = this.state
    const isTimerCompleted = timeElapsedInSeconds === timerLimitInMinutes * 60

    if (isTimerCompleted) {
      clearInterval(this.intervalId)
      this.setState({isTimerRunning: false})
    } else {
      this.setState(prevState => ({
        timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
      }))
    }
  }

  onClickReset = () => {
    clearInterval(this.intervalId)
    this.setState({
      timerLimitInMinutes: 25,
      timeElapsedInSeconds: 0,
      isTimerRunning: false,
    })
  }

  onClickDecrease = () => {
    const {timerLimitInMinutes} = this.state
    if (timerLimitInMinutes > 1) {
      this.setState(prevState => ({
        timerLimitInMinutes: prevState.timerLimitInMinutes - 1,
      }))
    }
  }

  onClickIncrease = () => {
    this.setState(prevState => ({
      timerLimitInMinutes: prevState.timerLimitInMinutes + 1,
    }))
  }

  getElapsedSecondsInTimeFormat = () => {
    const {timerLimitInMinutes, timeElapsedInSeconds} = this.state
    const totalRemainingSeconds =
      timerLimitInMinutes * 60 - timeElapsedInSeconds
    const minutes = Math.floor(totalRemainingSeconds / 60)
    const seconds = Math.floor(totalRemainingSeconds % 60)
    const stringifiedMinutes = minutes > 9 ? minutes : `0${minutes}`
    const stringifiedSeconds = seconds > 9 ? seconds : `0${seconds}`
    return `${stringifiedMinutes}:${stringifiedSeconds}`
  }

  render() {
    const {timerLimitInMinutes, isTimerRunning} = this.state
    const labelText = isTimerRunning ? 'Running' : 'Paused'
    const startOrPauseImgUrl = isTimerRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
    const startOrPauseAltText = isTimerRunning ? 'pause icon' : 'play icon'

    return (
      <div className="app-container">
        <h1 className="heading">Digital Timer</h1>
        <div className="digital-timer-container">
          <div className="timer-display-container">
            <div className="elapsed-time-container">
              <h1 className="elapsed-time">
                {this.getElapsedSecondsInTimeFormat()}
              </h1>
              <p className="timer-state">{labelText}</p>
            </div>
          </div>

          <div className="controls-container">
            <div className="start-reset-container">
              <button
                className="start-pause-btn"
                onClick={this.onClickStartOrPause}
                type="button"
              >
                <img
                  src={startOrPauseImgUrl}
                  alt={startOrPauseAltText}
                  className="btn-icon"
                />
                <p className="btn-text">{isTimerRunning ? 'Pause' : 'Start'}</p>
              </button>
              <button
                className="reset-btn"
                onClick={this.onClickReset}
                type="button"
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="btn-icon"
                />
                <p className="btn-text">Reset</p>
              </button>
            </div>

            <p className="set-timer-heading">Set Timer limit</p>

            <div className="timer-limit-container">
              <button
                className="limit-btn"
                onClick={this.onClickDecrease}
                disabled={isTimerRunning}
                type="button"
              >
                -
              </button>
              <div className="limit-value-container">
                <p className="limit-value">{timerLimitInMinutes}</p>
              </div>
              <button
                className="limit-btn"
                onClick={this.onClickIncrease}
                disabled={isTimerRunning}
                type="button"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
