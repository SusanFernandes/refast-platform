"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Upload, LinkIcon, FileText, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function UploadSection() {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadMethod, setUploadMethod] = useState<"file" | "link">("file")
  const [arXivLink, setArXivLink] = useState("")
  const [summaryStyle, setSummaryStyle] = useState("technical")
  const { toast } = useToast()

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (file && file.type === "application/pdf") {
        handleFileUpload(file)
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF file.",
          variant: "destructive",
        })
      }
    },
    [toast],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: false,
  })

  const handleFileUpload = async (file: File) => {
    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          toast({
            title: "Upload successful!",
            description: "Your paper has been processed and is ready for analysis.",
          })
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleArXivSubmit = async () => {
    if (!arXivLink) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate processing
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          toast({
            title: "Paper fetched successfully!",
            description: "The arXiv paper has been processed and is ready for analysis.",
          })
          return 100
        }
        return prev + 15
      })
    }, 300)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="mb-8">
        <div className="flex space-x-4 mb-6">
          <Button
            variant={uploadMethod === "file" ? "default" : "outline"}
            onClick={() => setUploadMethod("file")}
            className="flex-1"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload PDF
          </Button>
          <Button
            variant={uploadMethod === "link" ? "default" : "outline"}
            onClick={() => setUploadMethod("link")}
            className="flex-1"
          >
            <LinkIcon className="w-4 h-4 mr-2" />
            arXiv Link
          </Button>
        </div>

        {uploadMethod === "file" ? (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
              isDragActive ? "border-black bg-gray-50" : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <input {...getInputProps()} />
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            {isDragActive ? (
              <p className="text-lg text-gray-600">Drop the PDF here...</p>
            ) : (
              <div>
                <p className="text-lg text-gray-600 mb-2">Drag and drop your PDF here, or click to browse</p>
                <p className="text-sm text-gray-500">Supports PDF files up to 50MB</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <Label htmlFor="arxiv-link">arXiv URL or ID</Label>
              <Input
                id="arxiv-link"
                placeholder="https://arxiv.org/abs/2301.00001 or 2301.00001"
                value={arXivLink}
                onChange={(e) => setArXivLink(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button onClick={handleArXivSubmit} className="w-full">
              Fetch Paper
            </Button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="summary-style">Summarization Style</Label>
          <Select value={summaryStyle} onValueChange={setSummaryStyle}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="student">Student-friendly</SelectItem>
              <SelectItem value="technical">Technical researcher</SelectItem>
              <SelectItem value="executive">3-liner executive summary</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isUploading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Processing paper...</span>
              <span className="text-gray-600">{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} className="w-full" />
          </div>
        )}

        {uploadProgress === 100 && !isUploading && (
          <div className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="w-5 h-5" />
            <span>Paper processed successfully!</span>
          </div>
        )}
      </div>
    </div>
  )
}
