import React, { useRef, useState, useEffect } from 'react';

export default function WebcamCapture({ onCapture }) {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [cameraError, setCameraError] = useState('');

  useEffect(() => {
    let activeStream = null;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: 640, height: 480 } })
      .then((s) => {
        activeStream = s;
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      })
      .catch((err) => {
        console.error('Error accessing camera:', err);
        setCameraError('Unable to access webcam. Please ensure camera permissions are granted or upload a file.');
      });

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], `webcam-${Date.now()}.jpg`, { type: 'image/jpeg' });
        const previewUrl = URL.createObjectURL(blob);
        onCapture(file, previewUrl);
      }
    }, 'image/jpeg', 0.95);
  };

  return (
    <div className="webcam-container">
      {cameraError ? (
        <div style={{ padding: '2rem', background: '#fef2f2', color: '#dc2626', borderRadius: '1rem' }}>
          <i className="fas fa-exclamation-triangle"></i> {cameraError}
        </div>
      ) : (
        <>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="webcam-video" 
          />
          <button type="button" onClick={handleCapture} className="btn btn-primary">
            <i className="fas fa-camera"></i> Capture Photo
          </button>
        </>
      )}
    </div>
  );
}
