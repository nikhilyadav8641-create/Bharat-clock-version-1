
import ClockHeading from './component/clockHeading'
import ClockSlogan from './component/clockSlogan'
import CurrentTime from './component/currentTime'
import "bootstrap/dist/css/bootstrap.min.css"
import './App.css'

function App() {
  return <center>
    <ClockHeading></ClockHeading>
    <ClockSlogan></ClockSlogan>
    <CurrentTime></CurrentTime>
  </center>
}

export default App
