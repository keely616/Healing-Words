import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/thriving.png";

function ThrivingStage({ wilted, isListening }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            isListening={isListening}
            alt={wilted ? "Wilting full-grown plant in a pot" : "Thriving plant in full bloom in a pot"}
            caption={wilted ? "holding on" : "in full bloom"}
        />
    );
}

export default ThrivingStage;
