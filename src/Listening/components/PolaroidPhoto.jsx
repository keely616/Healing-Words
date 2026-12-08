import { PushPin } from "./Decor";
import potPic from "../../assets/pot.png";

// Pinned polaroid of the seedling with a handwritten note and arrow.
function PolaroidPhoto() {
    return (
        <div>
            {/* Handwritten label with a curved arrow pointing at the photo */}
            <div className="handwritten friend-note">
                Our little friend...
                <svg width="40" height="30" className="friend-arrow">
                    <path d="M2,2 Q20,25 38,5" fill="none" stroke="currentColor" strokeWidth="1.5"></path>
                </svg>
            </div>

            <div className="polaroid">
                <PushPin style={{ top: "-6px", left: "50%", transform: "translateX(-50%)" }} />
                <div className="polaroid-photo">
                    <img src={potPic} alt="Pot of soil with a newly planted seed" />
                </div>
                <div className="handwritten polaroid-caption">the morning seed, day 0</div>
            </div>
        </div>
    );
}

export default PolaroidPhoto;
