import './style.css';
import { Paper } from '@/atoms';

export default function DescriptionInput() {
  return (
    <Paper className="description-input">
      <textarea rows={2} placeholder="Describe your event"></textarea>
    </Paper>
  );
}
