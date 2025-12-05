import './style.css';
import { Paper } from '@/atoms';
import { ArrowRightIcon } from '@phosphor-icons/react';

export default function PhoneInput() {
  return (
    <Paper className="phone-input">
      <span>💾</span>
      <input type="text" placeholder="Enter phone number to save the draft" />
      <button>
        <ArrowRightIcon />
      </button>
    </Paper>
  );
}
