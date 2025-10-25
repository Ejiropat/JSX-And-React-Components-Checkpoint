import product from '../product';

function Name() {
  return (
    <h2 className="product-name" style={{ 
      color: '#2c3e50', 
      fontWeight: 'bold',
      fontSize: '1.8rem',
      marginBottom: '0.5rem'
    }}>
      {product.name}
    </h2>
  );
}

export default Name;