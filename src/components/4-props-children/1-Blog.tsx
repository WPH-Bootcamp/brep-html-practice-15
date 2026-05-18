import type React from 'react';

type BlogProps = {
  children: React.ReactNode;
  desc: string;
};

function Blog({ children, desc }: BlogProps) {
  return (
    <div className="box">
      {children}
      <p>{desc}</p>
    </div>
  );
}

export default Blog;
