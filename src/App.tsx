import './App.css';
import { Biodata, Information } from './components/1-jsx-rules';
import { Card, Box } from './components/2-functional-component';
import { Greeting } from './components/3-props';

function App() {
  return (
    <div>
      <h1>Class 15 - React Dasar Part 1</h1>

      {/* 3. JSX Rules */}
      <Biodata />
      <Information />

      {/* 4. Functional Components */}
      <Card title="Belajar Functional Component" />
      <Card title="Belajar Javascript" />
      <Box title="Belajar Functional Arrow Function" />

      {/* 5. Props */}
      <h1>3. Props</h1>
      <Greeting name="Ucup" alamat="Jl Untung Jawa" />
      <Greeting name="Renday" />
    </div>
  );
}

export default App;
