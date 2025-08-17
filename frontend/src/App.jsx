import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Upload, Download, Sparkles, Scissors, Image as ImageIcon, Type, Palette, Wand2, Star, Zap, Heart } from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('meme')
  const [uploadedImage, setUploadedImage] = useState(null)
  const [generatedImage, setGeneratedImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [memeText, setMemeText] = useState({ top: '', bottom: '' })
  const [aiPrompt, setAiPrompt] = useState('')
  const [stickerStyle, setStickerStyle] = useState('cartoon')

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateMeme = async () => {
    if (!uploadedImage || (!memeText.top && !memeText.bottom)) {
      alert('Please upload an image and add some text!')
      return
    }

    setIsLoading(true)
    try {
      const formData = new FormData()
      
      // Convert base64 to blob
      const response = await fetch(uploadedImage)
      const blob = await response.blob()
      formData.append('image', blob, 'image.png')
      formData.append('top_text', memeText.top)
      formData.append('bottom_text', memeText.bottom)

      const result = await fetch('/api/generate-meme', {
        method: 'POST',
        body: formData
      })

      const data = await result.json()
      if (data.success) {
        setGeneratedImage(data.image)
      } else {
        alert('Error generating meme: ' + data.error)
      }
    } catch (error) {
      alert('Error generating meme: ' + error.message)
    }
    setIsLoading(false)
  }

  const generateAIMeme = async () => {
    if (!aiPrompt) {
      alert('Please enter a prompt for AI meme generation!')
      return
    }

    setIsLoading(true)
    try {
      const result = await fetch('/api/ai-meme', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: aiPrompt })
      })

      const data = await result.json()
      if (data.success) {
        setGeneratedImage(data.image)
      } else {
        alert('Error generating AI meme: ' + data.error)
      }
    } catch (error) {
      alert('Error generating AI meme: ' + error.message)
    }
    setIsLoading(false)
  }

  const createSticker = async () => {
    if (!uploadedImage) {
      alert('Please upload an image!')
      return
    }

    setIsLoading(true)
    try {
      const formData = new FormData()
      
      // Convert base64 to blob
      const response = await fetch(uploadedImage)
      const blob = await response.blob()
      formData.append('image', blob, 'image.png')
      formData.append('add_border', 'false')

      const result = await fetch('/api/create-sticker', {
        method: 'POST',
        body: formData
      })

      const data = await result.json()
      if (data.success) {
        setGeneratedImage(data.image)
      } else {
        alert('Error creating sticker: ' + data.error)
      }
    } catch (error) {
      alert('Error creating sticker: ' + error.message)
    }
    setIsLoading(false)
  }

  const generateAISticker = async () => {
    if (!aiPrompt) {
      alert('Please enter a prompt for AI sticker generation!')
      return
    }

    setIsLoading(true)
    try {
      const result = await fetch('/api/ai-sticker', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          prompt: aiPrompt,
          style: stickerStyle 
        })
      })

      const data = await result.json()
      if (data.success) {
        setGeneratedImage(data.image)
      } else {
        alert('Error generating AI sticker: ' + data.error)
      }
    } catch (error) {
      alert('Error generating AI sticker: ' + error.message)
    }
    setIsLoading(false)
  }

  const downloadImage = () => {
    if (!generatedImage) return

    const link = document.createElement('a')
    link.href = generatedImage
    link.download = `${activeTab}_${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-yellow-400/10 to-orange-600/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 tracking-tight">
                AI Meme & Sticker Creator
              </h1>
              <div className="absolute -top-2 -right-2">
                <Star className="w-8 h-8 text-yellow-400 animate-spin" />
              </div>
            </div>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Create hilarious memes and stunning stickers with the power of AI. 
            <span className="font-semibold text-indigo-600 dark:text-indigo-400"> Upload your images</span> or 
            <span className="font-semibold text-purple-600 dark:text-purple-400"> generate new ones</span> from text prompts!
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors">
              <Zap className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
            <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors">
              <Heart className="w-3 h-3 mr-1" />
              Free to Use
            </Badge>
          </div>
        </div>

        {/* Enhanced Main Content */}
        <div className="max-w-7xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Fixed TabsList with proper styling */}
            <div className="flex w-full max-w-2xl mx-auto mb-8">
              <TabsList className="grid w-full grid-cols-2 h-16 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-lg rounded-xl p-1">
                <TabsTrigger 
                  value="meme" 
                  className="flex items-center justify-center gap-3 text-base font-semibold py-3 px-6 rounded-lg transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Type className="w-5 h-5" />
                  <span>Meme Creator</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="sticker" 
                  className="flex items-center justify-center gap-3 text-base font-semibold py-3 px-6 rounded-lg transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Scissors className="w-5 h-5" />
                  <span>Sticker Creator</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Enhanced Meme Creator Tab */}
            <TabsContent value="meme" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Controls */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3 text-2xl">
                        <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
                          <Upload className="w-6 h-6 text-white" />
                        </div>
                        Upload Your Image
                      </CardTitle>
                      <CardDescription className="text-base">
                        Choose an image to transform into a viral meme
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="border-2 border-dashed border-indigo-300 dark:border-indigo-600 rounded-xl p-12 text-center hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 transition-all duration-300 cursor-pointer group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="image-upload"
                        />
                        <label htmlFor="image-upload" className="cursor-pointer">
                          <div className="flex flex-col items-center">
                            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                              <ImageIcon className="w-8 h-8 text-white" />
                            </div>
                            <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              PNG, JPG, JPEG up to 10MB
                            </p>
                          </div>
                        </label>
                      </div>
                      {uploadedImage && (
                        <div className="mt-6 relative group">
                          <img
                            src={uploadedImage}
                            alt="Uploaded"
                            className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors duration-300"></div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg">
                            <Type className="w-5 h-5 text-white" />
                          </div>
                          Meme Text
                        </CardTitle>
                        <CardDescription>
                          Add your witty captions
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="top-text" className="text-base font-semibold">Top Text</Label>
                          <Input
                            id="top-text"
                            placeholder="Enter top text..."
                            value={memeText.top}
                            onChange={(e) => setMemeText(prev => ({ ...prev, top: e.target.value }))}
                            className="mt-2 h-12 text-base border-2 focus:border-indigo-500 transition-colors"
                          />
                        </div>
                        <div>
                          <Label htmlFor="bottom-text" className="text-base font-semibold">Bottom Text</Label>
                          <Input
                            id="bottom-text"
                            placeholder="Enter bottom text..."
                            value={memeText.bottom}
                            onChange={(e) => setMemeText(prev => ({ ...prev, bottom: e.target.value }))}
                            className="mt-2 h-12 text-base border-2 focus:border-indigo-500 transition-colors"
                          />
                        </div>
                        <Button 
                          onClick={generateMeme} 
                          disabled={isLoading}
                          className="w-full h-12 text-base font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                          {isLoading ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              Generating...
                            </div>
                          ) : (
                            <>
                              <Wand2 className="w-4 h-4 mr-2" />
                              Generate Meme
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                          AI Generator
                        </CardTitle>
                        <CardDescription>
                          Create from imagination
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="ai-prompt" className="text-base font-semibold">Describe your meme</Label>
                          <Textarea
                            id="ai-prompt"
                            placeholder="e.g., A cat looking confused at a computer screen"
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            className="mt-2 min-h-[100px] text-base border-2 focus:border-pink-500 transition-colors resize-none"
                          />
                        </div>
                        <Button 
                          onClick={generateAIMeme} 
                          disabled={isLoading}
                          className="w-full h-12 text-base font-semibold bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                          {isLoading ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              Creating Magic...
                            </div>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4 mr-2" />
                              Generate AI Meme
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Right Column - Preview */}
                <div className="lg:col-span-1">
                  <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-8">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg">
                          <ImageIcon className="w-5 h-5 text-white" />
                        </div>
                        Preview
                      </CardTitle>
                      <CardDescription>
                        Your masterpiece appears here
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {generatedImage ? (
                        <div className="space-y-4">
                          <div className="relative group">
                            <img
                              src={generatedImage}
                              alt="Generated meme"
                              className="w-full rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 rounded-xl transition-colors duration-300"></div>
                          </div>
                          <Button 
                            onClick={downloadImage} 
                            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download Meme
                          </Button>
                        </div>
                      ) : (
                        <div className="h-80 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                          <div className="text-center">
                            <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Your meme will appear here</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Enhanced Sticker Creator Tab */}
            <TabsContent value="sticker" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Controls */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3 text-2xl">
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                          <Upload className="w-6 h-6 text-white" />
                        </div>
                        Upload for Sticker
                      </CardTitle>
                      <CardDescription className="text-base">
                        Upload an image to remove background and create a clean sticker
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-xl p-12 text-center hover:border-purple-500 hover:bg-purple-50/50 dark:hover:bg-purple-900/20 transition-all duration-300 cursor-pointer group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="sticker-upload"
                        />
                        <label htmlFor="sticker-upload" className="cursor-pointer">
                          <div className="flex flex-col items-center">
                            <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                              <Scissors className="w-8 h-8 text-white" />
                            </div>
                            <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              PNG, JPG, JPEG up to 10MB
                            </p>
                          </div>
                        </label>
                      </div>
                      {uploadedImage && (
                        <div className="mt-6 space-y-4">
                          <div className="relative group">
                            <img
                              src={uploadedImage}
                              alt="Uploaded"
                              className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors duration-300"></div>
                          </div>
                          <Button 
                            onClick={createSticker} 
                            disabled={isLoading}
                            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            {isLoading ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Processing...
                              </div>
                            ) : (
                              <>
                                <Scissors className="w-4 h-4 mr-2" />
                                Create Sticker
                              </>
                            )}
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        AI Sticker Generator
                      </CardTitle>
                      <CardDescription>
                        Generate unique stickers from text descriptions
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <Label htmlFor="sticker-prompt" className="text-base font-semibold">Describe your sticker</Label>
                        <Textarea
                          id="sticker-prompt"
                          placeholder="e.g., A cute panda eating bamboo"
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          className="mt-2 min-h-[100px] text-base border-2 focus:border-cyan-500 transition-colors resize-none"
                        />
                      </div>
                      <div>
                        <Label htmlFor="style-select" className="text-base font-semibold">Style</Label>
                        <Select value={stickerStyle} onValueChange={setStickerStyle}>
                          <SelectTrigger className="mt-2 h-12 text-base border-2 focus:border-cyan-500">
                            <SelectValue placeholder="Select style" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cartoon">🎨 Cartoon</SelectItem>
                            <SelectItem value="anime">🌸 Anime</SelectItem>
                            <SelectItem value="realistic">📸 Realistic</SelectItem>
                            <SelectItem value="minimalist">⚪ Minimalist</SelectItem>
                            <SelectItem value="pixel">🎮 Pixel Art</SelectItem>
                            <SelectItem value="watercolor">🎭 Watercolor</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button 
                        onClick={generateAISticker} 
                        disabled={isLoading}
                        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        {isLoading ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Creating Magic...
                          </div>
                        ) : (
                          <>
                            <Palette className="w-4 h-4 mr-2" />
                            Generate AI Sticker
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Preview */}
                <div className="lg:col-span-1">
                  <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-8">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                          <Scissors className="w-5 h-5 text-white" />
                        </div>
                        Sticker Preview
                      </CardTitle>
                      <CardDescription>
                        Your sticker appears here
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {generatedImage ? (
                        <div className="space-y-4">
                          <div className="bg-checkered p-6 rounded-xl relative group">
                            <img
                              src={generatedImage}
                              alt="Generated sticker"
                              className="w-full rounded-lg shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 rounded-xl transition-colors duration-300"></div>
                          </div>
                          <Button 
                            onClick={downloadImage} 
                            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download Sticker
                          </Button>
                        </div>
                      ) : (
                        <div className="h-80 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                          <div className="text-center">
                            <Scissors className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Your sticker will appear here</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Enhanced Features Section */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="pt-8 pb-8">
              <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Type className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Professional Text Overlay</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Add custom text to your images with professional meme styling, automatic sizing, and perfect positioning
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="pt-8 pb-8">
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Scissors className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Smart Background Removal</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Automatically remove backgrounds with AI precision to create clean, professional digital stickers
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-center group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <CardContent className="pt-8 pb-8">
              <div className="p-4 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">AI-Powered Generation</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Generate unique memes and stickers from text descriptions using cutting-edge AI technology
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Create Something Amazing?</h2>
            <p className="text-indigo-100 text-lg mb-6 max-w-2xl mx-auto">
              Join thousands of creators who are already making viral content with our AI-powered tools
            </p>
            <Button 
              onClick={() => setActiveTab('meme')}
              className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start Creating Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
