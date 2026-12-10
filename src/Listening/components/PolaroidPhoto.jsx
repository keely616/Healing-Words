import { useEffect } from "react";
import { PushPin } from "./Decor";
import wateringGif from "../../assets/watering.gif";

// Pinned polaroid of the plant. While wilted, shows `wiltedImage` if there is
// one, otherwise a browned version of the healthy image.
// The watering GIF plays once over the photo when `wateringId` is set. A new
// id remounts the image, which restarts the clip.
function PolaroidPhoto({ image, wiltedImage, alt, caption, wilted, wateringId }) {
    const filtered = wilted && !wiltedImage;

    // The GIF is large. Start downloading it when the page opens (not when the
    // site loads, which would cost landing-page visitors) so it is cached by
    // the first kind phrase. Repeat calls are cheap once it is cached.
    useEffect(() => {
        new Image().src = wateringGif;
    }, []);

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
                <div className={filtered ? "polaroid-photo wilted" : "polaroid-photo"}>
                    <img src={wilted && wiltedImage ? wiltedImage : image} alt={alt} />
                    {wateringId !== null && <img key={wateringId} className="listening-video" src={wateringGif} alt="" />}
                </div>
                <div className="handwritten polaroid-caption">{caption}</div>
            </div>
        </div>
    );
}

export default PolaroidPhoto;
