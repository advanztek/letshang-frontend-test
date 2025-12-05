import './style.css';
import { Paper } from '@/atoms';

export default function SizeInput() {
  return (
    <Paper className="size-input">
      <span>👥</span>
      <input type="text" placeholder="10" />
    </Paper>
  );
}
