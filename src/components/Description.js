import product from '../product';

function Description() {
  return (
    <p className="product-description" style={{ 
      color: '#34495e',
      lineHeight: '1.6',
      fontSize: '1rem',
      marginBottom: '1.5rem'
    }}>
      {product.description}
    </p>
  );
}

export default Description;