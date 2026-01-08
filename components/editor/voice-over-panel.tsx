"use client"

import { useEffect, useState } from "react"
import { Play, RefreshCw, Trash2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getVoicePresets, generateVoiceOver } from "@/lib/services/voice"

export function VoiceOverPanel() {
  const [script, setScript] = useState(
    "Summer Sale is here! Get up to 50% off on all your favorite items. Shop now and save big!",
  )
  const [voices, setVoices] = useState<any[]>([])
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasAudio, setHasAudio] = useState(false)
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await getVoicePresets()
        if (!mounted) return
        const list = res?.presets || []
        setVoices(list)
        if (list[0]) setSelectedVoice(list[0].id)
      } catch (e) {
        console.error('Failed to load voice presets', e)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const handleGenerate = async () => {
    if (!selectedVoice) return
    setIsGenerating(true)
    try {
      const res = await generateVoiceOver(script, selectedVoice)
      setGeneratedAudioUrl(res?.audioUrl || null)
      setHasAudio(Boolean(res?.audioUrl))
    } catch (e) {
      console.error('Voice generation failed', e)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Voice-over Script</Label>
        <Textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="Enter your voice-over script..."
          rows={4}
        />
        <p className="text-xs text-muted-foreground">{script.length} characters</p>
      </div>

      <div className="space-y-2">
        <Label>Voice</Label>
        <Select value={selectedVoice} onValueChange={setSelectedVoice}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
              {voices.map((voice) => (
                <SelectItem key={voice.id} value={voice.id}>
                  {voice.name} ({voice.language})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>

      <Button onClick={handleGenerate} disabled={isGenerating || !script.trim()} className="w-full gap-2">
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <RefreshCw className="h-4 w-4" />
            Generate Voice-over
          </>
        )}
      </Button>

      {hasAudio && (
        <div className="rounded-lg border bg-muted/50 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium">Generated Audio</span>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Play className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="h-8 rounded bg-muted flex items-center px-2">
            {generatedAudioUrl ? (
              <audio src={generatedAudioUrl} controls className="w-full" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">Generated audio ready</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
