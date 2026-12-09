import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/pot.png";

function SeedStage({ wilted, isListening }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            isListening={isListening}
            alt={wilted ? "Wilting seed in a pot of soil" : "Pot of soil with a newly planted seed"}
            caption={wilted ? "the seed feels cold" : "the morning seed"}
        />
    );
}

export default SeedStage;
