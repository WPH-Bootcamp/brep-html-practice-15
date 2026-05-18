type BoxProps = {
  title: string;
};

const Box = ({ title }: BoxProps) => {
  return (
    <div className="box">
      <h1>2. Functional Component</h1>
      <p>{title}</p>
    </div>
  );
};

export default Box;
