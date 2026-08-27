import'./imagerow.css';

function ImageRow() {
  return (
    <div className="container">
      <div className="image-box">
        <img src="/img/images.jpg" alt="Image 1" />
      </div>
      <div className="image-box">
        <img src="/img/images.jpg" alt="Image 2" />
      </div>
      <div className="image-box">
        <img src="/img/images.jpg" alt="Image 3" />
      </div>
    </div>
  );
}

export default ImageRow;