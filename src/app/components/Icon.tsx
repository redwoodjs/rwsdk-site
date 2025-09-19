import { IconName } from "../../../types/icons";

interface Props {
  size?: number;
  id: string;
  className?: IconName;
}

const Icon = ({ className, size = 24, id }: Props) => {
  return (
    <svg width={size} height={size} className={className}>
      <use href={`/images/icons/sprite.svg#${id}`}></use>
    </svg>
  );
};

export default Icon;
