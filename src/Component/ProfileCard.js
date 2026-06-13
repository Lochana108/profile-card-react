import { useState } from "react";
import "./ProfileCard.css";


function ProfileCard(props) {

  const [likes, setLikes] = useState(0);


  return (

    <div className="profile-card">

      <img 
        className="profile-img"
        src={props.photo}
        alt="profile"
      />

      <h2>{props.name}</h2>

      <p className="bio">
        {props.bio}
      </p>

      <button 
        className="like-btn"
        onClick={() => setLikes(likes + 1)}
      >
        Like
      </button>

      <p className="likes">
        Likes: {likes}
      </p>

    </div>

  );
}


export default ProfileCard;