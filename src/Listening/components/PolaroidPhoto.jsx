import { PushPin } from "./Decor";

// Pinned polaroid of the plant. While wilted, shows `wiltedImage` if there is
// one, otherwise a browned version of the healthy image.
function PolaroidPhoto({ image, wiltedImage, alt, caption, wilted }) {
    const filtered = wilted && !wiltedImage;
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
                </div>
                <div className="handwritten polaroid-caption">{caption}</div>
            </div>
        </div>
    );
}

export default PolaroidPhoto;
