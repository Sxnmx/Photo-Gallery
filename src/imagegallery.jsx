import "./ImageGallery.css";


function ImageGallery() {
    return (
        <div className="gallery-container">
            <h1>Beautiful Image Gallery</h1>

            <div className="gallery">
                <img src="/img/wh.jpg" alt="Download" />
                <img src="/img/images.jpg" alt="Fitbit" />
                <img src="/img/havit.jpg" alt="Galaxy" />
                <img src="/img/wh.jpg" alt="Download" />
                <img src="/img/havit.jpg" alt="Dw" />
                <img src="/img/images.jpg" alt="Galaxy" />
                <img src="/img/havit.jpg" alt="Havit" />
                <img src="/img/wh.jpg" alt="Fitbit" />
                <img src="/img/images.jpg" alt="Galaxy" />
            </div>
        </div>
    );
}

export default ImageGallery;