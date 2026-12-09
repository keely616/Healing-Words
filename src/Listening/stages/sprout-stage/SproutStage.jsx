import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/Seedling.png";

function SproutStage({ wilted, isListening }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            isListening={isListening}
            alt={wilted ? "Wilting sprout in a pot" : "Sprout with small green leaves in a pot"}
            caption={wilted ? "leaves starting to curl" : "first little leaves"}
        />
    );
}

export default SproutStage;
