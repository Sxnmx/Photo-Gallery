import "./Gallery.css"

function Gallery () {

    return (

        <>
         <div className="container">



        <div className="header">

            <h1>📸 My Image Gallery</h1>

            <p>
                Explore beautiful moments captured in pictures
            </p>

        </div>


       

        <div className="gallery">


           

            <div className="card">

                <div className="image-container">

                    <img
                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                        alt="Beautiful Mountain"
                    />

                </div>


                <div className="content">

                    <h2>🏔️ Mountain</h2>

                    <p>
                        A beautiful mountain landscape
                        surrounded by nature.
                    </p>

                    <a
                        href="#"
                        className="button"
                    >
                        View Image
                    </a>

                </div>

            </div>


    

            <div className="card">

                <div className="image-container">

                    <img
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
                    />

                </div>


                <div className="content">

                    <h2>🏖️ Beach</h2>

                    <p>
                        Enjoy the beautiful blue ocean
                        and peaceful beach.
                    </p>

                    <a
                        href="#"
                        className="button"
                    >
                        View Image
                    </a>

                </div>

            </div>


            

            <div className="card">

                <div className="image-container">

                    <img
                        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80"
                    />

                </div>


                <div className="content">

                    <h2>🌲 Forest</h2>

                    <p>
                        A peaceful green forest
                        surrounded by trees.
                    </p>

                    <a
                        href="#"
                        className="button"
                    >
                        View Image
                    </a>

                </div>

            </div>


        

            <div className="card">

                <div className="image-container">

                    <img
                        src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=80"
                       
                    />

                </div>


                <div className="content">

                    <h2>🌅 Sunset</h2>

                    <p>
                        A beautiful sunset over
                        the natural landscape.
                    </p>

                    <a
                        href="#"
                        className="button"
                    >
                        View Image
                    </a>

                </div>

            </div>




            <div className="card">

                <div className="image-container">

                    <img
                        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
                        alt="Beautiful Landscape"
                    />

                </div>


                <div className="content">

                    <h2>🌄 Landscape</h2>

                    <p>
                        A beautiful landscape
                        surrounded by nature.
                    </p>

                    <a
                        href="#"
                        className="button"
                    >
                        View Image
                    </a>

                </div>

            </div>



            <div className="card">

                <div className="image-container">

                    <img
                        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80"
                        alt="Beautiful Lake"
                    />

                </div>


                <div className="content">

                    <h2>🏞️ Lake</h2>

                    <p>
                        Calm water surrounded by
                        beautiful mountains.
                    </p>

                    <a
                        href="#"
                        className="button"
                    >
                        View Image
                    </a>

                </div>

            </div>


        </div>



        <footer>

            <p>
                © 2026 My Beautiful Image Gallery ❤️
            </p>

        </footer>


    </div>
        </>
    );
}

export default Gallery;

