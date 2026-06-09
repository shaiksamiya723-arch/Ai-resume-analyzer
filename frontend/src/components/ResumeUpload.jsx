import { UploadCloud } from "lucide-react";

export default function ResumeUpload({ onFileSelected, isLoading }) {
  return (
    <label className="upload-panel">
      <UploadCloud size={34} aria-hidden="true" />
      <span className="upload-title">Upload resume</span>
      <span className="upload-subtitle">PDF or plain text resume</span>
      <input
        type="file"
        accept=".pdf,.txt"
        disabled={isLoading}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFileSelected(file);
        }}
      />
    </label>
  );
}
