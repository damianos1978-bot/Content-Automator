export const FileDropzone = ({ onDrop }: { onDrop: (files: File[]) => void }) => {
  return (
    <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (e.dataTransfer.files) {
          onDrop(Array.from(e.dataTransfer.files));
        }
      }}
      onClick={() => {
        const input = document.createElement("input");
        input.type = "file";
        input.multiple = true;
        input.accept = "image/*,video/*";
        input.onchange = (e) => {
          if (e.target && (e.target as HTMLInputElement).files) {
            onDrop(Array.from((e.target as HTMLInputElement).files!));
          }
        };
        input.click();
      }}
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      <p className="font-semibold text-foreground mb-1">Click to upload or drag and drop</p>
      <p className="text-sm text-muted-foreground">SVG, PNG, JPG or GIF (max. 10MB)</p>
    </div>
  );
};