import './App.css';
import { Biodata, Information } from './components/1-jsx-rules';
import { Card, Box } from './components/2-functional-component';
import { Greeting } from './components/3-props';
import { Blog } from './components/4-props-children';
import { Product } from './components/5-react-styling';
import { Parent } from './components/6-prop-drilling';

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

      {/* 6. Props : Children */}
      <h1>4. Props : Children</h1>
      <Blog desc="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facilis similique laudantium unde saepe quos tempora! Natus eveniet fugiat quia voluptatem odit, error quas eum beatae, animi neque cum quisquam nulla?">
        <h1>Belajar Typescript</h1>
      </Blog>
      <Blog desc="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facilis similique laudantium unde saepe quos tempora! Natus eveniet fugiat quia voluptatem odit, error quas eum beatae, animi neque cum quisquam nulla?">
        <h1>Belajar Javascript</h1>
      </Blog>

      {/* 7. React Styling */}
      <h1>5. React Styling</h1>
      <Product
        productName="Computer"
        desc="teks bebas dulu deh"
        price={10_000_000}
      />
      <Product
        productName="Laptop"
        desc="teks bebas dulu deh"
        price={20_000_000}
      />

      {/* 8. Props Drilling */}
      <h1>6. Props Drilling</h1>
      <Parent name={'ucup'} />
    </div>
  );
}

export default App;
