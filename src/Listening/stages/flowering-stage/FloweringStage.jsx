import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/flowering.png";

function FloweringStage({ wilted, wateringId }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            wateringId={wateringId}
            alt={wilted ? "Wilting flowers in a pot" : "Flowering plant in a pot"}
            caption={wilted ? "petals falling" : "first blooms"}
        />
    );
}

export default FloweringStage;
