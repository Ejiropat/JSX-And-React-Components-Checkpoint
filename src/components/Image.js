import product from '../product';

function Image() {
  return (
    <div className="product-image" style={{ 
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      marginBottom: '1.5rem'
    }}>
      <img 
        src={product.image} 
        alt={product.name}
        style={{
          width: '100%',
          height: '250px',
          objectFit: 'cover',
          transition: 'transform 0.3s ease'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      />
    </div>
  );
}

export default Image;