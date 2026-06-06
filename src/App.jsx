import { useState, useEffect, useRef } from 'react'

function App() {
  // const fileInput = useRef(null)
  const [content, setContent] = useState([])
  // const [files, setFile] = useState([])

  useEffect(() => {
    async function loadFile() {
      const result = await window.electronAPI.openFolderDialog()
      setContent(result.files)
    }
    loadFile()
  }, [])

  // const handleFileChange = (e) => {
  //   const selectedFiles = Array.from(e.target.files ?? [])
  //   const fullPath = window.electronAPI.getPathForFile(e.target.files[0])
  //   window.electronAPI.saveToLocal(fullPath)

  //   setFile(selectedFiles)
  //   setContent(selectedFiles)
  //   e.target.value = null
  // }

  // const openFolderPicker = () => {
  //   fileInput.current?.click()
  // }

  return (
    <div className="min-h-screen bg-[#11111b] font-sans">

      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-4 border-b border-[#1e1e2e] justify-between">
        <div className='flex gap-4'>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#cba6f7] to-[#89b4fa] flex items-center justify-center text-base">
            🎞
          </div>
          <div>
            <h1 className="text-[#cdd6f4] text-base font-bold leading-none">Play Gif</h1>
            <p className="text-[#45475a] text-xs mt-0.5">{content.length} file{content.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
        {/* {content.length === 0 ? (
          <>
          </>
        ) : (
          <div className="flex items-center justify-center gap-3">
            <input
              ref={fileInput}
              type='file'
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            <button className='text-white flex gap-2 items-center justify-center' onClick={openFolderPicker}>
              <span className="text-xl">📂</span>
              <span className='bg-blue-500 p-1 rounded-lg '>
                Choice Video
              </span>
            </button>
          </div>
        )} */}
      </header >

      {/* Content */}
      < main className="p-6" >
        {
          content.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[65vh] gap-3">
              {/* <input
                ref={fileInput}
                type='file'
                onChange={handleFileChange}
                style={{ display: 'none' }}
              /> */}
              <span className="text-5xl">📂</span>
              <span className='text-white'>
                No video
              </span>

              {/* <button className='text-white flex flex-col gap-5' onClick={openFolderPicker}>
                <span className="text-5xl">📂</span>
                <span className='bg-blue-500 p-2 rounded-lg '>
                  Choice Video
                </span>
              </button> */}
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
              {content.map((item) => (
                <VideoCard key={item.name} item={item} />
              ))}
            </div>
          )
        }
      </main >
    </div >
  )
}

function VideoCard({ item }) {
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const handleMouseEnter = () => {
    setHovered(true)
    const video = videoRef.current
    if (!video) return

    video.play().catch(() => { })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    const video = videoRef.current
    if (!video) return

    video.pause()
    video.currentTime = 0
  }

  const formatName = (name) =>
    name.length > 24 ? name.slice(0, 21) + '...' : name

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`
        rounded-2xl overflow-hidden bg-[#1e1e2e] cursor-default
        border transition-all duration-250
        ${hovered
          ? 'border-[#cba6f7] shadow-[0_8px_28px_rgba(203,166,247,0.12)] -translate-y-1'
          : 'border-[#313244] shadow-[0_2px_8px_rgba(0,0,0,0.35)] translate-y-0'
        }
      `}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-[#11111b]">
        <video
          ref={videoRef}
          src={item.url}
          muted
          loop
          preload="metadata"
          className="w-full h-full object-cover block"
        />

        {/* bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#11111b]/75 to-transparent pointer-events-none" />

        {/* play badge */}
        <div className={`
          absolute top-2 right-2 w-7 h-7 rounded-lg
          bg-[#cba6f7]/20 backdrop-blur-sm
          flex items-center justify-center
          transition-opacity duration-200
          cursor-pointer
          ${hovered ? 'opacity-100' : 'opacity-0'}
        `}
          onClick={() => window.electronAPI.openGif(item.url)}
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="#cba6f7">
            <path d="M2 1.5l8 4.5-8 4.5V1.5z" />
          </svg>
        </div>
      </div>

      {/* Name */}
      <div className="px-3 py-2.5">
        <p
          title={item.name}
          className={`text-xs font-medium tracking-wide truncate transition-colors duration-200 ${hovered ? 'text-[#cdd6f4]' : 'text-[#a6adc8]'}`}
        >
          {formatName(item.name)}
        </p>
      </div>
    </div>
  )
}

export default App
