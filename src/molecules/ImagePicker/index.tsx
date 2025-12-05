import { useRef } from 'react';
import { useData } from '@/contexts/data';
import './style.css';
import { NotePencilIcon } from '@phosphor-icons/react';

export default function ImagePicker() {
  const { data, dispatchData } = useData();
  const fileInputRef = useRef<any>(null);

  function handlePick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      dispatchData({
        type: 'SET_FLYER',
        payload: reader.result,
      });
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="image-picker">
      <img src={data?.flyer || '/Wallpaper-2.webp'} alt="Event image" />

      <button onClick={handlePick}>
        <NotePencilIcon />
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </div>
  );
}
