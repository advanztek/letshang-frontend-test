import './style.css';

interface Props {
  children: string;
  icon?: any;
}

export default function InputButton({ children, icon }: Props) {
  return (
    <button className="input-button">
      {icon && icon}
      <span>{children}</span>
    </button>
  );
}
