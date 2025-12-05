import { useData } from '@/contexts/data';
import './style.css';
import {
  AddInputs,
  CustomizationCard,
  DescriptionInput,
  GroupInput,
  Header,
  ImagePicker,
  PhoneInput,
  SizeInput,
} from '@/molecules';
import { useRef } from 'react';

export default function Home() {
  const { data, dispatchData } = useData();
  console.log('data.bg');
  console.log(data?.bg);
  const fileInputRef = useRef<any>(null);

  function handlePick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      console.log('reader result');
      console.log(reader.result);
      dispatchData({
        type: 'SET_BG',
        payload: reader.result,
      });
    };

    reader.readAsDataURL(file);
  }

  return (
    <main
      className="window"
      style={{ backgroundImage: `url(${data?.bg || '/Wallpaper-2.webp'})` }}
    >
      <Header />
      <section className="container">
        <div>
          <ImagePicker />
          <button onClick={handlePick}>🖼️ Change background</button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>
        <div>
          <p className="title">Name your event</p>
          <div className="wrap">
            <PhoneInput />
            <GroupInput />
            <DescriptionInput />
            <SizeInput />
            <AddInputs />
            <CustomizationCard />
            <button className="live">🚀 Go live</button>
          </div>
        </div>
      </section>
    </main>
  );
}
