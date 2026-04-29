import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";


export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">

      {/* Header */}
      <div className="mt-10 card-wrapper">
        <div className="card-content">
          <h1 className="text-2xl font-semibold">
            Resumind_AI
          </h1>
        </div>
      </div>

      {/* Main Upload Card */}
      <Card className="mt-20 w-[400px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl card-wrapper">
        <CardContent className="flex flex-col items-center gap-6 p-6 card-content">

          <h2 className="text-xl font-semibold text-amber-50">
            Upload Resume 📄
          </h2>

          <input
            type="file"
            accept=".pdf"
            className="text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />

          <Button className="w-full">
            Analyze Resume 🚀
          </Button>

        </CardContent>
      </Card>

    </div>
  );
}