import Flowers from "../../../assets/flowers.jpg";
function Image() {
  const time = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const now = new Date();

  const day = now.toLocaleDateString("en-US", { weekday: "short" });
  const date = now.getDate();

  return (
    <>
      <div className="img_box">
        <img src={Flowers} alt="yellowflowers" />
        <p className="p1">
          {day} {date}
        </p>

        <p className="p2">{time}</p>
      </div>
    </>
  );
}

export default Image;
