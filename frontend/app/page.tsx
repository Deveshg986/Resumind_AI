import Card from "./components/Card"
import UploadBox from "./components/UploadBox"
export default function Home() {
  return (
    <div className="min-h-screen px-4 py-10">
      {/* 🍱 Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 auto-rows-[140px]">

        {/* BIG MAIN CARD */}
    <Card
      title="Analyze Resume"
      content="Upload your resume and get ATS score instantly"
      className="col-span-3 row-span-3"
    >
    <UploadBox />
    </Card>

        {/* WIDE CARD */}
        <Card
          title="Download PDF"
          content="Export your optimized resume"
          button="Download"
          className="col-span-3"
        />

      </div>
    </div>
  )
}