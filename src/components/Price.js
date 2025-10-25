import product from '../product';

function Price() {
  return (
    <div className="product-price" style={{ 
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#e74c3c',
      margin: '1rem 0'
    }}>
      ${product.price}
      <span style={{ 
        fontSize: '1rem',
        color: '#7f8c8d',
        marginLeft: '0.5rem'
      }}>
        (Free Shipping)
      </span>
    </div>
  );
}

export default Price;