import GroupInputItem from './GroupInputItem';
import './style.css';
import { Paper } from '@/atoms';

export default function GroupInput() {
  return (
    <Paper className="group-input">
      <GroupInputItem emoji="📆" label="Date and time" bb />
      <GroupInputItem emoji="📍" label="Location" bb />
      <GroupInputItem emoji="💵" label="Cost per person" />
    </Paper>
  );
}
