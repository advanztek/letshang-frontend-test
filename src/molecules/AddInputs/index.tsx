import './style.css';
import { InputButton } from '@/atoms';
import { PlusIcon } from '@phosphor-icons/react';

export default function AddInputs() {
  return (
    <div className="action-wrap">
      <InputButton icon={<PlusIcon />}>Capacity</InputButton>
      <InputButton icon={<PlusIcon />}>Photo Gallery</InputButton>
      <InputButton icon={<PlusIcon />}>Links</InputButton>
    </div>
  );
}
