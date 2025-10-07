import backgroundImage from './assets/6073424.jpg'
import TodoContainer from './components/TodoContainer';

function App() {
  return <>
    <div className='h-screen flex items-center justify-center bg-cover filter brightness-80' style={{ backgroundImage: `url(${backgroundImage})` }}>
      <TodoContainer />
    </div>
  </>;
}

export default App;
