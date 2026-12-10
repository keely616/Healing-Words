import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/pot.png";

function SeedStage({ wilted, wateringId }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            wateringId={wateringId}
            alt={wilted ? "Wilting seed in a pot of soil" : "Pot of soil with a newly planted seed"}
            caption={wilted ? "the seed feels cold" : "the morning seed"}
        />
    );
}

export default SeedStage;
