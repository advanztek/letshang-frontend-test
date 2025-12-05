import './styles.css';

interface Props {
  emoji: string;
  label: string;
  bb?: boolean;
}

export default function GroupInputItem({ emoji, label, bb }: Props) {
  return (
    <div className={`group-input-item ${bb ? 'border' : ''}`}>
      <span>{emoji}</span>
      <input type="text" placeholder={label} />
    </div>
  );
}
