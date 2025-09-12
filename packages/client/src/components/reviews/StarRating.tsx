import { FaRegStar, FaStar } from "react-icons/fa";

type Props = {
  rating: number;
};

const StarRating = ({ rating }: Props) => {
  const placeHolder = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-1 text-yellow-500">
      {placeHolder.map((p) =>
        p <= rating ? <FaStar key={p} /> : <FaRegStar key={p} />
      )}
    </div>
  );
};

export default StarRating;
