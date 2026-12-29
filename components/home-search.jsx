"use client";

import { useState } from "react";
import { Camera, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { processImageSearch } from "@/actions/home";

export default function HomeSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [imageDataUrl, setImageDataUrl] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const router = useRouter();

  function selectImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast.error("Elige una imagen JPEG, PNG o WebP de menos de 5 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImageDataUrl(String(reader.result || ""));
    reader.onerror = () => toast.error("No se pudo leer la imagen seleccionada.");
    reader.readAsDataURL(file);
  }

  async function searchByImage() {
    if (!imageDataUrl || analyzing) return;
    setAnalyzing(true);
    try {
      const result = await processImageSearch(imageDataUrl);
      const params = new URLSearchParams();
      if (result.data.make) params.set("make", result.data.make);
      if (result.data.bodyType) params.set("bodyType", result.data.bodyType);
      if (result.data.color) params.set("color", result.data.color);
      if (result.data.model) params.set("search", result.data.model);
      router.push(`/cars?${params.toString()}`);
    } catch (error) {
      toast.error(error.message || "No se pudo buscar por imagen.");
    } finally {
      setAnalyzing(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    if (!searchTerm) {
      toast.error("Escribe una marca o modelo para buscar.");
      return;
    }
    router.push(`/cars?search=${encodeURIComponent(searchTerm)}`);
  }

  return (
    <form onSubmit={submit}>
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-5 h-5" />
        <Input
          type="text"
          placeholder="Escribe marca o modelo"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="pl-10 pr-36 py-6 w-full rounded-full border-gray-300 bg-white/95 backdrop-blur-sm"
        />
        <label className="absolute right-24 cursor-pointer rounded-full p-2 hover:bg-gray-100" title="Buscar por imagen del auto">
          <Camera className="h-5 w-5" />
          <input className="hidden" type="file" accept="image/jpeg,image/png,image/webp" onChange={selectImage} />
        </label>
        <Button type="submit" className="absolute right-2 rounded-full">Buscar</Button>
      </div>
      {imageDataUrl && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <img src={imageDataUrl} alt="Auto seleccionado" className="h-16 w-24 rounded object-cover" />
          <Button type="button" onClick={searchByImage} disabled={analyzing}>
            {analyzing ? "Analizando con DeepSeek..." : "Buscar con DeepSeek"}
          </Button>
          <Button type="button" variant="outline" onClick={() => setImageDataUrl("")}>Quitar imagen</Button>
        </div>
      )}
    </form>
  );
}
