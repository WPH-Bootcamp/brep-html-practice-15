type CardProps = {
  title: string;
};

export default function Card({ title }: CardProps) {
  return (
    <div className="box">
      <h1>2. Functional Component</h1>
      <h2>{title}</h2>
    </div>
  );
}
