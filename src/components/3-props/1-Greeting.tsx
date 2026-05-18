type GreetingProps = {
  name: string;
  alamat?: string;
};

const Greeting = ({ name, alamat }: GreetingProps) => {
  return (
    <div className="box">
      <h1>
        Hello, {name}, {alamat}
      </h1>
    </div>
  );
};

export default Greeting;
