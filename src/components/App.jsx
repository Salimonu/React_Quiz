import Header from './Header';
import Error from './Error';
import Loader from './Loader';
import Body from './Body';
import StartScreen from './StartScreen';
import Questions from './Questions';
import NextButton from './NextButton';
import Progress from './Progress';
import FinishScreen from './FinishScreen';
import Footer from './Footer';
import Timer from './Timer';
import { useQuiz } from '../hooks/useQuiz';

export default function App() {
  const { questions, status, index } = useQuiz();

  return (
    <div className="app">
      <Header />
      <Body className="main">
        {status === 'loading' && <Loader />}
        {status === 'error' && <Error />}
        {status === 'ready' && <StartScreen />}
        {status === 'active' && (
          <>
            <Progress />
            <Questions question={questions[index]} />

            <Footer>
              <Timer />
              <NextButton />
            </Footer>
          </>
        )}
        {status === 'finished' && (
          <>
            <FinishScreen />
            <NextButton />
          </>
        )}
      </Body>
    </div>
  );
}
