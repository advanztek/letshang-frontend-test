import {
  ClipboardTextIcon,
  ImagesIcon,
  LinkIcon,
  MegaphoneIcon,
  PhoneCallIcon,
  UsersIcon,
} from '@phosphor-icons/react';
import './style.css';
import { Paper } from '@/atoms';

export default function CustomizationCard() {
  return (
    <Paper className="customization-card">
      <div>
        Customize your <br /> event your way
        <ClipboardTextIcon className="lt abs" weight="fill" />
        <MegaphoneIcon className="lm abs" weight="fill" />
        <UsersIcon className="lb abs" weight="fill" />
        <LinkIcon className="rt abs" weight="fill" />
        <ImagesIcon className="rm abs" weight="fill" />
        <PhoneCallIcon className="rb abs" weight="fill" />
      </div>
      <button>🎨 Customize</button>
    </Paper>
  );
}
