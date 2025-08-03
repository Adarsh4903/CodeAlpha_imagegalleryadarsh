import axios from "axios";
import React, { useEffect, useState } from "react";
import Lightbox from "react-image-lightbox";
import 'react-image-lightbox/style.css'; // IMPORTANT: Include CSS

const Gallery = () => {
  const[images,setimages]=useState([]);

  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(()=>{
    const handleimage = async()=>{
       try {
         const response = await axios.get(`https://picsum.photos/v2/list?page=3&limit=30/200/300.jpg`)
         setimages(response.data);
       } catch (error) {
        console.log("error");
       }
    }
  
  handleimage();
  },[])

  useEffect(()=>{
    console.log(images)
  },[images])

  const handleisOpen=(index)=>{
     setPhotoIndex(index)
  }

  return (
    <div className="gallery">
        
     {images.map((items ,index)=>{
        return(
            <div className="galleryimages" onClick={()=>{setIsOpen(true)
               handleisOpen(index)
            }}>
                <img src ={items.download_url} alt="/" height="100%" width="100%"/>
            </div>
        )
     })}

      {isOpen && (
        <Lightbox
           mainSrc={images[photoIndex]?.download_url}
           nextSrc={images[(photoIndex + 1) % images.length]?.download_url}
           prevSrc={images[(photoIndex + images.length - 1) % images.length]?.download_url}
  
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + images.length - 1) % images.length)
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % images.length)
          }
        />
      )}
    </div>
  );
};

export default Gallery;
