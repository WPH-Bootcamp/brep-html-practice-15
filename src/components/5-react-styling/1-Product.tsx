type ProductProps = {
  productName: string;
  desc: string;
  price: number;
};

const Product = ({ productName, desc, price }: ProductProps) => {
  return (
    <div
      className="box"
      style={{
        backgroundColor: 'yellow',
        fontFamily: 'arial',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
      }}
    >
      <h2>{productName}</h2>
      <p
        style={{
          backgroundColor: 'black',
          color: 'white',
          width: '100%',
          textAlign: 'center',
          paddingBlock: '20px',
        }}
      >
        {desc}
      </p>
      <p style={{ color: 'red', fontSize: '20px' }}>{price}</p>
    </div>
  );
};
export default Product;
