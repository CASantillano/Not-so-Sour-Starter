import './AdviceCard.css';

function AdviceCard({ image, title, description}) {
    return (
        <div className="advice-card">
            <img src={image} alt={title} className="advice-image"/>
            <div className="advice-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
}

export default AdviceCard;
