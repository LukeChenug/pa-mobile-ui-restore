import AILoadingIcon from "@/app/components/AILoadingIcon";

export default function App() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50 gap-8">
      <div className="flex flex-col items-center gap-12">
        {/* Scale up the icon to be larger for demonstration */}
        <div className="scale-[4]">
          <AILoadingIcon />
        </div>
        <p className="text-gray-500 font-medium animate-pulse text-lg">
          Generating AI suggestions...
        </p>
      </div>
    </div>
  );
}
