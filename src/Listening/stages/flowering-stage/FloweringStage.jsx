import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/flowering.png";

function FloweringStage({ wilted, isListening }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            isListening={isListening}
            alt={wilted ? "Wilting flowers in a pot" : "Flowering plant in a pot"}
            caption={wilted ? "petals falling" : "first blooms"}
        />
    );
}

export default FloweringStage;
