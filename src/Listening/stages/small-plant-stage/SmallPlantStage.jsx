import PolaroidPhoto from "../../components/PolaroidPhoto";
import image from "../../../assets/Sprouting.png";

function SmallPlantStage({ wilted, wateringId }) {
    return (
        <PolaroidPhoto
            image={image}
            wilted={wilted}
            wateringId={wateringId}
            alt={wilted ? "Drooping small plant in a pot" : "Small plant with two buds in a pot"}
            caption={wilted ? "beginning to droop" : "standing taller"}
        />
    );
}

export default SmallPlantStage;
