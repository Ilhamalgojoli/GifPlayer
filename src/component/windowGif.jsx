import { useSearchParams } from 'react-router-dom';
import '../App.css'

export const WindowGif = () => {
  const [params] = useSearchParams();

  const src = params.get('src');
  const decodeURL = decodeURIComponent(src || "");

  const isGif = /\.gif$/i.test(decodeURL);
  const isVideo = /\.mp4$/i.test(decodeURL) || /\.webm$/i.test(decodeURL);

  if (!decodeURL) {
    return (
      <main className="h-screen w-screen bg-[#11111b] text-white flex items-center justify-center">
        No file
      </main>
    )
  }

  // const videoRef = useRef(null);
  // const canvasRef = useRef(null);

  // useEffect(() => {
  //   const video = videoRef.current;
  //   const canvas = canvasRef.current;
  //   const ctx = canvas.getContext("2d", { willReadFrequently: true });

  //   let animateFrameId;

  //   const computeFrame = () => {
  //     if (video.paused || video.ended)
  //       return;

  //     // gambar data video frame ke canvas nya
  //     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  //     // extract data pixel gambar 
  //     const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
  //     const length = frame.data.length;

  //     // Loop nentuin warna dan klasifikasi warna canvas
  //     for (let i = 0; i < length; i += 4) {
  //       const r = frame.data[i];
  //       const g = frame.data[i + 1];
  //       const b = frame.data[i + 2];

  //       // Detect warna canvas
  //       if (g > 100 && r < 100 && b < 100) {
  //         frame.data[i + 3] = 0;
  //       }
  //     }

  //     ctx.putImageData(frame, 0, 0);
  //     animateFrameId = requestAnimationFrame(computeFrame)
  //   }

  //   video.addEventListener("play", computeFrame);

  //   return () => {
  //     video.removeEventListener('play', computeFrame);
  //     cancelAnimationFrame(animateFrameId);
  //   };
  // }, []);

  return (
    <main className="drag-area h-screen w-screen bg-transparent">
      {isGif && (
        <img
          src={decodeURL}
          // style={{
          //   width: "100%",
          //   height: "100%",
          //   objectFit: "contain",
          // }}
          className="w-full object-contain"
        />
      )}
      {isVideo && (
        <>
          <video
            // ref={videoRef}
            src={decodeURL}
            loop
            muted
            autoPlay
            className="w-full object-contain"
          // style={{ display: "none" }}
          />

          {/* <canvas
            ref={canvasRef}
            style={{
              // width: "100vw",
              // height: "100vh",
              display: "block",
              background: "transparent",
            }}
          /> */}
        </>
      )}
    </main>
  );
}